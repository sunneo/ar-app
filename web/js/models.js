// web/js/models.js — 程式產生的原創可愛 3D 模型（不需模型檔）。
// 頂層不 import three：THREE 由呼叫端傳入，清單可直接在 Node 使用。
// 慣例：臉朝 +z、腳底約在 y=0；大小由 ar.js 正規化。

export const CATALOG = [
  { group: '動物', id: 'chicken', zh: '小雞' },
  { group: '動物', id: 'hen', zh: '母雞' },
  { group: '動物', id: 'rooster', zh: '公雞' },
  { group: '動物', id: 'bird', zh: '小鳥' },
  { group: '動物', id: 'cat', zh: '貓咪' },
  { group: '動物', id: 'dog', zh: '小狗' },
  { group: '動物', id: 'mouse', zh: '老鼠' },
  { group: '景物', id: 'car', zh: '汽車' },
  { group: '景物', id: 'sea', zh: '大海' },
  { group: '景物', id: 'aurora', zh: '極光' },
  { group: '景物', id: 'sun', zh: '太陽' },
  { group: '景物', id: 'moon', zh: '月亮' },
  { group: '景物', id: 'shooting-star', zh: '流星' },
  { group: '景物', id: 'tree', zh: '大樹' },
  { group: '景物', id: 'building', zh: '大樓' },
  { group: '節慶', id: 'christmas-tree', zh: '聖誕樹' },
  { group: '節慶', id: 'halloween-can', zh: '南瓜糖果桶' },
  { group: '節慶', id: 'jackpot-can', zh: '聚寶桶' },
  { group: '節慶', id: 'bulb', zh: '燈泡' },
  { group: '節慶', id: 'santa', zh: '聖誕老人' },
  { group: '節慶', id: 'reindeer', zh: '麋鹿' },
  { group: '節慶', id: 'gift', zh: '禮物盒' },
  { group: '節慶', id: 'chimney', zh: '煙囪' },
  { group: '節慶', id: 'candy-cane', zh: '拐杖糖' },
  { group: '節慶', id: 'star-lights', zh: '星星燈飾' },
  { group: '節慶', id: 'gingerbread-house', zh: '薑餅屋' },
  { group: '天氣', id: 'snow', zh: '雪' },
  { group: '人物', id: 'boy', zh: '男孩' },
  { group: '人物', id: 'girl', zh: '女孩' },
  { group: '人物', id: 'woman', zh: '女人' },
  { group: '人物', id: 'women', zh: '女士們' },
  { group: '人物', id: 'man', zh: '男人' },
  { group: '人物', id: 'men', zh: '男士們' },
  { group: '人物', id: 'old-man', zh: '老人' },
  { group: '人物', id: 'grandpa', zh: '爺爺' },
  { group: '人物', id: 'grandma', zh: '奶奶' },
  { group: '水果', id: 'apple', zh: '蘋果' },
  { group: '水果', id: 'banana', zh: '香蕉' },
  { group: '水果', id: 'grapes', zh: '葡萄' },
  { group: '水果', id: 'orange', zh: '橘子' },
  { group: '水果', id: 'strawberry', zh: '草莓' },
  { group: '水果', id: 'watermelon', zh: '西瓜' },
  { group: '水果', id: 'pineapple', zh: '鳳梨' },
  { group: '水果', id: 'raspberry', zh: '覆盆子' },
  { group: '水果', id: 'kiwi', zh: '奇異果' },
  { group: '食物', id: 'drumstick', zh: '雞腿' },
  { group: '食物', id: 'egg', zh: '雞蛋' },
  { group: '食物', id: 'beef', zh: '牛肉' },
  { group: '食物', id: 'hotpot', zh: '火鍋' },
  { group: '食物', id: 'rice', zh: '米飯' },
  { group: '食物', id: 'cookie', zh: '餅乾' },
  { group: '食物', id: 'candy', zh: '糖果' },
  { group: '食物', id: 'popcorn', zh: '爆米花' },
  { group: '物品', id: 'desk', zh: '書桌' },
  { group: '物品', id: 'chair', zh: '椅子' },
  { group: '物品', id: 'laptop', zh: '筆電' },
  { group: '物品', id: 'phone', zh: '手機' },
  { group: '物品', id: 'iphone', zh: 'iPhone 手機' },
  { group: '物品', id: 'android', zh: 'Android 手機' },
  { group: '物品', id: 'battery', zh: '電池' },
  { group: '物品', id: 'magnetic-tiles', zh: '磁力片' },
  { group: '物品', id: 'water-balloon', zh: '水球' },
  { group: '天氣', id: 'cloud', zh: '雲朵' },
  { group: '天氣', id: 'sky', zh: '天空' },
  { group: '天氣', id: 'rain', zh: '下雨' },
  { group: '天氣', id: 'raindrop', zh: '雨滴' },
  { group: '海洋', id: 'ocean', zh: '海洋' },
  { group: '海洋', id: 'dolphin', zh: '海豚' },
  { group: '海洋', id: 'jellyfish', zh: '水母' },
  { group: '海洋', id: 'fish', zh: '魚' },
  { group: '海洋', id: 'shark', zh: '鯊魚' },
  { group: '海洋', id: 'whale', zh: '鯨魚' },
  { group: '海洋', id: 'octopus', zh: '章魚' },
  { group: '海洋', id: 'crab', zh: '螃蟹' },
];

const ALIASES = {
  chick: 'chicken',
  roost: 'rooster',
  oldman: 'old-man',
  grape: 'grapes',
  'fried-chicken': 'drumstick',
  'food.chicken': 'drumstick',
  'cell-phone': 'phone',
  cellphone: 'phone',
  'mobile-phone': 'phone',
  notebook: 'laptop',
  'magnet-tiles': 'magnetic-tiles',
  biscuit: 'cookie',
  'pop-corn': 'popcorn',
  waterballoon: 'water-balloon',
  'rain-drop': 'raindrop',
  'jelly-fish': 'jellyfish',
  'santa-claus': 'santa',
  elk: 'reindeer',
  deer: 'reindeer',
  'gift-box': 'gift',
  present: 'gift',
  snowflake: 'snow',
  candycane: 'candy-cane',
  'christmas-lights': 'star-lights',
  gingerbread: 'gingerbread-house',
  '聖誕星星燈飾': 'star-lights',
  'shoot-star': 'shooting-star',
  'xmas-tree': 'christmas-tree',
  christmastree: 'christmas-tree',
  'light-bulb': 'bulb',
  halloween: 'halloween-can',
  jackpot: 'jackpot-can',
};

// 代號（含別名、不分大小寫）→ 清單項目；不認得回傳 null
export function findModel(id) {
  const key = String(id || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
  const real = Object.hasOwn(ALIASES, key) ? ALIASES[key] : key;
  // 也接受中文名稱
  return CATALOG.find((m) => m.id === real || m.zh === key) || null;
}

// ---- 基本零件 ----
function kit(THREE) {
  const cache = new Map();
  const mat = (color, extra) => {
    if (extra) return new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0, ...extra });
    if (!cache.has(color)) cache.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0 }));
    return cache.get(color);
  };
  const group = (parent, x = 0, y = 0, z = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent?.add(g);
    return g;
  };
  const mesh = (parent, geo, color, [x, y, z] = [0, 0, 0], { scale, rot, material } = {}) => {
    const m = new THREE.Mesh(geo, material || mat(color));
    m.position.set(x, y, z);
    if (scale) m.scale.set(...scale);
    if (rot) m.rotation.set(...rot);
    parent.add(m);
    return m;
  };
  const ball = (p, r, color, pos, o) => mesh(p, new THREE.SphereGeometry(r, 24, 18), color, pos, o);
  const capsule = (p, r, len, color, pos, o) => mesh(p, new THREE.CapsuleGeometry(r, len, 8, 16), color, pos, o);
  const cone = (p, r, h, color, pos, o) => mesh(p, new THREE.ConeGeometry(r, h, 20), color, pos, o);
  const cyl = (p, top, bottom, h, color, pos, o) => mesh(p, new THREE.CylinderGeometry(top, bottom, h, 24), color, pos, o);
  const torus = (p, r, tube, arc, color, pos, o) => mesh(p, new THREE.TorusGeometry(r, tube, 8, 32, arc), color, pos, o);
  const tube = (p, points, r, color, pos, o) => {
    const curve = new THREE.CatmullRomCurve3(points.map((v) => new THREE.Vector3(...v)));
    return mesh(p, new THREE.TubeGeometry(curve, 32, r, 10), color, pos, o);
  };

  // 大眼睛（含亮點）、腮紅、微笑。貼在以 (cx,cy,cz) 為心、半徑 r 的球面上
  const face = (p, [cx, cy, cz], r, { spread = 0.34, up = 0.06, eye = 0.11, mouth = true, blush = true, depth = 1 } = {}) => {
    const surface = (dx, dy) => cz + Math.sqrt(Math.max(r * r - dx * dx - dy * dy, 0)) * depth;
    for (const s of [-1, 1]) {
      const dx = s * spread * r, dy = up * r;
      const z = surface(dx, dy);
      ball(p, eye * r, 0x2a1d18, [cx + dx, cy + dy, z - eye * r * 0.35], { scale: [1, 1.2, 0.8] });
      ball(p, eye * r * 0.36, 0xffffff, [cx + dx + eye * r * 0.3, cy + dy + eye * r * 0.45, z + eye * r * 0.45]);
      if (blush) {
        const bx = s * (spread + 0.22) * r, by = (up - 0.22) * r;
        const b = ball(p, 0.11 * r, 0xff8fa3, [cx + bx, cy + by, surface(bx, by) - 0.03 * r], { scale: [1.2, 0.7, 0.3] });
        b.rotation.y = Math.asin(Math.max(-1, Math.min(1, bx / r)));
      }
    }
    if (mouth) {
      const dy = (up - 0.26) * r;
      torus(p, 0.11 * r, 0.026 * r, Math.PI, 0x8a3b3b, [cx, cy + dy, surface(0, dy) + 0.01 * r], { rot: [0, 0, Math.PI] });
    }
  };

  return { mat, group, mesh, ball, capsule, cone, cyl, torus, tube, face };
}

// ---- 動物 ----
function birdBase(K, obj, { body, belly, wing, beak = 0xffa31a, leg = 0xff9a1f, size = 1 }) {
  const { group, ball, cone, cyl, face } = K;
  const root = group(obj);
  root.scale.setScalar(size);
  for (const s of [-1, 1]) {
    cyl(root, 0.035, 0.035, 0.28, leg, [s * 0.18, 0.14, 0.02]);
    ball(root, 0.09, leg, [s * 0.18, 0.03, 0.1], { scale: [1, 0.35, 1.5] });
  }
  ball(root, 0.52, body, [0, 0.72, 0]);
  ball(root, 0.4, belly, [0, 0.64, 0.17]);
  ball(root, 0.4, body, [0, 1.35, 0.08]);
  face(root, [0, 1.35, 0.08], 0.4, { mouth: false, eye: 0.13, spread: 0.4 });
  cone(root, 0.09, 0.18, beak, [0, 1.28, 0.54], { rot: [Math.PI / 2, 0, 0] });
  const wings = [-1, 1].map((s) => {
    const pivot = group(root, s * 0.46, 0.92, 0);
    ball(pivot, 0.24, wing, [s * 0.06, -0.18, 0], { scale: [0.45, 1.15, 0.85] });
    return { pivot, s };
  });
  const flap = (t, speed = 3, amp = 0.18) => {
    for (const { pivot, s } of wings) pivot.rotation.z = s * (0.25 + Math.abs(Math.sin(t * speed)) * amp);
  };
  flap(0);
  return { root, flap };
}

function comb(K, root, size) {
  const { ball } = K;
  [[-0.1, 1.72, 0.02, 0.8], [0.02, 1.79, 0.12, 1], [0.0, 1.73, 0.27, 0.75]].forEach(([, y, z, k]) => {
    ball(root, 0.11 * size * k, 0xe53935, [0, y + (size - 1) * 0.06, z], { scale: [0.6, 1.2, 1] });
  });
  ball(root, 0.07 * size, 0xe53935, [0, 1.13, 0.46], { scale: [0.8, 1.4, 0.7] });
}

