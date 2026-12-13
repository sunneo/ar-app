// 執行：node tests/ar.test.mjs（於專案根目錄）
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { videoToScreen } from '../web/js/ar.js';

let failed = 0;
function test(name, fn) {
  try {
    fn();
    console.log('ok -', name);
  } catch (err) {
    failed++;
    console.error('FAIL -', name);
    console.error(err);
  }
}

const near = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

test('same aspect: identity mapping', () => {
  const dim = { vw: 640, vh: 480, cw: 640, ch: 480 };
  const p = videoToScreen({ x: 123, y: 45 }, dim);
  near(p.x, 123);
  near(p.y, 45);
});

test('portrait canvas over landscape video: cover crops left/right', () => {
  // s = max(360/640, 640/480) = 4/3；縮放後寬 853.33，左右各裁 246.67
  const dim = { vw: 640, vh: 480, cw: 360, ch: 640 };
  const center = videoToScreen({ x: 320, y: 240 }, dim);
  near(center.x, 180);
  near(center.y, 320);
  const left = videoToScreen({ x: 0, y: 0 }, dim);
  near(left.x, (360 - 640 * (4 / 3)) / 2);
  near(left.y, 0);
  const bottomRight = videoToScreen({ x: 640, y: 480 }, dim);
  near(bottomRight.x, 360 + (360 - 640 * (4 / 3)) / 2 * -1);
  near(bottomRight.y, 640);
});

test('wide canvas over 4:3 video: cover crops top/bottom', () => {
  // s = max(800/640, 480/480) = 1.25；縮放後高 600，上下各裁 60
  const dim = { vw: 640, vh: 480, cw: 800, ch: 480 };
  const p = videoToScreen({ x: 0, y: 0 }, dim);
  near(p.x, 0);
  near(p.y, -60);
  const q = videoToScreen({ x: 640, y: 480 }, dim);
  near(q.x, 800);
  near(q.y, 540);
});

test('cover mapping keeps the video centre at the canvas centre', () => {
  const cases = [
    { vw: 1920, vh: 1080, cw: 390, ch: 844 },
    { vw: 1280, vh: 720, cw: 800, ch: 600 },
    { vw: 640, vh: 480, cw: 320, ch: 320 },
  ];
  for (const c of cases) {
    const p = videoToScreen({ x: c.vw / 2, y: c.vh / 2 }, c);
    near(p.x, c.cw / 2, 1e-6);
    near(p.y, c.ch / 2, 1e-6);
  }
});

test('mapped point scales with the cover factor', () => {
  const dim = { vw: 1000, vh: 500, cw: 400, ch: 400 };
  // s = max(0.4, 0.8) = 0.8；x 方向：1000*0.8=800，偏移 (400-800)/2=-200
  const p = videoToScreen({ x: 500, y: 250 }, dim);
  near(p.x, 500 * 0.8 - 200);
  near(p.y, 250 * 0.8);
});

test('ar.js has no top-level three import (so this file can run in Node)', () => {
  const src = readFileSync(fileURLToPath(new URL('../web/js/ar.js', import.meta.url)), 'utf8');
  assert.equal(/^import\s[^\n]*from\s+['"]three/m.test(src), false);
  assert.match(src, /await import\('three'\)/);
  assert.match(src, /export async function createAR/);
  assert.match(src, /export function videoToScreen/);
});

if (failed) {
  console.error(`${failed} test(s) failed`);
  process.exit(1);
}
console.log('all ar tests passed');
