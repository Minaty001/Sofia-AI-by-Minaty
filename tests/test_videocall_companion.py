import json
import os
import tempfile
import unittest

from fastapi.testclient import TestClient
from PIL import Image


REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class VideoCallCompanionTestCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._orig_cwd = os.getcwd()
        cls._tmpdir = tempfile.TemporaryDirectory()
        os.environ["DATA_DIR"] = cls._tmpdir.name
        os.environ["DOTENV_PATH"] = os.path.join(cls._tmpdir.name, ".env")
        os.chdir(cls._tmpdir.name)

        import app as app_mod
        cls.client = TestClient(app_mod.app)

    @classmethod
    def tearDownClass(cls):
        os.chdir(cls._orig_cwd)
        cls._tmpdir.cleanup()

    def test_videocall_manifest_and_outfits_for_floating_characters(self):
        manifest_path = os.path.join(REPO_ROOT, "assets", "videocall", "manifest.json")
        self.assertTrue(os.path.exists(manifest_path), "manifest.json missing")
        with open(manifest_path, "r", encoding="utf-8") as f:
            manifest = json.load(f)

        chars = manifest.get("characters", {})
        self.assertEqual(set(chars.keys()), {"sofia", "yumiella", "hanabi"})

        for cid, min_count in (("sofia", 6), ("yumiella", 4), ("hanabi", 6)):
            outfits = chars[cid]
            self.assertGreaterEqual(len(outfits), min_count, f"{cid} should have >= {min_count} outfits")
            for oid, meta in outfits.items():
                img_path = os.path.join(REPO_ROOT, meta["url"])
                self.assertTrue(os.path.exists(img_path), f"Missing {img_path}")
                with Image.open(img_path) as im:
                    self.assertEqual(im.size, (480, 640))
                    self.assertEqual(im.mode, "RGBA")
                    self.assertEqual(im.getpixel((0, 0))[3], 0)
                lm = meta.get("landmarks", {})
                self.assertIn("leftEye", lm)
                self.assertIn("rightEye", lm)
                self.assertIn("mouth", lm)
                self.assertTrue(0.15 < lm["mouth"][1] < 0.48)

    def test_videocall_asset_routes_and_traversal_guards(self):
        mres = self.client.get("/assets/videocall/manifest.json")
        self.assertEqual(mres.status_code, 200)
        self.assertEqual(mres.headers.get("content-type"), "application/json")

        for cid, oid in (("sofia", "casual"), ("sofia", "nighty"), ("yumiella", "formal_dress"), ("hanabi", "office_suit")):
            res = self.client.get(f"/assets/videocall/{cid}/{oid}.webp")
            self.assertEqual(res.status_code, 200, f"{cid}/{oid}")
            self.assertEqual(res.headers.get("content-type"), "image/webp")

        self.assertEqual(self.client.get("/assets/videocall/sofia/evil.png").status_code, 404)
        self.assertEqual(self.client.get("/assets/videocall/..%2F..%2Fetc/casual.webp").status_code, 404)

    def test_ui_bundle_and_engines_include_videocall_features(self):
        with open(os.path.join(REPO_ROOT, "script.js"), "r", encoding="utf-8") as f:
            bundle = f.read()
        for symbol in ("VideoCallCompanionStage", "VIDEOCALL_OUTFITS", "detectCallReaction", "drawAnimeFaceOverlay", "Video Call Wardrobe", "Video Call Dress"):
            self.assertIn(symbol, bundle, f"{symbol} missing from compiled script.js")

        with open(os.path.join(REPO_ROOT, "script.jsx"), "r", encoding="utf-8") as f:
            script_src = f.read()
        self.assertIn("enabled={mascotEnabled && !callSession.activeCall}", script_src)

        with open(os.path.join(REPO_ROOT, "mascot_3d.js"), "r", encoding="utf-8") as f:
            m3d = f.read()
        for api_name in (
            "videoCallMode",
            "setCharacter",
            "setOutfit",
            "setLipSync",
            "setExpression",
            "setBlush",
            "setSpeaking",
            "CHARACTER_PRESETS",
            "createAnimeIrisTexture",
            "createAnimeHairTexture",
            "createTintedClothTexture",
            "FaceEyeline",
            "EyeExtra",
            "FaceBrow",
            "hingeY",
        ):
            self.assertIn(api_name, m3d, f"{api_name} missing from mascot_3d.js")

        # All 4 video call characters use live 3D mode with 6 outfits by default
        with open(os.path.join(REPO_ROOT, "ui", "videoCompanion.jsx"), "r", encoding="utf-8") as f:
            vc = f.read()
        for token in ("gazeRef", "setCharacter", "setBlush", "setSpeaking", "onError", "setWebglFailed", "docHidden"):
            self.assertIn(token, vc, f"{token} missing from ui/videoCompanion.jsx")

        # Regression: ensure manifest skinHex for Hanabi matches pale cheek instead of dark salmon
        with open(os.path.join(REPO_ROOT, "assets", "videocall", "manifest.json"), "r", encoding="utf-8") as f:
            manifest = json.load(f)
        h_hex = manifest["characters"]["hanabi"]["casual"]["landmarks"]["skinHex"].lstrip("#")
        h_r = int(h_hex[0:2], 16)
        self.assertGreaterEqual(h_r, 240, f"Hanabi skinHex too dark: #{h_hex}")

        with open(os.path.join(REPO_ROOT, "local_tts.js"), "r", encoding="utf-8") as f:
            tts = f.read()
        self.assertIn("__SofiaSpeechBus", tts)
        self.assertIn("synthesizeToWavWithEnvelope", tts)

        # Regression: brain_learner handles bare relative path safely
        import brain_learner as bl_mod
        with tempfile.TemporaryDirectory() as tmp:
            orig = os.getcwd()
            os.chdir(tmp)
            try:
                sc = bl_mod.SleepConsolidator(path="brain_state.json")
                sc.record_episode(
                    user_text="hello", ai_reply="hey!", intent="greeting",
                    valence=0.3, arousal=0.2, is_hinglish=False, mod="pyaari", gender="girlfriend",
                )
                sc.record_episode(
                    user_text="having chai", ai_reply="nice!", intent="default",
                    valence=0.4, arousal=0.2, is_hinglish=True, mod="pyaari", gender="girlfriend",
                )
                res = sc.consolidate()
                self.assertIn(res["status"], ("consolidated", "idle_noop"))
                self.assertTrue(os.path.exists(os.path.join(tmp, "structured_memories.json")))
            finally:
                os.chdir(orig)


if __name__ == "__main__":
    unittest.main()
