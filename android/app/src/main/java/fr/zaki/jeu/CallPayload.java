package fr.zaki.jeu;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;

import org.json.JSONException;
import org.json.JSONObject;

/** Données d'un appel vocal Zaki Party (intent, deep-link et JSON JS). */
public final class CallPayload {
    public static final String EXTRA_CALL_ID = "fr.zaki.jeu.EXTRA_CALL_ID";
    public static final String EXTRA_ROOM_CODE = "fr.zaki.jeu.EXTRA_ROOM_CODE";
    public static final String EXTRA_CALLER_NAME = "fr.zaki.jeu.EXTRA_CALLER_NAME";
    public static final String EXTRA_CALLER_SKIN = "fr.zaki.jeu.EXTRA_CALLER_SKIN";
    public static final String EXTRA_AUTO_ACCEPT = "fr.zaki.jeu.EXTRA_AUTO_ACCEPT";

    public final String callId;
    public final String roomCode;
    public final String callerName;
    public final String callerSkin;
    public final boolean autoAccept;

    public CallPayload(String callId, String roomCode, String callerName, String callerSkin, boolean autoAccept) {
        this.callId = callId != null && !callId.isEmpty() ? callId : ("call_" + System.currentTimeMillis());
        this.roomCode = roomCode != null ? roomCode.trim() : "";
        this.callerName = callerName != null && !callerName.trim().isEmpty() ? callerName.trim() : "Ami Zaki";
        this.callerSkin = callerSkin != null ? callerSkin.trim() : "";
        this.autoAccept = autoAccept;
    }

    public boolean isValid() {
        return !roomCode.isEmpty();
    }

    public CallPayload withAutoAccept(boolean accept) {
        return new CallPayload(callId, roomCode, callerName, callerSkin, accept);
    }

    public void writeToIntent(Intent intent) {
        intent.putExtra(EXTRA_CALL_ID, callId);
        intent.putExtra(EXTRA_ROOM_CODE, roomCode);
        intent.putExtra(EXTRA_CALLER_NAME, callerName);
        intent.putExtra(EXTRA_CALLER_SKIN, callerSkin);
        intent.putExtra(EXTRA_AUTO_ACCEPT, autoAccept);
    }

    public Bundle toBundle() {
        Bundle b = new Bundle();
        b.putString(EXTRA_CALL_ID, callId);
        b.putString(EXTRA_ROOM_CODE, roomCode);
        b.putString(EXTRA_CALLER_NAME, callerName);
        b.putString(EXTRA_CALLER_SKIN, callerSkin);
        b.putBoolean(EXTRA_AUTO_ACCEPT, autoAccept);
        return b;
    }

    public static CallPayload fromIntent(Intent intent) {
        if (intent == null) return null;
        String room = intent.getStringExtra(EXTRA_ROOM_CODE);
        if (room == null || room.trim().isEmpty()) return null;
        return new CallPayload(
                intent.getStringExtra(EXTRA_CALL_ID),
                room,
                intent.getStringExtra(EXTRA_CALLER_NAME),
                intent.getStringExtra(EXTRA_CALLER_SKIN),
                intent.getBooleanExtra(EXTRA_AUTO_ACCEPT, false)
        );
    }

    public static CallPayload fromBundle(Bundle b) {
        if (b == null) return null;
        String room = b.getString(EXTRA_ROOM_CODE);
        if (room == null || room.trim().isEmpty()) return null;
        return new CallPayload(
                b.getString(EXTRA_CALL_ID),
                room,
                b.getString(EXTRA_CALLER_NAME),
                b.getString(EXTRA_CALLER_SKIN),
                b.getBoolean(EXTRA_AUTO_ACCEPT, false)
        );
    }

    /** Construit l'URL de réveil exacte attendue par party.js (checkIncomingCallDeepLink). */
    public String toDeepLinkUrl(String baseUrl) {
        Uri.Builder ub = Uri.parse(baseUrl).buildUpon()
                .appendQueryParameter("incomingCall", roomCode)
                .appendQueryParameter("caller", callerName)
                .appendQueryParameter("callId", callId)
                .appendQueryParameter("autoAccept", autoAccept ? "1" : "0");
        if (!callerSkin.isEmpty()) {
            ub.appendQueryParameter("skin", callerSkin);
        }
        return ub.build().toString();
    }

    /** Construit le JSON attendu par window.ZakiNativeCall.receiveIncomingCall(data). */
    public String toJsJson() {
        JSONObject o = new JSONObject();
        try {
            o.put("callId", callId);
            o.put("roomCode", roomCode);
            o.put("callerName", callerName);
            if (!callerSkin.isEmpty()) o.put("callerSkin", callerSkin);
            o.put("autoAccept", autoAccept);
        } catch (JSONException ignored) { }
        return o.toString();
    }
}
