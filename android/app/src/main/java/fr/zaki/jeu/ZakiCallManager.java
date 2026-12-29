package fr.zaki.jeu;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.media.AudioDeviceCallback;
import android.media.AudioDeviceInfo;
import android.media.AudioManager;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.telecom.DisconnectCause;
import android.telecom.PhoneAccount;
import android.telecom.PhoneAccountHandle;
import android.telecom.TelecomManager;
import android.util.Log;

import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;

import com.google.firebase.FirebaseApp;
import com.google.firebase.messaging.FirebaseMessaging;

import java.lang.ref.WeakReference;
import java.util.List;

/**
 * Coordinateur natif Zaki :
 * - Routage audio Haut-parleur / Écouteur (AudioManager API 31+ & compat) + synchronisation OS -> JS
 * - Sonnerie & vibration natives
 * - Notification plein écran + Telecom ConnectionService pour les appels entrants écran verrouillé
 * - Persistance & injection du jeton FCM
 */
public final class ZakiCallManager {
    private static final String TAG = "ZakiCallManager";
    private static final String PREFS_NAME = "zaki_native_prefs";
    private static final String KEY_FCM_TOKEN = "fcm_token";
    private static final String PHONE_ACCOUNT_ID = "zaki_party_voip";
    public static final String CHANNEL_INCOMING_CALLS = "zaki_incoming_calls_v1";
    public static final int NOTIF_INCOMING_CALL_ID = 4201;

    public interface JsEventListener {
        void onSpeakerphoneChanged(boolean enabled);
        void onPushTokenUpdated(String token);
        void onNativeCallDeclined(String callId);
        void onIncomingCallWhileActive(CallPayload payload);
    }

    private static final Handler MAIN = new Handler(Looper.getMainLooper());
    private static WeakReference<JsEventListener> listenerRef = new WeakReference<>(null);
    private static WeakReference<IncomingCallActivity> incomingActivityRef = new WeakReference<>(null);
    private static ZakiConnectionService.ZakiConnection activeConnection = null;
    private static CallPayload activePayload = null;
    private static Ringtone activeRingtone = null;
    private static Vibrator activeVibrator = null;
    private static AudioManager.OnCommunicationDeviceChangedListener commDeviceListener = null;
    private static AudioDeviceCallback audioDeviceCallback = null;
    private static Boolean lastReportedSpeaker = null;

    private ZakiCallManager() {}

    public static void setJsEventListener(JsEventListener listener) {
        listenerRef = new WeakReference<>(listener);
    }

    public static void setIncomingActivity(IncomingCallActivity activity) {
        incomingActivityRef = new WeakReference<>(activity);
    }

    public static CallPayload getActivePayload() {
        return activePayload;
    }

    public static void setActiveConnection(ZakiConnectionService.ZakiConnection conn) {
        activeConnection = conn;
    }

    /* ---------------- Routage Audio (Haut-parleur / Écouteur) ---------------- */

