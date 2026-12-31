import crypto from "node:crypto";

const VERSION = "v1";

function parseKey(keyHex) {
  if (!keyHex || typeof keyHex !== "string") {
    throw new Error("missing_enc_key");
  }
  const clean = keyHex.trim();
  const buf = Buffer.from(clean, "hex");
  if (buf.length !== 32) {
    throw new Error("invalid_enc_key_length");
  }
  return buf;
}

export function encryptTokenPayload(payload, keyHex, uid) {
  if (!uid || typeof uid !== "string") throw new Error("missing_uid");
  const key = parseKey(keyHex);
  const iv = crypto.randomBytes(12);
  const aad = Buffer.from("zaki-apple:" + uid, "utf8");
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(aad);
  const plaintext = Buffer.from(JSON.stringify({ ...payload, uid }), "utf8");
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [
    VERSION,
    iv.toString("base64url"),
    tag.toString("base64url"),
    ciphertext.toString("base64url")
  ].join(".");
}

export function decryptTokenPayload(blob, keyHex, uid) {
  if (!blob || typeof blob !== "string") throw new Error("invalid_blob");
  if (!uid || typeof uid !== "string") throw new Error("missing_uid");
  const parts = blob.split(".");
  if (parts.length !== 4 || parts[0] !== VERSION) throw new Error("invalid_blob_format");
  const key = parseKey(keyHex);
  const iv = Buffer.from(parts[1], "base64url");
  const tag = Buffer.from(parts[2], "base64url");
  const ciphertext = Buffer.from(parts[3], "base64url");
  if (iv.length !== 12 || tag.length !== 16) throw new Error("invalid_blob_params");
  const aad = Buffer.from("zaki-apple:" + uid, "utf8");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAAD(aad);
  decipher.setAuthTag(tag);
  const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  const parsed = JSON.parse(plaintext.toString("utf8"));
  if (parsed.uid !== uid || !parsed.rt || !parsed.cid) {
    throw new Error("invalid_blob_payload");
  }
  return parsed;
}
