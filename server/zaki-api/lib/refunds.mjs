import crypto from "node:crypto";
import { serviceAccountToken } from "./google-auth.mjs";
import { ANDROID_PACKAGE, IOS_BUNDLE_ID } from "./catalog.mjs";
import { makeAppStoreServerToken, fetchAppleTransaction } from "./apple-iap.mjs";
import { ledgerKey } from "./ledger.mjs";

// Remboursements.
//  - Google Play : liste des achats annulés/remboursés (Voided Purchases API), relue périodiquement.
//  - Apple : notifications App Store Server Notifications V2 (REFUND, REFUND_REVERSED, REVOKE)
//    + relecture périodique de chaque achat iOS connu (Get Transaction Info : revocationDate).

const PLAY_SCOPE = "https://www.googleapis.com/auth/androidpublisher";

function fail(msg, status) { return Object.assign(new Error(msg), { status }); }

// Google : achats remboursés sur les 30 derniers jours (maximum conservé par Google).
export async function listGoogleVoidedPurchases({ sa, fetchImpl = fetch, nowMs = Date.now(), sinceMs = null }) {
  const token = await serviceAccountToken(sa, PLAY_SCOPE, { fetchImpl });
  const start = sinceMs && sinceMs > nowMs - 29 * 86400000 ? sinceMs : nowMs - 29 * 86400000;
  const out = [];
  let pageToken = "";
  for (let page = 0; page < 50; page++) {
    const q = new URLSearchParams({ startTime: String(Math.floor(start)), endTime: String(Math.floor(nowMs)), type: "0", maxResults: "1000" });
    if (pageToken) q.set("token", pageToken);
    const url = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/" + encodeURIComponent(ANDROID_PACKAGE) + "/purchases/voidedpurchases?" + q;
    const res = await fetchImpl(url, { headers: { Authorization: "Bearer " + token } });
    if (res.status === 401 || res.status === 403) throw fail("google_permission_denied", 503);
    if (!res.ok) throw fail("google_api_unavailable:" + res.status, 502);
    const data = await res.json().catch(() => ({}));
    for (const v of data.voidedPurchases || []) {
      if (v.purchaseToken) out.push({ purchaseToken: v.purchaseToken, orderId: v.orderId || null, voidedTimeMillis: v.voidedTimeMillis ? Number(v.voidedTimeMillis) : null, voidedReason: v.voidedReason ?? null, voidedSource: v.voidedSource ?? null });
    }
    pageToken = data.tokenPagination?.nextPageToken || "";
    if (!pageToken) break;
  }
  return out;
}

// Applique la liste Google au registre. Un achat jamais crédité par le serveur est ignoré (rien à retirer).
export async function applyGoogleVoided({ ledger, voided }) {
  const summary = { seen: voided.length, refunded: 0, already: 0, unknown: 0 };
  for (const v of voided) {
    const key = ledgerKey("android", v.purchaseToken);
    const r = await ledger.refund({ key, platform: "android", source: "google_voided", allowTombstone: false });
    if (r.status === "refunded") summary.refunded++;
    else if (r.status === "already") summary.already++;
    else summary.unknown++;
  }
  return summary;
}

// Apple : état actuel d'une transaction (remboursée si revocationDate est présent).
export async function appleTransactionRevoked({ transactionId, environment, auth, fetchImpl = fetch, appleVerify }) {
  const got = await fetchAppleTransaction({ transactionId, environment, auth, fetchImpl });
  const tx = appleVerify(got.signedTransactionInfo);
  if (tx.bundleId !== IOS_BUNDLE_ID) throw fail("apple_wrong_bundle", 400);
  return { revoked: Boolean(tx.revocationDate), revocationReason: tx.revocationReason ?? null, transactionId: String(tx.transactionId || transactionId) };
}

// Relecture de tous les achats iOS connus. Sert aussi de filet si une notification Apple a été manquée.
export async function reconcileAppleRefunds({ ledger, auth, fetchImpl = fetch, appleVerify }) {
  const rows = await ledger.listForRefundCheck("ios");
  const summary = { checked: 0, refunded: 0, reversed: 0, errors: 0, skipped: 0 };
  for (const rec of rows) {
    if (rec.credited === false && !rec.refunded) { summary.skipped++; continue; }
    const tid = rec.lookupId || rec.originalTransactionId;
    if (!tid || !/^\d{1,32}$/.test(String(tid))) { summary.skipped++; continue; }
    try {
      const st = await appleTransactionRevoked({ transactionId: String(tid), environment: rec.environment, auth, fetchImpl, appleVerify });
      summary.checked++;
      if (st.revoked && !rec.refunded) {
        const r = await ledger.refund({ key: rec.key, platform: "ios", source: "apple_reconcile", allowTombstone: false });
        if (r.status === "refunded") summary.refunded++;
      } else if (!st.revoked && rec.refunded && rec.credited !== false) {
        // Remboursement annulé par Apple sans notification reçue.
        const r = await ledger.reverseRefund({ key: rec.key, source: "apple_reconcile" });
        if (r.status === "reversed") summary.reversed++;
      }
    } catch (e) {
      if (e && e.message === "apple_transaction_not_found") summary.skipped++;
      else summary.errors++;
    }
  }
  return summary;
}

// Compare un secret reçu avec le secret attendu, en temps constant.
export function secretMatches(given, expected) {
  if (!expected || typeof expected !== "string" || expected.length < 16) return false;
  if (!given || typeof given !== "string") return false;
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export { makeAppStoreServerToken };
