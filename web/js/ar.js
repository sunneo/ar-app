// web/js/ar.js — 以 three.js (WebGL) 把 3D 角色疊在攝影機畫面上。
// 本檔頂層不 import three（只在 createAR 內動態載入），所以 videoToScreen 可直接在 Node 測試。

import { buildModel } from './models.js';
import { apply, applyInverse, deviceMatrix, focalPixels, qrRotation } from './pose.js';

const MODEL_ID_RE = /^[A-Za-z0-9._-]{1,64}$/;
const HEIGHT_MIN_PX = 60;
const JUMP_SECONDS = 0.6;
const WAVE_SECONDS = 1.5;
const QR_FRESH_MS = 600;

// video 座標 → 畫面（CSS 像素）座標。video 以 object-fit: cover 顯示。
// s = max(cw/vw, ch/vh)；畫面 = video*s + ((cw - vw*s)/2, (ch - vh*s)/2)
export function videoToScreen(point, { vw, vh, cw, ch }) {
  const s = Math.max(cw / vw, ch / vh);
  return {
    x: point.x * s + (cw - vw * s) / 2,
    y: point.y * s + (ch - vh * s) / 2,
  };
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// 把模型正規化：底部在原點、水平置中、高度 = 1 單位（之後由外層 scale 成像素高）
function fitToUnit(THREE, obj) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  obj.position.x -= center.x;
  obj.position.y -= box.min.y;
  obj.position.z -= center.z;
  const pivot = new THREE.Group();
  pivot.add(obj);
  // 寬扁的模型（車、海、三人組）以寬度為準，才不會超出畫面
  pivot.scale.setScalar(1 / Math.max(size.y, size.x, 1e-6));
  return pivot;
}

// 原創角色：圓潤的小機器人（青色身體、銀色圓頭、青光眼睛、橘色天線）。
// 不是任何既有角色的造型，也沒有兩個圓耳、紅色短褲或白手套。
function buildRobot(THREE) {
  const obj = new THREE.Group();
  const std = (color, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.15, ...extra });
  const glow = (color) =>
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, roughness: 0.3 });
  const add = (geo, material, x, y, z, parent = obj) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const teal = std(0x3fb8c4), steel = std(0xdfe7ee), dark = std(0x2b3440);
  const amber = glow(0xffb020), cyan = glow(0x7ff3ff);

  // 腿與腳
  const legGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.5, 16);
  add(legGeo, dark, -0.2, 0.25, 0);
  add(legGeo, dark, 0.2, 0.25, 0);
  const footGeo = new THREE.BoxGeometry(0.22, 0.1, 0.3);
  add(footGeo, dark, -0.2, 0.05, 0.05);
  add(footGeo, dark, 0.2, 0.05, 0.05);

  // 身體與胸口燈
  add(new THREE.CapsuleGeometry(0.42, 0.5, 8, 16), teal, 0, 0.95, 0);
  add(new THREE.SphereGeometry(0.1, 16, 12), amber, 0, 1.0, 0.4);

  // 手臂：各有一個肩部旋轉軸，揮手時旋轉右臂
  const armGeo = new THREE.CapsuleGeometry(0.1, 0.4, 6, 12);
  const handGeo = new THREE.SphereGeometry(0.13, 12, 10);
  const makeArm = (x, angle) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.45, 0);
    pivot.rotation.z = angle;
    obj.add(pivot);
    add(armGeo, steel, 0, -0.3, 0, pivot);
    add(handGeo, steel, 0, -0.62, 0, pivot);
    return pivot;
  };
  makeArm(-0.52, -0.15);
  const rightArm = makeArm(0.52, 0.15);

  // 頭、眼睛、天線
  add(new THREE.SphereGeometry(0.5, 32, 24), steel, 0, 1.95, 0);
  add(new THREE.SphereGeometry(0.09, 12, 10), cyan, -0.17, 2.0, 0.42);
  add(new THREE.SphereGeometry(0.09, 12, 10), cyan, 0.17, 2.0, 0.42);
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), dark, 0, 2.6, 0);
  add(new THREE.SphereGeometry(0.08, 12, 10), amber, 0, 2.8, 0);

  return { obj, rightArm };
}

function disposeObject(obj) {
  if (!obj) return;
  obj.traverse((o) => {
    o.geometry?.dispose?.();
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      for (const v of Object.values(m)) if (v?.isTexture) v.dispose();
      m.dispose?.();
    }
  });
}

