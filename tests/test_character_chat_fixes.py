from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class CharacterAndChatFixesTestCase(unittest.TestCase):
    def read(self, name):
        return (ROOT / name).read_text(encoding='utf-8')

    def test_video_call_has_speech_driven_talk_and_listen_actions(self):
        src = self.read('ui/videoCompanion.jsx')
        engine = self.read('mascot_3d.js')
        self.assertIn("? 'talk'", src)
        self.assertIn("gesture: 'listen'", src)
        self.assertIn("action === 'talk'", engine)
        self.assertIn("action === 'listen'", engine)
        self.assertIn('lastLipTickRef.current', src)
        self.assertIn('window.__SofiaSpeechBus', src)

    def test_lipsync_uses_audio_envelope_and_viseme_mapping(self):
        tts = self.read('local_tts.js')
        call = self.read('ui/callManager.jsx')
        self.assertIn("source: 'local_tts'", tts)
        self.assertIn('env[idx] || 0', tts)
        self.assertIn(r'/[mbp]/.test(ch)', tts)
        self.assertIn(r'/[mbp]/.test(ch)', call)
        self.assertIn('activeWordIdx', call)

    def test_blink_and_camera_focus_are_smoothed(self):
        engine = self.read('mascot_3d.js')
        self.assertIn('nextBlinkAt', engine)
        self.assertIn('blinkElapsed', engine)
        self.assertIn('targetGazeX', engine)
        self.assertIn('cameraBaseX + gazeX * 0.045', engine)

    def test_call_background_tracks_local_time(self):
        src = self.read('ui/videoCompanion.jsx')
        bundle = self.read('script.js')
        for key in ['morning', 'day', 'evening', 'night']:
            self.assertIn(key, src)
            self.assertIn(key, bundle)
        self.assertIn('data-time-of-day', src)
        self.assertIn('data-time-of-day', bundle)

    def test_tiny_mascot_transform_is_separated_from_action_animation(self):
        src = self.read('ui/components.jsx')
        bundle = self.read('script.js')
        self.assertIn('ref={bodyRef}', src)
        self.assertIn('className="w-full h-full"', src)
        self.assertIn('puppet-torso-${currentAction}', src)
        self.assertIn('puppet-feet-${currentAction}', src)
        self.assertIn('puppet-torso-".concat(currentAction)', bundle)
        self.assertIn('puppet-feet-".concat(currentAction', bundle)
        self.assertIn('autonomousPool.filter', bundle)

    def test_chat_send_restores_android_composer_focus(self):
        src = self.read('ui/components.jsx')
        bundle = self.read('script.js')
        self.assertIn('restoreComposerFocus', src)
        self.assertIn('setTimeout(restore, 70)', src)
        self.assertIn('enterKeyHint="send"', src)
        self.assertIn('restoreComposerFocus', bundle)
        self.assertIn('onPointerDown', bundle)

    def test_tiny_actions_and_reduced_motion_styles_exist(self):
        css = self.read('style.css')
        for action in ['smile', 'wave', 'think', 'cute_work', 'laser_toy', 'flying_kiss', 'jump', 'read_book']:
            self.assertIn('.puppet-head-' + action, css)
        self.assertIn('@media (prefers-reduced-motion: reduce)', css)
        self.assertNotIn('color-mix(', css)


if __name__ == '__main__':
    unittest.main()
