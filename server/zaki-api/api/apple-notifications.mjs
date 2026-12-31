import { readJsonBody, sendJson } from "../lib/http.mjs";
import { verifyAppleJws } from "../lib/apple-iap.mjs";
import { createFirestoreLedger, ledgerKey } from "../lib/ledger.mjs";
import { getPurchaseConfig } from "../lib/purchase-config.mjs";
import { IOS_BUNDLE_ID } from "../lib/catalog.mjs";

// POST /api/apple-notifications — App Store Server Notifications V2.
// Corps : { signedPayload } (JWS signé par Apple). Aucune authentification supplémentaire : la signature Apple fait foi.
// URL à renseigner dans App Store Connect (Production et Sandbox) : https://<domaine zaki-api>/api/apple-notifications
const REFUND_TYPES = new Set(["REFUND", "REVOKE"]);

export function createAppleNotificationsHandler(deps = {}) {
  const fetchImpl = deps.fetchImpl || fetch;
  const getConfig = deps.getPurchaseConfig || getPurchaseConfig;
  const ledgerFactory = deps.ledgerFactory || (cfg => createFirestoreLedger({ projectId: cfg.projectId, serviceAccount: cfg.ledgerSa, fetchImpl }));
  const appleVerify = deps.verifyAppleJws || verifyAppleJws;
  const verifyOpts = deps.appleVerifyOptions || { maxLen: 200000 };

  return async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "POST") { sendJson(res, 405, { ok: false, error: "method_not_allowed" }); return; }
    try {
      const cfg = getConfig(deps.env || process.env);
      const ledger = deps.ledger || ledgerFactory(cfg);
      // Tant que la vérification n'est pas activée, on répond 503 pour qu'Apple renvoie la notification plus tard.
      if (!cfg.enabled) { sendJson(res, 503, { ok: false, error: "verification_disabled" }); return; }
      if (!ledger.configured) { sendJson(res, 503, { ok: false, error: "ledger_not_configured" }); return; }

      const body = await readJsonBody(req, 262144);
      const signed = typeof body.signedPayload === "string" ? body.signedPayload : "";
      if (!signed) { sendJson(res, 400, { ok: false, error: "missing_signed_payload" }); return; }
      let note;
      try { note = appleVerify(signed, verifyOpts); } catch { sendJson(res, 400, { ok: false, error: "apple_signature_invalid" }); return; }

      const data = note.data || {};
      if (data.bundleId && data.bundleId !== IOS_BUNDLE_ID) { sendJson(res, 400, { ok: false, error: "apple_wrong_bundle" }); return; }
      const type = String(note.notificationType || "");

      if (!REFUND_TYPES.has(type) && type !== "REFUND_REVERSED") {
        // Autres notifications (TEST, CONSUMPTION_REQUEST, etc.) : accusées sans rien changer.
        sendJson(res, 200, { ok: true, ignored: type || "unknown" }); return;
      }
      if (!data.signedTransactionInfo) { sendJson(res, 400, { ok: false, error: "missing_transaction_info" }); return; }
      let tx;
      try { tx = appleVerify(data.signedTransactionInfo, verifyOpts); } catch { sendJson(res, 400, { ok: false, error: "apple_signature_invalid" }); return; }
      if (tx.bundleId !== IOS_BUNDLE_ID) { sendJson(res, 400, { ok: false, error: "apple_wrong_bundle" }); return; }
      if (!tx.transactionId) { sendJson(res, 400, { ok: false, error: "apple_tx_invalid" }); return; }

      const key = ledgerKey("ios", String(tx.transactionId));
      if (type === "REFUND_REVERSED") {
        const r = await ledger.reverseRefund({ key, source: "apple_notification" });
        sendJson(res, 200, { ok: true, type, status: r.status }); return;
      }
      // REFUND / REVOKE : si l'achat n'a pas encore été crédité, une pierre tombale empêche un crédit ultérieur.
      const r = await ledger.refund({ key, platform: "ios", sku: tx.productId || null, lookupId: String(tx.transactionId), source: "apple_notification_" + type.toLowerCase(), allowTombstone: true });
      sendJson(res, 200, { ok: true, type, status: r.status });
    } catch (err) {
      const status = err && typeof err.status === "number" ? err.status : 500;
      // 5xx : Apple renverra la notification (plusieurs tentatives sur 3 jours en production).
      sendJson(res, status >= 500 ? status : 500, { ok: false, error: (err && err.message) || "internal_error" });
    }
  };
}
export default createAppleNotificationsHandler();
