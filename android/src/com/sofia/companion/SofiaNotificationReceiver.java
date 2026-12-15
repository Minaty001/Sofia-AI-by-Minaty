package com.sofia.companion;

import android.app.RemoteInput;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

import org.json.JSONObject;

public class SofiaNotificationReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) return;
        String action = intent.getAction();
        if (action == null) return;

        if (NotificationHelper.ACTION_PROACTIVE_MSG.equals(action)) {
            JSONObject prefs = NotificationHelper.getPrefs(context);
            if (!prefs.optBoolean("enabled", true)
                || !prefs.optBoolean("autoMsgEnabled", true)
                || prefs.optInt("intervalMin", 30) <= 0) {
                return;
            }
            if (prefs.optBoolean("quietHours", true) && NotificationHelper.isQuietHourNow()) {
                NotificationHelper.scheduleNextProactive(context, true);
                return;
            }
            String sender = prefs.optString("companionName", "Sofia");
            String gender = prefs.optString("gender", "girlfriend");
            String mod = prefs.optString("mod", "pyaari");
            String msg = NotificationHelper.pickProactiveMessage(context, gender, mod);
            NotificationHelper.showMessageNotification(context, sender, msg, true);
            MainActivity.notifyLiveEvent();
            NotificationHelper.scheduleNextProactive(context);
            return;
        }

        if (NotificationHelper.ACTION_REPLY.equals(action)) {
            Bundle results = RemoteInput.getResultsFromIntent(intent);
            if (results != null) {
                CharSequence reply = results.getCharSequence(NotificationHelper.KEY_TEXT_REPLY);
                if (reply != null) {
                    String text = reply.toString().trim();
                    if (!text.isEmpty()) {
                        String sender = intent.getStringExtra(NotificationHelper.EXTRA_COMPANION_NAME);
                        NotificationHelper.handleDirectReply(context, sender, text);
                        MainActivity.notifyLiveEvent();
                    }
                }
            }
            return;
        }

        if (NotificationHelper.ACTION_MARK_READ.equals(action)) {
            NotificationHelper.clearNotifications(context);
            return;
        }

        if (NotificationHelper.ACTION_PROACTIVE_CALL.equals(action)) {
            JSONObject prefs = NotificationHelper.getPrefs(context);
            if (!prefs.optBoolean("enabled", true)
                || (!prefs.optBoolean("autoCallEnabled", false) && !prefs.optBoolean("morningCallEnabled", false))) {
                return;
            }
            if (prefs.optBoolean("quietHours", true) && NotificationHelper.isQuietHourNow()) {
                NotificationHelper.scheduleNextProactiveCall(context, true);
                return;
            }
            String sender = prefs.optString("companionName", "Sofia");
            NotificationHelper.showIncomingCallNotification(context, sender, "Wanted to hear your voice");
            NotificationHelper.scheduleNextProactiveCall(context);
            return;
        }

        if (NotificationHelper.ACTION_DECLINE_CALL.equals(action)
            || NotificationHelper.ACTION_CALL_TIMEOUT.equals(action)) {
            String sender = intent.getStringExtra(NotificationHelper.EXTRA_COMPANION_NAME);
            String reason = intent.getStringExtra(NotificationHelper.EXTRA_CALL_REASON);
            NotificationHelper.handleDeclineCall(context, sender, reason);
            MainActivity.notifyLiveEvent();
            return;
        }

        if (Intent.ACTION_BOOT_COMPLETED.equals(action)) {
            NotificationHelper.scheduleNextProactive(context);
            NotificationHelper.scheduleNextProactiveCall(context);
        }
    }
}
