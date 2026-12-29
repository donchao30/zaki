package fr.zaki.jeu;

import android.app.Activity;
import android.util.Base64;
import android.util.Log;

import androidx.annotation.NonNull;

import com.google.android.gms.tasks.Task;
import com.google.firebase.auth.AuthCredential;
import com.google.firebase.auth.AuthResult;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.OAuthCredential;
import com.google.firebase.auth.OAuthProvider;

import org.json.JSONObject;

import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.IdentityHashMap;
import java.util.List;

/**
 * Sign in with Apple via le SDK Firebase Auth (Custom Tabs).
 * Firebase gère le form_post vers /__/auth/handler et le retour genericidp://.
 * On récupère ensuite l'idToken Apple et le nonce brut pour le jeu JS.
 */
final class ZakiAppleAuth {
    static final String TAG = "ZakiApple";

    interface Callback {
        void onSuccess(String idToken, String rawNonce);
        void onError(String message);
    }

    private ZakiAppleAuth() {}

    static void start(Activity activity, Callback callback) {
        if (!ZakiFirebase.ensureAuthApp(activity)) {
            callback.onError("erreur");
            return;
        }
        FirebaseAuth auth = FirebaseAuth.getInstance();
        Task<AuthResult> pending = auth.getPendingAuthResult();
        if (pending != null) {
            attach(pending, callback);
            return;
        }
        OAuthProvider provider = OAuthProvider.newBuilder("apple.com")
                .setScopes(Arrays.asList("email", "name"))
                .addCustomParameter("locale", "fr")
                .build();
        // Ne pas lier les listeners à l'Activity : Custom Tabs la met en arrière-plan
        // et un listener activity-scoped serait détaché avant le résultat.
        attach(auth.startActivityForSignInWithProvider(activity, provider), callback);
    }

    static void resumePending(Activity activity, Callback callback) {
        if (!ZakiFirebase.ensureAuthApp(activity)) return;
        Task<AuthResult> pending = FirebaseAuth.getInstance().getPendingAuthResult();
        if (pending != null) attach(pending, callback);
    }

    private static void attach(@NonNull Task<AuthResult> task, Callback callback) {
        task.addOnSuccessListener(result -> {
            try {
                AuthCredential raw = result.getCredential();
                if (!(raw instanceof OAuthCredential)) {
                    callback.onError("erreur");
                    return;
                }
                OAuthCredential cred = (OAuthCredential) raw;
                String idToken = cred.getIdToken();
                if (idToken == null || idToken.isEmpty()) {
                    callback.onError("erreur");
                    return;
                }
                String nonceClaim = jwtClaim(idToken, "nonce");
                String rawNonce = "";
                if (nonceClaim != null && !nonceClaim.isEmpty()) {
                    rawNonce = recoverRawNonce(cred, nonceClaim);
                    if (rawNonce == null || rawNonce.isEmpty()) {
                        Log.w(TAG, "Apple idToken has nonce claim but raw nonce was not recovered");
                        callback.onError("erreur");
                        return;
                    }
                }
                try { FirebaseAuth.getInstance().signOut(); } catch (Exception ignored) { }
                callback.onSuccess(idToken, rawNonce);
            } catch (Exception e) {
                Log.w(TAG, "Apple credential parse", e);
                callback.onError("erreur");
            }
        }).addOnFailureListener(e -> {
            Log.w(TAG, "Apple sign-in failed", e);
            callback.onError(isCancel(e) ? "annulé" : "erreur");
        });
    }

    static boolean isCancel(Exception e) {
        if (e == null) return false;
        String blob = (String.valueOf(e.getClass().getName()) + " "
                + String.valueOf(e.getMessage()) + " "
                + (e instanceof FirebaseAuthException ? ((FirebaseAuthException) e).getErrorCode() : "")
        ).toLowerCase();
        return blob.contains("cancel") || blob.contains("canceled") || blob.contains("cancelled")
                || blob.contains("web_context_canceled") || blob.contains("user_cancelled");
    }

    /**
     * Le SDK garde le nonce brut sur le credential, sans API publique.
     * On le retrouve en vérifiant SHA-256(candidat) == claim nonce du JWT Apple.
     */
    static String recoverRawNonce(Object credential, String nonceClaim) {
        if (credential == null || nonceClaim == null || nonceClaim.isEmpty()) return null;
        try {
            Method m = credential.getClass().getMethod("getRawNonce");
            Object v = m.invoke(credential);
            if (v instanceof String && nonceClaim.equalsIgnoreCase(sha256((String) v))) {
                return (String) v;
            }
        } catch (Exception ignored) { }
        List<String> candidates = new ArrayList<>();
        collectStrings(credential, candidates, new IdentityHashMap<>(), 0);
        for (String candidate : candidates) {
            if (nonceClaim.equalsIgnoreCase(sha256(candidate))) return candidate;
        }
        return null;
    }

    static void collectStrings(Object obj, List<String> out, IdentityHashMap<Object, Boolean> seen, int depth) {
        if (obj == null || depth > 3 || seen.containsKey(obj)) return;
        seen.put(obj, Boolean.TRUE);
        Class<?> type = obj.getClass();
        if (type == String.class) {
            String s = (String) obj;
            if (!s.isEmpty() && s.length() < 512) out.add(s);
            return;
        }
        if (type.isPrimitive() || type.isEnum() || obj instanceof Number || obj instanceof Boolean) return;
        if (type.getName().startsWith("java.") || type.getName().startsWith("android.")) return;
        for (Class<?> c = type; c != null && c != Object.class; c = c.getSuperclass()) {
            for (Field f : c.getDeclaredFields()) {
                try {
                    f.setAccessible(true);
                    Object v = f.get(obj);
                    if (v instanceof String) {
                        String s = (String) v;
                        if (!s.isEmpty() && s.length() < 512) out.add(s);
                    } else if (v != null) {
                        collectStrings(v, out, seen, depth + 1);
                    }
                } catch (Exception ignored) { }
            }
        }
    }

    static String jwtClaim(String jwt, String claim) {
        try {
            String[] parts = jwt.split("\\.");
            if (parts.length < 2) return null;
            byte[] decoded = Base64.decode(parts[1], Base64.URL_SAFE | Base64.NO_WRAP | Base64.NO_PADDING);
            JSONObject payload = new JSONObject(new String(decoded, StandardCharsets.UTF_8));
            String value = payload.optString(claim, "");
            return value.isEmpty() ? null : value;
        } catch (Exception e) {
            return null;
        }
    }

    static String sha256(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hash = md.digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(hash.length * 2);
            for (byte b : hash) sb.append(String.format("%02x", b));
            return sb.toString();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
