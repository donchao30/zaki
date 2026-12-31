import { applyCors, extractBearerToken, readJsonBody, sendJson } from "../lib/http.mjs";
import { verifyFirebaseIdToken } from "../lib/firebase.mjs";
import { createFirestoreLedger } from "../lib/ledger.mjs";
import { getPurchaseConfig } from "../lib/purchase-config.mjs";

// POST /api/account-purchases-delete — appelé par le jeu juste avant la suppression du compte.
// Efface le portefeuille d'achats du joueur et anonymise ses achats vérifiés (plus aucun lien avec le compte).
// Authorization: Bearer <Firebase ID token>
export function createAccountPurchasesDeleteHandler(deps = {}) {
  const fetchImpl = deps.fetchImpl || fetch;
  const verifyIdToken = deps.verifyFirebaseIdToken || verifyFirebaseIdToken;
  const getConfig = deps.getPurchaseConfig || getPurchaseConfig;
  const ledgerFactory = deps.ledgerFactory || (cfg => createFirestoreLedger({ projectId: cfg.projectId, serviceAccount: cfg.ledgerSa, fetchImpl }));
  return async function handler(req, res) {
    const corsOk = applyCors(req, res, deps.env || process.env);
    if (req.method === "OPTIONS") { res.statusCode = corsOk ? 204 : 403; res.end(); return; }
    if (!corsOk) { sendJson(res, 403, { ok: false, error: "origin_not_allowed" }); return; }
    if (req.method !== "POST") { sendJson(res, 405, { ok: false, error: "method_not_allowed" }); return; }
    try {
      const cfg = getConfig(deps.env || process.env);
      const ledger = deps.ledger || ledgerFactory(cfg);
      // Vérification non activée : aucun achat n'a été enregistré par le serveur, la suppression continue comme avant.
      if (!cfg.enabled) { sendJson(res, 200, { ok: true, skipped: "verification_disabled" }); return; }
      if (!ledger.configured) { sendJson(res, 503, { ok: false, error: "ledger_not_configured" }); return; }
      const body = await readJsonBody(req);
      const auth = await verifyIdToken(extractBearerToken(req, body), { projectId: cfg.projectId, fetchImpl });
      const r = await ledger.forgetUser(auth.uid);
      sendJson(res, 200, { ok: true, anonymized: r.anonymized });
    } catch (err) {
      const status = err && typeof err.status === "number" ? err.status : 500;
      sendJson(res, status, { ok: false, error: (err && err.message) || "internal_error" });
    }
  };
}
export default createAccountPurchasesDeleteHandler();
