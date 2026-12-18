# Character animation and chat UX fixes

## What changed

### Video-call character
- Reduced excessive head/body sway and eased motion transitions so idle/listening poses are calmer.
- Added procedural `talk` and `listen` full-body actions. Talking gestures are tied to the active speech state rather than being continuously random.
- Smoothed camera gaze/focus movement and made eye blinking less abrupt, with varied blink intervals and occasional double blinks.
- Kept the 3D character at a capped 30 FPS target and retained the 2D fallback when WebGL/model loading fails.
- Added local-device-time background palettes (morning, day, evening, night), refreshed on the minute.
- Lip movement uses the speech audio envelope and approximate text-to-viseme mapping. Closed-lip consonants and pauses are represented; if no speech bus is active, the mouth does not flap randomly.

### Tiny characters
- Separated outer positioning transforms from inner action animation to prevent competing CSS/inline transforms from causing jitter.
- Added/reinforced distinct procedural poses and action styling for walk, smile, wave, think, work, laser, flying kiss and jump.
- Changed autonomous idle action selection to avoid immediately repeating the same pose and reduced high-motion actions in the idle pool.
- Added reduced-motion handling for the new action classes.

### Chat composer and visual polish
- Restores textarea focus and caret after sending so Android WebView can keep the keyboard available for the next message.
- Prevents the send control's pointer/mouse default from blurring the textarea before the send handler runs.
- Refined composer contrast, weight, shadow, caret and touch behaviour toward a cleaner, bolder chat layout.

## Validation performed

- `python3 -m unittest tests.test_character_chat_fixes tests.test_mascot_assets tests.test_videocall_companion -v` — 17 tests passed.
- `node --check script.js`, `node --check mascot_3d.js`, `node --check local_tts.js` — passed.
- `python3 -m py_compile brain.py app.py conversation_intent.py` — passed.
- JSX/TSX source syntax was separately parsed using the installed TypeScript transpiler. This was syntax validation only, not a production bundle build.

## Known limitations

- The current voice path does not provide exact phoneme/viseme timestamps. Lip-sync therefore combines the speech audio envelope with approximate text-progress visemes; it is not guaranteed to match every spoken syllable precisely. Exact phoneme sync would require a TTS engine that emits phoneme/viseme timing or a compatible audio-to-viseme model and face blendshapes.
- The existing `vivy.glb` model does not contain embedded animation clips. Full-body actions are procedural skeleton motion layered over the existing rig.
- The production JSX build was not run in this environment because `@babel/core` is missing, and installing npm dependencies timed out. The shipped `script.js` runtime bundle was patched alongside source changes and syntax-checked, but a fresh APK was not built or tested on a physical Android device.

## Rebuild on a machine with npm network access

```bash
npm install
npm run build
node --check script.js
node --check mascot_3d.js
./android/build_apk.sh --dev
```

Install the resulting development APK and test typing after multiple consecutive sends, character blinking during idle/speech, speaking/listening transitions, and 3D-to-2D fallback on the target device.