const animals = {
  chicken(K, obj) {
    const { ball, cyl, face, group } = K;
    for (const s of [-1, 1]) {
      cyl(obj, 0.035, 0.035, 0.2, 0xff9a1f, [s * 0.2, 0.1, 0]);
      ball(obj, 0.1, 0xff9a1f, [s * 0.2, 0.02, 0.08], { scale: [1, 0.35, 1.5] });
    }
    ball(obj, 0.6, 0xffdf4d, [0, 0.72, 0]);
    face(obj, [0, 0.72, 0], 0.6, { mouth: false, eye: 0.12, up: 0.2 });
    ball(obj, 0.11, 0xff9a1f, [0, 0.72, 0.6], { scale: [1.3, 0.7, 1] });
    for (const [x, r] of [[-0.06, -0.3], [0.04, 0.1], [0.12, 0.5]]) {
      ball(obj, 0.05, 0xffdf4d, [x, 1.38, 0], { scale: [0.7, 2.2, 0.7], rot: [0, 0, -r] });
    }
    const wings = [-1, 1].map((s) => {
      const p = group(obj, s * 0.55, 0.75, 0);
      ball(p, 0.2, 0xffcf33, [s * 0.05, -0.08, 0], { scale: [0.55, 1.1, 0.8] });
      return { p, s };
    });
    return { update: (t) => wings.forEach(({ p, s }) => { p.rotation.z = s * (0.3 + Math.abs(Math.sin(t * 4)) * 0.3); }) };
  },

  hen(K, obj) {
    const b = birdBase(K, obj, { body: 0xfff4e0, belly: 0xffffff, wing: 0xf0d9b0 });
    comb(K, b.root, 0.8);
    for (const x of [-0.14, 0, 0.14]) K.ball(b.root, 0.13, 0xf0d9b0, [x, 0.95 - Math.abs(x), -0.52], { scale: [0.7, 1.6, 0.8], rot: [-0.6, 0, -x * 2] });
    return { update: (t) => b.flap(t, 2.5) };
  },

  rooster(K, obj) {
    const b = birdBase(K, obj, { body: 0xd9772f, belly: 0xf3b05a, wing: 0x8a3b1f, beak: 0xffc928 });
    comb(K, b.root, 1.35);
    const tail = K.group(b.root, 0, 0.8, -0.4);
    [0x1d8a6b, 0x1f4e9c, 0x7b2f8f, 0x1d8a6b, 0xc0392b].forEach((color, i) => {
      const x = (i - 2) * 0.13;
      K.tube(tail, [[x * 0.3, 0, 0], [x, 0.55, -0.25], [x * 1.8, 0.65 - Math.abs(x), -0.6], [x * 2.2, 0.25, -0.75]], 0.065, color);
    });
    return { update: (t) => { b.flap(t, 3); tail.rotation.x = Math.sin(t * 2) * 0.06; } };
  },

  bird(K, obj) {
    const b = birdBase(K, obj, { body: 0x4fc3f7, belly: 0xe8f8ff, wing: 0x1e88e5 });
    for (const [x, r] of [[-0.05, 0.3], [0.07, -0.3]]) K.ball(b.root, 0.05, 0x1e88e5, [x, 1.78, 0.05], { scale: [0.7, 2.2, 0.7], rot: [0, 0, r] });
    for (const x of [-0.1, 0.1]) K.ball(b.root, 0.12, 0x1e88e5, [x, 0.62, -0.55], { scale: [0.55, 0.35, 2], rot: [0.4, x, 0] });
    return { update: (t) => b.flap(t, 7, 0.9) };
  },

  cat(K, obj) {
    const { ball, capsule, cone, cyl, face, group, tube } = K;
    const fur = 0xffa94d, cream = 0xfff1dc, stripe = 0xe07b1f;
    ball(obj, 0.45, fur, [0, 0.5, 0], { scale: [1, 1.1, 0.9] });
    ball(obj, 0.3, cream, [0, 0.46, 0.2]);
    for (const s of [-1, 1]) {
      capsule(obj, 0.11, 0.18, fur, [s * 0.2, 0.2, 0.34]);
      ball(obj, 0.12, cream, [s * 0.2, 0.07, 0.4], { scale: [1, 0.6, 1.2] });
      cone(obj, 0.2, 0.36, fur, [s * 0.36, 1.72, 0], { rot: [0, 0, -s * 0.4] });
      cone(obj, 0.11, 0.22, 0xff9fb0, [s * 0.35, 1.7, 0.1], { rot: [0, 0, -s * 0.4] });
    }
    ball(obj, 0.58, fur, [0, 1.3, 0.05]);
    ball(obj, 0.22, cream, [0, 1.13, 0.45], { scale: [1.3, 0.75, 0.7] });
    face(obj, [0, 1.3, 0.05], 0.58, { mouth: false, eye: 0.13, up: 0.1 });
    ball(obj, 0.05, 0xff6f91, [0, 1.2, 0.63]);
    for (const s of [-1, 1]) {
      K.torus(obj, 0.055, 0.012, Math.PI, 0x8a3b3b, [s * 0.055, 1.14, 0.62], { rot: [0, 0, Math.PI] });
      for (const a of [-0.18, 0, 0.18]) cyl(obj, 0.007, 0.007, 0.36, 0x8a5a2b, [s * 0.5, 1.15 + a * 0.4, 0.47], { rot: [0, s * 0.35, Math.PI / 2 + s * a] });
    }
    for (const x of [-0.14, 0, 0.14]) ball(obj, 0.05, stripe, [x, 1.78 - Math.abs(x) * 0.3, 0.33], { scale: [0.6, 2, 0.6], rot: [0.7, 0, 0] });
    const tail = group(obj, 0, 0.3, -0.35);
    tube(tail, [[0, 0, 0], [0.45, 0.05, -0.15], [0.75, 0.45, -0.1], [0.62, 0.9, 0]], 0.09, fur);
    ball(tail, 0.095, cream, [0.62, 0.9, 0]);
    return { update: (t) => { tail.rotation.z = Math.sin(t * 2.5) * 0.18; } };
  },

  dog(K, obj) {
    const { ball, capsule, face, group, torus } = K;
    const fur = 0xc98a4b, cream = 0xfff1dc, ear = 0x8d5524;
    ball(obj, 0.45, fur, [0, 0.52, 0], { scale: [1, 1.1, 0.9] });
    ball(obj, 0.3, cream, [0, 0.46, 0.2]);
    for (const s of [-1, 1]) {
      capsule(obj, 0.12, 0.2, fur, [s * 0.21, 0.22, 0.32]);
      ball(obj, 0.13, cream, [s * 0.21, 0.07, 0.38], { scale: [1, 0.6, 1.2] });
    }
    torus(obj, 0.3, 0.05, Math.PI * 2, 0xe53935, [0, 0.92, 0.04], { rot: [Math.PI / 2, 0, 0] });
    ball(obj, 0.07, 0xffd54a, [0, 0.86, 0.39]);
    ball(obj, 0.56, fur, [0, 1.38, 0.05]);
    ball(obj, 0.26, cream, [0, 1.18, 0.47], { scale: [1.2, 0.9, 0.9] });
    face(obj, [0, 1.38, 0.05], 0.56, { mouth: false, eye: 0.13, up: 0.12 });
    ball(obj, 0.09, 0x2a1d18, [0, 1.29, 0.72], { scale: [1.3, 0.9, 0.8] });
    ball(obj, 0.09, 0xff7b93, [0.02, 1.03, 0.64], { scale: [0.9, 1.3, 0.4] });
    for (const s of [-1, 1]) torus(obj, 0.07, 0.014, Math.PI, 0x5d3a1a, [s * 0.07, 1.15, 0.69], { rot: [0, 0, Math.PI] });
    const ears = [-1, 1].map((s) => {
      const p = group(obj, s * 0.45, 1.75, 0);
      ball(p, 0.2, ear, [s * 0.14, -0.3, 0], { scale: [0.75, 1.8, 0.5], rot: [0, 0, s * 0.25] });
      return { p, s };
    });
    const tail = group(obj, 0, 0.5, -0.38);
    capsule(tail, 0.08, 0.35, fur, [0, 0.2, -0.1], { rot: [-0.5, 0, 0] });
    return {
      update: (t) => {
        tail.rotation.z = Math.sin(t * 9) * 0.5;
        ears.forEach(({ p, s }) => { p.rotation.z = s * Math.abs(Math.sin(t * 2)) * 0.08; });
      },
    };
  },

  mouse(K, obj) {
    const { ball, cyl, face, group, tube } = K;
    const fur = 0xb8bec9, pink = 0xffb3c1;
    ball(obj, 0.4, fur, [0, 0.45, 0], { scale: [1, 1.1, 0.9] });
    ball(obj, 0.27, 0xf1f3f6, [0, 0.42, 0.18]);
    for (const s of [-1, 1]) {
      ball(obj, 0.12, pink, [s * 0.2, 0.06, 0.25], { scale: [1, 0.55, 1.5] });
      ball(obj, 0.11, pink, [s * 0.34, 0.6, 0.28]);
      ball(obj, 0.3, fur, [s * 0.46, 1.55, -0.05], { scale: [1, 1, 0.3], rot: [0, s * 0.25, 0] });
      ball(obj, 0.2, pink, [s * 0.46, 1.55, 0.03], { scale: [1, 1, 0.2], rot: [0, s * 0.25, 0] });
    }
    ball(obj, 0.5, fur, [0, 1.12, 0.05], { scale: [1, 0.95, 1] });
    face(obj, [0, 1.12, 0.05], 0.5, { mouth: false, eye: 0.14, up: 0.1 });
    ball(obj, 0.08, 0xff6f91, [0, 1.02, 0.57]);
    for (const s of [-1, 1]) {
      for (const a of [-0.2, 0.05]) cyl(obj, 0.006, 0.006, 0.34, 0x6b7280, [s * 0.44, 0.98 + a * 0.4, 0.44], { rot: [0, s * 0.35, Math.PI / 2 + s * a] });
      ball(obj, 0.04, 0xffffff, [s * 0.033, 0.9, 0.51], { scale: [0.8, 1.3, 0.5] });
    }
    const tail = group(obj, 0, 0.2, -0.32);
    tube(tail, [[0, 0, 0], [0.4, -0.12, -0.1], [0.75, 0.05, 0.1], [0.68, 0.5, 0.2], [0.82, 0.68, 0.2]], 0.035, pink);
    return { update: (t) => { tail.rotation.z = Math.sin(t * 3) * 0.14; } };
  },
};

// ---- 景物 ----
const scenery = {
  car(K, obj, THREE) {
    const { ball, capsule, cyl, face, group } = K;
    const turn = group(obj); // 稍微側身，看得出車型
    turn.rotation.y = -0.35;
    const red = 0xff5a5f, glass = 0xbfe9ff;
    capsule(turn, 0.34, 0.8, red, [0, 0.52, 0], { rot: [0, 0, Math.PI / 2], scale: [0.95, 1, 1.25] });
    ball(turn, 0.46, red, [-0.05, 0.82, 0], { scale: [1.15, 0.85, 0.85] });
    ball(turn, 0.34, glass, [-0.05, 0.9, 0.14], { scale: [1.2, 0.75, 0.85] });
    const wheels = [];
    for (const x of [-0.45, 0.45]) {
      for (const z of [-0.4, 0.4]) {
        const w = group(turn, x, 0.23, z);
        cyl(w, 0.23, 0.23, 0.16, 0x2b2f38, [0, 0, 0], { rot: [Math.PI / 2, 0, 0] });
        cyl(w, 0.1, 0.1, 0.18, 0xe8ecf2, [0, 0, 0], { rot: [Math.PI / 2, 0, 0] });
        K.mesh(w, new THREE.BoxGeometry(0.16, 0.035, 0.2), 0x9aa3b2);
        wheels.push(w);
      }
    }
    face(turn, [0, 0.55, 0], 0.45, { spread: 0.45, up: 0.06, eye: 0.15 });
    for (const x of [-0.66, 0.66]) ball(turn, 0.08, 0xffe066, [x, 0.55, 0.28], { material: K.mat(0xffe066, { emissive: 0xffc400, emissiveIntensity: 0.6 }) });
    return { update: (t) => { wheels.forEach((w) => { w.rotation.z = -t * 3; }); turn.position.y = Math.abs(Math.sin(t * 7)) * 0.015; } };
  },

  sea(K, obj, THREE) {
    const { ball, cyl, face, group, mesh, cone } = K;
    cyl(obj, 1, 0.82, 0.38, 0x1565c0, [0, 0.19, 0]);
    const geo = new THREE.CircleGeometry(1, 48, 0, Math.PI * 2);
    // 圓盤只有外圈頂點，改用多圈網格才能起伏
    geo.dispose();
    const surfaceGeo = new THREE.RingGeometry(0.001, 1, 48, 10);
    surfaceGeo.rotateX(-Math.PI / 2);
    mesh(obj, surfaceGeo, 0, [0, 0.42, 0], { material: K.mat(0x35b6e8, { roughness: 0.25, side: THREE.DoubleSide }) });
    const pos = surfaceGeo.attributes.position;
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      ball(obj, 0.08, 0xf2fbff, [Math.cos(a) * 0.98, 0.38, Math.sin(a) * 0.98], { scale: [1, 0.6, 1] });
    }
    // 小鯨魚
    const whale = group(obj, -0.15, 0.76, 0.2);
    ball(whale, 0.38, 0x5c7cfa, [0, 0, 0], { scale: [1.15, 0.9, 1] });
    ball(whale, 0.3, 0xdbe4ff, [0, -0.1, 0.14], { scale: [1.15, 0.75, 0.9] });
    face(whale, [0, 0, 0], 0.38, { spread: 0.5, up: 0.12, eye: 0.13 });
    for (const s of [-1, 1]) ball(whale, 0.12, 0x5c7cfa, [s * 0.14 + 0.52, 0.2, -0.15], { scale: [1.3, 0.5, 0.8], rot: [0, 0, s * 0.6] });
    const spout = group(whale, 0, 0.36, 0);
    cyl(spout, 0.025, 0.04, 0.3, 0xbdeeff, [0, 0.12, 0]);
    for (const [x, y] of [[0, 0.32], [-0.14, 0.26], [0.14, 0.26]]) ball(spout, 0.07, 0xbdeeff, [x, y, 0]);
    // 帆船
    const boat = group(obj, 0.55, 0.5, -0.35);
    ball(boat, 0.2, 0xb5651d, [0, 0, 0], { scale: [1.3, 0.55, 0.7] });
    cyl(boat, 0.018, 0.018, 0.55, 0x6d4c41, [0, 0.28, 0]);
    cone(boat, 0.2, 0.42, 0xffffff, [0.12, 0.32, 0], { scale: [1, 1, 0.15] });
    return {
      update: (t) => {
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), z = pos.getZ(i);
          pos.setY(i, Math.sin(x * 5 + t * 2.4) * 0.035 + Math.cos(z * 6 + t * 1.7) * 0.03);
        }
        pos.needsUpdate = true;
        surfaceGeo.computeVertexNormals();
        whale.position.y = 0.76 + Math.sin(t * 1.6) * 0.04;
        spout.scale.y = 0.75 + Math.abs(Math.sin(t * 2.2)) * 0.35;
        boat.rotation.z = Math.sin(t * 2) * 0.12;
      },
    };
  },

  aurora(K, obj, THREE) {
    const { ball, cone, cyl, face, group, mesh } = K;
    ball(obj, 1, 0xf4f9ff, [0, 0.02, 0], { scale: [1.05, 0.2, 0.55] });
    for (const [x, h] of [[-0.72, 0.55], [-0.5, 0.36], [0.74, 0.48]]) {
      cyl(obj, 0.035, 0.045, 0.14, 0x6d4c41, [x, 0.22, 0]);
      cone(obj, h * 0.34, h, 0x1f7a5a, [x, 0.26 + h / 2, 0]);
      cone(obj, h * 0.17, h * 0.4, 0xf4f9ff, [x, 0.27 + h * 0.82, 0]);
    }
    const bear = group(obj, 0.12, 0.2, 0.2);
    ball(bear, 0.24, 0xffffff, [0, 0.14, 0]);
    ball(bear, 0.21, 0xffffff, [0, 0.45, 0.04]);
    for (const s of [-1, 1]) ball(bear, 0.065, 0xffffff, [s * 0.14, 0.63, 0]);
    face(bear, [0, 0.45, 0.04], 0.21, { eye: 0.14, spread: 0.4 });
    ball(bear, 0.035, 0x2a1d18, [0, 0.43, 0.25]);
    // 光簾：頂點色由下往上淡出，左右飄動
    const curtains = [
      [0x2dffa0, 0x8a5cff, 1.05, -0.3, 0],
      [0x35e0ff, 0x42ff8f, 1.25, -0.45, 1.7],
      [0xb26bff, 0xff6fd8, 1.45, -0.6, 3.1],
    ].map(([low, high, y, z, phase]) => {
      const geo = new THREE.PlaneGeometry(1.9, 0.75, 48, 4);
      const a = new THREE.Color(low), b = new THREE.Color(high);
      const p = geo.attributes.position;
      const colors = [];
      for (let i = 0; i < p.count; i++) {
        const v = p.getY(i) / 0.75 + 0.5; // 0 下緣、1 上緣
        const c = a.clone().lerp(b, v);
        colors.push(c.r, c.g, c.b, Math.sin(Math.min(v * 0.85 + 0.15, 1) * Math.PI) * (0.6 + 0.4 * Math.abs(Math.sin(p.getX(i) * 9 + phase))));
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
      const material = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false });
      mesh(obj, geo, 0, [0, y, z], { material });
      return { geo, p, base: Float32Array.from(p.array), phase };
    });
    const stars = [[-0.8, 1.75], [-0.35, 1.95], [0.3, 1.85], [0.82, 1.7], [0.55, 1.15]].map(([x, y]) =>
      mesh(obj, new THREE.OctahedronGeometry(0.05), 0, [x, y, -0.2], { material: new THREE.MeshBasicMaterial({ color: 0xfff3a0 }) }));
    const wave = (t) => {
      for (const { geo, p, base, phase } of curtains) {
        for (let i = 0; i < p.count; i++) {
          const x = base[i * 3];
          p.setY(i, base[i * 3 + 1] + Math.sin(x * 3.5 + t * 1.3 + phase) * 0.13);
          p.setZ(i, Math.sin(x * 5 - t + phase) * 0.12);
        }
        p.needsUpdate = true;
        geo.computeBoundingSphere();
      }
      stars.forEach((s, i) => s.scale.setScalar(0.7 + Math.abs(Math.sin(t * 2 + i)) * 0.7));
    };
    wave(0);
    return { update: wave };
  },
};

