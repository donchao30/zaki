import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import { verifyAppleJws, checkAppleTransaction } from "../lib/apple-iap.mjs";
import { createMemoryLedger, ledgerKey } from "../lib/ledger.mjs";
import { createPurchaseVerifyHandler } from "../api/purchase-verify.mjs";
import { createWalletHandler } from "../api/wallet.mjs";
import { weekIdFor } from "../lib/catalog.mjs";

// --- Chaîne de certificats de test (racine locale à la place de la racine Apple) ---
const CA = "/workspace/zaki-security/testca/";
const pem = f => fs.readFileSync(CA + f + ".pem", "utf8");
const b64 = f => fs.readFileSync(CA + f + ".b64", "utf8").trim();
function signJws(payload, chain = ["leaf", "inter", "root"], keyName = "leaf") {
  const h = Buffer.from(JSON.stringify({ alg: "ES256", x5c: chain.map(b64) })).toString("base64url");
  const p = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.sign("sha256", Buffer.from(h + "." + p), { key: fs.readFileSync(CA + keyName + ".key"), dsaEncoding: "ieee-p1363" }).toString("base64url");
  return h + "." + p + "." + sig;
}
const appleTx = (o = {}) => ({ bundleId: "fr.zaki.jeu", productId: "gems_250", transactionId: "2000000123", originalTransactionId: "2000000123", type: "Consumable", environment: "Production", purchaseDate: Date.now(), ...o });
const rootOpt = { rootPem: pem("root") };

test("JWS Apple : chaîne valide acceptée", () => {
  const tx = verifyAppleJws(signJws(appleTx()), rootOpt);
  assert.equal(tx.productId, "gems_250");
});

test("JWS Apple : signature falsifiée refusée", () => {
  const jws = signJws(appleTx());
  const [h, , s] = jws.split(".");
  const forged = h + "." + Buffer.from(JSON.stringify(appleTx({ productId: "gems_16000" }))).toString("base64url") + "." + s;
  assert.throws(() => verifyAppleJws(forged, rootOpt), /bad_signature/);
});

test("JWS Apple : chaîne d'une autre racine refusée", () => {
  const jws = signJws(appleTx(), ["otherleaf", "otherroot", "otherroot"], "otherleaf");
  assert.throws(() => verifyAppleJws(jws, rootOpt), /untrusted_root|bad_chain/);
});

test("JWS Apple : racine Apple réelle exigée par défaut (chaîne de test refusée)", () => {
  assert.throws(() => verifyAppleJws(signJws(appleTx())), /untrusted_root/);
});

test("Transaction Apple : bundle, remboursement, environnement", () => {
  assert.throws(() => checkAppleTransaction(appleTx({ bundleId: "com.autre" })), /wrong_bundle/);
  assert.throws(() => checkAppleTransaction(appleTx({ revocationDate: Date.now() })), /revoked/);
  assert.throws(() => checkAppleTransaction(appleTx({ environment: "Xcode" })), /local_test/);
  assert.equal(checkAppleTransaction(appleTx({ environment: "Sandbox" })).environment, "Sandbox");
});

test("Semaine du Passe : même calcul que le jeu", () => {
  const d = new Date("2026-12-31T12:00:00Z");
  const off = -60;
  const dayNum = Math.floor((d.getTime() - off * 60000) / 86400000);
  assert.equal(weekIdFor(d.getTime(), off), Math.floor((dayNum + 3) / 7));
});

// --- Handler avec dépendances simulées ---
function mockRes() {
  const r = { statusCode: 0, headers: {}, body: null, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = b ? JSON.parse(b) : null; } };
  return r;
}
const req = (body, headers = {}) => ({ method: "POST", headers: { origin: "https://donchao30.github.io", authorization: "Bearer uid:" + (headers.uid || "alice"), ...headers }, body });

