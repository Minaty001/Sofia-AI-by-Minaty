/* ═════════════════════════════════════════════════════════════════════
   Mascot3DEngine — Lightweight Offline Three.js r128 GLB/VRM Companion
   Compatible with Android 7.0+ WebView (Chrome 55, pure ES5 UMD global).

   Features:
   - Character-space quaternion solver (converts intuitive world-space
     pitch/yaw/roll deltas into ANY Blender/VRoid/Mixamo bone's local axes).
   - Anatomically verified gestures: wave, flying_kiss, cheer, shy_blush,
     think, nod, walk, jump, sleep, read_book, laser_toy, cute_work, smile.
   - Live speaking micro-gestures & head/shoulder motion synced to TTS.
   - True VRoid emissive+albedo material tinting & CanvasTexture synthesis:
     distinct 3D anime character looks (Vivy, Sofia, Yumiella, Hanabi) with
     custom anime iris textures, hair gradients, head accessories (rose clip,
     floating dark orb, Hyuga ribbon, idol headset), and 6 full outfits.
   - Real-time lower-jaw lip-sync + full eyelid/eyeline blink & wink +
     eyebrow expression + 3D cheek blush sprites (plus automatic VRM 0.x /
     glTF morph-target blendshape support for imported .vrm/.glb models).
   - Secondary spring-bone physics for HairJoint-* & J_Sec_* skirt chains.
   - Hand-parented 3D props (book, toy laser blaster, broom) + live muzzle
     projection so the neon laser beam tracks the exact barrel tip.
   - Embedded glTF AnimationClip support via THREE.AnimationMixer.
   ═════════════════════════════════════════════════════════════════════ */
