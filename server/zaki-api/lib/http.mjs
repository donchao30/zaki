const PROD_ORIGINS = new Set([
  "https://donchao30.github.io"
]);

export function isAllowedOrigin(origin, env = process.env) {
  if (!origin) return false;
  if (PROD_ORIGINS.has(origin)) return true;
  if (env.ZAKI_EXTRA_ORIGINS) {
    for (const extra of env.ZAKI_EXTRA_ORIGINS.split(",").map(s => s.trim()).filter(Boolean)) {
      if (origin === extra) return true;
    }
  }
  if (env.ZAKI_ALLOW_LOCAL_ORIGIN === "1" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }
  return false;
}

export function applyCors(req, res, env = process.env) {
  const origin = req.headers?.origin || "";
  res.setHeader("Vary", "Origin");
  res.setHeader("Cache-Control", "no-store");
  if (isAllowedOrigin(origin, env)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Max-Age", "86400");
    return true;
  }
  return !origin; // allow server-to-server / curl without Origin header
}

export function extractBearerToken(req, body) {
  const auth = req.headers?.authorization || req.headers?.Authorization || "";
  if (typeof auth === "string" && auth.startsWith("Bearer ")) {
    return auth.slice(7).trim();
  }
  if (body && typeof body.idToken === "string") {
    return body.idToken.trim();
  }
  return "";
}

export async function readJsonBody(req, maxBytes = 16384) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch { throw Object.assign(new Error("invalid_json"), { status: 400 }); }
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) throw Object.assign(new Error("payload_too_large"), { status: 413 });
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("invalid_json"), { status: 400 });
  }
}

export function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(obj));
}

export function getEnvConfig(env = process.env) {
  return {
    teamId: env.APPLE_TEAM_ID || "2R9W3D6VL6",
    keyId: env.APPLE_KEY_ID || "8AG8NB9J5U",
    privateKeyPem: env.APPLE_PRIVATE_KEY || "",
    encKeyHex: env.ZAKI_TOKEN_ENC_KEY || "",
    projectId: env.FIREBASE_PROJECT_ID || "zaki-14cfe"
  };
}
