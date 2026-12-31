import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const src = fs.readFileSync("/workspace/zaki-apple-revoke/repo/apple-revoke.js", "utf8");

function loadClient({ ios = true, android = false, baseUrl = "https://zaki-api.vercel.app", fetchImpl }) {
  const window = {
    ZAKI_APPLE_REVOKE_URL: baseUrl,
    ...(ios ? { IOSAuth: { signIn() {} } } : {}),
    ...(android ? { AndroidAuth: { signIn() {} } } : {})
  };
  const ctx = { window, fetch: fetchImpl, console: { warn() {} } };
  vm.runInNewContext(src, ctx);
  return window;
}

const mockAppleUser = {
  providerData: [{ providerId: "apple.com" }],
  getIdToken: async () => "fb_id_token_xyz"
};

const mockGoogleUser = {
  providerData: [{ providerId: "google.com" }],
  getIdToken: async () => "fb_id_token_g"
};

test("client onSignIn sends authorizationCode + platform to /api/apple-token and clears code", async () => {
  const calls = [];
  const win = loadClient({
    ios: true,
    fetchImpl: async (url, init) => {
      calls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
      return { ok: true, status: 200, json: async () => ({ ok: true, stored: true }) };
    }
  });
  const res = await win.ZakiAppleRevoke.onSignIn(mockAppleUser, "code_ios_1");
  assert.equal(res.ok, true);
  assert.equal(win.__zakiAppleCode, "");
  assert.equal(calls[0].url, "https://zaki-api.vercel.app/api/apple-token");
  assert.equal(calls[0].headers.Authorization, "Bearer fb_id_token_xyz");
  assert.deepEqual(calls[0].body, { authorizationCode: "code_ios_1", platform: "ios" });
});

test("client revokeBeforeDelete skips non-Apple users and skips when URL unset", async () => {
  let called = false;
  const win = loadClient({ fetchImpl: async () => { called = true; } });
  const r1 = await win.ZakiAppleRevoke.revokeBeforeDelete(mockGoogleUser);
  assert.equal(r1.skipped, true);
  assert.equal(called, false);

  win.ZAKI_APPLE_REVOKE_URL = "";
  const r2 = await win.ZakiAppleRevoke.revokeBeforeDelete(mockAppleUser);
  assert.equal(r2.skipped, true);
  assert.equal(called, false);
});

test("client revokeBeforeDelete rejects with zaki/apple-revoke-failed on server error (no silent continue)", async () => {
  const win = loadClient({
    ios: true,
    fetchImpl: async () => ({ ok: false, status: 502, json: async () => ({ ok: false, error: "apple_revoke_failed" }) })
  });
  await assert.rejects(
    () => win.ZakiAppleRevoke.revokeBeforeDelete(mockAppleUser),
    err => err.code === "zaki/apple-revoke-failed"
  );
});

test("client revokeBeforeDelete triggers zaki/apple-reauth-required on 409 for native iOS, and prevents infinite loop on old Android APK", async () => {
  const winIos = loadClient({
    ios: true,
    fetchImpl: async () => ({ ok: false, status: 409, json: async () => ({ ok: false, error: "reauth_required" }) })
  });
  await assert.rejects(
    () => winIos.ZakiAppleRevoke.revokeBeforeDelete(mockAppleUser),
    err => err.code === "zaki/apple-reauth-required"
  );

  // Old Android APK: re-auth completed without authorizationCode -> must fail cleanly instead of looping
  const winOldAndroid = loadClient({
    ios: false,
    android: true,
    fetchImpl: async () => ({ ok: false, status: 409, json: async () => ({ ok: false, error: "reauth_required" }) })
  });
  winOldAndroid.ZakiAppleRevoke.markReauthWithoutCode();
  await assert.rejects(
    () => winOldAndroid.ZakiAppleRevoke.revokeBeforeDelete(mockAppleUser),
    err => err.code === "zaki/apple-revoke-failed"
  );
});

test("client revokeBeforeDelete does not trap web-only users on 409 reauth_required", async () => {
  const winWeb = loadClient({
    ios: false,
    android: false,
    fetchImpl: async () => ({ ok: false, status: 409, json: async () => ({ ok: false, error: "reauth_required" }) })
  });
  const res = await winWeb.ZakiAppleRevoke.revokeBeforeDelete(mockAppleUser);
  assert.equal(res.ok, true);
  assert.equal(res.skipped, "web_no_code");
});