// ---- 人物 ----
function person(K, obj, {
  skin = 0xffd9b8, shirt, bottom, hair, style, skirt = false, glasses = false, beard = null,
  mustache = null, cane = false, tie = null, bow = null, shawl = null, shoe = 0x5d4037,
} = {}) {
  const { group, ball, capsule, cone, cyl, torus, tube, face } = K;
  for (const s of [-1, 1]) {
    capsule(obj, 0.085, 0.22, skirt ? skin : bottom, [s * 0.14, 0.24, 0]);
    ball(obj, 0.11, shoe, [s * 0.14, 0.07, 0.05], { scale: [1, 0.65, 1.4] });
  }
  if (skirt) cyl(obj, 0.22, 0.42, 0.52, bottom, [0, 0.6, 0]);
  else cyl(obj, 0.27, 0.25, 0.2, bottom, [0, 0.46, 0]);
  capsule(obj, 0.25, 0.2, shirt, [0, 0.77, 0]);
  if (shawl) cone(obj, 0.38, 0.32, shawl, [0, 0.93, 0]);
  if (tie) cone(obj, 0.06, 0.26, tie, [0, 0.82, 0.255], { rot: [Math.PI, 0, 0], scale: [1, 1, 0.4] });
  const arms = [-1, 1].map((s) => {
    const pivot = group(obj, s * 0.27, 0.93, 0);
    pivot.rotation.z = s * 0.35;
    capsule(pivot, 0.075, 0.24, shirt, [0, -0.17, 0]);
    ball(pivot, 0.085, skin, [0, -0.37, 0]);
    return pivot;
  });

  const head = group(obj, 0, 1.52, 0);
  const R = 0.52;
  ball(head, R, skin, [0, 0, 0]);
  for (const s of [-1, 1]) ball(head, 0.1, skin, [s * 0.51, -0.05, 0], { scale: [0.6, 1, 1] });
  face(head, [0, 0, 0], R, { mouth: !mustache && !beard, up: -0.04, spread: 0.36, eye: 0.11 });
  ball(head, 0.045, 0xf2b48c, [0, -0.13, R]);

  // 半球形髮蓋，往後傾露出臉
  const cap = (theta = Math.PI * 0.5, tilt = -0.5, r = R * 1.06) =>
    K.mesh(head, new K.Sphere(r, 32, 20, 0, Math.PI * 2, 0, theta), hair, [0, 0, 0], { rot: [tilt, 0, 0] });
  if (style === 'short') {
    cap();
    for (const x of [-0.18, 0, 0.18]) ball(head, 0.15, hair, [x, 0.42 - Math.abs(x) * 0.2, 0.3], { scale: [1.1, 0.7, 0.9] });
  } else if (style === 'pigtails') {
    cap(Math.PI * 0.52);
    for (const s of [-1, 1]) {
      ball(head, 0.21, hair, [s * 0.64, 0.02, -0.05], { scale: [0.9, 1.25, 0.9] });
      ball(head, 0.07, bow || 0xff5a8a, [s * 0.52, 0.22, 0.02]);
    }
  } else if (style === 'long') {
    cap(Math.PI * 0.52);
    ball(head, 0.52, hair, [0, -0.2, -0.17], { scale: [1.12, 1.15, 0.75] });
    for (const s of [-1, 1]) capsule(head, 0.13, 0.42, hair, [s * 0.47, -0.22, 0.02], { rot: [0, 0, s * 0.12] });
  } else if (style === 'bun') {
    cap(Math.PI * 0.5);
    ball(head, 0.24, hair, [0, 0.56, -0.12]);
    for (const s of [-1, 1]) ball(head, 0.16, hair, [s * 0.4, 0.22, 0.2], { scale: [0.8, 1, 0.8] });
  } else if (style === 'sides') {
    for (const s of [-1, 1]) {
      ball(head, 0.18, hair, [s * 0.44, 0.08, -0.08]);
      ball(head, 0.16, hair, [s * 0.28, 0.02, -0.38]);
    }
    tube(head, [[-0.05, 0.5, 0.05], [0.02, 0.64, 0.1], [0.12, 0.62, 0.16]], 0.018, hair);
  }
  if (bow && style !== 'pigtails') {
    for (const s of [-1, 1]) cone(head, 0.1, 0.2, bow, [0.28 + s * 0.1, 0.48, 0.2], { rot: [0, 0, s * Math.PI / 2] });
    ball(head, 0.05, bow, [0.28, 0.48, 0.2]);
  }
  if (glasses) {
    for (const s of [-1, 1]) torus(head, 0.12, 0.016, Math.PI * 2, 0x4a4a55, [s * 0.19, -0.02, 0.52]);
    cyl(head, 0.012, 0.012, 0.14, 0x4a4a55, [0, -0.01, 0.53], { rot: [0, 0, Math.PI / 2] });
  }
  if (mustache) {
    for (const s of [-1, 1]) ball(head, 0.09, mustache, [s * 0.09, -0.22, 0.48], { scale: [1.5, 0.65, 0.6], rot: [0, 0, -s * 0.3] });
  }
  if (beard) {
    ball(head, 0.27, beard, [0, -0.39, 0.26], { scale: [1.3, 0.9, 0.85] });
    for (const s of [-1, 1]) ball(head, 0.09, beard, [s * 0.1, -0.21, 0.48], { scale: [1.5, 0.65, 0.6], rot: [0, 0, -s * 0.3] });
  }
  if (cane) {
    cyl(obj, 0.025, 0.025, 0.66, 0x8d5524, [0.52, 0.33, 0.12]);
    torus(obj, 0.07, 0.025, Math.PI, 0x8d5524, [0.45, 0.66, 0.12]);
  }
  return { arm: arms[cane ? 0 : 1], head };
}

const P = {
  boy: { shirt: 0x42a5f5, bottom: 0x37474f, hair: 0x5d4037, style: 'short', shoe: 0xe53935 },
  girl: { shirt: 0xff8fb1, bottom: 0xff6f9c, hair: 0x6d4c41, style: 'pigtails', skirt: true, bow: 0xffd54a, shoe: 0xd81b60 },
  woman: { shirt: 0xab7df0, bottom: 0x8e5ad6, hair: 0x3e2723, style: 'long', skirt: true, bow: 0xff5a8a, shoe: 0x6a1b9a },
  man: { shirt: 0x66bb6a, bottom: 0x3949ab, hair: 0x2b1b14, style: 'short', tie: 0xe53935 },
  'old-man': { shirt: 0x90a4ae, bottom: 0x6d4c41, hair: 0xe8e8ee, style: 'sides', mustache: 0xe8e8ee, cane: true },
  grandpa: { shirt: 0xc58b4e, bottom: 0x455a64, hair: 0xf5f5f7, style: 'sides', glasses: true, beard: 0xf5f5f7 },
  grandma: { shirt: 0xf48fb1, bottom: 0x7e57c2, hair: 0xd5d8e0, style: 'bun', skirt: true, glasses: true, shawl: 0x4db6ac },
};

function single(name) {
  return (K, obj) => {
    const { arm, head } = person(K, obj, P[name]);
    return { arm, update: (t) => { head.rotation.z = Math.sin(t * 1.4) * 0.05; } };
  };
}

// 三人組：中間站前面
function trio(base, looks) {
  return (K, obj) => {
    const members = looks.map((look, i) => {
      const g = K.group(obj, (i - 1) * 0.98, 0, i === 1 ? 0.3 : -0.1);
      const made = person(K, g, { ...P[base], ...look });
      return { ...made, phase: i * 1.8 };
    });
    return {
      arm: members[2].arm,
      update: (t) => members.forEach((m) => { m.head.rotation.z = Math.sin(t * 1.6 + m.phase) * 0.08; }),
    };
  };
}

const people = {
  boy: single('boy'),
  girl: single('girl'),
  woman: single('woman'),
  man: single('man'),
  'old-man': single('old-man'),
  grandpa: single('grandpa'),
  grandma: single('grandma'),
  women: trio('woman', [
    { shirt: 0x4dd0e1, bottom: 0x26a69a, hair: 0xa1662f, style: 'bun', bow: null },
    {},
    { shirt: 0xffb74d, bottom: 0xff8a65, hair: 0x1f1412, style: 'pigtails', bow: 0x42a5f5 },
  ]),
  men: trio('man', [
    { shirt: 0x42a5f5, bottom: 0x37474f, hair: 0x8d5a2b, tie: null },
    {},
    { shirt: 0xffa726, bottom: 0x455a64, hair: 0x1f1412, tie: null, mustache: 0x1f1412 },
  ]),
};

// ---- 水果與食物 ----
function leaf(K, p, pos, rot, size = 1) {
  K.ball(p, 0.16 * size, 0x5cb85c, pos, { scale: [1.5, 0.35, 0.8], rot });
}

function feet(K, obj, color, spread = 0.22) {
  for (const s of [-1, 1]) K.ball(obj, 0.11, color, [s * spread, 0.05, 0.08], { scale: [1, 0.55, 1.4] });
}

const food = {
  apple(K, obj) {
    const { ball, cyl, face } = K;
    feet(K, obj, 0xb71c1c);
    for (const s of [-1, 1]) ball(obj, 0.52, 0xf4433c, [s * 0.14, 0.64, 0], { scale: [1, 1.08, 1.05] });
    cyl(obj, 0.035, 0.05, 0.3, 0x6d4c41, [0, 1.25, 0], { rot: [0, 0, -0.25] });
    leaf(K, obj, [0.25, 1.28, 0], [0, 0, 0.4]);
    face(obj, [0, 0.66, 0.02], 0.57, { spread: 0.38, depth: 1.02 });
  },

  orange(K, obj) {
    const { ball, cyl, face } = K;
    feet(K, obj, 0xe65100);
    ball(obj, 0.62, 0xffa126, [0, 0.68, 0], { scale: [1.05, 0.97, 1] });
    cyl(obj, 0.07, 0.09, 0.07, 0x558b2f, [0, 1.29, 0]);
    leaf(K, obj, [0.22, 1.32, 0], [0, 0, 0.25]);
    face(obj, [0, 0.68, 0], 0.62);
  },

  banana(K, obj, THREE) {
    const curve = new THREE.CatmullRomCurve3([[0.22, 0.1, 0], [-0.12, 0.45, 0], [-0.2, 0.95, 0], [-0.05, 1.45, 0], [0.3, 1.8, 0]].map((v) => new THREE.Vector3(...v)));
    const seg = 48, sides = 20;
    const geo = new THREE.TubeGeometry(curve, seg, 0.3, sides);
    const p = geo.attributes.position;
    // 兩端收細
    for (let i = 0; i <= seg; i++) {
      const u = i / seg;
      const c = curve.getPointAt(u);
      const k = 0.2 + 0.8 * Math.pow(Math.sin(Math.PI * (0.04 + u * 0.92)), 0.55);
      for (let j = 0; j <= sides; j++) {
        const n = i * (sides + 1) + j;
        p.setXYZ(n, c.x + (p.getX(n) - c.x) * k, c.y + (p.getY(n) - c.y) * k, c.z + (p.getZ(n) - c.z) * k);
      }
    }
    geo.computeVertexNormals();
    K.mesh(obj, geo, 0xffd83b);
    K.ball(obj, 0.085, 0x6d4c41, [0.22, 0.1, 0]);
    K.cyl(obj, 0.05, 0.085, 0.22, 0x8d6e3a, [0.34, 1.85, 0], { rot: [0, 0, -0.85] });
    K.face(obj, [-0.19, 0.95, 0], 0.3, { spread: 0.42, eye: 0.16, up: 0.12 });
  },

  grapes(K, obj) {
    const { ball, cyl, face, tube } = K;
    const rows = [[0.14, [0]], [0.4, [-0.2, 0.2]], [0.68, [-0.38, 0, 0.38]], [0.98, [-0.52, -0.18, 0.18, 0.52]], [1.26, [-0.34, 0, 0.34]]];
    rows.forEach(([y, xs], r) => xs.forEach((x, i) => {
      ball(obj, 0.23, (r + i) % 2 ? 0x8e44c9 : 0x7b35b5, [x, y, -0.12 + ((r + i) % 2) * 0.08]);
      ball(obj, 0.04, 0xd9b8f5, [x - 0.07, y + 0.09, 0.1 + ((r + i) % 2) * 0.08]);
    }));
    ball(obj, 0.38, 0x9b51d6, [0, 0.82, 0.14]);
    face(obj, [0, 0.82, 0.14], 0.38, { spread: 0.4, eye: 0.13 });
    cyl(obj, 0.04, 0.05, 0.3, 0x6d4c41, [0, 1.57, -0.1]);
    leaf(K, obj, [-0.27, 1.55, -0.05], [0.3, 0, -0.35], 1.3);
    leaf(K, obj, [0.28, 1.55, -0.05], [0.3, 0, 0.35], 1.3);
    tube(obj, [[0.02, 1.62, -0.1], [0.2, 1.78, 0], [0.08, 1.86, 0], [0.04, 1.76, 0]], 0.018, 0x5cb85c);
  },

  strawberry(K, obj, THREE) {
    const profile = [[0.001, 0.05], [0.2, 0.14], [0.42, 0.4], [0.58, 0.75], [0.6, 1.02], [0.45, 1.24], [0.2, 1.32], [0.001, 1.3]];
    K.mesh(obj, new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 32), 0xf0344f);
    for (const [y, r, n, o] of [[0.36, 0.39, 7, 0.4], [0.62, 0.53, 10, 0], [0.98, 0.6, 11, 0.3], [1.19, 0.5, 9, 0]]) {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + o;
        // 臉部位置不放籽
        if (y > 0.5 && y < 1.1 && Math.cos(a) > 0.55) continue;
        K.ball(obj, 0.025, 0xffe27a, [Math.sin(a) * r, y, Math.cos(a) * r], { scale: [0.8, 1.3, 0.8] });
      }
    }
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      leaf(K, obj, [Math.sin(a) * 0.26, 1.33, Math.cos(a) * 0.26], [0, a - Math.PI / 2, -0.25], 1.1);
    }
    K.cyl(obj, 0.04, 0.05, 0.22, 0x558b2f, [0, 1.44, 0]);
    K.face(obj, [0, 0.82, 0], 0.59, { spread: 0.36, up: 0.02 });
  },

  watermelon(K, obj, THREE) {
    const slice = (r, depth, color, z) => {
      const shape = new THREE.Shape();
      shape.absarc(0, 0, r, Math.PI, Math.PI * 2, false);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 40 });
      K.mesh(obj, geo, color, [0, 1.02, z]);
    };
    slice(1, 0.3, 0x2e9e4f, -0.15);
    slice(0.9, 0.34, 0xe8f7c8, -0.17);
    slice(0.82, 0.38, 0xff4d5e, -0.19);
    for (const [x, y] of [[-0.55, 0.82], [0.55, 0.82], [-0.38, 0.5], [0.38, 0.5], [0, 0.36], [-0.14, 0.9], [0.14, 0.9]]) {
      K.ball(obj, 0.035, 0x2a1d18, [x, y, 0.22], { scale: [0.8, 1.4, 0.5] });
    }
    flatFace(K, obj, [0, 0.68, 0.235], 1.2);
    feet(K, obj, 0x1b5e20, 0.3);
  },

  pineapple(K, obj) {
    const { ball, cone, face } = K;
    feet(K, obj, 0xb76e00);
    ball(obj, 0.52, 0xffc233, [0, 0.72, 0], { scale: [1, 1.32, 1] });
    for (let row = 0; row < 6; row++) {
      const y = -0.55 + row * 0.22;
      const r = 0.52 * Math.sqrt(1 - (y / 0.69) ** 2);
      for (let i = 0; i < 12; i++) {
        const a = ((i + (row % 2) * 0.5) / 12) * Math.PI * 2;
        if (row > 0 && row < 5 && Math.cos(a) > 0.6) continue;
        cone(obj, 0.045, 0.07, 0xc98500, [Math.sin(a) * r, 0.72 + y, Math.cos(a) * r], { rot: [Math.PI / 2, a, 0], scale: [1, 1, 1] });
      }
    }
    for (const [x, z, h] of [[0, 0, 0.6], [-0.18, 0.05, 0.45], [0.18, 0.05, 0.45], [-0.08, -0.15, 0.5], [0.1, -0.14, 0.48], [0, 0.16, 0.36]]) {
      cone(obj, 0.11, h, 0x3fa34d, [x, 1.34 + h / 2, z], { rot: [z * 1.6, 0, -x * 1.8] });
    }
    face(obj, [0, 0.74, 0], 0.52, { spread: 0.36 });
  },

  drumstick(K, obj) {
    const { ball, capsule, cyl, face, group } = K;
    const leg = group(obj);
    ball(leg, 0.55, 0xd98232, [0, 1.15, 0], { scale: [1, 1.1, 0.9] });
    cyl(leg, 0.4, 0.16, 0.5, 0xd98232, [0, 0.72, 0]);
    capsule(leg, 0.1, 0.3, 0xfff3dc, [0, 0.33, 0]);
    for (const s of [-1, 1]) ball(leg, 0.13, 0xfff3dc, [s * 0.1, 0.12, 0]);
    for (const [x, y, z] of [[-0.3, 1.5, 0.25], [0.28, 1.56, 0.2], [0.05, 1.7, 0.18]]) ball(leg, 0.07, 0xf0a94f, [x, y, z], { scale: [1.4, 0.7, 0.6] });
    face(leg, [0, 1.13, 0], 0.55, { depth: 0.92 });
    return { update: (t) => { leg.rotation.z = Math.sin(t * 2.2) * 0.08; } };
  },

  egg(K, obj, THREE) {
    const R = 0.55;
    const profile = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI;
      const y = -Math.cos(a);
      profile.push(new THREE.Vector2(Math.max(Math.sin(a) * R * (1 - y * 0.1), 0.001), 0.74 + y * 0.72));
    }
    const body = K.group(obj);
    K.mesh(body, new THREE.LatheGeometry(profile, 40), 0xfff6e3);
    K.face(body, [0, 0.82, 0], 0.55, { depth: 0.99 });
    // 下半部蛋殼
    const shellGeo = new THREE.CylinderGeometry(0.64, 0.4, 0.46, 24, 1, true);
    const p = shellGeo.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, p.getY(i) + (i % 2 ? 0.1 : -0.04));
    K.mesh(obj, shellGeo, 0, [0, 0.27, 0], { material: K.mat(0xf3dcb4, { side: THREE.DoubleSide }) });
    K.ball(obj, 0.4, 0xf3dcb4, [0, 0.07, 0], { scale: [1, 0.25, 1] });
    return { update: (t) => { body.rotation.z = Math.sin(t * 2.5) * 0.06; } };
  },
};

