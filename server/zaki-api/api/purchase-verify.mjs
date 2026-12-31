import { applyCors, extractBearerToken, readJsonBody, sendJson } from "../lib/http.mjs";
import { verifyFirebaseIdToken } from "../lib/firebase.mjs";
import { PRODUCTS, weekIdFor } from "../lib/catalog.mjs";
import { verifyAppleJws, fetchAppleTransaction, checkAppleTransaction } from "../lib/apple-iap.mjs";
import { getGooglePurchase, consumeGooglePurchase } from "../lib/google-play.mjs";
import { createFirestoreLedger, ledgerKey } from "../lib/ledger.mjs";
import { getPurchaseConfig } from "../lib/purchase-config.mjs";

// POST /api/purchase-verify
// { platform: 'android'|'ios', sku, purchaseToken? (Android), signedTransaction? (iOS, JWS), transactionId? (iOS ancien pont), tzOffset? }
// Authorization: Bearer <Firebase ID token>
export function createPurchaseVerifyHandler(deps = {}) {
  const fetchImpl = deps.fetchImpl || fetch;
  const verifyIdToken = deps.verifyFirebaseIdToken || verifyFirebaseIdToken;
  const getConfig = deps.getPurchaseConfig || getPurchaseConfig;
  const ledgerFactory = deps.ledgerFactory || (cfg => createFirestoreLedger({ projectId: cfg.projectId, serviceAccount: cfg.ledgerSa, fetchImpl }));
  const appleVerify = deps.verifyAppleJws || verifyAppleJws;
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
      const idToken = extractBearerToken(req, body);
      const auth = await verifyIdToken(idToken, { projectId: cfg.projectId, fetchImpl });

      const platform = String(body.platform || "").toLowerCase();
      const sku = String(body.sku || "");
      const product = PRODUCTS[sku];
      if (!product) { sendJson(res, 400, { ok: false, error: "unknown_sku" }); return; }

      let verified; // { id, environment, meta }
      if (platform === "android") {
        const purchaseToken = typeof body.purchaseToken === "string" ? body.purchaseToken.trim() : "";
        if (!purchaseToken || purchaseToken.length > 4096) { sendJson(res, 400, { ok: false, error: "missing_purchase_token" }); return; }
        if (!cfg.playSa) { sendJson(res, 503, { ok: false, error: "google_not_configured" }); return; }
        const p = await getGooglePurchase({ sku, purchaseToken, sa: cfg.playSa, fetchImpl });
        if (p.purchaseState === 2) { sendJson(res, 202, { ok: false, error: "purchase_pending" }); return; }
        if (p.purchaseState !== 0) { sendJson(res, 400, { ok: false, error: "purchase_cancelled" }); return; }
        if (p.productId && p.productId !== sku) { sendJson(res, 400, { ok: false, error: "sku_mismatch" }); return; }
        verified = { id: purchaseToken, environment: p.purchaseType === 0 ? "Test" : "Production", meta: { orderId: p.orderId, consumptionState: p.consumptionState ?? null }, purchaseToken };
      } else if (platform === "ios") {
        let tx;
        const jws = typeof body.signedTransaction === "string" ? body.signedTransaction.trim() : "";
        if (jws) {
          tx = appleVerify(jws);
        } else {
          // Ancien pont iOS (2.3 et avant) : seulement l'identifiant de transaction. On relit la transaction signée chez Apple.
          const tid = typeof body.transactionId === "string" ? body.transactionId.trim() : "";
          if (!/^\d{1,32}$/.test(tid)) { sendJson(res, 400, { ok: false, error: "missing_transaction" }); return; }
          if (!cfg.apple.keyId || !cfg.apple.privateKeyPem) { sendJson(res, 503, { ok: false, error: "apple_not_configured" }); return; }
          const got = await fetchAppleTransaction({ transactionId: tid, environment: "Production", auth: cfg.apple, fetchImpl });
          tx = appleVerify(got.signedTransactionInfo);
          if (String(tx.transactionId) !== tid) { sendJson(res, 400, { ok: false, error: "transaction_mismatch" }); return; }
        }
        const t = checkAppleTransaction(tx, { allowSandbox: cfg.allowSandbox });
        if (t.productId !== sku) { sendJson(res, 400, { ok: false, error: "sku_mismatch" }); return; }
        verified = { id: t.transactionId, environment: t.environment, meta: { originalTransactionId: t.originalTransactionId, lookupId: t.transactionId, purchaseDate: t.purchaseDate } };
      } else {
        sendJson(res, 400, { ok: false, error: "unsupported_platform" }); return;
      }

      const passWeek = product.pass ? weekIdFor(now(), Number(body.tzOffset)) : null;
      const key = ledgerKey(platform, verified.id);
      const result = await ledger.credit({ key, uid: auth.uid, platform, sku, gems: product.gems || 0, passWeek, meta: { environment: verified.environment, ...verified.meta } });
      if (result.status === "other_account") { sendJson(res, 409, { ok: false, error: "purchase_other_account" }); return; }
      if (result.status === "refunded") { sendJson(res, 400, { ok: false, error: "purchase_refunded" }); return; }

      // Consommation Google côté serveur (les 7 produits sont consommables). Le client Android actuel consomme déjà lui-même : sans effet dans ce cas.
      let consumed = null;
      if (platform === "android" && cfg.playSa) {
        consumed = await consumeGooglePurchase({ sku, purchaseToken: verified.purchaseToken, sa: cfg.playSa, fetchImpl }).catch(() => false);
        if (consumed) await ledger.markConsumed(key);
      }

      sendJson(res, 200, {
        ok: true,
        status: result.status,
        key,
        sku,
        gems: product.gems || 0,
        passWeek,
        consumed,
        wallet: result.wallet
      });
    } catch (err) {
      const status = err && typeof err.status === "number" ? err.status : 500;
      sendJson(res, status, { ok: false, error: (err && err.message) || "internal_error" });
    }
  };
}

// default export added below

export default createPurchaseVerifyHandler();
