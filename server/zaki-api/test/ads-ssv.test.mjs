import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { verifyAdmobSsv, createMemoryAdStore } from "../lib/admob-ssv.mjs";
import handler, { _setStoreForTests } from "../api/ads-ssv.mjs";

const { publicKey, privateKey } = crypto.generateKeyPairSync("ec", { namedCurve: "prime256v1" });
const pem = publicKey.export({ type: "spki", format: "pem" });
const keys = { "1234": pem };
const nonce = "a1b2c3d4e5f60718293a4b5c6d7e8f90";
function signed(extra = "", n = nonce, key = privateKey) {
  const content = `ad_network=5450213213286189855&ad_unit=5224354917&custom_data=${n}&reward_amount=1&reward_item=tour&timestamp=1798700000000&transaction_id=18fa792de1bca816048293fc71035638${extra}`;
  const sig = crypto.sign("sha256", Buffer.from(content), key).toString("base64url");
  return `${content}&signature=${sig}&key_id=1234`;
}
function mockRes() { return { headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = b ? JSON.parse(b) : null; } }; }

test("SSV : signature Google valide acceptée", async () => {
  const v = await verifyAdmobSsv(signed(), { override: keys });
  assert.equal(v.ok, true); assert.equal(v.params.customData, nonce);
});
test("SSV : contenu modifié refusé", async () => {
  const q = signed().replace("reward_amount=1", "reward_amount=9");
  const v = await verifyAdmobSsv(q, { override: keys });
  assert.equal(v.ok, false); assert.equal(v.reason, "bad_signature");
});
test("SSV : signé par une autre clé refusé", async () => {
  const other = crypto.generateKeyPairSync("ec", { namedCurve: "prime256v1" }).privateKey;
  const v = await verifyAdmobSsv(signed("", nonce, other), { override: keys });
  assert.equal(v.ok, false);
});
test("SSV : sans signature refusé", async () => {
  const v = await verifyAdmobSsv("custom_data=" + nonce, { override: keys });
  assert.equal(v.ok, false);
});
test("Route : rappel puis réclamation unique", async () => {
  _setStoreForTests(createMemoryAdStore(), keys);
  let res = mockRes();
  await handler({ method: "GET", url: "/api/ads-ssv?" + signed() }, res);
  assert.equal(res.statusCode, 200);
  res = mockRes(); await handler({ method: "GET", url: "/api/ads-ssv?claim=" + nonce }, res);
  assert.equal(res.statusCode, 200);
  res = mockRes(); await handler({ method: "GET", url: "/api/ads-ssv?claim=" + nonce }, res);
  assert.equal(res.statusCode, 409);
  res = mockRes(); await handler({ method: "GET", url: "/api/ads-ssv?claim=" + "f".repeat(32) }, res);
  assert.equal(res.statusCode, 404);
});
test("Route : désactivée par défaut", async () => {
  _setStoreForTests(null);
  const res = mockRes(); await handler({ method: "GET", url: "/api/ads-ssv?" + signed() }, res);
  assert.equal(res.statusCode, 503);
});