function setup({ google = {}, enabled = true } = {}) {
  const ledger = createMemoryLedger();
  const calls = { consume: 0, googleGet: 0 };
  const googleState = { purchaseState: 0, consumptionState: 0, productId: undefined, ...google };
  const fetchImpl = async (url, opt = {}) => {
    const u = String(url);
    if (u.startsWith("https://oauth2.googleapis.com/token")) return json(200, { access_token: "t", expires_in: 3600 });
    if (u.includes("/purchases/products/") && u.endsWith(":consume")) { calls.consume++; return json(200, {}); }
    if (u.includes("/purchases/products/")) {
      calls.googleGet++;
      if (u.includes("tokens/forged")) return json(400, { error: { message: "Invalid Value" } });
      const sku = decodeURIComponent(u.split("/purchases/products/")[1].split("/")[0]);
      return json(200, { ...googleState, productId: googleState.productId || sku });
    }
    if (u.includes("/inApps/v1/transactions/")) {
      const tid = u.split("/").pop();
      if (tid === "999") return json(400, { errorCode: 4000006 });
      return json(200, { signedTransactionInfo: signJws(appleTx({ transactionId: tid })) });
    }
    throw new Error("unexpected fetch " + u);
  };
  function json(status, obj) { return { ok: status >= 200 && status < 300, status, json: async () => obj, text: async () => JSON.stringify(obj), headers: { get: () => "" } }; }
  const cfg = { projectId: "zaki-14cfe", ledgerSa: { client_email: "x", private_key: fs.readFileSync("/workspace/zaki-security/testca/rsa.pem", "utf8") }, playSa: { client_email: "x", private_key: fs.readFileSync("/workspace/zaki-security/testca/rsa.pem", "utf8") }, apple: { issuerId: "i", keyId: "k", privateKeyPem: fs.readFileSync("/workspace/zaki-security/testca/leaf.key", "utf8") }, allowSandbox: true, enabled };
  const deps = {
    fetchImpl, ledger, getPurchaseConfig: () => cfg,
    verifyFirebaseIdToken: async tok => { if (!tok || !tok.startsWith("uid:")) throw Object.assign(new Error("invalid_token"), { status: 401 }); return { uid: tok.slice(4) }; },
    verifyAppleJws: jws => verifyAppleJws(jws, rootOpt)
  };
  return { handler: createPurchaseVerifyHandler(deps), wallet: createWalletHandler(deps), ledger, calls };
}

async function run(handler, body, headers) { const res = mockRes(); await handler(req(body, headers), res); return res; }

test("Android : achat valide crédité une seule fois (idempotence)", async () => {
  const { handler, ledger } = setup();
  const body = { platform: "android", sku: "gems_3500", purchaseToken: "tok-1" };
  const a = await run(handler, body);
  assert.equal(a.statusCode, 200); assert.equal(a.body.status, "credited"); assert.equal(a.body.gems, 950);
  const b = await run(handler, body);
  assert.equal(b.statusCode, 200); assert.equal(b.body.status, "already");
  assert.equal(ledger.wallets.get("alice").paidGemsTotal, 950);
});

test("Android : même achat réclamé par un autre compte refusé", async () => {
  const { handler } = setup();
  await run(handler, { platform: "android", sku: "gems_250", purchaseToken: "tok-2" });
  const r = await run(handler, { platform: "android", sku: "gems_250", purchaseToken: "tok-2" }, { uid: "bob" });
  assert.equal(r.statusCode, 409); assert.equal(r.body.error, "purchase_other_account");
});

test("Android : jeton d'achat forgé refusé", async () => {
  const { handler, ledger } = setup();
  const r = await run(handler, { platform: "android", sku: "gems_16000", purchaseToken: "forged" });
  assert.equal(r.statusCode, 400); assert.equal(ledger.wallets.size, 0);
});