// ---- 天空、植物、節慶、其他食物 ----
const glow = (K, color, intensity = 0.55) => K.mat(color, { emissive: color, emissiveIntensity: intensity, roughness: 0.4 });

function starShape(THREE, outer, inner, depth) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 ? inner : outer;
    shape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: outer * 0.12, bevelThickness: outer * 0.12, bevelSegments: 4 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

const more = {
  sun(K, obj, THREE) {
    const rays = K.group(obj, 0, 1, -0.05);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      K.capsule(rays, 0.075, i % 2 ? 0.12 : 0.26, 0, [Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0], { rot: [0, 0, a - Math.PI / 2], material: glow(K, 0xff9d1f) });
    }
    K.mesh(obj, new THREE.SphereGeometry(0.6, 32, 24), 0, [0, 1, 0], { material: glow(K, 0xffcf2e, 0.45) });
    K.face(obj, [0, 1, 0], 0.6);
    return { update: (t) => { rays.rotation.z = t * 0.4; } };
  },

  moon(K, obj, THREE) {
    // 弦月：兩段圓弧圍成的形狀再加厚
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.9, Math.PI * 0.42, Math.PI * 1.58, false);
    shape.quadraticCurveTo(-0.55, 0, Math.cos(Math.PI * 0.42) * 0.9, Math.sin(Math.PI * 0.42) * 0.9);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 6, curveSegments: 48 });
    const moon = K.group(obj, 0.2, 1, 0);
    K.mesh(moon, geo, 0, [0, 0, -0.1], { material: glow(K, 0xffe27a, 0.35) });
    K.face(moon, [-0.58, 0.02, -0.02], 0.3, { spread: 0.4, eye: 0.16 });
    // 睡帽
    K.cone(moon, 0.26, 0.55, 0x5c7cfa, [0.12, 1.0, 0], { rot: [0, 0, -0.9] });
    K.ball(moon, 0.11, 0xffffff, [0.38, 1.18, 0]);
    const stars = [[0.6, 0.45], [0.75, -0.35]].map(([x, y]) => K.mesh(obj, starShape(THREE, 0.16, 0.08, 0.05), 0, [x, 1 + y, 0], { material: glow(K, 0xfff3a0) }));
    return { update: (t) => { moon.rotation.z = Math.sin(t * 1.2) * 0.08; stars.forEach((s, i) => s.scale.setScalar(0.8 + Math.abs(Math.sin(t * 2 + i * 2)) * 0.35)); } };
  },

  'shooting-star'(K, obj, THREE) {
    const star = K.group(obj, 0.45, 0.6, 0);
    K.mesh(star, starShape(THREE, 0.55, 0.3, 0.16), 0, [0, 0, 0], { material: glow(K, 0xffd83b, 0.4) });
    K.face(star, [0, -0.02, -0.14], 0.34, { spread: 0.36, eye: 0.14, depth: 1.05 });
    const dots = [];
    [[0xff6f91, 0.11], [0x35e0ff, 0], [0xb26bff, -0.11]].forEach(([color, off], row) => {
      for (let i = 0; i < 8; i++) {
        const u = 0.35 + i * 0.16;
        const d = K.ball(obj, 0.12 * (1 - i / 10), 0, [0.45 - u * 0.75 - off, 0.6 + u * 0.75 - off, -0.12 - row * 0.02], { material: glow(K, color, 0.7) });
        dots.push({ d, i });
      }
    });
    return {
      update: (t) => {
        dots.forEach(({ d, i }) => d.scale.setScalar(0.75 + Math.abs(Math.sin(t * 6 - i * 0.7)) * 0.35));
        star.rotation.z = Math.sin(t * 3) * 0.12;
      },
    };
  },

  tree(K, obj) {
    K.cyl(obj, 0.18, 0.28, 0.85, 0x8d5a2b, [0, 0.42, 0]);
    const crown = K.group(obj, 0, 1.3, 0);
    for (const [x, y, z, r, c] of [[0, 0, 0, 0.62, 0x5cb85c], [-0.48, -0.1, -0.05, 0.4, 0x49a84f], [0.48, -0.1, -0.05, 0.4, 0x49a84f], [-0.25, 0.42, 0, 0.4, 0x6fcf6a], [0.27, 0.4, 0, 0.38, 0x5cb85c]]) {
      K.ball(crown, r, c, [x, y, z]);
    }
    for (const [x, y] of [[-0.52, 0.02], [0.5, -0.12], [-0.22, 0.56], [0.34, 0.5]]) K.ball(crown, 0.085, 0xf4433c, [x, y, 0.36]);
    K.face(crown, [0, -0.04, 0], 0.62);
    return { update: (t) => { crown.rotation.z = Math.sin(t * 1.5) * 0.04; } };
  },

  'christmas-tree'(K, obj, THREE) {
    K.cyl(obj, 0.14, 0.18, 0.3, 0x8d5a2b, [0, 0.15, 0]);
    const tiers = [[0.75, 0.75, 0.6], [0.6, 0.68, 1.0], [0.44, 0.6, 1.38]];
    tiers.forEach(([r, h, y]) => K.cone(obj, r, h, 0x2e9e4f, [0, y, 0]));
    const lights = [];
    tiers.forEach(([r, h, y], row) => {
      const n = 9 - row * 2;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + row * 0.5;
        const low = y - h / 2 + 0.1;
        if (row === 0 && Math.cos(a) > 0.7) continue;
        const rr = r * 0.87 + 0.02;
        const color = [0xff4d5e, 0xffd83b, 0x35c9ff, 0xff8fd1][(i + row) % 4];
        lights.push(K.ball(obj, 0.06, 0, [Math.sin(a) * rr, low, Math.cos(a) * rr], { material: glow(K, color, 0.6) }));
      }
    });
    const top = K.mesh(obj, starShape(THREE, 0.19, 0.09, 0.06), 0, [0, 1.84, 0], { material: glow(K, 0xffd83b, 0.6) });
    K.face(obj, [0, 0.7, 0.02], 0.5, { spread: 0.34, depth: 1.08 });
    for (const [x, c] of [[-0.55, 0xe53935], [0.55, 0x42a5f5]]) {
      K.mesh(obj, new THREE.BoxGeometry(0.3, 0.26, 0.26), c, [x, 0.13, 0.35]);
      K.mesh(obj, new THREE.BoxGeometry(0.06, 0.28, 0.28), 0xffe27a, [x, 0.13, 0.35]);
      K.torus(obj, 0.06, 0.02, Math.PI * 2, 0xffe27a, [x, 0.3, 0.35]);
    }
    return { update: (t) => { lights.forEach((l, i) => l.scale.setScalar(0.75 + Math.abs(Math.sin(t * 3 + i)) * 0.5)); top.rotation.y = t; } };
  },

  'halloween-can'(K, obj, THREE) {
    const orange = 0xff8a1f;
    for (const a of [-1.2, -0.65, 0, 0.65, 1.2, Math.PI]) {
      K.ball(obj, 0.5, orange, [Math.sin(a) * 0.3, 0.62, Math.cos(a) * 0.22], { scale: [0.72, 1.1, 0.8] });
    }
    // 南瓜臉
    const dark = 0x3a1c05;
    for (const s of [-1, 1]) K.cone(obj, 0.12, 0.2, dark, [s * 0.22, 0.79, 0.61], { scale: [1, 1, 0.25], rot: [-0.15, 0, 0] });
    K.torus(obj, 0.22, 0.045, Math.PI, dark, [0, 0.55, 0.63], { rot: [0, 0, Math.PI] });
    for (const x of [-0.09, 0.09]) K.mesh(obj, new THREE.BoxGeometry(0.07, 0.08, 0.04), orange, [x, 0.38, 0.65]);
    K.torus(obj, 0.56, 0.035, Math.PI, 0x4a4a55, [0, 1.08, 0]);
    // 滿出來的糖果
    for (const [x, y, c] of [[-0.3, 1.14, 0xff6fd8], [0, 1.2, 0x35c9ff], [0.3, 1.13, 0xffd83b], [-0.13, 1.3, 0x7cff6b]]) {
      K.ball(obj, 0.14, c, [x, y, 0]);
      for (const s of [-1, 1]) K.cone(obj, 0.07, 0.12, c, [x + s * 0.17, y, 0], { rot: [0, 0, s * Math.PI / 2] });
    }
    feet(K, obj, 0x5b2a86, 0.3);
  },

  'jackpot-can'(K, obj, THREE) {
    K.cyl(obj, 0.62, 0.5, 0.95, 0xd32f2f, [0, 0.6, 0]);
    for (const [y, r] of [[1.08, 0.63], [0.13, 0.51]]) K.torus(obj, r, 0.06, Math.PI * 2, 0xffc928, [0, y, 0], { rot: [Math.PI / 2, 0, 0] });
    K.face(obj, [0, 0.66, 0], 0.58, { spread: 0.36, depth: 1.02 });
    const gold = glow(K, 0xffc928, 0.3);
    const coin = (x, y, z, rx, rz) => K.mesh(obj, new THREE.CylinderGeometry(0.17, 0.17, 0.05, 24), 0, [x, y, z], { rot: [rx, 0, rz], material: gold });
    [[-0.35, 1.13, 0.1], [0, 1.15, 0.25], [0.35, 1.12, 0.05], [-0.15, 1.2, -0.2], [0.18, 1.22, -0.05], [0, 1.3, 0]].forEach(([x, y, z], i) => coin(x, y, z, 0.3 + (i % 3) * 0.3, (i % 2 ? 1 : -1) * 0.3));
    const flying = [-0.5, 0.05, 0.52].map((x, i) => ({ c: coin(x, 1.6 + (i % 2) * 0.22, 0.05, Math.PI / 2, 0), y: 1.6 + (i % 2) * 0.22, i }));
    feet(K, obj, 0x8e1c1c, 0.28);
    return { update: (t) => flying.forEach(({ c, y, i }) => { c.position.y = y + Math.abs(Math.sin(t * 3 + i * 2)) * 0.18; c.rotation.z = t * 3 + i; }) };
  },

  bulb(K, obj, THREE) {
    const profile = [[0.22, 0.45], [0.26, 0.62], [0.42, 0.82], [0.58, 1.05], [0.62, 1.3], [0.54, 1.55], [0.36, 1.72], [0.18, 1.8], [0.001, 1.82]];
    K.mesh(obj, new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 40), 0, [0, 0, 0], { material: glow(K, 0xffe566, 0.4) });
    K.cyl(obj, 0.25, 0.23, 0.3, 0xb0b8c4, [0, 0.32, 0]);
    for (const y of [0.24, 0.33, 0.42]) K.torus(obj, 0.245, 0.028, Math.PI * 2, 0x8d96a5, [0, y, 0], { rot: [Math.PI / 2, 0, 0] });
    K.ball(obj, 0.13, 0x5f6878, [0, 0.14, 0], { scale: [1, 0.7, 1] });
    K.face(obj, [0, 1.25, 0], 0.62);
    const rays = [-1.3, -0.65, 0, 0.65, 1.3].map((a) => K.capsule(obj, 0.035, 0.16, 0, [Math.sin(a) * 0.92, 1.3 + Math.cos(a) * 0.82, 0], { rot: [0, 0, -a], material: glow(K, 0xffd21f, 0.8) }));
    return { update: (t) => rays.forEach((r) => r.scale.setScalar(0.8 + Math.abs(Math.sin(t * 3)) * 0.4)) };
  },

  building(K, obj, THREE) {
    const block = (w, h, d, color, x, y, z = 0) => K.mesh(obj, new THREE.BoxGeometry(w, h, d), color, [x, y, z]);
    const windows = (cx, cz, y0, rows, cols, gap) => {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) block(0.14, 0.16, 0.03, (r + c) % 3 ? 0xbfe9ff : 0xfff0a0, cx + (c - (cols - 1) / 2) * gap, y0 + r * 0.27, cz);
      }
    };
    block(0.85, 1.7, 0.6, 0x7fb3ff, 0, 0.85);
    block(0.95, 0.1, 0.7, 0x4a78c2, 0, 1.75);
    block(0.45, 1.05, 0.5, 0xffb38a, -0.65, 0.525);
    block(0.45, 0.85, 0.5, 0x9fd8a0, 0.65, 0.425);
    K.cone(obj, 0.36, 0.28, 0xe56b4e, [-0.65, 1.19, 0], { rot: [0, Math.PI / 4, 0] });
    K.cone(obj, 0.36, 0.28, 0x4caf6a, [0.65, 0.99, 0], { rot: [0, Math.PI / 4, 0] });
    windows(0, 0.31, 1.25, 2, 3, 0.24);
    windows(-0.65, 0.26, 0.3, 3, 2, 0.19);
    windows(0.65, 0.26, 0.3, 2, 2, 0.19);
    K.face(obj, [0, 0.78, -0.12], 0.45, { spread: 0.42, eye: 0.15, depth: 1 });
    block(0.2, 0.3, 0.04, 0x6d4c41, 0, 0.15, 0.31);
    K.cyl(obj, 0.012, 0.012, 0.3, 0x5f6878, [0, 1.95, 0]);
    K.ball(obj, 0.05, 0, [0, 2.12, 0], { material: glow(K, 0xff4d5e, 0.9) });
  },

  raspberry(K, obj) {
    feet(K, obj, 0x8a0f3c);
    K.ball(obj, 0.45, 0xd81b60, [0, 0.72, 0], { scale: [1, 1.1, 1] });
    for (let row = 0; row < 6; row++) {
      const v = -0.95 + row * 0.38;
      const r = 0.47 * Math.sqrt(1 - v * v * 0.8);
      const n = Math.max(6, Math.round(r * 22));
      for (let i = 0; i < n; i++) {
        const a = ((i + (row % 2) * 0.5) / n) * Math.PI * 2;
        // 臉部位置留白
        if (row >= 1 && row <= 4 && Math.cos(a) > 0.6) continue;
        K.ball(obj, 0.13, (i + row) % 2 ? 0xe91e63 : 0xd81b60, [Math.sin(a) * r, 0.72 + v * 0.48, Math.cos(a) * r]);
      }
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      leaf(K, obj, [Math.sin(a) * 0.22, 1.27, Math.cos(a) * 0.22], [0, a - Math.PI / 2, 0.15], 1);
    }
    K.cyl(obj, 0.035, 0.045, 0.24, 0x558b2f, [0, 1.38, 0]);
    K.face(obj, [0, 0.74, 0], 0.5, { spread: 0.36 });
  },

  kiwi(K, obj, THREE) {
    // 切半的奇異果：切面朝前
    K.ball(obj, 0.68, 0x8d6e3a, [0, 0.76, -0.22], { scale: [1, 1.05, 0.6] });
    const disc = (r, color, z) => K.mesh(obj, new THREE.CylinderGeometry(r, r, 0.06, 48), color, [0, 0.76, z], { rot: [Math.PI / 2, 0, 0], scale: [1, 1, 1.05] });
    disc(0.65, 0x8bc34a, 0.2);
    disc(0.5, 0xaed581, 0.215);
    disc(0.2, 0xf3f7d9, 0.23);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      // 下半部留給嘴巴
      K.ball(obj, 0.028, 0x2a1d18, [Math.sin(a) * 0.45, 0.76 + Math.cos(a) * 0.47, 0.25], { scale: [0.8, 1.5, 0.5], rot: [0, 0, -a] });
    }
    flatFace(K, obj, [0, 0.76, 0.265], 0.85);
    feet(K, obj, 0x5d4527, 0.26);
  },

  beef(K, obj, THREE) {
    const outline = (k) => {
      const s = new THREE.Shape();
      s.moveTo(-0.85 * k, 0);
      s.bezierCurveTo(-0.9 * k, 0.65 * k, -0.2 * k, 0.75 * k, 0.25 * k, 0.55 * k);
      s.bezierCurveTo(0.95 * k, 0.5 * k, 1.0 * k, -0.35 * k, 0.45 * k, -0.55 * k);
      s.bezierCurveTo(-0.15 * k, -0.75 * k, -0.8 * k, -0.6 * k, -0.85 * k, 0);
      return s;
    };
    const slab = (k, depth, color, z) => K.mesh(obj, new THREE.ExtrudeGeometry(outline(k), { depth, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 32 }), color, [0, 0.8, z]);
    slab(1, 0.2, 0xfff0e0, -0.12);
    slab(0.86, 0.24, 0xd9534f, -0.11);
    K.tube(obj, [[-0.6, 1.02, 0.21], [-0.35, 1.12, 0.21], [-0.12, 1.06, 0.21], [0.12, 1.14, 0.21]], 0.022, 0xfff0e0);
    K.tube(obj, [[0.3, 0.45, 0.21], [0.45, 0.52, 0.21], [0.58, 0.68, 0.21]], 0.022, 0xfff0e0);
    flatFace(K, obj, [-0.05, 0.78, 0.215], 1.25);
    feet(K, obj, 0x8e2f2c, 0.3);
  },

  hotpot(K, obj, THREE) {
    const pot = 0xc0392b;
    K.cyl(obj, 0.9, 0.62, 0.65, pot, [0, 0.45, 0]);
    K.torus(obj, 0.9, 0.07, Math.PI * 2, 0xffc928, [0, 0.78, 0], { rot: [Math.PI / 2, 0, 0] });
    for (const s of [-1, 1]) K.torus(obj, 0.16, 0.055, Math.PI * 2, 0x2b2f38, [s * 0.94, 0.63, 0]);
    K.cyl(obj, 0.85, 0.85, 0.04, 0xe8692c, [0, 0.79, 0]);
    // 配料
    K.mesh(obj, new THREE.BoxGeometry(0.25, 0.18, 0.25), 0xfff8e8, [-0.45, 0.88, 0.2], { rot: [0.2, 0.4, 0.1] });
    for (const [x, z] of [[0.45, 0.25], [0.58, -0.1]]) K.ball(obj, 0.15, 0xf2c9a0, [x, 0.88, z]);
    for (const [x, z, r] of [[-0.15, -0.3, 0.2], [0.1, -0.42, 0.17]]) K.ball(obj, r, 0x6fcf6a, [x, 0.92, z], { scale: [1, 0.8, 1] });
    K.cyl(obj, 0.04, 0.06, 0.2, 0xf3e5c8, [0.3, 0.9, -0.35]);
    K.ball(obj, 0.17, 0x8d5a2b, [0.3, 1.02, -0.35], { scale: [1, 0.55, 1] });
    for (const x of [-0.1, 0.12]) K.torus(obj, 0.14, 0.05, Math.PI, 0xd9534f, [x, 0.82, 0.3], { rot: [0, x * 3, 0] });
    K.face(obj, [0, 0.45, 0.1], 0.7, { spread: 0.34, depth: 1.03, up: 0.05 });
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false });
    const steam = [];
    for (const [x, phase] of [[-0.35, 0], [0.05, 0.35], [0.4, 0.7]]) {
      for (let i = 0; i < 3; i++) steam.push({ m: K.ball(obj, 0.1, 0, [x, 1.2, 0], { material: steamMat }), x, offset: phase + i / 3 });
    }
    const rise = (t) => steam.forEach(({ m, x, offset }) => {
      const u = (t * 0.35 + offset) % 1;
      m.position.set(x + Math.sin(u * 7) * 0.08, 1.05 + u * 0.65, 0);
      m.scale.setScalar(0.4 + Math.sin(u * Math.PI) * 0.7);
    });
    rise(0);
    feet(K, obj, 0x2b2f38, 0.35);
    return { update: rise };
  },
};

