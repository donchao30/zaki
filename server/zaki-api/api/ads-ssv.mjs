import { sendJson } from "../lib/http.mjs";
import { verifyAdmobSsv, createFirestoreAdStore } from "../lib/admob-ssv.mjs";
import { serviceAccountToken, parseServiceAccount } from "../lib/google-auth.mjs";

// GET /api/ads-ssv?...  : rappel serveur-à-serveur d'AdMob quand une vidéo récompensée a été vue jusqu'au bout.
// GET /api/ads-ssv?claim=<nonce> : le jeu demande si Google a confirmé ce nonce (une seule fois).
// Désactivé (503) tant que ZAKI_ADS_SSV_ENABLED n'est pas « 1 ».

let storeOverride = null;
let keysOverride = null;
export function _setStoreForTests(s, keys = null) { storeOverride = s; keysOverride = keys; }

function store() {
  if (storeOverride) return storeOverride;
  const sa = parseServiceAccount(process.env.ZAKI_FIREBASE_SA || "");
  return createFirestoreAdStore({ token: () => serviceAccountToken(sa, "https://www.googleapis.com/auth/datastore") });
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") { sendJson(res, 405, { ok: false, error: "method_not_allowed" }); return; }
  if (process.env.ZAKI_ADS_SSV_ENABLED !== "1" && !storeOverride) { sendJson(res, 503, { ok: false, error: "disabled" }); return; }
  const raw = String(req.url || "").split("?")[1] || "";
  const q = new URLSearchParams(raw);
  const claim = q.get("claim");
  try {
    if (claim !== null) {
      res.setHeader("Access-Control-Allow-Origin", "https://donchao30.github.io");
      res.setHeader("Vary", "Origin");
      if (!/^[a-f0-9]{16,64}$/i.test(claim)) { sendJson(res, 400, { ok: false, error: "bad_nonce" }); return; }
      const r = await store().claim(claim);
      if (!r.found) { sendJson(res, 404, { ok: false, status: "pending" }); return; }
      if (r.claimed) { sendJson(res, 409, { ok: false, status: "already_claimed" }); return; }
      sendJson(res, 200, { ok: true, status: "verified" });
      return;
    }
    const v = await verifyAdmobSsv(raw, keysOverride ? { override: keysOverride } : {});
    if (!v.ok) { sendJson(res, v.reason === "keys_unavailable" ? 502 : 400, { ok: false, error: v.reason }); return; }
    await store().record(v.params.customData, v.params);
    sendJson(res, 200, { ok: true });
  } catch (e) {
    sendJson(res, 502, { ok: false, error: "storage_failed" });
  }
}
