import { parseServiceAccount } from "./google-auth.mjs";

export function getPurchaseConfig(env = process.env) {
  return {
    projectId: env.FIREBASE_PROJECT_ID || "zaki-14cfe",
    ledgerSa: parseServiceAccount(env.ZAKI_FIREBASE_SA || ""),
    playSa: parseServiceAccount(env.ZAKI_PLAY_SA || ""),
    apple: {
      issuerId: env.APPLE_IAP_ISSUER_ID || env.ASC_ISSUER_ID || "89c1998b-00e3-4d9d-8e96-fbe9f9751caf",
      keyId: env.APPLE_IAP_KEY_ID || "",
      privateKeyPem: env.APPLE_IAP_PRIVATE_KEY || ""
    },
    // Les achats Sandbox (TestFlight, testeurs Apple) sont acceptés tant que ce réglage n'est pas "0".
    allowSandbox: env.ZAKI_IAP_ALLOW_SANDBOX !== "0",
    // Interrupteur général : tant qu'il n'est pas "1", les nouvelles routes répondent 503 et rien n'est crédité.
    enabled: env.ZAKI_IAP_ENABLED === "1"
  };
}
