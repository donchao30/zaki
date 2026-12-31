import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import { verifyAppleJws } from "../lib/apple-iap.mjs";
import { createMemoryLedger, ledgerKey } from "../lib/ledger.mjs";
import { createPurchaseVerifyHandler } from "../api/purchase-verify.mjs";
import { createWalletHandler } from "../api/wallet.mjs";
import { createAppleNotificationsHandler } from "../api/apple-notifications.mjs";
import { createRefundsSyncHandler } from "../api/refunds-sync.mjs";
import { createAccountPurchasesDeleteHandler } from "../api/account-purchases-delete.mjs";
import { DELETED_UID } from "../lib/ledger.mjs";

const CA = "/workspace/zaki-security/testca/";
const pem = f => fs.readFileSync(CA + f + ".pem", "utf8");
const b64 = f => fs.readFileSync(CA + f + ".b64", "utf8").trim();
function signJws(payload, chain = ["leaf", "inter", "root"], keyName = "leaf") {
  const h = Buffer.from(JSON.stringify({ alg: "ES256", x5c: chain.map(b64) })).toString("base64url");
  const p = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.sign("sha256", Buffer.from(h + "." + p), { key: fs.readFileSync(CA + keyName + ".key"), dsaEncoding: "ieee-p1363" }).toString("base64url");
  return h + "." + p + "." + sig;
}
const rootOpt = { rootPem: pem("root") };
const appleTx = (o = {}) => ({ bundleId: "fr.zaki.jeu", productId: "gems_800", transactionId: "2000000777", originalTransactionId: "2000000777", type: "Consumable", environment: "Production", purchaseDate: Date.now(), ...o });
const notification = (type, tx, o = {}) => signJws({ notificationType: type, notificationUUID: crypto.randomUUID(), version: "2.0", data: { bundleId: "fr.zaki.jeu", environment: "Production", signedTransactionInfo: signJws(tx) }, ...o });

function mockRes() {
  const r = { statusCode: 0, headers: {}, body: null, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = b ? JSON.parse(b) : null; } };
  return r;
}
async function run(handler, { method = "POST", body = {}, headers = {} } = {}) { const res = mockRes(); await handler({ method, headers, body }, res); return res; }
const user = uid => ({ origin: "https://donchao30.github.io", authorization: "Bearer uid:" + uid });

function setup({ enabled = true, voided = [], appleState = {}, cronSecret = "cron-secret-0123456789" } = {}) {
  const ledger = createMemoryLedger();
  const calls = { voided: 0, appleInfo: 0 };
  const fetchImpl = async (url) => {
    const u = String(url);
    const json = (status, obj) => ({ ok: status >= 200 && status < 300, status, json: async () => obj, text: async () => JSON.stringify(obj), headers: { get: () => "" } });
    if (u.startsWith("https://oauth2.googleapis.com/token")) return json(200, { access_token: "t", expires_in: 3600 });
    if (u.includes("/purchases/voidedpurchases")) { calls.voided++; return json(200, { voidedPurchases: voided }); }
    if (u.includes("/purchases/products/") && u.endsWith(":consume")) return json(200, {});
    if (u.includes("/purchases/products/")) {
      const sku = decodeURIComponent(u.split("/purchases/products/")[1].split("/")[0]);
      return json(200, { purchaseState: 0, consumptionState: 0, productId: sku, orderId: "GPA.1" });
    }
    if (u.includes("/inApps/v1/transactions/")) {
      calls.appleInfo++;
      const tid = u.split("/").pop();
      const st = appleState[tid];
      if (st === "missing") return json(404, { errorCode: 4040010 });
      return json(200, { signedTransactionInfo: signJws(appleTx({ transactionId: tid, originalTransactionId: tid, ...(st === "revoked" ? { revocationDate: Date.now(), revocationReason: 0 } : {}) })) });
    }
    throw new Error("unexpected fetch " + u);
  };
  const rsa = fs.readFileSync(CA + "rsa.pem", "utf8");
  const cfg = { projectId: "zaki-14cfe", ledgerSa: { client_email: "x", private_key: rsa }, playSa: { client_email: "x", private_key: rsa }, apple: { issuerId: "i", keyId: "k", privateKeyPem: fs.readFileSync(CA + "leaf.key", "utf8") }, allowSandbox: true, enabled };
  const deps = {
    fetchImpl, ledger, getPurchaseConfig: () => cfg, env: { CRON_SECRET: cronSecret },
    verifyFirebaseIdToken: async tok => { if (!tok || !tok.startsWith("uid:")) throw Object.assign(new Error("invalid_token"), { status: 401 }); return { uid: tok.slice(4) }; },
    verifyAppleJws: (jws, o) => verifyAppleJws(jws, { ...rootOpt, ...(o || {}) })
  };
  return {
    ledger, calls,
    verify: createPurchaseVerifyHandler(deps),
    wallet: createWalletHandler(deps),
    notify: createAppleNotificationsHandler(deps),
    sync: createRefundsSyncHandler(deps),
    forget: createAccountPurchasesDeleteHandler(deps)
  };
}