    public static void setSpeakerphone(Context context, boolean enabled) {
        AudioManager am = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
        if (am == null) return;
        try {
            am.setMode(AudioManager.MODE_IN_COMMUNICATION);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                int targetType = enabled
                        ? AudioDeviceInfo.TYPE_BUILTIN_SPEAKER
                        : AudioDeviceInfo.TYPE_BUILTIN_EARPIECE;
                AudioDeviceInfo chosen = null;
                List<AudioDeviceInfo> devices = am.getAvailableCommunicationDevices();
                for (AudioDeviceInfo d : devices) {
                    if (d.getType() == targetType) {
                        chosen = d;
                        break;
                    }
                }
                if (chosen != null) {
                    am.setCommunicationDevice(chosen);
                } else if (!enabled) {
                    am.clearCommunicationDevice();
                } else {
                    @SuppressWarnings("deprecation")
                    Runnable fallback = () -> am.setSpeakerphoneOn(true);
                    fallback.run();
                }
            } else {
                @SuppressWarnings("deprecation")
                Runnable legacy = () -> am.setSpeakerphoneOn(enabled);
                legacy.run();
            }
            notifySpeakerphoneState(enabled);
        } catch (Exception e) {
            Log.w(TAG, "setSpeakerphone error", e);
        }
    }

    public static boolean isSpeakerphoneOn(Context context) {
        AudioManager am = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
        if (am == null) return true;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                AudioDeviceInfo dev = am.getCommunicationDevice();
                if (dev != null) {
                    return dev.getType() == AudioDeviceInfo.TYPE_BUILTIN_SPEAKER;
                }
            }
            @SuppressWarnings("deprecation")
            boolean spk = am.isSpeakerphoneOn();
            return spk;
        } catch (Exception e) {
            return true;
        }
    }

    public static void resetAudioMode(Context context) {
        AudioManager am = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
        if (am == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                am.clearCommunicationDevice();
            }
            am.setMode(AudioManager.MODE_NORMAL);
        } catch (Exception ignored) { }
    }

    public static void registerAudioRouteListener(Context context) {
        AudioManager am = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
        if (am == null) return;
        unregisterAudioRouteListener(context);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                commDeviceListener = device -> {
                    if (device != null) {
                        boolean spk = device.getType() == AudioDeviceInfo.TYPE_BUILTIN_SPEAKER;
                        notifySpeakerphoneState(spk);
                    }
                };
                am.addOnCommunicationDeviceChangedListener(context.getMainExecutor(), commDeviceListener);
            }
            audioDeviceCallback = new AudioDeviceCallback() {
                @Override
                public void onAudioDevicesAdded(AudioDeviceInfo[] addedDevices) {
                    notifySpeakerphoneState(isSpeakerphoneOn(context));
                }
                @Override
                public void onAudioDevicesRemoved(AudioDeviceInfo[] removedDevices) {
                    notifySpeakerphoneState(isSpeakerphoneOn(context));
                }
            };
            am.registerAudioDeviceCallback(audioDeviceCallback, MAIN);
        } catch (Exception e) {
            Log.w(TAG, "registerAudioRouteListener error", e);
        }
    }

    public static void unregisterAudioRouteListener(Context context) {
        AudioManager am = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
        if (am == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && commDeviceListener != null) {
                am.removeOnCommunicationDeviceChangedListener(commDeviceListener);
                commDeviceListener = null;
            }
            if (audioDeviceCallback != null) {
                am.unregisterAudioDeviceCallback(audioDeviceCallback);
                audioDeviceCallback = null;
            }
        } catch (Exception ignored) { }
    }

    public static void notifySpeakerphoneState(boolean enabled) {
        if (lastReportedSpeaker != null && lastReportedSpeaker == enabled) return;
        lastReportedSpeaker = enabled;
        JsEventListener l = listenerRef.get();
        if (l != null) {
            MAIN.post(() -> l.onSpeakerphoneChanged(enabled));
        }
    }

    /* ---------------- Telecom / ConnectionService ---------------- */

    public static PhoneAccountHandle getPhoneAccountHandle(Context context) {
        return new PhoneAccountHandle(
                new ComponentName(context, ZakiConnectionService.class),
                PHONE_ACCOUNT_ID
        );
    }

    public static void registerPhoneAccount(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        try {
            TelecomManager tm = (TelecomManager) context.getSystemService(Context.TELECOM_SERVICE);
            if (tm == null) return;
            PhoneAccountHandle handle = getPhoneAccountHandle(context);
            PhoneAccount account = PhoneAccount.builder(handle, "Zaki Party")
                    .setCapabilities(PhoneAccount.CAPABILITY_SELF_MANAGED)
                    .build();
            tm.registerPhoneAccount(account);
        } catch (Exception e) {
            Log.w(TAG, "registerPhoneAccount skipped: " + e.getMessage());
        }
    }

    /* ---------------- Appels entrants (FCM + Notification plein écran + ConnectionService) ---------------- */

    public static void ensureNotificationChannel(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (nm.getNotificationChannel(CHANNEL_INCOMING_CALLS) != null) return;
        NotificationChannel ch = new NotificationChannel(
                CHANNEL_INCOMING_CALLS,
                "Appels vocaux Zaki Party",
                NotificationManager.IMPORTANCE_HIGH
        );
        ch.setDescription("Appels vocaux entrants de tes amis dans Zaki");
        ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        ch.enableVibration(true);
        ch.setVibrationPattern(new long[]{0, 450, 300, 450});
        ch.setSound(null, null); // Sonnerie gérée par ZakiCallManager pour pouvoir la couper net au décrochage
        nm.createNotificationChannel(ch);
    }

    public static void handleIncomingCallPush(Context context, CallPayload payload) {
        if (payload == null || !payload.isValid()) return;
        activePayload = payload;
        ensureNotificationChannel(context);

        // 1) Enregistrer l'appel entrant auprès de TelecomManager (ConnectionService self-managed)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                registerPhoneAccount(context);
                TelecomManager tm = (TelecomManager) context.getSystemService(Context.TELECOM_SERVICE);
                if (tm != null) {
                    Bundle extras = new Bundle();
                    extras.putBundle(TelecomManager.EXTRA_INCOMING_CALL_EXTRAS, payload.toBundle());
                    tm.addNewIncomingCall(getPhoneAccountHandle(context), extras);
                }
            } catch (Exception e) {
                Log.w(TAG, "Telecom addNewIncomingCall fallback: " + e.getMessage());
            }
        }

        // 2) Démarrer la sonnerie + vibration natives et afficher la notification plein écran (écran verrouillé)
        startRingtone(context);
        showIncomingCallNotification(context, payload);
    }

    public static void showIncomingCallNotification(Context context, CallPayload payload) {
        ensureNotificationChannel(context);
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
                && ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) {
            Log.w(TAG, "POST_NOTIFICATIONS not granted");
            return;
        }

        Intent fullScreenIntent = new Intent(context, IncomingCallActivity.class);
        fullScreenIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        payload.writeToIntent(fullScreenIntent);
        PendingIntent fullScreenPi = PendingIntent.getActivity(
                context, 101, fullScreenIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Intent acceptIntent = new Intent(context, CallActionReceiver.class);
        acceptIntent.setAction(CallActionReceiver.ACTION_ACCEPT_CALL);
        payload.writeToIntent(acceptIntent);
        PendingIntent acceptPi = PendingIntent.getBroadcast(
                context, 102, acceptIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Intent declineIntent = new Intent(context, CallActionReceiver.class);
        declineIntent.setAction(CallActionReceiver.ACTION_DECLINE_CALL);
        payload.writeToIntent(declineIntent);
        PendingIntent declinePi = PendingIntent.getBroadcast(
                context, 103, declineIntent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Notification notif = new NotificationCompat.Builder(context, CHANNEL_INCOMING_CALLS)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle(payload.callerName)
                .setContentText("Appel vocal Zaki Party")
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_CALL)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOngoing(true)
                .setAutoCancel(false)
                .setContentIntent(fullScreenPi)
                .addAction(android.R.drawable.ic_menu_call, "Décrocher", acceptPi)
                .addAction(android.R.drawable.ic_menu_close_clear_cancel, "Refuser", declinePi)
                .build();

        nm.notify(NOTIF_INCOMING_CALL_ID, notif);
    }

    public static void dismissIncomingCallNotification(Context context) {
        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            nm.cancel(NOTIF_INCOMING_CALL_ID);
        }
        IncomingCallActivity act = incomingActivityRef.get();
        if (act != null && !act.isFinishing()) {
            MAIN.post(act::finish);
        }
    }

    /* ---------------- Sonnerie & Vibration ---------------- */

    public static void startRingtone(Context context) {
        stopRingtone();
        try {
            Uri uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            if (uri == null) uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            Ringtone r = RingtoneManager.getRingtone(context.getApplicationContext(), uri);
            if (r != null) {
                r.setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build());
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    r.setLooping(true);
                }
                r.play();
                activeRingtone = r;
            }
        } catch (Exception e) {
            Log.w(TAG, "startRingtone error", e);
        }
        try {
            Vibrator v = (Vibrator) context.getSystemService(Context.VIBRATOR_SERVICE);
            if (v != null && v.hasVibrator()) {
                long[] pattern = new long[]{0, 450, 350, 450, 900};
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    v.vibrate(VibrationEffect.createWaveform(pattern, 0));
                } else {
                    @SuppressWarnings("deprecation")
                    Runnable legacyVib = () -> v.vibrate(pattern, 0);
                    legacyVib.run();
                }
                activeVibrator = v;
            }
        } catch (Exception ignored) { }
    }

    public static void stopRingtone() {
        try {
            if (activeRingtone != null) {
                if (activeRingtone.isPlaying()) activeRingtone.stop();
                activeRingtone = null;
            }
        } catch (Exception ignored) { }
        try {
            if (activeVibrator != null) {
                activeVibrator.cancel();
                activeVibrator = null;
            }
        } catch (Exception ignored) { }
    }

    /* ---------------- Actions Accepter / Refuser / Annuler ---------------- */

    public static void acceptCall(Context context, CallPayload payload) {
        if (payload == null) payload = activePayload;
        stopRingtone();
        dismissIncomingCallNotification(context);
        if (activeConnection != null) {
            try { activeConnection.setActive(); } catch (Exception ignored) { }
        }
        if (payload == null || !payload.isValid()) return;
        CallPayload accepted = payload.withAutoAccept(true);
        activePayload = accepted;

        // Ouvre MainActivity avec le deep-link autoAccept=1 (ou appelle JS directement si déjà ouverte)
        Intent launch = new Intent(context, MainActivity.class);
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        accepted.writeToIntent(launch);
        context.startActivity(launch);
    }

    public static void declineCall(Context context, String callId) {
        stopRingtone();
        dismissIncomingCallNotification(context);
        disconnectActiveConnection(DisconnectCause.REJECTED);
        resetAudioMode(context);
        String cid = callId != null && !callId.isEmpty()
                ? callId
                : (activePayload != null ? activePayload.callId : "");
        activePayload = null;
        JsEventListener l = listenerRef.get();
        if (l != null && !cid.isEmpty()) {
            MAIN.post(() -> l.onNativeCallDeclined(cid));
        }
    }

    public static void cancelIncomingCall(Context context, String callId) {
        if (activePayload != null && callId != null && !callId.isEmpty()
                && !callId.equals(activePayload.callId)) {
            return;
        }
        stopRingtone();
        dismissIncomingCallNotification(context);
        disconnectActiveConnection(DisconnectCause.CANCELED);
        resetAudioMode(context);
        activePayload = null;
    }

    /** Appelé par window.ZakiNative.onCallAccepted(callId, roomCode). */
    public static void onJsCallAccepted(Context context, String callId, String roomCode) {
        stopRingtone();
        dismissIncomingCallNotification(context);
        if (activeConnection != null) {
            try { activeConnection.setActive(); } catch (Exception ignored) { }
        }
        try {
            AudioManager am = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);
            if (am != null) am.setMode(AudioManager.MODE_IN_COMMUNICATION);
        } catch (Exception ignored) { }
    }

    /** Appelé par window.ZakiNative.onCallDeclined(callId). */
    public static void onJsCallDeclined(Context context, String callId) {
        stopRingtone();
        dismissIncomingCallNotification(context);
        disconnectActiveConnection(DisconnectCause.REJECTED);
        resetAudioMode(context);
        activePayload = null;
    }

    private static void disconnectActiveConnection(int cause) {
        if (activeConnection != null) {
            try {
                activeConnection.setDisconnected(new DisconnectCause(cause));
                activeConnection.destroy();
            } catch (Exception ignored) { }
            activeConnection = null;
        }
    }

    /* ---------------- Jeton Push FCM ---------------- */

    public static void savePushToken(Context context, String token) {
        if (token == null || token.trim().isEmpty()) return;
        String clean = token.trim();
        SharedPreferences sp = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        sp.edit().putString(KEY_FCM_TOKEN, clean).apply();
        JsEventListener l = listenerRef.get();
        if (l != null) {
            MAIN.post(() -> l.onPushTokenUpdated(clean));
        }
    }

    public static String getSavedPushToken(Context context) {
        SharedPreferences sp = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        return sp.getString(KEY_FCM_TOKEN, null);
    }

    /** Récupère le jeton FCM si google-services.json est configuré (sans jamais planter sinon). */
    public static void fetchFcmTokenIfConfigured(Context context) {
        try {
            // Même comportement que la 2.1 : FCM seulement si google-services.json est empaqueté.
            // L'init manuelle de Firebase Auth (Apple) ne doit pas activer FCM.
            if (!ZakiFirebase.isGoogleServicesPackaged(context)) {
                Log.d(TAG, "google-services.json absent — FCM en attente.");
                return;
            }
            if (FirebaseApp.getApps(context).isEmpty()) {
                Log.d(TAG, "FirebaseApp non initialisé — FCM en attente.");
                return;
            }
            FirebaseMessaging.getInstance().getToken().addOnCompleteListener(task -> {
                if (task.isSuccessful() && task.getResult() != null) {
                    savePushToken(context.getApplicationContext(), task.getResult());
                } else {
                    Log.w(TAG, "FCM getToken failed", task.getException());
                }
            });
        } catch (Throwable t) {
            Log.d(TAG, "FCM indisponible : " + t.getMessage());
        }
    }
}
