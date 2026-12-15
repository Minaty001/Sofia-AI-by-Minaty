import json
import os
import subprocess
import tempfile
import unittest

from fastapi.testclient import TestClient


class AuditFixesTestCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._orig_cwd = os.getcwd()
        cls._tmpdir = tempfile.TemporaryDirectory()
        cls._data_dir = cls._tmpdir.name

        os.environ["DATA_DIR"] = cls._data_dir
        os.environ["DOTENV_PATH"] = os.path.join(cls._data_dir, ".env")
        os.environ.pop("APP_AUTH_TOKEN", None)
        os.environ.pop("ALLOW_UNAUTH_LAN", None)

        # Isolate CWD uploads/ and logs inside temp dir
        os.chdir(cls._data_dir)

        import app as app_mod
        import brain as brain_mod
        from memory.lightweight_store import LightweightMemory

        cls.app_mod = app_mod
        cls.brain_mod = brain_mod
        cls.LightweightMemory = LightweightMemory

        # Re-point stateful singletons cleanly into temp directory
        app_mod.DOTENV_PATH = os.environ["DOTENV_PATH"]
        app_mod.STATE_FILE = os.path.join(cls._data_dir, "state.json")
        app_mod.CHAT_HISTORY_FILE = os.path.join(cls._data_dir, "chat_history.json")
        app_mod.LIGHTWEIGHT_MEM_FILE = os.path.join(cls._data_dir, "memories_index.json")
        app_mod.profile = brain_mod.UserProfiler(
            profile_path=os.path.join(cls._data_dir, "user_profile.json")
        )
        app_mod.companion_profile = brain_mod.default_companion_profile()
        app_mod._memory_instance = LightweightMemory(path=app_mod.LIGHTWEIGHT_MEM_FILE)

    @classmethod
    def tearDownClass(cls):
        os.chdir(cls._orig_cwd)
        cls._tmpdir.cleanup()

    def setUp(self):
        os.environ.pop("APP_AUTH_TOKEN", None)
        os.environ.pop("ALLOW_UNAUTH_LAN", None)
        self.app_mod.GROQ_API_KEY = ""
        self.app_mod.OPENROUTER_API_KEY = ""
        self.app_mod.OPENCODE_ZEN_API_KEY = ""
        self.app_mod.NVIDIA_API_KEY = ""
        self.app_mod.NVIDIA_MODEL = self.app_mod.PROVIDER_CATALOG["nvidia"]["default_model"]
        self.app_mod._provider_health.clear()
        self.client = TestClient(self.app_mod.app)
        res = self.client.post("/reset")
        self.assertEqual(res.status_code, 200)

    def test_cors_blocks_untrusted_origin_and_allows_localhost(self):
        evil = self.client.options(
            "/health",
            headers={"Origin": "https://evil.com", "Access-Control-Request-Method": "GET"},
        )
        self.assertNotIn("access-control-allow-origin", evil.headers)

        good = self.client.options(
            "/health",
            headers={"Origin": "http://localhost:8000", "Access-Control-Request-Method": "GET"},
        )
        self.assertEqual(good.headers.get("access-control-allow-origin"), "http://localhost:8000")

    def test_lan_and_token_auth_guards_sensitive_endpoints(self):
        lan_client = TestClient(self.app_mod.app, client=("192.168.1.55", 54321))
        for path, body in (("/settings", {}), ("/reset", {}), ("/chat", {"message": "hi"}), ("/gift", {"gift_type": "rose"}), ("/emotion/fer", {"pixels": [0.5] * 2304})):
            self.assertEqual(lan_client.post(path, json=body).status_code, 403, path)
        for path in ("/history", "/profile", "/state", "/providers"):
            self.assertEqual(lan_client.get(path).status_code, 403, path)

        os.environ["APP_AUTH_TOKEN"] = "secret-token-42"
        self.assertEqual(lan_client.get("/history").status_code, 401)
        self.assertEqual(lan_client.post("/chat", json={"message": "hi"}).status_code, 401)
        self.assertEqual(
            lan_client.get("/history", headers={"X-Auth-Token": "wrong"}).status_code, 401
        )
        self.assertEqual(
            lan_client.get("/history", headers={"X-Auth-Token": "secret-token-42"}).status_code, 200
        )
        self.assertEqual(
            lan_client.post("/chat", json={"message": "hi"}, headers={"Authorization": "Bearer secret-token-42"}).status_code, 200
        )

    def test_avatar_upload_validation_and_nosniff(self):
        bad_ext = self.client.post(
            "/profile/avatar",
            files={"file": ("evil.html", b"<script>alert(1)</script>", "text/html")},
        )
        self.assertEqual(bad_ext.status_code, 400)

        fake_jpg = self.client.post(
            "/profile/avatar",
            files={"file": ("avatar.jpg", b"<html>not really jpg</html>", "image/jpeg")},
        )
        self.assertEqual(fake_jpg.status_code, 400)

        oversize = self.client.post(
            "/profile/avatar",
            files={"file": ("big.png", b"\x89PNG\r\n\x1a\n" + (b"0" * (2 * 1024 * 1024 + 32)), "image/png")},
        )
        self.assertEqual(oversize.status_code, 413)

        png_bytes = b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01"
        ok = self.client.post(
            "/profile/avatar",
            files={"file": ("pic.png", png_bytes, "image/png")},
        )
        self.assertEqual(ok.status_code, 200)
        self.assertEqual(ok.json()["avatar_url"], "/uploads/avatar.png")

        fetched = self.client.get("/uploads/avatar.png")
        self.assertEqual(fetched.status_code, 200)
        self.assertTrue(fetched.headers.get("content-type", "").startswith("image/png"))
        self.assertEqual(fetched.headers.get("x-content-type-options"), "nosniff")
        self.assertEqual(self.client.get("/uploads/evil.html").status_code, 404)

    def test_minimal_chat_preserves_saved_settings(self):
        upd = self.client.post(
            "/settings",
            json={
                "user_name": "Arjun",
                "mod": "nakhrewali",
                "gender_mode": "boyfriend",
                "api_provider": "groq",
            },
        )
        self.assertEqual(upd.status_code, 200)

        # Minimal /chat without mod/user_name/gender_mode must keep saved settings intact
        chat1 = self.client.post("/chat", json={"message": "Hey!"})
        self.assertEqual(chat1.status_code, 200)
        self.assertEqual(chat1.json()["mod"], "nakhrewali")
        self.assertEqual(self.app_mod.state["user_name"], "Arjun")
        self.assertEqual(self.app_mod.state["gender_mode"], "boyfriend")

        # Generic frontend fallback user_name="User" must not clobber real saved name
        chat2 = self.client.post("/chat", json={"message": "How are you?", "user_name": "User"})
        self.assertEqual(chat2.status_code, 200)
        self.assertEqual(self.app_mod.state["user_name"], "Arjun")

    def test_settings_persist_keys_and_models_to_dotenv(self):
        res = self.client.post(
            "/settings",
            json={
                "api_provider": "groq",
                "groq_model": "allam-2-7b",
                "pollinations_model": "openai",
                "groq_key": "gsk_persisted_test",
            },
        )
        self.assertEqual(res.status_code, 200)
        with open(self.app_mod.DOTENV_PATH, "r", encoding="utf-8") as f:
            raw = f.read()
        self.assertIn("GROQ_MODEL=allam-2-7b", raw)
        self.assertIn("POLLINATIONS_MODEL=openai", raw)
        self.assertIn("API_PROVIDER=groq", raw)
        self.assertIn("GROQ_API_KEY=gsk_persisted_test", raw)

    def test_gift_emoji_mapping_and_validation(self):
        rose = self.client.post("/gift", json={"gift_type": "🌹", "message": "For you"})
        self.assertEqual(rose.status_code, 200)
        self.assertIn("🌹", rose.json()["response"])

        bad = self.client.post("/gift", json={"gift_type": "unknown_item"})
        self.assertEqual(bad.status_code, 400)

    def test_reset_clears_emotion_arc_history(self):
        self.app_mod.GROQ_API_KEY = ""
        self.client.post("/settings", json={"api_provider": "groq"})
        self.client.post("/chat", json={"message": "I am super sad today"})
        self.assertGreater(len(self.app_mod.emotion_engine._arc_history), 0)

        res = self.client.post("/reset")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(len(self.app_mod.emotion_engine._arc_history), 0)

    def test_lightweight_memory_incremental_df_and_eviction(self):
        mem_path = os.path.join(self._data_dir, "mem_test.json")
        mem = self.LightweightMemory(path=mem_path, max_items=3)
        mem.add_memory("I drank coffee today", "Nice!")
        mem.add_memory("Rainy walk in park", "Cozy!")
        mem.add_memory("Spicy momos lunch", "Yum!")
        mem.add_memory("I love sketching", "Cool!")
        self.assertEqual(mem.count(), 3)
        self.assertNotIn("coffee", mem._df)
        self.assertIn("sketching", mem._df)
        hits = mem.retrieve_context("sketching", n_results=2)
        self.assertTrue(any("sketching" in h for h in hits))

    def test_profiler_extracts_multiple_clauses(self):
        profiler = self.brain_mod.UserProfiler(
            profile_path=os.path.join(self._data_dir, "multi_profile.json")
        )
        likes, dislikes = profiler._extract_likes_dislikes(
            "I love coffee and hate Mondays, and I enjoy sketching!"
        )
        self.assertIn("Coffee", likes)
        self.assertIn("Sketching", likes)
        self.assertIn("Mondays", dislikes)

    def test_voice_chat_and_android_speech_wiring(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "android", "AndroidManifest.xml"), "r", encoding="utf-8") as f:
            manifest = f.read()
        self.assertIn('android:minSdkVersion="24"', manifest)
        self.assertIn("android.speech.RecognitionService", manifest)
        self.assertIn("android.intent.action.TTS_SERVICE", manifest)

        java_path = os.path.join(root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java")
        with open(java_path, "r", encoding="utf-8") as f:
            java_src = f.read()
        self.assertIn("EXTRA_CALLING_PACKAGE", java_src)
        self.assertIn("ensureMicPermission", java_src)
        self.assertIn("startNativeListen(final String langTag)", java_src)
        self.assertIn("speechResetNeeded", java_src)
        self.assertIn("2200L", java_src)

        with open(os.path.join(root_dir, "script.js"), "r", encoding="utf-8") as f:
            js_bundle = f.read()
        self.assertIn("startUnifiedSpeechCapture", js_bundle)
        self.assertIn("useChatDictation", js_bundle)
        self.assertIn("tapCallOrb", js_bundle)
        self.assertNotIn("Paused after silence", js_bundle)

    def test_offline_tiny_tts_catalog_and_device_recommender(self):
        import json
        import subprocess

        root_dir = self._orig_cwd
        for rel in (
            "local_tts.js",
            "vendor/tts/ort.wasm.min.js",
            "vendor/tts/piper_phonemize.js",
            "vendor/tts/piper_phonemize.wasm",
        ):
            self.assertTrue(os.path.isfile(os.path.join(root_dir, rel)), f"Missing {rel}")

        with open(os.path.join(root_dir, "script.js"), "r", encoding="utf-8") as f:
            js_bundle = f.read()
        self.assertIn("TinyTtsModal", js_bundle)
        self.assertIn("LocalTinyTTS", js_bundle)

        with open(os.path.join(root_dir, "android", "build_apk.sh"), "r", encoding="utf-8") as f:
            build_sh = f.read()
        self.assertIn("local_tts.js", build_sh)
        self.assertIn("vendor/tts", build_sh)

        node_script = (
            "const fs = require('fs'), vm = require('vm'), path = require('path');"
            "const ctx = { window: {}, navigator: { hardwareConcurrency: 4, deviceMemory: 4, userAgent: 'Android' } };"
            "ctx.window = ctx;"
            "vm.createContext(ctx);"
            f"vm.runInContext(fs.readFileSync({json.dumps(os.path.join(root_dir, 'local_tts.js'))}, 'utf8'), ctx);"
            "const T = ctx.LocalTinyTTS;"
            "const low = T.recommendVoices({ genderMode: 'girlfriend', speechLang: 'en-IN', deviceProfile: { ramGB: 2, cores: 2, wasmSimd: false } });"
            "const hiF = T.recommendVoices({ genderMode: 'girlfriend', speechLang: 'hi-IN', deviceProfile: { ramGB: 4, cores: 4, wasmSimd: true } });"
            "const hiM = T.recommendVoices({ genderMode: 'boyfriend', speechLang: 'en-IN', deviceProfile: { ramGB: 4, cores: 4, wasmSimd: true } });"
            "const hd = T.recommendVoices({ genderMode: 'girlfriend', speechLang: 'en-US', deviceProfile: { ramGB: 8, cores: 8, wasmSimd: true } });"
            "const devText = T.hinglishToDevanagari('Main tumse pyaar karti hoon');"
            "console.log(JSON.stringify({ count: T.CATALOG.length, langs: [...new Set(T.CATALOG.map(v => v.lang))], low: low.bestMatch.id, hiF: hiF.bestMatch.id, hiM: hiM.bestMatch.id, hd: hd.bestMatch.id, devText }));"
        )
        out = subprocess.check_output(["node", "-e", node_script], text=True)
        res = json.loads(out)
        self.assertEqual(res["count"], 6)
        self.assertCountEqual(res["langs"], ["en_US", "hi_IN", "en_GB"])
        self.assertEqual(res["low"], "en-amy-low")
        self.assertEqual(res["hiF"], "hi-priyamvada-med")
        self.assertEqual(res["hiM"], "hi-rohan-med")
        self.assertEqual(res["hd"], "en-lessac-high")
        self.assertRegex(res["devText"], r"[\u0900-\u097F]")

    def test_fer_scan_engine_and_camera_fixes(self):
        import json
        import subprocess
        from emotion.fer_model import FEREmotionClassifier

        root_dir = self._orig_cwd
        clf = FEREmotionClassifier(os.path.join(root_dir, "models", "fer_weights.json"))
        self.assertTrue(clf.is_ready())

        with open(os.path.join(root_dir, "script.js"), "r", encoding="utf-8") as f:
            js_bundle = f.read()
        self.assertIn("predictMultiView", js_bundle)
        self.assertIn("liveScanActive", js_bundle)
        self.assertIn("toggleCameraFacing", js_bundle)
        self.assertIn('capture: "user"', js_bundle)

        # Verify pure-JS FEREngine contrast normalization, flip symmetry, and weights inference in Node
        with open(os.path.join(root_dir, "models", "fer_weights.json"), "r", encoding="utf-8") as f:
            weights_json = f.read()

        node_script = (
            "const fs = require('fs'), vm = require('vm');"
            "const ctx = { window: {}, Float32Array, Int8Array, Math, Object, Array };"
            "ctx.window = ctx;"
            "vm.createContext(ctx);"
            f"vm.runInContext(fs.readFileSync({json.dumps(os.path.join(root_dir, 'fer_inference.js'))}, 'utf8'), ctx);"
            f"const raw = {weights_json};"
            "const model = {"
            "  labels: raw.labels,"
            "  inDim: raw.in_dim,"
            "  hidDim: raw.hid_dim,"
            "  mean: raw.feat_mean,"
            "  std: raw.feat_std,"
            "  w1Int8: raw.w1_b64 ? (() => { const b = Buffer.from(raw.w1_b64, 'base64'); const o = new Int8Array(b.length); for (let i=0;i<b.length;i++) o[i] = b[i] > 127 ? b[i]-256 : b[i]; return o; })() : null,"
            "  w1Scale: raw.w1_scale || 1.0,"
            "  w1: raw.w1 || null,"
            "  b1: raw.b1, w2: raw.w2, b2: raw.b2"
            "};"
            "const gray = new Float32Array(2304);"
            "for (let y=0; y<48; y++) for (let x=0; x<48; x++) gray[y*48+x] = 0.25 + 0.3 * Math.sin(x/6) * Math.cos(y/8);"
            "const norm = ctx.FEREngine.normalizeContrast48(gray);"
            "const flip = ctx.FEREngine.flipHorizontal48(norm);"
            "const pred = ctx.FEREngine.predictGrayscale48(norm, model);"
            "console.log(JSON.stringify({ emotion: pred.emotion, confidence: pred.confidence, flipDiff: Math.abs(flip[0] - norm[47]), normLen: norm.length }));"
        )
        out = subprocess.check_output(["node", "-e", node_script], text=True)
        res = json.loads(out)
        self.assertEqual(res["normLen"], 2304)
        self.assertAlmostEqual(res["flipDiff"], 0.0, places=5)
        self.assertIn(res["emotion"], ["angry", "disgusted", "fearful", "happy", "neutral", "sad", "surprised"])
        self.assertGreater(res["confidence"], 0.0)

    def test_settings_clearing_companion_xss_and_android_tts_hygiene(self):
        import re
        import subprocess
        import json

        # 1. API keys can be set, whitespace-trimmed, and cleared cleanly; mood_state syncs
        r1 = self.client.post("/settings", json={"groq_key": "  gsk_trim_me  ", "mood_state": "Hyper", "response_style": "teasing"})
        self.assertEqual(r1.status_code, 200)
        self.assertEqual(self.app_mod.GROQ_API_KEY, "gsk_trim_me")
        st = self.client.get("/state").json()
        self.assertEqual(st["mood_state"], "Hyper")
        self.assertEqual(st["response_style"], "teasing")

        r2 = self.client.post("/settings", json={"groq_key": ""})
        self.assertEqual(r2.status_code, 200)
        self.assertEqual(self.app_mod.GROQ_API_KEY, "")

        # 2. Companion profile rejects javascript:/http: avatar URIs
        bad_av = self.client.put("/profile/companion", json={"avatar": "javascript:alert(1)"})
        self.assertEqual(bad_av.status_code, 400)
        ok_av = self.client.put("/profile/companion", json={"name": "  Aria  ", "avatar": "/sofia_avatar.jpg"})
        self.assertEqual(ok_av.status_code, 200)

        # 3. Voice bridge / Android 7 ES2020-free hygiene / Hinglish word map safety
        root_dir = self._orig_cwd
        for fname in ("local_ai.js", "local_tts.js", "fer_inference.js"):
            with open(os.path.join(root_dir, fname), "r", encoding="utf-8") as f:
                src = f.read()
            self.assertIsNone(re.search(r"\?\.|\?\?|\b0n\b", src), f"ES2020 syntax in {fname}")

        with open(os.path.join(root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java"), "r", encoding="utf-8") as f:
            java_src = f.read()
        self.assertIn("MIXED_CONTENT_COMPATIBILITY_MODE", java_src)
        self.assertIn("public String startNativeListen(final String langTag)", java_src)

        node_tts = (
            "const fs = require('fs'), vm = require('vm');"
            "const ctx = { window: {}, navigator: { hardwareConcurrency: 4 }, Math, Object, Array };"
            "ctx.window = ctx; vm.createContext(ctx);"
            f"vm.runInContext(fs.readFileSync({json.dumps(os.path.join(root_dir, 'local_tts.js'))}, 'utf8'), ctx);"
            "console.log(JSON.stringify({ en: ctx.LocalTinyTTS.hinglishToDevanagari('Tell me how are you to me'), hi: ctx.LocalTinyTTS.hinglishToDevanagari('Mein arre toh') }));"
        )
        tts_res = json.loads(subprocess.check_output(["node", "-e", node_tts], text=True))
        self.assertEqual(tts_res["en"], "Tell me how are you to me")
        self.assertNotIn("me", tts_res["hi"])

    def test_nvidia_settings_catalog_and_ui_wiring(self):
        orig_env_key = os.environ.get("NVIDIA_API_KEY")
        orig_env_model = os.environ.get("NVIDIA_MODEL")
        try:
            r_set = self.client.post(
                "/settings",
                json={
                    "api_provider": "nvidia",
                    "nvidia_key": "  nvapi_test_123  ",
                    "nvidia_model": "nvidia/nemotron-3.5-super-vl-120b-a12b",
                },
            )
            self.assertEqual(r_set.status_code, 200)
            self.assertEqual(self.app_mod.NVIDIA_API_KEY, "nvapi_test_123")
            self.assertEqual(self.app_mod.NVIDIA_MODEL, "nvidia/nemotron-3.5-super-vl-120b-a12b")

            prov = self.client.get("/providers")
            self.assertEqual(prov.status_code, 200)
            pdata = prov.json()
            self.assertTrue(pdata["configured"]["nvidia"])
            self.assertEqual(pdata["selected_models"]["nvidia"], "nvidia/nemotron-3.5-super-vl-120b-a12b")
            self.assertEqual(
                pdata["providers"]["nvidia"]["url"],
                "https://integrate.api.nvidia.com/v1/chat/completions",
            )
            for m in pdata["providers"]["nvidia"]["models"]:
                self.assertFalse(m["id"].endswith(":free"), m["id"])
                self.assertNotEqual(m["id"], "nvidia/nemotron-3-nano")

            with open(self.app_mod.DOTENV_PATH, "r", encoding="utf-8") as f:
                raw_env = f.read()
            self.assertIn("NVIDIA_API_KEY=nvapi_test_123", raw_env)
            self.assertIn("NVIDIA_MODEL=nvidia/nemotron-3.5-super-vl-120b-a12b", raw_env)

            r_clr = self.client.post("/settings", json={"nvidia_key": ""})
            self.assertEqual(r_clr.status_code, 200)
            self.assertFalse(self.client.get("/providers").json()["configured"]["nvidia"])
        finally:
            if orig_env_key is None:
                os.environ.pop("NVIDIA_API_KEY", None)
            else:
                os.environ["NVIDIA_API_KEY"] = orig_env_key
            if orig_env_model is None:
                os.environ.pop("NVIDIA_MODEL", None)
            else:
                os.environ["NVIDIA_MODEL"] = orig_env_model

        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "ui", "constants.jsx"), "r", encoding="utf-8") as f:
            constants_src = f.read()
        nvidia_block = constants_src.split("nvidia: {", 1)[1].split("};", 1)[0]
        self.assertIn("https://integrate.api.nvidia.com/v1/chat/completions", nvidia_block)
        self.assertNotIn(":free", nvidia_block)
        self.assertNotIn("'nvidia/nemotron-3-nano'", nvidia_block)

        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertIn("nvidia: tempNvidiaKey", script_src)
        self.assertIn("nvidia: tempNvidiaModel", script_src)
        self.assertIn("setTempNvidiaKey(nvidiaKey)", script_src)
        self.assertIn("setTempNvidiaModel(nvidiaModel)", script_src)
        self.assertIn("onCaptureVideoFrame={callSession.captureVideoFrame}", script_src)
        self.assertNotIn("callSession?.callVideoRef", script_src)

        with open(os.path.join(root_dir, "ui", "modals.jsx"), "r", encoding="utf-8") as f:
            modals_src = f.read()
        call_overlay = modals_src.split("const CallOverlayModal =", 1)[1].split("if (!activeCall) return null;", 1)[1]
        call_overlay_body = call_overlay.split("\n};\n", 1)[0]
        self.assertNotIn("useCallback(", call_overlay_body)
        self.assertNotIn("useEffect(", call_overlay_body)
        self.assertNotIn("useState(", call_overlay_body)

        with open(os.path.join(root_dir, "ui", "callManager.jsx"), "r", encoding="utf-8") as f:
            cm_src = f.read()
        self.assertIn("captureVideoFrame", cm_src)
        self.assertIn("scale-x-[-1]", cm_src)
        self.assertIn("fallbackToVoice", cm_src)
        self.assertIn("activeCallRef.current = 'Voice'", cm_src)

    def test_video_call_and_image_forwarding_to_llm(self):
        from unittest.mock import patch

        captured = []

        class FakeResp:
            def raise_for_status(self):
                return None

            def json(self):
                return {"choices": [{"message": {"content": "Nice room! Looking good babe."}}]}

        class FakeClient:
            def __init__(self, *args, **kwargs):
                pass

            async def __aenter__(self):
                return self

            async def __aexit__(self, *args):
                return False

            async def post(self, url, headers=None, json=None):
                captured.append({"url": url, "headers": headers, "json": json})
                return FakeResp()

        self.app_mod.GROQ_API_KEY = "gsk_fake"
        self.app_mod.NVIDIA_API_KEY = "nvapi_fake"
        try:
            with patch.object(self.app_mod.httpx, "AsyncClient", FakeClient):
                # 1. Video call with image auto-routes to NVIDIA Omni and includes image_url + enable_thinking=False
                r_vid = self.client.post(
                    "/chat",
                    json={
                        "message": "What do you see?",
                        "api_provider": "groq",
                        "thinking_mode": True,
                        "is_video_call": True,
                        "image_base64": "ZmFrZV9pbWc=",
                    },
                )
                self.assertEqual(r_vid.status_code, 200)
                self.assertEqual(len(captured), 1)
                self.assertEqual(captured[0]["url"], "https://integrate.api.nvidia.com/v1/chat/completions")
                self.assertEqual(captured[0]["json"]["model"], "nvidia/nemotron-3.5-super-vl-120b-a12b")
                self.assertEqual(captured[0]["json"]["chat_template_kwargs"], {"enable_thinking": False})
                self.assertNotIn("reasoning", captured[0]["json"])
                vid_user_content = captured[0]["json"]["messages"][-1]["content"]
                self.assertIsInstance(vid_user_content, list)
                self.assertTrue(any(p.get("type") == "image_url" and "ZmFrZV9pbWc=" in p["image_url"]["url"] for p in vid_user_content))

                # 2. Normal chat with image_base64 keeps explicit NVIDIA model and does not drop image_url
                captured.clear()
                r_img = self.client.post(
                    "/chat",
                    json={
                        "message": "Check this photo",
                        "api_provider": "nvidia",
                        "model": "nvidia/nemotron-3.5-super-vl-120b-a12b",
                        "is_video_call": False,
                        "image_base64": "ZGF0YV9pbWc=",
                    },
                )
                self.assertEqual(r_img.status_code, 200)
                self.assertEqual(len(captured), 1)
                self.assertEqual(captured[0]["json"]["model"], "nvidia/nemotron-3.5-super-vl-120b-a12b")
                img_user_content = captured[0]["json"]["messages"][-1]["content"]
                self.assertIsInstance(img_user_content, list)
                self.assertTrue(any(p.get("type") == "image_url" and "ZGF0YV9pbWc=" in p["image_url"]["url"] for p in img_user_content))

                # 3. Text-only face_emotion must not hijack provider away from Groq
                captured.clear()
                r_fer = self.client.post(
                    "/chat",
                    json={
                        "message": "Feeling great today",
                        "api_provider": "groq",
                        "face_emotion": {"emotion": "happy", "confidence": 0.9},
                    },
                )
                self.assertEqual(r_fer.status_code, 200)
                self.assertEqual(captured[0]["url"], self.app_mod.PROVIDER_CATALOG["groq"]["url"])

                # 4. Image-only chat (empty message) succeeds, sends decode/reaction cue & image_url with no duplicate user turn
                captured.clear()
                r_only_img = self.client.post(
                    "/chat",
                    json={
                        "message": "",
                        "api_provider": "nvidia",
                        "image_base64": "b25seV9pbWc=",
                    },
                )
                self.assertEqual(r_only_img.status_code, 200)
                self.assertEqual(len(captured), 1)
                only_msgs = captured[0]["json"]["messages"]
                self.assertEqual(only_msgs[-1]["role"], "user")
                self.assertNotEqual(only_msgs[-2]["content"], "[Shared an image]")
                self.assertIsInstance(only_msgs[-1]["content"], list)
                self.assertIn("sent ONLY an image", only_msgs[-1]["content"][0]["text"])
                self.assertTrue(any(p.get("type") == "image_url" and "b25seV9pbWc=" in p["image_url"]["url"] for p in only_msgs[-1]["content"]))

                # 5. Image + question includes the question and image without duplicating the user turn
                captured.clear()
                r_q_img = self.client.post(
                    "/chat",
                    json={
                        "message": "Ye kaisa lag raha hai?",
                        "api_provider": "nvidia",
                        "image_base64": "cXVlc3Rpb25faW1n",
                    },
                )
                self.assertEqual(r_q_img.status_code, 200)
                q_msgs = captured[0]["json"]["messages"]
                self.assertNotEqual(q_msgs[-2]["content"], "Ye kaisa lag raha hai?")
                self.assertIn("Ye kaisa lag raha hai?", q_msgs[-1]["content"][0]["text"])

                # 6. Empty message with no image still returns 400
                self.assertEqual(self.client.post("/chat", json={"message": ""}).status_code, 400)

                # 7. Image sent on blind Pollinations without NVIDIA key returns honest vision-unavailable
                captured.clear()
                self.app_mod.NVIDIA_API_KEY = ""
                r_blind = self.client.post(
                    "/chat",
                    json={
                        "message": "What is this?",
                        "api_provider": "pollinations",
                        "image_base64": "YmxpbmRfaW1n",
                    },
                )
                self.assertEqual(r_blind.status_code, 200)
                self.assertEqual(len(captured), 0)
                self.assertEqual(r_blind.json()["mode"], "vision-unavailable")
        finally:
            self.app_mod.GROQ_API_KEY = ""
            self.app_mod.NVIDIA_API_KEY = ""

        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp_src = f.read()
        self.assertIn("pendingImage", comp_src)
        self.assertNotIn("onSend('Shared a photo', 'image'", comp_src)
        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertNotIn("Cute pic! Saved that straight to my mind", script_src)
        self.assertIn("visionPromptText", script_src)

    def test_providers_proxy_allowlist_and_forwarding(self):
        from unittest.mock import patch

        self.assertEqual(
            self.client.post("/providers/proxy", json={"provider": "evil", "payload": {"messages": []}}).status_code,
            400,
        )
        self.assertEqual(
            self.client.post("/providers/proxy", json={"provider": "nvidia", "payload": {}}).status_code,
            400,
        )
        self.assertEqual(
            self.client.post("/providers/proxy", json={"provider": "nvidia", "payload": {"messages": []}}).status_code,
            400,
        )
        lan_client = TestClient(self.app_mod.app, client=("192.168.1.9", 12345))
        self.assertEqual(
            lan_client.post("/providers/proxy", json={"provider": "nvidia", "api_key": "nvapi_x", "payload": {"messages": []}}).status_code,
            403,
        )

        calls = []

        class FakeResp:
            def __init__(self, status_code, body):
                self.status_code = status_code
                self._body = body
                self.text = str(body)

            def json(self):
                return self._body

        class FakeClient:
            def __init__(self, *args, **kwargs):
                pass

            async def __aenter__(self):
                return self

            async def __aexit__(self, *args):
                return False

            async def post(self, url, headers=None, json=None):
                calls.append({"url": url, "headers": headers, "json": json})
                if headers.get("Authorization") == "Bearer nvapi_bad":
                    return FakeResp(401, {"detail": "Invalid API key"})
                return FakeResp(200, {"choices": [{"message": {"content": "OK"}}]})

        self.app_mod.NVIDIA_API_KEY = "nvapi_saved"
        try:
            with patch.object(self.app_mod.httpx, "AsyncClient", FakeClient):
                # Explicit key forwarded
                r_ok = self.client.post(
                    "/providers/proxy",
                    json={
                        "provider": "nvidia",
                        "api_key": "nvapi_explicit",
                        "payload": {"model": "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning", "messages": [{"role": "user", "content": "hi"}]},
                    },
                )
                self.assertEqual(r_ok.status_code, 200)
                self.assertEqual(calls[-1]["url"], "https://integrate.api.nvidia.com/v1/chat/completions")
                self.assertEqual(calls[-1]["headers"]["Authorization"], "Bearer nvapi_explicit")

                # Falls back to saved NVIDIA_API_KEY when api_key empty
                r_saved = self.client.post(
                    "/providers/proxy",
                    json={
                        "provider": "nvidia",
                        "api_key": "",
                        "payload": {"messages": [{"role": "user", "content": "hi"}]},
                    },
                )
                self.assertEqual(r_saved.status_code, 200)
                self.assertEqual(calls[-1]["headers"]["Authorization"], "Bearer nvapi_saved")

                # Propagates upstream error status cleanly
                r_bad = self.client.post(
                    "/providers/proxy",
                    json={
                        "provider": "nvidia",
                        "api_key": "nvapi_bad",
                        "payload": {"messages": [{"role": "user", "content": "hi"}]},
                    },
                )
                self.assertEqual(r_bad.status_code, 401)
                self.assertIn("Invalid API key", r_bad.json()["detail"])
        finally:
            self.app_mod.NVIDIA_API_KEY = ""

        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertIn("/providers/proxy", script_src)
        self.assertIn("window.SofiaAndroid.httpPostJson", script_src)
        with open(os.path.join(root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java"), "r", encoding="utf-8") as f:
            java_src = f.read()
        self.assertIn('"https://integrate.api.nvidia.com/v1/chat/completions".equals(urlStr)', java_src)

    def test_delhi_timezone_ist_integration(self):
        from datetime import datetime, timedelta, timezone
        from harness.prompts import build_girlfriend_system_prompt

        now_ist = self.brain_mod.delhi_now()
        self.assertEqual(now_ist.utcoffset(), timedelta(hours=5, minutes=30))
        self.assertEqual(now_ist.tzname(), "IST")

        # 18:30 UTC == 00:00 IST next day (late night in Delhi)
        utc_dt = datetime(2026, 12, 14, 18, 30, tzinfo=timezone.utc)
        ctx = self.brain_mod.delhi_time_context(utc_dt)
        self.assertIn("Delhi / IST", ctx)
        self.assertIn("15 Dec 2026", ctx)
        self.assertIn("12:00 AM IST", ctx)
        self.assertIn("(late night)", ctx)

        # Prompt injection
        prompt = build_girlfriend_system_prompt(self.brain_mod.default_state())
        self.assertIn("LOCAL TIME: Delhi / IST", prompt)

        # /health exposes Asia/Kolkata + IST time
        h = self.client.get("/health").json()
        self.assertEqual(h["timezone"], "Asia/Kolkata")
        self.assertIn("Delhi / IST", h["delhi_time"])
        self.assertTrue(h["delhi_iso"].endswith("+05:30"))

        # Client prompt & bubble timestamp use Asia/Kolkata
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "ui", "girlfriendClient.jsx"), "r", encoding="utf-8") as f:
            client_src = f.read()
        self.assertIn("timeZone: 'Asia/Kolkata'", client_src)
        self.assertIn("LOCAL TIME: ${getDelhiTimeContext()}", client_src)
        with open(os.path.join(root_dir, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp_src = f.read()
        self.assertIn("timeZone: 'Asia/Kolkata'", comp_src)

    def test_sofia_icon_default_dp_and_legacy_avatar_route(self):
        root_dir = self._orig_cwd
        icon_res = self.client.get("/sofia_icon.png")
        self.assertEqual(icon_res.status_code, 200)
        self.assertTrue(icon_res.headers.get("content-type", "").startswith("image/png"))

        launcher_path = os.path.join(root_dir, "android", "res", "drawable-xxhdpi", "ic_launcher.png")
        with open(launcher_path, "rb") as f:
            launcher_bytes = f.read()
        self.assertEqual(icon_res.content, launcher_bytes)

        legacy_res = self.client.get("/sofia_avatar.jpg")
        self.assertEqual(legacy_res.status_code, 200)

        self.assertEqual(self.brain_mod.default_companion_profile()["avatar"], "/sofia_icon.png")

    def test_delhi_sleep_wake_routine_boundaries_and_prompt(self):
        from datetime import datetime, timezone
        from harness.prompts import build_girlfriend_system_prompt

        cases = [
            # (utc_hour, utc_min) -> expected (phase, is_morning, is_sleepy, is_sleeping)
            ((23, 30), ("early_morning", True, False, False)),  # 05:00 IST
            ((1, 59), ("early_morning", True, False, False)),   # 07:29 IST
            ((2, 0), ("morning", True, False, False)),          # 07:30 IST
            ((6, 29), ("morning", True, False, False)),         # 11:59 IST
            ((6, 30), ("afternoon", False, False, False)),      # 12:00 IST
            ((11, 29), ("afternoon", False, False, False)),     # 16:59 IST
            ((11, 30), ("evening", False, False, False)),       # 17:00 IST
            ((15, 29), ("evening", False, False, False)),       # 20:59 IST
            ((15, 30), ("night", False, False, False)),         # 21:00 IST
            ((17, 59), ("night", False, False, False)),         # 23:29 IST
            ((18, 0), ("sleepy", False, True, False)),          # 23:30 IST
            ((19, 29), ("sleepy", False, True, False)),         # 00:59 IST
            ((19, 30), ("sleeping", False, True, True)),        # 01:00 IST
            ((23, 29), ("sleeping", False, True, True)),        # 04:59 IST
        ]
        for (uh, um), (exp_phase, exp_morn, exp_sleepy, exp_sleeping) in cases:
            utc_dt = datetime(2026, 12, 14, uh, um, tzinfo=timezone.utc)
            r = self.brain_mod.delhi_routine(utc_dt)
            self.assertEqual(r["phase"], exp_phase, f"{uh:02d}:{um:02d} UTC")
            self.assertEqual(r["is_morning"], exp_morn, exp_phase)
            self.assertEqual(r["is_sleepy"], exp_sleepy, exp_phase)
            self.assertEqual(r["is_sleeping"], exp_sleeping, exp_phase)

        prompt = build_girlfriend_system_prompt(self.brain_mod.default_state())
        self.assertIn("ROUTINE:", prompt)

    def test_whatsapp_shell_tokens_and_components(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "style.css"), "r", encoding="utf-8") as f:
            css = f.read()
        for token in (".wa-wallpaper", ".wa-bubble-in", ".wa-bubble-out"):
            self.assertIn(token, css, f"Missing {token} in style.css")

        with open(os.path.join(root_dir, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp = f.read()
        for token in ("checkDouble", "sofia_icon.png", "wa-bubble-in", "wa-bubble-out"):
            self.assertIn(token, comp, f"Missing {token} in ui/components.jsx")

        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        for token in ("wa-shell", "wa-wallpaper", "sofia_icon.png", "getDelhiRoutine"):
            self.assertIn(token, script_src, f"Missing {token} in script.jsx")
        # Mobile sidebar backdrop scrim must share stacking context with SidebarPanel (not sit outside z-10 wrapper)
        wrapper_idx = script_src.index("relative z-10 flex w-full h-full")
        scrim_idx = script_src.index("var(--color-scrim)")
        self.assertGreater(scrim_idx, wrapper_idx, "Sidebar backdrop scrim trapped SidebarPanel below z-30")

    def test_notifications_manifest_bridge_and_wiring(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "android", "AndroidManifest.xml"), "r", encoding="utf-8") as f:
            manifest = f.read()
        for token in (
            "android.permission.POST_NOTIFICATIONS",
            "android.permission.RECEIVE_BOOT_COMPLETED",
            "SofiaNotificationReceiver",
            "com.sofia.companion.ACTION_PROACTIVE_MSG",
            "com.sofia.companion.ACTION_REPLY",
            "com.sofia.companion.ACTION_MARK_READ",
            "android.intent.action.BOOT_COMPLETED",
        ):
            self.assertIn(token, manifest, f"Missing {token} in AndroidManifest.xml")

        for rel in (
            "android/src/com/sofia/companion/NotificationHelper.java",
            "android/src/com/sofia/companion/SofiaNotificationReceiver.java",
            "ui/notifications.jsx",
        ):
            self.assertTrue(os.path.isfile(os.path.join(root_dir, rel)), f"Missing {rel}")

        with open(os.path.join(root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java"), "r", encoding="utf-8") as f:
            java_src = f.read()
        for method in (
            "hasNotificationPermission",
            "requestNotificationPermission",
            "showChatNotification",
            "clearChatNotifications",
            "syncNotificationPrefs",
            "drainPendingNotificationEvents",
            "notifyLiveEvent",
        ):
            self.assertIn(method, java_src, f"Missing {method} in MainActivity.java")

        with open(os.path.join(root_dir, "scripts", "build_ui.js"), "r", encoding="utf-8") as f:
            build_js = f.read()
        self.assertIn("ui/notifications.jsx", build_js)

        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertIn("useSofiaNotifications(", script_src)
        self.assertIn("notifProps={notifications}", script_src)

        with open(os.path.join(root_dir, "ui", "modals.jsx"), "r", encoding="utf-8") as f:
            modals_src = f.read()
        self.assertIn("Notifications & Auto-Messages", modals_src)
        self.assertIn("Send Test Notification", modals_src)

    def test_local_ai_has_sub_100mb_chat_model(self):
        import json
        import subprocess

        root_dir = self._orig_cwd
        node_script = (
            "const fs = require('fs'), vm = require('vm');"
            "const ctx = { window: {}, Object, Array, Math };"
            "ctx.window = ctx; vm.createContext(ctx);"
            f"vm.runInContext(fs.readFileSync({json.dumps(os.path.join(root_dir, 'local_ai.js'))}, 'utf8'), ctx);"
            "const small = ctx.LocalTinyAI.CATALOG.filter(m => m.chatCapable && m.sizeMB < 100);"
            "console.log(JSON.stringify(small));"
        )
        small = json.loads(subprocess.check_output(["node", "-e", node_script], text=True))
        self.assertGreaterEqual(len(small), 1)
        self.assertTrue(all(m["sizeMB"] < 100 and m["url"].startswith("https://huggingface.co/") for m in small))

    def test_webrtc_signaling_relay_and_wiring(self):
        import json

        # Invalid room rejected
        with self.assertRaises(Exception):
            with self.client.websocket_connect("/ws/call/x!") as ws:
                ws.receive_text()

        # Two peers join, negotiate offer/answer/ice, 3rd peer rejected, peer-left sent
        with self.client.websocket_connect("/ws/call/room-abc1") as ws1:
            j1 = ws1.receive_json()
            self.assertEqual(j1["type"], "joined")
            self.assertTrue(j1["initiator"])
            self.assertEqual(j1["peers"], 0)

            with self.client.websocket_connect("/ws/call/room-abc1") as ws2:
                j2 = ws2.receive_json()
                self.assertEqual(j2["type"], "joined")
                self.assertFalse(j2["initiator"])
                self.assertEqual(j2["peers"], 1)
                self.assertEqual(ws1.receive_json()["type"], "peer-joined")

                # 3rd peer rejected (1013 Room full)
                with self.assertRaises(Exception):
                    with self.client.websocket_connect("/ws/call/room-abc1") as ws3:
                        ws3.receive_text()

                ws1.send_text(json.dumps({"type": "offer", "sdp": {"type": "offer", "sdp": "v=0"}}))
                relayed = ws2.receive_json()
                self.assertEqual(relayed["type"], "offer")
                self.assertEqual(relayed["sdp"]["type"], "offer")

                ws2.send_text(json.dumps({"type": "answer", "sdp": {"type": "answer", "sdp": "v=0"}}))
                self.assertEqual(ws1.receive_json()["type"], "answer")

            self.assertEqual(ws1.receive_json()["type"], "peer-left")

        self.assertNotIn("room-abc1", self.app_mod._webrtc_rooms)

        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "scripts", "build_ui.js"), "r", encoding="utf-8") as f:
            self.assertIn("ui/webrtcCall.jsx", f.read())
        with open(os.path.join(root_dir, "ui", "modals.jsx"), "r", encoding="utf-8") as f:
            self.assertIn("WebRtcRoomModal", f.read())
        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertIn("useWebRtcCall", script_src)
        self.assertIn("WebRtcRoomModal", script_src)

    def test_voice_call_barge_in_and_sentence_queue(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "ui", "callManager.jsx"), "r", encoding="utf-8") as f:
            cm_src = f.read()
        for token in ("splitSpeechSentences", "startBargeInMonitor", "stopBargeInMonitor", "bargeInActive", "speechQueueRef"):
            self.assertIn(token, cm_src, f"Missing {token} in ui/callManager.jsx")

    def test_android_apk_ui_layout_optimizations(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "android", "res", "values", "colors.xml"), "r", encoding="utf-8") as f:
            colors_xml = f.read()
        self.assertIn("#111B21", colors_xml)
        self.assertNotIn("#0C0618", colors_xml)

        with open(os.path.join(root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java"), "r", encoding="utf-8") as f:
            java_src = f.read()
        for token in ("setFitsSystemWindows(true)", "setTextZoom(100)", "setSystemBarColors", "__onAndroidBackPress", "setLoadWithOverviewMode(false)"):
            self.assertIn(token, java_src, f"Missing {token} in MainActivity.java")

        with open(os.path.join(root_dir, "style.css"), "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn("-webkit-clip-path:", css)
        self.assertIn('body[data-drawer-open="true"] .chibi-widget-stage', css)

        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertIn("flex-1 min-h-0 flex flex-col overflow-y-auto overflow-x-hidden", script_src)
        self.assertIn("setSystemBarColors", script_src)
        self.assertIn("data-drawer-open", script_src)
        self.assertIn("__onAndroidBackPress", script_src)

        with open(os.path.join(root_dir, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp_src = f.read()
        self.assertIn("flex-1 min-w-0 relative flex items-end", comp_src)
        self.assertIn("flex-1 min-w-0 bg-transparent border-0 outline-none text-base sm:text-[15px]", comp_src)

    def test_provider_catalog_has_quality_speed_tiers(self):
        valid_q = {"high", "medium", "low"}
        valid_s = {"fast", "normal", "slow"}
        for pid, pmeta in self.app_mod.PROVIDER_CATALOG.items():
            for m in pmeta["models"]:
                self.assertIn(m.get("quality"), valid_q, f"Invalid quality for {pid}/{m['id']}")
                self.assertIn(m.get("speed"), valid_s, f"Invalid speed for {pid}/{m['id']}")
                self.assertIsInstance(m.get("vision"), bool, f"Missing vision bool for {pid}/{m['id']}")
                self.assertIsInstance(m.get("reasoning"), bool, f"Missing reasoning bool for {pid}/{m['id']}")

    def test_post_json_with_retry_handles_429_and_401(self):
        import asyncio
        from unittest.mock import patch

        calls = {"n": 0}
        seq = []

        class FakeResp:
            def __init__(self, status_code, headers=None, data=None):
                self.status_code = status_code
                self.headers = headers or {}
                self._data = data or {}

            def json(self):
                return self._data

        class FakeClient:
            def __init__(self, *args, **kwargs):
                pass

            async def __aenter__(self):
                return self

            async def __aexit__(self, *args):
                return False

            async def post(self, url, headers=None, json=None):
                calls["n"] += 1
                return seq.pop(0)

        with patch.object(self.app_mod.httpx, "AsyncClient", FakeClient):
            seq[:] = [FakeResp(429, {"Retry-After": "0.2"}), FakeResp(200, {}, {"ok": True})]
            res = asyncio.run(self.app_mod._post_json_with_retry("https://example.test", {}, {}, 5, max_retries=2, base_delay=0.2))
            self.assertEqual(res.status_code, 200)
            self.assertEqual(calls["n"], 2)

            calls["n"] = 0
            seq[:] = [FakeResp(401, {}, {"detail": "bad key"}), FakeResp(200, {}, {"ok": True})]
            res_auth = asyncio.run(self.app_mod._post_json_with_retry("https://example.test", {}, {}, 5, max_retries=2, base_delay=0.2))
            self.assertEqual(res_auth.status_code, 401)
            self.assertEqual(calls["n"], 1)

    def test_call_llm_retries_empty_reasoning_content(self):
        import asyncio
        from unittest.mock import patch

        captured = []

        class FakeResp:
            def __init__(self, data):
                self.status_code = 200
                self.headers = {}
                self._data = data

            def raise_for_status(self):
                return None

            def json(self):
                return self._data

        class FakeClient:
            def __init__(self, *args, **kwargs):
                pass

            async def __aenter__(self):
                return self

            async def __aexit__(self, *args):
                return False

            async def post(self, url, headers=None, json=None):
                captured.append(json)
                if len(captured) == 1:
                    return FakeResp({"choices": [{"message": {"content": "", "reasoning": "still thinking"}}]})
                return FakeResp({"choices": [{"message": {"content": "Hey jaan, aa gayi!"}}]})

        with patch.object(self.app_mod.httpx, "AsyncClient", FakeClient):
            reply = asyncio.run(
                self.app_mod._call_llm(
                    "nvapi_fake",
                    "https://integrate.api.nvidia.com/v1/chat/completions",
                    "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
                    "hi",
                    self.app_mod.default_state(),
                    [],
                    thinking_mode=True,
                    max_retries=0,
                )
            )
        self.assertEqual(len(captured), 2)
        self.assertEqual(captured[1]["chat_template_kwargs"], {"enable_thinking": False})
        self.assertIn("Hey jaan, aa gayi!", reply)

    def test_vision_failover_never_uses_blind_pollinations(self):
        from unittest.mock import patch

        calls = []

        class FakeResp:
            def __init__(self, status_code, data=None):
                self.status_code = status_code
                self.headers = {}
                self._data = data or {}

            def raise_for_status(self):
                if self.status_code >= 400:
                    raise self.app_mod.httpx.HTTPStatusError(
                        f"HTTP {self.status_code}",
                        request=self.app_mod.httpx.Request("POST", "https://example.test"),
                        response=self.app_mod.httpx.Response(self.status_code),
                    )

            def json(self):
                return self._data

        class FakeClient:
            def __init__(self, *args, **kwargs):
                pass

            async def __aenter__(self):
                return self

            async def __aexit__(self, *args):
                return False

            async def post(self, url, headers=None, json=None):
                calls.append({"url": url, "json": json})
                if "integrate.api.nvidia.com" in url:
                    return FakeResp(500, {"detail": "boom"})
                if "openrouter.ai" in url:
                    return FakeResp(200, {"choices": [{"message": {"content": "Cute coffee cup!"}}]})
                return FakeResp(200, {"choices": [{"message": {"content": "blind fallback"}}]})

        self.app_mod.NVIDIA_API_KEY = "nvapi_fake"
        self.app_mod.OPENROUTER_API_KEY = "or_fake"
        with patch.object(self.app_mod.httpx, "AsyncClient", FakeClient):
            r_ok = self.client.post(
                "/chat",
                json={
                    "message": "What is this?",
                    "api_provider": "nvidia",
                    "image_base64": "ZmFrZV9pbWc=",
                },
            )
        self.assertEqual(r_ok.status_code, 200)
        self.assertEqual(r_ok.json()["mode"], "openrouter (failover)")
        self.assertFalse(any("pollinations.ai" in c["url"] for c in calls))

        calls.clear()
        self.app_mod.OPENROUTER_API_KEY = ""
        with patch.object(self.app_mod.httpx, "AsyncClient", FakeClient):
            r_none = self.client.post(
                "/chat",
                json={
                    "message": "What is this?",
                    "api_provider": "nvidia",
                    "image_base64": "ZmFrZV9pbWc=",
                },
            )
        self.assertEqual(r_none.status_code, 200)
        self.assertFalse(any("pollinations.ai" in c["url"] for c in calls))

    def test_provider_cooldown_exposed_in_providers_endpoint(self):
        for _ in range(3):
            self.app_mod._record_provider_result("groq", ok=False, status=503, error="unavailable")
        snap = self.client.get("/providers").json()["health"]["groq"]
        self.assertFalse(snap["ok"])
        self.assertGreater(snap["cooldown_sec"], 0)
        self.app_mod._record_provider_result("groq", ok=True, status=200)
        snap_ok = self.client.get("/providers").json()["health"]["groq"]
        self.assertTrue(snap_ok["ok"])
        self.assertEqual(snap_ok["cooldown_sec"], 0)

    def test_android_bridge_device_specs_and_retry_contract(self):
        root_dir = self._orig_cwd
        java_path = os.path.join(root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java")
        with open(java_path, "r", encoding="utf-8") as f:
            java_src = f.read()
        java_src.encode("ascii")
        for token in (
            "public String getDeviceSpecs()",
            "https://integrate.api.nvidia.com/v1/chat/completions",
            "Retry-After",
            "status == 429",
            "status == 503",
            "Timeout contacting NVIDIA API",
        ):
            self.assertIn(token, java_src, f"Missing {token} in MainActivity.java")

    def test_local_ai_device_recommendations_and_tiers(self):
        root_dir = self._orig_cwd
        local_ai_path = os.path.join(root_dir, "local_ai.js")
        js_code = (
            "const fs=require('fs'),vm=require('vm');"
            "const ctx={console,navigator:{userAgent:'Android 10'},SofiaAndroid:{getDeviceSpecs:()=>'{bad'},localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}};"
            "ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);"
            f"vm.runInContext(fs.readFileSync({json.dumps(local_ai_path)},'utf8'),ctx);"
            "const A=ctx.LocalTinyAI;"
            "const budget=A.recommendModels({deviceProfile:{ramGB:2,cores:2,wasmSimd:false}});"
            "const flagship=A.recommendModels({deviceProfile:{ramGB:8,cores:8,wasmSimd:true},preferHinglish:true});"
            "const fallback=A.detectDeviceProfile();"
            "console.log(JSON.stringify({catalog:A.CATALOG.map(m=>({id:m.id,q:m.quality,s:m.speed,chat:m.chatCapable,mb:m.sizeMB})),budgetBest:budget.bestMatch,flagBest:flagship.bestMatch,fallbackSource:fallback.source}));"
        )
        out = json.loads(subprocess.check_output(["node", "-e", js_code], text=True))
        for m in out["catalog"]:
            self.assertIn(m["q"], ("high", "medium", "low"))
            self.assertIn(m["s"], ("fast", "normal", "slow"))
        self.assertTrue(out["budgetBest"]["chatCapable"])
        self.assertLessEqual(out["budgetBest"]["sizeMB"], 100.0)
        self.assertEqual(out["flagBest"]["quality"], "high")
        self.assertTrue(out["flagBest"]["id"].startswith("qwen25-500m"))
        self.assertEqual(out["fallbackSource"], "browser")

    def test_local_tts_speed_tiers_and_android_specs(self):
        root_dir = self._orig_cwd
        local_tts_path = os.path.join(root_dir, "local_tts.js")
        js_code = (
            "const fs=require('fs'),vm=require('vm');"
            "const ctx={console,navigator:{userAgent:'Android 12'},SofiaAndroid:{getDeviceSpecs:()=>JSON.stringify({source:'android',ramGB:2,availRamMB:450,cores:4,is64Bit:true,lowMemory:true,connected:true,metered:true,isWifi:false})},localStorage:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}};"
            "ctx.window=ctx;ctx.globalThis=ctx;vm.createContext(ctx);"
            f"vm.runInContext(fs.readFileSync({json.dumps(local_tts_path)},'utf8'),ctx);"
            "const T=ctx.LocalTinyTTS;"
            "const dev=T.detectDeviceProfile();"
            "console.log(JSON.stringify({dev,catalog:T.CATALOG.map(v=>({id:v.id,q:v.quality,s:v.speed}))}));"
        )
        out = json.loads(subprocess.check_output(["node", "-e", js_code], text=True))
        self.assertEqual(out["dev"]["source"], "android")
        self.assertEqual(out["dev"]["tier"], "budget")
        self.assertEqual(out["dev"]["networkType"], "cellular")
        for v in out["catalog"]:
            self.assertIn(v["q"], ("high", "medium", "low"))
            self.assertIn(v["s"], ("fast", "normal", "slow"))

    def test_frontend_provider_catalog_matches_backend_tiers(self):
        root_dir = self._orig_cwd
        const_path = os.path.join(root_dir, "ui", "constants.jsx")
        with open(const_path, "r", encoding="utf-8") as f:
            const_src = f.read()
        snippet = const_src.split("const FREE_PROVIDERS = {", 1)[1]
        snippet = "const FREE_PROVIDERS = {" + snippet.split("// Canonical mod keys:", 1)[0]
        js_code = (
            snippet
            + "\nconst nvRec = recommendCloudModel('nvidia', { ramGB: 2, cores: 2, tier: 'budget', saveData: true }, { needsVision: true });"
            + "\nconst gqRec = recommendCloudModel('groq', { ramGB: 2, cores: 2, tier: 'budget' }, { isCall: true });"
            + "\nconsole.log(JSON.stringify({ FREE_PROVIDERS, nvRec, gqRec }));"
        )
        out = json.loads(subprocess.check_output(["node", "-e", js_code], text=True))
        fe = out["FREE_PROVIDERS"]
        for pid, pmeta in self.app_mod.PROVIDER_CATALOG.items():
            self.assertIn(pid, fe)
            fe_map = {m["id"]: m for m in fe[pid]["models"]}
            for bm in pmeta["models"]:
                self.assertIn(bm["id"], fe_map, f"Missing {pid}/{bm['id']} in ui/constants.jsx")
                fm = fe_map[bm["id"]]
                self.assertEqual(fm["quality"], bm["quality"])
                self.assertEqual(fm["speed"], bm["speed"])
                self.assertEqual(fm["vision"], bm["vision"])
                self.assertEqual(fm["reasoning"], bm["reasoning"])
        self.assertTrue(out["nvRec"]["model"]["vision"])
        self.assertEqual(out["gqRec"]["model"]["speed"], "fast")

    def test_client_stability_and_rating_badges_in_ui(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "script.js"), "r", encoding="utf-8") as f:
            js_bundle = f.read()
        for token in (
            "classifyApiError",
            "AbortController",
            "providerHealthRef",
            "getDirectFailoverCandidates",
            "ModelRatingBadges",
            "Use Recommended",
            "recommendModels",
            "recommendCloudModel",
            "Quality:",
            "Speed:",
        ):
            self.assertIn(token, js_bundle, f"Missing {token} in built script.js")

    def test_version_3_1_2_consistent(self):
        root_dir = self._orig_cwd
        import brain

        self.assertEqual(brain.VERSION, "3.1.2")
        self.assertEqual(self.client.get("/version").json()["version"], "3.1.2")
        with open(os.path.join(root_dir, "package.json"), "r", encoding="utf-8") as f:
            self.assertEqual(json.load(f)["version"], "3.1.2")
        with open(os.path.join(root_dir, "android", "AndroidManifest.xml"), "r", encoding="utf-8") as f:
            manifest = f.read()
        self.assertIn('android:versionName="3.1.2"', manifest)
        self.assertIn('android:versionCode="33"', manifest)

    def test_direct_call_request_intent_and_negation(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "ui", "notifications.jsx"), "r", encoding="utf-8") as f:
            notif_src = f.read()
        snippet = "function isDirectCallRequest(" + notif_src.split("function isDirectCallRequest(", 1)[1].split("const useSofiaNotifications =", 1)[0]
        js_code = (
            snippet
            + "\nconst yes = ['call me', 'mujhe call karo', 'voice call lagao', 'ring me', 'ek call karo', 'call pe baat karein'];"
            + "\nconst no = [\"don't call me\", 'call mat karo', 'missed call tha', 'hello', 'good morning', 'call baad me'];"
            + "\nconsole.log(JSON.stringify({ yes: yes.map(isDirectCallRequest), no: no.map(isDirectCallRequest) }));"
        )
        out = json.loads(subprocess.check_output(["node", "-e", js_code], text=True))
        self.assertTrue(all(out["yes"]), f"Expected all true: {out['yes']}")
        self.assertFalse(any(out["no"]), f"Expected all false: {out['no']}")

    def test_call_opener_picker_respects_gender_and_ist_phase(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "ui", "notifications.jsx"), "r", encoding="utf-8") as f:
            notif_src = f.read()
        clock_fn = "function _getIstClockInfo(" + notif_src.split("function _getIstClockInfo(", 1)[1].split("let _notifAudioCtx", 1)[0]
        openers_fn = "const CALL_OPENERS_GF =" + notif_src.split("const CALL_OPENERS_GF =", 1)[1].split("function isDirectCallRequest(", 1)[0]
        js_code = (
            clock_fn
            + "\n"
            + openers_fn
            + "\nconsole.log(JSON.stringify({"
            + "gfMorning: pickCallOpener({ phase: 'early_morning' }, 'girlfriend', 'pyaari', 'incoming', ''),"
            + "bfSleepy: pickCallOpener({ phase: 'sleepy' }, 'boyfriend', 'pyaari', 'incoming', ''),"
            + "gfChatOut: pickCallOpener({ phase: 'evening' }, 'girlfriend', 'pyaari', 'outgoing', 'chat_request'),"
            + "nakhre: pickCallOpener({ phase: 'afternoon' }, 'girlfriend', 'nakhrewali', 'incoming', '')"
            + "}));"
        )
        out = json.loads(subprocess.check_output(["node", "-e", js_code], text=True))
        self.assertTrue(any(w in out["gfMorning"].lower() for w in ("morning", "subah")), out["gfMorning"])
        self.assertTrue(any(w in out["bfSleepy"].lower() for w in ("neend", "so jaunga")), out["bfSleepy"])
        self.assertIn("call laga diya", out["gfChatOut"].lower())
        self.assertIn("achha ji", out["nakhre"].lower())

    def test_incoming_call_ui_and_hooks_safety(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "ui", "modals.jsx"), "r", encoding="utf-8") as f:
            modals_src = f.read()
        call_modal = modals_src.split("const CallOverlayModal =", 1)[1].split("\n};\n", 1)[0]
        after_return = call_modal.split("if (!activeCall) return null;", 1)[1]
        for hook in ("useState(", "useEffect(", "useRef(", "useCallback(", "useMemo(", "useFocusTrap("):
            self.assertNotIn(hook, after_return, f"Hook {hook} found after early return in CallOverlayModal")
        for token in ("Incoming ${activeCall} Call", "Decline call", "Answer call", "Test Incoming Call"):
            self.assertIn(token, modals_src, f"Missing {token} in ui/modals.jsx")

        with open(os.path.join(root_dir, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp_src = f.read()
        for token in ("msg.type === 'call_log'", "Call back", "Receive call from {companionName}"):
            self.assertIn(token, comp_src, f"Missing {token} in ui/components.jsx")

    def test_android_incoming_call_bridge_and_ascii(self):
        root_dir = self._orig_cwd
        with open(os.path.join(root_dir, "android", "AndroidManifest.xml"), "r", encoding="utf-8") as f:
            manifest = f.read()
        for perm_or_action in (
            "USE_FULL_SCREEN_INTENT",
            "ACTION_PROACTIVE_CALL",
            "ACTION_ANSWER_CALL",
            "ACTION_DECLINE_CALL",
            "ACTION_CALL_TIMEOUT",
        ):
            self.assertIn(perm_or_action, manifest)

        for fname in ("MainActivity.java", "NotificationHelper.java", "SofiaNotificationReceiver.java"):
            fpath = os.path.join(root_dir, "android", "src", "com", "sofia", "companion", fname)
            with open(fpath, "r", encoding="utf-8") as f:
                src = f.read()
            src.encode("ascii")
            self.assertNotIn("import android.app.NotificationChannel;", src)
            self.assertNotIn("import android.os.VibrationEffect;", src)
            self.assertNotIn("CallStyle", src)

        with open(os.path.join(root_dir, "android", "src", "com", "sofia", "companion", "MainActivity.java"), "r", encoding="utf-8") as f:
            main_java = f.read()
        for token in (
            "FLAG_SHOW_WHEN_LOCKED",
            "showIncomingCallNotification",
            "clearIncomingCallNotification",
            "startRingVibrate",
            "stopRingVibrate",
            "EXTRA_CALL_ACTION",
        ):
            self.assertIn(token, main_java, f"Missing {token} in MainActivity.java")

    def test_transcript_fixes_hinglish_echo_gift_and_call_log(self):
        root_dir = self._orig_cwd
        # 1. LOCAL_RESPONSES exists (fixes ReferenceError crash on offline/fallback)
        with open(os.path.join(root_dir, "ui", "constants.jsx"), "r", encoding="utf-8") as f:
            const_src = f.read()
        self.assertIn("const LOCAL_RESPONSES = {", const_src)
        self.assertIn("looks:", const_src)
        self.assertIn("what_happened:", const_src)

        # 2. Client repairs broken calques, catches echo, perspective flip, Devanagari intents & pure-English mismatch
        with open(os.path.join(root_dir, "ui", "girlfriendClient.jsx"), "r", encoding="utf-8") as f:
            gc_src = f.read()
        js_code = (
            gc_src.split("function syncDynamicAppIdentity(", 1)[0]
            + "\nconsole.log(JSON.stringify({"
            + "repaired: repairBrokenHinglishClient('Haan ji, theek hoon. Tum kya chal rahe ho?'),"
            + "echo: enforceGirlfriendReplyClient('Bolo, kya hua?', 'Bolo kiya hua', 'girlfriend'),"
            + "flip: enforceGirlfriendReplyClient('I look good, thanks! How about you?', 'बताओ कैसा लग रहा हूं', 'girlfriend'),"
            + "hiIntent: detectLocalIntent('क्या हाल है'),"
            + "looksIntent: detectLocalIntent('बताओ कैसा लग रहा हूं'),"
            + "huaIntent: detectLocalIntent('Bolo kiya hua'),"
            + "good: enforceGirlfriendReplyClient('Arre ekdum hero lag rahe ho aaj!', 'बताओ कैसा लग रहा हूं', 'girlfriend')"
            + "}));"
        )
        out = json.loads(subprocess.check_output(["node", "-e", js_code], text=True))
        self.assertNotIn("kya chal rahe ho", out["repaired"].lower())
        self.assertIn("tumhara kya haal hai", out["repaired"].lower())
        self.assertTrue(out["echo"]["needsRewrite"])
        self.assertTrue(out["flip"]["needsRewrite"])
        self.assertEqual(out["hiIntent"], "howareyou")
        self.assertEqual(out["looksIntent"], "looks")
        self.assertEqual(out["huaIntent"], "what_happened")
        self.assertFalse(out["good"]["needsRewrite"])

        # 3. Backend evaluator catches same bugs
        from harness.evaluator import evaluate_reply, _strip_minor_robotic_slips
        self.assertIn("Tumhara kya haal hai?", _strip_minor_robotic_slips("Haan ji, Tum kya chal rahe ho?"))
        self.assertFalse(evaluate_reply("Bolo, kya hua?", "Bolo kiya hua", gender_mode="girlfriend")["passed"])
        self.assertFalse(evaluate_reply("I look good, thanks! How about you?", "बताओ कैसा लग रहा हूं", gender_mode="girlfriend")["passed"])

        # 4. Gift reply no longer leaks (+50 affection), call_log has Under 1s & clean reason, alt="" removes duplicates
        with open(os.path.join(root_dir, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertNotIn("Thank you for the ${gift.label}! (+${gift.points} affection)", script_src)
        self.assertNotIn("reason: 'Test incoming call'", script_src)
        self.assertIn("'Under 1s'", script_src)

        with open(os.path.join(root_dir, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp_src = f.read()
        self.assertIn("<span>{timeLabel}</span>", comp_src)
        self.assertNotIn("alt={companionName}", comp_src)
        self.assertNotIn("alt={activeMascot.name}", comp_src)

        # 5. Bond stage thresholds match prompts & direct daily self-question rule is present
        self.assertIn("if (pts < 150) return { name: 'Talking / Dating'", script_src)
        self.assertIn("if (pts < 500) return { name: 'Sweethearts'", script_src)
        self.assertIn("mujhe nahi pata", gc_src.lower())
        with open(os.path.join(root_dir, "harness", "prompts.py"), "r", encoding="utf-8") as f:
            prompt_src = f.read()
        self.assertIn("mujhe nahi pata", prompt_src.lower())

    def test_nvidia_eol_model_migration_and_proxy_guard(self):
        cfg = self.app_mod._resolve_provider_config("nvidia", model_override="nvidia/llama-3.1-nemotron-70b-instruct")
        self.assertEqual(cfg["model"], "nvidia/nemotron-3.5-super-vl-120b-a12b")
        cfg_u = self.app_mod._resolve_provider_config("nvidia", model_override="nvidia/llama-3.1-nemotron-ultra-253b-v1")
        self.assertEqual(cfg_u["model"], "nvidia/nemotron-3.5-super-vl-120b-a12b")
        nv_ids = {m["id"] for m in self.app_mod.PROVIDER_CATALOG["nvidia"]["models"]}
        self.assertIn("qwen/qwen4-35b-a3b", nv_ids)
        self.assertNotIn("nvidia/llama-3.1-nemotron-70b-instruct", nv_ids)
        self.assertNotIn("nvidia/llama-3.1-nemotron-ultra-253b-v1", nv_ids)
        with open(os.path.join(self._orig_cwd, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertIn("if (hasNativeHttp && (cleanKey || !hasHttpBackend))", script_src)


if __name__ == "__main__":
    unittest.main()
