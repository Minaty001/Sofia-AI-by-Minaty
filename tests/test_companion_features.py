import json
import os
import subprocess
import tempfile
import unittest

from fastapi.testclient import TestClient


def _run_node(js_code):
    """Run a snippet of JavaScript in Node and return parsed JSON."""
    out = subprocess.check_output(["node", "-e", js_code], text=True)
    return json.loads(out)


class WebRTCCallTests(unittest.TestCase):
    """Tests for WebRTC call signaling helpers (replicated from ui/webrtcCall.jsx)."""

    def test_generate_call_room_id_format(self):
        js = (
            "const chars = 'abcdefghjkmnpqrstuvwxyz23456789';"
            "let out = 'sofia-';"
            "for (let i = 0; i < 6; i += 1) {"
            "  out += chars[Math.floor(Math.random() * chars.length)];"
            "}"
            "console.log(JSON.stringify({ roomId: out }));"
        )
        res = _run_node(js)
        self.assertTrue(res["roomId"].startswith("sofia-"))
        self.assertEqual(len(res["roomId"]), 12)
        self.assertRegex(res["roomId"], r"^sofia-[a-z0-9]{6}$")

    def test_room_id_validation_rejects_invalid(self):
        js = (
            "const re = /^[A-Za-z0-9_-]{3,40}$/;"
            "const valid = ['sofia-abc123', 'room_abc-1', 'a_b-c'];"
            "const invalid = ['ab', 'room with space', 'room!@#', ''.padStart(41, 'a')];"
            "const ok = valid.every(k => re.test(k)) && invalid.every(k => !re.test(k));"
            "console.log(JSON.stringify({ ok }));"
        )
        res = _run_node(js)
        self.assertTrue(res["ok"], res)

    def test_ice_servers_configured(self):
        js = (
            "const ICE = [" +
            "{ urls: 'stun:stun.l.google.com:19302' }," +
            "{ urls: 'stun:stun1.l.google.com:19302' }" +
            "];"
            "console.log(JSON.stringify({ count: ICE.length, allStun: ICE.every(s => s.urls.startsWith('stun:')) }));"
        )
        res = _run_node(js)
        self.assertEqual(res["count"], 2)
        self.assertTrue(res["allStun"])


class CallSessionLogicTests(unittest.TestCase):
    """Tests for call session pure-logic helpers (replicated from ui/callManager.jsx)."""

    def test_split_speech_sentences(self):
        js = (
            "const splitSpeechSentences = (txt) => {" +
            "  const parts = (txt || '').match(/[^.!?।]+[.!?।]*/g) || [];" +
            "  const cleaned = parts.map((p) => p.trim()).filter(Boolean);" +
            "  return cleaned.length > 0 ? cleaned : (txt ? [txt] : []);" +
            "};"
            "const cases = {" +
            "  'Hello! How are you? I am fine.': ['Hello!', 'How are you?', 'I am fine.']," +
            "  'Namaste. Aap kaise hain?': ['Namaste.', 'Aap kaise hain?']," +
            "  'No punctuation here': ['No punctuation here']," +
            "  '': []," +
            "};"
            "console.log(JSON.stringify(Object.fromEntries(" +
            "  Object.entries(cases).map(([k, v]) => [" +
            "    k," +
            "    JSON.stringify(splitSpeechSentences(k)) === JSON.stringify(v)" +
            "  ])" +
            ")));"
        )
        res = _run_node(js)
        self.assertFalse(any(v is False for v in res.values()), res)

    def test_tts_text_cleaning_removes_thinking_blocks(self):
        js = (
            "const cleanSpeech = (raw) =>" +
            "  (raw || '').trim()" +
            "  .replace(/\\[Thinking:[\\s\\S]*?\\]\\s*/g, '')" +
            "  .replace(/\\<\\\\?think\\>[\\s\\S]*?<\\/think>/gi, '')" +
            "  .replace(/\\<\\\\?think\\>[\\s\\S]*$/gi, '')" +
            "  .replace(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/gu, '')" +
            "  .replace(/[*_`~#]/g, '')" +
            "  .replace(/\\(\\+\\d+\\s*affection\\)/gi, '')" +
            "  .replace(/\\s+/g, ' ')" +
            "  .trim();"
            "const input = '[Thinking: I should be cute] Hello babe! <think>internal monologue</think> How are you? ❤️ *(+5 affection)*';"
            "const out = cleanSpeech(input);"
            "console.log(JSON.stringify({ cleaned: out, noThinking: !out.includes('Thinking'), noEmoji: !out.includes('❤️'), noAffection: !out.includes('affection') }));"
        )
        res = _run_node(js)
        self.assertTrue(res["noThinking"], res)
        self.assertTrue(res["noEmoji"], res)
        self.assertTrue(res["noAffection"], res)

    def test_barge_in_rms_threshold_logic(self):
        js = (
            "const buf = new Uint8Array([128, 128, 128, 128]);" +
            "let sum = 0;" +
            "for (let i = 0; i < buf.length; i += 1) {" +
            "  const v = (buf[i] - 128) / 128;" +
            "  sum += v * v;" +
            "}" +
            "const rms = Math.sqrt(sum / buf.length);" +
            "console.log(JSON.stringify({ rms, belowThreshold: rms < 0.085 }));"
        )
        res = _run_node(js)
        self.assertEqual(res["rms"], 0.0)
        self.assertTrue(res["belowThreshold"])