test("Apple REFUND : gemmes retirées une seule fois, compte signalé", async () => {
  const s = setup();
  const buy = await run(s.verify, { body: { platform: "ios", sku: "gems_800", signedTransaction: signJws(appleTx()) }, headers: user("alice") });
  assert.equal(buy.statusCode, 200);
  assert.equal(buy.body.wallet.paidGemsTotal, 280);

  const n = await run(s.notify, { body: { signedPayload: notification("REFUND", appleTx({ revocationDate: Date.now() })) } });
  assert.equal(n.statusCode, 200);
  assert.equal(n.body.status, "refunded");
  let w = await s.ledger.getWallet("alice");
  assert.equal(w.paidGemsTotal, 0);
  assert.equal(w.refundFlag, true);
  assert.equal(w.refunds.length, 1);
  assert.equal(w.refunds[0].gems, 280);
  assert.equal(w.grants[0].refunded, true);

  const again = await run(s.notify, { body: { signedPayload: notification("REFUND", appleTx({ revocationDate: Date.now() })) } });
  assert.equal(again.body.status, "already");
  w = await s.ledger.getWallet("alice");
  assert.equal(w.paidGemsTotal, 0);
  assert.equal(w.refundCount, 1);

  const walletRes = await run(s.wallet, { body: {}, headers: user("alice") });
  assert.equal(walletRes.body.wallet.refunds.length, 1);
});

test("Remboursement : les gemmes payées cumulées ne descendent pas sous 0", async () => {
  const s = setup();
  await run(s.verify, { body: { platform: "ios", sku: "gems_800", signedTransaction: signJws(appleTx()) }, headers: user("bob") });
  // le portefeuille serveur ne connaît que les achats ; on simule un total déjà plus bas que le montant remboursé
  s.ledger.wallets.set("bob", { ...s.ledger.wallets.get("bob"), paidGemsTotal: 100 });
  await run(s.notify, { body: { signedPayload: notification("REFUND", appleTx()) } });
  const w = await s.ledger.getWallet("bob");
  assert.equal(w.paidGemsTotal, 0);
  assert.equal(w.refunds[0].gemsRemoved, 100);
});

test("Apple REFUND avant crédit : pierre tombale, le crédit ultérieur est refusé", async () => {
  const s = setup();
  const n = await run(s.notify, { body: { signedPayload: notification("REFUND", appleTx({ transactionId: "2000000888" })) } });
  assert.equal(n.body.status, "tombstone");
  const buy = await run(s.verify, { body: { platform: "ios", sku: "gems_800", signedTransaction: signJws(appleTx({ transactionId: "2000000888" })) }, headers: user("alice") });
  assert.equal(buy.statusCode, 400);
  assert.equal(buy.body.error, "purchase_refunded");
});

