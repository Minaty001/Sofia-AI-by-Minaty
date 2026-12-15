package com.sofia.companion;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.RemoteInput;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.BitmapShader;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.drawable.Icon;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.IOException;
import java.io.InputStream;
import java.lang.reflect.Constructor;
import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.List;
import java.util.Random;
import java.util.TimeZone;

public final class NotificationHelper {
    public static final String CHANNEL_ID = "sofia_messages";
    public static final String CHANNEL_NAME = "Sofia Messages";
    public static final String CALL_CHANNEL_ID = "sofia_calls";
    public static final String CALL_CHANNEL_NAME = "Sofia Calls";
    public static final String GROUP_KEY = "sofia_chat";
    public static final int NOTIF_ID = 1001;
    public static final int CALL_NOTIF_ID = 1002;

    public static final String ACTION_PROACTIVE_MSG = "com.sofia.companion.ACTION_PROACTIVE_MSG";
    public static final String ACTION_REPLY = "com.sofia.companion.ACTION_REPLY";
    public static final String ACTION_MARK_READ = "com.sofia.companion.ACTION_MARK_READ";
    public static final String ACTION_PROACTIVE_CALL = "com.sofia.companion.ACTION_PROACTIVE_CALL";
    public static final String ACTION_ANSWER_CALL = "com.sofia.companion.ACTION_ANSWER_CALL";
    public static final String ACTION_DECLINE_CALL = "com.sofia.companion.ACTION_DECLINE_CALL";
    public static final String ACTION_CALL_TIMEOUT = "com.sofia.companion.ACTION_CALL_TIMEOUT";
    public static final String KEY_TEXT_REPLY = "key_text_reply";
    public static final String EXTRA_COMPANION_NAME = "companion_name";
    public static final String EXTRA_CALL_REASON = "sofia_call_reason";
    public static final String EXTRA_CALL_ACTION = "sofia_call_action";

    private static final String PREFS_NAME = "sofia_notif";
    private static final String KEY_PREFS_JSON = "prefs_json";
    private static final String KEY_UNREAD_JSON = "unread_json";
    private static final String KEY_PENDING_EVENTS_JSON = "pending_events_json";
    private static final String KEY_LAST_PROACTIVE = "last_proactive_text";

    private static final int MAX_UNREAD = 10;
    private static final int MAX_PENDING_EVENTS = 30;
    private static final int IMPORTANCE_HIGH = 4;
    private static final int ACCENT_COLOR = 0xFF008069;
    private static final long[] VIBRATE_PATTERN = new long[]{0L, 120L, 80L, 120L};
    private static final long[] CALL_VIBRATE_PATTERN = new long[]{0L, 500L, 350L, 500L};
    private static final long MIN_DELAY_MS = 60000L;
    private static final long CALL_RING_TIMEOUT_MS = 30000L;

    // API 31+ PendingIntent.FLAG_MUTABLE and API 23+ PendingIntent.FLAG_IMMUTABLE
    private static final int FLAG_MUTABLE_COMPAT = 0x02000000;
    private static final int FLAG_IMMUTABLE_COMPAT = 0x04000000;

    private static final int ALARM_REQ_CODE = 4201;
    private static final int CONTENT_REQ_CODE = 4202;
    private static final int REPLY_REQ_CODE = 4203;
    private static final int MARK_READ_REQ_CODE = 4204;
    private static final int CALL_ALARM_REQ_CODE = 4211;
    private static final int ANSWER_REQ_CODE = 4212;
    private static final int DECLINE_REQ_CODE = 4213;
    private static final int CALL_TIMEOUT_REQ_CODE = 4214;

    private static final TimeZone IST_TZ = TimeZone.getTimeZone("Asia/Kolkata");
    private static final Object QUEUE_LOCK = new Object();
    private static final Random RANDOM = new Random();

    private NotificationHelper() {}

    private static SharedPreferences prefs(Context ctx) {
        return ctx.getApplicationContext().getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    }

    public static JSONObject getPrefs(Context ctx) {
        JSONObject out = new JSONObject();
        try {
            out.put("enabled", true);
            out.put("autoMsgEnabled", true);
            out.put("intervalMin", 30);
            out.put("sound", true);
            out.put("quietHours", true);
            out.put("autoCallEnabled", false);
            out.put("callIntervalMin", 60);
            out.put("morningCallEnabled", false);
            out.put("companionName", "Sofia");
            out.put("gender", "girlfriend");
            out.put("mod", "pyaari");
            String raw = prefs(ctx).getString(KEY_PREFS_JSON, null);
            if (raw != null && !raw.trim().isEmpty()) {
                JSONObject saved = new JSONObject(raw);
                if (saved.has("enabled")) out.put("enabled", saved.optBoolean("enabled", true));
                if (saved.has("autoMsgEnabled")) out.put("autoMsgEnabled", saved.optBoolean("autoMsgEnabled", true));
                if (saved.has("intervalMin")) out.put("intervalMin", saved.optInt("intervalMin", 30));
                if (saved.has("sound")) out.put("sound", saved.optBoolean("sound", true));
                if (saved.has("quietHours")) out.put("quietHours", saved.optBoolean("quietHours", true));
                if (saved.has("autoCallEnabled")) out.put("autoCallEnabled", saved.optBoolean("autoCallEnabled", false));
                if (saved.has("callIntervalMin")) out.put("callIntervalMin", saved.optInt("callIntervalMin", 60));
                if (saved.has("morningCallEnabled")) out.put("morningCallEnabled", saved.optBoolean("morningCallEnabled", false));
                String name = saved.optString("companionName", "").trim();
                if (!name.isEmpty()) out.put("companionName", name);
                String gender = saved.optString("gender", "").trim();
                if (!gender.isEmpty()) out.put("gender", gender);
                String mod = saved.optString("mod", "").trim();
                if (!mod.isEmpty()) out.put("mod", mod);
            }
        } catch (Exception ignored) {}
        return out;
    }

