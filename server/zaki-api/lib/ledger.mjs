import crypto from "node:crypto";
import { serviceAccountToken, parseServiceAccount } from "./google-auth.mjs";

// Registre des achats dans Firestore, écrit uniquement par le serveur (compte de service = droits admin, hors règles).
// Collections (fermées aux joueurs par les règles proposées) :
//   achats_verifies/{plateforme_id}  : une ligne par transaction, garantit « crédité une seule fois »
//   portefeuilles/{uid}             : gemmes achetées cumulées, semaines du Passe Premium, achats en attente de remise
const SCOPE = "https://www.googleapis.com/auth/datastore";

export function ledgerKey(platform, id) {
  return platform + "_" + crypto.createHash("sha256").update(String(id)).digest("hex").slice(0, 40);
}

function toFs(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toFs) } };
  if (typeof v === "object") return { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, toFs(x)])) } };
  return { stringValue: String(v) };
}
function fromFs(f) {
  if (!f) return undefined;
  if ("nullValue" in f) return null;
  if ("booleanValue" in f) return f.booleanValue;
  if ("integerValue" in f) return Number(f.integerValue);
  if ("doubleValue" in f) return f.doubleValue;
  if ("stringValue" in f) return f.stringValue;
  if ("timestampValue" in f) return f.timestampValue;
  if ("arrayValue" in f) return (f.arrayValue.values || []).map(fromFs);
  if ("mapValue" in f) return Object.fromEntries(Object.entries(f.mapValue.fields || {}).map(([k, x]) => [k, fromFs(x)]));
  return undefined;
}
const fields = obj => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, toFs(v)]));
const decode = doc => doc && doc.fields ? Object.fromEntries(Object.entries(doc.fields).map(([k, x]) => [k, fromFs(x)])) : null;

export function createFirestoreLedger({ projectId = "zaki-14cfe", serviceAccount, fetchImpl = fetch }) {
  const sa = typeof serviceAccount === "string" ? parseServiceAccount(serviceAccount) : serviceAccount;
  const root = "projects/" + projectId + "/databases/(default)/documents";
  const url = suffix => "https://firestore.googleapis.com/v1/" + root + suffix;
  async function call(suffix, body) {
    const token = await serviceAccountToken(sa, SCOPE, { fetchImpl });
    const res = await fetchImpl(url(suffix), { method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error("firestore_admin_failed:" + res.status), { status: 502, fsStatus: data?.error?.status });
    return data;
  }
  async function readInTx(tx, paths) {
    const rows = await call(":batchGet", { documents: paths.map(p => root + "/" + p), transaction: tx });
    const out = {};
    for (const r of rows) {
      if (r.found) out[r.found.name.slice(root.length + 1)] = decode(r.found);
    }
    return out;
  }
  const walletView = w => ({
    paidGemsTotal: (w && w.paidGemsTotal) || 0,
    passWeeks: (w && w.passWeeks) || [],
    grants: (w && w.grants) || []
  });

  return {
    configured: Boolean(sa),

    // Crédite une transaction une seule fois. Renvoie { status: 'credited' | 'already' | 'other_account', wallet }.
    async credit({ key, uid, platform, sku, gems, passWeek, meta = {} }) {
      for (let attempt = 0; attempt < 4; attempt++) {
        const { transaction } = await call(":beginTransaction", {});
        const docs = await readInTx(transaction, ["achats_verifies/" + key, "portefeuilles/" + uid]);
        const existing = docs["achats_verifies/" + key];
        const wallet = docs["portefeuilles/" + uid] || null;
        if (existing) {
          await call(":rollback", { transaction }).catch(() => {});
          if (existing.uid !== uid) return { status: "other_account", wallet: walletView(wallet) };
          return { status: "already", wallet: walletView(wallet) };
        }
        const w = walletView(wallet);
        const grant = { key, sku, gems: gems || 0, passWeek: passWeek ?? null, at: new Date().toISOString() };
        const next = {
          paidGemsTotal: w.paidGemsTotal + (gems || 0),
          passWeeks: passWeek != null && !w.passWeeks.includes(passWeek) ? [...w.passWeeks, passWeek].slice(-12) : w.passWeeks,
          grants: [...w.grants, grant].slice(-200),
          maj: new Date().toISOString()
        };
        try {
          await call(":commit", {
            transaction,
            writes: [
              { update: { name: root + "/achats_verifies/" + key, fields: fields({ uid, platform, sku, gems: gems || 0, passWeek: passWeek ?? null, createdAt: new Date().toISOString(), ...meta }) }, currentDocument: { exists: false } },
              { update: { name: root + "/portefeuilles/" + uid, fields: fields(next) } }
            ]
          });
          return { status: "credited", wallet: walletView(next) };
        } catch (e) {
          if (e.fsStatus === "ABORTED" || e.fsStatus === "ALREADY_EXISTS" || e.fsStatus === "FAILED_PRECONDITION") continue;
          throw e;
        }
      }
      throw Object.assign(new Error("ledger_contention"), { status: 503 });
    },

    async getWallet(uid) {
      const { transaction } = await call(":beginTransaction", { options: { readOnly: {} } });
      const docs = await readInTx(transaction, ["portefeuilles/" + uid]);
      return walletView(docs["portefeuilles/" + uid]);
    },

    async markConsumed(key) {
      const token = await serviceAccountToken(sa, SCOPE, { fetchImpl });
      await fetchImpl(url("/achats_verifies/" + encodeURIComponent(key)) + "?updateMask.fieldPaths=consumed", {
        method: "PATCH", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ fields: { consumed: { booleanValue: true } } })
      }).catch(() => {});
    }
  };
}

// Registre en mémoire pour les tests.
export function createMemoryLedger() {
  const tx = new Map();
  const wallets = new Map();
  const view = w => ({ paidGemsTotal: w?.paidGemsTotal || 0, passWeeks: w?.passWeeks || [], grants: w?.grants || [] });
  return {
    configured: true, tx, wallets,
    async credit({ key, uid, platform, sku, gems, passWeek }) {
      const ex = tx.get(key);
      if (ex) return { status: ex.uid !== uid ? "other_account" : "already", wallet: view(wallets.get(uid)) };
      tx.set(key, { uid, platform, sku });
      const w = view(wallets.get(uid));
      const next = {
        paidGemsTotal: w.paidGemsTotal + (gems || 0),
        passWeeks: passWeek != null && !w.passWeeks.includes(passWeek) ? [...w.passWeeks, passWeek] : w.passWeeks,
        grants: [...w.grants, { key, sku, gems: gems || 0, passWeek: passWeek ?? null }]
      };
      wallets.set(uid, next);
      return { status: "credited", wallet: view(next) };
    },
    async getWallet(uid) { return view(wallets.get(uid)); },
    async markConsumed() {}
  };
}