test("Apple REFUND_REVERSED : gemmes rendues, pierre tombale libérée", async () => {
  const s = setup();
  await run(s.verify, { body: { platform: "ios", sku: "gems_800", signedTransaction: signJws(appleTx()) }, headers: user("alice") });
  await run(s.notify, { body: { signedPayload: notification("REFUND", appleTx()) } });
  const rev = await run(s.notify, { body: { signedPayload: notification("REFUND_REVERSED", appleTx()) } });
  assert.equal(rev.body.status, "reversed");
  let w = await s.ledger.getWallet("alice");
  assert.equal(w.paidGemsTotal, 280);
  assert.equal(w.refunds.length, 0);
  const rev2 = await run(s.notify, { body: { signedPayload: notification("REFUND_REVERSED", appleTx()) } });
  assert.equal(rev2.body.status, "already");

  await run(s.notify, { body: { signedPayload: notification("REFUND", appleTx({ transactionId: "2000000999" })) } });
  await run(s.notify, { body: { signedPayload: notification("REFUND_REVERSED", appleTx({ transactionId: "2000000999" })) } });
  const buy = await run(s.verify, { body: { platform: "ios", sku: "gems_800", signedTransaction: signJws(appleTx({ transactionId: "2000000999" })) }, headers: user("alice") });
  assert.equal(buy.statusCode, 200);
  assert.equal(buy.body.status, "credited");
});

test("Passe Premium remboursé : semaine retirée du portefeuille", async () => {
  const s = setup();
  const tx = appleTx({ productId: "pass_premium", transactionId: "2000000555" });
  const buy = await run(s.verify, { body: { platform: "ios", sku: "pass_premium", signedTransaction: signJws(tx), tzOffset: -60 }, headers: user("alice") });
  assert.equal(buy.statusCode, 200);
  const week = buy.body.passWeek;
  await run(s.notify, { body: { signedPayload: notification("REVOKE", tx) } });
  const w = await s.ledger.getWallet("alice");
  assert.equal(w.passWeeks.includes(week), false);
  assert.equal(w.refunds[0].passRemoved, true);
});

test("Notifications Apple : signature falsifiée, autre appli, type ignoré, désactivé", async () => {
  const s = setup();
  const good = notification("REFUND", appleTx());
  const [h, , sig] = good.split(".");
  const forged = h + "." + Buffer.from(JSON.stringify({ notificationType: "REFUND", data: {} })).toString("base64url") + "." + sig;
  assert.equal((await run(s.notify, { body: { signedPayload: forged } })).statusCode, 400);
  assert.equal((await run(s.notify, { body: { signedPayload: signJws(notification("REFUND", appleTx()), ["otherleaf", "otherroot", "otherroot"], "otherleaf") } })).statusCode, 400);
  const other = await run(s.notify, { body: { signedPayload: notification("REFUND", appleTx({ bundleId: "com.autre" })) } });
  assert.equal(other.statusCode, 400);
  const t = await run(s.notify, { body: { signedPayload: signJws({ notificationType: "TEST", data: { bundleId: "fr.zaki.jeu" } }) } });
  assert.equal(t.statusCode, 200);
  assert.equal(t.body.ignored, "TEST");
  assert.equal((await run(s.notify, { method: "GET" })).statusCode, 405);
  const off = setup({ enabled: false });
  assert.equal((await run(off.notify, { body: { signedPayload: good } })).statusCode, 503);
});

test("Google : achats annulés retirés, inconnus ignorés, idempotent", async () => {
  const s = setup({ voided: [{ purchaseToken: "tok-A", orderId: "GPA.A" }, { purchaseToken: "tok-inconnu" }] });
  const buy = await run(s.verify, { body: { platform: "android", sku: "gems_1600", purchaseToken: "tok-A" }, headers: user("alice") });
  assert.equal(buy.statusCode, 200);
  assert.equal(buy.body.wallet.paidGemsTotal, 480);
  const auth = { authorization: "Bearer cron-secret-0123456789" };
  const r1 = await run(s.sync, { method: "GET", headers: auth });
  assert.equal(r1.statusCode, 200);
  assert.deepEqual(r1.body.google, { seen: 2, refunded: 1, already: 0, unknown: 1 });
  assert.equal((await s.ledger.getWallet("alice")).paidGemsTotal, 0);
  const r2 = await run(s.sync, { method: "GET", headers: auth });
  assert.deepEqual(r2.body.google, { seen: 2, refunded: 0, already: 1, unknown: 1 });
  assert.equal(s.ledger.tx.has(ledgerKey("android", "tok-inconnu")), false);
  // un achat remboursé ne peut pas être re-crédité
  const again = await run(s.verify, { body: { platform: "android", sku: "gems_1600", purchaseToken: "tok-A" }, headers: user("alice") });
  assert.equal(again.statusCode, 400);
  assert.equal(again.body.error, "purchase_refunded");
});

