import crypto from "node:crypto";

const CERTS_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

let cachedCerts = null;
let cachedCertsExpMs = 0;

export function resetCertCache() {
  cachedCerts = null;
  cachedCertsExpMs = 0;
}

async function getGoogleCerts(fetchImpl = fetch) {
  const now = Date.now();
  if (cachedCerts && now < cachedCertsExpMs) return cachedCerts;
  const res = await fetchImpl(CERTS_URL);
  if (!res.ok) throw new Error("google_certs_fetch_failed:" + res.status);
  const cc = res.headers?.get?.("cache-control") || "";
  const m = /max-age=(\d+)/i.exec(cc);
  const maxAgeSec = m ? Number(m[1]) : 3600;
  const certs = await res.json();
  cachedCerts = certs;
  cachedCertsExpMs = now + Math.max(60, maxAgeSec) * 1000;
  return certs;
}

function decodeJwtPart(b64url) {
  return JSON.parse(Buffer.from(b64url, "base64url").toString("utf8"));
}

export async function verifyFirebaseIdToken(idToken, { projectId = "zaki-14cfe", fetchImpl = fetch, certsOverride = null, nowSec = Math.floor(Date.now() / 1000) } = {}) {
  if (!idToken || typeof idToken !== "string") {
    const err = new Error("missing_id_token");
    err.status = 401;
    throw err;
  }
  const parts = idToken.split(".");
  if (parts.length !== 3) {
    const err = new Error("malformed_id_token");
    err.status = 401;
    throw err;
  }
  let header, payload;
  try {
    header = decodeJwtPart(parts[0]);
    payload = decodeJwtPart(parts[1]);
  } catch {
    const err = new Error("malformed_id_token");
    err.status = 401;
    throw err;
  }
  if (header.alg !== "RS256" || !header.kid) {
    const err = new Error("invalid_token_header");
    err.status = 401;
    throw err;
  }

  const certs = certsOverride || await getGoogleCerts(fetchImpl);
  const cert = certs[header.kid];
  if (!cert) {
    const err = new Error("unknown_token_kid");
    err.status = 401;
    throw err;
  }

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(parts[0] + "." + parts[1]);
  verifier.end();
  const sig = Buffer.from(parts[2], "base64url");
  if (!verifier.verify(cert, sig)) {
    const err = new Error("invalid_token_signature");
    err.status = 401;
    throw err;
  }

  const expectedIss = "https://securetoken.google.com/" + projectId;
  if (payload.aud !== projectId || payload.iss !== expectedIss) {
    const err = new Error("invalid_token_audience");
    err.status = 401;
    throw err;
  }
  if (!payload.sub || typeof payload.sub !== "string" || payload.sub.length > 128) {
    const err = new Error("invalid_token_subject");
    err.status = 401;
    throw err;
  }
  if (typeof payload.exp !== "number" || payload.exp <= nowSec) {
    const err = new Error("token_expired");
    err.status = 401;
    throw err;
  }
  if (typeof payload.iat !== "number" || payload.iat > nowSec + 60) {
    const err = new Error("invalid_token_iat");
    err.status = 401;
    throw err;
  }

  return {
    uid: payload.sub,
    provider: (payload.firebase && payload.firebase.sign_in_provider) || "",
    authTime: payload.auth_time || 0
  };
}