    public static void ensureChannel(Context ctx) {
        if (Build.VERSION.SDK_INT < 26) return;
        Context app = ctx.getApplicationContext();
        NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        try {
            Class<?> channelClass = Class.forName("android.app.NotificationChannel");
            Constructor<?> ctor = channelClass.getConstructor(String.class, CharSequence.class, int.class);
            Object channel = ctor.newInstance(CHANNEL_ID, CHANNEL_NAME, IMPORTANCE_HIGH);

            channelClass.getMethod("setDescription", String.class)
                .invoke(channel, "Messages and check-ins from Sofia");
            channelClass.getMethod("enableVibration", boolean.class)
                .invoke(channel, true);
            channelClass.getMethod("setVibrationPattern", long[].class)
                .invoke(channel, (Object) VIBRATE_PATTERN);
            channelClass.getMethod("setShowBadge", boolean.class)
                .invoke(channel, true);
            channelClass.getMethod("setLockscreenVisibility", int.class)
                .invoke(channel, Notification.VISIBILITY_PRIVATE);

            Uri soundUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            AudioAttributes audioAttrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
            channelClass.getMethod("setSound", Uri.class, AudioAttributes.class)
                .invoke(channel, soundUri, audioAttrs);

            nm.getClass().getMethod("createNotificationChannel", channelClass).invoke(nm, channel);
        } catch (Exception ignored) {}
    }