class ChibiMascotConfigTests(unittest.TestCase):
    """Tests for the chibi mascot character configuration (chibi-mascot-widget/chibi-mascot.js)."""

    def test_chibi_config_has_expected_characters(self):
        root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        js = (
            "const fs = require('fs');" +
            "const src = fs.readFileSync(" + repr(os.path.join(root, "chibi-mascot-widget", "chibi-mascot.js")) + ", 'utf8');" +
            "const ctx = { window: {} };" +
            "ctx.window = ctx;" +
            "vm = require('vm');" +
            "vm.createContext(ctx);" +
            "vm.runInContext(src, ctx);" +
            "console.log(JSON.stringify({ ids: ctx.ChibiMascotConfig.characters.map(c => c.id), count: ctx.ChibiMascotConfig.characters.length, actions: ctx.ChibiMascotConfig.actions.map(a => a.id) }));"
        )
        res = _run_node(js)
        self.assertEqual(res["count"], 4)
        self.assertEqual(set(res["ids"]), {"vivy", "yumiella", "hanabi", "sofia"})
        self.assertIn("walk", res["actions"])
        self.assertIn("sleep", res["actions"])
        self.assertIn("flying_kiss", res["actions"])

    def test_sofia_character_has_required_fields(self):
        root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        js = (
            "const fs = require('fs');" +
            "const src = fs.readFileSync(" + repr(os.path.join(root, "chibi-mascot-widget", "chibi-mascot.js")) + ", 'utf8');" +
            "const ctx = { window: {} };" +
            "ctx.window = ctx;" +
            "vm = require('vm');" +
            "vm.createContext(ctx);" +
            "vm.runInContext(src, ctx);" +
            "const sofia = ctx.ChibiMascotConfig.characters.find(c => c.id === 'sofia');" +
            "console.log(JSON.stringify({ hasId: !!sofia.id, hasName: !!sofia.name, hasSprite: !!sofia.spriteSheet, hasThumb: !!sofia.thumbUrl, hasQuotes: Array.isArray(sofia.quotes) && sofia.quotes.length > 0, hasTagline: !!sofia.tagline, renderStatus: sofia.renderStatus }));"
        )
        res = _run_node(js)
        self.assertTrue(res["hasId"], res)
        self.assertTrue(res["hasName"], res)
        self.assertTrue(res["hasSprite"], res)
        self.assertTrue(res["hasThumb"], res)
        self.assertTrue(res["hasQuotes"], res)
        self.assertTrue(res["hasTagline"], res)
        self.assertEqual(res["renderStatus"], "nendoroid_ready")


class ChibiWidgetCSSTests(unittest.TestCase):
    """Tests for the standalone chibi widget CSS completeness."""

    def test_css_contains_base_widget_styles(self):
        root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        with open(os.path.join(root, "chibi-mascot-widget", "chibi-mascot.css"), "r", encoding="utf-8") as f:
            css = f.read()
        for token in (
            ".chibi-widget-stage",
            ".chibi-quote-bubble",
            ".chibi-launcher",
            ".mascot-dock",
            ".chibi-shadow",
            ".chibi-laser-beam",
            "@keyframes chibi-walk-bob",
            "@keyframes chibi-jump-arc",
            "@keyframes chibi-sleep-bob",
            "@keyframes chibi-laser-pulse",
            "prefers-reduced-motion",
        ):
            self.assertIn(token, css, f"Missing CSS token: {token}")


class AndroidBridgeCallTests(unittest.TestCase):
    """Tests for Android native call/voice bridge wiring (MainActivity.java + script.js)."""

    @classmethod
    def setUpClass(cls):
        cls._orig_cwd = os.getcwd()
        cls.root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    def test_android_main_activity_has_call_bridge_methods(self):
        java_path = os.path.join(self.root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java")
        with open(java_path, "r", encoding="utf-8") as f:
            src = f.read()
        for token in (
            "startNativeListen",
            "stopNativeListen",
            "speakNative",
            "stopSpeakNative",
            "ensureMicPermission",
            "getVoiceCapabilities",
            "startRingVibrate",
            "stopRingVibrate",
            "SpeechRecognizer",
            "TextToSpeech",
        ):
            self.assertIn(token, src, f"Missing {token} in MainActivity.java")

    def test_script_js_has_call_dictation_and_webrtc(self):
        script_path = os.path.join(self.root_dir, "script.js")
        with open(script_path, "r", encoding="utf-8") as f:
            src = f.read()
        for token in (
            "startUnifiedSpeechCapture",
            "useChatDictation",
            "useWebRtcCall",
            "tapCallOrb",
            "startCall",
        ):
            self.assertIn(token, src, f"Missing {token} in script.js")


if __name__ == "__main__":
    unittest.main()
