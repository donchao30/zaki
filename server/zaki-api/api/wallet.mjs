import { applyCors, extractBearerToken, readJsonBody, sendJson } from "../lib/http.mjs";
import { verifyFirebaseIdToken } from "../lib/firebase.mjs";
import { createFirestoreLedger } from "../lib/ledger.mjs";
import { getPurchaseConfig } from "../lib/purchase-config.mjs";
import { weekIdFor } from "../lib/catalog.mjs";

// POST /api/wallet { tzOffset } -> achats vérifiés du joueur connecté (pour remettre un achat non remis, autre téléphone, etc.)
export function createWalletHandler(deps = {}) {
  const fetchImpl = deps.fetchImpl || fetch;
  const verifyIdToken = deps.verifyFirebaseIdToken || verifyFirebaseIdToken;
  const getConfig = deps.getPurchaseConfig || getPurchaseConfig;
  const ledgerFactory = deps.ledgerFactory || (cfg => createFirestoreLedger({ projectId: cfg.projectId, serviceAccount: cfg.ledgerSa, fetchImpl }));
  const now = deps.now || (() => Date.now());
  return async function handler(req, res) {
    const corsOk = applyCors(req, res, deps.env || process.env);
    if (req.method === "OPTIONS") { res.statusCode = corsOk ? 204 : 403; res.end(); return; }
    if (!corsOk) { sendJson(res, 403, { ok: false, error: "origin_not_allowed" }); return; }
    if (req.method !== "POST") { sendJson(res, 405, { ok: false, error: "method_not_allowed" }); return; }
    try {
      const cfg = getConfig(deps.env || process.env);
      const ledger = deps.ledger || ledgerFactory(cfg);
      if (!cfg.enabled) { sendJson(res, 503, { ok: false, error: "verification_disabled" }); return; }
      if (!ledger.configured) { sendJson(res, 503, { ok: false, error: "ledger_not_configured" }); return; }
      const body = await readJsonBody(req);
      const auth = await verifyIdToken(extractBearerToken(req, body), { projectId: cfg.projectId, fetchImpl });
      const wallet = await ledger.getWallet(auth.uid);
      sendJson(res, 200, { ok: true, week: weekIdFor(now(), Number(body.tzOffset)), wallet });
    } catch (err) {
      const status = err && typeof err.status === "number" ? err.status : 500;
      sendJson(res, status, { ok: false, error: (err && err.message) || "internal_error" });
    }
  };
}
export default createWalletHandler();