// ---- 物品、點心、天氣 ----
// 平面上的臉：貼在方塊、螢幕、圓片前面
function flatFace(K, parent, [x, y, z], s = 1) {
  for (const side of [-1, 1]) {
    K.ball(parent, 0.07 * s, 0x2a1d18, [x + side * 0.17 * s, y + 0.04 * s, z], { scale: [1, 1.25, 0.35] });
    K.ball(parent, 0.023 * s, 0xffffff, [x + side * 0.17 * s + 0.02 * s, y + 0.075 * s, z + 0.03 * s]);
    K.ball(parent, 0.06 * s, 0xff8fa3, [x + side * 0.3 * s, y - 0.06 * s, z], { scale: [1.35, 0.8, 0.2] });
  }
  K.torus(parent, 0.065 * s, 0.018 * s, Math.PI, 0x6b2f2a, [x, y - 0.04 * s, z + 0.01], { rot: [0, 0, Math.PI] });
}

// 圓角方塊
function rbox(K, THREE, parent, w, h, d, r, color, pos, opts) {
  const x = w / 2 - r, y = h / 2 - r;
  const shape = new THREE.Shape();
  shape.absarc(x, y, r, 0, Math.PI / 2, false);
  shape.absarc(-x, y, r, Math.PI / 2, Math.PI, false);
  shape.absarc(-x, -y, r, Math.PI, Math.PI * 1.5, false);
  shape.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2, false);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 12 });
  geo.translate(0, 0, -d / 2);
  return K.mesh(parent, geo, color, pos, opts);
}

const box = (K, THREE, parent, w, h, d, color, pos, opts) => K.mesh(parent, new THREE.BoxGeometry(w, h, d), color, pos, opts);

function smartphone(K, obj, THREE, { body, screen, island }) {
  const phone = K.group(obj, 0, 1.12, 0);
  rbox(K, THREE, phone, 0.95, 1.8, 0.16, 0.2, body, [0, 0, 0]);
  rbox(K, THREE, phone, 0.83, 1.66, 0.02, 0.15, screen, [0, 0, 0.085]);
  if (island) K.capsule(phone, 0.05, 0.16, 0x111318, [0, 0.69, 0.1], { rot: [0, 0, Math.PI / 2] });
  else {
    K.ball(phone, 0.04, 0x111318, [0, 0.71, 0.1], { scale: [1, 1, 0.3] });
    K.cone(phone, 0.05, 0.08, 0xffffff, [-0.24, -0.68, 0.1], { rot: [0, 0, Math.PI / 2], scale: [1, 1, 0.2] });
    K.torus(phone, 0.04, 0.012, Math.PI * 2, 0xffffff, [0, -0.68, 0.11]);
    box(K, THREE, phone, 0.07, 0.07, 0.01, 0xffffff, [0.24, -0.68, 0.1]);
  }
  flatFace(K, phone, [0, 0.08, 0.12], 1.15);
  if (island) K.capsule(phone, 0.018, 0.32, 0xffffff, [0, -0.73, 0.1], { rot: [0, 0, Math.PI / 2] });
  feet(K, obj, body, 0.24);
  return { update: (t) => { phone.rotation.z = Math.sin(t * 2) * 0.05; } };
}

function cloudPuffs(K, parent, color) {
  for (const [x, y, z, r] of [[0, 0.1, 0, 0.55], [-0.55, -0.08, 0, 0.4], [0.55, -0.08, 0, 0.4], [-0.28, 0.3, -0.05, 0.36], [0.3, 0.33, -0.05, 0.38], [-0.2, -0.2, 0.05, 0.36], [0.22, -0.2, 0.05, 0.36], [-0.82, -0.18, 0, 0.24], [0.82, -0.18, 0, 0.24]]) {
    K.ball(parent, r, color, [x, y, z]);
  }
}

function drop(K, THREE, parent, color, size, pos) {
  const profile = [[0.001, 0], [0.34, 0.06], [0.55, 0.27], [0.6, 0.55], [0.5, 0.85], [0.31, 1.14], [0.13, 1.39], [0.001, 1.55]];
  const geo = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 32);
  return K.mesh(parent, geo, color, pos, { scale: [size, size, size] });
}

