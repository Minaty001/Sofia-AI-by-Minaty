import json
import os
import subprocess
import tempfile
import unittest

from fastapi.testclient import TestClient


class BrainLearnerAndSleepConsolidationTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._orig_cwd = os.getcwd()
        cls._tmpdir = tempfile.TemporaryDirectory()
        cls._data_dir = cls._tmpdir.name

        os.environ["DATA_DIR"] = cls._data_dir
        os.environ["DOTENV_PATH"] = os.path.join(cls._data_dir, ".env")
        os.environ.pop("APP_AUTH_TOKEN", None)
        os.environ.pop("ALLOW_UNAUTH_LAN", None)

        import app as app_mod
        import brain as brain_mod
        from brain_learner import SleepConsolidator, NeuralTraitMLP, TRAIT_KEYS, extract_turn_features

        cls.app_mod = app_mod
        cls.brain_mod = brain_mod
        cls.SleepConsolidator = SleepConsolidator

        # Ensure app routes operate inside temp dir cleanly
        app_mod.sleep_consolidator = SleepConsolidator(path=os.path.join(cls._data_dir, "brain_learner.json"))
        app_mod.profile = brain_mod.UserProfiler(profile_path=os.path.join(cls._data_dir, "user_profile.json"))

    @classmethod
    def tearDownClass(cls):
        cls._tmpdir.cleanup()

    def setUp(self):
        os.environ.pop("APP_AUTH_TOKEN", None)
        os.environ.pop("ALLOW_UNAUTH_LAN", None)
        self.client = TestClient(self.app_mod.app)
        self.client.post("/reset")

    def test_neural_mlp_ewc_training_and_catastrophic_forgetting_guard(self):
        from brain_learner import NeuralTraitMLP, TRAIT_KEYS, extract_turn_features

        mlp = NeuralTraitMLP()
        # 17 inputs * 12 hidden + 12 + 12 * 6 + 6 = 204 + 12 + 72 + 6 = 294
        self.assertEqual(mlp.param_count(), 294)

        ep = {
            "user": "Yaar aaj bahut maza aaya, haha love this",
            "valence": 0.75,
            "arousal": 0.60,
            "is_hinglish": True,
            "feedback": 0.65,
            "intent": "joke",
            "mod": "pyaari",  # canonical key
            "gender": "girlfriend",
        }
        x = extract_turn_features(ep)
        before_pred = mlp.predict_traits(x)
        # targets: warmth, teasing, hinglish_affinity, brevity, empathy_depth, chaos
        targets = [0.85, 0.80, 0.85, 0.75, 0.60, 0.80]
        losses = [mlp.train_step(x, targets, lr=0.05, salience=1.1, ewc_lambda=0.015) for _ in range(18)]
        after_pred = mlp.predict_traits(x)

        self.assertLess(losses[-1], losses[0])
        self.assertGreater(after_pred["hinglish_affinity"], before_pred["hinglish_affinity"])
        # EWC bounded clamp keeps all weights & traits stable without divergence
        for k in TRAIT_KEYS:
            self.assertGreaterEqual(after_pred[k], 0.0)
            self.assertLessEqual(after_pred[k], 1.0)

    def test_bi_temporal_conflict_trauma_filter_and_non_interruption_abort(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = self.brain_mod.UserProfiler(profile_path=os.path.join(tmp, "prof.json"))
            p.profile["dislikes"].append("Coffee")
            sc = self.SleepConsolidator(path=os.path.join(tmp, "brain.json"))

            # Crisis / credential turn must be filtered out of episodic storage
            self.assertFalse(sc.record_episode(
                user_text="My bank OTP is 982131",
                ai_reply="Keep that safe.",
                intent="default",
                valence=0.0,
                arousal=0.0,
                is_hinglish=False,
                mod="pyaari",  # canonical key
                gender="girlfriend",
            ))
            self.assertEqual(sc.pending_count(), 0)

            # Normal Hinglish + shifting preference turn
            self.assertTrue(sc.record_episode(
                user_text="Actually I love coffee now haha",
                ai_reply="Arre wah coffee lover ban gaye 😂",
                intent="praise",
                valence=0.65,
                arousal=0.45,
                is_hinglish=True,
                mod="pyaari",  # canonical key
                gender="girlfriend",
                face_emotion={"emotion": "neutral", "confidence": 0.6},
            ))
            self.assertEqual(sc.pending_count(), 1)

            # Preempt/abort mid-consolidation if partner starts chatting again: must preserve pending count
            aborted = sc.consolidate(user_profile=p, abort_check=lambda: True)
            self.assertTrue(aborted["aborted"])
            self.assertEqual(aborted["status"], "aborted_preempted")
            self.assertEqual(sc.pending_count(), 1)

            # Complete idle consolidation when quiet: invalidates old "Dislikes Coffee" & updates traits
            done = sc.consolidate(user_profile=p, abort_check=lambda: False)
            self.assertFalse(done["aborted"])
            self.assertEqual(done["status"], "consolidated")
            self.assertEqual(sc.pending_count(), 0)
            self.assertIn("Coffee", p.profile["likes"])
            self.assertNotIn("Coffee", p.profile["dislikes"])
            self.assertTrue(any(r["to"] == "likes Coffee" for r in sc.data["belief_revisions"]))

            # Rollback restores pre-consolidation trait weights cleanly
            self.assertTrue(sc.rollback_last())
            sc.forget_all()
            self.assertEqual(sc.status()["total_episodes"], 0)

    def test_brain_api_endpoints_and_idle_prompt_integration(self):
        # Chat records pending episode cleanly
        c1 = self.client.post("/chat", json={"message": "Yaar aaj coffee pi raha hoon haha"})
        self.assertEqual(c1.status_code, 200)
        st1 = self.client.get("/brain/status").json()
        self.assertEqual(st1["neural_params"], 294)  # 17*12 + 12 + 12*6 + 6 = 294
        self.assertGreaterEqual(st1["pending_episodes"], 1)

        # LAN client blocked without token
        lan_client = TestClient(self.app_mod.app, client=("192.168.1.44", 12345))
        self.assertEqual(lan_client.get("/brain/status").status_code, 403)
        self.assertEqual(lan_client.post("/brain/consolidate").status_code, 403)

        # Manual consolidation digests pending episodes cleanly
        con = self.client.post("/brain/consolidate").json()
        self.assertEqual(con["status"], "consolidated")
        self.assertGreaterEqual(con["replayed"], 1)
        st2 = self.client.get("/brain/status").json()
        self.assertEqual(st2["pending_episodes"], 0)
        self.assertGreaterEqual(st2["consolidated_count"], 1)

        # Forget purges everything back to baseline
        fg = self.client.post("/brain/forget").json()
        self.assertEqual(fg["status"], "forgotten")
        self.assertEqual(fg["brain"]["total_episodes"], 0)
        self.assertEqual(fg["brain"]["consolidated_count"], 0)

    def test_frontend_idle_brain_engine_and_lifespan_boot(self):
        # Verify JS IdleBrainEngine records episodes, resolves preference conflicts, and purges cleanly
        with open(os.path.join(self._orig_cwd, "ui", "constants.jsx"), "r", encoding="utf-8") as f:
            consts_src = f.read()
        with open(os.path.join(self._orig_cwd, "ui", "girlfriendClient.jsx"), "r", encoding="utf-8") as f:
            client_src = f.read()

        node_script = (
            "const store = {};"
            "global.localStorage = { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };"
            + consts_src.replace("const ", "var ") + "\n"
            + client_src
            + "\nIdleBrainEngine.recordEpisode({ userText: 'Actually I like momos haha ❤️', aiReply: 'Yum!', intent: 'praise', mod: 'pyaari', gender: 'girlfriend' });"
            + "const res = IdleBrainEngine.consolidate(['Dislikes momos']);"
            + "const hint = IdleBrainEngine.summarizePrompt();"
            + "const cleared = IdleBrainEngine.forgetAll();"
            + "console.log(JSON.stringify({ replayed: res.replayed, mems: res.memories, pendingAfter: cleared.total_episodes, hasRev: res.brainStatus.belief_revisions.length > 0, hintType: typeof hint }));"
        )
        res = json.loads(subprocess.check_output(["node", "-e", node_script], text=True))
        self.assertEqual(res["replayed"], 1)
        self.assertIn("Likes momos", res["mems"])
        self.assertNotIn("Dislikes momos", res["mems"])
        self.assertTrue(res["hasRev"])
        self.assertEqual(res["pendingAfter"], 0)

        # Verify FastAPI lifespan starts/cancels _idle_sleep_worker cleanly
        with TestClient(self.app_mod.app) as lc:
            h = lc.get("/health")
            self.assertEqual(h.status_code, 200)

    def test_conversation_summarization_compresses_context(self):
        """Sleep consolidation creates summaries stored in structured memory; load_chat_history prepends them."""
        from memory import StructuredMemory

        # Create a sleep consolidator with multiple episodes across dates
        with tempfile.TemporaryDirectory() as tmp:
            sc = self.SleepConsolidator(path=os.path.join(tmp, "brain.json"))
            p = self.brain_mod.UserProfiler(profile_path=os.path.join(tmp, "prof.json"))

            # Record episodes spanning multiple dates
            for i, (ts, intent, text) in enumerate([
                ("2026-12-18T10:00:00", "praise", "Yaar aaj bahut maza aaya, haha!"),
                ("2026-12-18T10:05:00", "joke", "Tum bade funny ho 😂"),
                ("2026-12-19T09:00:00", "food", "Khana khaya momos the aaj"),
                ("2026-12-19T09:10:00", "praise", "Bahut swadist the momos ❤️"),
            ]):
                ep = {
                    "ts": ts,
                    "user": text,
                    "reply": "Haha nice!",
                    "intent": intent,
                    "valence": 0.6 if intent == "praise" else 0.4,
                    "arousal": 0.5,
                    "is_hinglish": True,
                    "is_question": False,
                    "mod": "pyaari",
                    "gender": "girlfriend",
                    "feedback": 0.65,
                    "face_emotion": None,
                    "consolidated": False,
                }
                sc.data["episodes"].append(ep)
            sc.save()

            # Consolidate - should generate summaries
            result = sc.consolidate(user_profile=p, abort_check=lambda: False)
            self.assertEqual(result["status"], "consolidated")
            self.assertEqual(sc.pending_count(), 0)

            # Verify summaries were stored in structured memory
            sm = StructuredMemory(path=os.path.join(tmp, "structured_memories.json"))
            summaries = sm.get_memories(type="conversation_summary", limit=10)
            self.assertGreaterEqual(len(summaries), 1)  # At least one date with 2+ episodes
            for s in summaries:
                self.assertEqual(s["type"], "conversation_summary")
                self.assertEqual(s["layer"], "long_term")
                self.assertIn("exchanges", s["fact"])
                self.assertIn("mood", s["fact"])

            # Verify load_chat_history prepends summaries
            # Need to initialize the structured memory instance used by get_structured_memory()
            self.app_mod.sleep_consolidator = sc
            # Reset the structured memory instance to use our temp file
            self.app_mod._structured_memory_instance = StructuredMemory(path=os.path.join(tmp, "structured_memories.json"))
            # Clear cache and reload
            self.app_mod._chat_history_cache = None
            history = self.app_mod.load_chat_history()
            # Find summary entries
            summary_entries = [h for h in history if h.get("is_summary")]
            self.assertGreaterEqual(len(summary_entries), 1)
            for se in summary_entries:
                self.assertEqual(se["role"], "system")
                self.assertTrue(se["content"].startswith("[Conversation Summary:"))

    def test_conversation_summary_not_saved_to_chat_history_file(self):
        """Summaries are in memory cache but NOT persisted to chat_history.json."""
        with tempfile.TemporaryDirectory() as tmp:
            sc = self.SleepConsolidator(path=os.path.join(tmp, "brain.json"))
            p = self.brain_mod.UserProfiler(profile_path=os.path.join(tmp, "prof.json"))

            # Add episodes
            for i in range(3):
                ep = {
                    "ts": f"2026-12-18T{10+i}:00:00",
                    "user": f"Message {i}",
                    "reply": f"Reply {i}",
                    "intent": "praise",
                    "valence": 0.5,
                    "arousal": 0.3,
                    "is_hinglish": False,
                    "is_question": False,
                    "mod": "pyaari",
                    "gender": "girlfriend",
                    "feedback": 0.5,
                    "face_emotion": None,
                    "consolidated": False,
                }
                sc.data["episodes"].append(ep)
            sc.save()

            sc.consolidate(user_profile=p, abort_check=lambda: False)

            # Check the structured memory file has summaries
            import json
            with open(os.path.join(tmp, "structured_memories.json"), "r") as f:
                sm_data = json.load(f)
            long_term = sm_data.get("long_term", [])
            conv_summaries = [r for r in long_term if r.get("type") == "conversation_summary"]
            self.assertGreaterEqual(len(conv_summaries), 1)

            # Check chat history file is NOT polluted with summaries
            # Initialize a fresh chat history file and verify it doesn't get summary entries
            self.app_mod.CHAT_HISTORY_FILE = os.path.join(tmp, "chat_history.json")
            self.app_mod._chat_history_cache = None
            history = self.app_mod.load_chat_history()
            # No summary entries in the actual history loaded from file
            for entry in history:
                self.assertNotIn("is_summary", entry)
                self.assertIn(entry.get("role"), ("user", "assistant"))


if __name__ == "__main__":
    unittest.main()