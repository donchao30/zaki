import { serviceAccountToken } from "./google-auth.mjs";
import { ANDROID_PACKAGE } from "./catalog.mjs";

const SCOPE = "https://www.googleapis.com/auth/androidpublisher";
const base = (pkg) => "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/" + encodeURIComponent(pkg);

function fail(msg, status) { return Object.assign(new Error(msg), { status }); }

async function call(path, method, sa, fetchImpl) {
  const token = await serviceAccountToken(sa, SCOPE, { fetchImpl });
  return fetchImpl(base(ANDROID_PACKAGE) + path, { method, headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: method === "POST" ? "{}" : undefined });
}

// purchases.products.get : état réel de l'achat côté Google.
export async function getGooglePurchase({ sku, purchaseToken, sa, fetchImpl = fetch }) {
  const res = await call("/purchases/products/" + encodeURIComponent(sku) + "/tokens/" + encodeURIComponent(purchaseToken), "GET", sa, fetchImpl);
  if (res.status === 401 || res.status === 403) throw fail("google_permission_denied", 503);
  if (res.status === 400 || res.status === 404 || res.status === 410) throw fail("google_purchase_not_found", 400);
  if (!res.ok) throw fail("google_api_unavailable:" + res.status, 502);
  const p = await res.json().catch(() => ({}));
  return {
    purchaseState: p.purchaseState,            // 0 acheté, 1 annulé, 2 en attente
    consumptionState: p.consumptionState,      // 0 non consommé, 1 consommé
    acknowledgementState: p.acknowledgementState,
    orderId: p.orderId || null,
    purchaseTimeMillis: p.purchaseTimeMillis ? Number(p.purchaseTimeMillis) : null,
    purchaseType: p.purchaseType,              // 0 test (licence), 1 promo, 2 récompensé
    obfuscatedExternalAccountId: p.obfuscatedExternalAccountId || null,
    productId: p.productId || sku
  };
}

// Consomme l'achat côté serveur (autorise le rachat). Sans effet s'il est déjà consommé.
export async function consumeGooglePurchase({ sku, purchaseToken, sa, fetchImpl = fetch }) {
  const res = await call("/purchases/products/" + encodeURIComponent(sku) + "/tokens/" + encodeURIComponent(purchaseToken) + ":consume", "POST", sa, fetchImpl);
  if (res.ok) return true;
  const txt = await res.text().catch(() => "");
  if (res.status === 400 && /consum/i.test(txt)) return true; // déjà consommé
  return false;
}
