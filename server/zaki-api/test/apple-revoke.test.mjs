import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { encryptTokenPayload, decryptTokenPayload } from "../lib/crypto.mjs";
import { makeClientSecret, exchangeAuthCode, revokeAppleToken, APPLE_TOKEN_URL, APPLE_REVOKE_URL } from "../lib/apple.mjs";
import { verifyFirebaseIdToken, resetCertCache } from "../lib/firebase.mjs";
import { createAppleTokenHandler } from "../api/apple-token.mjs";
import { createAppleRevokeHandler } from "../api/apple-revoke.mjs";

const { privateKey: ecPrivObj, publicKey: ecPubObj } = crypto.generateKeyPairSync("ec", { namedCurve: "P-256" });
const EC_PRIV_PEM = ecPrivObj.export({ type: "pkcs8", format: "pem" });
const ENC_KEY = crypto.randomBytes(32).toString("hex");

// Self-signed RSA keypair for mocking Firebase ID tokens
const { privateKey: rsaPriv, publicKey: rsaPub } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
const RSA_PUB_PEM = rsaPub.export({ type: "spki", format: "pem" });

function makeMockFirebaseJwt(overrides = {}) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", kid: "test-kid-1" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({
    iss: "https://securetoken.google.com/zaki-14cfe",
    aud: "zaki-14cfe",
    sub: "uid_apple_123",
    iat: now - 10,
    exp: now + 3600,
    auth_time: now - 10,
    firebase: { sign_in_provider: "apple.com" },
    ...overrides
  })).toString("base64url");
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(header + "." + payload);
  signer.end();
  const sig = signer.sign(rsaPriv).toString("base64url");
  return header + "." + payload + "." + sig;
}

function mockRes() {
  const headers = {};
  let body = "";
  return {
    statusCode: 200,
    headers,
    setHeader(k, v) { headers[k.toLowerCase()] = v; },
    end(chunk = "") { body += chunk; },
    json() { return JSON.parse(body); }
  };
}

test("AES-256-GCM encrypt/decrypt roundtrip and AAD uid binding", () => {
  const blob = encryptTokenPayload({ rt: "r_abc123", cid: "fr.zaki.jeu", savedAt: 1700000000000 }, ENC_KEY, "uid_1");
  assert.ok(blob.startsWith("v1."));
  const dec = decryptTokenPayload(blob, ENC_KEY, "uid_1");
  assert.equal(dec.rt, "r_abc123");
  assert.equal(dec.cid, "fr.zaki.jeu");
  assert.equal(dec.uid, "uid_1");

  // Replaying another user's blob fails AAD check
  assert.throws(() => decryptTokenPayload(blob, ENC_KEY, "uid_2"));
  // Tampering fails auth tag check
  assert.throws(() => decryptTokenPayload(blob.slice(0, -2) + "xx", ENC_KEY, "uid_1"));
});

test("Apple client_secret ES256 JWT has valid claims and IEEE-P1363 signature", () => {
  const jwt = makeClientSecret({
    teamId: "2R9W3D6VL6",
    keyId: "8AG8NB9J5U",
    clientId: "fr.zaki.jeu",
    privateKeyPem: EC_PRIV_PEM,
    nowSec: 1700000000
  });
  const [h, p, s] = jwt.split(".");
  const header = JSON.parse(Buffer.from(h, "base64url").toString("utf8"));
  const payload = JSON.parse(Buffer.from(p, "base64url").toString("utf8"));
  assert.deepEqual(header, { alg: "ES256", kid: "8AG8NB9J5U" });
  assert.equal(payload.iss, "2R9W3D6VL6");
  assert.equal(payload.aud, "https://appleid.apple.com");
  assert.equal(payload.sub, "fr.zaki.jeu");
  assert.equal(payload.exp - payload.iat, 300);

  const sigBuf = Buffer.from(s, "base64url");
  assert.equal(sigBuf.length, 64);
  const verified = crypto.verify("sha256", Buffer.from(h + "." + p), { key: ecPubObj, dsaEncoding: "ieee-p1363" }, sigBuf);
  assert.equal(verified, true);
});

test("verifyFirebaseIdToken accepts valid RS256 token and rejects expired/wrong-aud tokens", async () => {
  resetCertCache();
  const valid = makeMockFirebaseJwt();
  const res = await verifyFirebaseIdToken(valid, { projectId: "zaki-14cfe", certsOverride: { "test-kid-1": RSA_PUB_PEM } });
  assert.equal(res.uid, "uid_apple_123");
  assert.equal(res.provider, "apple.com");

  const expired = makeMockFirebaseJwt({ exp: Math.floor(Date.now() / 1000) - 60 });
  await assert.rejects(() => verifyFirebaseIdToken(expired, { projectId: "zaki-14cfe", certsOverride: { "test-kid-1": RSA_PUB_PEM } }), /token_expired/);

  const wrongAud = makeMockFirebaseJwt({ aud: "other-project" });
  await assert.rejects(() => verifyFirebaseIdToken(wrongAud, { projectId: "zaki-14cfe", certsOverride: { "test-kid-1": RSA_PUB_PEM } }), /invalid_token_audience/);
});