(function () {
  var BONE_ALIASES = {
    Hips: ['J_Bip_C_Hips', 'mixamorigHips', 'Hips', 'hips'],
    Spine: ['J_Bip_C_Spine', 'mixamorigSpine', 'Spine', 'spine'],
    Chest: ['J_Bip_C_Chest', 'mixamorigSpine1', 'Chest', 'chest'],
    UpperChest: ['J_Bip_C_UpperChest', 'mixamorigSpine2', 'UpperChest'],
    Neck: ['J_Bip_C_Neck', 'mixamorigNeck', 'Neck', 'neck'],
    Head: ['J_Bip_C_Head', 'mixamorigHead', 'Head', 'head'],
    L_Shoulder: ['J_Bip_L_Shoulder', 'mixamorigLeftShoulder'],
    L_UpperArm: ['J_Bip_L_UpperArm', 'mixamorigLeftArm', 'LeftUpperArm'],
    L_LowerArm: ['J_Bip_L_LowerArm', 'mixamorigLeftForeArm', 'LeftLowerArm'],
    L_Hand: ['J_Bip_L_Hand', 'mixamorigLeftHand', 'LeftHand'],
    R_Shoulder: ['J_Bip_R_Shoulder', 'mixamorigRightShoulder'],
    R_UpperArm: ['J_Bip_R_UpperArm', 'mixamorigRightArm', 'RightUpperArm'],
    R_LowerArm: ['J_Bip_R_LowerArm', 'mixamorigRightForeArm', 'RightLowerArm'],
    R_Hand: ['J_Bip_R_Hand', 'mixamorigRightHand', 'RightHand'],
    L_UpperLeg: ['J_Bip_L_UpperLeg', 'mixamorigLeftUpLeg', 'LeftUpperLeg'],
    L_LowerLeg: ['J_Bip_L_LowerLeg', 'mixamorigLeftLeg', 'LeftLowerLeg'],
    L_Foot: ['J_Bip_L_Foot', 'mixamorigLeftFoot', 'LeftFoot'],
    R_UpperLeg: ['J_Bip_R_UpperLeg', 'mixamorigRightUpLeg', 'RightUpperLeg'],
    R_LowerLeg: ['J_Bip_R_LowerLeg', 'mixamorigRightLeg', 'RightLowerLeg'],
    R_Foot: ['J_Bip_R_Foot', 'mixamorigRightFoot', 'RightFoot'],
    L_Eye: ['J_Adj_L_FaceEye', 'LeftEye'],
    R_Eye: ['J_Adj_R_FaceEye', 'RightEye'],
  };

  // Ordered parent-first so world quaternion updates stay anatomically consistent
  var SOLVE_ORDER = [
    'Hips', 'Spine', 'Chest', 'UpperChest', 'Neck', 'Head', 'L_Eye', 'R_Eye',
    'L_Shoulder', 'L_UpperArm', 'L_LowerArm', 'L_Hand',
    'R_Shoulder', 'R_UpperArm', 'R_LowerArm', 'R_Hand',
    'L_UpperLeg', 'L_LowerLeg', 'L_Foot',
    'R_UpperLeg', 'R_LowerLeg', 'R_Foot',
  ];

  var CHARACTER_PRESETS = {
    vivy: {
      hairTop: '#38bdf8',
      hairMid: '#7dd3fc',
      hairBot: '#0284c7',
      hairHighlight: '#e0f2fe',
      browTint: '#1e3a5f',
      skinTint: '#fff8f5',
      irisOuter: '#0369a1',
      irisMid: '#38bdf8',
      irisInner: '#bae6fd',
      pupilColor: '#0c2340',
      byakugan: false,
      showAhoge: true,
      accessory: 'headset',
      rimHex: 0x7dd3fc,
      casual: { top: '#eef6ff', skirt: '#2563eb', trim: '#38bdf8', accent: '#0ea5e9' },
    },
    sofia: {
      hairTop: '#5c3322',
      hairMid: '#8d5a42',
      hairBot: '#3d2116',
      hairHighlight: '#f5d0b5',
      browTint: '#4d2b1c',
      skinTint: '#ffefe6',
      irisOuter: '#6d2e3d',
      irisMid: '#c25975',
      irisInner: '#f9a8d4',
      pupilColor: '#2d141c',
      byakugan: false,
      showAhoge: false,
      accessory: 'rose',
      rimHex: 0xfda4af,
      casual: { top: '#f4728c', skirt: '#fff1f2', trim: '#e11d48', accent: '#be123c' },
    },
    yumiella: {
      hairTop: '#1e1930',
      hairMid: '#3f3461',
      hairBot: '#120f1e',
      hairHighlight: '#a78bfa',
      browTint: '#261f3d',
      skinTint: '#fff4f0',
      irisOuter: '#4c1d95',
      irisMid: '#7c3aed',
      irisInner: '#ddd6fe',
      pupilColor: '#1e1038',
      byakugan: false,
      showAhoge: false,
      accessory: 'dark_orb',
      rimHex: 0xc084fc,
      casual: { top: '#2b243f', skirt: '#1e1b2e', trim: '#e11d48', accent: '#a855f7' },
    },
    hanabi: {
      hairTop: '#4f2c1f',
      hairMid: '#7d4c39',
      hairBot: '#2f1911',
      hairHighlight: '#e8b9a3',
      browTint: '#422318',
      skinTint: '#ffede4',
      irisOuter: '#c4b5fd',
      irisMid: '#ede9fe',
      irisInner: '#faf5ff',
      pupilColor: '#ddd6fe',
      byakugan: true,
      showAhoge: false,
      accessory: 'ribbon',
      rimHex: 0xfdba74,
      casual: { top: '#fff2e5', skirt: '#ea580c', trim: '#fb923c', accent: '#c2410c' },
    },
  };

  var OUTFIT_STYLES = {
    casual: { usePreset: true, hideSkirt: false, rim: null },
    office_suit: { top: '#334155', skirt: '#1e293b', trim: '#f8fafc', accent: '#60a5fa', hideSkirt: false, rim: 0x93c5fd },
    formal_dress: { top: '#312e81', skirt: '#1e1b4b', trim: '#fde68a', accent: '#a855f7', hideSkirt: false, rim: 0xc084fc },
    nighty: { top: '#fbcfe8', skirt: '#f5d0fe', trim: '#ffffff', accent: '#f472b6', hideSkirt: false, rim: 0xf9a8d4 },
    swimsuit: { top: '#06b6d4', skirt: '#0891b2', trim: '#f472b6', accent: '#22d3ee', hideSkirt: true, rim: 0x38bdf8 },
    sports_dress: { top: '#10b981', skirt: '#047857', trim: '#fef08a', accent: '#34d399', hideSkirt: false, rim: 0x34d399 },
  };

  var VRM_EXPRESSION_MAP = {
    aa: ['fcl_mth_a', 'vrc.v_aa', 'viseme_aa', 'mouthopen', 'aa', 'a'],
    ih: ['fcl_mth_i', 'fcl_mth_e', 'vrc.v_ih', 'viseme_ih', 'ih', 'ee', 'i', 'e'],
    ou: ['fcl_mth_u', 'fcl_mth_o', 'vrc.v_ou', 'viseme_ou', 'ou', 'oh', 'u', 'o'],
    blink: ['fcl_eye_close', 'eyeclose', 'blink'],
    blinkL: ['fcl_eye_close_l', 'blink_l', 'blinkleft', 'wink'],
    blinkR: ['fcl_eye_close_r', 'blink_r', 'blinkright'],
    joy: ['fcl_all_joy', 'fcl_all_fun', 'joy', 'happy', 'fun', 'smile'],
    sorrow: ['fcl_all_sorrow', 'sorrow', 'sad'],
    angry: ['fcl_all_angry', 'angry', 'mad'],
    surprised: ['fcl_all_surprised', 'surprised', 'surprise'],
  };

  function hexToRgb(hex) {
    if (!hex) return { r: 255, g: 255, b: 255 };
    var clean = String(hex).replace('#', '');
    if (clean.length === 3) {
      clean = clean.charAt(0) + clean.charAt(0) + clean.charAt(1) + clean.charAt(1) + clean.charAt(2) + clean.charAt(2);
    }
    var n = parseInt(clean, 16);
    if (isNaN(n)) return { r: 255, g: 255, b: 255 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function makeCanvas(w, h) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function makeCanvasTexture(canvas) {
    if (!canvas || !THREE || !THREE.CanvasTexture) return null;
    var tex = new THREE.CanvasTexture(canvas);
    tex.flipY = false;
    if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
    tex.needsUpdate = true;
    return tex;
  }

  // Paint vertical anime hair texture with glossy halo band matching VRoid UV layout
  function createAnimeHairTexture(preset) {
    var c = makeCanvas(256, 256);
    if (!c) return null;
    var ctx = c.getContext('2d');
    if (!ctx) return null;
    var grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, preset.hairTop);
    grad.addColorStop(0.35, preset.hairMid);
    grad.addColorStop(0.75, preset.hairTop);
    grad.addColorStop(1.0, preset.hairBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle vertical strand depth lines
    for (var i = 0; i < 64; i++) {
      var x = i * 4;
      ctx.fillStyle = (i % 3 === 0) ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)';
      ctx.fillRect(x, 0, 2, 256);
    }

    // Classic anime halo highlight band
    var hGrad = ctx.createLinearGradient(0, 72, 0, 128);
    hGrad.addColorStop(0, 'rgba(255,255,255,0)');
    hGrad.addColorStop(0.45, preset.hairHighlight);
    hGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 72, 256, 56);
    ctx.restore();

    return makeCanvasTexture(c);
  }

  // Paint crisp dual-eye anime iris texture matching vivy.glb UV boxes:
  // L: cx=0.247, cy=0.480, rx=0.110, ry=0.211 | R: cx=0.750, cy=0.480, rx=0.109, ry=0.211
  function createAnimeIrisTexture(preset) {
    var c = makeCanvas(512, 256);
    if (!c) return null;
    var ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.clearRect(0, 0, 512, 256);

    var centers = [
      { cx: 0.247 * 512, cy: 0.480 * 256, rx: 0.112 * 512, ry: 0.214 * 256 },
      { cx: 0.750 * 512, cy: 0.480 * 256, rx: 0.112 * 512, ry: 0.214 * 256 },
    ];
    for (var i = 0; i < centers.length; i++) {
      var e = centers[i];
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(e.cx, e.cy, e.rx, e.ry, 0, 0, Math.PI * 2);
      ctx.clip();

      var bg = ctx.createLinearGradient(e.cx, e.cy - e.ry, e.cx, e.cy + e.ry);
      bg.addColorStop(0.0, preset.irisOuter);
      bg.addColorStop(0.45, preset.irisMid);
      bg.addColorStop(1.0, preset.irisInner);
      ctx.fillStyle = bg;
      ctx.fillRect(e.cx - e.rx, e.cy - e.ry, e.rx * 2, e.ry * 2);

      // Upper shadow rim
      var sh = ctx.createLinearGradient(e.cx, e.cy - e.ry, e.cx, e.cy - e.ry * 0.15);
      sh.addColorStop(0, preset.byakugan ? 'rgba(139,92,246,0.32)' : 'rgba(10,10,25,0.52)');
      sh.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sh;
      ctx.fillRect(e.cx - e.rx, e.cy - e.ry, e.rx * 2, e.ry);

      // Outer ring & radial lines
      ctx.strokeStyle = preset.byakugan ? '#a78bfa' : preset.irisOuter;
      ctx.lineWidth = preset.byakugan ? 4 : 5;
      ctx.beginPath();
      ctx.ellipse(e.cx, e.cy, e.rx * 0.92, e.ry * 0.92, 0, 0, Math.PI * 2);
      ctx.stroke();

      if (preset.byakugan) {
        // Signature soft inner Byakugan lavender ring
        ctx.strokeStyle = '#c4b5fd';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(e.cx, e.cy, e.rx * 0.44, e.ry * 0.44, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#faf5ff';
        ctx.beginPath();
        ctx.ellipse(e.cx, e.cy, e.rx * 0.28, e.ry * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Lower luminous anime crescent glow
        ctx.fillStyle = preset.irisInner;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.ellipse(e.cx, e.cy + e.ry * 0.42, e.rx * 0.56, e.ry * 0.26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Crisp dark pupil
        ctx.fillStyle = preset.pupilColor;
        ctx.beginPath();
        ctx.ellipse(e.cx, e.cy - e.ry * 0.04, e.rx * 0.32, e.ry * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Catchlight sparkles
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.beginPath();
      ctx.ellipse(e.cx - e.rx * 0.34, e.cy - e.ry * 0.30, e.rx * 0.19, e.ry * 0.16, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(e.cx + e.rx * 0.32, e.cy + e.ry * 0.28, e.rx * 0.10, e.ry * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
    return makeCanvasTexture(c);
  }

  // Re-colorize baked GLB clothing texture by preserving luminance folds & shading
  function createTintedClothTexture(origImg, targetHex, accentHex, slot) {
    var w = 256;
    var h = 256;
    var c = makeCanvas(w, h);
    if (!c) return null;
    var ctx = c.getContext('2d');
    if (!ctx) return null;
    var tc = hexToRgb(targetHex);
    var ac = hexToRgb(accentHex || targetHex);

    if (origImg && origImg.width && origImg.height) {
      try {
        ctx.drawImage(origImg, 0, 0, w, h);
        var imgData = ctx.getImageData(0, 0, w, h);
        var d = imgData.data;
        for (var p = 0; p < d.length; p += 4) {
          var a = d[p + 3];
          if (a < 10) continue;
          var lum = (0.299 * d[p] + 0.587 * d[p + 1] + 0.114 * d[p + 2]) / 255;
          // Preserve baked dark pleats/lines while mapping bright fabric to target anime color
          var shade = 0.42 + lum * 0.72;
          var useAccent = (slot === 'trim') || (slot === 'skirt' && lum < 0.28);
          var base = useAccent ? ac : tc;
          d[p] = Math.min(255, Math.round(base.r * shade));
          d[p + 1] = Math.min(255, Math.round(base.g * shade));
          d[p + 2] = Math.min(255, Math.round(base.b * shade));
        }
        ctx.putImageData(imgData, 0, 0);
        return makeCanvasTexture(c);
      } catch (e) {}
    }

    ctx.fillStyle = targetHex;
    ctx.fillRect(0, 0, w, h);
    return makeCanvasTexture(c);
  }

  function createBlushSpriteTexture() {
    var c = makeCanvas(128, 64);
    if (!c) return null;
    var ctx = c.getContext('2d');
    if (!ctx) return null;
    var g = ctx.createRadialGradient(64, 32, 4, 64, 32, 54);
    g.addColorStop(0.0, 'rgba(255, 105, 138, 0.72)');
    g.addColorStop(0.55, 'rgba(255, 120, 150, 0.34)');
    g.addColorStop(1.0, 'rgba(255, 120, 150, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(64, 32, 54, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (var k = -1; k <= 1; k++) {
      var sx = 64 + k * 14;
      ctx.beginPath();
      ctx.moveTo(sx - 5, 40);
      ctx.lineTo(sx + 5, 24);
      ctx.stroke();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  // Distinct 3D anime accessories parented to Head / Chest bones
  function createRoseClipAccessory() {
    var g = new THREE.Group();
    var petalMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, emissive: 0x881337, emissiveIntensity: 0.45, roughness: 0.55 });
    var coreMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, emissive: 0x9f1239, emissiveIntensity: 0.5, roughness: 0.5 });
    var leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, emissive: 0x14532d, emissiveIntensity: 0.3, roughness: 0.65 });
    var center = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), coreMat);
    g.add(center);
    for (var i = 0; i < 6; i++) {
      var ang = (i / 6) * Math.PI * 2;
      var petal = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), petalMat);
      petal.scale.set(1.25, 0.9, 0.55);
      petal.position.set(Math.cos(ang) * 0.022, Math.sin(ang) * 0.022, 0.002);
      petal.rotation.z = ang;
      g.add(petal);
    }
    var leaf = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.032, 6), leafMat);
    leaf.rotation.z = 2.1;
    leaf.position.set(-0.026, -0.018, -0.004);
    g.add(leaf);
    g.visible = false;
    return g;
  }

  function createDarkOrbAccessory() {
    var g = new THREE.Group();
    var orbMat = new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0xa855f7, emissiveIntensity: 1.15, roughness: 0.15, metalness: 0.1 });
    var ringMat = new THREE.MeshStandardMaterial({ color: 0xe9d5ff, emissive: 0xc084fc, emissiveIntensity: 0.9, roughness: 0.2, side: THREE.DoubleSide });
    var orb = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 16), orbMat);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.005, 8, 28), ringMat);
    ring.rotation.x = 1.15;
    ring.rotation.y = 0.4;
    g.add(orb, ring);
    g.userData.ring = ring;
    g.visible = false;
    return g;
  }

  function createHyugaRibbonAccessory() {
    var g = new THREE.Group();
    var mat = new THREE.MeshStandardMaterial({ color: 0xea580c, emissive: 0x9a3412, emissiveIntensity: 0.42, roughness: 0.5 });
    var knot = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), mat);
    var loopL = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.048, 8), mat);
    loopL.rotation.z = Math.PI / 2;
    loopL.position.set(-0.028, 0.006, 0);
    var loopR = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.048, 8), mat);
    loopR.rotation.z = -Math.PI / 2;
    loopR.position.set(0.028, 0.006, 0);
    var tailL = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.052, 0.006), mat);
    tailL.position.set(-0.014, -0.026, -0.002);
    tailL.rotation.z = -0.25;
    var tailR = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.052, 0.006), mat);
    tailR.position.set(0.014, -0.026, -0.002);
    tailR.rotation.z = 0.25;
    g.add(knot, loopL, loopR, tailL, tailR);
    g.visible = false;
    return g;
  }

  function createHeadsetAccessory() {
    var g = new THREE.Group();
    var bodyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x1e293b, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.5 });
    var glowMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.0, roughness: 0.2 });
    var ear = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.014, 14), bodyMat);
    ear.rotation.z = Math.PI / 2;
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.020, 0.0035, 8, 18), glowMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(0.008, 0, 0);
    var micBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.075, 6), bodyMat);
    micBoom.rotation.x = Math.PI / 2.2;
    micBoom.rotation.z = 0.28;
    micBoom.position.set(0.004, -0.026, 0.036);
    var micTip = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 8), glowMat);
    micTip.position.set(-0.006, -0.036, 0.072);
    g.add(ear, ring, micBoom, micTip);
    g.visible = false;
    return g;
  }

  function collectSkeletonRig(root) {
    var bones = {};
    var hairBones = [];
    var skirtBones = [];
    var fingerBones = { L: [], R: [] };

    root.traverse(function (obj) {
      if (!obj.name) return;
      var nm = obj.name;
      if (nm.indexOf('collider') !== -1 || nm.indexOf('_end') !== -1) return;

      for (var key in BONE_ALIASES) {
        if (!BONE_ALIASES.hasOwnProperty(key) || bones[key]) continue;
        var list = BONE_ALIASES[key];
        for (var i = 0; i < list.length; i++) {
          if (nm.indexOf(list[i]) === 0) {
            bones[key] = obj;
            break;
          }
        }
      }

      if (nm.indexOf('HairJoint') === 0) {
        hairBones.push({ obj: obj, phase: (hairBones.length % 12) * 0.55 });
      } else if (nm.indexOf('J_Sec_') === 0 && nm.indexOf('Skirt') !== -1) {
        var side = nm.indexOf('_L_') !== -1 ? -1 : 1;
        var kind = nm.indexOf('Front') !== -1 ? 'front' : (nm.indexOf('Back') !== -1 ? 'back' : 'side');
        skirtBones.push({ obj: obj, side: side, kind: kind, phase: skirtBones.length * 0.45 });
      } else if (nm.indexOf('J_Bip_L_') === 0 && (
        nm.indexOf('Index') !== -1 || nm.indexOf('Middle') !== -1 ||
        nm.indexOf('Ring') !== -1 || nm.indexOf('Little') !== -1 ||
        nm.indexOf('Thumb') !== -1
      )) {
        fingerBones.L.push({ obj: obj, isThumb: nm.indexOf('Thumb') !== -1 });
      } else if (nm.indexOf('J_Bip_R_') === 0 && (
        nm.indexOf('Index') !== -1 || nm.indexOf('Middle') !== -1 ||
        nm.indexOf('Ring') !== -1 || nm.indexOf('Little') !== -1 ||
        nm.indexOf('Thumb') !== -1
      )) {
        fingerBones.R.push({ obj: obj, isThumb: nm.indexOf('Thumb') !== -1 });
      }
    });

    return {
      bones: bones,
      hairBones: hairBones,
      skirtBones: skirtBones,
      fingerBones: fingerBones,
    };
  }

  function createOpenBookProp() {
    var g = new THREE.Group();
    var coverMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.7 });
    var pageMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.9 });
    var spineMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });

    var leftCover = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.21, 0.014), coverMat);
    leftCover.position.set(-0.082, 0, 0);
    leftCover.rotation.y = 0.36;
    var rightCover = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.21, 0.014), coverMat);
    rightCover.position.set(0.082, 0, 0);
    rightCover.rotation.y = -0.36;

    var leftPage = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.19, 0.012), pageMat);
    leftPage.position.set(-0.076, 0, 0.012);
    leftPage.rotation.y = 0.36;
    var rightPage = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.19, 0.012), pageMat);
    rightPage.position.set(0.076, 0, 0.012);
    rightPage.rotation.y = -0.36;

    var spine = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.215, 0.02), spineMat);
    g.add(leftCover, rightCover, leftPage, rightPage, spine);
    g.visible = false;
    return g;
  }

  function createLaserGunProp(laserHex) {
    var g = new THREE.Group();
    var c = laserHex ? new THREE.Color(laserHex) : new THREE.Color(0x38bdf8);
    var bodyMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.32, metalness: 0.25 });
    var gripMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.45 });
    var accentMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: c, emissiveIntensity: 0.85, roughness: 0.28 });

    var barrel = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.078, 0.24), bodyMat);
    barrel.position.set(0, 0.035, 0.09);
    var grip = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.11, 0.055), gripMat);
    grip.position.set(0, -0.04, 0.0);
    grip.rotation.x = -0.18;
    var fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.11), accentMat);
    fin.position.set(0, 0.09, 0.04);
    var muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.03, 0.055, 10), accentMat);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(0, 0.036, 0.225);

    var muzzleAnchor = new THREE.Object3D();
    muzzleAnchor.position.set(0, 0.036, 0.255);
    g.userData.muzzleAnchor = muzzleAnchor;

    g.add(barrel, grip, fin, muzzle, muzzleAnchor);
    g.visible = false;
    return g;
  }

  function createBroomProp() {
    var g = new THREE.Group();
    var stickMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85 });
    var tieMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.65 });
    var bristleMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.95 });

    var handle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.016, 0.88, 8), stickMat);
    handle.position.set(0, -0.22, 0);
    var tie = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.045, 10), tieMat);
    tie.position.set(0, -0.62, 0);
    var bristles = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.25, 12), bristleMat);
    bristles.position.set(0, -0.74, 0);

    g.add(handle, tie, bristles);
    g.visible = false;
    return g;
  }

  function detectArmTPose(bones) {
    if (!bones.L_UpperArm || !bones.L_LowerArm) return true;
    var a = new THREE.Vector3();
    var b = new THREE.Vector3();
    bones.L_UpperArm.getWorldPosition(a);
    bones.L_LowerArm.getWorldPosition(b);
    var dx = Math.abs(b.x - a.x);
    var dy = Math.abs(b.y - a.y);
    return dx > 0.02 && (dy / dx) < 0.45;
  }

  // Helper to attach prop safely in character-facing space onto a bone (canceling bind rotation)
  function attachPropToBone(prop, bone, localOffset, scaleInv) {
    if (!bone) return null;
    var anchor = new THREE.Group();
    bone.updateWorldMatrix(true, false);
    var boneWorldQ = new THREE.Quaternion();
    bone.getWorldQuaternion(boneWorldQ);
    anchor.quaternion.copy(boneWorldQ).invert();
    if (localOffset) {
      anchor.position.copy(localOffset).multiplyScalar(scaleInv).applyQuaternion(anchor.quaternion);
    }
    anchor.scale.setScalar(scaleInv);
    anchor.add(prop);
    bone.add(anchor);
    return anchor;
  }

  function noopController() {
    return {
      setAction: function () {},
      setCharacter: function () {},
      setOutfit: function () {},
      setLipSync: function () {},
      setExpression: function () {},
      setBlush: function () {},
      setSpeaking: function () {},
      setFacing: function () {},
      setGaze: function () {},
      setSize: function () {},
      setSleeping: function () {},
      setReducedMotion: function () {},
      getMuzzleNormalized: function () { return null; },
      dispose: function () {},
    };
  }

  function mount(container, opts) {
    if (!container || !window.THREE || !window.THREE.GLTFLoader) {
      if (opts && opts.onError) opts.onError(new Error('Three.js GLTFLoader unavailable'));
      return noopController();
    }

    var width = (opts && opts.size) || 128;
    var height = (opts && opts.height) || width;
    var action = (opts && opts.action) || 'smile';
    var facing = (opts && opts.facing) || 1;
    var laserColor = (opts && opts.laserColor) || '#38BDF8';
    var videoCallMode = !!(opts && opts.videoCallMode);
    var fullBody = !opts || opts.fullBody !== false;
    var targetFps = Math.max(15, Math.min(30, Number(opts && opts.targetFps) || 30));
    var frameInterval = 1000 / targetFps;
    var lastRenderedAt = 0;
    var currentOutfit = (opts && opts.outfitId) || 'casual';
    var currentCharacterId = (opts && opts.characterId) || 'vivy';
    var isCustomModel = !!(opts && opts.isCustomModel) || /\.vrm(\?|$)/i.test(String(opts && opts.modelUrl || ''));
    var lipLevel = 0;
    var lipViseme = 0;
    var expression = 'neutral';
    var blushTarget = 0.2;
    var blushCurrent = 0.2;
    var isSpeaking = false;
    var forcedReducedMotion = !!(opts && opts.reducedMotion);
    var reducedMotionMq = (typeof window !== 'undefined' && window.matchMedia)
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    var reducedMotion = forcedReducedMotion || !!(reducedMotionMq && reducedMotionMq.matches);
    var isHidden = typeof document !== 'undefined' ? !!document.hidden : false;
    var disposed = false;
    var rafId = 0;
    var frameCount = 0;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(fullBody && !videoCallMode ? 34 : 30, width / Math.max(1, height), 0.1, 30);
    var cameraFitHeight = 1.58;
    var cameraFitWidth = 0.9;
    var cameraLookY = videoCallMode ? 1.20 : 0.79;
    var cameraBaseX = 0;
    var cameraBaseY = videoCallMode ? 1.24 : 0.80;
    var cameraBaseZ = 3.65;

    function fitFullBodyCamera() {
      if (!fullBody || videoCallMode) return;
      var halfV = THREE.Math.degToRad(camera.fov * 0.5);
      var halfH = Math.atan(Math.tan(halfV) * camera.aspect);
      var distV = (cameraFitHeight * 0.5) / Math.max(0.01, Math.tan(halfV));
      var distH = (cameraFitWidth * 0.5) / Math.max(0.01, Math.tan(halfH));
      var fitDistance = Math.max(distV, distH) * 1.18;
      cameraBaseX = 0;
      cameraBaseY = cameraLookY + cameraFitHeight * 0.015;
      cameraBaseZ = Math.max(2.0, fitDistance);
      camera.position.set(cameraBaseX, cameraBaseY, cameraBaseZ);
      camera.lookAt(0, cameraLookY, 0);
      camera.near = 0.05;
      camera.far = Math.max(30, fitDistance + cameraFitHeight * 4);
      camera.updateProjectionMatrix();
    }

    function updateCameraFraming(w, h) {
      var aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      if (videoCallMode) {
        var halfFovTan = Math.tan(15 * Math.PI / 180);
        // Ensure full head (top ~1.58) + raised waving/cheering hands fit cleanly on portrait AND landscape
        var zFitH = 0.50 / halfFovTan;
        var zFitW = 0.36 / (halfFovTan * Math.max(0.42, aspect));
        var zUse = Math.max(zFitH, Math.min(2.68, zFitW));
        cameraBaseX = 0;
        cameraBaseY = 1.24;
        cameraBaseZ = zUse;
        cameraLookY = 1.20;
        camera.position.set(cameraBaseX, cameraBaseY, cameraBaseZ);
        camera.lookAt(0, cameraLookY, 0);
        camera.updateProjectionMatrix();
      } else if (fullBody) {
        fitFullBodyCamera();
      } else {
        cameraBaseX = 0;
        cameraBaseY = 0.88;
        cameraBaseZ = 3.65;
        cameraLookY = 0.78;
        camera.position.set(cameraBaseX, cameraBaseY, cameraBaseZ);
        camera.lookAt(0, cameraLookY, 0);
        camera.updateProjectionMatrix();
      }
    }
    updateCameraFraming(width, height);

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power', precision: 'mediump' });
    } catch (e) {
      if (opts && opts.onError) opts.onError(e);
      return noopController();
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    if (THREE.sRGBEncoding !== undefined) {
      renderer.outputEncoding = THREE.sRGBEncoding;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    var onContextLost = function (ev) {
      ev.preventDefault();
      if (opts && opts.onError) opts.onError(new Error('WebGL context lost'));
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    // Studio anime lighting: soft hemisphere fill + warm key + character/outfit rim
    var hemi = new THREE.HemisphereLight(0xfffaf7, 0x4b4466, 0.92);
    scene.add(hemi);
    var keyLight = new THREE.DirectionalLight(0xfff4ea, 0.65);
    keyLight.position.set(1.6, 2.6, 2.8);
    scene.add(keyLight);
    var rimLight = new THREE.DirectionalLight(0xc4b5fd, 0.88);
    rimLight.position.set(-2.2, 2.0, -1.8);
    scene.add(rimLight);

    var holder = new THREE.Group();
    scene.add(holder);

    var bookProp = createOpenBookProp();
    var gunProp = createLaserGunProp(laserColor);
    var broomProp = createBroomProp();
    var roseAcc = createRoseClipAccessory();
    var orbAcc = createDarkOrbAccessory();
    var ribbonAcc = createHyugaRibbonAccessory();
    var headsetAcc = createHeadsetAccessory();
    var blushGroup = new THREE.Group();
    var blushSprites = [];
    holder.add(bookProp, gunProp, broomProp);

    var modelRoot = null;
    var modelScale = 1;
    var mixer = null;
    var rig = { bones: {}, hairBones: [], skirtBones: [], fingerBones: { L: [], R: [] } };
    var bindWorldQuats = {};
    var hairBindWorldQuats = [];
    var skirtBindWorldQuats = [];
    var fingerBindLocalQuats = { L: [], R: [] };
    var restHipsY = 0;
    var armsAreTPose = true;
    var targetYaw = 0;
    var currentYaw = 0;
    var gazeX = 0;
    var gazeY = 0;
    var targetGazeX = 0;
    var targetGazeY = 0;
    var clock = new THREE.Clock();
    var elapsed = 0;
    var nextBlinkAt = 3.2 + Math.random() * 1.8;
    var blinkStartedAt = -1;
    var mouthMesh = null;
    var eyeMeshes = [];
    var browMesh = null;
    var hairMats = [];
    var irisMats = [];
    var skinMats = [];
    var browMats = [];
    var clothEntries = [];
    var skirtObj = null;
    var ahogeObj = null;
    var morphMeshes = [];
    var dynamicTextures = [];
    var clothTexCache = {};
    var charTexCache = {};
    var nextBlinkAt = 2.6;
    var blinkStartedAt = -1;

    function trackTexture(tex) {
      if (tex) dynamicTextures.push(tex);
      return tex;
    }

    function applyBaseAnimeMaterial(m) {
      m.side = THREE.DoubleSide;
      if (m.emissiveMap && THREE.sRGBEncoding !== undefined) {
        m.emissiveMap.encoding = THREE.sRGBEncoding;
      }
      if (m.map && THREE.sRGBEncoding !== undefined) {
        m.map.encoding = THREE.sRGBEncoding;
      }
      if (!isCustomModel && m.emissiveMap) {
        // vivy.glb exports black baseColorFactor + emissiveMap; enable soft lit shading
        if (!m.map && !(m.name && (
          m.name.indexOf('Eyelash') !== -1 ||
          m.name.indexOf('Eyeline') !== -1 ||
          m.name.indexOf('Brow') !== -1 ||
          m.name.indexOf('EyeHighlight') !== -1 ||
          m.name.indexOf('EyeExtra') !== -1 ||
          m.name.indexOf('EyeIris') !== -1
        ))) {
          m.map = m.emissiveMap;
          if (m.color) m.color.setHex(0xffffff);
          m.emissiveIntensity = 0.72;
          m.roughness = 0.88;
          m.metalness = 0.0;
        } else {
          m.emissiveIntensity = 0.92;
        }
      }
      if (m.name && (
        m.name.indexOf('Eyelash') !== -1 ||
        m.name.indexOf('Eyeline') !== -1 ||
        m.name.indexOf('Brow') !== -1 ||
        m.name.indexOf('EyeHighlight') !== -1 ||
        m.name.indexOf('EyeExtra') !== -1
      )) {
        m.transparent = true;
        m.alphaTest = 0.08;
        m.depthWrite = false;
      }
      m.needsUpdate = true;
    }

    function getPreset(charId) {
      return CHARACTER_PRESETS[charId] || CHARACTER_PRESETS.vivy;
    }

    function applyCharacterLook(charId) {
      currentCharacterId = CHARACTER_PRESETS[charId] ? charId : 'vivy';
      if (isCustomModel || !modelRoot) return;
      var preset = getPreset(currentCharacterId);
      var cached = charTexCache[currentCharacterId];
      if (!cached) {
        cached = {
          hair: trackTexture(createAnimeHairTexture(preset)),
          iris: trackTexture(createAnimeIrisTexture(preset)),
        };
        charTexCache[currentCharacterId] = cached;
      }

      var i, mat;
      for (i = 0; i < hairMats.length; i++) {
        mat = hairMats[i];
        if (cached.hair) {
          mat.emissiveMap = cached.hair;
          mat.map = cached.hair;
          mat.emissive.setHex(0xffffff);
          mat.color.setHex(0xffffff);
          mat.emissiveIntensity = 0.76;
        } else {
          mat.emissive.set(preset.hairMid);
        }
        mat.needsUpdate = true;
      }

      for (i = 0; i < irisMats.length; i++) {
        mat = irisMats[i];
        if (cached.iris) {
          mat.emissiveMap = cached.iris;
          mat.map = cached.iris;
          mat.emissive.setHex(0xffffff);
          mat.color.setHex(0xffffff);
          mat.emissiveIntensity = 0.96;
          mat.transparent = true;
          mat.alphaTest = 0.05;
        }
        mat.needsUpdate = true;
      }

      for (i = 0; i < skinMats.length; i++) {
        mat = skinMats[i];
        mat.emissive.set(preset.skinTint);
        mat.needsUpdate = true;
      }

      for (i = 0; i < browMats.length; i++) {
        mat = browMats[i];
        mat.emissive.set(preset.browTint);
        mat.needsUpdate = true;
      }

      if (ahogeObj) {
        ahogeObj.visible = !!preset.showAhoge;
      }
      roseAcc.visible = preset.accessory === 'rose';
      orbAcc.visible = preset.accessory === 'dark_orb';
      ribbonAcc.visible = preset.accessory === 'ribbon';
      headsetAcc.visible = preset.accessory === 'headset';

      applyOutfitStyle(currentOutfit);
    }

    function applyOutfitStyle(outfitId) {
      currentOutfit = outfitId || 'casual';
      if (isCustomModel || !modelRoot) return;
      var preset = getPreset(currentCharacterId);
      var st = OUTFIT_STYLES[currentOutfit] || OUTFIT_STYLES.casual;
      var palette = st.usePreset ? preset.casual : st;

      for (var i = 0; i < clothEntries.length; i++) {
        var e = clothEntries[i];
        var targetHex = e.slot === 'trim' ? palette.trim : (e.slot === 'skirt' ? palette.skirt : palette.top);
        var accentHex = palette.accent || palette.trim;
        var cacheKey = currentCharacterId + ':' + currentOutfit + ':' + e.slot;
        var tex = clothTexCache[cacheKey];
        if (!tex) {
          var origImg = e.origEmissiveMap && e.origEmissiveMap.image ? e.origEmissiveMap.image : null;
          tex = trackTexture(createTintedClothTexture(origImg, targetHex, accentHex, e.slot));
          clothTexCache[cacheKey] = tex;
        }
        if (tex) {
          e.mat.emissiveMap = tex;
          e.mat.map = tex;
          e.mat.emissive.setHex(0xffffff);
          e.mat.color.setHex(0xffffff);
          e.mat.emissiveIntensity = 0.72;
          e.mat.roughness = 0.85;
        } else {
          e.mat.emissive.set(targetHex);
          e.mat.color.set(targetHex);
        }
        e.mat.needsUpdate = true;
      }
      if (skirtObj) {
        skirtObj.visible = !st.hideSkirt;
      }
      if (rimLight) {
        rimLight.color.setHex(st.rim || preset.rimHex || 0xc4b5fd);
      }
    }

    // Reusable math temporaries (zero per-frame heap allocations)
    var tmpParentWorldQ = new THREE.Quaternion();
    var tmpDeltaWorldQ = new THREE.Quaternion();
    var tmpTargetWorldQ = new THREE.Quaternion();
    var tmpTargetLocalQ = new THREE.Quaternion();
    var tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
    var tmpVec = new THREE.Vector3();

    function applyWorldBoneDelta(name, pitchX, yawY, rollZ, alpha, order) {
      var b = rig.bones[name];
      var bwq = bindWorldQuats[name];
      if (!b || !b.parent || !bwq) return;
      b.parent.updateWorldMatrix(true, false);
      b.parent.getWorldQuaternion(tmpParentWorldQ);
      tmpEuler.set(pitchX, yawY, rollZ, order || 'XYZ');
      tmpDeltaWorldQ.setFromEuler(tmpEuler);
      tmpTargetWorldQ.copy(holder.quaternion).multiply(tmpDeltaWorldQ).multiply(bwq);
      tmpTargetLocalQ.copy(tmpParentWorldQ).invert().multiply(tmpTargetWorldQ);
      b.quaternion.slerp(tmpTargetLocalQ, alpha);
      b.updateMatrix();
    }

    function applyBoneDeltaSafe(name, px, py, pz, alpha, order) {
      if (rig.bones[name]) {
        applyWorldBoneDelta(name, px, py, pz, alpha, order);
      }
    }

    function resetStandingLegs(a, spread) {
      var sp = spread || 0.03;
      applyBoneDeltaSafe('L_UpperLeg', 0, 0, sp, a);
      applyBoneDeltaSafe('R_UpperLeg', 0, 0, -sp, a);
      applyBoneDeltaSafe('L_LowerLeg', 0.04, 0, 0, a);
      applyBoneDeltaSafe('R_LowerLeg', 0.04, 0, 0, a);
      applyBoneDeltaSafe('L_Foot', 0, 0, 0, a);
      applyBoneDeltaSafe('R_Foot', 0, 0, 0, a);
    }

    function applyHairAndSkirtSway(t, walkFactor, jumpFactor, isSleep) {
      var i, item, bwq, swayX, swayZ;
      var hairLen = rig.hairBones.length;
      var hairStride = isSleep ? 4 : (hairLen > 48 ? 3 : (hairLen > 24 ? 2 : 1));
      var hairOffset = frameCount % hairStride;
      var sleepBreath = 0.5 - 0.5 * Math.cos(t * 1.1);
      for (i = hairOffset; i < hairLen; i += hairStride) {
        item = rig.hairBones[i];
        bwq = hairBindWorldQuats[i];
        if (!item.obj.parent || !bwq) continue;
        swayX = isSleep
          ? (0.025 + sleepBreath * 0.012)
          : (Math.sin(t * 2.1 + item.phase) * 0.048 - walkFactor * 0.14 - jumpFactor * 0.22);
        swayZ = isSleep
          ? (0.015 + sleepBreath * 0.008)
          : (Math.cos(t * 1.7 + item.phase) * 0.042 + walkFactor * Math.sin(t * 7.2) * 0.05);
        item.obj.parent.updateWorldMatrix(true, false);
        item.obj.parent.getWorldQuaternion(tmpParentWorldQ);
        tmpDeltaWorldQ.setFromEuler(tmpEuler.set(swayX, 0, swayZ, 'YXZ'));
        tmpTargetWorldQ.copy(holder.quaternion).multiply(tmpDeltaWorldQ).multiply(bwq);
        tmpTargetLocalQ.copy(tmpParentWorldQ).invert().multiply(tmpTargetWorldQ);
        item.obj.quaternion.slerp(tmpTargetLocalQ, isSleep ? 0.14 : 0.22);
      }

      for (i = 0; i < rig.skirtBones.length; i++) {
        item = rig.skirtBones[i];
        bwq = skirtBindWorldQuats[i];
        if (!item.obj.parent || !bwq) continue;
        var flare = isSleep ? (0.34 + sleepBreath * 0.018) : (walkFactor * 0.22 + jumpFactor * 0.35);
        swayX = item.kind === 'front' ? -flare - Math.abs(Math.sin(t * 7.2)) * walkFactor * 0.18
          : (item.kind === 'back' ? flare : Math.sin(t * 2.4 + item.phase) * 0.04);
        swayZ = item.kind === 'side' ? item.side * (flare + 0.08 + Math.sin(t * 2.4 + item.phase) * 0.04) : 0;
        item.obj.parent.updateWorldMatrix(true, false);
        item.obj.parent.getWorldQuaternion(tmpParentWorldQ);
        tmpDeltaWorldQ.setFromEuler(tmpEuler.set(swayX, 0, swayZ, 'YXZ'));
        tmpTargetWorldQ.copy(holder.quaternion).multiply(tmpDeltaWorldQ).multiply(bwq);
        tmpTargetLocalQ.copy(tmpParentWorldQ).invert().multiply(tmpTargetWorldQ);
        item.obj.quaternion.slerp(tmpTargetLocalQ, 0.22);
      }
    }

    function applyFingers(side, curlAmount, alpha) {
      var list = rig.fingerBones[side];
      var rests = fingerBindLocalQuats[side];
      for (var i = 0; i < list.length; i++) {
        var entry = list[i];
        var amt = entry.isThumb ? curlAmount * 0.55 : curlAmount;
        var dir = side === 'L' ? 1 : -1;
        tmpEuler.set(0, 0, dir * amt, 'XYZ');
        tmpTargetLocalQ.copy(rests[i]).multiply(tmpDeltaWorldQ.setFromEuler(tmpEuler));
        entry.obj.quaternion.slerp(tmpTargetLocalQ, alpha);
      }
    }

    function applyMorphTargets(mOpen, vType, blinkL, blinkR, expr) {
      if (!morphMeshes.length) return;
      for (var i = 0; i < morphMeshes.length; i++) {
        var entry = morphMeshes[i];
        var inf = entry.mesh.morphTargetInfluences;
        if (!inf) continue;
        for (var k = 0; k < entry.keys.length; k++) {
          inf[entry.keys[k]] = 0;
        }
        var setW = function (group, w) {
          var idxs = entry.map[group];
          if (!idxs) return;
          for (var j = 0; j < idxs.length; j++) inf[idxs[j]] = w;
        };
        if (mOpen > 0.02) {
          if (vType === 2) setW('ou', mOpen);
          else if (vType === 3) setW('ih', mOpen);
          else setW('aa', mOpen);
        }
        if (blinkL > 0.02 && blinkR > 0.02 && Math.abs(blinkL - blinkR) < 0.05) {
          setW('blink', blinkL);
        } else {
          if (blinkL > 0.02) setW('blinkL', blinkL);
          if (blinkR > 0.02) setW('blinkR', blinkR);
        }
        if (expr === 'happy' || expr === 'love') setW('joy', 0.72);
        else if (expr === 'caring') setW('sorrow', 0.35);
        else if (expr === 'surprised') setW('surprised', 0.85);
      }
    }

    var loader = new THREE.GLTFLoader();
    loader.load(
      opts.modelUrl,
      function (gltf) {
        if (disposed) return;
        modelRoot = gltf.scene;

        modelRoot.traverse(function (node) {
          if (!node.isMesh) return;
          node.frustumCulled = false;

          // Collect VRM / glTF morph target dictionaries if present on custom models
          if (node.morphTargetDictionary && node.morphTargetInfluences) {
            var dict = node.morphTargetDictionary;
            var map = {};
            var allKeys = [];
            for (var gk in VRM_EXPRESSION_MAP) {
              if (!VRM_EXPRESSION_MAP.hasOwnProperty(gk)) continue;
              var aliases = VRM_EXPRESSION_MAP[gk];
              for (var dk in dict) {
                if (!dict.hasOwnProperty(dk)) continue;
                var lower = dk.toLowerCase();
                for (var ai = 0; ai < aliases.length; ai++) {
                  var alias = aliases[ai];
                  var matched = lower === alias
                    || lower.slice(-alias.length - 1) === '_' + alias
                    || lower.slice(-alias.length - 1) === '.' + alias
                    || (alias.length >= 4 && lower.indexOf(alias) !== -1);
                  if (matched && gk === 'blink' && (lower.slice(-2) === '_l' || lower.slice(-2) === '_r')) {
                    matched = false;
                  }
                  if (matched) {
                    if (!map[gk]) map[gk] = [];
                    map[gk].push(dict[dk]);
                    if (allKeys.indexOf(dict[dk]) === -1) allKeys.push(dict[dk]);
                    break;
                  }
                }
              }
            }
            if (allKeys.length > 0) morphMeshes.push({ mesh: node, map: map, keys: allKeys });
          }

          var mats = Array.isArray(node.material) ? node.material : [node.material];
          for (var i = 0; i < mats.length; i++) {
            var m = mats[i];
            if (!m) continue;
            var origEmissive = m.emissiveMap || null;
            applyBaseAnimeMaterial(m);

            var nm = m.name || '';
            if (!isCustomModel && nm.indexOf('Hair_00_HAIR') !== -1) {
              hairMats.push(m);
              if (node.geometry && node.geometry.attributes && node.geometry.attributes.position && node.geometry.attributes.position.count < 120) {
                ahogeObj = node;
              }
            } else if (!isCustomModel && nm.indexOf('EyeIris') !== -1) {
              irisMats.push(m);
            } else if (!isCustomModel && (nm.indexOf('Face_00_SKIN') !== -1 || nm.indexOf('Body_00_SKIN') !== -1)) {
              skinMats.push(m);
            } else if (!isCustomModel && (nm.indexOf('FaceBrow') !== -1 || nm.indexOf('FaceEyelash') !== -1)) {
              browMats.push(m);
            } else if (!isCustomModel && nm.indexOf('Tops_01_CLOTH.001') !== -1) {
              clothEntries.push({ mat: m, slot: 'trim', origEmissiveMap: origEmissive });
            } else if (!isCustomModel && nm.indexOf('Tops_01_CLOTH.002') !== -1) {
              clothEntries.push({ mat: m, slot: 'top', origEmissiveMap: origEmissive });
            } else if (!isCustomModel && nm.indexOf('Tops_01_CLOTH.003') !== -1) {
              clothEntries.push({ mat: m, slot: 'skirt', origEmissiveMap: origEmissive });
              skirtObj = node;
            }

            if (nm.indexOf('FaceMouth') !== -1 && !mouthMesh && node.geometry && node.geometry.attributes && node.geometry.attributes.position) {
              node.geometry.computeBoundingBox();
              var mb = node.geometry.boundingBox;
              var mPos = node.geometry.attributes.position;
              if (mb && mPos) {
                var mc = new THREE.Vector3();
                mb.getCenter(mc);
                // Anchor upper lip near top 35% so jaw/lower lip opens downward cleanly
                mouthMesh = {
                  attr: mPos,
                  orig: new Float32Array(mPos.array),
                  cx: mc.x,
                  cy: mc.y,
                  hingeY: mb.min.y + (mb.max.y - mb.min.y) * 0.62,
                  lastSx: 1,
                  lastOpen: -1,
                  lastVis: -1,
                };
              }
            }

            if (nm.indexOf('FaceBrow') !== -1 && !browMesh && node.geometry && node.geometry.attributes && node.geometry.attributes.position) {
              node.geometry.computeBoundingBox();
              var bb = node.geometry.boundingBox;
              var bPos = node.geometry.attributes.position;
              if (bb && bPos) {
                var bc = new THREE.Vector3();
                bb.getCenter(bc);
                browMesh = {
                  attr: bPos,
                  orig: new Float32Array(bPos.array),
                  cx: bc.x,
                  cy: bc.y,
                  lastExpr: '',
                };
              }
            }

            // Include ALL eye layers (EyeIris, EyeWhite, EyeHighlight, FaceEyelash, FaceEyeline, EyeExtra)
            // so blinking & winking close the FULL eye cleanly with zero floating eyelid lines!
            if ((
              nm.indexOf('EyeIris') !== -1 ||
              nm.indexOf('EyeWhite') !== -1 ||
              nm.indexOf('EyeHighlight') !== -1 ||
              nm.indexOf('FaceEyelash') !== -1 ||
              nm.indexOf('FaceEyeline') !== -1 ||
              nm.indexOf('EyeExtra') !== -1
            ) && node.geometry && node.geometry.attributes && node.geometry.attributes.position) {
              node.geometry.computeBoundingBox();
              var eb = node.geometry.boundingBox;
              var ePos = node.geometry.attributes.position;
              if (eb && ePos) {
                var ec = new THREE.Vector3();
                eb.getCenter(ec);
                eyeMeshes.push({
                  attr: ePos,
                  orig: new Float32Array(ePos.array),
                  cx: ec.x,
                  cy: eb.min.y + (eb.max.y - eb.min.y) * 0.42,
                  closeY: eb.min.y + (eb.max.y - eb.min.y) * 0.28,
                  isLine: nm.indexOf('FaceEyeline') !== -1 || nm.indexOf('FaceEyelash') !== -1,
                  lastSL: -1,
                  lastSR: -1,
                });
              }
            }
          }
        });

        // Fit character height cleanly to ~1.58 world units standing on y = 0
        var box = new THREE.Box3().setFromObject(modelRoot);
        var bSize = new THREE.Vector3();
        var bCenter = new THREE.Vector3();
        box.getSize(bSize);
        box.getCenter(bCenter);
        modelScale = bSize.y > 0.001 ? 1.58 / bSize.y : 1;
        modelRoot.scale.setScalar(modelScale);
        modelRoot.position.set(-bCenter.x * modelScale, -box.min.y * modelScale, -bCenter.z * modelScale);

        // Frame the complete standing character (head through feet), not a portrait crop.
        // Fit both vertical and horizontal bounds so narrow Android screens do not clip hands/hair.
        if (fullBody) {
          cameraFitHeight = bSize.y * modelScale;
          cameraFitWidth = bSize.x * modelScale;
          cameraLookY = cameraFitHeight * 0.50;
          fitFullBodyCamera();
        }

        holder.add(modelRoot);
        holder.updateMatrixWorld(true);

        rig = collectSkeletonRig(modelRoot);
        armsAreTPose = detectArmTPose(rig.bones);

        for (var k = 0; k < SOLVE_ORDER.length; k++) {
          var key = SOLVE_ORDER[k];
          if (rig.bones[key]) {
            var wq = new THREE.Quaternion();
            rig.bones[key].getWorldQuaternion(wq);
            bindWorldQuats[key] = wq;
          }
        }
        for (var h = 0; h < rig.hairBones.length; h++) {
          var hwq = new THREE.Quaternion();
          rig.hairBones[h].obj.getWorldQuaternion(hwq);
          hairBindWorldQuats.push(hwq);
        }
        for (var s = 0; s < rig.skirtBones.length; s++) {
          var swq = new THREE.Quaternion();
          rig.skirtBones[s].obj.getWorldQuaternion(swq);
          skirtBindWorldQuats.push(swq);
        }
        ['L', 'R'].forEach(function (side) {
          for (var f = 0; f < rig.fingerBones[side].length; f++) {
            fingerBindLocalQuats[side].push(rig.fingerBones[side][f].obj.quaternion.clone());
          }
        });
        if (rig.bones.Hips) {
          restHipsY = rig.bones.Hips.position.y;
        }

        // Parent props & 3D character accessories directly onto bones
        var scaleInv = modelScale > 0.001 ? 1 / modelScale : 1;
        if (rig.bones.R_Hand) {
          attachPropToBone(gunProp, rig.bones.R_Hand, new THREE.Vector3(0.0, -0.02, 0.06), scaleInv);
          attachPropToBone(broomProp, rig.bones.R_Hand, new THREE.Vector3(0.0, 0.0, 0.02), scaleInv);
        }
        if (rig.bones.Chest) {
          attachPropToBone(bookProp, rig.bones.Chest, new THREE.Vector3(0.0, 0.04, 0.30), scaleInv);
          bookProp.rotation.x = -0.52;
        }
        if (!isCustomModel && rig.bones.Head) {
          attachPropToBone(roseAcc, rig.bones.Head, new THREE.Vector3(0.088, 0.145, 0.055), scaleInv);
          attachPropToBone(ribbonAcc, rig.bones.Head, new THREE.Vector3(-0.075, 0.175, -0.015), scaleInv);
          attachPropToBone(headsetAcc, rig.bones.Head, new THREE.Vector3(0.095, 0.058, 0.012), scaleInv);

          // Soft 3D anime cheek blush decals moving with the Head bone
          var blushTex = trackTexture(createBlushSpriteTexture());
          if (blushTex) {
            [-0.046, 0.046].forEach(function (bx) {
              var bMat = new THREE.SpriteMaterial({ map: blushTex, transparent: true, opacity: 0.15, depthWrite: false });
              var sp = new THREE.Sprite(bMat);
              sp.position.set(bx, 0.026, 0.104);
              sp.scale.set(0.044, 0.024, 1);
              blushGroup.add(sp);
              blushSprites.push(sp);
            });
            attachPropToBone(blushGroup, rig.bones.Head, new THREE.Vector3(0, 0, 0), scaleInv);
          }
        }
        if (!isCustomModel && rig.bones.Chest) {
          attachPropToBone(orbAcc, rig.bones.Chest, new THREE.Vector3(-0.22, 0.34, 0.06), scaleInv);
        }

        if (!isCustomModel) {
          applyCharacterLook(currentCharacterId);
        }

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(modelRoot);
          mixer.clipAction(gltf.animations[0]).play();
        }

        if (opts && opts.onLoad) opts.onLoad();
        if (!isHidden) {
          if (reducedMotion) renderStaticOnce();
          else scheduleLoop();
        }
      },
      undefined,
      function (err) {
        if (!disposed && opts && opts.onError) opts.onError(err);
      }
    );

    function renderFrame(dt, snap) {
      if (disposed) return;
      frameCount += 1;
      elapsed += dt;

      if (mixer) {
        mixer.update(dt);
      }

      var hasBones = !!(rig.bones.Hips || rig.bones.Head || rig.bones.L_UpperArm);

      if (action === 'walk') {
        targetYaw = facing === 1 ? 0.92 : -0.92;
      } else if (action === 'laser_toy') {
        targetYaw = facing === 1 ? 1.05 : -1.05;
      } else if (videoCallMode) {
        // Gentle subtle face turn toward viewer during video call
        targetYaw = gazeX * 0.14;
      } else {
        targetYaw = facing === 1 ? 0.14 : -0.14;
      }
      currentYaw = snap ? targetYaw : (currentYaw + (targetYaw - currentYaw) * Math.min(1, dt * 5.2));
      holder.rotation.y = currentYaw;
      var gazeEase = snap ? 1 : Math.min(1, dt * 4.8);
      gazeX += (targetGazeX - gazeX) * gazeEase;
      gazeY += (targetGazeY - gazeY) * gazeEase;
      camera.position.x = cameraBaseX + gazeX * 0.045;
      camera.position.y = cameraBaseY + gazeY * 0.025;
      camera.lookAt(gazeX * 0.022, cameraLookY + gazeY * 0.022, 0);
      holder.updateMatrixWorld(true);

      bookProp.visible = action === 'read_book';
      gunProp.visible = action === 'laser_toy';
      broomProp.visible = action === 'cute_work';

      // Animate floating dark-magic orb (Yumiella)
      if (orbAcc.visible) {
        orbAcc.position.y = Math.sin(elapsed * 2.4) * 0.024;
        if (orbAcc.userData.ring) {
          orbAcc.userData.ring.rotation.z = elapsed * 1.4;
        }
      }

      var a = snap ? 1 : Math.min(1, dt * 7.8);
      var t = elapsed;
      var armDrop = armsAreTPose ? 1.24 : 0.12;
      var sleepBreathCurve = 0.5 - 0.5 * Math.cos(t * 1.1);
      var sleepBreathSigned = (sleepBreathCurve - 0.5) * 2;
      var talkingActive = isSpeaking || lipLevel > 0.08;

      if (hasBones && !mixer) {
        var breathe = Math.sin(t * 2.2);
        var walkPhase = t * 7.2;
        var walkSin = Math.sin(walkPhase);
        var walkFactor = 0;
        var jumpFactor = 0;
        var isSleep = false;

        if (action === 'walk') {
          walkFactor = 1;
          applyBoneDeltaSafe('Hips', 0.04, walkSin * 0.12, walkSin * 0.04, a);
          applyBoneDeltaSafe('Spine', 0.05, -walkSin * 0.08, -walkSin * 0.03, a);
          applyBoneDeltaSafe('Chest', 0.03, -walkSin * 0.1, 0, a);
          applyBoneDeltaSafe('Neck', -0.02, 0, 0, a);
          applyBoneDeltaSafe('Head', -0.04, walkSin * 0.06 + gazeX * 0.2, 0, a);
          applyBoneDeltaSafe('L_Shoulder', 0, 0, -0.05, a);
          applyBoneDeltaSafe('R_Shoulder', 0, 0, 0.05, a);
          applyBoneDeltaSafe('L_UpperArm', walkSin * 0.48, 0, -armDrop + 0.08, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -walkSin * 0.48, 0, armDrop - 0.08, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.25 - Math.max(0, -walkSin) * 0.35, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.25 - Math.max(0, walkSin) * 0.35, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('L_Hand', 0, 0, 0, a);
          applyBoneDeltaSafe('R_Hand', 0, 0, 0, a);
          applyBoneDeltaSafe('L_UpperLeg', -walkSin * 0.55, 0, 0.02, a);
          applyBoneDeltaSafe('R_UpperLeg', walkSin * 0.55, 0, -0.02, a);
          applyBoneDeltaSafe('L_LowerLeg', Math.max(0, -walkSin) * 0.65 + 0.08, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', Math.max(0, walkSin) * 0.65 + 0.08, 0, 0, a);
          applyBoneDeltaSafe('L_Foot', walkSin * 0.22, 0, 0, a);
          applyBoneDeltaSafe('R_Foot', -walkSin * 0.22, 0, 0, a);
          applyFingers('L', 0.22, a);
          applyFingers('R', 0.22, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY + Math.abs(walkSin) * 0.032;
          holder.position.y = 0;
        } else if (action === 'sleep') {
          isSleep = true;
          applyBoneDeltaSafe('Hips', 0.18, 0, 0.05, a);
          applyBoneDeltaSafe('Spine', 0.24 + sleepBreathSigned * 0.032, 0, 0.05, a);
          applyBoneDeltaSafe('Chest', 0.18 + sleepBreathSigned * 0.042, 0, 0, a);
          applyBoneDeltaSafe('Neck', 0.14 + sleepBreathSigned * 0.012, 0, 0.08, a);
          applyBoneDeltaSafe('Head', 0.26 + sleepBreathSigned * 0.036, -0.1, 0.18, a);
          applyBoneDeltaSafe('L_UpperArm', -0.58, 0, -armDrop + 0.18 + sleepBreathSigned * 0.012, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.58, 0, armDrop - 0.18 - sleepBreathSigned * 0.012, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.55, 0.25, 0, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.55, -0.25, 0, a, 'XYZ');
          applyBoneDeltaSafe('L_UpperLeg', -1.25, 0.1, 0.08, a);
          applyBoneDeltaSafe('R_UpperLeg', -1.25, -0.1, -0.08, a);
          applyBoneDeltaSafe('L_LowerLeg', 1.55, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 1.55, 0, 0, a);
          applyBoneDeltaSafe('L_Foot', 0.28, 0, 0, a);
          applyBoneDeltaSafe('R_Foot', 0.28, 0, 0, a);
          applyFingers('L', 0.4, a);
          applyFingers('R', 0.4, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY + sleepBreathCurve * 0.008;
          holder.position.y = -0.34 + sleepBreathCurve * 0.014;
        } else if (action === 'jump') {
          jumpFactor = 1;
          var jWave = Math.sin(t * 5.2);
          applyBoneDeltaSafe('Hips', -0.06, 0, Math.sin(t * 2.6) * 0.06, a);
          applyBoneDeltaSafe('Spine', -0.08, 0, 0, a);
          applyBoneDeltaSafe('Chest', -0.06, 0, 0, a);
          applyBoneDeltaSafe('Head', -0.12, gazeX * 0.15, Math.sin(t * 2.6) * 0.08, a);
          applyBoneDeltaSafe('L_UpperArm', 0, -0.22, 0.72, a, 'YXZ');
          applyBoneDeltaSafe('R_UpperArm', 0, 0.22, -0.72, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', 0, -0.15, 1.15, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 0.15, -1.15, a, 'YXZ');
          applyBoneDeltaSafe('L_UpperLeg', -0.58, 0, 0.08, a);
          applyBoneDeltaSafe('R_UpperLeg', -0.45, 0, -0.08, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.92, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.78, 0, 0, a);
          applyBoneDeltaSafe('L_Foot', 0.35, 0, 0, a);
          applyBoneDeltaSafe('R_Foot', 0.35, 0, 0, a);
          applyFingers('L', 0.0, a);
          applyFingers('R', 0.0, a);
          holder.position.y = Math.max(0, jWave * 0.12);
        } else if (action === 'wave') {
          // Right elbow lifted beside shoulder, forearm & open fingers waving warmly near face!
          var wSwing = Math.sin(t * 6.2);
          applyBoneDeltaSafe('Hips', 0, 0.04, Math.sin(t * 1.4) * 0.025, a);
          applyBoneDeltaSafe('Spine', 0.02 + breathe * 0.02, 0, -0.03, a);
          applyBoneDeltaSafe('Chest', 0.02 + breathe * 0.025, -0.04, -0.02, a);
          applyBoneDeltaSafe('Neck', -0.02, 0, 0.04, a);
          applyBoneDeltaSafe('Head', -0.03 + gazeY * 0.12, gazeX * 0.18, 0.08 + wSwing * 0.03, a);
          applyBoneDeltaSafe('L_Shoulder', 0, 0, -0.04, a);
          applyBoneDeltaSafe('R_Shoulder', 0, 0, -0.08, a);
          applyBoneDeltaSafe('R_UpperArm', 0, 0.30, -0.32 + wSwing * 0.05, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 0.25, -1.44 + wSwing * 0.28, a, 'YXZ');
          applyBoneDeltaSafe('R_Hand', 0, 0, wSwing * 0.20, a);
          applyBoneDeltaSafe('L_UpperArm', -0.04, 0, -armDrop + breathe * 0.02, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.18, -0.30, -armDrop, a, 'YXZ');
          applyBoneDeltaSafe('L_Hand', 0, 0, 0, a);
          resetStandingLegs(a, 0.03);
          applyFingers('R', 0.02, a);
          applyFingers('L', 0.16, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'flying_kiss') {
          // Two-beat cycle: bring right fingertips right to lips -> gently blow kiss outward!
          var kCycle = (t % 2.6) / 2.6;
          var blowPhase = kCycle < 0.45 ? 0 : Math.min(1, (kCycle - 0.45) / 0.35);
          var ease = blowPhase * blowPhase * (3 - 2 * blowPhase);
          applyBoneDeltaSafe('Hips', 0, -0.06, -0.03 + Math.sin(t * 2.2) * 0.02, a);
          applyBoneDeltaSafe('Spine', 0.04, 0.06, 0.03, a);
          applyBoneDeltaSafe('Chest', 0.04, 0.06, 0, a);
          applyBoneDeltaSafe('Neck', 0.02, -0.04, -0.05, a);
          applyBoneDeltaSafe('Head', 0.05 - ease * 0.05, -0.08 + gazeX * 0.12, -0.10 + ease * 0.05, a);
          applyBoneDeltaSafe('R_Shoulder', 0, 0, -0.05, a);
          applyBoneDeltaSafe('R_UpperArm', 0, 1.02 + ease * 0.18, 0.35 - ease * 0.38, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 2.48 - ease * 0.90, -0.92 + ease * 0.72, a, 'YXZ');
          applyBoneDeltaSafe('R_Hand', -0.14 * (1 - ease), 0, -0.12 * ease, a);
          applyBoneDeltaSafe('L_UpperArm', -0.04, 0, -armDrop + 0.04, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.18, -0.35, -armDrop, a, 'YXZ');
          resetStandingLegs(a, 0.04);
          applyFingers('R', 0.25 * (1 - ease), a);
          applyFingers('L', 0.16, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'think') {
          // Right hand gently resting near chin, left arm tucked supporting right elbow
          var thSway = Math.sin(t * 1.5);
          applyBoneDeltaSafe('Hips', 0, -0.05, 0.015 * thSway, a);
          applyBoneDeltaSafe('Spine', 0.03 + breathe * 0.015, 0.04, 0.02, a);
          applyBoneDeltaSafe('Chest', 0.03, 0.04, 0, a);
          applyBoneDeltaSafe('Neck', -0.02, 0.05, -0.05, a);
          applyBoneDeltaSafe('Head', -0.04 + gazeY * 0.10, 0.10 + gazeX * 0.14, -0.14 + thSway * 0.03, a);
          applyBoneDeltaSafe('R_UpperArm', 0, 1.05, 0.56, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 2.52, -0.82, a, 'YXZ');
          applyBoneDeltaSafe('R_Hand', 0, 0, 0.1, a);
          applyBoneDeltaSafe('L_UpperArm', 0, -0.68, -0.98, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', 0, -2.55, 0.14, a, 'YXZ');
          resetStandingLegs(a, 0.03);
          applyFingers('R', 0.58, a);
          applyFingers('L', 0.30, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'cheer') {
          var cBounce = Math.abs(Math.sin(t * 5.2));
          var cWave = Math.sin(t * 5.2);
          applyBoneDeltaSafe('Hips', -0.03, 0, cWave * 0.04, a);
          applyBoneDeltaSafe('Spine', -0.04, 0, 0, a);
          applyBoneDeltaSafe('Chest', -0.03, 0, 0, a);
          applyBoneDeltaSafe('Head', -0.08 + gazeY * 0.10, gazeX * 0.16, cWave * 0.07, a);
          applyBoneDeltaSafe('L_UpperArm', 0, -0.25, 0.72 + cBounce * 0.14, a, 'YXZ');
          applyBoneDeltaSafe('R_UpperArm', 0, 0.25, -0.72 - cBounce * 0.14, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', 0, -0.15, 1.18 + cWave * 0.18, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 0.15, -1.18 + cWave * 0.18, a, 'YXZ');
          resetStandingLegs(a, 0.05);
          applyFingers('L', 0.02, a);
          applyFingers('R', 0.02, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = cBounce * (videoCallMode ? 0.02 : 0.04);
        } else if (action === 'shy' || action === 'shy_blush') {
          var shySway = Math.sin(t * 1.9);
          applyBoneDeltaSafe('Hips', 0.02, shySway * 0.06, shySway * 0.02, a);
          applyBoneDeltaSafe('Spine', 0.05, 0, shySway * 0.025, a);
          applyBoneDeltaSafe('Chest', 0.04, 0, 0, a);
          applyBoneDeltaSafe('Neck', 0.06, -0.05, 0.06, a);
          applyBoneDeltaSafe('Head', 0.10 + gazeY * 0.08, -0.14 + shySway * 0.06, 0.15, a);
          applyBoneDeltaSafe('L_Shoulder', 0, 0.08, 0.06, a);
          applyBoneDeltaSafe('R_Shoulder', 0, -0.08, -0.06, a);
          applyBoneDeltaSafe('L_UpperArm', 0, -0.92, -0.58, a, 'YXZ');
          applyBoneDeltaSafe('R_UpperArm', 0, 0.92, 0.58, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', 0, -2.42, 0.88 + shySway * 0.06, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 2.42, -0.88 - shySway * 0.06, a, 'YXZ');
          resetStandingLegs(a, 0.015);
          applyFingers('L', 0.25, a);
          applyFingers('R', 0.25, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'read_book') {
          applyBoneDeltaSafe('Hips', 0, 0, 0, a);
          applyBoneDeltaSafe('Spine', 0.10, 0, 0, a);
          applyBoneDeltaSafe('Chest', 0.07 + breathe * 0.02, 0, 0, a);
          applyBoneDeltaSafe('Head', 0.26, Math.sin(t * 1.4) * 0.1, 0, a);
          applyBoneDeltaSafe('L_UpperArm', 0, -0.95, -0.92, a, 'YXZ');
          applyBoneDeltaSafe('R_UpperArm', 0, 0.95, 0.92, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', 0, -1.95, 0.16, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 1.95, -0.16, a, 'YXZ');
          resetStandingLegs(a, 0.03);
          applyFingers('L', 0.65, a);
          applyFingers('R', 0.65, a);
          bookProp.rotation.z = Math.sin(t * 1.5) * 0.04;
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'laser_toy') {
          var recoil = Math.sin(t * 14) * 0.05;
          applyBoneDeltaSafe('Hips', 0.02, -0.14, 0, a);
          applyBoneDeltaSafe('Spine', 0.04, -0.1, 0, a);
          applyBoneDeltaSafe('Chest', 0.04, -0.12, 0, a);
          applyBoneDeltaSafe('Head', -0.02, 0.18 + gazeX * 0.12, 0, a);
          applyBoneDeltaSafe('R_UpperArm', 0, 1.45, 0.08 + recoil, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 1.45, 0.08 + recoil * 0.5, a, 'YXZ');
          applyBoneDeltaSafe('R_Hand', 0, 0, 0, a);
          applyBoneDeltaSafe('L_UpperArm', -0.35, 0, -armDrop + 0.18, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.58, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('L_UpperLeg', -0.16, 0, 0.08, a);
          applyBoneDeltaSafe('R_UpperLeg', 0.18, 0, -0.08, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.22, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.12, 0, 0, a);
          applyFingers('R', 0.88, a);
          applyFingers('L', 0.25, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'cute_work') {
          var sweep = Math.sin(t * 4.4);
          applyBoneDeltaSafe('Hips', 0.05, sweep * 0.16, 0, a);
          applyBoneDeltaSafe('Spine', 0.12, sweep * 0.14, 0, a);
          applyBoneDeltaSafe('Chest', 0.06, sweep * 0.14, 0, a);
          applyBoneDeltaSafe('Head', 0.16, sweep * 0.08, Math.sin(t * 2.2) * 0.05, a);
          applyBoneDeltaSafe('L_UpperArm', 0, -1.1 + sweep * 0.18, -0.38, a, 'YXZ');
          applyBoneDeltaSafe('R_UpperArm', 0, 1.1 + sweep * 0.18, 0.65, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', 0, -1.35, -0.2, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 1.2, 0.45, a, 'YXZ');
          resetStandingLegs(a, 0.04);
          applyFingers('L', 0.85, a);
          applyFingers('R', 0.9, a);
          broomProp.rotation.z = 0.22 + sweep * 0.24;
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'talk') {
          var talkWave = talkingActive ? Math.sin(t * 3.1) : 0;
          var talkLift = talkingActive ? (0.5 + 0.5 * Math.sin(t * 2.4)) : 0;
          var speechAmount = Math.max(0, Math.min(1, lipLevel));
          var speechBeat = Math.max(0, Math.sin(t * 2.4 + 0.35)) * speechAmount;
          var speechSideBeat = Math.max(0, Math.sin(t * 1.55 - 0.5)) * speechAmount;
          applyBoneDeltaSafe('Hips', 0.008, Math.sin(t * 0.7) * 0.018, 0, a);
          applyBoneDeltaSafe('Spine', breathe * 0.018, 0, 0, a);
          applyBoneDeltaSafe('Chest', breathe * 0.024, talkWave * 0.035, 0, a);
          applyBoneDeltaSafe('Neck', Math.sin(t * 1.8) * 0.014, 0, 0, a);
          applyBoneDeltaSafe(
            'Head',
            breathe * 0.016 + speechAmount * 0.024 + Math.sin(t * 3.2) * 0.018 * speechAmount + gazeY * 0.14,
            gazeX * 0.18 + talkWave * 0.04,
            Math.sin(t * 0.95) * 0.035,
            a
          );
          if (videoCallMode && talkingActive) {
            applyBoneDeltaSafe('R_UpperArm', 0, 0.72 + talkWave * 0.12, 0.85 - talkLift * 0.16, a, 'YXZ');
            applyBoneDeltaSafe('R_LowerArm', 0, 1.78 - talkLift * 0.28, -0.32 + talkWave * 0.16, a, 'YXZ');
            applyBoneDeltaSafe('L_UpperArm', 0, -0.58 - talkWave * 0.10, -1.02 + talkLift * 0.14, a, 'YXZ');
            applyBoneDeltaSafe('L_LowerArm', 0, -1.55 + talkLift * 0.20, 0.24 - talkWave * 0.12, a, 'YXZ');
            applyFingers('R', 0.12, a);
            applyFingers('L', 0.14, a);
          } else {
            applyBoneDeltaSafe('L_UpperArm', -0.06 - speechSideBeat * 0.08, 0.02, -armDrop + 0.07, a, 'XYZ');
            applyBoneDeltaSafe('R_UpperArm', -0.07 - speechBeat * 0.11, -speechBeat * 0.06, armDrop - 0.08 - speechBeat * 0.05, a, 'XYZ');
            applyBoneDeltaSafe('L_LowerArm', -0.22 - speechSideBeat * 0.08, 0, 0, a, 'XYZ');
            applyBoneDeltaSafe('R_LowerArm', -0.22 - speechBeat * 0.12, 0, 0, a, 'XYZ');
            applyFingers('L', 0.18, a);
            applyFingers('R', 0.14 + speechBeat * 0.12, a);
          }
          resetStandingLegs(a, 0.025);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else if (action === 'listen') {
          var listenNod = Math.sin(t * 1.25);
          applyBoneDeltaSafe('Hips', 0, Math.sin(t * 0.55) * 0.012, 0, a);
          applyBoneDeltaSafe('Spine', breathe * 0.018, 0, 0, a);
          applyBoneDeltaSafe('Chest', breathe * 0.022, 0, 0, a);
          applyBoneDeltaSafe('Neck', 0.018 + listenNod * 0.018, 0, 0, a);
          applyBoneDeltaSafe('Head', 0.025 + listenNod * 0.028 + gazeY * 0.14, gazeX * 0.18, gazeY * 0.04, a);
          applyBoneDeltaSafe('L_UpperArm', -0.06, 0, -armDrop + 0.06, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.06, 0, armDrop - 0.06, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.18, -0.30, -armDrop, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', -0.18, 0.30, armDrop, a, 'YXZ');
          applyFingers('L', 0.18, a);
          applyFingers('R', 0.18, a);
          resetStandingLegs(a, 0.025);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        } else {
          // smile / nod / natural conversational idle
          var isNod = action === 'nod';
          var nodAmt = isNod ? Math.sin(t * 4.2) * 0.10 : 0;
          var idleTalkWave = talkingActive ? Math.sin(t * 3.1) : 0;
          var idleTalkLift = talkingActive ? (0.5 + 0.5 * Math.sin(t * 2.4)) : 0;
          var sway = Math.sin(t * 1.15);

          applyBoneDeltaSafe('Hips', 0, sway * 0.035, Math.sin(t * 0.85) * 0.022, a);
          applyBoneDeltaSafe('Spine', breathe * 0.025, 0, -Math.sin(t * 0.85) * 0.018, a);
          applyBoneDeltaSafe('Chest', breathe * 0.032, idleTalkWave * 0.04, 0, a);
          applyBoneDeltaSafe('Neck', breathe * 0.015 + nodAmt * 0.45, 0, 0, a);
          applyBoneDeltaSafe(
            'Head',
            breathe * 0.025 + nodAmt + gazeY * 0.16 + lipLevel * 0.045 * Math.sin(t * 8.5),
            gazeX * 0.22 + Math.sin(t * 0.78) * 0.07 + idleTalkWave * 0.05,
            Math.sin(t * 1.05) * 0.055 + (isNod ? 0.04 : 0),
            a
          );
          if (talkingActive && videoCallMode) {
            applyBoneDeltaSafe('R_UpperArm', 0, 0.72 + idleTalkWave * 0.12, 0.85 - idleTalkLift * 0.16, a, 'YXZ');
            applyBoneDeltaSafe('R_LowerArm', 0, 1.78 - idleTalkLift * 0.28, -0.32 + idleTalkWave * 0.16, a, 'YXZ');
            applyBoneDeltaSafe('L_UpperArm', 0, -0.58 - idleTalkWave * 0.10, -1.02 + idleTalkLift * 0.14, a, 'YXZ');
            applyBoneDeltaSafe('L_LowerArm', 0, -1.55 + idleTalkLift * 0.20, 0.24 - idleTalkWave * 0.12, a, 'YXZ');
            applyFingers('R', 0.12, a);
            applyFingers('L', 0.14, a);
          } else {
            applyBoneDeltaSafe('L_UpperArm', -0.04, 0, -armDrop + breathe * 0.025, a, 'XYZ');
            applyBoneDeltaSafe('R_UpperArm', -0.04, 0, armDrop - breathe * 0.025, a, 'XYZ');
            applyBoneDeltaSafe('L_LowerArm', -0.18, -0.35, -armDrop, a, 'YXZ');
            applyBoneDeltaSafe('R_LowerArm', -0.18, 0.35, armDrop, a, 'YXZ');
            applyFingers('L', 0.18, a);
            applyFingers('R', 0.18, a);
          }
          resetStandingLegs(a, 0.025);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        }

        // Natural non-robotic blink cycle + wink/happy expressions
        if (blinkStartedAt < 0 && t >= nextBlinkAt) blinkStartedAt = t;
        var blinkAmt = 0;
        if (blinkStartedAt >= 0) {
          var blinkElapsed = t - blinkStartedAt;
          if (blinkElapsed < 0.075) {
            var blinkClose = blinkElapsed / 0.075;
            blinkAmt = blinkClose * blinkClose * (3 - 2 * blinkClose);
          } else if (blinkElapsed < 0.115) {
            blinkAmt = 1;
          } else if (blinkElapsed < 0.215) {
            var blinkOpen = (blinkElapsed - 0.115) / 0.10;
            blinkAmt = 1 - (blinkOpen * blinkOpen * (3 - 2 * blinkOpen));
          } else {
            blinkStartedAt = -1;
            nextBlinkAt = t + (Math.random() < 0.16 ? 0.42 : 2.8 + Math.random() * 2.1);
          }
        }

        var isKissLips = action === 'flying_kiss' && ((t % 2.6) / 2.6) < 0.45;
        var closeL = isSleep ? 0.94 : (expression === 'wink' || (expression === 'love' && isKissLips) ? 0.94 : blinkAmt);
        var closeR = isSleep ? 0.94 : blinkAmt;

        var mOpen = Math.max(0, Math.min(1, lipLevel));
        if (expression === 'surprised' && mOpen < 0.2) mOpen = 0.45;
        var vType = expression === 'surprised' ? 2 : lipViseme;

        // VRM/glTF morph target path (for imported .vrm/.glb models)
        if (morphMeshes.length > 0) {
          applyMorphTargets(mOpen, vType, closeL, closeR, expression);
        }

        // Bind-pose safe lower-jaw lip-sync on FaceMouth vertices (anchors upper lip cleanly!)
        if (mouthMesh && morphMeshes.length === 0) {
          var scaleX = vType === 2 ? (1 - mOpen * 0.26) : (vType === 3 ? (1 + mOpen * 0.20) : (1 + mOpen * 0.08));
          if (Math.abs(scaleX - mouthMesh.lastSx) > 0.015 || Math.abs(mOpen - mouthMesh.lastOpen) > 0.015 || vType !== mouthMesh.lastVis) {
            var mArr = mouthMesh.attr.array;
            var mOrig = mouthMesh.orig;
            var mCx = mouthMesh.cx;
            var mHinge = mouthMesh.hingeY;
            var dropAmt = mOpen * (vType === 2 ? 0.022 : vType === 3 ? 0.014 : 0.024);
            for (var vi = 0; vi < mArr.length; vi += 3) {
              var oy = mOrig[vi + 1];
              mArr[vi] = mCx + (mOrig[vi] - mCx) * scaleX;
              if (oy < mHinge) {
                var depth = Math.min(1, (mHinge - oy) / 0.012);
                mArr[vi + 1] = oy - dropAmt * (0.45 + 0.55 * depth);
              } else {
                mArr[vi + 1] = oy + mOpen * 0.002;
              }
            }
            mouthMesh.attr.needsUpdate = true;
            mouthMesh.lastSx = scaleX;
            mouthMesh.lastOpen = mOpen;
            mouthMesh.lastVis = vType;
          }
        }

        // Full eye blink & wink (ALL layers including FaceEyeline & EyeExtra!)
        if (eyeMeshes.length > 0 && morphMeshes.length === 0) {
          var exprScale = expression === 'happy' ? 0.78 : (expression === 'surprised' ? 1.15 : (expression === 'shy' ? 0.88 : 1.0));
          var sL = Math.max(0.08, (1 - closeL * 0.90) * exprScale);
          var sR = Math.max(0.08, (1 - closeR * 0.90) * exprScale);
          for (var em = 0; em < eyeMeshes.length; em++) {
            var eEntry = eyeMeshes[em];
            if (Math.abs(sL - eEntry.lastSL) > 0.02 || Math.abs(sR - eEntry.lastSR) > 0.02) {
              var eArr = eEntry.attr.array;
              var eOrig = eEntry.orig;
              var pivot = eEntry.closeY;
              for (var ei = 0; ei < eArr.length; ei += 3) {
                var sUse = eOrig[ei] < eEntry.cx ? sL : sR;
                eArr[ei + 1] = pivot + (eOrig[ei + 1] - pivot) * sUse;
              }
              eEntry.attr.needsUpdate = true;
              eEntry.lastSL = sL;
              eEntry.lastSR = sR;
            }
          }
        }

        // Subtle eyebrow expression (FaceBrow)
        if (browMesh && morphMeshes.length === 0 && browMesh.lastExpr !== expression) {
          var bArr = browMesh.attr.array;
          var bOrig = browMesh.orig;
          for (var bi = 0; bi < bArr.length; bi += 3) {
            var isLeftSide = bOrig[bi] < browMesh.cx;
            var dy = 0;
            if (expression === 'surprised') dy = 0.008;
            else if (expression === 'happy' || expression === 'love') dy = 0.003;
            else if (expression === 'caring' || expression === 'shy') dy = 0.004 * (Math.abs(bOrig[bi] - browMesh.cx) < 0.045 ? 1 : -0.4);
            else if (expression === 'thinking') dy = isLeftSide ? 0.005 : -0.002;
            bArr[bi + 1] = bOrig[bi + 1] + dy;
          }
          browMesh.attr.needsUpdate = true;
          browMesh.lastExpr = expression;
        }

        // Smooth 3D cheek blush fade
        if (blushSprites.length > 0) {
          var desiredBlush = (action === 'shy' || action === 'shy_blush' || expression === 'shy')
            ? Math.max(blushTarget, 0.92)
            : (action === 'flying_kiss' || expression === 'love')
              ? Math.max(blushTarget, 0.78)
              : blushTarget;
          blushCurrent = snap ? desiredBlush : (blushCurrent + (desiredBlush - blushCurrent) * Math.min(1, dt * 5));
          for (var bsi = 0; bsi < blushSprites.length; bsi++) {
            blushSprites[bsi].material.opacity = Math.max(0, Math.min(0.95, blushCurrent * 0.72));
          }
        }

        // Subtle eye gaze tracking
        applyBoneDeltaSafe('L_Eye', gazeY * 0.12, gazeX * 0.18, 0, 0.25);
        applyBoneDeltaSafe('R_Eye', gazeY * 0.12, gazeX * 0.18, 0, 0.25);

        // Secondary hair & skirt spring sway
        applyHairAndSkirtSway(t, walkFactor, jumpFactor, isSleep);
      } else if (modelRoot && !mixer) {
        holder.position.y = action === 'sleep'
          ? (-0.06 + sleepBreathCurve * 0.015)
          : (Math.sin(t * 2.2) * 0.04);
      }

      renderer.render(scene, camera);
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function animate(now) {
      rafId = 0;
      if (disposed || isHidden || reducedMotion) return;
      var stamp = Number(now) || (Date.now ? Date.now() : 0);
      if (!lastRenderedAt || stamp - lastRenderedAt >= frameInterval) {
        var dt = Math.min(0.05, Math.max(0.001, clock.getDelta()));
        renderFrame(dt, false);
        lastRenderedAt = stamp;
      }
      scheduleLoop();
    }

    function scheduleLoop() {
      if (disposed || isHidden || reducedMotion || rafId) return;
      rafId = requestAnimationFrame(animate);
    }

    function renderStaticOnce() {
      if (disposed || isHidden) return;
      renderFrame(0.016, true);
    }

    function onVisibilityChange() {
      if (disposed || typeof document === 'undefined') return;
      isHidden = !!document.hidden;
      if (isHidden) {
        stopLoop();
      } else {
        clock.getDelta();
        if (reducedMotion) renderStaticOnce();
        else scheduleLoop();
      }
    }

    function onReducedMotionChange() {
      if (disposed) return;
      reducedMotion = forcedReducedMotion || !!(reducedMotionMq && reducedMotionMq.matches);
      if (reducedMotion) {
        stopLoop();
        renderStaticOnce();
      } else if (!isHidden) {
        clock.getDelta();
        scheduleLoop();
      }
    }

    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', onVisibilityChange, false);
    }
    if (reducedMotionMq) {
      if (reducedMotionMq.addEventListener) {
        reducedMotionMq.addEventListener('change', onReducedMotionChange, false);
      } else if (reducedMotionMq.addListener) {
        reducedMotionMq.addListener(onReducedMotionChange);
      }
    }

    if (!isHidden) {
      if (reducedMotion) renderStaticOnce();
      else scheduleLoop();
    }

    return {
      setAction: function (nextAction) {
        action = nextAction || 'smile';
        if (reducedMotion) renderStaticOnce();
      },
      setCharacter: function (charId) {
        applyCharacterLook(charId);
        if (reducedMotion) renderStaticOnce();
      },
      setOutfit: function (outfitId) {
        applyOutfitStyle(outfitId);
        if (reducedMotion) renderStaticOnce();
      },
      setLipSync: function (level, viseme) {
        lipLevel = Math.max(0, Math.min(1, Number(level) || 0));
        lipViseme = Number(viseme) || 0;
      },
      setExpression: function (expr) {
        expression = expr || 'neutral';
        if (reducedMotion) renderStaticOnce();
      },
      setBlush: function (amt) {
        blushTarget = Math.max(0, Math.min(1, Number(amt) || 0));
      },
      setSpeaking: function (flag) {
        isSpeaking = !!flag;
      },
      setFacing: function (nextFacing) {
        facing = nextFacing === -1 ? -1 : 1;
        if (reducedMotion) renderStaticOnce();
      },
      setGaze: function (gx, gy) {
        targetGazeX = Math.max(-1, Math.min(1, Number(gx) || 0));
        targetGazeY = Math.max(-1, Math.min(1, Number(gy) || 0));
        if (reducedMotion) renderStaticOnce();
      },
      setSleeping: function (sleepingFlag) {
        if (sleepingFlag) action = 'sleep';
        else if (action === 'sleep') action = 'smile';
        if (reducedMotion) renderStaticOnce();
      },
      setReducedMotion: function (flag) {
        forcedReducedMotion = !!flag;
        onReducedMotionChange();
      },
      setSize: function (w, h) {
        if (disposed) return;
        width = Math.max(48, w);
        height = Math.max(48, h);
        updateCameraFraming(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        if (reducedMotion) renderStaticOnce();
      },
      getMuzzleNormalized: function () {
        if (disposed || !gunProp.visible || !gunProp.userData.muzzleAnchor) return null;
        holder.updateMatrixWorld(true);
        gunProp.userData.muzzleAnchor.getWorldPosition(tmpVec);
        tmpVec.project(camera);
        return {
          x: (tmpVec.x * 0.5 + 0.5),
          y: (-tmpVec.y * 0.5 + 0.5),
        };
      },
      dispose: function () {
        disposed = true;
        stopLoop();
        try {
          if (typeof document !== 'undefined' && document.removeEventListener) {
            document.removeEventListener('visibilitychange', onVisibilityChange, false);
          }
          if (reducedMotionMq) {
            if (reducedMotionMq.removeEventListener) {
              reducedMotionMq.removeEventListener('change', onReducedMotionChange, false);
            } else if (reducedMotionMq.removeListener) {
              reducedMotionMq.removeListener(onReducedMotionChange);
            }
          }
          if (mixer) {
            mixer.stopAllAction();
            if (modelRoot && mixer.uncacheRoot) mixer.uncacheRoot(modelRoot);
            mixer = null;
          }
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
          for (var dt = 0; dt < dynamicTextures.length; dt++) {
            if (dynamicTextures[dt] && dynamicTextures[dt].dispose) dynamicTextures[dt].dispose();
          }
          dynamicTextures = [];
          clothTexCache = {};
          charTexCache = {};
          var mapKeys = ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'aoMap', 'bumpMap', 'lightMap'];
          scene.traverse(function (obj) {
            if (obj.geometry && obj.geometry.dispose) obj.geometry.dispose();
            if (obj.material) {
              var ms = Array.isArray(obj.material) ? obj.material : [obj.material];
              for (var i = 0; i < ms.length; i++) {
                var mat = ms[i];
                if (!mat) continue;
                for (var mk = 0; mk < mapKeys.length; mk++) {
                  var tex = mat[mapKeys[mk]];
                  if (tex && tex.dispose) tex.dispose();
                }
                if (mat.dispose) mat.dispose();
              }
            }
          });
          renderer.dispose();
        } catch (e) {}
        rig = { bones: {}, hairBones: [], skirtBones: [], fingerBones: { L: [], R: [] } };
        bindWorldQuats = {};
        hairBindWorldQuats = [];
        skirtBindWorldQuats = [];
        fingerBindLocalQuats = { L: [], R: [] };
        modelRoot = null;
        if (container) container.innerHTML = '';
      },
    };
  }

  window.Mascot3DEngine = {
    mount: mount,
    collectSkeletonRig: collectSkeletonRig,
    SOLVE_ORDER: SOLVE_ORDER,
    CHARACTER_PRESETS: CHARACTER_PRESETS,
  };
})();
