import crypto from "node:crypto";

// Jeton d'accès OAuth2 pour un compte de service Google (JWT signé RS256, sans dépendance externe).
const cache = new Map();

export function parseServiceAccount(raw) {
  if (!raw || typeof raw !== "string") return null;
  let txt = raw.trim();
  if (!txt.startsWith("{")) {
    try { txt = Buffer.from(txt, "base64").toString("utf8"); } catch { return null; }
  }
  try {
    const sa = JSON.parse(txt);
    if (!sa.client_email || !sa.private_key) return null;
    return { client_email: sa.client_email, private_key: String(sa.private_key).replace(/\\n/g, "\n") };
  } catch {
    return null;
  }
}

export async function serviceAccountToken(sa, scope, { fetchImpl = fetch, nowSec = Math.floor(Date.now() / 1000) } = {}) {
  if (!sa) throw Object.assign(new Error("missing_service_account"), { status: 503 });
  const key = sa.client_email + "|" + scope;
  const hit = cache.get(key);
  if (hit && hit.exp > nowSec + 60) return hit.token;
  const h = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const p = Buffer.from(JSON.stringify({
    iss: sa.client_email, scope, aud: "https://oauth2.googleapis.com/token", iat: nowSec, exp: nowSec + 3600
  })).toString("base64url");
  const sig = crypto.sign("RSA-SHA256", Buffer.from(h + "." + p), sa.private_key).toString("base64url");
  const res = await fetchImpl("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: h + "." + p + "." + sig }).toString()
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw Object.assign(new Error("google_oauth_failed:" + res.status), { status: 502 });
  cache.set(key, { token: data.access_token, exp: nowSec + (Number(data.expires_in) || 3600) });
  return data.access_token;
}
