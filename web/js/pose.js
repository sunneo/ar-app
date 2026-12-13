// QR 姿態與手機感測器的數學。純函式，可在 Node 測試。
// 座標系 view：x 向右、y 向上、z 指向觀看者（同 three.js 相機）。world：z 向上（W3C DeviceOrientation）。
// 旋轉矩陣一律用「欄向量陣列」[X, Y, Z] 表示。

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const sub = (a, b) => add(a, mul(b, -1));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
  const len = Math.hypot(a[0], a[1], a[2]);
  return len > 1e-9 ? mul(a, 1 / len) : [0, 0, 0];
};

export const apply = (m, v) => add(add(mul(m[0], v[0]), mul(m[1], v[1])), mul(m[2], v[2]));
export const applyInverse = (m, v) => [dot(m[0], v), dot(m[1], v), dot(m[2], v)];

// 後鏡頭焦距估計（像素）：手機主鏡頭長邊視角約 65 度
export const focalPixels = (vw, vh) => 0.8 * Math.max(vw, vh);

// DeviceOrientation 角度（度）+ 螢幕旋轉角 → view→world 旋轉矩陣
export function deviceMatrix(alpha, beta, gamma, screenAngle = 0) {
  const r = Math.PI / 180;
  const [cA, sA] = [Math.cos(alpha * r), Math.sin(alpha * r)];
  const [cB, sB] = [Math.cos(beta * r), Math.sin(beta * r)];
  const [cG, sG] = [Math.cos(gamma * r), Math.sin(gamma * r)];
  const device = [
    [cA * cG - sA * sB * sG, cG * sA + cA * sB * sG, -cB * sG],
    [-cB * sA, cA * cB, sB],
    [cA * sG + cG * sA * sB, sA * sG - cA * cG * sB, cB * cG],
  ];
  const [c, s] = [Math.cos(screenAngle * r), Math.sin(screenAngle * r)];
  return [apply(device, [c, -s, 0]), apply(device, [s, c, 0]), device[2]];
}

// QR 四角（影格像素：左上、右上、右下、左下）→ QR 平面的右、下、法向量（view 座標）
export function qrAxes(corners, { vw, vh }) {
  const f = focalPixels(vw, vh);
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners.map((p) => [(p.x - vw / 2) / f, (p.y - vh / 2) / f]);
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(den) < 1e-12) return null;
  const g = (sx * dy2 - dx2 * sy) / den;
  const h = (dx1 * sy - sx * dy1) / den;
  // 單應矩陣前兩欄 = QR 兩條邊方向（相機座標：y 向下、z 向前）
  const u = norm([x1 - x0 + g * x1, y1 - y0 + g * y1, g]);
  const v = norm([x3 - x0 + h * x3, y3 - y0 + h * y3, h]);
  const c = norm(add(u, v)), d = norm(sub(u, v));
  const right = mul(add(c, d), Math.SQRT1_2), down = mul(sub(c, d), Math.SQRT1_2);
  const flip = (a) => [a[0], -a[1], -a[2]];
  return { right: flip(right), down: flip(down), normal: flip(mul(cross(right, down), -1)) };
}

const smooth = (lo, hi, v) => {
  const t = Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

// 角色的旋轉矩陣（model→view）。up = view 座標中的重力反方向。
// QR 平放（法向量朝上）：角色站在平面上，面向 QR 下緣。
// QR 直立（牆面、螢幕）：角色保持直立，面向平面外。中間角度平滑混合。
export function qrRotation(corners, size, up = [0, 1, 0]) {
  const axes = qrAxes(corners, size);
  if (!axes) return null;
  const { down, normal } = axes;
  const flat = smooth(0.4, 0.85, dot(normal, up));
  const Y = norm(add(mul(up, 1 - flat), mul(normal, flat)));
  const onPlane = (a) => norm(sub(a, mul(Y, dot(a, Y))));
  let Z = onPlane(add(mul(onPlane(normal), 1 - flat), mul(onPlane(down), flat)));
  if (!Z.some(Boolean)) Z = onPlane(down);
  return [cross(Y, Z), Y, Z];
}
