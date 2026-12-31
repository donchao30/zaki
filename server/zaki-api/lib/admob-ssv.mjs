import crypto from "node:crypto";

// Vérification côté serveur des pubs récompensées AdMob (SSV).
// Google appelle l'URL de rappel en GET avec, en fin de requête, « &signature=...&key_id=... ».
// Le contenu signé est toute la chaîne de requête AVANT « &signature= ».
// Signature ECDSA P-256 / SHA-256 au format DER, encodée en base64 URL.
// Clés publiques : https://www.gstatic.com/admob/reward/verifier-keys.json

export const ADMOB_KEYS_URL = "https://www.gstatic.com/admob/reward/verifier-keys.json";
const KEY_TTL_MS = 12 * 3600 * 1000;
let keyCache = { at: 0, keys: null };

export function splitSignedContent(rawQuery) {
  const i = rawQuery.indexOf("&signature=");
  if (i < 0) return null;
  const content = rawQuery.slice(0, i);
  const tail = new URLSearchParams(rawQuery.slice(i + 1));
  const signature = tail.get("signature");
  const keyId = tail.get("key_id");
  if (!signature || !keyId) return null;
  return { content, signature, keyId };
}

export async function loadAdmobKeys({ fetchImpl = fetch, now = Date.now(), override = null } = {}) {
  if (override) return override;
  if (keyCache.keys && now - keyCache.at < KEY_TTL_MS) return keyCache.keys;
  const res = await fetchImpl(ADMOB_KEYS_URL);
  if (!res.ok) throw Object.assign(new Error("admob_keys_unavailable"), { status: 502 });
  const json = await res.json();
  const keys = {};
  for (const k of json.keys || []) keys[String(k.keyId)] = k.pem;
  keyCache = { at: now, keys };
  return keys;
}

export function resetAdmobKeyCache() { keyCache = { at: 0, keys: null }; }

/** Vérifie la signature d'un rappel SSV. Renvoie { ok, params, reason }. */
export async function verifyAdmobSsv(rawQuery, opts = {}) {
  const parts = splitSignedContent(String(rawQuery || ""));
  if (!parts) return { ok: false, reason: "missing_signature" };
  let keys;
  try { keys = await loadAdmobKeys(opts); } catch { return { ok: false, reason: "keys_unavailable" }; }
  const pem = keys[String(parts.keyId)];
  if (!pem) return { ok: false, reason: "unknown_key" };
  let sig;
  try { sig = Buffer.from(parts.signature, "base64url"); } catch { return { ok: false, reason: "bad_signature" }; }
  let valid = false;
  try {
    valid = crypto.verify("sha256", Buffer.from(parts.content, "utf8"), pem, sig);
  } catch { valid = false; }
  if (!valid) return { ok: false, reason: "bad_signature" };
  const p = new URLSearchParams(parts.content);
  const params = {
    adNetwork: p.get("ad_network") || "",
    adUnit: p.get("ad_unit") || "",
    customData: p.get("custom_data") || "",
    rewardAmount: p.get("reward_amount") || "",
    rewardItem: p.get("reward_item") || "",
    timestamp: Number(p.get("timestamp") || 0),
    transactionId: p.get("transaction_id") || "",
    userId: p.get("user_id") || ""
  };
  if (!params.transactionId) return { ok: false, reason: "missing_transaction" };
  if (!/^[a-f0-9]{16,64}$/i.test(params.customData)) return { ok: false, reason: "bad_nonce" };
  return { ok: true, params };
}

// Stockage des nonces confirmés (Firestore, écrit par le serveur uniquement, collection fermée « pubs_recompensees »).
// Un document par nonce : { tx, adUnit, at, claimed }.
export function createFirestoreAdStore({ projectId = "zaki-14cfe", token, fetchImpl = fetch }) {
  const root = "projects/" + projectId + "/databases/(default)/documents";
  const base = "https://firestore.googleapis.com/v1/" + root;
  const id = nonce => crypto.createHash("sha256").update(String(nonce)).digest("hex").slice(0, 40);
  async function call(path, body, method = "POST") {
    const res = await fetchImpl(base + path, { method, headers: { Authorization: "Bearer " + (await token()), "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }
  return {
    async record(nonce, info) {
      const name = root + "/pubs_recompensees/" + id(nonce);
      const r = await call(":commit", { writes: [{ update: { name, fields: {
        tx: { stringValue: String(info.transactionId || "") }, adUnit: { stringValue: String(info.adUnit || "") },
        at: { integerValue: String(Date.now()) }, claimed: { booleanValue: false }
      } }, currentDocument: { exists: false } }] });
      return r.ok || r.status === 409; // déjà enregistré = même récompense, pas de doublon
    },
    async claim(nonce) {
      const path = "/pubs_recompensees/" + id(nonce);
      const g = await call(path, null, "GET");
      if (!g.ok) return { found: false };
      if (g.data?.fields?.claimed?.booleanValue) return { found: true, claimed: true };
      const p = await call(path + "?updateMask.fieldPaths=claimed", { fields: { claimed: { booleanValue: true } } }, "PATCH");
      return { found: true, claimed: false, ok: p.ok };
    }
  };
}

export function createMemoryAdStore() {
  const m = new Map();
  return {
    async record(nonce, info) { if (!m.has(nonce)) m.set(nonce, { ...info, claimed: false }); return true; },
    async claim(nonce) { const r = m.get(nonce); if (!r) return { found: false }; if (r.claimed) return { found: true, claimed: true }; r.claimed = true; return { found: true, claimed: false, ok: true }; }
  };
}
