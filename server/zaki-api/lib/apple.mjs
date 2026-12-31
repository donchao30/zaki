import crypto from "node:crypto";

export const APPLE_TOKEN_URL = "https://appleid.apple.com/auth/token";
export const APPLE_REVOKE_URL = "https://appleid.apple.com/auth/revoke";

export const PLATFORM_CONFIG = {
  ios: {
    clientId: "fr.zaki.jeu",
    redirectUri: null
  },
  android: {
    clientId: "fr.zaki.jeu.signin",
    redirectUri: "https://donchao30.github.io/zaki/apple-callback.html"
  }
};

export function resolvePlatformConfig(platform) {
  const key = String(platform || "").toLowerCase().trim();
  const cfg = PLATFORM_CONFIG[key];
  if (!cfg) {
    const err = new Error("unsupported_platform");
    err.status = 400;
    throw err;
  }
  return cfg;
}

export function normalizePem(raw) {
  if (!raw || typeof raw !== "string") {
    throw new Error("missing_apple_private_key");
  }
  return raw.replace(/\\n/g, "\n").trim();
}

function b64urlJson(obj) {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64url");
}

export function makeClientSecret({ teamId, keyId, clientId, privateKeyPem, nowSec = Math.floor(Date.now() / 1000) }) {
  if (!teamId || !keyId || !clientId || !privateKeyPem) {
    throw new Error("missing_apple_secret_params");
  }
  const header = b64urlJson({ alg: "ES256", kid: keyId });
  const payload = b64urlJson({
    iss: teamId,
    iat: nowSec,
    exp: nowSec + 300,
    aud: "https://appleid.apple.com",
    sub: clientId
  });
  const signingInput = header + "." + payload;
  const key = crypto.createPrivateKey(normalizePem(privateKeyPem));
  const sig = crypto.sign("sha256", Buffer.from(signingInput, "utf8"), {
    key,
    dsaEncoding: "ieee-p1363"
  });
  return signingInput + "." + sig.toString("base64url");
}

export async function exchangeAuthCode({ code, platform, teamId, keyId, privateKeyPem, fetchImpl = fetch }) {
  if (!code || typeof code !== "string" || code.length > 2048) {
    const err = new Error("invalid_authorization_code");
    err.status = 400;
    throw err;
  }
  const { clientId, redirectUri } = resolvePlatformConfig(platform);
  const clientSecret = makeClientSecret({ teamId, keyId, clientId, privateKeyPem });

  const form = new URLSearchParams();
  form.set("client_id", clientId);
  form.set("client_secret", clientSecret);
  form.set("code", code.trim());
  form.set("grant_type", "authorization_code");
  if (redirectUri) form.set("redirect_uri", redirectUri);

  const res = await fetchImpl(APPLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString()
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error("apple_token_exchange_failed:" + (data.error || res.status));
    err.status = res.status >= 500 ? 502 : 400;
    err.appleError = data.error || String(res.status);
    throw err;
  }
  if (!data.refresh_token && !data.access_token) {
    const err = new Error("apple_token_missing");
    err.status = 502;
    throw err;
  }
  return {
    clientId,
    refreshToken: data.refresh_token || null,
    accessToken: data.access_token || null
  };
}

export async function revokeAppleToken({ token, tokenTypeHint = "refresh_token", clientId, teamId, keyId, privateKeyPem, fetchImpl = fetch }) {
  if (!token || typeof token !== "string") {
    throw new Error("missing_token_to_revoke");
  }
  const allowedClients = new Set(Object.values(PLATFORM_CONFIG).map(c => c.clientId));
  if (!allowedClients.has(clientId)) {
    throw new Error("invalid_client_id");
  }
  const clientSecret = makeClientSecret({ teamId, keyId, clientId, privateKeyPem });

  const form = new URLSearchParams();
  form.set("client_id", clientId);
  form.set("client_secret", clientSecret);
  form.set("token", token);
  form.set("token_type_hint", tokenTypeHint);

  const res = await fetchImpl(APPLE_REVOKE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString()
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let appleError = String(res.status);
    try { appleError = JSON.parse(text).error || appleError; } catch {}
    const err = new Error("apple_revoke_failed:" + appleError);
    err.status = 502;
    err.appleError = appleError;
    throw err;
  }
  return { ok: true };
}