test("Full sign-in (/api/apple-token) -> delete (/api/apple-revoke) flow with mocked Apple & Firestore", async () => {
  const firestoreMem = new Map();
  const appleCalls = [];

  const mockFetch = async (url, init = {}) => {
    if (url === APPLE_TOKEN_URL) {
      const params = new URLSearchParams(init.body);
      appleCalls.push({ url, client_id: params.get("client_id"), code: params.get("code"), redirect_uri: params.get("redirect_uri") });
      return new Response(JSON.stringify({ refresh_token: "rt_mock_ios_999", access_token: "at_mock_1" }), { status: 200 });
    }
    if (url === APPLE_REVOKE_URL) {
      const params = new URLSearchParams(init.body);
      appleCalls.push({ url, client_id: params.get("client_id"), token: params.get("token"), hint: params.get("token_type_hint") });
      return new Response("", { status: 200 });
    }
    if (url.includes("firestore.googleapis.com")) {
      const uid = "uid_apple_123";
      if (init.method === "PATCH") {
        const parsed = JSON.parse(init.body);
        const val = parsed?.fields?.appleRevoke?.stringValue || null;
        if (val) firestoreMem.set(uid, val);
        else firestoreMem.delete(uid);
        return new Response(JSON.stringify({ name: "doc" }), { status: 200 });
      }
      if (init.method === "GET") {
        const val = firestoreMem.get(uid);
        if (!val) return new Response("Not found", { status: 404 });
        return new Response(JSON.stringify({ fields: { appleRevoke: { stringValue: val } } }), { status: 200 });
      }
    }
    throw new Error("Unexpected fetch: " + url);
  };

  const env = {
    APPLE_TEAM_ID: "2R9W3D6VL6",
    APPLE_KEY_ID: "8AG8NB9J5U",
    APPLE_PRIVATE_KEY: EC_PRIV_PEM,
    ZAKI_TOKEN_ENC_KEY: ENC_KEY,
    FIREBASE_PROJECT_ID: "zaki-14cfe"
  };
  const verifyStub = (tok, opts) => verifyFirebaseIdToken(tok, { ...opts, certsOverride: { "test-kid-1": RSA_PUB_PEM } });
  const tokenHandler = createAppleTokenHandler({ fetchImpl: mockFetch, verifyFirebaseIdToken: verifyStub, env });
  const revokeHandler = createAppleRevokeHandler({ fetchImpl: mockFetch, verifyFirebaseIdToken: verifyStub, env });

  const idToken = makeMockFirebaseJwt();

  // 1. Sign-in stores encrypted refresh token
  const res1 = mockRes();
  await tokenHandler({
    method: "POST",
    headers: { origin: "https://donchao30.github.io", authorization: "Bearer " + idToken },
    body: { authorizationCode: "c_ios_code_1", platform: "ios" }
  }, res1);
  assert.equal(res1.statusCode, 200);
  assert.deepEqual(res1.json(), { ok: true, stored: true });
  assert.equal(res1.headers["access-control-allow-origin"], "https://donchao30.github.io");
  assert.ok(firestoreMem.get("uid_apple_123")?.startsWith("v1."));

  // 2. Delete revokes stored refresh token and clears blob
  const res2 = mockRes();
  await revokeHandler({
    method: "POST",
    headers: { origin: "https://donchao30.github.io", authorization: "Bearer " + idToken },
    body: {}
  }, res2);
  assert.equal(res2.statusCode, 200);
  assert.deepEqual(res2.json(), { ok: true, revoked: true, source: "stored_refresh_token" });
  assert.equal(firestoreMem.has("uid_apple_123"), false);
  assert.equal(appleCalls[0].client_id, "fr.zaki.jeu");
  assert.equal(appleCalls[0].redirect_uri, null);
  assert.equal(appleCalls[1].url, APPLE_REVOKE_URL);
  assert.equal(appleCalls[1].token, "rt_mock_ios_999");

  // 3. Legacy user (no stored token, no fresh code) -> 409 reauth_required
  const res3 = mockRes();
  await revokeHandler({
    method: "POST",
    headers: { origin: "https://donchao30.github.io", authorization: "Bearer " + idToken },
    body: {}
  }, res3);
  assert.equal(res3.statusCode, 409);
  assert.deepEqual(res3.json(), { ok: false, error: "reauth_required" });

  // 4. Legacy user after re-auth with fresh Android authorizationCode -> exchanges + revokes
  const res4 = mockRes();
  await revokeHandler({
    method: "POST",
    headers: { origin: "https://donchao30.github.io", authorization: "Bearer " + idToken },
    body: { authorizationCode: "c_android_reauth_2", platform: "android" }
  }, res4);
  assert.equal(res4.statusCode, 200);
  assert.deepEqual(res4.json(), { ok: true, revoked: true, source: "fresh_authorization_code" });
  assert.equal(appleCalls[2].client_id, "fr.zaki.jeu.signin");
  assert.equal(appleCalls[2].redirect_uri, "https://donchao30.github.io/zaki/apple-callback.html");

  // 5. Rejects unknown origin
  const res5 = mockRes();
  await revokeHandler({
    method: "POST",
    headers: { origin: "https://evil.example", authorization: "Bearer " + idToken },
    body: {}
  }, res5);
  assert.equal(res5.statusCode, 403);
});
