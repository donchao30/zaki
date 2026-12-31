import crypto from "node:crypto";
import fs from "node:fs";
import { IOS_BUNDLE_ID } from "./catalog.mjs";

// Vérification des transactions StoreKit 2 (JWS signé par Apple) et appel de l'App Store Server API.
const APPLE_ROOT_PEM = fs.readFileSync(new URL("./AppleRootCA-G3.pem", import.meta.url), "utf8");
export const APPLE_ROOT_FINGERPRINT = "63:34:3A:BF:B8:9A:6A:03:EB:B5:7E:9B:3F:5F:A7:BE:7C:4F:5C:75:6F:30:17:B3:A8:C4:88:C3:65:3E:91:79";

const HOSTS = {
  Production: "https://api.storekit.itunes.apple.com",
  Sandbox: "https://api.storekit-sandbox.itunes.apple.com"
};

function fail(msg, status = 400) { return Object.assign(new Error(msg), { status }); }

function decodePart(p) { return JSON.parse(Buffer.from(p, "base64url").toString("utf8")); }

// Vérifie la chaîne x5c jusqu'à la racine Apple G3 puis la signature ES256 du JWS.
export function verifyAppleJws(jws, { rootPem = APPLE_ROOT_PEM, nowMs = Date.now(), maxLen = 16000 } = {}) {
  if (typeof jws !== "string" || jws.length > maxLen) throw fail("apple_jws_invalid");
  const parts = jws.split(".");
  if (parts.length !== 3) throw fail("apple_jws_invalid");
  let header;
  try { header = decodePart(parts[0]); } catch { throw fail("apple_jws_invalid"); }
  if (header.alg !== "ES256" || !Array.isArray(header.x5c) || header.x5c.length !== 3) throw fail("apple_jws_bad_header");
  let certs;
  try { certs = header.x5c.map(c => new crypto.X509Certificate(Buffer.from(String(c), "base64"))); } catch { throw fail("apple_jws_bad_chain"); }
  const [leaf, inter, root] = certs;
  const trusted = new crypto.X509Certificate(rootPem);
  if (root.fingerprint256 !== trusted.fingerprint256) throw fail("apple_jws_untrusted_root");
  if (rootPem === APPLE_ROOT_PEM && trusted.fingerprint256 !== APPLE_ROOT_FINGERPRINT) throw fail("apple_root_mismatch", 500);
  if (!inter.verify(root.publicKey) || !leaf.verify(inter.publicKey) || !root.verify(root.publicKey)) throw fail("apple_jws_bad_chain");
  if (!inter.ca) throw fail("apple_jws_bad_chain");
  for (const c of certs) {
    if (nowMs < Date.parse(c.validFrom) || nowMs > Date.parse(c.validTo)) throw fail("apple_jws_cert_expired");
  }
  const ok = crypto.verify("sha256", Buffer.from(parts[0] + "." + parts[1]), { key: leaf.publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(parts[2], "base64url"));
  if (!ok) throw fail("apple_jws_bad_signature");
  try { return decodePart(parts[1]); } catch { throw fail("apple_jws_invalid"); }
}

export function makeAppStoreServerToken({ issuerId, keyId, privateKeyPem, bundleId = IOS_BUNDLE_ID, nowSec = Math.floor(Date.now() / 1000) }) {
  const pem = String(privateKeyPem || "").replace(/\\n/g, "\n").trim();
  const h = Buffer.from(JSON.stringify({ alg: "ES256", kid: keyId, typ: "JWT" })).toString("base64url");
  const p = Buffer.from(JSON.stringify({ iss: issuerId, iat: nowSec, exp: nowSec + 600, aud: "appstoreconnect-v1", bid: bundleId })).toString("base64url");
  const sig = crypto.sign("sha256", Buffer.from(h + "." + p), { key: crypto.createPrivateKey(pem), dsaEncoding: "ieee-p1363" }).toString("base64url");
  return h + "." + p + "." + sig;
}

// Relit la transaction chez Apple (état à jour : remboursement éventuel). Essaie l'environnement indiqué puis l'autre.
export async function fetchAppleTransaction({ transactionId, environment, auth, fetchImpl = fetch }) {
  const order = environment === "Sandbox" ? ["Sandbox", "Production"] : ["Production", "Sandbox"];
  let last = null;
  for (const env of order) {
    const res = await fetchImpl(HOSTS[env] + "/inApps/v1/transactions/" + encodeURIComponent(transactionId), {
      headers: { Authorization: "Bearer " + makeAppStoreServerToken(auth) }
    });
    if (res.ok) {
      const data = await res.json().catch(() => ({}));
      if (data.signedTransactionInfo) return { signedTransactionInfo: data.signedTransactionInfo, environment: env };
    }
    last = res.status;
    if (res.status === 401) throw fail("apple_api_unauthorized", 503);
  }
  if (last === 404 || last === 400) throw fail("apple_transaction_not_found");
  throw fail("apple_api_unavailable:" + last, 502);
}

// Contrôle le contenu d'une transaction décodée et vérifiée.
export function checkAppleTransaction(tx, { bundleId = IOS_BUNDLE_ID, allowSandbox = true } = {}) {
  if (!tx || typeof tx !== "object") throw fail("apple_tx_invalid");
  if (tx.bundleId !== bundleId) throw fail("apple_wrong_bundle");
  if (tx.environment === "Xcode" || tx.environment === "LocalTesting") throw fail("apple_local_test_rejected");
  if (tx.environment === "Sandbox" && !allowSandbox) throw fail("apple_sandbox_rejected");
  if (tx.environment !== "Sandbox" && tx.environment !== "Production") throw fail("apple_unknown_environment");
  if (tx.revocationDate) throw fail("apple_transaction_revoked");
  if (!tx.transactionId || !tx.productId) throw fail("apple_tx_invalid");
  if (tx.type && tx.type !== "Consumable") throw fail("apple_unexpected_type");
  return {
    transactionId: String(tx.transactionId),
    originalTransactionId: String(tx.originalTransactionId || tx.transactionId),
    productId: String(tx.productId),
    environment: tx.environment,
    purchaseDate: tx.purchaseDate || null,
    appAccountToken: tx.appAccountToken || null
  };
}