test("Android : achat en attente (paiement différé) non crédité", async () => {
  const { handler, ledger } = setup({ google: { purchaseState: 2 } });
  const r = await run(handler, { platform: "android", sku: "gems_250", purchaseToken: "tok-3" });
  assert.equal(r.statusCode, 202); assert.equal(ledger.wallets.size, 0);
});

test("Android : produit différent de celui annoncé refusé", async () => {
  const { handler } = setup({ google: { productId: "gems_250" } });
  const r = await run(handler, { platform: "android", sku: "gems_16000", purchaseToken: "tok-4" });
  assert.equal(r.statusCode, 400); assert.equal(r.body.error, "sku_mismatch");
});

test("Jeton Firebase absent ou invalide refusé", async () => {
  const { handler } = setup();
  const r = await run(handler, { platform: "android", sku: "gems_250", purchaseToken: "tok-5" }, { authorization: "Bearer nope" });
  assert.equal(r.statusCode, 401);
});

test("iOS : JWS signé valide crédité, JWS falsifié refusé", async () => {
  const { handler, ledger } = setup();
  const ok = await run(handler, { platform: "ios", sku: "gems_800", signedTransaction: signJws(appleTx({ productId: "gems_800", transactionId: "555" })) });
  assert.equal(ok.statusCode, 200); assert.equal(ok.body.gems, 280);
  const jws = signJws(appleTx({ transactionId: "556" }));
  const [h, , s] = jws.split(".");
  const forged = h + "." + Buffer.from(JSON.stringify(appleTx({ transactionId: "556", productId: "gems_16000" }))).toString("base64url") + "." + s;
  const bad = await run(handler, { platform: "ios", sku: "gems_16000", signedTransaction: forged });
  assert.equal(bad.statusCode, 400);
  assert.equal(ledger.wallets.get("alice").paidGemsTotal, 280);
});

test("iOS ancien pont : transactionId relu chez Apple", async () => {
  const { handler } = setup();
  const ok = await run(handler, { platform: "ios", sku: "gems_250", transactionId: "777" });
  assert.equal(ok.statusCode, 200); assert.equal(ok.body.status, "credited");
  const bad = await run(handler, { platform: "ios", sku: "gems_250", transactionId: "999" });
  assert.equal(bad.statusCode, 400);
});

test("Passe Premium : semaine enregistrée, pas de gemmes", async () => {
  const { handler, ledger } = setup();
  const r = await run(handler, { platform: "android", sku: "pass_premium", purchaseToken: "tok-pass", tzOffset: -60 });
  assert.equal(r.statusCode, 200); assert.equal(r.body.gems, 0); assert.equal(typeof r.body.passWeek, "number");
  assert.deepEqual(ledger.wallets.get("alice").passWeeks, [r.body.passWeek]);
});

test("SKU inconnu ou plateforme web refusés", async () => {
  const { handler } = setup();
  assert.equal((await run(handler, { platform: "android", sku: "gems_999", purchaseToken: "x" })).statusCode, 400);
  assert.equal((await run(handler, { platform: "web", sku: "gems_250" })).statusCode, 400);
});

test("Interrupteur désactivé : 503, rien crédité", async () => {
  const { handler, ledger } = setup({ enabled: false });
  const r = await run(handler, { platform: "android", sku: "gems_250", purchaseToken: "tok-6" });
  assert.equal(r.statusCode, 503); assert.equal(ledger.wallets.size, 0);
});

test("Portefeuille : renvoie les achats vérifiés du joueur", async () => {
  const { handler, wallet } = setup();
  await run(handler, { platform: "android", sku: "gems_250", purchaseToken: "tok-7" });
  const r = await run(wallet, {});
  assert.equal(r.statusCode, 200); assert.equal(r.body.wallet.paidGemsTotal, 100);
  assert.equal(r.body.wallet.grants[0].key, ledgerKey("android", "tok-7"));
  const other = await run(wallet, {}, { uid: "bob" });
  assert.equal(other.body.wallet.paidGemsTotal, 0);
});
