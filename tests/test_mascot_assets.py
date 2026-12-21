import json
import os
import tempfile
import unittest

from fastapi.testclient import TestClient
from PIL import Image, ImageDraw

from scripts.process_chibi_sprites import process_character


REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class MascotAssetsAndEndpointsTestCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._orig_cwd = os.getcwd()
        cls._tmpdir = tempfile.TemporaryDirectory()
        os.environ["DATA_DIR"] = cls._tmpdir.name
        os.environ["DOTENV_PATH"] = os.path.join(cls._tmpdir.name, ".env")
        os.chdir(cls._tmpdir.name)

        import app as app_mod
        cls.app_mod = app_mod
        cls.client = TestClient(app_mod.app)

    @classmethod
    def tearDownClass(cls):
        os.chdir(cls._orig_cwd)
        cls._tmpdir.cleanup()

    def test_sofia_avatar_and_mascot_asset_routes(self):
        avatar_res = self.client.get("/sofia_avatar.jpg")
        self.assertEqual(avatar_res.status_code, 200)
        self.assertEqual(avatar_res.headers.get("content-type"), "image/jpeg")

        for cid in ("yumiella", "sofia", "hanabi"):
            sheet_res = self.client.get(f"/assets/mascots/{cid}/sheet.webp")
            self.assertEqual(sheet_res.status_code, 200, cid)
            self.assertEqual(sheet_res.headers.get("content-type"), "image/webp")

            thumb_res = self.client.get(f"/assets/mascots/{cid}/thumb.webp")
            self.assertEqual(thumb_res.status_code, 200, cid)
            self.assertEqual(thumb_res.headers.get("content-type"), "image/webp")

        # Verify Three.js vendor and Vivy 3D GLB model endpoints + traversal guards
        for vfile in ("three.min.js", "GLTFLoader.js"):
            vres = self.client.get(f"/vendor/three/{vfile}")
            self.assertEqual(vres.status_code, 200, vfile)
        for model_file in ("vivy.glb", "sofia.vrm", "yumiella.vrm", "hanabi.vrm"):
            glb_res = self.client.get(f"/assets/models/{model_file}")
            self.assertEqual(glb_res.status_code, 200, model_file)
            self.assertEqual(glb_res.headers.get("content-type"), "model/gltf-binary", model_file)
        m3d_res = self.client.get("/mascot_3d.js")
        self.assertEqual(m3d_res.status_code, 200)
        self.assertEqual(self.client.get("/assets/models/..%2Fapp.py").status_code, 404)
        self.assertEqual(self.client.get("/assets/models/evil.exe").status_code, 404)

        # Reject invalid filenames / traversal attempts
        bad_file = self.client.get("/assets/mascots/yumiella/secret.txt")
        self.assertEqual(bad_file.status_code, 404)
        bad_char = self.client.get("/assets/mascots/..%2F..%2Fetc/sheet.webp")
        self.assertEqual(bad_char.status_code, 404)

    def test_completed_nendoroid_spritesheets_dimensions_and_alpha(self):
        for cid in ("yumiella", "sofia", "hanabi"):
            sheet_path = os.path.join(REPO_ROOT, "assets", "mascots", cid, "sheet.webp")
            thumb_path = os.path.join(REPO_ROOT, "assets", "mascots", cid, "thumb.webp")
            self.assertTrue(os.path.exists(sheet_path), sheet_path)
            self.assertTrue(os.path.exists(thumb_path), thumb_path)

            with Image.open(sheet_path) as sheet:
                self.assertEqual(sheet.size, (768, 384))
                self.assertEqual(sheet.mode, "RGBA")
                self.assertEqual(sheet.getpixel((0, 0))[3], 0)
            with Image.open(thumb_path) as thumb:
                self.assertEqual(thumb.size, (128, 128))
                self.assertEqual(thumb.mode, "RGBA")

    def test_no_cartoon_svg_renderer_remains_in_ui(self):
        for rel in ("ui/components.jsx", "ui/modals.jsx"):
            with open(os.path.join(REPO_ROOT, rel), "r", encoding="utf-8") as f:
                src = f.read()
            self.assertNotIn("NendoroidChibiSVG", src, f"Cartoon SVG found in {rel}")
            self.assertNotIn("FloatingAnimeGirl", src, f"Old cartoon SVG found in {rel}")

    def test_sprite_processor_scale_lock_and_partial_sheet_support(self):
        with tempfile.TemporaryDirectory() as tmp:
            a_path = os.path.join(tmp, "a.png")
            img = Image.new("RGB", (256, 256), (0, 255, 0))
            draw = ImageDraw.Draw(img)
            # Top-left: tall standing smile pose (50x100)
            draw.rectangle((39, 14, 89, 114), fill=(120, 40, 200))
            # Top-right: walking pose
            draw.rectangle((167, 14, 217, 114), fill=(120, 40, 200))
            # Bottom-left: shorter seated sleeping pose (60x60)
            draw.rectangle((34, 162, 94, 222), fill=(120, 40, 200))
            # Bottom-right: flying kiss
            draw.rectangle((167, 142, 217, 242), fill=(120, 40, 200))
            img.save(a_path)

            out_dir = os.path.join(tmp, "out")
            res = process_character("demo_partial", a_path, None, out_dir, aspect="square")
            self.assertEqual(res["poses_ready"], 4)
            self.assertEqual(res["sheet_size"], (768, 384))
            self.assertEqual(res["thumb_size"], (128, 128))

            with Image.open(os.path.join(out_dir, "demo_partial", "sheet.webp")) as out_sheet:
                smile_box = out_sheet.crop((0, 0, 192, 192)).getbbox()
                sleep_box = out_sheet.crop((384, 0, 576, 192)).getbbox()
                smile_h = smile_box[3] - smile_box[1]
                sleep_h = sleep_box[3] - sleep_box[1]
                # Cross-pose scale lock keeps seated sleep pose shorter than standing smile pose
                self.assertLess(sleep_h, smile_h)

            # Verify realistic 2:3 preset remains functional
            b_path = os.path.join(tmp, "b.png")
            img.save(b_path)
            res_r = process_character("demo_realistic", a_path, b_path, out_dir, aspect="realistic")
            self.assertEqual(res_r["sheet_size"], (768, 576))
            self.assertEqual(res_r["thumb_size"], (160, 200))

    def test_roster_and_nendoroid_prompt_manifest_cover_all_characters(self):
        chars_path = os.path.join(REPO_ROOT, "chibi-mascot-widget", "characters.json")
        with open(chars_path, "r", encoding="utf-8") as f:
            roster = json.load(f)
        ids = {c["id"] for c in roster}

        kept_all = {"vivy", "yumiella", "hanabi", "sofia"}
        kept_sprites = {"yumiella", "hanabi", "sofia"}
        removed_ids = {
            "eleanora", "patrick", "ryu",
            "sara", "livia", "brenda", "noa",
            "hinata", "himawari", "sakura", "naruto",
            "elven_mage", "pink_esper", "nezuko", "miku", "rem", "megumin", "maomao",
        }
        self.assertEqual(ids, kept_all, f"Roster mismatch: {ids}")
        self.assertEqual(len(roster), 4)

        prompts_path = os.path.join(REPO_ROOT, "scripts", "nano_banana_nendoroid_prompts.json")
        with open(prompts_path, "r", encoding="utf-8") as f:
            manifest = json.load(f)
        prompt_ids = {c["id"] for c in manifest["characters"]}
        self.assertIn("Nendoroid", manifest["styleHeader"])
        self.assertEqual(prompt_ids, kept_sprites, f"Prompt manifest mismatch: {prompt_ids}")

        realistic_path = os.path.join(REPO_ROOT, "scripts", "nano_banana_realistic_prompts.json")
        with open(realistic_path, "r", encoding="utf-8") as f:
            rm = json.load(f)
        self.assertEqual({c["id"] for c in rm["characters"]}, kept_sprites)

        progress_path = os.path.join(REPO_ROOT, "assets", "mascots", "nano_banana_progress.json")
        with open(progress_path, "r", encoding="utf-8") as f:
            prog = json.load(f)
        for q in prog.get("nextQueue", []):
            for rid in removed_ids:
                self.assertNotIn(rid, q)

        with open(os.path.join(REPO_ROOT, "assets", "models", "vivy.glb"), "rb") as f:
            import struct
            magic, ver, length = struct.unpack("<III", f.read(12))
            self.assertEqual(magic, 0x46546C67)
            self.assertEqual(ver, 2)
            self.assertGreater(length, 100000)

        with open(os.path.join(REPO_ROOT, "ui", "constants.jsx"), "r", encoding="utf-8") as f:
            constants_src = f.read()
        for cid in kept_all:
            self.assertIn(f"id: '{cid}'", constants_src)
        for rid in removed_ids:
            self.assertNotIn(f"id: '{rid}'", constants_src)
        self.assertNotIn("A Salad Bowl of Eccentrics", constants_src)

    def test_character_autosave_helpers_and_wiring(self):
        with open(os.path.join(REPO_ROOT, "ui", "constants.jsx"), "r", encoding="utf-8") as f:
            constants_src = f.read()
        for token in ("MascotAutoSave", "sofia_mascot_db", "saveCustomModel", "loadCustomModel", "clearCustomModel", "mascotPrefs_v1"):
            self.assertIn(token, constants_src, f"Missing {token} in ui/constants.jsx")

        with open(os.path.join(REPO_ROOT, "script.jsx"), "r", encoding="utf-8") as f:
            app_src = f.read()
        for token in (
            "MascotAutoSave.loadState()",
            "MascotAutoSave.loadAllCustomModels",
            "MascotAutoSave.loadCustomModel()",
            "MascotAutoSave.saveCustomModel(file, slot)",
            "MascotAutoSave.clearCustomModel()",
            "MascotAutoSave.saveState(",
            "onAutoSavePos={handleAutoSaveMascotPos}",
            "onAutoSaveAction={handleAutoSaveMascotAction}",
            "ANIME_MASCOT_CHARACTERS.some((c) => c.id === saved)",
        ):
            self.assertIn(token, app_src, f"Missing {token} in script.jsx")

        with open(os.path.join(REPO_ROOT, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp_src = f.read()
        for token in ("onAutoSavePos", "onAutoSaveAction", "persistPos", "Auto-saved"):
            self.assertIn(token, comp_src, f"Missing {token} in ui/components.jsx")

    def test_skeletal_bone_solver_and_puppet_rig_present(self):
        with open(os.path.join(REPO_ROOT, "mascot_3d.js"), "r", encoding="utf-8") as f:
            m3d = f.read()
        for token in (
            "collectSkeletonRig",
            "SOLVE_ORDER",
            "attachPropToBone",
            "applyHairAndSkirtSway",
            "applyFingers",
            "getMuzzleNormalized",
            "mixamorigHips",
        ):
            self.assertIn(token, m3d, f"Missing {token} in mascot_3d.js")

        with open(os.path.join(REPO_ROOT, "ui", "components.jsx"), "r", encoding="utf-8") as f:
            comp = f.read()
        for token in ("puppet-head", "puppet-torso", "puppet-feet", "setGaze", "customModelUrl"):
            self.assertIn(token, comp, f"Missing {token} in ui/components.jsx")

        with open(os.path.join(REPO_ROOT, "ui", "modals.jsx"), "r", encoding="utf-8") as f:
            modals = f.read()
        self.assertIn("Import .glb", modals)

        # Verify Vivy GLB bone families match expected counts
        import struct
        with open(os.path.join(REPO_ROOT, "assets", "models", "vivy.glb"), "rb") as f:
            f.read(12)
            clen, _ = struct.unpack("<II", f.read(8))
            gltf = json.loads(f.read(clen).decode("utf-8"))
        nodes = gltf["nodes"]
        joints = [nodes[j].get("name", "") for j in gltf["skins"][0]["joints"]]
        self.assertEqual(sum(1 for n in joints if n.startswith("J_Bip_")), 64)
        self.assertEqual(sum(1 for n in joints if n.startswith("HairJoint")), 177)
        self.assertEqual(sum(1 for n in joints if n.startswith("J_Sec_")), 28)
        self.assertEqual(sum(1 for n in joints if n.startswith("J_Adj_")), 2)


if __name__ == "__main__":
    unittest.main()