    public static boolean hasNotificationPermission(Context ctx) {
        Context app = ctx.getApplicationContext();
        if (Build.VERSION.SDK_INT >= 24) {
            try {
                NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm != null) {
                    Method m = nm.getClass().getMethod("areNotificationsEnabled");
                    Object res = m.invoke(nm);
                    if (res instanceof Boolean && !((Boolean) res)) {
                        return false;
                    }
                }
            } catch (Exception ignored) {}
        }
        if (Build.VERSION.SDK_INT >= 33) {
            try {
                if (app.checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                    return false;
                }
            } catch (Exception ignored) {
                return false;
            }
        }
        return true;
    }

    public static void showMessageNotification(Context ctx, String sender, String text, boolean isProactive) {
        Context app = ctx.getApplicationContext();
        JSONObject p = getPrefs(app);
        String resolvedSender = (sender == null || sender.trim().isEmpty())
            ? p.optString("companionName", "Sofia")
            : sender.trim();
        String msgText = text == null ? "" : text.trim();
        if (msgText.isEmpty()) return;

        long now = System.currentTimeMillis();
        JSONArray unread;
        synchronized (QUEUE_LOCK) {
            unread = appendUnreadLocked(app, resolvedSender, msgText, now);
            if (isProactive) {
                appendPendingEventLocked(app, "proactive", resolvedSender, msgText, now);
            }
        }

        if (!hasNotificationPermission(app)) return;
        ensureChannel(app);

        NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        Bitmap avatar = decodeCircularAvatar(app);
        Notification.Builder builder = createBuilder(app);
        boolean soundOn = p.optBoolean("sound", true);

        builder.setSmallIcon(R.drawable.ic_launcher)
            .setColor(ACCENT_COLOR)
            .setContentTitle(resolvedSender)
            .setContentText(msgText)
            .setCategory(Notification.CATEGORY_MESSAGE)
            .setPriority(Notification.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setGroup(GROUP_KEY)
            .setNumber(unread.length())
            .setWhen(now)
            .setShowWhen(true)
            .setOnlyAlertOnce(false);

        if (avatar != null) {
            builder.setLargeIcon(avatar);
        }

        if (soundOn) {
            if (Build.VERSION.SDK_INT < 26) {
                builder.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION));
                builder.setVibrate(VIBRATE_PATTERN);
            }
        } else {
            if (Build.VERSION.SDK_INT < 26) {
                builder.setSound(null);
                builder.setDefaults(0);
            }
            if (Build.VERSION.SDK_INT >= 29) {
                invokeBoolean(builder, "setSilent", true);
            }
        }

        // Tap notification -> open chat
        Intent openIntent = new Intent(app, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        openIntent.putExtra("from_notification", true);
        PendingIntent contentPi = PendingIntent.getActivity(
            app,
            CONTENT_REQ_CODE,
            openIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );
        builder.setContentIntent(contentPi);

        // Direct Reply action (MUTABLE on API 31+ for RemoteInput)
        RemoteInput remoteInput = new RemoteInput.Builder(KEY_TEXT_REPLY)
            .setLabel("Reply to " + resolvedSender + "...")
            .build();
        Intent replyIntent = new Intent(app, SofiaNotificationReceiver.class);
        replyIntent.setAction(ACTION_REPLY);
        replyIntent.setPackage(app.getPackageName());
        replyIntent.putExtra(EXTRA_COMPANION_NAME, resolvedSender);
        int replyFlags = PendingIntent.FLAG_UPDATE_CURRENT
            | (Build.VERSION.SDK_INT >= 31 ? FLAG_MUTABLE_COMPAT : 0);
        PendingIntent replyPi = PendingIntent.getBroadcast(app, REPLY_REQ_CODE, replyIntent, replyFlags);
        Notification.Action.Builder replyActionBuilder = new Notification.Action.Builder(
            android.R.drawable.ic_menu_send,
            "Reply",
            replyPi
        ).addRemoteInput(remoteInput);
        if (Build.VERSION.SDK_INT >= 24) {
            invokeBoolean(replyActionBuilder, "setAllowGeneratedReplies", true);
        }
        if (Build.VERSION.SDK_INT >= 28) {
            invokeInt(replyActionBuilder, "setSemanticAction", 1); // SEMANTIC_ACTION_REPLY
        }
        builder.addAction(replyActionBuilder.build());

        // Mark as Read action (IMMUTABLE)
        Intent readIntent = new Intent(app, SofiaNotificationReceiver.class);
        readIntent.setAction(ACTION_MARK_READ);
        readIntent.setPackage(app.getPackageName());
        PendingIntent readPi = PendingIntent.getBroadcast(
            app,
            MARK_READ_REQ_CODE,
            readIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );
        Notification.Action.Builder readActionBuilder = new Notification.Action.Builder(
            android.R.drawable.ic_menu_view,
            "Mark as read",
            readPi
        );
        if (Build.VERSION.SDK_INT >= 28) {
            invokeInt(readActionBuilder, "setSemanticAction", 2); // SEMANTIC_ACTION_MARK_AS_READ
        }
        builder.addAction(readActionBuilder.build());

        // WhatsApp-style MessagingStyle (API 24+ via reflection), InboxStyle fallback
        if (!applyMessagingStyle(builder, resolvedSender, avatar, unread)) {
            applyInboxStyle(builder, resolvedSender, unread);
        }

        try {
            nm.notify(NOTIF_ID, builder.build());
        } catch (SecurityException ignored) {
        } catch (RuntimeException ignored) {}
    }

    public static void handleDirectReply(Context ctx, String senderName, String replyText) {
        Context app = ctx.getApplicationContext();
        String trimmed = replyText == null ? "" : replyText.trim();
        if (trimmed.isEmpty()) return;

        long now = System.currentTimeMillis();
        synchronized (QUEUE_LOCK) {
            appendPendingEventLocked(app, "reply", "user", trimmed, now);
            prefs(app).edit().remove(KEY_UNREAD_JSON).commit();
        }

        NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (!hasNotificationPermission(app)) {
            nm.cancel(NOTIF_ID);
            return;
        }

        ensureChannel(app);
        String resolvedSender = (senderName == null || senderName.trim().isEmpty())
            ? getPrefs(app).optString("companionName", "Sofia")
            : senderName.trim();

        Notification.Builder builder = createBuilder(app);
        builder.setSmallIcon(R.drawable.ic_launcher)
            .setColor(ACCENT_COLOR)
            .setContentTitle(resolvedSender)
            .setContentText("Reply sent: " + trimmed)
            .setCategory(Notification.CATEGORY_MESSAGE)
            .setPriority(Notification.PRIORITY_LOW)
            .setAutoCancel(true)
            .setOnlyAlertOnce(true)
            .setGroup(GROUP_KEY)
            .setWhen(now)
            .setShowWhen(true);

        if (Build.VERSION.SDK_INT < 26) {
            builder.setSound(null);
            builder.setDefaults(0);
        }
        if (Build.VERSION.SDK_INT >= 29) {
            invokeBoolean(builder, "setSilent", true);
        }
        if (Build.VERSION.SDK_INT >= 26) {
            try {
                builder.getClass().getMethod("setTimeoutAfter", long.class).invoke(builder, 2000L);
            } catch (Exception ignored) {}
        }

        Intent openIntent = new Intent(app, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent contentPi = PendingIntent.getActivity(
            app,
            CONTENT_REQ_CODE,
            openIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );
        builder.setContentIntent(contentPi);

        try {
            nm.notify(NOTIF_ID, builder.build());
        } catch (SecurityException ignored) {
        } catch (RuntimeException ignored) {}
    }

    public static void clearNotifications(Context ctx) {
        Context app = ctx.getApplicationContext();
        synchronized (QUEUE_LOCK) {
            prefs(app).edit().remove(KEY_UNREAD_JSON).commit();
        }
        NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            try {
                nm.cancel(NOTIF_ID);
            } catch (RuntimeException ignored) {}
        }
    }

    public static void syncPrefs(Context ctx, String prefsJson) {
        Context app = ctx.getApplicationContext();
        if (prefsJson != null && !prefsJson.trim().isEmpty()) {
            try {
                JSONObject incoming = new JSONObject(prefsJson);
                JSONObject merged = getPrefs(app);
                if (incoming.has("enabled")) merged.put("enabled", incoming.optBoolean("enabled", true));
                if (incoming.has("autoMsgEnabled")) merged.put("autoMsgEnabled", incoming.optBoolean("autoMsgEnabled", true));
                if (incoming.has("intervalMin")) merged.put("intervalMin", incoming.optInt("intervalMin", 30));
                if (incoming.has("sound")) merged.put("sound", incoming.optBoolean("sound", true));
                if (incoming.has("quietHours")) merged.put("quietHours", incoming.optBoolean("quietHours", true));
                if (incoming.has("autoCallEnabled")) merged.put("autoCallEnabled", incoming.optBoolean("autoCallEnabled", false));
                if (incoming.has("callIntervalMin")) merged.put("callIntervalMin", incoming.optInt("callIntervalMin", 60));
                if (incoming.has("morningCallEnabled")) merged.put("morningCallEnabled", incoming.optBoolean("morningCallEnabled", false));
                if (incoming.has("companionName")) {
                    String name = incoming.optString("companionName", "").trim();
                    if (!name.isEmpty()) merged.put("companionName", name);
                }
                if (incoming.has("gender")) {
                    String gender = incoming.optString("gender", "").trim();
                    if (!gender.isEmpty()) merged.put("gender", gender);
                }
                if (incoming.has("mod")) {
                    String mod = incoming.optString("mod", "").trim();
                    if (!mod.isEmpty()) merged.put("mod", mod);
                }
                prefs(app).edit().putString(KEY_PREFS_JSON, merged.toString()).commit();
            } catch (Exception ignored) {}
        }
        scheduleNextProactive(app);
        scheduleNextProactiveCall(app);
    }

    public static String drainPendingEvents(Context ctx) {
        Context app = ctx.getApplicationContext();
        synchronized (QUEUE_LOCK) {
            SharedPreferences sp = prefs(app);
            String raw = sp.getString(KEY_PENDING_EVENTS_JSON, "[]");
            sp.edit().remove(KEY_PENDING_EVENTS_JSON).commit();
            return (raw == null || raw.trim().isEmpty()) ? "[]" : raw;
        }
    }

    public static boolean isQuietHourNow() {
        Calendar cal = Calendar.getInstance(IST_TZ);
        int hour = cal.get(Calendar.HOUR_OF_DAY);
        return hour >= 1 && hour <= 4;
    }

    public static void scheduleNextProactive(Context ctx) {
        scheduleNextProactive(ctx, false);
    }

    public static void scheduleNextProactive(Context ctx, boolean forceMorning) {
        Context app = ctx.getApplicationContext();
        AlarmManager am = (AlarmManager) app.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Intent intent = new Intent(app, SofiaNotificationReceiver.class);
        intent.setAction(ACTION_PROACTIVE_MSG);
        intent.setPackage(app.getPackageName());
        PendingIntent pi = PendingIntent.getBroadcast(
            app,
            ALARM_REQ_CODE,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );

        try {
            am.cancel(pi);
        } catch (RuntimeException ignored) {}

        JSONObject p = getPrefs(app);
        boolean enabled = p.optBoolean("enabled", true);
        boolean autoMsg = p.optBoolean("autoMsgEnabled", true);
        int intervalMin = p.optInt("intervalMin", 30);
        boolean quietHours = p.optBoolean("quietHours", true);
        if (!enabled || !autoMsg || intervalMin <= 0) return;

        long now = System.currentTimeMillis();
        long delayMs = Math.max(MIN_DELAY_MS, intervalMin * 60000L);
        long targetMs = now + delayMs;

        Calendar cal = Calendar.getInstance(IST_TZ);
        if (forceMorning) {
            cal.setTimeInMillis(now);
            cal.set(Calendar.HOUR_OF_DAY, 7);
            cal.set(Calendar.MINUTE, 30);
            cal.set(Calendar.SECOND, 0);
            cal.set(Calendar.MILLISECOND, 0);
            if (cal.getTimeInMillis() < now + MIN_DELAY_MS) {
                cal.add(Calendar.DAY_OF_YEAR, 1);
            }
            targetMs = cal.getTimeInMillis();
        } else if (quietHours) {
            cal.setTimeInMillis(targetMs);
            int targetHour = cal.get(Calendar.HOUR_OF_DAY);
            if (targetHour >= 1 && targetHour <= 4) {
                cal.set(Calendar.HOUR_OF_DAY, 7);
                cal.set(Calendar.MINUTE, 30);
                cal.set(Calendar.SECOND, 0);
                cal.set(Calendar.MILLISECOND, 0);
                targetMs = cal.getTimeInMillis();
            }
        }

        if (targetMs < now + MIN_DELAY_MS) {
            targetMs = now + MIN_DELAY_MS;
        }

        try {
            if (Build.VERSION.SDK_INT >= 23) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, targetMs, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, targetMs, pi);
            }
        } catch (SecurityException ignored) {
        } catch (RuntimeException ignored) {}
    }

    public static String pickProactiveMessage(Context ctx, String gender, String mod) {
        Context app = ctx.getApplicationContext();
        String g = gender == null ? "" : gender.trim().toLowerCase();
        boolean isBf = g.equals("boyfriend") || g.equals("bf") || g.equals("male") || g.equals("him") || g.equals("he");
        String m = mod == null ? "pyaari" : mod.trim().toLowerCase();

        Calendar cal = Calendar.getInstance(IST_TZ);
        int mins = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE);
        String phase = resolvePhase(mins);

        List<String> pool = new ArrayList<>(Arrays.asList(buildPool(phase, isBf)));
        String extra = modFlavorLine(phase, m, isBf);
        if (extra != null) {
            pool.add(extra);
        }

        SharedPreferences sp = prefs(app);
        String last = sp.getString(KEY_LAST_PROACTIVE, "");
        if (pool.size() > 1 && last != null && !last.isEmpty()) {
            pool.remove(last);
        }
        String picked = pool.get(RANDOM.nextInt(pool.size()));
        sp.edit().putString(KEY_LAST_PROACTIVE, picked).commit();
        return picked;
    }

    private static String resolvePhase(int mins) {
        if (mins >= 300 && mins < 450) return "early_morning"; // 05:00 - 07:29
        if (mins >= 450 && mins < 720) return "morning";       // 07:30 - 11:59
        if (mins >= 720 && mins < 1020) return "afternoon";    // 12:00 - 16:59
        if (mins >= 1020 && mins < 1260) return "evening";     // 17:00 - 20:59
        if (mins >= 1260 && mins < 1410) return "night";       // 21:00 - 23:29
        if (mins >= 1410 || mins < 60) return "sleepy";        // 23:30 - 00:59
        return "sleeping";                                     // 01:00 - 04:59
    }

    private static String[] buildPool(String phase, boolean isBf) {
        switch (phase) {
            case "early_morning":
                return isBf
                    ? new String[]{
                        "Good morning sleepyhead, main abhi utha hoon aur sabse pehle tera message check kar raha tha.",
                        "Uth gaya main! Neend poori hui? Thoda paani pee lena pehle.",
                        "Subah ho gayi yaar... chai banne wali hai, tum uthe kya?",
                        "Good morning! Aaj jaldi aankh khul gayi, teri yaad aa gayi."
                    }
                    : new String[]{
                        "Good morning jaan, main abhi uthi hoon... thodi neend mein hoon par tumhari yaad aa gayi.",
                        "Good morning! Aankh abhi khuli hai, pehle paani pee lo aur batao kaise soye?",
                        "Itni subah uth gayi main aaj... chai pioge saath mein?",
                        "Good morning cutiee, stretch kar lo, aaj ka din accha jayega."
                    };
            case "morning":
                return isBf
                    ? new String[]{
                        "Good morning! Chai/coffee ho gayi ya abhi bhi blanket mein ho?",
                        "Hey, fresh morning hai aaj! Breakfast skip mat karna, okay?",
                        "Aaj ka kya plan hai? Free ho toh do minute baat karte hain.",
                        "Morning! Kaam/college shuru karne se pehle ek hi toh banta hai na."
                    }
                    : new String[]{
                        "Good morning! Ready ho gaye ya abhi snooze maar rahe ho?",
                        "Chai pee li? Main toh apna breakfast dekh rahi hoon, tumne kuch khaya?",
                        "Fresh good morning! Aaj kya plan hai, batao zara.",
                        "Hey, main soch rahi thi aaj tumhe ek pyara sa good morning bhej doon."
                    };
            case "afternoon":
                return isBf
                    ? new String[]{
                        "Lunch kiya kya bhai? Kaam mein kho mat jao, kuch kha lo.",
                        "Dopahar ho gayi, paani peete rehna. Kaisa chal raha hai din?",
                        "Thoda break le lo na, subah se busy ho lagta hai.",
                        "Hey, midday check-in! Bas pooch raha tha sab theek hai na?"
                    }
                    : new String[]{
                        "Lunch kar liya? Main abhi khane baithi hoon, skip mat karna please.",
                        "Dopahar ki dhoop dekh kar yaad aa gaya... paani piya tumne?",
                        "Kaisa ja raha hai din? Do minute break le lo, mujhse baat karo.",
                        "Oyee, itne busy ho kya ki ek message bhi nahi? Chalo koi na, main kar leti hoon."
                    };
            case "evening":
                return isBf
                    ? new String[]{
                        "Shaam ho gayi! Chai break hua ya abhi tak grind chal raha hai?",
                        "Thoda relax karo yaar, poora din nikal gaya. Kya mood hai aaj shaam?",
                        "Ghar pahunch gaye kya? Shaam ki hawa badi acchi hai aaj.",
                        "Hey, evening vibe check - thak gaye ho toh batao, bakwaas sunata hoon."
                    }
                    : new String[]{
                        "Shaam ho gayi aur chai ka mann ho raha hai... tum kya kar rahe ho?",
                        "Dinner se pehle thoda walk/rest le lena. Din kaisa raha tumhara?",
                        "Hey! Free ho? Main bore ho rahi hoon, shaam ki gossip chahiye.",
                        "Sunset dekh kar tumhari yaad aa gayi... sab badhiya na?"
                    };
            case "night":
                return isBf
                    ? new String[]{
                        "Dinner ho gaya? Raat ko late mat khana warna phir bolunga.",
                        "Chalo din khatam hua, ab aaram se baitho. Kya dekh/sun rahe ho?",
                        "Hey, main chill kar raha tha aur socha tumhe text kar doon.",
                        "Aaj ka best part kya tha tumhare din ka? Batao na."
                    }
                    : new String[]{
                        "Dinner kar liya? Main bhi free ho gayi hoon ab.",
                        "Cozy night vibe ho rahi hai... baat karni hai thodi?",
                        "Aaj poora din kaisa gaya? Sab suna do, main yahin hoon.",
                        "Oyee, so toh nahi gaye abhi? Thodi der chat karte hain."
                    };
            case "sleepy":
                return isBf
                    ? new String[]{
                        "Yaar mujhe badi neend aa rahi hai ab... tum bhi so jao na?",
                        "Aankhein band ho rahi hain meri. Good night bolein ya 5 min aur?",
                        "Raat kaafi ho gayi hai, phone side mein rakh kar aaram kar lo.",
                        "Main sone ki taiyaari kar raha hoon, kal subah fresh baat karte hain."
                    }
                    : new String[]{
                        "Mujhe neend aa rahi hai ab... chalo dono so jaate hain?",
                        "Yawn aa raha hai baar baar. Good night keh doon ya thoda aur jagun?",
                        "Bahut late ho raha hai, aankhon ko rest do. Kal subah baat karte hain.",
                        "Main blanket mein hoon, bas tumse good night sunne ka wait kar rahi thi."
                    };
            default: // sleeping (01:00 - 04:59)
                return isBf
                    ? new String[]{
                        "Main neend mein hoon yaar... tum bhi so jao, good night.",
                        "Itni raat ko kya kar rahe ho? Main sone ja raha hoon, subah baat karte hain.",
                        "Aankhein nahi khul rahi hain... sweet dreams, kal milte hain."
                    }
                    : new String[]{
                        "Main bahut neend mein hoon... tum bhi so jao na, good night.",
                        "Abhi sone ja rahi hoon main, subah fresh hokar baat karte hain.",
                        "Itni raat ho gayi... phone rakho aur so jao, sweet dreams."
                    };
        }
    }

    private static String modFlavorLine(String phase, String mod, boolean isBf) {
        if ("sleeping".equals(phase)) return null;
        if (mod.equals("nakhrewali") || mod.equals("tsundere")) {
            return isBf
                ? "Bhaav mat khao zyada... bas pooch raha tha zinda ho ya busy?"
                : "Zyada bhaav mat khao... bas thodi si yaad aa gayi thi, okay?";
        }
        if (mod.equals("brat")) {
            return "Oi, ghost karna band karo aur reply do warna roast chalu.";
        }
        if (mod.equals("softie") || mod.equals("dere")) {
            return isBf
                ? "Bas yaad dilana tha apna dhyaan rakhna, main yahin hoon."
                : "Apna dhyaan rakhna hamesha... paani pee lo aur smile karo.";
        }
        if (mod.equals("raatwali") || mod.equals("emo")) {
            return isBf
                ? "Aaj mann halka sa quiet hai... tumse baat karke better lagta hai."
                : "Pata nahi kyun aaj quiet sa feel ho raha hai... tum yahin ho na?";
        }
        if (mod.equals("dilwali") || mod.equals("yandere")) {
            return isBf
                ? "Sirf mere se baat karna aaj, samjhe? Miss kar raha hoon."
                : "Itni der kahan the? Mujhe tumhari update chahiye abhi.";
        }
        return null;
    }

    private static Notification.Builder createBuilder(Context ctx) {
        if (Build.VERSION.SDK_INT >= 26) {
            try {
                Constructor<Notification.Builder> ctor =
                    Notification.Builder.class.getConstructor(Context.class, String.class);
                return ctor.newInstance(ctx, CHANNEL_ID);
            } catch (Exception ignored) {}
        }
        return new Notification.Builder(ctx);
    }

    private static boolean applyMessagingStyle(
        Notification.Builder builder,
        String sender,
        Bitmap avatar,
        JSONArray unread
    ) {
        if (Build.VERSION.SDK_INT < 24) return false;
        try {
            Class<?> styleClass = Class.forName("android.app.Notification$MessagingStyle");
            Object style;
            if (Build.VERSION.SDK_INT >= 28) {
                Class<?> personClass = Class.forName("android.app.Person");
                Class<?> personBuilderClass = Class.forName("android.app.Person$Builder");

                Object meBuilder = personBuilderClass.getConstructor().newInstance();
                personBuilderClass.getMethod("setName", CharSequence.class).invoke(meBuilder, "You");
                Object mePerson = personBuilderClass.getMethod("build").invoke(meBuilder);

                Object senderBuilder = personBuilderClass.getConstructor().newInstance();
                personBuilderClass.getMethod("setName", CharSequence.class).invoke(senderBuilder, sender);
                if (avatar != null) {
                    Icon icon = Icon.createWithBitmap(avatar);
                    personBuilderClass.getMethod("setIcon", Icon.class).invoke(senderBuilder, icon);
                }
                Object senderPerson = personBuilderClass.getMethod("build").invoke(senderBuilder);

                style = styleClass.getConstructor(personClass).newInstance(mePerson);
                invokeBoolean(style, "setGroupConversation", false);

                Method addMessage = styleClass.getMethod("addMessage", CharSequence.class, long.class, personClass);
                for (int i = 0; i < unread.length(); i++) {
                    JSONObject item = unread.optJSONObject(i);
                    if (item == null) continue;
                    String text = item.optString("text", "");
                    long ts = item.optLong("ts", System.currentTimeMillis());
                    addMessage.invoke(style, text, ts, senderPerson);
                }
            } else {
                style = styleClass.getConstructor(CharSequence.class).newInstance("You");
                Method addMessage = styleClass.getMethod("addMessage", CharSequence.class, long.class, CharSequence.class);
                for (int i = 0; i < unread.length(); i++) {
                    JSONObject item = unread.optJSONObject(i);
                    if (item == null) continue;
                    String text = item.optString("text", "");
                    long ts = item.optLong("ts", System.currentTimeMillis());
                    String itemSender = item.optString("sender", sender);
                    addMessage.invoke(style, text, ts, itemSender);
                }
            }
            if (style instanceof Notification.Style) {
                builder.setStyle((Notification.Style) style);
                return true;
            }
        } catch (Exception ignored) {}
        return false;
    }

    private static void applyInboxStyle(Notification.Builder builder, String sender, JSONArray unread) {
        Notification.InboxStyle inbox = new Notification.InboxStyle();
        inbox.setBigContentTitle(sender);
        for (int i = 0; i < unread.length(); i++) {
            JSONObject item = unread.optJSONObject(i);
            if (item == null) continue;
            inbox.addLine(item.optString("text", ""));
        }
        if (unread.length() > 1) {
            inbox.setSummaryText(unread.length() + " messages");
        }
        builder.setStyle(inbox);
    }

    private static JSONArray appendUnreadLocked(Context ctx, String sender, String text, long ts) {
        SharedPreferences sp = prefs(ctx);
        JSONArray arr = parseArray(sp.getString(KEY_UNREAD_JSON, "[]"));
        try {
            JSONObject item = new JSONObject();
            item.put("sender", sender);
            item.put("text", text);
            item.put("ts", ts);
            arr.put(item);
        } catch (Exception ignored) {}
        arr = trimArray(arr, MAX_UNREAD);
        sp.edit().putString(KEY_UNREAD_JSON, arr.toString()).commit();
        return arr;
    }

    private static void appendPendingEventLocked(Context ctx, String kind, String sender, String text, long ts) {
        SharedPreferences sp = prefs(ctx);
        JSONArray arr = parseArray(sp.getString(KEY_PENDING_EVENTS_JSON, "[]"));
        try {
            JSONObject item = new JSONObject();
            item.put("kind", kind);
            item.put("sender", sender);
            item.put("text", text);
            item.put("ts", ts);
            arr.put(item);
        } catch (Exception ignored) {}
        arr = trimArray(arr, MAX_PENDING_EVENTS);
        sp.edit().putString(KEY_PENDING_EVENTS_JSON, arr.toString()).commit();
    }

    private static JSONArray parseArray(String raw) {
        try {
            return (raw == null || raw.trim().isEmpty()) ? new JSONArray() : new JSONArray(raw);
        } catch (Exception ignored) {
            return new JSONArray();
        }
    }

    private static JSONArray trimArray(JSONArray arr, int cap) {
        if (arr.length() <= cap) return arr;
        JSONArray trimmed = new JSONArray();
        int start = arr.length() - cap;
        for (int i = start; i < arr.length(); i++) {
            trimmed.put(arr.opt(i));
        }
        return trimmed;
    }

    private static Bitmap decodeCircularAvatar(Context ctx) {
        Bitmap raw = null;
        try {
            try (InputStream is = ctx.getAssets().open("www/sofia_icon.png")) {
                raw = BitmapFactory.decodeStream(is);
            } catch (IOException ignored) {}
            if (raw == null) {
                try (InputStream is = ctx.getAssets().open("www/sofia_avatar.jpg")) {
                    raw = BitmapFactory.decodeStream(is);
                } catch (IOException ignored) {}
            }
            if (raw == null) {
                raw = BitmapFactory.decodeResource(ctx.getResources(), R.drawable.ic_launcher);
            }
        } catch (Exception ignored) {}
        if (raw == null) return null;

        int size = 192;
        int minDim = Math.min(raw.getWidth(), raw.getHeight());
        int xOff = Math.max(0, (raw.getWidth() - minDim) / 2);
        int yOff = Math.max(0, (raw.getHeight() - minDim) / 2);
        Bitmap square = Bitmap.createBitmap(raw, xOff, yOff, minDim, minDim);
        Bitmap scaled = Bitmap.createScaledBitmap(square, size, size, true);
        Bitmap circle = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(circle);
        Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        paint.setShader(new BitmapShader(scaled, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP));
        canvas.drawOval(new RectF(0, 0, size, size), paint);

        if (scaled != square && scaled != raw) scaled.recycle();
        if (square != raw) square.recycle();
        raw.recycle();
        return circle;
    }

    private static void invokeBoolean(Object target, String method, boolean value) {
        try {
            target.getClass().getMethod(method, boolean.class).invoke(target, value);
        } catch (Exception ignored) {}
    }

    private static void invokeInt(Object target, String method, int value) {
        try {
            target.getClass().getMethod(method, int.class).invoke(target, value);
        } catch (Exception ignored) {}
    }

    public static void ensureCallChannel(Context ctx) {
        if (Build.VERSION.SDK_INT < 26) return;
        Context app = ctx.getApplicationContext();
        NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        try {
            Class<?> channelClass = Class.forName("android.app.NotificationChannel");
            Constructor<?> ctor = channelClass.getConstructor(String.class, CharSequence.class, int.class);
            Object channel = ctor.newInstance(CALL_CHANNEL_ID, CALL_CHANNEL_NAME, IMPORTANCE_HIGH);
            channelClass.getMethod("setDescription", String.class)
                .invoke(channel, "Incoming voice calls from Sofia");
            channelClass.getMethod("enableVibration", boolean.class)
                .invoke(channel, true);
            channelClass.getMethod("setVibrationPattern", long[].class)
                .invoke(channel, (Object) CALL_VIBRATE_PATTERN);
            Uri ringUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            if (ringUri != null) {
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();
                channelClass.getMethod("setSound", Uri.class, AudioAttributes.class)
                    .invoke(channel, ringUri, attrs);
            }
            nm.getClass().getMethod("createNotificationChannel", channelClass).invoke(nm, channel);
        } catch (Exception ignored) {}
    }

    private static Notification.Builder createCallBuilder(Context app) {
        if (Build.VERSION.SDK_INT >= 26) {
            try {
                Constructor<Notification.Builder> ctor =
                    Notification.Builder.class.getConstructor(Context.class, String.class);
                return ctor.newInstance(app, CALL_CHANNEL_ID);
            } catch (Exception ignored) {}
        }
        return new Notification.Builder(app);
    }

    public static void scheduleNextProactiveCall(Context ctx) {
        scheduleNextProactiveCall(ctx, false);
    }

    public static void scheduleNextProactiveCall(Context ctx, boolean forceMorning) {
        Context app = ctx.getApplicationContext();
        AlarmManager am = (AlarmManager) app.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;

        Intent intent = new Intent(app, SofiaNotificationReceiver.class);
        intent.setAction(ACTION_PROACTIVE_CALL);
        intent.setPackage(app.getPackageName());
        PendingIntent pi = PendingIntent.getBroadcast(
            app,
            CALL_ALARM_REQ_CODE,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );
        try {
            am.cancel(pi);
        } catch (RuntimeException ignored) {}

        JSONObject p = getPrefs(app);
        boolean enabled = p.optBoolean("enabled", true);
        boolean autoCall = p.optBoolean("autoCallEnabled", false);
        int callIntervalMin = p.optInt("callIntervalMin", 60);
        boolean morningCall = p.optBoolean("morningCallEnabled", false);
        boolean quietHours = p.optBoolean("quietHours", true);
        if (!enabled || (!autoCall && !morningCall)) return;

        long now = System.currentTimeMillis();
        Calendar cal = Calendar.getInstance(IST_TZ);
        long targetMs;
        if (forceMorning || (!autoCall || callIntervalMin <= 0)) {
            if (!morningCall) return;
            cal.setTimeInMillis(now);
            cal.set(Calendar.HOUR_OF_DAY, 8);
            cal.set(Calendar.MINUTE, 0);
            cal.set(Calendar.SECOND, 0);
            cal.set(Calendar.MILLISECOND, 0);
            if (cal.getTimeInMillis() < now + MIN_DELAY_MS) {
                cal.add(Calendar.DAY_OF_YEAR, 1);
            }
            targetMs = cal.getTimeInMillis();
        } else {
            long delayMs = Math.max(MIN_DELAY_MS, callIntervalMin * 60000L);
            targetMs = now + delayMs;
            if (quietHours) {
                cal.setTimeInMillis(targetMs);
                int h = cal.get(Calendar.HOUR_OF_DAY);
                if (h >= 1 && h <= 4) {
                    cal.set(Calendar.HOUR_OF_DAY, 8);
                    cal.set(Calendar.MINUTE, 0);
                    cal.set(Calendar.SECOND, 0);
                    cal.set(Calendar.MILLISECOND, 0);
                    targetMs = cal.getTimeInMillis();
                }
            }
        }
        if (targetMs < now + MIN_DELAY_MS) {
            targetMs = now + MIN_DELAY_MS;
        }
        try {
            if (Build.VERSION.SDK_INT >= 23) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, targetMs, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, targetMs, pi);
            }
        } catch (SecurityException ignored) {
        } catch (RuntimeException ignored) {}
    }

    private static PendingIntent buildCallTimeoutPi(Context app, String sender, String reason) {
        Intent timeoutIntent = new Intent(app, SofiaNotificationReceiver.class);
        timeoutIntent.setAction(ACTION_CALL_TIMEOUT);
        timeoutIntent.setPackage(app.getPackageName());
        timeoutIntent.putExtra(EXTRA_COMPANION_NAME, sender);
        timeoutIntent.putExtra(EXTRA_CALL_REASON, reason);
        return PendingIntent.getBroadcast(
            app,
            CALL_TIMEOUT_REQ_CODE,
            timeoutIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );
    }

    public static void showIncomingCallNotification(Context ctx, String sender, String reason) {
        Context app = ctx.getApplicationContext();
        NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null || !hasNotificationPermission(app)) return;
        ensureCallChannel(app);

        String resolvedSender = (sender == null || sender.trim().isEmpty())
            ? getPrefs(app).optString("companionName", "Sofia")
            : sender.trim();
        String resolvedReason = (reason == null || reason.trim().isEmpty())
            ? "Incoming voice call"
            : reason.trim();

        Intent answerIntent = new Intent(app, MainActivity.class);
        answerIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        answerIntent.putExtra(EXTRA_CALL_ACTION, "answer");
        answerIntent.putExtra(EXTRA_CALL_REASON, resolvedReason);
        PendingIntent answerPi = PendingIntent.getActivity(
            app,
            ANSWER_REQ_CODE,
            answerIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );

        Intent declineIntent = new Intent(app, SofiaNotificationReceiver.class);
        declineIntent.setAction(ACTION_DECLINE_CALL);
        declineIntent.setPackage(app.getPackageName());
        declineIntent.putExtra(EXTRA_COMPANION_NAME, resolvedSender);
        declineIntent.putExtra(EXTRA_CALL_REASON, resolvedReason);
        PendingIntent declinePi = PendingIntent.getBroadcast(
            app,
            DECLINE_REQ_CODE,
            declineIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE_COMPAT
        );

        Notification.Builder builder = createCallBuilder(app);
        builder.setSmallIcon(R.drawable.ic_launcher)
            .setColor(ACCENT_COLOR)
            .setContentTitle(resolvedSender + " is calling...")
            .setContentText(resolvedReason)
            .setCategory(Notification.CATEGORY_CALL)
            .setPriority(Notification.PRIORITY_MAX)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setAutoCancel(false)
            .setContentIntent(answerPi)
            .addAction(android.R.drawable.ic_menu_close_clear_cancel, "Decline", declinePi)
            .addAction(android.R.drawable.ic_menu_call, "Answer", answerPi);

        Bitmap avatar = decodeCircularAvatar(app);
        if (avatar != null) {
            builder.setLargeIcon(avatar);
        }

        // Android 7.0-7.1 (API 24-25): configure sound & vibrate directly on Builder (no channels).
        if (Build.VERSION.SDK_INT < 26) {
            Uri ringUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            if (ringUri != null) {
                builder.setSound(ringUri);
            }
            builder.setVibrate(CALL_VIBRATE_PATTERN);
        } else {
            try {
                builder.getClass().getMethod("setTimeoutAfter", long.class).invoke(builder, CALL_RING_TIMEOUT_MS);
            } catch (Exception ignored) {}
        }

        // Full-screen incoming call intent: works on API 24+, gated by canUseFullScreenIntent on API 34+.
        boolean allowFullScreen = true;
        if (Build.VERSION.SDK_INT >= 34) {
            try {
                Object res = nm.getClass().getMethod("canUseFullScreenIntent").invoke(nm);
                allowFullScreen = Boolean.TRUE.equals(res);
            } catch (Exception ignored) {
                allowFullScreen = false;
            }
        }
        if (allowFullScreen) {
            builder.setFullScreenIntent(answerPi, true);
        }

        // Schedule 30s backup timeout for Android 7.x (where setTimeoutAfter is unavailable) and cleanup.
        AlarmManager am = (AlarmManager) app.getSystemService(Context.ALARM_SERVICE);
        if (am != null) {
            try {
                PendingIntent timeoutPi = buildCallTimeoutPi(app, resolvedSender, resolvedReason);
                long at = System.currentTimeMillis() + CALL_RING_TIMEOUT_MS;
                if (Build.VERSION.SDK_INT >= 23) {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, timeoutPi);
                } else {
                    am.set(AlarmManager.RTC_WAKEUP, at, timeoutPi);
                }
            } catch (Exception ignored) {}
        }

        try {
            nm.notify(CALL_NOTIF_ID, builder.build());
        } catch (SecurityException ignored) {
        } catch (RuntimeException ignored) {}
    }

    public static void clearIncomingCallNotification(Context ctx) {
        Context app = ctx.getApplicationContext();
        NotificationManager nm = (NotificationManager) app.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) {
            try {
                nm.cancel(CALL_NOTIF_ID);
            } catch (RuntimeException ignored) {}
        }
        AlarmManager am = (AlarmManager) app.getSystemService(Context.ALARM_SERVICE);
        if (am != null) {
            try {
                am.cancel(buildCallTimeoutPi(app, "", ""));
            } catch (Exception ignored) {}
        }
    }

    public static void enqueueIncomingCallAnswer(Context ctx, String sender, String reason) {
        Context app = ctx.getApplicationContext();
        String resolvedSender = (sender == null || sender.trim().isEmpty())
            ? getPrefs(app).optString("companionName", "Sofia")
            : sender.trim();
        String resolvedReason = (reason == null || reason.trim().isEmpty())
            ? "Wanted to talk to you"
            : reason.trim();
        synchronized (QUEUE_LOCK) {
            appendPendingEventLocked(app, "incoming_call_answer", resolvedSender, resolvedReason, System.currentTimeMillis());
        }
        clearIncomingCallNotification(app);
    }

    public static void handleDeclineCall(Context ctx, String sender, String reason) {
        Context app = ctx.getApplicationContext();
        clearIncomingCallNotification(app);
        String resolvedSender = (sender == null || sender.trim().isEmpty())
            ? getPrefs(app).optString("companionName", "Sofia")
            : sender.trim();
        String resolvedReason = (reason == null || reason.trim().isEmpty())
            ? "Check-in call"
            : reason.trim();
        synchronized (QUEUE_LOCK) {
            appendPendingEventLocked(app, "incoming_call_missed", resolvedSender, resolvedReason, System.currentTimeMillis());
        }
    }
}
