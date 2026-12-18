# Sofia local 3D character

Sofia uses the repository's bundled Three.js r128 + `Mascot3DEngine` and the local `assets/models/vivy.glb` anime model. No remote model viewer, avatar service, or runtime model download is required.

## What changed

- `mascot_3d.js`
  - Adds a full-body camera fit based on the loaded GLB's actual bounding box and viewport aspect ratio. The fit is recalculated on resize so hair, hands, and feet stay in frame.
  - Uses a mobile-friendly renderer configuration (no MSAA, low-power preference, `mediump`, maximum 1.5x device pixel ratio).
  - Caps continuous rendering at 30 FPS by default and keeps the existing visibility/reduced-motion pause behavior.
  - Keeps existing procedural rig gestures, facial movement, eye blink/gaze, hair sway, and GLTF AnimationMixer support.
- `ui/components.jsx` and generated `script.js`
  - Explicitly request full-body framing for the floating 3D mascot.
  - Keep the existing sprite/2D mascot path as the fallback when WebGL or GLB loading fails.
- `ui/videoCompanion.jsx` and generated `script.js`
  - Request full-body framing in video-call mode.
  - Fall back to the existing local Sofia 2D portrait + canvas facial overlay if WebGL or GLB loading fails. The Vivy GLB uses the local Sofia portrait as its 2D fallback because there is no Vivy portrait directory in `assets/videocall`.

## Local assets and runtime

- Model: `assets/models/vivy.glb`
- Three.js: `vendor/three/three.min.js`
- GLTF loader: `vendor/three/GLTFLoader.js`
- Character engine: `mascot_3d.js`
- Floating mascot UI: `ui/components.jsx`
- Video-call companion UI: `ui/videoCompanion.jsx`
- Offline compiled UI: `script.js`

The selected GLB is a rigged anime character model already in the repository. It has no embedded animation clips, so the engine's procedural gestures remain the active animation source unless clips are added to the GLB later.

## Build

From the repository root:

```bash
npm install
npm run build
node --check script.js
node --check mascot_3d.js
```

For Android, use the existing packaging script after setting the signing variables (or use `--dev` for a local test build):

```bash
./android/build_apk.sh --dev
```

The Android packaging script already copies `mascot_3d.js`, the Three.js runtime, `assets/models`, and `assets/videocall` into the app's offline asset directory.

## Device verification checklist

1. Launch on an Android device with WebGL enabled; confirm the full model from hair to shoes is visible in the floating companion.
2. Open a video call; confirm full-body framing and that the camera does not crop the head or feet.
3. Rotate the device / resize the viewport; confirm the character remains framed.
4. Disable WebGL or temporarily rename `assets/models/vivy.glb`; confirm the floating companion changes to its sprite fallback and video call changes to the local Sofia portrait.
5. Background the app; confirm the render loop pauses, then resumes when foregrounded.
6. Check `walk`, `wave`, `think`, `cheer`, `sleep`, and speaking lip movement.
7. Profile on the target phone. The 30 FPS and 1.5x pixel-ratio values are conservative defaults, not measured performance guarantees.
