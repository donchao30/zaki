package fr.zaki.jeu;

import android.content.Context;
import android.util.Log;

import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;

/**
 * Initialise Firebase Auth à la demande pour Sign in with Apple.
 * Les valeurs viennent de google-services.json (publiques). Le fichier n'est pas
 * empaqueté : le plugin Google Services n'est donc pas appliqué, et FCM reste
 * inactif comme dans la 2.1 publiée.
 */
final class ZakiFirebase {
    private static final String TAG = "ZakiFirebase";

    // Identifiants publics de l'app Android fr.zaki.jeu / projet zaki-14cfe.
    static final String APP_ID = "1:465976346725:android:b75b2142e50cf6b93c5e8c";
    static final String API_KEY = "AIzaSyAKmX_8HHUdhyvox6YAs9bLD2GKbTPWPfg";
    static final String PROJECT_ID = "zaki-14cfe";
    static final String GCM_SENDER_ID = "465976346725";
    static final String STORAGE_BUCKET = "zaki-14cfe.firebasestorage.app";

    private ZakiFirebase() {}

    /** True seulement si google-services.json a généré google_app_id (plugin appliqué). */
    static boolean isGoogleServicesPackaged(Context context) {
        try {
            int id = context.getResources().getIdentifier("google_app_id", "string", context.getPackageName());
            if (id == 0) return false;
            String value = context.getString(id);
            return value != null && !value.trim().isEmpty();
        } catch (Exception e) {
            return false;
        }
    }

    static synchronized boolean ensureAuthApp(Context context) {
        try {
            if (!FirebaseApp.getApps(context).isEmpty()) return true;
            FirebaseOptions options = new FirebaseOptions.Builder()
                    .setApplicationId(APP_ID)
                    .setApiKey(API_KEY)
                    .setProjectId(PROJECT_ID)
                    .setGcmSenderId(GCM_SENDER_ID)
                    .setStorageBucket(STORAGE_BUCKET)
                    .build();
            FirebaseApp.initializeApp(context.getApplicationContext(), options);
            return true;
        } catch (Throwable t) {
            Log.w(TAG, "Firebase Auth init failed", t);
            return false;
        }
    }
}
