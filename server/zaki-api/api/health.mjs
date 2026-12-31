import { applyCors, getEnvConfig, sendJson } from "../lib/http.mjs";

export default async function handler(req, res) {
  applyCors(req, res);
  if (req.method === "OPTIONS") { res.statusCode = 204; res.end(); return; }
  if (req.method !== "GET") { sendJson(res, 405, { ok: false, error: "method_not_allowed" }); return; }
  const cfg = getEnvConfig();
  sendJson(res, 200, {
    ok: true,
    service: "zaki-apple-revoke",
    configured: {
      appleKey: Boolean(cfg.privateKeyPem && cfg.teamId && cfg.keyId),
      encKey: Boolean(cfg.encKeyHex && cfg.encKeyHex.trim().length === 64),
      projectId: cfg.projectId
    }
  });
}
