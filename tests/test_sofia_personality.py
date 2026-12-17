import json
import os
import subprocess
import unittest

from brain import Brain, default_state
from conversation_intent import is_information_request
from harness.evaluator import (
    _SAD_USER_RE,
    _girlfriend_fallback_for,
    enforce_girlfriend_reply,
    evaluate_reply,
)
from harness.prompts import (
    SOFIA_CONVERSATION_PROFILE,
    build_girlfriend_few_shot,
    build_girlfriend_system_prompt,
)


class SofiaPersonalityTests(unittest.TestCase):

    def test_selected_personality_profile(self):
        self.assertEqual(
            SOFIA_CONVERSATION_PROFILE,
            {
                "style": "bold",
                "language": "adaptive",
                "romance": "subtle",
                "intelligence": "balanced",
            },
        )

    def test_information_request_detection(self):
        self.assertTrue(is_information_request("Tell me about Napoleon"))
        self.assertTrue(is_information_request("Explain Python programming"))
        self.assertTrue(is_information_request("How do Android APIs work?"))
        self.assertTrue(is_information_request("Write code to sort a list"))
        self.assertTrue(is_information_request("Python kya hai aur kaise kaam karta hai?"))
        self.assertTrue(is_information_request("मुझे बताओ API क्या होती है।"))

    def test_personal_introduction_is_not_factual_lookup(self):
        self.assertFalse(is_information_request("Tell me about yourself"))
        self.assertFalse(is_information_request("Apne baare me batao"))
        self.assertFalse(is_information_request("अपने बारे में बताओ"))
        self.assertFalse(is_information_request("तुम कौन हो"))
        self.assertFalse(is_information_request("Hey, how are you?"))

    def test_system_prompt_contains_personality_override(self):
        prompt = build_girlfriend_system_prompt(
            {
                "mod": "pyaari",
                "gender_mode": "girlfriend",
                "user_name": "",
                "affection": 0,
            }
        )

        self.assertIn("BOLD", prompt)
        self.assertIn("ADAPTIVE", prompt)
        self.assertIn("SUBTLE", prompt)
        self.assertIn("BALANCED", prompt)
        self.assertIn("Do not automatically use babe", prompt)
        self.assertIn("CORE CONVERSATION INTELLIGENCE", prompt)
        self.assertIn("Answer factual and technical questions accurately", prompt)

    def test_hinglish_emotional_messages_are_detected_and_get_supportive_fallback(self):
        for message in (
            "Main akela reh gaya hoon.",
            "Mujhe kuch achha nahi lag raha.",
            "Mujhe kisi se baat karni hai.",
        ):
            with self.subTest(message=message):
                self.assertRegex(message, _SAD_USER_RE)
                fallback = _girlfriend_fallback_for(
                    message,
                    {"gender_mode": "girlfriend", "mod": "pyaari"},
                )
                self.assertIn("sun rahi hoon", fallback)
                self.assertNotIn("shant ho jao", fallback.lower())

    def test_factual_few_shot_does_not_dodge_question(self):
        examples = build_girlfriend_few_shot(
            gender="girlfriend",
            mod="pyaari",
        )

        napoleon_answers = [
            item["content"]
            for item in examples
            if item["role"] == "assistant"
            and "Napoleon" in item["content"]
        ]

        self.assertTrue(napoleon_answers)
        self.assertTrue(
            any("French military leader" in answer for answer in napoleon_answers)
        )
        self.assertFalse(
            any("Reels dekh rahe ho" in answer for answer in napoleon_answers)
        )

    def test_factual_answer_is_not_rejected_for_lacking_romance(self):
        message = "Tell me about Napoleon"

        answer = (
            "Napoleon Bonaparte was a French military leader who became "
            "emperor in 1804. He reshaped Europe through wars and reforms, "
            "including the Napoleonic Code, and was defeated at Waterloo in 1815."
        )

        report = evaluate_reply(
            answer,
            user_msg=message,
            mod="pyaari",
            gender_mode="girlfriend",
        )

        self.assertTrue(report["information_request"])
        self.assertFalse(report["dry_encyclopedia"])
        self.assertTrue(report["passed"], report["reason"])

    def test_markdown_technical_answer_is_allowed(self):
        message = "Explain what an Android API is"

        answer = (
            "An Android API is an interface that lets an app use platform features.\n\n"
            "Main parts:\n"
            "- Framework APIs provide system services.\n"
            "- Libraries provide reusable functionality.\n"
            "- Permissions control access to protected features."
        )

        report = evaluate_reply(
            answer,
            user_msg=message,
            mod="pyaari",
            gender_mode="girlfriend",
        )

        self.assertEqual(report["lecture_flags"], [])
        self.assertTrue(report["passed"], report["reason"])

        enforced, enforced_report, needs_rewrite = enforce_girlfriend_reply(
            answer,
            message,
            {"mod": "pyaari", "gender_mode": "girlfriend"},
        )
        self.assertFalse(needs_rewrite)
        self.assertTrue(enforced_report["passed"], enforced_report["reason"])
        self.assertIn("- Framework APIs provide system services.", enforced)

    def test_factual_answer_is_not_replaced_by_fallback(self):
        message = "Tell me about Napoleon"

        answer = (
            "Napoleon Bonaparte was a French military leader who became "
            "emperor in 1804. His campaigns changed European politics."
        )

        enforced, report, needs_rewrite = enforce_girlfriend_reply(
            answer,
            message,
            {"mod": "pyaari", "gender_mode": "girlfriend"},
        )

        self.assertFalse(needs_rewrite)
        self.assertTrue(report["passed"], report["reason"])
        self.assertIn("French military leader", enforced)
        self.assertNotIn("Reels dekh rahe ho", enforced)

    def test_offline_fallback_is_honest_for_information_requests(self):
        st = default_state()
        st["mod"] = "pyaari"
        st["gender_mode"] = "girlfriend"

        en_reply = Brain.build_contextual_response(
            "Explain Android WebView",
            Brain.analyze("Explain Android WebView", "default"),
            "default",
            st,
            [],
        )
        self.assertIn("won't guess", en_reply)

        hi_reply = Brain.build_contextual_response(
            "Python kya hai?",
            Brain.analyze("Python kya hai?", "default"),
            "default",
            st,
            [],
        )
        self.assertIn("connected AI provider", hi_reply)

    def test_direct_client_personality_and_guard(self):
        root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        with open(os.path.join(root_dir, "ui", "constants.jsx"), "r", encoding="utf-8") as f:
            consts_src = f.read()
        with open(os.path.join(root_dir, "ui", "girlfriendClient.jsx"), "r", encoding="utf-8") as f:
            client_src = f.read()

        node_code = (
            "const window = {};\n"
            + consts_src.replace("const ", "var ")
            + "\n"
            + client_src
            + "\n"
            "const prompt = buildDirectSystemPrompt({ currentMod: 'pyaari', currentGenderMode: 'girlfriend', userName: '' });\n"
            "const mdReply = 'An Android API lets apps use platform features:\\n- Framework APIs\\n- Permissions';\n"
            "const guard = enforceGirlfriendReplyClient(mdReply, 'Explain what an Android API is', 'girlfriend');\n"
            "console.log(JSON.stringify({\n"
            "  infoEn: isInformationRequestClient('Tell me about Napoleon'),\n"
            "  infoHi: isInformationRequestClient('Python kya hai?'),\n"
            "  infoDev: isInformationRequestClient('मुझे बताओ API क्या होती है।'),\n"
            "  selfDev: isInformationRequestClient('अपने बारे में बताओ'),\n"
            "  casualHowAreYou: isInformationRequestClient('Hey, how are you?'),\n"
            "  hasProfile: prompt.includes('PERSONALITY PRIORITY:') && prompt.includes('\"romance\":\"subtle\"'),\n"
            "  guardNeedsRewrite: guard.needsRewrite,\n"
            "  guardKeepsBullets: guard.clean.includes('- Framework APIs')\n"
            "}));"
        )
        out = subprocess.check_output(["node", "-e", node_code], text=True)
        res = json.loads(out)
        self.assertTrue(res["infoEn"])
        self.assertTrue(res["infoHi"])
        self.assertTrue(res["infoDev"])
        self.assertFalse(res["selfDev"])
        self.assertFalse(res["casualHowAreYou"])
        self.assertTrue(res["hasProfile"])
        self.assertFalse(res["guardNeedsRewrite"])
        self.assertTrue(res["guardKeepsBullets"])


if __name__ == "__main__":
    unittest.main()
