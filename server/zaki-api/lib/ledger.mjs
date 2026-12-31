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
  const walletView = w => walletViewOf(w);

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
          if (existing.refunded || existing.credited === false) return { status: "refunded", wallet: walletView(wallet) };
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

    // Retire un achat remboursé (idempotent). Renvoie { status, uid, gemsRemoved, passRemoved, wallet }.
    // status : 'refunded' (retiré maintenant) | 'already' (déjà retiré) | 'tombstone' (achat jamais crédité : bloqué pour plus tard)
    //        | 'reversed_before' (pierre tombale d'un remboursement annulé) | 'unknown' (aucun achat connu et tombstone non demandé)
    async refund({ key, platform, sku = null, lookupId = null, source = "", allowTombstone = true }) {
      for (let attempt = 0; attempt < 4; attempt++) {
        const { transaction } = await call(":beginTransaction", {});
        const docs = await readInTx(transaction, ["achats_verifies/" + key]);
        const rec = docs["achats_verifies/" + key] || null;
        const nowIso = new Date().toISOString();
        if (!rec) {
          if (!allowTombstone) { await call(":rollback", { transaction }).catch(() => {}); return { status: "unknown", uid: null }; }
          try {
            await call(":commit", { transaction, writes: [
              { update: { name: root + "/achats_verifies/" + key, fields: fields({ uid: null, platform, sku, credited: false, refunded: true, refundedAt: nowIso, refundSource: source, lookupId, createdAt: nowIso }) }, currentDocument: { exists: false } }
            ] });
            return { status: "tombstone", uid: null };
          } catch (e) {
            if (e.fsStatus === "ABORTED" || e.fsStatus === "ALREADY_EXISTS" || e.fsStatus === "FAILED_PRECONDITION") continue;
            throw e;
          }
        }
        if (rec.refunded) { await call(":rollback", { transaction }).catch(() => {}); return { status: "already", uid: rec.uid || null }; }
        if (rec.credited === false) {
          await call(":rollback", { transaction }).catch(() => {});
          return { status: "reversed_before", uid: null };
        }
        const uid = rec.uid;
        const owned = Boolean(uid && uid !== DELETED_UID);
        const wdocs = owned ? await readInTx(transaction, ["portefeuilles/" + uid]) : {};
        const wallet = owned ? (wdocs["portefeuilles/" + uid] || null) : null;
        const writes = [
          { update: { name: root + "/achats_verifies/" + key, fields: fields({ ...rec, refunded: true, refundedAt: nowIso, refundSource: source }) } }
        ];
        let out = { gemsRemoved: 0, passRemoved: false, wallet: walletView(wallet) };
        if (owned) {
          const next = applyRefundToWallet(wallet, { key, sku: rec.sku, gems: rec.gems || 0, passWeek: rec.passWeek ?? null }, nowIso);
          writes.push({ update: { name: root + "/portefeuilles/" + uid, fields: fields(next.doc) } });
          out = { gemsRemoved: next.gemsRemoved, passRemoved: next.passRemoved, wallet: walletView(next.doc) };
        }
        try {
          await call(":commit", { transaction, writes });
          return { status: "refunded", uid: owned ? uid : null, ...out };
        } catch (e) {
          if (e.fsStatus === "ABORTED" || e.fsStatus === "FAILED_PRECONDITION") continue;
          throw e;
        }
      }
      throw Object.assign(new Error("ledger_contention"), { status: 503 });
    },

    // Apple REFUND_REVERSED : le remboursement a été annulé, on rend ce qui avait été retiré (idempotent).
    async reverseRefund({ key, source = "" }) {
      for (let attempt = 0; attempt < 4; attempt++) {
        const { transaction } = await call(":beginTransaction", {});
        const docs = await readInTx(transaction, ["achats_verifies/" + key]);
        const rec = docs["achats_verifies/" + key] || null;
        const nowIso = new Date().toISOString();
        if (!rec) { await call(":rollback", { transaction }).catch(() => {}); return { status: "unknown" }; }
        if (!rec.refunded) { await call(":rollback", { transaction }).catch(() => {}); return { status: "already" }; }
        const writes = [];
        let uid = null;
        if (rec.credited === false) {
          // Jamais crédité : on libère la pierre tombale pour qu'une vérification ultérieure puisse créditer.
          writes.push({ delete: root + "/achats_verifies/" + key });
        } else {
          writes.push({ update: { name: root + "/achats_verifies/" + key, fields: fields({ ...rec, refunded: false, refundReversedAt: nowIso, refundReversalSource: source }) } });
          if (rec.uid && rec.uid !== DELETED_UID) {
            uid = rec.uid;
            const wdocs = await readInTx(transaction, ["portefeuilles/" + uid]);
            const next = applyReversalToWallet(wdocs["portefeuilles/" + uid] || null, key, nowIso);
            writes.push({ update: { name: root + "/portefeuilles/" + uid, fields: fields(next) } });
          }
        }
        try {
          await call(":commit", { transaction, writes });
          return { status: "reversed", uid };
        } catch (e) {
          if (e.fsStatus === "ABORTED" || e.fsStatus === "FAILED_PRECONDITION") continue;
          throw e;
        }
      }
      throw Object.assign(new Error("ledger_contention"), { status: 503 });
    },

    // Achats connus d'une plateforme (relecture périodique des remboursements chez Apple).
    async listForRefundCheck(platform) {
      const rows = await call(":runQuery", { structuredQuery: {
        from: [{ collectionId: "achats_verifies" }],
        where: { fieldFilter: { field: { fieldPath: "platform" }, op: "EQUAL", value: { stringValue: platform } } }
      } });
      const out = [];
      for (const r of rows) {
        if (!r.document) continue;
        const d = decode(r.document);
        out.push({ key: r.document.name.split("/").pop(), ...d });
      }
      return out;
    },

    // Suppression de compte : efface le portefeuille et anonymise les achats (la ligne reste, sans lien avec le joueur,
    // pour qu'un même achat ne puisse pas être recrédité à un nouveau compte). Idempotent.
    async forgetUser(uid) {
      const rows = await call(":runQuery", { structuredQuery: {
        from: [{ collectionId: "achats_verifies" }],
        where: { fieldFilter: { field: { fieldPath: "uid" }, op: "EQUAL", value: { stringValue: uid } } }
      } });
      const keys = rows.filter(r => r.document).map(r => r.document.name.split("/").pop());
      const token = await serviceAccountToken(sa, SCOPE, { fetchImpl });
      const H = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
      let anonymized = 0;
      for (const key of keys) {
        const mask = ["uid", "anonymized", "anonymizedAt", "orderId", "purchaseToken", "appAccountToken"].map(f => "updateMask.fieldPaths=" + f).join("&");
        const res = await fetchImpl(url("/achats_verifies/" + encodeURIComponent(key)) + "?" + mask, {
          method: "PATCH", headers: H,
          body: JSON.stringify({ fields: { uid: { stringValue: DELETED_UID }, anonymized: { booleanValue: true }, anonymizedAt: { stringValue: new Date().toISOString() } } })
        });
        if (!res.ok) throw Object.assign(new Error("firestore_admin_failed:" + res.status), { status: 502 });
        anonymized++;
      }
      const del = await fetchImpl(url("/portefeuilles/" + encodeURIComponent(uid)), { method: "DELETE", headers: H });
      if (!del.ok && del.status !== 404) throw Object.assign(new Error("firestore_admin_failed:" + del.status), { status: 502 });
      return { anonymized, walletDeleted: true };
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
  const view = w => walletViewOf(w);
  return {
    configured: true, tx, wallets,
    async credit({ key, uid, platform, sku, gems, passWeek, meta = {} }) {
      const ex = tx.get(key);
      if (ex && (ex.refunded || ex.credited === false)) return { status: "refunded", wallet: view(wallets.get(uid)) };
      if (ex) return { status: ex.uid !== uid ? "other_account" : "already", wallet: view(wallets.get(uid)) };
      tx.set(key, { uid, platform, sku, gems: gems || 0, passWeek: passWeek ?? null, ...meta });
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
    async markConsumed() {},
    async refund({ key, platform, sku = null, lookupId = null, source = "", allowTombstone = true }) {
      const rec = tx.get(key);
      const nowIso = new Date().toISOString();
      if (!rec) {
        if (!allowTombstone) return { status: "unknown", uid: null };
        tx.set(key, { uid: null, platform, sku, credited: false, refunded: true, refundedAt: nowIso, refundSource: source, lookupId });
        return { status: "tombstone", uid: null };
      }
      if (rec.refunded) return { status: "already", uid: rec.uid || null };
      if (rec.credited === false) return { status: "reversed_before", uid: null };
      rec.refunded = true; rec.refundedAt = nowIso; rec.refundSource = source;
      const uid = rec.uid;
      if (!uid || uid === DELETED_UID) return { status: "refunded", uid: null, gemsRemoved: 0, passRemoved: false, wallet: view(null) };
      const next = applyRefundToWallet(wallets.get(uid) || null, { key, sku: rec.sku, gems: rec.gems || 0, passWeek: rec.passWeek ?? null }, nowIso);
      wallets.set(uid, next.doc);
      return { status: "refunded", uid, gemsRemoved: next.gemsRemoved, passRemoved: next.passRemoved, wallet: view(next.doc) };
    },
    async reverseRefund({ key, source = "" }) {
      const rec = tx.get(key);
      if (!rec) return { status: "unknown" };
      if (!rec.refunded) return { status: "already" };
      if (rec.credited === false) { tx.delete(key); return { status: "reversed", uid: null }; }
      rec.refunded = false; rec.refundReversedAt = new Date().toISOString(); rec.refundReversalSource = source;
      let uid = null;
      if (rec.uid && rec.uid !== DELETED_UID) {
        uid = rec.uid;
        wallets.set(uid, applyReversalToWallet(wallets.get(uid) || null, key, new Date().toISOString()));
      }
      return { status: "reversed", uid };
    },
    async listForRefundCheck(platform) {
      return [...tx.entries()].filter(([, r]) => r.platform === platform).map(([key, r]) => ({ key, ...r }));
    },
    async forgetUser(uid) {
      let anonymized = 0;
      for (const r of tx.values()) {
        if (r.uid === uid) { r.uid = DELETED_UID; r.anonymized = true; delete r.orderId; anonymized++; }
      }
      wallets.delete(uid);
      return { anonymized, walletDeleted: true };
    }
  };
}

// Compte supprimé : les achats restent enregistrés (anti-recrédit) mais ne désignent plus personne.
export const DELETED_UID = "deleted";

export function walletViewOf(w) {
  return {
    paidGemsTotal: (w && w.paidGemsTotal) || 0,
    passWeeks: (w && w.passWeeks) || [],
    grants: (w && w.grants) || [],
    refunds: (w && w.refunds) || [],
    refundFlag: Boolean(w && w.refundFlag),
    refundCount: (w && w.refundCount) || 0
  };
}

// Retire du portefeuille un achat remboursé. Les gemmes payées cumulées ne descendent jamais sous 0.
export function applyRefundToWallet(wallet, { key, sku, gems, passWeek }, nowIso) {
  const w = walletViewOf(wallet);
  const grants = w.grants.map(g => g.key === key ? { ...g, refunded: true } : g);
  const before = w.paidGemsTotal;
  const after = Math.max(0, before - (gems || 0));
  let passWeeks = w.passWeeks;
  let passRemoved = false;
  if (passWeek != null) {
    const stillOwned = grants.some(g => g.key !== key && g.passWeek === passWeek && !g.refunded);
    if (!stillOwned && passWeeks.includes(passWeek)) { passWeeks = passWeeks.filter(x => x !== passWeek); passRemoved = true; }
  }
  const refund = { key, sku: sku || null, gems: gems || 0, gemsRemoved: before - after, passWeek: passWeek ?? null, passRemoved, at: nowIso };
  const doc = {
    ...(wallet || {}),
    paidGemsTotal: after,
    passWeeks,
    grants,
    refunds: [...w.refunds.filter(r => r.key !== key), refund].slice(-100),
    refundFlag: true,
    refundCount: w.refundCount + 1,
    lastRefundAt: nowIso,
    maj: nowIso
  };
  return { doc, gemsRemoved: before - after, passRemoved };
}

// Remboursement annulé par Apple (REFUND_REVERSED) : on remet ce qui avait été retiré.
export function applyReversalToWallet(wallet, key, nowIso) {
  const w = walletViewOf(wallet);
  const r = w.refunds.find(x => x.key === key);
  const grants = w.grants.map(g => g.key === key ? { ...g, refunded: false } : g);
  let passWeeks = w.passWeeks;
  if (r && r.passWeek != null && r.passRemoved && !passWeeks.includes(r.passWeek)) passWeeks = [...passWeeks, r.passWeek].slice(-12);
  const refunds = w.refunds.filter(x => x.key !== key);
  return {
    ...(wallet || {}),
    paidGemsTotal: w.paidGemsTotal + ((r && r.gemsRemoved) || 0),
    passWeeks,
    grants,
    refunds,
    refundFlag: refunds.length > 0,
    refundCount: Math.max(0, w.refundCount - (r ? 1 : 0)),
    maj: nowIso
  };
}