const things = {
  rice(K, obj, THREE) {
    K.cyl(obj, 0.85, 0.5, 0.65, 0x4f8fe6, [0, 0.45, 0]);
    K.cyl(obj, 0.34, 0.4, 0.14, 0x2f6fc4, [0, 0.08, 0]);
    K.torus(obj, 0.85, 0.05, Math.PI * 2, 0xffffff, [0, 0.77, 0], { rot: [Math.PI / 2, 0, 0] });
    K.ball(obj, 0.78, 0xfdfcf4, [0, 0.76, 0], { scale: [1, 0.6, 1] });
    for (let i = 0; i < 70; i++) {
      const a = i * 2.4, r = Math.sqrt(i / 70) * 0.72;
      const y = 0.76 + Math.sqrt(1 - (r / 0.8) ** 2) * 0.47;
      K.ball(obj, 0.07, i % 3 ? 0xffffff : 0xf3efe0, [Math.cos(a) * r, y, Math.sin(a) * r], { scale: [1.5, 0.8, 0.9], rot: [0, a, (i % 5) * 0.2] });
    }
    for (const x of [0.34, 0.54]) K.cyl(obj, 0.03, 0.022, 1.25, 0xb5651d, [x, 1.35, -0.05], { rot: [0, 0, -0.6] });
    flatFace(K, obj, [0, 0.46, 0.72], 1.15);
  },

  cookie(K, obj, THREE) {
    const c = K.group(obj, 0, 0.95, 0);
    K.cyl(c, 0.82, 0.82, 0.2, 0xd9a05b, [0, 0, 0], { rot: [Math.PI / 2, 0, 0] });
    K.torus(c, 0.79, 0.1, Math.PI * 2, 0xc98a45, [0, 0, 0]);
    for (const [x, y] of [[-0.45, 0.42], [0.1, 0.55], [0.52, 0.28], [-0.58, -0.15], [0.55, -0.3], [-0.25, -0.5], [0.22, -0.52], [-0.12, 0.34]]) {
      K.ball(c, 0.1, 0x5d3a1a, [x, y, 0.1], { scale: [1.1, 0.95, 0.6] });
    }
    flatFace(K, c, [0, -0.04, 0.115], 1.25);
    feet(K, obj, 0x8d5a2b, 0.28);
    return { update: (t) => { c.rotation.z = Math.sin(t * 2) * 0.07; } };
  },

  candy(K, obj, THREE) {
    const c = K.group(obj, 0, 0.9, 0);
    K.ball(c, 0.56, 0xff6fa5, [0, 0, 0]);
    for (const x of [-0.34, 0.34]) K.torus(c, 0.45, 0.04, Math.PI * 2, 0xffffff, [x, 0, 0], { rot: [0, Math.PI / 2, 0] });
    for (const s of [-1, 1]) {
      K.cone(c, 0.34, 0.45, 0xffd83b, [s * 0.74, 0, 0], { rot: [0, 0, s * Math.PI / 2], scale: [1, 1, 0.5] });
      K.ball(c, 0.09, 0xff9d1f, [s * 0.53, 0, 0]);
    }
    K.face(c, [0, 0, 0], 0.56, { spread: 0.34 });
    feet(K, obj, 0xc2185b, 0.22);
    return { update: (t) => { c.rotation.z = Math.sin(t * 2.4) * 0.12; } };
  },

  popcorn(K, obj, THREE) {
    for (let i = 0; i < 16; i++) {
      const geo = new THREE.CylinderGeometry(0.66, 0.46, 1, 3, 1, true, (i / 16) * Math.PI * 2, Math.PI / 8);
      K.mesh(obj, geo, 0, [0, 0.6, 0], { material: K.mat(i % 2 ? 0xffffff : 0xe53935, { side: THREE.DoubleSide }) });
    }
    K.cyl(obj, 0.46, 0.46, 0.04, 0xe53935, [0, 0.12, 0]);
    K.torus(obj, 0.66, 0.045, Math.PI * 2, 0xffc928, [0, 1.1, 0], { rot: [Math.PI / 2, 0, 0] });
    const pieces = [];
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4, r = Math.sqrt(i / 46) * 0.55;
      const y = 1.13 + (1 - r / 0.55) * 0.42 + (i % 3) * 0.04;
      pieces.push(K.ball(obj, 0.14, [0xfff3c4, 0xfffbe8, 0xffe08a][i % 3], [Math.cos(a) * r, y, Math.sin(a) * r]));
    }
    rbox(K, THREE, obj, 0.72, 0.42, 0.04, 0.14, 0xfff8e1, [0, 0.62, 0.6], { rot: [-0.19, 0, 0] });
    flatFace(K, obj, [0, 0.62, 0.66], 1);
    const jumpers = [-0.45, 0.4].map((x, i) => ({ m: K.ball(obj, 0.12, 0xfff3c4, [x, 1.7, 0]), i }));
    feet(K, obj, 0x8e1c1c, 0.26);
    return { update: (t) => jumpers.forEach(({ m, i }) => { m.position.y = 1.6 + Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.35; }) };
  },

  desk(K, obj, THREE) {
    const wood = 0xd9a46a, dark = 0xa9713f;
    box(K, THREE, obj, 1.8, 0.12, 0.85, wood, [0, 0.95, 0]);
    for (const x of [-0.8, 0.8]) for (const z of [-0.32, 0.32]) box(K, THREE, obj, 0.11, 0.9, 0.11, dark, [x, 0.45, z]);
    box(K, THREE, obj, 0.95, 0.38, 0.68, 0xc58c52, [0, 0.7, 0]);
    flatFace(K, obj, [0, 0.7, 0.355], 1.1);
    box(K, THREE, obj, 0.42, 0.09, 0.32, 0x5c7cfa, [-0.55, 1.06, 0]);
    box(K, THREE, obj, 0.38, 0.09, 0.3, 0xff6f91, [-0.55, 1.15, 0], { rot: [0, 0.3, 0] });
    K.cyl(obj, 0.1, 0.09, 0.22, 0x66bb6a, [0.2, 1.12, 0.1]);
    K.torus(obj, 0.06, 0.02, Math.PI * 2, 0x66bb6a, [0.32, 1.12, 0.1]);
    K.cyl(obj, 0.14, 0.16, 0.05, 0x44505f, [0.62, 1.04, -0.1]);
    K.cyl(obj, 0.025, 0.025, 0.45, 0x44505f, [0.62, 1.27, -0.1]);
    K.cone(obj, 0.22, 0.24, 0xffc928, [0.55, 1.56, -0.1], { rot: [0, 0, -0.45] });
  },

  chair(K, obj, THREE) {
    const main = 0x4fb6a8, dark = 0x2f7f75;
    rbox(K, THREE, obj, 1.05, 0.95, 0.14, 0.24, main, [0, 1.45, -0.34]);
    for (const x of [-0.36, 0.36]) box(K, THREE, obj, 0.1, 0.35, 0.1, dark, [x, 0.92, -0.34]);
    rbox(K, THREE, obj, 1.1, 0.85, 0.16, 0.18, main, [0, 0.74, 0], { rot: [Math.PI / 2, 0, 0] });
    for (const x of [-0.43, 0.43]) for (const z of [-0.3, 0.3]) K.cyl(obj, 0.065, 0.05, 0.68, dark, [x, 0.34, z]);
    flatFace(K, obj, [0, 1.45, -0.255], 1.35);
  },

  laptop(K, obj, THREE) {
    rbox(K, THREE, obj, 1.85, 1.0, 0.11, 0.1, 0xb9c2d0, [0, 0.08, 0.28], { rot: [Math.PI / 2, 0, 0] });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) box(K, THREE, obj, 0.11, 0.03, 0.11, 0x4a5366, [(c - 4.5) * 0.15, 0.145, 0.03 + r * 0.16]);
    box(K, THREE, obj, 0.45, 0.02, 0.22, 0x8f9aab, [0, 0.145, 0.6]);
    const lid = K.group(obj, 0, 0.14, -0.22);
    lid.rotation.x = -0.12;
    rbox(K, THREE, lid, 1.75, 1.18, 0.09, 0.1, 0xb9c2d0, [0, 0.6, 0]);
    rbox(K, THREE, lid, 1.58, 1.02, 0.02, 0.05, 0xbfe9ff, [0, 0.6, 0.05]);
    flatFace(K, lid, [0, 0.62, 0.075], 1.6);
  },

  phone(K, obj, THREE) {
    const p = K.group(obj, 0, 1.05, 0);
    rbox(K, THREE, p, 0.85, 1.6, 0.3, 0.28, 0xffb020, [0, 0, 0]);
    K.capsule(p, 0.07, 0.34, 0x44505f, [0.27, 0.96, 0]);
    K.ball(p, 0.1, 0xff4d5e, [0.27, 1.19, 0]);
    K.capsule(p, 0.025, 0.14, 0x44505f, [0, 0.68, 0.16], { rot: [0, 0, Math.PI / 2] });
    rbox(K, THREE, p, 0.66, 0.66, 0.03, 0.1, 0xbfe9ff, [0, 0.24, 0.15]);
    flatFace(K, p, [0, 0.24, 0.18], 0.85);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) K.ball(p, 0.075, r === 0 && c === 0 ? 0x4caf50 : r === 0 && c === 2 ? 0xe53935 : 0xfff8e1, [(c - 1) * 0.22, -0.24 - r * 0.19, 0.15], { scale: [1.15, 0.85, 0.5] });
    }
    feet(K, obj, 0xc77d0a, 0.22);
    return { update: (t) => { p.rotation.z = Math.sin(t * 9) * (Math.sin(t * 1.2) > 0.6 ? 0.06 : 0); } };
  },

  iphone(K, obj, THREE) {
    return smartphone(K, obj, THREE, { body: 0x8f86d8, screen: 0xd9e6ff, island: true });
  },

  android(K, obj, THREE) {
    return smartphone(K, obj, THREE, { body: 0x2e9e6b, screen: 0xd6f7e3, island: false });
  },

  battery(K, obj, THREE) {
    K.cyl(obj, 0.52, 0.52, 1.35, 0x43b649, [0, 0.85, 0]);
    K.cyl(obj, 0.525, 0.525, 0.3, 0x2b2f38, [0, 1.52, 0]);
    K.cyl(obj, 0.525, 0.525, 0.14, 0xffc928, [0, 0.24, 0]);
    K.cyl(obj, 0.2, 0.2, 0.18, 0xc7ced8, [0, 1.76, 0]);
    flatFace(K, obj, [0, 1.08, 0.53], 1.15);
    const shape = new THREE.Shape();
    [[0.07, 0.24], [-0.14, -0.03], [-0.01, -0.03], [-0.07, -0.24], [0.15, 0.05], [0.02, 0.05]].forEach(([x, y], i) => shape[i ? 'lineTo' : 'moveTo'](x, y));
    shape.closePath();
    const bolt = K.mesh(obj, new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), 0, [0, 0.63, 0.51], { material: glow(K, 0xffe227, 0.6) });
    feet(K, obj, 0x2b2f38, 0.24);
    return { update: (t) => bolt.scale.setScalar(0.9 + Math.abs(Math.sin(t * 3)) * 0.25) };
  },

  'magnetic-tiles'(K, obj, THREE) {
    const tile = (parent, points, color, pos, rot) => {
      const g = K.group(parent, ...pos);
      if (rot) g.rotation.set(...rot);
      const shape = new THREE.Shape();
      points.forEach(([x, y], i) => shape[i ? 'lineTo' : 'moveTo'](x, y));
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false });
      K.mesh(g, geo, 0, [0, 0, -0.02], { material: K.mat(color, { transparent: true, opacity: 0.72, roughness: 0.2 }) });
      points.forEach(([x, y], i) => {
        const [x2, y2] = points[(i + 1) % points.length];
        K.tube(g, [[x, y, 0], [(x + x2) / 2, (y + y2) / 2, 0], [x2, y2, 0]], 0.035, color);
        K.ball(g, 0.055, 0xd8dee8, [(x + x2) / 2, (y + y2) / 2, 0.03]);
        K.ball(g, 0.042, color, [x, y, 0]);
      });
    };
    const square = [[-0.33, 0], [0.33, 0], [0.33, 0.66], [-0.33, 0.66]];
    const roof = [[-0.33, 0], [0.33, 0], [0, 0.57]];
    tile(obj, square, 0xff5252, [-0.7, 0.04, 0]);
    tile(obj, square, 0xffc928, [0, 0.04, 0.05]);
    tile(obj, square, 0x42a5f5, [0.7, 0.04, 0]);
    tile(obj, square, 0x66bb6a, [0, 0.72, 0.05]);
    tile(obj, roof, 0xab47bc, [0, 1.4, 0.05]);
    tile(obj, roof, 0xff8a1f, [-0.7, 0.72, 0]);
    tile(obj, roof, 0x26c6da, [0.7, 0.72, 0]);
    flatFace(K, obj, [0, 0.38, 0.11], 0.95);
  },

  'water-balloon'(K, obj, THREE) {
    const b = K.group(obj, 0, 0.82, 0);
    K.ball(b, 0.68, 0, [0, 0, 0], { scale: [1.05, 0.95, 1], material: K.mat(0x29b6f6, { roughness: 0.15, transparent: true, opacity: 0.88 }) });
    K.cone(b, 0.17, 0.24, 0x0288d1, [0, 0.72, 0], { rot: [Math.PI, 0, 0] });
    K.torus(b, 0.1, 0.035, Math.PI * 2, 0x0288d1, [0, 0.82, 0], { rot: [Math.PI / 2, 0, 0] });
    K.tube(b, [[0, 0.82, 0], [0.18, 1.0, 0], [0.08, 1.16, 0], [0.25, 1.32, 0]], 0.014, 0xffffff);
    K.ball(b, 0.09, 0xffffff, [-0.38, 0.34, 0.47], { scale: [0.7, 1.3, 0.4], rot: [0, 0, -0.6] });
    K.face(b, [0, -0.02, 0], 0.68, { spread: 0.34, depth: 1.04 });
    feet(K, obj, 0x01579b, 0.24);
    return { update: (t) => { const k = Math.sin(t * 4) * 0.05; b.scale.set(1 + k, 1 - k, 1 + k); } };
  },

  cloud(K, obj) {
    const c = K.group(obj, 0, 0.9, 0);
    cloudPuffs(K, c, 0xffffff);
    flatFace(K, c, [0, -0.02, 0.56], 1.2);
    return { update: (t) => { c.position.y = 0.9 + Math.sin(t * 1.4) * 0.08; } };
  },

  sky(K, obj, THREE) {
    K.cyl(obj, 1, 1, 0.08, 0x7ecbff, [0, 1.05, -0.3], { rot: [Math.PI / 2, 0, 0] });
    K.torus(obj, 1.0, 0.06, Math.PI * 2, 0xffffff, [0, 1.05, -0.28]);
    [0xff5252, 0xffa726, 0xffee58, 0x66bb6a, 0x42a5f5, 0xab47bc].forEach((color, i) => K.torus(obj, 0.78 - i * 0.065, 0.034, Math.PI, color, [0, 0.82, -0.22]));
    const sun = K.group(obj, 0.48, 1.62, -0.1);
    K.ball(sun, 0.2, 0, [0, 0, 0], { material: glow(K, 0xffcf2e, 0.5) });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.capsule(sun, 0.028, 0.08, 0xff9d1f, [Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0], { rot: [0, 0, a - Math.PI / 2] });
    }
    const c = K.group(obj, -0.12, 0.62, 0.12);
    c.scale.setScalar(0.7);
    cloudPuffs(K, c, 0xffffff);
    flatFace(K, c, [0, -0.02, 0.56], 1.2);
    return { update: (t) => { c.position.x = -0.12 + Math.sin(t * 0.8) * 0.16; sun.rotation.z = t * 0.5; } };
  },

  rain(K, obj, THREE) {
    const c = K.group(obj, 0, 1.45, 0);
    cloudPuffs(K, c, 0xaebfd6);
    flatFace(K, c, [0, -0.02, 0.56], 1.2);
    const drops = [-0.7, -0.42, -0.14, 0.14, 0.42, 0.7].map((x, i) => ({ m: drop(K, THREE, obj, 0x35a7ff, 0.16, [x, 0.5, 0.1]), offset: (i * 0.37) % 1 }));
    const fall = (t) => drops.forEach(({ m, offset }) => { m.position.y = 0.85 - ((t * 0.7 + offset) % 1) * 0.8; });
    fall(0);
    K.cyl(obj, 0.8, 0.8, 0.03, 0x6fc3ff, [0, 0.02, 0], { scale: [1, 1, 0.6] });
    return { update: fall };
  },

  raindrop(K, obj, THREE) {
    const d = K.group(obj, 0, 0.14, 0);
    drop(K, THREE, d, 0x35a7ff, 1.15, [0, 0, 0]);
    K.ball(d, 0.08, 0xffffff, [-0.34, 0.95, 0.38], { scale: [0.7, 1.4, 0.4], rot: [0, 0, -0.5] });
    K.face(d, [0, 0.62, 0], 0.68, { spread: 0.34, depth: 1.04 });
    feet(K, obj, 0x1565c0, 0.24);
    return { update: (t) => { const k = Math.sin(t * 3) * 0.04; d.scale.set(1 - k, 1 + k, 1 - k); } };
  },
};

// ---- 海洋生物 ----
function fin(K, parent, color, pos, rz, r = 0.2, h = 0.45) {
  return K.cone(parent, r, h, color, pos, { rot: [0, 0, rz], scale: [1, 1, 0.3] });
}

