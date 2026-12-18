/* ═════════════════════════════════════════════════════════════════════
   Mascot3DEngine — Lightweight Offline Three.js r128 GLB/VRM Companion
   Compatible with Android 7.0+ WebView (Chrome 55, pure ES5 UMD global).

   Features:
   - Character-space quaternion solver (converts intuitive world-space
     pitch/yaw/roll deltas into ANY Blender/VRoid/Mixamo bone's local axes).
   - Automatic T-pose -> natural relaxed pose correction for VRoid rigs.
   - Secondary spring-bone physics for HairJoint-* & J_Sec_* skirt chains.
   - Finger grip/wave articulation & J_Adj_*_FaceEye gaze tracking.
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

  function collectSkeletonRig(root) {
    var bones = {};
    var hairBones = [];
    var skirtBones = [];
    var fingerBones = { L: [], R: [] };

    root.traverse(function (obj) {
      if (!obj.name) return;
      var nm = obj.name;
      if (nm.indexOf('collider') !== -1 || nm.indexOf('_end') !== -1) return;

      // Match core humanoid & eye bones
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

      // Secondary hair chains (skip deeply nested > 60 total updated per frame via phase groups)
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
    // Returns true if upper arms are extended nearly horizontally in bind pose (|dy/dx| < 0.45)
    if (!bones.L_UpperArm || !bones.L_LowerArm) return true;
    var a = new THREE.Vector3();
    var b = new THREE.Vector3();
    bones.L_UpperArm.getWorldPosition(a);
    bones.L_LowerArm.getWorldPosition(b);
    var dx = Math.abs(b.x - a.x);
    var dy = Math.abs(b.y - a.y);
    return dx > 0.02 && (dy / dx) < 0.45;
  }

  // Helper to attach prop safely in character-facing space onto a hand bone (canceling arbitrary bind rotation)
  function attachPropToBone(prop, bone, localOffset, scaleInv) {
    if (!bone) return;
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

  function mount(container, opts) {
    if (!container || !window.THREE || !window.THREE.GLTFLoader) {
      if (opts && opts.onError) opts.onError(new Error('Three.js GLTFLoader unavailable'));
      return {
        setAction: function () {},
        setOutfit: function () {},
        setLipSync: function () {},
        setExpression: function () {},
        setFacing: function () {},
        setGaze: function () {},
        setSize: function () {},
        setSleeping: function () {},
        setReducedMotion: function () {},
        getMuzzleNormalized: function () { return null; },
        dispose: function () {},
      };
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
    var lipLevel = 0;
    var lipViseme = 0;
    var expression = 'neutral';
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
    var camera = new THREE.PerspectiveCamera(fullBody ? 34 : (videoCallMode ? 28 : 30), width / Math.max(1, height), 0.1, 30);
    var cameraFitHeight = 1.58;
    var cameraFitWidth = 0.9;
    var cameraLookY = 0.79;
    var cameraBaseX = 0;
    var cameraBaseY = 0.80;
    var cameraBaseZ = 3.65;
    function fitFullBodyCamera() {
      if (!fullBody) return;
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
    camera.position.set(0, 0.80, 3.65);
    camera.lookAt(0, 0.80, 0);

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power', precision: 'mediump' });
    } catch (e) {
      if (opts && opts.onError) opts.onError(e);
      return {
        setAction: function () {},
        setOutfit: function () {},
        setLipSync: function () {},
        setExpression: function () {},
        setFacing: function () {},
        setGaze: function () {},
        setSize: function () {},
        setSleeping: function () {},
        setReducedMotion: function () {},
        getMuzzleNormalized: function () { return null; },
        dispose: function () {},
      };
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

    // Studio lighting tuned for VRoid & PBR anime characters
    var hemi = new THREE.HemisphereLight(0xffffff, 0x4b4466, 1.15);
    scene.add(hemi);
    var keyLight = new THREE.DirectionalLight(0xfff7ed, 0.95);
    keyLight.position.set(2, 3, 2.5);
    scene.add(keyLight);
    var rimLight = new THREE.DirectionalLight(0xc4b5fd, 0.78);
    rimLight.position.set(-2, 1.8, -2);
    scene.add(rimLight);

    var holder = new THREE.Group();
    scene.add(holder);

    var bookProp = createOpenBookProp();
    var gunProp = createLaserGunProp(laserColor);
    var broomProp = createBroomProp();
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
    var restHipsPos = null;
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
    var clothEntries = [];
    var skirtObj = null;

    var OUTFIT_STYLES = {
      casual: { top: 0xffffff, skirt: 0xffffff, trim: 0xffffff, emissive: 0x000000, hideSkirt: false, rim: 0xc4b5fd },
      office_suit: { top: 0x334155, skirt: 0x1e293b, trim: 0xf8fafc, emissive: 0x0f172a, hideSkirt: false, rim: 0x93c5fd },
      formal_dress: { top: 0x1d4ed8, skirt: 0x1e3a8a, trim: 0xfde68a, emissive: 0x172554, hideSkirt: false, rim: 0x60a5fa },
      nighty: { top: 0xfbcfe8, skirt: 0xf5d0fe, trim: 0xffffff, emissive: 0x4c1d95, hideSkirt: false, rim: 0xf9a8d4 },
      swimsuit: { top: 0x06b6d4, skirt: 0x0891b2, trim: 0xf472b6, emissive: 0x083344, hideSkirt: true, rim: 0x38bdf8 },
      sports_dress: { top: 0x10b981, skirt: 0x047857, trim: 0xfef08a, emissive: 0x064e3b, hideSkirt: false, rim: 0x34d399 },
    };

    function applyOutfitStyle(outfitId) {
      currentOutfit = outfitId || 'casual';
      var st = OUTFIT_STYLES[currentOutfit] || OUTFIT_STYLES.casual;
      for (var i = 0; i < clothEntries.length; i++) {
        var e = clothEntries[i];
        var hex = e.slot === 'trim' ? st.trim : (e.slot === 'skirt' ? st.skirt : st.top);
        e.mat.color.setHex(hex);
        if (e.mat.emissive && !e.mat.emissiveMap) {
          e.mat.emissive.setHex(st.emissive);
          e.mat.emissiveIntensity = currentOutfit === 'casual' ? 0 : 0.22;
        }
        e.mat.needsUpdate = true;
      }
      if (skirtObj) {
        skirtObj.visible = !st.hideSkirt;
      }
      if (rimLight) {
        rimLight.color.setHex(st.rim);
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
      // For arms lowered from T-pose, 'XYZ' drops arm via Z first then swings forward/back via X!
      tmpEuler.set(pitchX, yawY, rollZ, order || 'XYZ');
      tmpDeltaWorldQ.setFromEuler(tmpEuler);
      // Apply world delta relative to holder's current world orientation
      tmpTargetWorldQ.copy(holder.quaternion).multiply(tmpDeltaWorldQ).multiply(bwq);
      tmpTargetLocalQ.copy(tmpParentWorldQ).invert().multiply(tmpTargetWorldQ);
      b.quaternion.slerp(tmpTargetLocalQ, alpha);
      b.updateMatrix();
    }

    function applyHairAndSkirtSway(t, walkFactor, jumpFactor, isSleep) {
      var i, item, bwq, swayX, swayZ;
      var hairLen = rig.hairBones.length;
      var hairStride = isSleep ? 4 : (hairLen > 40 ? 2 : 1);
      var hairOffset = frameCount % hairStride;
      var sleepBreath = 0.5 - 0.5 * Math.cos(t * 1.1);
      for (i = hairOffset; i < hairLen; i += hairStride) {
        item = rig.hairBones[i];
        bwq = hairBindWorldQuats[i];
        if (!item.obj.parent || !bwq) continue;
        // Stagger secondary hair chains on dense VRoid rigs to stay smooth on mobile WebViews
        swayX = isSleep ? (0.025 + sleepBreath * 0.012) : (Math.sin(t * 2.1 + item.phase) * 0.045 - walkFactor * 0.14 - jumpFactor * 0.22);
        swayZ = isSleep ? (0.015 + sleepBreath * 0.008) : (Math.cos(t * 1.7 + item.phase) * 0.04 + walkFactor * Math.sin(t * 7.2) * 0.05);
        item.obj.parent.updateWorldMatrix(true, false);
        item.obj.parent.getWorldQuaternion(tmpParentWorldQ);
        tmpDeltaWorldQ.setFromEuler(tmpEuler.set(swayX, 0, swayZ, 'YXZ'));
        tmpTargetWorldQ.copy(holder.quaternion).multiply(tmpDeltaWorldQ).multiply(bwq);
        tmpTargetLocalQ.copy(tmpParentWorldQ).invert().multiply(tmpTargetWorldQ);
        item.obj.quaternion.slerp(tmpTargetLocalQ, isSleep ? 0.14 : 0.24);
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
        tmpQuatFromRest(rests[i], tmpEuler, tmpTargetLocalQ);
        entry.obj.quaternion.slerp(tmpTargetLocalQ, alpha);
      }
    }

    function tmpQuatFromRest(restQ, euler, outQ) {
      outQ.copy(restQ).multiply(tmpDeltaWorldQ.setFromEuler(euler));
    }

    var loader = new THREE.GLTFLoader();
    loader.load(
      opts.modelUrl,
      function (gltf) {
        if (disposed) return;
        modelRoot = gltf.scene;

        // Material setup: VRoid emissive-diffuse support + clean eyelash alpha
        modelRoot.traverse(function (node) {
          if (node.isMesh) {
            node.frustumCulled = false;
            var mats = Array.isArray(node.material) ? node.material : [node.material];
            for (var i = 0; i < mats.length; i++) {
              var m = mats[i];
              if (!m) continue;
              m.side = THREE.DoubleSide;
              if (m.emissiveMap && THREE.sRGBEncoding !== undefined) {
                m.emissiveMap.encoding = THREE.sRGBEncoding;
                m.emissiveIntensity = 0.92;
              }
              if (m.map && THREE.sRGBEncoding !== undefined) {
                m.map.encoding = THREE.sRGBEncoding;
              }
              if (m.name && (
                m.name.indexOf('Eyelash') !== -1 ||
                m.name.indexOf('Brow') !== -1 ||
                m.name.indexOf('EyeHighlight') !== -1 ||
                m.name.indexOf('EyeExtra') !== -1
              )) {
                m.transparent = true;
                m.alphaTest = 0.08;
                m.depthWrite = false;
              }
              if (m.name && m.name.indexOf('Tops_01_CLOTH.001') !== -1) {
                clothEntries.push({ mat: m, slot: 'trim' });
              } else if (m.name && m.name.indexOf('Tops_01_CLOTH.002') !== -1) {
                clothEntries.push({ mat: m, slot: 'top' });
              } else if (m.name && m.name.indexOf('Tops_01_CLOTH.003') !== -1) {
                clothEntries.push({ mat: m, slot: 'skirt' });
                skirtObj = node;
              }
              if (m.name && m.name.indexOf('FaceMouth') !== -1 && !mouthMesh && node.geometry && node.geometry.attributes && node.geometry.attributes.position) {
                node.geometry.computeBoundingBox();
                var mb = node.geometry.boundingBox;
                var mPos = node.geometry.attributes.position;
                if (mb && mPos) {
                  var mc = new THREE.Vector3();
                  mb.getCenter(mc);
                  mouthMesh = {
                    attr: mPos,
                    orig: new Float32Array(mPos.array),
                    cx: mc.x,
                    cy: mc.y,
                    lastSx: 1,
                    lastSy: 1,
                  };
                }
              }
              if (m.name && (
                m.name.indexOf('EyeIris') !== -1 ||
                m.name.indexOf('EyeWhite') !== -1 ||
                m.name.indexOf('EyeHighlight') !== -1 ||
                m.name.indexOf('FaceEyelash') !== -1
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
                    cy: ec.y,
                    lastSy: 1,
                  });
                }
              }
              m.needsUpdate = true;
            }
          }
        });
        applyOutfitStyle(currentOutfit);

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

        // Capture bind-pose WORLD quaternions relative to holder (yaw = 0)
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
          restHipsPos = rig.bones.Hips.position.clone();
          restHipsY = rig.bones.Hips.position.y;
        }

        // Parent 3D props directly onto bone anchors so they move with her hands!
        var scaleInv = modelScale > 0.001 ? 1 / modelScale : 1;
        if (rig.bones.R_Hand) {
          attachPropToBone(gunProp, rig.bones.R_Hand, new THREE.Vector3(0.0, -0.02, 0.06), scaleInv);
          attachPropToBone(broomProp, rig.bones.R_Hand, new THREE.Vector3(0.0, 0.0, 0.02), scaleInv);
        }
        if (rig.bones.Chest) {
          attachPropToBone(bookProp, rig.bones.Chest, new THREE.Vector3(0.0, 0.04, 0.30), scaleInv);
          bookProp.rotation.x = -0.52;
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

      // Smoothly turn model to face walking/laser direction (angled slightly toward viewer)
      if (action === 'walk') {
        targetYaw = facing === 1 ? 0.92 : -0.92;
      } else if (action === 'laser_toy') {
        targetYaw = facing === 1 ? 1.05 : -1.05;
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

      var a = snap ? 1 : Math.min(1, dt * 7.5);
      var t = elapsed;
      var armDrop = armsAreTPose ? 1.18 : 0.12;
      var sleepBreathCurve = 0.5 - 0.5 * Math.cos(t * 1.1);
      var sleepBreathSigned = (sleepBreathCurve - 0.5) * 2;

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
          // 'XYZ' drops arm down via Z first, then swings lowered arm forward(-X)/back(+X)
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
          applyBoneDeltaSafe('L_UpperArm', -0.25, 0, 0.72, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.25, 0, -0.72, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.18, 0, 0.15, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.18, 0, -0.15, a, 'XYZ');
          applyBoneDeltaSafe('L_UpperLeg', -0.58, 0, 0.08, a);
          applyBoneDeltaSafe('R_UpperLeg', -0.45, 0, -0.08, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.92, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.78, 0, 0, a);
          applyBoneDeltaSafe('L_Foot', 0.35, 0, 0, a);
          applyBoneDeltaSafe('R_Foot', 0.35, 0, 0, a);
          applyFingers('L', 0.0, a);
          applyFingers('R', 0.0, a);
          holder.position.y = Math.max(0, jWave * 0.12);
        } else if (action === 'flying_kiss') {
          var kWave = Math.sin(t * 3.0);
          applyBoneDeltaSafe('Hips', 0, -0.08, -0.06, a);
          applyBoneDeltaSafe('Spine', 0.05, 0.08, 0.04, a);
          applyBoneDeltaSafe('Chest', 0.05, 0.08, 0, a);
          applyBoneDeltaSafe('Head', 0.06, -0.12, -0.14 + kWave * 0.05, a);
          // Raise right arm forward & near lips, waving hand gently outward
          applyBoneDeltaSafe('R_UpperArm', -0.25, 1.05 + kWave * 0.14, 0.45, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', -0.35, 1.95 - kWave * 0.35, -0.55, a, 'YXZ');
          applyBoneDeltaSafe('R_Hand', -0.18, 0, 0, a);
          applyBoneDeltaSafe('L_UpperArm', 0.05, 0, -armDrop + 0.14, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.25, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('L_UpperLeg', 0, 0, 0.05, a);
          applyBoneDeltaSafe('R_UpperLeg', 0.16, 0, -0.06, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.04, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.34, 0, 0, a);
          applyFingers('R', Math.max(0, -kWave * 0.18), a);
          applyFingers('L', 0.15, a);
          holder.position.y = 0;
        } else if (action === 'read_book') {
          applyBoneDeltaSafe('Hips', 0, 0, 0, a);
          applyBoneDeltaSafe('Spine', 0.12, 0, 0, a);
          applyBoneDeltaSafe('Chest', 0.08 + breathe * 0.02, 0, 0, a);
          applyBoneDeltaSafe('Head', 0.3, Math.sin(t * 1.4) * 0.1, 0, a);
          // Lower & swing both hands symmetrically in front of chest framing the open book
          applyBoneDeltaSafe('L_UpperArm', 0, -1.15, -0.52, a, 'YXZ');
          applyBoneDeltaSafe('R_UpperArm', 0, 1.15, 0.52, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', 0, -1.25, -0.25, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 1.25, 0.25, a, 'YXZ');
          applyBoneDeltaSafe('L_UpperLeg', 0, 0, 0.03, a);
          applyBoneDeltaSafe('R_UpperLeg', 0, 0, -0.03, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.05, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.05, 0, 0, a);
          applyFingers('L', 0.65, a);
          applyFingers('R', 0.65, a);
          bookProp.rotation.z = Math.sin(t * 1.5) * 0.04;
          holder.position.y = 0;
        } else if (action === 'laser_toy') {
          var recoil = Math.sin(t * 14) * 0.05;
          applyBoneDeltaSafe('Hips', 0.02, -0.14, 0, a);
          applyBoneDeltaSafe('Spine', 0.04, -0.1, 0, a);
          applyBoneDeltaSafe('Chest', 0.04, -0.12, 0, a);
          applyBoneDeltaSafe('Head', -0.02, 0.18 + gazeX * 0.12, 0, a);
          // yawY = +1.45 swings right T-pose arm DEAD-STRAIGHT FORWARD along +Z!
          applyBoneDeltaSafe('R_UpperArm', 0, 1.45, 0.08 + recoil, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', 0, 0.08, recoil * 0.5, a, 'YXZ');
          applyBoneDeltaSafe('R_Hand', 0, 0, 0, a);
          applyBoneDeltaSafe('L_UpperArm', -0.35, 0, -armDrop + 0.18, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.58, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('L_UpperLeg', -0.16, 0, 0.08, a);
          applyBoneDeltaSafe('R_UpperLeg', 0.18, 0, -0.08, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.22, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.12, 0, 0, a);
          applyFingers('R', 0.88, a);
          applyFingers('L', 0.25, a);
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
          applyBoneDeltaSafe('L_UpperLeg', 0, 0, 0.04, a);
          applyBoneDeltaSafe('R_UpperLeg', 0, 0, -0.04, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.08, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.08, 0, 0, a);
          applyFingers('L', 0.85, a);
          applyFingers('R', 0.9, a);
          broomProp.rotation.z = 0.22 + sweep * 0.24;
          holder.position.y = 0;
        } else if (action === 'wave') {
          var wWave = Math.sin(t * 3.2);
          applyBoneDeltaSafe('Hips', 0, 0.04, -0.03, a);
          applyBoneDeltaSafe('Spine', 0.02 + breathe * 0.02, 0, 0, a);
          applyBoneDeltaSafe('Chest', 0.03 + breathe * 0.025, 0, 0, a);
          applyBoneDeltaSafe('Head', -0.015, gazeX * 0.12, 0.035 + wWave * 0.018, a);
          applyBoneDeltaSafe('R_UpperArm', -0.22, 0.35, 0.55 + wWave * 0.12, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', -0.28, 1.25 + wWave * 0.16, -0.28, a, 'YXZ');
          applyBoneDeltaSafe('R_Hand', 0, 0, wWave * 0.12, a);
          applyBoneDeltaSafe('L_UpperArm', -0.06, 0, -armDrop + breathe * 0.02, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.22, 0, 0, a, 'XYZ');
          applyFingers('R', 0.05, a);
          applyFingers('L', 0.18, a);
          holder.position.y = 0;
        } else if (action === 'talk') {
          var speechAmount = Math.max(0, Math.min(1, lipLevel));
          var speechBeat = Math.max(0, Math.sin(t * 2.4 + 0.35)) * speechAmount;
          var speechSideBeat = Math.max(0, Math.sin(t * 1.55 - 0.5)) * speechAmount;
          applyBoneDeltaSafe('Hips', 0.008, Math.sin(t * 0.7) * 0.012, 0, a);
          applyBoneDeltaSafe('Spine', breathe * 0.014, 0, 0, a);
          applyBoneDeltaSafe('Chest', breathe * 0.018, 0, 0, a);
          applyBoneDeltaSafe('Neck', Math.sin(t * 1.8) * 0.012, 0, 0, a);
          applyBoneDeltaSafe('Head', breathe * 0.012 + speechAmount * 0.018 + Math.sin(t * 2.1) * 0.012 * speechAmount, gazeX * 0.14, Math.sin(t * 0.85) * 0.018, a);
          applyBoneDeltaSafe('L_UpperArm', -0.06 - speechSideBeat * 0.08, 0.02, -armDrop + 0.07, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.07 - speechBeat * 0.11, -speechBeat * 0.06, armDrop - 0.08 - speechBeat * 0.05, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.22 - speechSideBeat * 0.08, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.22 - speechBeat * 0.12, 0, 0, a, 'XYZ');
          applyFingers('L', 0.18, a);
          applyFingers('R', 0.14 + speechBeat * 0.12, a);
          holder.position.y = 0;
        } else if (action === 'listen') {
          var listenNod = Math.sin(t * 1.25);
          applyBoneDeltaSafe('Hips', 0, Math.sin(t * 0.55) * 0.01, 0, a);
          applyBoneDeltaSafe('Spine', breathe * 0.018, 0, 0, a);
          applyBoneDeltaSafe('Chest', breathe * 0.022, 0, 0, a);
          applyBoneDeltaSafe('Neck', 0.018 + listenNod * 0.018, 0, 0, a);
          applyBoneDeltaSafe('Head', 0.025 + listenNod * 0.028, gazeX * 0.14, gazeY * 0.04, a);
          applyBoneDeltaSafe('L_UpperArm', -0.06, 0, -armDrop + 0.06, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.06, 0, armDrop - 0.06, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.22, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.22, 0, 0, a, 'XYZ');
          holder.position.y = 0;
        } else if (action === 'nod') {
          var nodAmt = Math.sin(t * 2.2);
          applyBoneDeltaSafe('Hips', 0, 0, 0, a);
          applyBoneDeltaSafe('Spine', 0.04 + breathe * 0.02, 0, 0, a);
          applyBoneDeltaSafe('Chest', 0.05, 0, 0, a);
          applyBoneDeltaSafe('Neck', 0.06 + nodAmt * 0.05, 0, 0, a);
          applyBoneDeltaSafe('Head', 0.06 + nodAmt * 0.055, gazeX * 0.12, 0.025, a);
          applyBoneDeltaSafe('L_UpperArm', -0.06, 0, -armDrop + 0.05, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.06, 0, armDrop - 0.05, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.28, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.28, 0, 0, a, 'XYZ');
          holder.position.y = 0;
        } else if (action === 'think') {
          applyBoneDeltaSafe('Hips', 0, -0.06, 0, a);
          applyBoneDeltaSafe('Spine', 0.04, 0.06, 0.03, a);
          applyBoneDeltaSafe('Chest', 0.04, 0.06, 0, a);
          applyBoneDeltaSafe('Head', -0.04, 0.14, -0.14 + Math.sin(t * 1.4) * 0.03, a);
          applyBoneDeltaSafe('R_UpperArm', -0.28, 0.92, 0.42, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', -0.32, 1.85, -0.45, a, 'YXZ');
          applyBoneDeltaSafe('L_UpperArm', -0.08, 0, -armDrop + 0.12, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.36, 0, 0, a, 'XYZ');
          applyFingers('R', 0.55, a);
          holder.position.y = 0;
        } else if (action === 'cheer') {
          var cBounce = Math.abs(Math.sin(t * 3.1));
          applyBoneDeltaSafe('Hips', -0.03, 0, Math.sin(t * 2.6) * 0.05, a);
          applyBoneDeltaSafe('Spine', -0.04, 0, 0, a);
          applyBoneDeltaSafe('Head', -0.08, gazeX * 0.18, Math.sin(t * 2.6) * 0.08, a);
          applyBoneDeltaSafe('L_UpperArm', -0.25, 0, 0.65 + cBounce * 0.18, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.25, 0, -0.65 - cBounce * 0.18, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.25, 0, 0.25, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.25, 0, -0.25, a, 'XYZ');
          applyFingers('L', 0.04, a);
          applyFingers('R', 0.04, a);
          holder.position.y = cBounce * 0.018;
        } else if (action === 'shy' || action === 'shy_blush') {
          var shySway = Math.sin(t * 1.1);
          applyBoneDeltaSafe('Hips', 0.012, shySway * 0.025, 0, a);
          applyBoneDeltaSafe('Spine', 0.04, 0, shySway * 0.018, a);
          applyBoneDeltaSafe('Head', 0.12, -0.14 + shySway * 0.06, 0.16, a);
          applyBoneDeltaSafe('L_UpperArm', -0.22, -0.75, -0.45, a, 'YXZ');
          applyBoneDeltaSafe('R_UpperArm', -0.22, 0.75, 0.45, a, 'YXZ');
          applyBoneDeltaSafe('L_LowerArm', -0.25, -1.45, -0.3, a, 'YXZ');
          applyBoneDeltaSafe('R_LowerArm', -0.25, 1.45, 0.3, a, 'YXZ');
          applyFingers('L', 0.25, a);
          applyFingers('R', 0.25, a);
          holder.position.y = 0;
        } else {
          // smile / idle: natural relaxed arms lowered from T-pose + gentle wave
          var wave = Math.sin(t * 0.85);
          applyBoneDeltaSafe('Hips', 0, wave * 0.018, Math.sin(t * 0.7) * 0.012, a);
          applyBoneDeltaSafe('Spine', breathe * 0.016, 0, -Math.sin(t * 0.7) * 0.01, a);
          applyBoneDeltaSafe('Chest', breathe * 0.018, 0, 0, a);
          applyBoneDeltaSafe('Neck', breathe * 0.015, 0, 0, a);
          applyBoneDeltaSafe('Head', breathe * 0.016 + gazeY * 0.12 + lipLevel * 0.018 * Math.sin(t * 5), gazeX * 0.16 + Math.sin(t * 0.55) * 0.035, Math.sin(t * 0.75) * 0.025, a);
          applyBoneDeltaSafe('L_UpperArm', -0.06, 0, -armDrop + breathe * 0.02, a, 'XYZ');
          applyBoneDeltaSafe('R_UpperArm', -0.06, 0, armDrop - breathe * 0.02, a, 'XYZ');
          applyBoneDeltaSafe('L_LowerArm', -0.22, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('R_LowerArm', -0.22, 0, 0, a, 'XYZ');
          applyBoneDeltaSafe('L_UpperLeg', 0, 0, 0.025, a);
          applyBoneDeltaSafe('R_UpperLeg', 0, 0, -0.025, a);
          applyBoneDeltaSafe('L_LowerLeg', 0.04, 0, 0, a);
          applyBoneDeltaSafe('R_LowerLeg', 0.04, 0, 0, a);
          applyFingers('L', 0.18, a);
          applyFingers('R', 0.18, a);
          if (rig.bones.Hips) rig.bones.Hips.position.y = restHipsY;
          holder.position.y = 0;
        }

        // Real-time 3D Lip-Sync on FaceMouth SkinnedMesh vertices (bind-pose safe)
        if (mouthMesh) {
          var mOpen = Math.max(0, Math.min(1, lipLevel));
          if (lipViseme === 0) mOpen *= 0.18;
          var scaleY = 1 + mOpen * 1.65;
          var scaleX = lipViseme === 2 ? (1 - mOpen * 0.25) : (lipViseme === 3 ? (1 + mOpen * 0.22) : (1 + mOpen * 0.08));
          if (Math.abs(scaleX - mouthMesh.lastSx) > 0.015 || Math.abs(scaleY - mouthMesh.lastSy) > 0.015) {
            var mArr = mouthMesh.attr.array;
            var mOrig = mouthMesh.orig;
            var mCx = mouthMesh.cx;
            var mCy = mouthMesh.cy;
            for (var vi = 0; vi < mArr.length; vi += 3) {
              mArr[vi] = mCx + (mOrig[vi] - mCx) * scaleX;
              mArr[vi + 1] = mCy + (mOrig[vi + 1] - mCy) * scaleY;
            }
            mouthMesh.attr.needsUpdate = true;
            mouthMesh.lastSx = scaleX;
            mouthMesh.lastSy = scaleY;
          }
        }

        // Real-time 3D Eye Blink & Expression (bind-pose safe)
        if (eyeMeshes.length > 0) {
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
              nextBlinkAt = t + (Math.random() < 0.16 ? 0.42 : 3.0 + Math.random() * 2.1);
            }
          }
          var baseEyeScaleY = expression === 'happy' ? 0.74
            : (expression === 'surprised' ? 1.12
              : (expression === 'shy' || expression === 'love' ? 0.84
                : (expression === 'thinking' ? 0.92 : 1.0)));
          var eyeScaleY = baseEyeScaleY * (1 - blinkAmt * 0.90);
          for (var em = 0; em < eyeMeshes.length; em++) {
            var eEntry = eyeMeshes[em];
            if (Math.abs(eyeScaleY - eEntry.lastSy) > 0.02) {
              var eArr = eEntry.attr.array;
              var eOrig = eEntry.orig;
              var eCy = eEntry.cy;
              for (var ei = 0; ei < eArr.length; ei += 3) {
                eArr[ei + 1] = eCy + (eOrig[ei + 1] - eCy) * eyeScaleY;
              }
              eEntry.attr.needsUpdate = true;
              eEntry.lastSy = eyeScaleY;
            }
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

    function applyBoneDeltaSafe(name, px, py, pz, alpha, order) {
      if (rig.bones[name]) {
        applyWorldBoneDelta(name, px, py, pz, alpha, order);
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
        camera.aspect = width / Math.max(1, height);
        if (fullBody) fitFullBodyCamera();
        else camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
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
  };
})();
