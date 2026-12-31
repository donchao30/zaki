const FIRESTORE_BASE = "https://firestore.googleapis.com/v1";

function docUrl(projectId, uid) {
  return `${FIRESTORE_BASE}/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/joueurs/${encodeURIComponent(uid)}`;
}

export async function saveEncryptedBlob({ projectId = "zaki-14cfe", uid, idToken, blob, fetchImpl = fetch }) {
  const url = docUrl(projectId, uid) + "?updateMask.fieldPaths=appleRevoke";
  const res = await fetchImpl(url, {
    method: "PATCH",
    headers: {
      Authorization: "Bearer " + idToken,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      fields: {
        appleRevoke: { stringValue: blob }
      }
    })
  });
  if (!res.ok) {
    const err = new Error("firestore_write_failed:" + res.status);
    err.status = 502;
    throw err;
  }
  return true;
}

export async function readEncryptedBlob({ projectId = "zaki-14cfe", uid, idToken, fetchImpl = fetch }) {
  const url = docUrl(projectId, uid) + "?mask.fieldPaths=appleRevoke";
  const res = await fetchImpl(url, {
    method: "GET",
    headers: {
      Authorization: "Bearer " + idToken
    }
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    const err = new Error("firestore_read_failed:" + res.status);
    err.status = 502;
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  return data?.fields?.appleRevoke?.stringValue || null;
}

export async function clearEncryptedBlob({ projectId = "zaki-14cfe", uid, idToken, fetchImpl = fetch }) {
  const url = docUrl(projectId, uid) + "?updateMask.fieldPaths=appleRevoke";
  await fetchImpl(url, {
    method: "PATCH",
    headers: {
      Authorization: "Bearer " + idToken,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ fields: {} })
  }).catch(() => {});
}