const marine = {
  fish(K, obj) {
    const f = K.group(obj, -0.1, 1, 0);
    K.ball(f, 0.7, 0xff8a1f, [0, 0, 0], { scale: [1.25, 0.95, 0.7] });
    K.torus(f, 0.6, 0.075, Math.PI * 2, 0xffffff, [0.36, 0, 0], { rot: [0, Math.PI / 2, 0], scale: [0.74, 1, 1] });
    const tail = K.group(f, 0.82, 0, 0);
    fin(K, tail, 0xff6a00, [0.28, 0, 0], Math.PI / 2, 0.48, 0.58);
    fin(K, f, 0xff6a00, [0.1, 0.68, 0], -0.5, 0.25, 0.42);
    fin(K, f, 0xff6a00, [0.05, -0.64, 0], Math.PI + 0.6, 0.17, 0.3);
    flatFace(K, f, [-0.3, 0.04, 0.48], 1.1);
    const bubbles = [0.07, 0.1, 0.13].map((r, i) => K.ball(obj, r, 0, [-1.05, 1, 0], { material: K.mat(0xdff6ff, { transparent: true, opacity: 0.65 }) }));
    return {
      update: (t) => {
        tail.rotation.y = Math.sin(t * 5) * 0.45;
        f.position.y = 1 + Math.sin(t * 2) * 0.06;
        bubbles.forEach((b, i) => { const u = (t * 0.3 + i / 3) % 1; b.position.set(-1.02 + Math.sin(u * 8) * 0.07, 0.9 + u * 0.9, 0); });
      },
    };
  },

  shark(K, obj) {
    const f = K.group(obj, -0.1, 0.95, 0);
    const grey = 0x7d93ab;
    K.ball(f, 0.65, grey, [0, 0, 0], { scale: [1.5, 0.9, 0.75] });
    K.ball(f, 0.55, 0xf4f8fb, [-0.08, -0.2, 0.06], { scale: [1.55, 0.7, 0.82] });
    fin(K, f, grey, [0.12, 0.72, 0], -0.45, 0.3, 0.6);
    fin(K, f, grey, [0.3, -0.48, 0.38], Math.PI + 0.9, 0.17, 0.5);
    const tail = K.group(f, 0.85, 0, 0);
    K.ball(tail, 0.2, grey, [0.1, 0, 0], { scale: [1.8, 0.8, 0.8] });
    fin(K, tail, grey, [0.45, 0.3, 0], -0.65, 0.2, 0.68);
    fin(K, tail, grey, [0.42, -0.2, 0], Math.PI + 0.7, 0.16, 0.45);
    flatFace(K, f, [-0.42, 0.1, 0.5], 1);
    for (const x of [-0.5, -0.42, -0.34]) K.cone(f, 0.035, 0.08, 0xffffff, [x, -0.02, 0.53], { rot: [Math.PI, 0, 0] });
    return { update: (t) => { tail.rotation.y = Math.sin(t * 3.5) * 0.35; f.position.y = 0.95 + Math.sin(t * 1.8) * 0.07; } };
  },

  whale(K, obj) {
    const w = K.group(obj, -0.12, 0.85, 0);
    const blue = 0x4c6ef5;
    K.ball(w, 0.82, blue, [0, 0, 0], { scale: [1.18, 0.95, 0.85] });
    K.ball(w, 0.66, 0xdbe4ff, [-0.04, -0.28, 0.16], { scale: [1.22, 0.72, 0.9] });
    const tail = K.group(w, 0.8, 0.05, -0.1);
    K.tube(tail, [[0, 0, 0], [0.35, 0.12, 0], [0.48, 0.45, 0]], 0.14, blue);
    for (const s of [-1, 1]) K.ball(tail, 0.22, blue, [0.48 + s * 0.19, 0.58, 0], { scale: [1.3, 0.6, 0.5], rot: [0, 0, s * 0.55] });
    fin(K, w, blue, [-0.1, -0.55, 0.6], Math.PI + 0.9, 0.2, 0.45);
    flatFace(K, w, [-0.25, 0.14, 0.7], 1.35);
    const spout = K.group(w, -0.1, 0.76, 0);
    K.cyl(spout, 0.035, 0.06, 0.36, 0xbdeeff, [0, 0.16, 0]);
    for (const [x, y] of [[0, 0.42], [-0.19, 0.33], [0.19, 0.33], [-0.3, 0.17], [0.3, 0.17]]) K.ball(spout, 0.085, 0xbdeeff, [x, y, 0]);
    return { update: (t) => { spout.scale.y = 0.7 + Math.abs(Math.sin(t * 2.2)) * 0.4; tail.rotation.z = Math.sin(t * 2) * 0.14; } };
  },

  dolphin(K, obj) {
    const d = K.group(obj, 0, 0.1, 0);
    const skin = 0x5aa9e6;
    // 沿著一條弧線排一串球，做出躍起的身體
    const bez = (a, b, c, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c;
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = bez(-0.55, 0.3, 0.85, u), y = bez(0.95, 1.75, 0.65, u);
      const r = 0.45 * (1 - u * u * 0.82);
      K.ball(d, r, skin, [x, y, 0]);
      if (u < 0.7) K.ball(d, r * 0.72, 0xeaf6ff, [x + 0.02, y - r * 0.38, r * 0.25]);
    }
    K.capsule(d, 0.13, 0.32, skin, [-0.98, 0.82, 0.05], { rot: [0, 0, Math.PI / 2 + 0.25] });
    fin(K, d, skin, [0.22, 1.71, 0], -0.55, 0.22, 0.45);
    fin(K, d, skin, [-0.1, 0.77, 0.4], Math.PI + 0.75, 0.15, 0.42);
    for (const s of [-1, 1]) K.ball(d, 0.19, skin, [0.93 + s * 0.14, 0.6, 0], { scale: [1.4, 0.55, 0.5], rot: [0, 0, s * 0.8] });
    flatFace(K, d, [-0.55, 1.05, 0.46], 0.8);
    for (const [x, r] of [[-0.45, 0.12], [-0.15, 0.17], [0.2, 0.15], [0.5, 0.1]]) K.ball(obj, r, 0xbdeeff, [x, 0.12, 0]);
    K.cyl(obj, 0.95, 0.95, 0.05, 0x35b6e8, [0, 0.05, 0], { scale: [1, 1, 0.55] });
    return { update: (t) => { d.position.y = 0.1 + Math.abs(Math.sin(t * 2)) * 0.16; d.rotation.z = Math.cos(t * 2) * 0.07; } };
  },

  jellyfish(K, obj, THREE) {
    const j = K.group(obj, 0, 1.15, 0);
    const body = K.mat(0xff9ecb, { transparent: true, opacity: 0.88, roughness: 0.25, emissive: 0xff5fa8, emissiveIntensity: 0.15, side: THREE.DoubleSide });
    K.mesh(j, new THREE.SphereGeometry(0.75, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), 0, [0, 0, 0], { material: body });
    K.cyl(j, 0.75, 0.75, 0.02, 0xffc2dd, [0, 0, 0]);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      K.ball(j, 0.11, 0xff8abf, [Math.sin(a) * 0.72, 0, Math.cos(a) * 0.72]);
    }
    const legs = [-0.48, -0.24, 0, 0.24, 0.48].map((x, i) => {
      const g = K.group(j, x, 0, i % 2 ? 0.15 : -0.1);
      K.tube(g, [[0, 0, 0], [0.11, -0.28, 0], [-0.08, -0.56, 0], [0.09, -0.85, 0], [0, -1.05, 0]], 0.045, i % 2 ? 0xffb3d4 : 0xc99bff);
      return g;
    });
    flatFace(K, j, [0, 0.27, 0.71], 1.1);
    return {
      update: (t) => {
        j.position.y = 1.15 + Math.sin(t * 2) * 0.1;
        legs.forEach((g, i) => { g.rotation.z = Math.sin(t * 3 + i) * 0.16; });
      },
    };
  },

  octopus(K, obj) {
    const skin = 0xb45ad9;
    const head = K.group(obj, 0, 1.15, 0);
    K.ball(head, 0.68, skin, [0, 0, 0], { scale: [1, 1.08, 0.95] });
    const legs = [];
    for (const s of [-1, 1]) {
      [[0.28, 0.42, 0.42], [0.55, 0.85, 0.25], [0.5, 1.15, -0.05], [0.3, 0.8, -0.4]].forEach(([x0, x1, z], i) => {
        const g = K.group(obj, s * x0 * 0.6, 0.68, z * 0.6);
        const reach = s * (x1 - x0 * 0.6);
        const lift = i === 2 ? 0.25 : 0;
        K.tube(g, [[0, 0, 0], [reach * 0.45, -0.42 + lift, z * 0.3], [reach, -0.52 + lift, z * 0.45], [reach * 1.18, -0.32 + lift, z * 0.45]], 0.11, skin);
        K.ball(g, 0.11, skin, [reach * 1.18, -0.32 + lift, z * 0.45]);
        legs.push({ g, i, s });
      });
    }
    for (const [x, y, z] of [[-0.3, 0.55, 0.36], [0.2, 0.62, 0.3], [0.42, 0.4, 0.38]]) K.ball(head, 0.07, 0xdca6f2, [x, y, z]);
    K.face(head, [0, -0.08, 0], 0.68, { spread: 0.36 });
    return { update: (t) => { legs.forEach(({ g, i, s }) => { g.rotation.z = Math.sin(t * 2.5 + i * 1.3) * 0.09 * s; }); head.position.y = 1.15 + Math.sin(t * 2) * 0.04; } };
  },

  crab(K, obj) {
    const red = 0xf4553c, dark = 0xc93a26;
    K.ball(obj, 0.65, red, [0, 0.68, 0], { scale: [1.25, 0.78, 0.85] });
    for (const s of [-1, 1]) {
      // 眼柄
      K.cyl(obj, 0.05, 0.06, 0.4, red, [s * 0.24, 1.26, 0.1]);
      K.ball(obj, 0.17, 0xffffff, [s * 0.24, 1.5, 0.1]);
      K.ball(obj, 0.09, 0x2a1d18, [s * 0.24, 1.5, 0.25]);
      K.ball(obj, 0.03, 0xffffff, [s * 0.24 + 0.03, 1.54, 0.34]);
      K.ball(obj, 0.09, 0xff8fa3, [s * 0.42, 0.64, 0.53], { scale: [1.3, 0.8, 0.3] });
      for (let i = 0; i < 3; i++) K.tube(obj, [[s * 0.6, 0.6 - i * 0.12, 0.1 - i * 0.18], [s * (1.0 - i * 0.04), 0.5 - i * 0.1, 0.1 - i * 0.18], [s * (1.02 - i * 0.14), 0.07, 0.15 - i * 0.18]], 0.065, dark);
    }
    K.torus(obj, 0.14, 0.03, Math.PI, 0x6b2f2a, [0, 0.66, 0.565], { rot: [0, 0, Math.PI] });
    const claws = [-1, 1].map((s) => {
      const g = K.group(obj, s * 0.68, 0.82, 0.15);
      K.tube(g, [[0, 0, 0], [s * 0.34, 0.08, 0.05], [s * 0.38, 0.4, 0.08]], 0.09, red);
      K.ball(g, 0.24, red, [s * 0.4, 0.55, 0.08], { scale: [1, 1.1, 0.7] });
      for (const k of [-1, 1]) K.cone(g, 0.11, 0.34, red, [s * 0.4 + k * 0.13, 0.82, 0.08], { rot: [0, 0, -k * 0.28], scale: [1, 1, 0.7] });
      return { g, s };
    });
    return { update: (t) => claws.forEach(({ g, s }) => { g.rotation.z = Math.sin(t * 4 + (s > 0 ? 1.5 : 0)) * 0.14; }) };
  },

  ocean(K, obj, THREE) {
    // 海底小景
    K.cyl(obj, 1.05, 1.05, 0.08, 0x1e88c7, [0, 1.1, -0.35], { rot: [Math.PI / 2, 0, 0] });
    K.torus(obj, 1.05, 0.06, Math.PI * 2, 0xbdeeff, [0, 1.1, -0.33]);
    K.ball(obj, 0.95, 0xf2d59a, [0, 0.14, -0.05], { scale: [1.1, 0.2, 0.55] });
    const weeds = [[-0.7, 0.9, 0x3fae5a], [-0.52, 0.6, 0x67c96f], [0.74, 0.75, 0x3fae5a]].map(([x, h, color]) => {
      const g = K.group(obj, x, 0.2, -0.1);
      K.tube(g, [[0, 0, 0], [0.11, h * 0.33, 0], [-0.09, h * 0.66, 0], [0.05, h, 0]], 0.06, color);
      return g;
    });
    for (const [x, y] of [[0.5, 0.45], [0.38, 0.38], [0.6, 0.34]]) K.capsule(obj, 0.06, 0.2, 0xff6f91, [x, y, 0.05], { rot: [0, 0, (0.5 - x) * 2.5] });
    const star = K.group(obj, -0.12, 0.46, 0.35);
    K.mesh(star, starShape(THREE, 0.34, 0.18, 0.08), 0, [0, 0, 0], { material: K.mat(0xffa02e) });
    flatFace(K, star, [0, -0.01, 0.1], 0.6);
    const swimmers = [[0xffd83b, 1.35, 0, 1], [0xff6f91, 0.95, 2.4, -1]].map(([color, y, phase, dir]) => {
      const g = K.group(obj, 0, y, 0);
      K.ball(g, 0.19, color, [0, 0, 0], { scale: [1.3, 0.9, 0.7] });
      fin(K, g, color, [-0.3, 0, 0], -Math.PI / 2, 0.14, 0.2);
      K.ball(g, 0.035, 0x2a1d18, [0.12, 0.03, 0.13]);
      return { g, phase, dir };
    });
    const bubbles = [0.05, 0.07, 0.09, 0.06].map((r, i) => K.ball(obj, r, 0, [0, 0, 0], { material: K.mat(0xdff6ff, { transparent: true, opacity: 0.65 }) }));
    const swim = (t) => {
      swimmers.forEach(({ g, phase, dir }) => {
        g.position.x = Math.sin(t * 0.8 + phase) * 0.45 * dir;
        g.rotation.y = Math.cos(t * 0.8 + phase) * dir >= 0 ? 0 : Math.PI;
      });
      bubbles.forEach((b, i) => { const u = (t * 0.22 + i / 4) % 1; b.position.set(0.32 + Math.sin(u * 9 + i) * 0.1, 0.55 + u * 1.3, 0.05); });
      weeds.forEach((g, i) => { g.rotation.z = Math.sin(t * 1.5 + i) * 0.1; });
    };
    swim(0.6);
    return { update: swim };
  },
};

