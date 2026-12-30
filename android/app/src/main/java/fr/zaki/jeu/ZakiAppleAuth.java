package fr.zaki.jeu;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.util.Log;

import androidx.browser.customtabs.CustomTabsIntent;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;

/**
 * Sign in with Apple sans consommer le jeton côté natif.
 * Custom Tabs + nonce généré par l'appli. Apple revient en fragment vers
 * apple-callback.html, qui renvoie id_token + state à zaki://apple-auth.
 * Le jeu JS utilise ensuite le jeton une seule fois avec le nonce brut.
 */
final class ZakiAppleAuth {
    static final String TAG = "ZakiApple";
    static final String PREFS = "zaki_apple_auth";
    static final String KEY_NONCE = "nonce";
    static final String KEY_STATE = "state";
    static final String KEY_PENDING = "pending";
    static final String KEY_CONSUMED_STATE = "consumed_state";

    static final String CLIENT_ID = "fr.zaki.jeu.signin";
    static final String REDIRECT_URI = "https://donchao30.github.io/zaki/apple-callback.html";
    static final String AUTH_URL = "https://appleid.apple.com/auth/authorize";
    static final String CALLBACK_SCHEME = "zaki";
    static final String CALLBACK_HOST = "apple-auth";

    interface Callback {
        void onSuccess(String idToken, String rawNonce, String authorizationCode);
        void onError(String message);
    }

    private ZakiAppleAuth() {}

    static boolean isCallback(Intent intent) {
        if (intent == null || intent.getData() == null) return false;
        Uri u = intent.getData();
        return CALLBACK_SCHEME.equals(u.getScheme()) && CALLBACK_HOST.equals(u.getHost());
    }

    static void start(Activity activity, Callback callback) {
        String rawNonce = randomNonce(32);
        String state = randomNonce(24);
        prefs(activity).edit()
                .putString(KEY_NONCE, rawNonce)
                .putString(KEY_STATE, state)
                .putBoolean(KEY_PENDING, true)
                .remove(KEY_CONSUMED_STATE)
                .apply();
        Uri auth = Uri.parse(AUTH_URL).buildUpon()
                .appendQueryParameter("client_id", CLIENT_ID)
                .appendQueryParameter("redirect_uri", REDIRECT_URI)
                .appendQueryParameter("response_type", "code id_token")
                .appendQueryParameter("response_mode", "fragment")
                .appendQueryParameter("state", state)
                .appendQueryParameter("nonce", sha256(rawNonce))
                .build();
        try {
            CustomTabsIntent tabs = new CustomTabsIntent.Builder().build();
            tabs.launchUrl(activity, auth);
        } catch (Exception e) {
            Log.w(TAG, "Custom Tabs unavailable, opening browser", e);
            try {
                activity.startActivity(new Intent(Intent.ACTION_VIEW, auth));
            } catch (Exception e2) {
                clear(activity);
                callback.onError("erreur");
            }
        }
    }

    static boolean isPending(Context context) {
        return prefs(context).getBoolean(KEY_PENDING, false);
    }

    static boolean handleCallback(Context context, Intent intent, Callback callback) {
        if (!isCallback(intent)) return false;
        Uri u = intent.getData();
        String error = u.getQueryParameter("error");
        String state = u.getQueryParameter("state");
        String idToken = u.getQueryParameter("id_token");
        String authorizationCode = u.getQueryParameter("code");
        SharedPreferences sp = prefs(context);
        String consumed = sp.getString(KEY_CONSUMED_STATE, "");
        // Deuxième livraison (fallback 700 ms, recreation d'activité) : ignorer.
        if (!sp.getBoolean(KEY_PENDING, false)) return false;
        if (state != null && !state.isEmpty() && state.equals(consumed)) return false;
        String expectedState = sp.getString(KEY_STATE, "");
        String rawNonce = sp.getString(KEY_NONCE, "");
        consume(context, state);
        if (error != null && !error.isEmpty()) {
            callback.onError(isCancel(error) ? "annulé" : "erreur");
            return true;
        }
        if (idToken == null || idToken.isEmpty() || rawNonce == null || rawNonce.isEmpty()) {
            callback.onError("erreur");
            return true;
        }
        if (expectedState == null || expectedState.isEmpty() || !expectedState.equals(state)) {
            callback.onError("erreur");
            return true;
        }
        callback.onSuccess(idToken, rawNonce, authorizationCode);
        return true;
    }

    static void consume(Context context, String state) {
        prefs(context).edit()
                .remove(KEY_NONCE)
                .remove(KEY_STATE)
                .putBoolean(KEY_PENDING, false)
                .putString(KEY_CONSUMED_STATE, state != null ? state : "")
                .apply();
    }

    static void clear(Context context) {
        prefs(context).edit()
                .remove(KEY_NONCE)
                .remove(KEY_STATE)
                .putBoolean(KEY_PENDING, false)
                .apply();
    }

    static boolean isCancel(String error) {
        if (error == null) return false;
        String e = error.toLowerCase();
        return e.contains("cancel") || e.contains("user_cancelled");
    }

    static SharedPreferences prefs(Context context) {
        return context.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static String randomNonce(int length) {
        final String chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvwxyz-._";
        SecureRandom rnd = new SecureRandom();
        StringBuilder sb = new StringBuilder(length);
        while (sb.length() < length) sb.append(chars.charAt(rnd.nextInt(chars.length())));
        return sb.toString();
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
