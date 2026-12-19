import json
import os
import tempfile
import unittest

from fastapi.testclient import TestClient

from memory.structured_memory import (
    StructuredMemory,
    LONG_TERM_CONFIDENCE_THRESHOLD,
    EPISODIC_IMPORTANCE_THRESHOLD,
)


class StructuredMemoryUnitTests(unittest.TestCase):
    """Unit tests for the three-layer structured memory store."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.path = os.path.join(self.tmp.name, "structured_memories.json")
        self.sm = StructuredMemory(path=self.path)

    def tearDown(self):
        self.tmp.cleanup()

    def test_default_layers_and_empty_state(self):
        summary = self.sm.layer_summary()
        self.assertEqual(summary["learning_enabled"], True)
        for layer in ("short_term", "long_term", "episodic"):
            self.assertEqual(summary[layer]["count"], 0)
        self.assertEqual(self.sm.count(), 0)

    def test_add_emotional_support_stays_out_of_long_term(self):
        # Emotional-support statements must NOT be auto-promoted to long_term
        mem_id = self.sm.add_memory(
            "Main akela reh gaya hoon",
            type="emotional_support",
            category="emotional_support",
            confidence=0.9,
            source="explicit_conversation",
            importance=0.9,
        )
        self.assertIsNotNone(mem_id)
        rec = self.sm.get_memory(mem_id)
        self.assertEqual(rec["layer"], "episodic")
        self.assertEqual(rec["type"], "emotional_support")

    def test_low_confidence_emotional_support_dropped(self):
        # Low importance + low confidence emotional support should be dropped entirely
        mem_id = self.sm.add_memory(
            "Main thoda udaas hoon",
            type="emotional_support",
            category="emotional_support",
            confidence=0.5,
            source="explicit_conversation",
            importance=0.3,
        )
        self.assertIsNone(mem_id)
        self.assertEqual(self.sm.count(), 0)

    def test_user_preference_promotes_to_long_term_with_high_confidence(self):
        mem_id = self.sm.add_memory(
            "User prefers chai over coffee",
            type="user_preference",
            category="food",
            confidence=0.9,
            source="explicit_conversation",
            importance=0.8,
        )
        rec = self.sm.get_memory(mem_id)
        self.assertEqual(rec["layer"], "long_term")
        self.assertEqual(rec["type"], "user_preference")

    def test_user_preference_low_confidence_stays_short_term(self):
        mem_id = self.sm.add_memory(
            "User might like music",
            type="user_preference",
            category="entertainment",
            confidence=0.4,
            source="observed_behavior",
            importance=0.4,
        )
        rec = self.sm.get_memory(mem_id)
        self.assertEqual(rec["layer"], "short_term")

    def test_shared_event_goes_to_episodic(self):
        mem_id = self.sm.add_memory(
            "First date at the park",
            type="shared_event",
            category="relationship",
            confidence=0.8,
            source="explicit_conversation",
            importance=0.8,
        )
        rec = self.sm.get_memory(mem_id)
        self.assertEqual(rec["layer"], "episodic")

    def test_learning_disabled_blocks_all_writes(self):
        self.sm.set_learning_enabled(False)
        self.assertFalse(self.sm.is_learning_enabled())
        mem_id = self.sm.add_memory(
            "Some fact",
            type="user_preference",
            category="food",
            confidence=0.9,
            source="explicit_conversation",
            importance=0.8,
        )
        self.assertIsNone(mem_id)
        self.assertEqual(self.sm.count(), 0)

    def test_learning_reenabled_allows_writes(self):
        self.sm.set_learning_enabled(False)
        self.sm.set_learning_enabled(True)
        self.assertTrue(self.sm.is_learning_enabled())
        mem_id = self.sm.add_memory(
            "Some fact",
            type="user_preference",
            category="food",
            confidence=0.9,
            source="explicit_conversation",
            importance=0.8,
        )
        self.assertIsNotNone(mem_id)
        self.assertEqual(self.sm.count(), 1)

    def test_get_and_update_memory(self):
        mem_id = self.sm.add_memory(
            "User likes momos",
            type="user_preference",
            category="food",
            confidence=0.8,
            source="explicit_conversation",
            importance=0.7,
        )
        rec = self.sm.get_memory(mem_id)
        self.assertEqual(rec["fact"], "User likes momos")
        self.assertEqual(rec["access_count"], 1)

        ok = self.sm.update_memory(mem_id, fact="User loves momos", confidence=0.95)
        self.assertTrue(ok)
        updated = self.sm.get_memory(mem_id)
        self.assertEqual(updated["fact"], "User loves momos")
        self.assertEqual(updated["confidence"], 0.95)
        self.assertNotEqual(updated["updated_at"], rec["updated_at"])

    def test_delete_and_forget_memory(self):
        mem_id = self.sm.add_memory(
            "Temporary fact",
            type="conversation_fact",
            category="other",
            confidence=0.9,
            source="observed_behavior",
            importance=0.8,
        )
        self.assertIsNotNone(self.sm.get_memory(mem_id))
        self.assertTrue(self.sm.delete_memory(mem_id))
        self.assertIsNone(self.sm.get_memory(mem_id))

        # Forget is semantically same as delete
        mem_id2 = self.sm.add_memory(
            "Another fact",
            type="conversation_fact",
            category="other",
            confidence=0.9,
            source="observed_behavior",
            importance=0.8,
        )
        self.assertTrue(self.sm.forget_memory(mem_id2))
        self.assertIsNone(self.sm.get_memory(mem_id2))

    def test_move_memory_between_layers(self):
        mem_id = self.sm.add_memory(
            "Moving test",
            type="user_preference",
            category="food",
            confidence=0.9,
            source="explicit_conversation",
            importance=0.8,
        )
        # Currently long_term; move to episodic
        self.assertTrue(self.sm.move_memory(mem_id, "episodic"))
        rec = self.sm.get_memory(mem_id)
        self.assertEqual(rec["layer"], "episodic")

    def test_layer_summary_and_clear(self):
        self.sm.add_memory(
            "Pref A",
            type="user_preference",
            category="food",
            confidence=0.9,
            source="explicit_conversation",
            importance=0.8,
        )
        self.sm.add_memory(
            "Sad event",
            type="emotional_support",
            category="emotional_support",
            confidence=0.9,
            source="explicit_conversation",
            importance=0.8,
        )
        summary = self.sm.layer_summary()
        self.assertEqual(summary["long_term"]["count"], 1)
        self.assertEqual(summary["episodic"]["count"], 1)
        self.assertEqual(summary["short_term"]["count"], 0)

        removed = self.sm.clear_layer("long_term")
        self.assertEqual(removed, 1)
        self.assertEqual(self.sm.layer_summary()["long_term"]["count"], 0)
        self.assertEqual(self.sm.layer_summary()["episodic"]["count"], 1)

    def test_clear_all_removes_everything(self):
        self.sm.add_memory("A", type="user_preference", category="food", confidence=0.9, source="explicit_conversation", importance=0.8)
        self.sm.add_memory("B", type="emotional_support", category="emotional_support", confidence=0.9, source="explicit_conversation", importance=0.8)
        removed = self.sm.clear_all()
        self.assertEqual(removed, 2)
        self.assertEqual(self.sm.count(), 0)

    def test_confidence_and_importance_clamped(self):
        mem_id = self.sm.add_memory(
            "Clamp test",
            type="user_preference",
            category="food",
            confidence=1.5,  # > 1.0
            source="explicit_conversation",
            importance=-0.5,  # < 0.0
        )
        rec = self.sm.get_memory(mem_id)
        self.assertEqual(rec["confidence"], 1.0)
        self.assertEqual(rec["importance"], 0.0)


class MemoryAPITests(unittest.TestCase):
    """FastAPI endpoint tests for structured memory controls."""

    @classmethod
    def setUpClass(cls):
        cls._orig_cwd = os.getcwd()
        cls._tmpdir = tempfile.TemporaryDirectory()
        os.environ["DATA_DIR"] = cls._tmpdir.name
        os.environ["DOTENV_PATH"] = os.path.join(cls._tmpdir.name, ".env")
        os.environ.pop("APP_AUTH_TOKEN", None)
        os.environ.pop("ALLOW_UNAUTH_LAN", None)
        os.chdir(cls._tmpdir.name)

        import app as app_mod
        cls.app_mod = app_mod
        cls.client = TestClient(app_mod.app)

    @classmethod
    def tearDownClass(cls):
        os.chdir(cls._orig_cwd)
        cls._tmpdir.cleanup()

    def setUp(self):
        self.client.post("/reset")
        # Fresh structured memory per test
        sm = self.app_mod.get_structured_memory()
        sm.clear_all()
        sm.set_learning_enabled(True)

    def _auth_headers(self):
        return {"Authorization": "Bearer secret-token"}

    def test_memory_endpoints_require_auth(self):
        # LAN client without APP_AUTH_TOKEN gets 403 on protected memory routes
        lan_client = TestClient(self.app_mod.app, client=("192.168.1.44", 12345))
        for path, method in (("/memory", "get"), ("/memory/layers", "get"), ("/memory/learning/status", "get")):
            fn = getattr(lan_client, method)
            res = fn(path)
            self.assertEqual(res.status_code, 403, path)

    def test_add_get_update_delete_memory_api(self):
        os.environ["APP_AUTH_TOKEN"] = "secret-token"
        try:
            # Add
            res = self.client.post(
                "/memory",
                json={
                    "fact": "User loves chai",
                    "type": "user_preference",
                    "category": "food",
                    "confidence": 0.9,
                    "source": "explicit_conversation",
                    "layer": "long_term",
                    "importance": 0.8,
                },
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200, res.text)
            mem_id = res.json()["id"]

            # Get
            res = self.client.get(f"/memory/{mem_id}", headers=self._auth_headers())
            self.assertEqual(res.status_code, 200)
            self.assertEqual(res.json()["fact"], "User loves chai")

            # Update
            res = self.client.put(
                f"/memory/{mem_id}",
                json={"fact": "User adores chai", "confidence": 0.95},
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200)
            self.assertEqual(res.json()["id"], mem_id)

            # List
            res = self.client.get("/memory", headers=self._auth_headers())
            self.assertEqual(res.status_code, 200)
            self.assertEqual(res.json()["count"], 1)

            # Delete
            res = self.client.delete(f"/memory/{mem_id}", headers=self._auth_headers())
            self.assertEqual(res.status_code, 200)
            res = self.client.get(f"/memory/{mem_id}", headers=self._auth_headers())
            self.assertEqual(res.status_code, 404)
        finally:
            os.environ.pop("APP_AUTH_TOKEN", None)

    def test_memory_layers_endpoint(self):
        os.environ["APP_AUTH_TOKEN"] = "secret-token"
        try:
            res = self.client.get("/memory/layers", headers=self._auth_headers())
            self.assertEqual(res.status_code, 200)
            data = res.json()
            self.assertIn("short_term", data)
            self.assertIn("long_term", data)
            self.assertIn("episodic", data)
            self.assertIn("learning_enabled", data)
        finally:
            os.environ.pop("APP_AUTH_TOKEN", None)

    def test_learning_toggle_api(self):
        os.environ["APP_AUTH_TOKEN"] = "secret-token"
        try:
            # Disable
            res = self.client.post("/memory/learning/disable", headers=self._auth_headers())
            self.assertEqual(res.status_code, 200)
            self.assertFalse(res.json()["learning_enabled"])

            res = self.client.get("/memory/learning/status", headers=self._auth_headers())
            self.assertFalse(res.json()["learning_enabled"])

            # Enable
            res = self.client.post("/memory/learning/enable", headers=self._auth_headers())
            self.assertEqual(res.status_code, 200)
            self.assertTrue(res.json()["learning_enabled"])
        finally:
            os.environ.pop("APP_AUTH_TOKEN", None)

    def test_clear_memory_api(self):
        os.environ["APP_AUTH_TOKEN"] = "secret-token"
        try:
            self.client.post(
                "/memory",
                json={
                    "fact": "To be cleared",
                    "type": "user_preference",
                    "category": "food",
                    "confidence": 0.9,
                    "source": "explicit_conversation",
                    "layer": "long_term",
                    "importance": 0.8,
                },
                headers=self._auth_headers(),
            )
            res = self.client.post("/memory/clear", headers=self._auth_headers())
            self.assertEqual(res.status_code, 200)
            self.assertEqual(res.json()["removed"], 1)
        finally:
            os.environ.pop("APP_AUTH_TOKEN", None)

    def test_memory_query_endpoint(self):
        """Test semantic search over structured memories via /memory/query."""
        os.environ["APP_AUTH_TOKEN"] = "secret-token"
        try:
            # Add some memories
            facts = [
                ("User loves momos and chai", "food", "user_preference"),
                ("User works at a tech startup in Bangalore", "work", "conversation_fact"),
                ("User hates traffic on the metro", "travel", "user_preference"),
                ("User's birthday is March 15th", "personal_detail", "personal_detail"),
            ]
            for fact, cat, typ in facts:
                self.client.post(
                    "/memory",
                    json={
                        "fact": fact,
                        "type": typ,
                        "category": cat,
                        "confidence": 0.9,
                        "source": "explicit_conversation",
                        "layer": "long_term",
                        "importance": 0.8,
                    },
                    headers=self._auth_headers(),
                )
            
            # Query by keyword - should find momos
            res = self.client.post(
                "/memory/query",
                json={"query": "What food does the user like?", "limit": 5},
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200)
            data = res.json()
            self.assertEqual(data["query"], "What food does the user like?")
            self.assertGreaterEqual(data["count"], 1)
            found_momos = any("momos" in m["fact"].lower() for m in data["memories"])
            self.assertTrue(found_momos, "Should find momos memory")
            
            # Query by work keyword
            res = self.client.post(
                "/memory/query",
                json={"query": "Where does the user work?", "limit": 5},
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200)
            data = res.json()
            self.assertGreaterEqual(data["count"], 1)
            found_work = any("work" in m["fact"].lower() or "bangalore" in m["fact"].lower() for m in data["memories"])
            self.assertTrue(found_work, "Should find work memory")
            
            # Query with type filter
            res = self.client.post(
                "/memory/query",
                json={"query": "user preferences", "type": "user_preference", "limit": 5},
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200)
            data = res.json()
            for m in data["memories"]:
                self.assertEqual(m["type"], "user_preference")
            
            # Query with category filter
            res = self.client.post(
                "/memory/query",
                json={"query": "food preferences", "category": "food", "limit": 5},
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200)
            data = res.json()
            for m in data["memories"]:
                self.assertEqual(m["category"], "food")
            
            # Query with min_score filter
            res = self.client.post(
                "/memory/query",
                json={"query": "completely unrelated query xyz", "min_score": 0.5, "limit": 5},
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200)
            data = res.json()
            # High min_score should filter out low-relevance results
            self.assertEqual(data["count"], 0)
        finally:
            os.environ.pop("APP_AUTH_TOKEN", None)

    def test_memory_query_synthesis(self):
        """Test RAG synthesis returns answer with citations."""
        os.environ["APP_AUTH_TOKEN"] = "secret-token"
        try:
            # Add memories
            self.client.post(
                "/memory",
                json={
                    "fact": "User's favorite color is blue",
                    "type": "user_preference",
                    "category": "personal_detail",
                    "confidence": 0.95,
                    "source": "explicit_conversation",
                    "layer": "long_term",
                    "importance": 0.9,
                },
                headers=self._auth_headers(),
            )
            
            # Query with synthesis
            res = self.client.post(
                "/memory/query",
                json={"query": "What is the user's favorite color?", "synthesize": True, "limit": 3},
                headers=self._auth_headers(),
            )
            self.assertEqual(res.status_code, 200)
            data = res.json()
            self.assertIn("synthesized_answer", data)
            self.assertIn("answer", data["synthesized_answer"])
            self.assertIn("citations", data["synthesized_answer"])
            self.assertGreaterEqual(len(data["synthesized_answer"]["citations"]), 1)
            # Answer should mention blue
            self.assertIn("blue", data["synthesized_answer"]["answer"].lower())
        finally:
            os.environ.pop("APP_AUTH_TOKEN", None)


if __name__ == "__main__":
    unittest.main()