// ---- 聖誕與雪 ----
const xmas = {
  santa(K, obj) {
    const red = 0xd92f2f, white = 0xffffff, dark = 0x2b2f38, skin = 0xf7c9a4;
    for (const s of [-1, 1]) K.ball(obj, 0.2, dark, [s * 0.24, 0.1, 0.08], { scale: [1, 0.6, 1.35] });
    K.ball(obj, 0.58, red, [0, 0.68, 0], { scale: [1, 0.98, 0.85] });
    K.torus(obj, 0.56, 0.07, Math.PI * 2, dark, [0, 0.55, 0], { rot: [Math.PI / 2, 0, 0], scale: [1, 0.85, 1] });
    K.ball(obj, 0.11, 0xffc928, [0, 0.55, 0.5], { scale: [1.2, 1, 0.5] });
    const arm = K.group(obj, 0.45, 0.95, 0);
    K.capsule(arm, 0.13, 0.34, red, [0.16, -0.18, 0], { rot: [0, 0, 0.75] });
    K.ball(arm, 0.13, white, [0.33, -0.36, 0]);
    K.capsule(obj, 0.13, 0.34, red, [-0.6, 0.77, 0], { rot: [0, 0, -0.75] });
    K.ball(obj, 0.13, white, [-0.77, 0.59, 0]);
    K.ball(obj, 0.45, skin, [0, 1.5, 0]);
    flatFace(K, obj, [0, 1.56, 0.43], 0.85);
    K.ball(obj, 0.08, 0xf08f7a, [0, 1.48, 0.47]);
    for (const [x, y, r] of [[-0.32, 1.32, 0.17], [0.32, 1.32, 0.17], [-0.17, 1.17, 0.21], [0.17, 1.17, 0.21], [0, 1.06, 0.2]]) K.ball(obj, r, white, [x, y, 0.3], { scale: [1, 1, 0.7] });
    for (const s of [-1, 1]) K.ball(obj, 0.12, white, [s * 0.12, 1.37, 0.46], { scale: [1.4, 0.65, 0.6], rot: [0, 0, -s * 0.35] });
    K.torus(obj, 0.4, 0.1, Math.PI * 2, white, [0, 1.81, 0], { rot: [Math.PI / 2, 0, 0] });
    K.cone(obj, 0.4, 0.6, red, [0.07, 2.12, 0], { rot: [0, 0, -0.3] });
    K.ball(obj, 0.13, white, [0.19, 2.42, 0]);
    return { update: (t) => { arm.rotation.z = Math.abs(Math.sin(t * 3)) * 1.1; } };
  },

  reindeer(K, obj) {
    const fur = 0xa9713f, light = 0xecd2a8, horn = 0x6d4526;
    K.ball(obj, 0.45, fur, [0, 0.66, -0.1], { scale: [1, 0.95, 0.9] });
    K.ball(obj, 0.28, light, [0, 0.62, 0.24], { scale: [0.9, 1.05, 0.6] });
    for (const x of [-0.26, 0.26]) {
      K.capsule(obj, 0.1, 0.3, fur, [x, 0.27, 0.1]);
      K.ball(obj, 0.12, horn, [x, 0.08, 0.12], { scale: [1, 0.7, 1.1] });
    }
    const head = K.group(obj, 0, 1.38, 0);
    K.ball(head, 0.52, fur, [0, 0, 0]);
    K.ball(head, 0.3, light, [0, -0.18, 0.34], { scale: [1.15, 0.85, 0.9] });
    const nose = K.ball(head, 0.13, 0, [0, -0.08, 0.62], { material: glow(K, 0xff2d3d, 0.7) });
    for (const s of [-1, 1]) {
      K.ball(head, 0.075, 0x2a1d18, [s * 0.2, 0.12, 0.47]);
      K.ball(head, 0.025, 0xffffff, [s * 0.2 + 0.02, 0.15, 0.54]);
      K.ball(head, 0.07, 0xff8fa3, [s * 0.34, -0.06, 0.39], { scale: [1.3, 0.8, 0.4] });
      K.ball(head, 0.2, fur, [s * 0.57, 0.14, 0], { scale: [1.4, 0.65, 0.5], rot: [0, 0, s * 0.45] });
      K.tube(head, [[s * 0.2, 0.42, 0], [s * 0.42, 0.72, 0], [s * 0.42, 1.0, 0], [s * 0.58, 1.14, 0]], 0.06, horn);
      K.tube(head, [[s * 0.38, 0.68, 0], [s * 0.66, 0.78, 0], [s * 0.74, 0.96, 0]], 0.05, horn);
      K.tube(head, [[s * 0.42, 0.94, 0], [s * 0.24, 1.14, 0]], 0.045, horn);
    }
    K.torus(head, 0.07, 0.018, Math.PI, 0x6b2f2a, [0, -0.27, 0.6], { rot: [0, 0, Math.PI] });
    K.torus(obj, 0.33, 0.055, Math.PI * 2, 0x2e9e4f, [0, 0.98, -0.02], { rot: [Math.PI / 2, 0, 0] });
    K.ball(obj, 0.11, 0xffc928, [0, 0.92, 0.36]);
    return { update: (t) => { head.rotation.z = Math.sin(t * 2) * 0.07; nose.scale.setScalar(0.9 + Math.abs(Math.sin(t * 3)) * 0.2); } };
  },

  gift(K, obj, THREE) {
    const g = K.group(obj, 0, 0, 0);
    box(K, THREE, g, 1.2, 0.95, 0.9, 0xe5484d, [0, 0.58, 0]);
    box(K, THREE, g, 1.34, 0.24, 1.02, 0xf2666b, [0, 1.15, 0]);
    for (const x of [-0.42, 0.42]) {
      box(K, THREE, g, 0.14, 0.97, 0.93, 0xffd83b, [x, 0.58, 0]);
      box(K, THREE, g, 0.14, 0.26, 1.05, 0xffd83b, [x, 1.15, 0]);
    }
    for (const s of [-1, 1]) K.torus(g, 0.2, 0.075, Math.PI * 2, 0xffd83b, [s * 0.22, 1.47, 0], { rot: [0, 0, s * 0.5], scale: [1.25, 0.8, 1] });
    K.ball(g, 0.14, 0xffc928, [0, 1.36, 0]);
    flatFace(K, g, [0, 0.62, 0.47], 1.2);
    feet(K, obj, 0x8e1c1c, 0.32);
    return { update: (t) => { g.position.y = Math.abs(Math.sin(t * 3)) * 0.1 * (Math.sin(t * 0.9) > 0 ? 1 : 0); } };
  },

  chimney(K, obj, THREE) {
    const brick = 0xc75b43, mortar = 0xe8c9a8, snow = 0xffffff;
    for (const s of [-1, 1]) {
      box(K, THREE, obj, 1.15, 0.16, 0.95, 0x7a4a9e, [s * 0.46, 0.3, 0], { rot: [0, 0, -s * 0.42] });
      box(K, THREE, obj, 1.12, 0.09, 0.98, snow, [s * 0.46, 0.41, 0], { rot: [0, 0, -s * 0.42] });
    }
    box(K, THREE, obj, 0.82, 1.1, 0.66, mortar, [0, 0.95, 0]);
    for (let row = 0; row < 7; row++) {
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.28 + (row % 2 ? 0.07 : -0.07);
        box(K, THREE, obj, 0.25, 0.13, 0.69, brick, [Math.max(-0.29, Math.min(0.29, x)), 0.49 + row * 0.155, 0]);
      }
    }
    box(K, THREE, obj, 1.0, 0.17, 0.84, 0x9c3f2e, [0, 1.6, 0]);
    for (const [x, r] of [[-0.33, 0.17], [-0.06, 0.21], [0.24, 0.18], [0.43, 0.12]]) K.ball(obj, r, snow, [x, 1.69, 0.1], { scale: [1.2, 0.65, 1.3] });
    rbox(K, THREE, obj, 0.66, 0.42, 0.04, 0.14, 0xfff1df, [0, 1.02, 0.36]);
    flatFace(K, obj, [0, 1.02, 0.4], 1);
    const smoke = [0, 1, 2, 3].map(() => K.ball(obj, 0.16, 0xdfe5ee, [0, 2, -0.1]));
    const rise = (t) => smoke.forEach((m, i) => {
      const u = (t * 0.25 + i / 4) % 1;
      m.position.set(u * 0.45 + Math.sin(u * 6) * 0.07, 1.8 + u * 0.75, -0.1);
      m.scale.setScalar(0.45 + u * 0.8);
    });
    rise(0.6);
    return { update: rise };
  },

  'candy-cane'(K, obj, THREE) {
    const g = K.group(obj, 0.15, 0, 0);
    const points = [[0.12, 0.2], [0.12, 0.8], [0.12, 1.4], [0.06, 1.75], [-0.16, 1.93], [-0.42, 1.88], [-0.56, 1.66], [-0.57, 1.46]];
    const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)));
    const steps = 110;
    curve.getSpacedPoints(steps).forEach((p, i) => K.ball(g, 0.21, Math.floor(i / 6) % 2 ? 0xffffff : 0xe53935, [p.x, p.y, 0]));
    rbox(K, THREE, g, 0.36, 0.34, 0.04, 0.12, 0xfff1df, [0.12, 0.92, 0.22]);
    flatFace(K, g, [0.12, 0.92, 0.26], 0.75);
    for (const s of [-1, 1]) K.ball(g, 0.14, 0x2e9e4f, [0.12 + s * 0.17, 1.26, 0.2], { scale: [1.5, 0.8, 0.5], rot: [0, 0, s * 0.4] });
    K.ball(g, 0.09, 0xffc928, [0.12, 1.26, 0.28]);
    feet(K, obj, 0x8e1c1c, 0.24);
    return { update: (t) => { g.rotation.z = Math.sin(t * 2.5) * 0.07; } };
  },

  'star-lights'(K, obj, THREE) {
    const colors = [0xff4d5e, 0x35c9ff, 0x7cff6b, 0xff8fd1, 0xb98bff];
    const lights = [];
    // 兩條垂下來的燈串
    [[1.95, 0.28], [0.85, 0.3]].forEach(([top, sag], row) => {
      const at = (u) => [u * 1.1, top - sag * (1 - u * u), 0];
      K.tube(obj, [-1, -0.5, 0, 0.5, 1].map(at), 0.018, 0x2e7d32);
      (row ? [-0.82, -0.42, 0, 0.42, 0.82] : [-0.75, 0.75]).forEach((u, i) => {
        const [x, y] = at(u);
        const color = colors[(i + row * 2) % colors.length];
        K.cyl(obj, 0.012, 0.012, 0.12, 0x2e7d32, [x, y - 0.06, 0]);
        lights.push(K.mesh(obj, starShape(THREE, 0.15, 0.075, 0.05), 0, [x, y - 0.24, 0], { material: glow(K, color, 0.65) }));
      });
    });
    const big = K.group(obj, 0, 1.22, 0.05);
    K.mesh(big, starShape(THREE, 0.55, 0.3, 0.16), 0, [0, 0, 0], { material: glow(K, 0xffd83b, 0.4) });
    flatFace(K, big, [0, -0.02, 0.165], 1);
    return {
      update: (t) => {
        lights.forEach((l, i) => l.scale.setScalar(0.8 + Math.abs(Math.sin(t * 3 + i * 1.3)) * 0.4));
        big.rotation.z = Math.sin(t * 1.8) * 0.1;
      },
    };
  },

  'gingerbread-house'(K, obj, THREE) {
    const bread = 0xb8763a, icing = 0xfff8ee;
    box(K, THREE, obj, 1.35, 0.95, 0.85, bread, [0, 0.52, 0]);
    const gable = new THREE.Shape();
    gable.moveTo(-0.675, 0); gable.lineTo(0.675, 0); gable.lineTo(0, 0.62); gable.closePath();
    K.mesh(obj, new THREE.ExtrudeGeometry(gable, { depth: 0.85, bevelEnabled: false }), bread, [0, 0.99, -0.425]);
    const angle = Math.atan2(0.62, 0.675);
    for (const s of [-1, 1]) {
      box(K, THREE, obj, 1.08, 0.13, 1.06, 0x8d4f24, [s * 0.4, 1.34, 0], { rot: [0, 0, -s * angle] });
      // 屋簷糖霜與糖果
      for (let i = 0; i < 7; i++) {
        const u = i / 6;
        K.ball(obj, 0.085, icing, [s * u * 0.79, 1.71 - u * 0.73, 0.52]);
        if (i % 2) K.ball(obj, 0.075, [0xff4d5e, 0x35c9ff, 0x7cff6b][(i >> 1) % 3], [s * u * 0.76, 1.79 - u * 0.7, 0.4]);
      }
    }
    K.ball(obj, 0.12, 0xff4d5e, [0, 1.83, 0.45]);
    K.ball(obj, 0.17, 0xffd83b, [0, 1.28, 0.43], { scale: [1, 1, 0.3] });
    K.torus(obj, 0.17, 0.03, Math.PI * 2, icing, [0, 1.28, 0.46]);
    flatFace(K, obj, [0, 0.77, 0.44], 1.15);
    rbox(K, THREE, obj, 0.32, 0.44, 0.04, 0.14, 0x6d3b18, [0, 0.27, 0.43]);
    K.ball(obj, 0.03, 0xffd83b, [0.08, 0.27, 0.47]);
    for (const x of [-0.45, 0.45]) {
      box(K, THREE, obj, 0.25, 0.25, 0.03, 0xffe58a, [x, 0.42, 0.435]);
      box(K, THREE, obj, 0.27, 0.035, 0.04, icing, [x, 0.42, 0.445]);
      box(K, THREE, obj, 0.035, 0.27, 0.04, icing, [x, 0.42, 0.445]);
    }
    for (const [x, r] of [[-0.75, 0.22], [-0.4, 0.14], [0.42, 0.15], [0.76, 0.21]]) K.ball(obj, r, icing, [x, 0.07, 0.42], { scale: [1.3, 0.55, 1] });
  },

  snow(K, obj, THREE) {
    const flake = K.group(obj, 0, 1.15, 0);
    const spin = K.group(flake, 0, 0, -0.08);
    const ice = glow(K, 0x9fdcff, 0.3);
    for (let i = 0; i < 6; i++) {
      const arm = K.group(spin, 0, 0, 0);
      arm.rotation.z = (i / 6) * Math.PI * 2;
      K.capsule(arm, 0.07, 0.75, 0, [0, 0.45, 0], { material: ice });
      for (const s of [-1, 1]) K.capsule(arm, 0.05, 0.22, 0, [s * 0.12, 0.66, 0], { rot: [0, 0, -s * 0.85], material: ice });
    }
    K.ball(flake, 0.42, 0xf4fbff, [0, 0, 0], { scale: [1, 1, 0.55] });
    flatFace(K, flake, [0, 0, 0.245], 0.95);
    for (const [x, r] of [[-0.55, 0.28], [-0.2, 0.34], [0.22, 0.32], [0.58, 0.26]]) K.ball(obj, r, 0xffffff, [x, 0.05, 0], { scale: [1.3, 0.5, 1] });
    const flakes = Array.from({ length: 16 }, (_, i) => ({ m: K.ball(obj, 0.035 + (i % 3) * 0.015, 0xffffff, [0, 0, 0.1]), i }));
    const fall = (t) => flakes.forEach(({ m, i }) => {
      const u = (t * 0.18 + i * 0.37) % 1;
      m.position.set(((i * 0.618) % 1) * 2 - 1 + Math.sin(t + i) * 0.05, 2.2 - u * 2, 0.15);
    });
    fall(0.6);
    return { update: (t) => { spin.rotation.z = t * 0.4; fall(t); } };
  },
};

const BUILDERS = { ...animals, ...scenery, ...people, ...food, ...more, ...things, ...marine, ...xmas };

// 回傳 { obj, arm?, update?(秒) }；代號不認得回傳 null
export function buildModel(THREE, id) {
  const entry = findModel(id);
  if (!entry) return null;
  const obj = new THREE.Group();
  const K = kit(THREE);
  K.Sphere = THREE.SphereGeometry;
  return { obj, ...BUILDERS[entry.id](K, obj, THREE) };
}
