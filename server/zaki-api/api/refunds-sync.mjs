import { sendJson } from "../lib/http.mjs";
import { verifyAppleJws } from "../lib/apple-iap.mjs";
import { createFirestoreLedger } from "../lib/ledger.mjs";
import { getPurchaseConfig } from "../lib/purchase-config.mjs";
import { listGoogleVoidedPurchases, applyGoogleVoided, reconcileAppleRefunds, secretMatches } from "../lib/refunds.mjs";

// GET|POST /api/refunds-sync — relit les remboursements Google (Voided Purchases) et Apple (état des achats iOS connus).
// Appelé par Vercel Cron (en-tête Authorization: Bearer <CRON_SECRET>) ou à la demande avec le même secret.
export function createRefundsSyncHandler(deps = {}) {
  const fetchImpl = deps.fetchImpl || fetch;
  const getConfig = deps.getPurchaseConfig || getPurchaseConfig;
  const ledgerFactory = deps.ledgerFactory || (cfg => createFirestoreLedger({ projectId: cfg.projectId, serviceAccount: cfg.ledgerSa, fetchImpl }));
  const appleVerify = deps.verifyAppleJws || verifyAppleJws;
  const now = deps.now || (() => Date.now());

  return async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "GET" && req.method !== "POST") { sendJson(res, 405, { ok: false, error: "method_not_allowed" }); return; }
    try {
      const env = deps.env || process.env;
      const auth = req.headers?.authorization || "";
      const given = typeof auth === "string" && auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
      if (!secretMatches(given, env.CRON_SECRET || "")) { sendJson(res, 401, { ok: false, error: "unauthorized" }); return; }

      const cfg = getConfig(env);
      const ledger = deps.ledger || ledgerFactory(cfg);
      if (!cfg.enabled) { sendJson(res, 503, { ok: false, error: "verification_disabled" }); return; }
      if (!ledger.configured) { sendJson(res, 503, { ok: false, error: "ledger_not_configured" }); return; }

      const out = { ok: true, google: null, apple: null };
      if (cfg.playSa) {
        try {
          const voided = await listGoogleVoidedPurchases({ sa: cfg.playSa, fetchImpl, nowMs: now() });
          out.google = await applyGoogleVoided({ ledger, voided });
        } catch (e) {
          out.ok = false;
          out.google = { error: (e && e.message) || "google_failed" };
        }
      } else out.google = { skipped: "google_not_configured" };

      if (cfg.apple.keyId && cfg.apple.privateKeyPem) {
        try {
          out.apple = await reconcileAppleRefunds({ ledger, auth: cfg.apple, fetchImpl, appleVerify });
          if (out.apple.errors) out.ok = false;
        } catch (e) {
          out.ok = false;
          out.apple = { error: (e && e.message) || "apple_failed" };
        }
      } else out.apple = { skipped: "apple_not_configured" };

      sendJson(res, out.ok ? 200 : 502, out);
    } catch (err) {
      const status = err && typeof err.status === "number" ? err.status : 500;
      sendJson(res, status, { ok: false, error: (err && err.message) || "internal_error" });
    }
  };
}
export default createRefundsSyncHandler();
