import { applyCors, extractBearerToken, getEnvConfig, readJsonBody, sendJson } from "../lib/http.mjs";
import { verifyFirebaseIdToken } from "../lib/firebase.mjs";
import { exchangeAuthCode, revokeAppleToken } from "../lib/apple.mjs";
import { decryptTokenPayload } from "../lib/crypto.mjs";
import { clearEncryptedBlob, readEncryptedBlob } from "../lib/firestore.mjs";

export function createAppleRevokeHandler(deps = {}) {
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
        sendJson(res, 200, { ok: true, revoked: false, reason: "not_apple_provider" });
        return;
      }

      const freshCode = typeof body.authorizationCode === "string" ? body.authorizationCode.trim() : "";
      const platform = typeof body.platform === "string" ? body.platform.trim() : "";

      // 1. Try stored encrypted refresh token from Firestore joueurs/{uid}.appleRevoke
      let stored = null;
      const blob = await readEncryptedBlob({ projectId: cfg.projectId, uid: auth.uid, idToken, fetchImpl });
      if (blob) {
        try {
          stored = decryptTokenPayload(blob, cfg.encKeyHex, auth.uid);
        } catch {
          stored = null;
        }
      }

      if (stored) {
        try {
          await revokeAppleToken({
            token: stored.rt,
            tokenTypeHint: "refresh_token",
            clientId: stored.cid,
            teamId: cfg.teamId,
            keyId: cfg.keyId,
            privateKeyPem: cfg.privateKeyPem,
            fetchImpl
          });
          await clearEncryptedBlob({ projectId: cfg.projectId, uid: auth.uid, idToken, fetchImpl });
          sendJson(res, 200, { ok: true, revoked: true, source: "stored_refresh_token" });
          return;
        } catch (err) {
          if (!freshCode) throw err;
          // If stored token failed and caller also supplied a fresh authorizationCode, fall through to try it.
        }
      }

      // 2. Legacy user or fallback: exchange fresh authorizationCode and immediately revoke
      if (freshCode && platform) {
        const exchanged = await exchangeAuthCode({
          code: freshCode,
          platform,
          teamId: cfg.teamId,
          keyId: cfg.keyId,
          privateKeyPem: cfg.privateKeyPem,
          fetchImpl
        });
        const tok = exchanged.refreshToken || exchanged.accessToken;
        const hint = exchanged.refreshToken ? "refresh_token" : "access_token";
        await revokeAppleToken({
          token: tok,
          tokenTypeHint: hint,
          clientId: exchanged.clientId,
          teamId: cfg.teamId,
          keyId: cfg.keyId,
          privateKeyPem: cfg.privateKeyPem,
          fetchImpl
        });
        await clearEncryptedBlob({ projectId: cfg.projectId, uid: auth.uid, idToken, fetchImpl });
        sendJson(res, 200, { ok: true, revoked: true, source: "fresh_authorization_code" });
        return;
      }

      // 3. Neither stored token nor fresh code available -> ask client to re-authenticate with Apple
      sendJson(res, 409, { ok: false, error: "reauth_required" });
    } catch (err) {
      const status = err && typeof err.status === "number" ? err.status : 500;
      sendJson(res, status, { ok: false, error: (err && err.message) || "internal_error" });
    }
  };
}

export default createAppleRevokeHandler();