test("Relecture Apple : remboursement détecté sans notification, puis annulé", async () => {
  const state = {};
  const s = setup({ appleState: state });
  await run(s.verify, { body: { platform: "ios", sku: "gems_800", signedTransaction: signJws(appleTx()) }, headers: user("alice") });
  const auth = { authorization: "Bearer cron-secret-0123456789" };
  state["2000000777"] = "revoked";
  let r = await run(s.sync, { method: "POST", headers: auth });
  assert.equal(r.body.apple.refunded, 1);
  assert.equal((await s.ledger.getWallet("alice")).paidGemsTotal, 0);
  state["2000000777"] = "ok";
  r = await run(s.sync, { method: "POST", headers: auth });
  assert.equal(r.body.apple.reversed, 1);
  assert.equal((await s.ledger.getWallet("alice")).paidGemsTotal, 280);
});

test("refunds-sync : secret exigé", async () => {
  const s = setup();
  assert.equal((await run(s.sync, { method: "GET" })).statusCode, 401);
  assert.equal((await run(s.sync, { method: "GET", headers: { authorization: "Bearer mauvais-secret-000" } })).statusCode, 401);
  const noSecret = setup({ cronSecret: "" });
  assert.equal((await run(noSecret.sync, { method: "GET", headers: { authorization: "Bearer " } })).statusCode, 401);
  assert.equal(s.calls.voided, 0);
});

test("Suppression de compte : portefeuille effacé, achats anonymisés, pas de recrédit par un autre compte", async () => {
  const s = setup();
  await run(s.verify, { body: { platform: "android", sku: "gems_250", purchaseToken: "tok-del" }, headers: user("carol") });
  await run(s.verify, { body: { platform: "android", sku: "gems_250", purchaseToken: "tok-autre" }, headers: user("dave") });
  const del = await run(s.forget, { body: {}, headers: user("carol") });
  assert.equal(del.statusCode, 200);
  assert.equal(del.body.anonymized, 1);
  assert.equal(s.ledger.wallets.has("carol"), false);
  const rec = s.ledger.tx.get(ledgerKey("android", "tok-del"));
  assert.equal(rec.uid, DELETED_UID);
  assert.equal(rec.orderId, undefined);
  assert.equal(s.ledger.tx.get(ledgerKey("android", "tok-autre")).uid, "dave");
  const reuse = await run(s.verify, { body: { platform: "android", sku: "gems_250", purchaseToken: "tok-del" }, headers: user("erin") });
  assert.equal(reuse.statusCode, 409);
  const again = await run(s.forget, { body: {}, headers: user("carol") });
  assert.equal(again.body.anonymized, 0);
  assert.equal((await run(s.forget, { body: {}, headers: {} })).statusCode, 401);
  const off = setup({ enabled: false });
  const r = await run(off.forget, { body: {}, headers: user("carol") });
  assert.equal(r.statusCode, 200);
  assert.equal(r.body.skipped, "verification_disabled");
});

test("Remboursement d'un achat d'un compte supprimé : rien à retirer, achat marqué", async () => {
  const s = setup({ voided: [{ purchaseToken: "tok-del" }] });
  await run(s.verify, { body: { platform: "android", sku: "gems_250", purchaseToken: "tok-del" }, headers: user("carol") });
  await run(s.forget, { body: {}, headers: user("carol") });
  const r = await run(s.sync, { method: "GET", headers: { authorization: "Bearer cron-secret-0123456789" } });
  assert.equal(r.body.google.refunded, 1);
  assert.equal(s.ledger.tx.get(ledgerKey("android", "tok-del")).refunded, true);
});