export async function createAR({ canvas, video, modelBase = './models/', onFloatingChange = () => {} }) {
  const THREE = await import('three');
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const loader = new GLTFLoader();

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, premultipliedAlpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  canvas.style.touchAction = 'none';

  // 正交相機：1 單位 = 1 CSS 像素，y 軸向上（轉換見 toWorldY）
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 1, 0, 0.1, 4000);
  camera.position.z = 1000;
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(0.5, 1, 1.5);
  scene.add(key);

  const holder = new THREE.Group(); // 位置 = 錨點（像素），scale = 角色高度（像素）
  holder.visible = false;
  scene.add(holder);
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  let cw = 1, ch = 1;
  let shown = false, disposed = false, rafId = 0, lastT = 0, clock = 0;
  let current = null; // { pivot, rightArm, clips, mixer, action, procedural }
  let showToken = 0, currentId = null;
  let target = null;  // { x, y, h } 螢幕像素；null = 畫面中央
  let qr = null;      // 最後一次看到的 QR：{ x, y, w, corners, vw, vh, at }
  let floating = false;
  let floatDir = null; // 浮空位置在世界座標的方向（有陀螺儀時）
  let sensor = null;   // deviceorientation 讀數 → view→world 矩陣
  let worldPose = null; // 角色姿態固定在世界座標；QR 看不到或浮空時靠它隨手機轉動
  let viewPose = null;  // 角色目前在 view 座標的目標姿態；null = 正面直立
  const goalQuat = new THREE.Quaternion(), basis = new THREE.Matrix4();
  const cur = { x: 0, y: 0, h: 0, ready: false };
  let userScale = 1, yaw = 0;
  let jumpT = -1, waveT = -1;
  const pointers = new Map(); // id -> { x, y, sx, sy, gx, gy, t0, moved }
  let pinchDist = 0, pinchScale = 1, twist = 0, twistYaw = 0;

  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    if (w === cw && h === ch) return;
    cw = w; ch = h;
    renderer.setSize(w, h, false);
    camera.left = 0;
    camera.right = w;
    camera.top = h;
    camera.bottom = 0;
    camera.updateProjectionMatrix();
  }

  const maxSize = () => Math.min(ch * 0.6, cw * 0.85);

  function defaultTarget() {
    return { x: cw / 2, y: ch * 0.6, h: clamp(Math.min(cw, ch) * 0.6, HEIGHT_MIN_PX, maxSize()) };
  }

  function onOrientation(e) {
    if (e.beta == null || e.gamma == null) return;
    const angle = window.screen?.orientation?.angle ?? window.orientation ?? 0;
    sensor = deviceMatrix(e.alpha || 0, e.beta, e.gamma, angle);
  }
  window.addEventListener('deviceorientation', onOrientation);

  const gravityUp = () => (sensor ? applyInverse(sensor, [0, 0, 1]) : [0, 1, 0]);
  const toWorld = (pose) => pose.map((axis) => apply(sensor, axis));
  const toView = (pose) => pose.map((axis) => applyInverse(sensor, axis));
  // 畫面上的焦距（CSS 像素），把螢幕位置和空間方向互換
  function screenFocal() {
    const vw = video?.videoWidth || cw, vh = video?.videoHeight || ch;
    return focalPixels(vw, vh) * Math.max(cw / vw, ch / vh);
  }

  function updatePose() {
    const seen = !floating && qr && performance.now() - qr.at < QR_FRESH_MS;
    if (seen) {
      const pose = qrRotation(qr.corners, qr, gravityUp());
      if (pose) {
        viewPose = pose;
        worldPose = sensor ? toWorld(pose) : null;
      }
    } else if (sensor) {
      // 浮空但還沒記下姿態時，以目前看到的樣子為起點
      worldPose ||= toWorld(viewPose || [[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
      viewPose = toView(worldPose);
    }
    if (viewPose) {
      basis.makeBasis(...viewPose.map((a) => new THREE.Vector3(...a)));
      goalQuat.setFromRotationMatrix(basis);
    } else {
      goalQuat.identity();
    }
  }

  // 浮空的角色停在空中：手機轉動時，畫面上的位置跟著反向移動
  function floatingPosition() {
    if (!floatDir || !sensor || pointers.size) return true;
    const [dx, dy, dz] = applyInverse(sensor, floatDir);
    if (dz > -0.2) return false; // 轉到背後了
    const f = screenFocal();
    cur.x = cw / 2 + (f * dx) / -dz;
    cur.y = ch / 2 - (f * dy) / -dz;
    return true;
  }

  function rememberFloatDir() {
    if (!sensor) { floatDir = null; return; }
    floatDir = apply(sensor, [cur.x - cw / 2, ch / 2 - cur.y, -screenFocal()]);
    const len = Math.hypot(...floatDir);
    floatDir = floatDir.map((v) => v / len);
  }

  function setFloating(value) {
    if (floating === value) return;
    floating = value;
    floatDir = null;
    onFloatingChange(value);
  }

  // 放回 QR（或還沒掃過 QR 時回到畫面中央）
  function attach() {
    setFloating(false);
    worldPose = null;
    viewPose = null;
    ensureLoop();
  }

  function tick(dt) {
    clock += dt;
    const goal = target || defaultTarget();
    const k = 1 - Math.exp(-dt * 10);
    if (!cur.ready) {
      Object.assign(cur, goal, { ready: true });
    } else if (!floating) {
      cur.x += (goal.x - cur.x) * k;
      cur.y += (goal.y - cur.y) * k;
      cur.h += (goal.h - cur.h) * k;
    }
    holder.visible = floating ? floatingPosition() : true;
    updatePose();
    holder.quaternion.slerp(goalQuat, k);
    // 沒掃過 QR 時把腳下往下挪，高的角色頭部才不會超出畫面上緣（留給字幕）
    const footY = qr || floating ? cur.y : Math.max(cur.y, Math.min(cur.h * userScale + 64, ch));
    holder.position.set(cur.x, ch - footY, 0);
    holder.scale.setScalar(cur.h * userScale);

    if (!current) return;
    const { pivot, arm, armBase, mixer, update } = current;
    update?.(clock);
    pivot.rotation.y = yaw;
    let lift = Math.sin(clock * 2) * 0.01; // 待機上下浮動
    if (jumpT >= 0) {
      jumpT += dt;
      const p = jumpT / JUMP_SECONDS;
      if (p >= 1) jumpT = -1;
      else lift += Math.sin(p * Math.PI) * 0.35;
    }
    pivot.position.y = lift;
    if (arm) {
      if (waveT >= 0) {
        waveT += dt;
        if (waveT >= WAVE_SECONDS) { waveT = -1; arm.rotation.z = armBase; }
        else arm.rotation.z = Math.sign(armBase) * (2.4 + Math.sin(waveT * 12) * 0.35);
      }
    }
    mixer?.update(dt);
  }

  function frame(now) {
    rafId = 0;
    // 隱藏或釋放時停止迴圈，省電
    if (disposed || !shown || document.hidden) return;
    const dt = Math.min(0.05, Math.max(0, (now - lastT) / 1000));
    lastT = now;
    resize();
    tick(dt);
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(frame);
  }

  function ensureLoop() {
    if (rafId || disposed || !shown || document.hidden) return;
    lastT = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function onVisibility() {
    if (!document.hidden) ensureLoop();
  }
  document.addEventListener('visibilitychange', onVisibility);

  async function loadModel(id) {
    const url = `${modelBase}${encodeURIComponent(id)}.glb`;
    const gltf = await loader.loadAsync(url).catch(() => null);
    if (gltf?.scene) {
      const pivot = fitToUnit(THREE, gltf.scene);
      return { pivot, clips: gltf.animations || [], procedural: false };
    }
    // 內建可愛模型；清單沒有的代號用小機器人
    const made = buildModel(THREE, id) || buildRobot(THREE);
    const { obj, update, arm = made.rightArm } = made;
    return { pivot: fitToUnit(THREE, obj), arm, armBase: arm?.rotation.z, update, clips: [], procedural: true };
  }

  function replaceCurrent(next) {
    if (current) {
      current.mixer?.stopAllAction();
      holder.remove(current.pivot);
      disposeObject(current.pivot);
    }
    current = next;
    if (next) {
      holder.add(next.pivot);
      if (next.clips.length) {
        next.mixer = new THREE.AnimationMixer(next.pivot);
        next.action = next.mixer.clipAction(next.clips[0]);
        next.action.play();
      }
    }
  }

  async function show(id) {
    if (disposed) throw new Error('AR 已釋放');
    if (!MODEL_ID_RE.test(String(id))) throw new Error('模型代號格式不正確');
    // 同一個角色又被掃到：保留目前的位置與浮空狀態
    if (shown && current && id === currentId) return;
    const token = ++showToken;
    const next = await loadModel(id);
    if (disposed || token !== showToken) {
      disposeObject(next.pivot);
      return;
    }
    replaceCurrent(next);
    currentId = id;
    attach();
    jumpT = -1;
    waveT = -1;
    shown = true;
    holder.visible = true;
    resize();
    ensureLoop();
  }

  function hide() {
    shown = false;
    holder.visible = false;
    pointers.clear();
    renderer.clear();
    attach();
    qr = null;
    target = null;
    cur.ready = false;
  }

  function updateAnchor(corners) {
    if (!corners || corners.length < 4) return; // null：保持上一個位置
    resize();
    const vw = video?.videoWidth || cw;
    const vh = video?.videoHeight || ch;
    const pts = corners.slice(0, 4).map((p) => videoToScreen(p, { vw, vh, cw, ch }));
    const x = pts.reduce((s, p) => s + p.x, 0) / 4;
    const y = pts.reduce((s, p) => s + p.y, 0) / 4;
    // 斜看時邊長會縮短，取最長邊當 QR 大小
    const w = Math.max(...pts.map((p, i) => Math.hypot(pts[(i + 1) % 4].x - p.x, pts[(i + 1) % 4].y - p.y)));
    target = { x, y, h: clamp(w * 2.2, HEIGHT_MIN_PX, maxSize()) };
    qr = { x, y, w, corners, vw, vh, at: performance.now() };
    ensureLoop();
  }

  // ---- 互動：點一下=揮手跳一下；拖曳=拔起來移動（放回 QR 上就貼回去）；兩指=縮放、旋轉 ----
  const toLocal = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, rw: r.width, rh: r.height };
  };
  function hitCharacter(e) {
    if (!shown || !current) return false;
    const p = toLocal(e);
    ndc.set((p.x / p.rw) * 2 - 1, -(p.y / p.rh) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    return raycaster.intersectObject(holder, true).length > 0;
  }
  function react() {
    jumpT = 0;
    if (current?.procedural) waveT = 0;
    if (current?.action) current.action.reset().play();
  }
  const angleOf = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
  function onDown(e) {
    // 第二指可以放在角色外面
    if (!pointers.size && !hitCharacter(e)) return;
    canvas.setPointerCapture?.(e.pointerId);
    const p = toLocal(e);
    // gx/gy：手指到腳下的距離，拖曳時角色才不會跳動
    pointers.set(e.pointerId, {
      x: p.x, y: p.y, sx: p.x, sy: p.y, gx: holder.position.x - p.x, gy: ch - holder.position.y - p.y,
      t0: performance.now(), moved: false,
    });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      pinchScale = userScale;
      twist = angleOf(a, b);
      twistYaw = yaw;
      for (const q of pointers.values()) q.moved = true;
    }
  }
  function onMove(e) {
    const q = pointers.get(e.pointerId);
    if (!q) return;
    const p = toLocal(e);
    q.x = p.x;
    q.y = p.y;
    if (Math.hypot(p.x - q.sx, p.y - q.sy) > 10) q.moved = true;
    if (pointers.size === 1 && q.moved && !q.pinched) {
      setFloating(true);
      cur.x = clamp(p.x + q.gx, 0, cw);
      cur.y = clamp(p.y + q.gy, 0, ch);
    } else if (pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      userScale = clamp(pinchScale * (d / pinchDist), 0.4, 3);
      yaw = twistYaw - (angleOf(a, b) - twist) * 1.5;
      a.pinched = b.pinched = true; // 放開一指後，剩下那指不要把角色拖走
    }
  }
  function onUp(e) {
    const q = pointers.get(e.pointerId);
    if (!q) return;
    pointers.delete(e.pointerId);
    if (!q.moved && pointers.size === 0 && performance.now() - q.t0 < 400) react();
    if (!floating || pointers.size || !q.moved) return;
    const onQr = qr && performance.now() - qr.at < 1000 && Math.hypot(cur.x - qr.x, cur.y - qr.y) < qr.w * 0.6;
    if (onQr) attach();
    else rememberFloatDir();
  }
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  resize();

  return {
    show,
    hide,
    updateAnchor,
    attach,
    dispose() {
      if (disposed) return;
      disposed = true;
      shown = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('deviceorientation', onOrientation);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      replaceCurrent(null);
      disposeObject(holder);
      renderer.dispose();
    },
  };
}
