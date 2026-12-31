import { applyCors, extractBearerToken, getEnvConfig, readJsonBody, sendJson } from "../lib/http.mjs";
import { verifyFirebaseIdToken } from "../lib/firebase.mjs";
import { exchangeAuthCode } from "../lib/apple.mjs";
import { encryptTokenPayload } from "../lib/crypto.mjs";
import { saveEncryptedBlob } from "../lib/firestore.mjs";

export function createAppleTokenHandler(deps = {}) {
  const fetchImpl = deps.fetchImpl || fetch;
  const verifyIdToken = deps.verifyFirebaseIdToken || verifyFirebaseIdToken;
  const getConfig = deps.getEnvConfig || getEnvConfig;

  return async function handler(req, res) {
    const corsOk = applyCors(req, res, deps.env || process.env);
    if (req.method === "OPTIONS") { res.statusCode = corsOk ? 204 : 403; res.end(); return; }
    if (!corsOk) { sendJson(res, 403, { ok: false, error: "origin_not_allowed" }); return; }
    if (req.method !== "POST") { sendJson(res, 405, { ok: false, error: "method_not_allowed" }); return; }

    try {
      const cfg = getConfig(deps.env || process.env);
      if (!cfg.privateKeyPem || !cfg.encKeyHex) {
        sendJson(res, 503, { ok: false, error: "server_not_configured" });
        return;
      }
      const body = await readJsonBody(req);
      const idToken = extractBearerToken(req, body);
      const auth = await verifyIdToken(idToken, { projectId: cfg.projectId, fetchImpl });
      if (auth.provider !== "apple.com") {
        sendJson(res, 400, { ok: false, error: "not_apple_provider" });
        return;
      }
      const code = typeof body.authorizationCode === "string" ? body.authorizationCode.trim() : "";
      const platform = typeof body.platform === "string" ? body.platform.trim() : "";
      if (!code) {
        sendJson(res, 400, { ok: false, error: "missing_authorization_code" });
        return;
      }

      const exchanged = await exchangeAuthCode({
        code,
        platform,
        teamId: cfg.teamId,
        keyId: cfg.keyId,
        privateKeyPem: cfg.privateKeyPem,
        fetchImpl
      });
      if (!exchanged.refreshToken) {
        sendJson(res, 502, { ok: false, error: "apple_refresh_token_missing" });
        return;
      }

      const blob = encryptTokenPayload(
        { rt: exchanged.refreshToken, cid: exchanged.clientId, savedAt: Date.now() },
        cfg.encKeyHex,
        auth.uid
      );

      await saveEncryptedBlob({
        projectId: cfg.projectId,
        uid: auth.uid,
        idToken,
        blob,
        fetchImpl
      });

      sendJson(res, 200, { ok: true, stored: true });
    } catch (err) {
      const status = err && typeof err.status === "number" ? err.status : 500;
      sendJson(res, status, { ok: false, error: (err && err.message) || "internal_error" });
    }
  };
}

export default createAppleTokenHandler();
