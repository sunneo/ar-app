// pose.js 測試：用已知姿態的 QR 投影回四角，檢查解出的方向。
import assert from 'node:assert/strict';
import { apply, applyInverse, deviceMatrix, focalPixels, qrAxes, qrRotation } from '../web/js/pose.js';

const near = (a, b, eps = 1e-6, msg = '') => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < eps, `${msg} [${a}] != [${b}]`));

const size = { vw: 1280, vh: 720 };
// 把平面（中心在相機前方 4 單位、邊長 1、法向量朝相機並仰 tilt 度）投影成影格四角
function project(tilt) {
  const t = (tilt * Math.PI) / 180;
  const f = focalPixels(size.vw, size.vh);
  const right = [1, 0, 0], down = [0, -Math.cos(t), Math.sin(t)]; // view 座標
  return [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([a, b]) => {
    const x = a * right[0] + b * down[0], y = a * right[1] + b * down[1], z = -4 + a * right[2] + b * down[2];
    return { x: size.vw / 2 + (f * x) / -z, y: size.vh / 2 - (f * y) / -z };
  });
}

// 正對牆上的 QR
let axes = qrAxes(project(0), size);
near(axes.right, [1, 0, 0]);
near(axes.down, [0, -1, 0]);
near(axes.normal, [0, 0, 1]);
let R = qrRotation(project(0), size, [0, 1, 0]);
near(R[1], [0, 1, 0], 1e-6, 'wall: stands upright');
near(R[2], [0, 0, 1], 1e-6, 'wall: faces viewer');

// 俯視 45 度看桌上的 QR（手機也俯 45 度，重力方向 = 法向量）
const s = Math.SQRT1_2;
axes = qrAxes(project(45), size);
near(axes.normal, [0, s, s], 1e-6, 'table normal');
R = qrRotation(project(45), size, [0, s, s]);
near(R[1], [0, s, s], 1e-6, 'table: stands on the plane');
near(R[2], [0, -s, s], 1e-6, 'table: faces QR bottom edge');

assert.equal(qrAxes([{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }], size), null);

// 感測器：world 的上方轉到 view 座標
const up = (b, g, angle = 0) => applyInverse(deviceMatrix(30, b, g, angle), [0, 0, 1]);
near(up(0, 0), [0, 0, 1], 1e-6, 'flat on table');
near(up(90, 0), [0, 1, 0], 1e-6, 'upright portrait');
near(up(0, -90, 90), [0, 1, 0], 1e-6, 'upright landscape');
const m = deviceMatrix(40, 50, 20, 90);
near(applyInverse(m, apply(m, [1, 2, 3])), [1, 2, 3], 1e-9, 'rotation is orthonormal');
console.log('pose: all passed');
