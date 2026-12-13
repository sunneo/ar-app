// frameDiff 與 idle watcher 測試（motion.js）。頂層直接 assert。
// 計時器與時間都是假的：setInterval 由測試手動推進，now 由測試控制。
import assert from 'node:assert/strict';
import { frameDiff, createIdleWatcher } from '../web/js/motion.js';

// ---- frameDiff ----
assert.equal(frameDiff([1, 2, 3], [1, 2, 3]), 0);
assert.equal(frameDiff([0, 0, 0, 0], [4, 4, 4, 4]), 4);
assert.equal(frameDiff([10, 0], [0, 10]), 10);
assert.equal(frameDiff([], []), 0);
assert.throws(() => frameDiff([1, 2], [1]), RangeError);

// ---- fake timers ----
const realSetInterval = globalThis.setInterval;
const realClearInterval = globalThis.clearInterval;
let fakeTimers = [];
let nextId = 1;
function installFakeTimers() {
  fakeTimers = [];
  globalThis.setInterval = (fn, ms) => {
    const t = { id: nextId++, fn, ms, active: true };
    fakeTimers.push(t);
    return t.id;
  };
  globalThis.clearInterval = (id) => {
    const t = fakeTimers.find((x) => x.id === id);
    if (t) t.active = false;
  };
}
function restoreTimers() {
  globalThis.setInterval = realSetInterval;
  globalThis.clearInterval = realClearInterval;
}
// 執行一次所有有效計時器的回呼
function tickAll() {
  for (const t of fakeTimers.slice()) if (t.active) t.fn();
}

// 假時鐘
let clock = 0;
const now = () => clock;

// 取樣來源：測試決定每次回傳的灰階影格
let frameValue = 100;
const grab = () => new Uint8Array(16).fill(frameValue);

installFakeTimers();
try {
  // 1) 靜止畫面：每 500ms 取一次，超過 30000ms 後 onIdle 只呼叫一次，且計時器停止
  {
    let idleCalls = 0;
    frameValue = 100;
    clock = 0;
    const w = createIdleWatcher({ video: {}, idleMs: 30000, onIdle: () => idleCalls++, threshold: 4, sampleMs: 500, now, grab });
    w.start();
    // 30000ms 之前不應觸發
    for (let t = 500; t < 30000; t += 500) {
      clock = t;
      tickAll();
    }
    assert.equal(idleCalls, 0, '30 秒內不應判定為閒置');
    clock = 30000;
    tickAll();
    assert.equal(idleCalls, 1, '滿 30 秒應觸發一次 onIdle');
    // 之後再推進時間也不再觸發
    for (let t = 30500; t <= 60000; t += 500) {
      clock = t;
      tickAll();
    }
    assert.equal(idleCalls, 1, 'onIdle 只觸發一次');
    assert.ok(fakeTimers.every((t) => !t.active), '閒置後計時器應已停止');
  }

  // 2) 有動作會重置計時：中途變動 → 不會在原定時間閒置
  {
    let idleCalls = 0;
    clock = 0;
    frameValue = 100;
    const w = createIdleWatcher({ video: {}, idleMs: 30000, onIdle: () => idleCalls++, threshold: 4, sampleMs: 500, now, grab });
    w.start();
    for (let t = 500; t <= 20000; t += 500) { clock = t; tickAll(); }
    // 畫面變動（差距 > threshold）
    frameValue = 150;
    clock = 20500;
    tickAll();
    // 之後再靜止：應該在 20500 + 30000 之後才閒置
    for (let t = 21000; t < 50500; t += 500) { clock = t; tickAll(); }
    assert.equal(idleCalls, 0, '變動後計時應重置');
    clock = 50500;
    tickAll();
    assert.equal(idleCalls, 1, '變動後靜止滿 30 秒才觸發');
    w.stop();
  }

  // 3) 小於 threshold 的抖動不算動作
  {
    let idleCalls = 0;
    clock = 0;
    frameValue = 100;
    const w = createIdleWatcher({ video: {}, idleMs: 3000, onIdle: () => idleCalls++, threshold: 4, sampleMs: 500, now, grab });
    w.start();
    frameValue = 102; // 差 2 ≤ 4，不算動
    for (let t = 500; t <= 3000; t += 500) { clock = t; tickAll(); }
    assert.equal(idleCalls, 1, '微小抖動不應重置計時');
    w.stop();
  }

  // 4) poke() 重置計時
  {
    let idleCalls = 0;
    clock = 0;
    frameValue = 100;
    const w = createIdleWatcher({ video: {}, idleMs: 3000, onIdle: () => idleCalls++, threshold: 4, sampleMs: 500, now, grab });
    w.start();
    for (let t = 500; t <= 2500; t += 500) { clock = t; tickAll(); }
    w.poke(); // clock = 2500
    for (let t = 3000; t <= 5000; t += 500) { clock = t; tickAll(); }
    assert.equal(idleCalls, 0, 'poke 後未滿 idleMs 不應閒置');
    clock = 5500;
    tickAll();
    assert.equal(idleCalls, 1, 'poke 後滿 idleMs 應閒置');
  }

  // 5) stop() 之後不再觸發；可以重新 start
  {
    let idleCalls = 0;
    clock = 0;
    frameValue = 100;
    const w = createIdleWatcher({ video: {}, idleMs: 1000, onIdle: () => idleCalls++, threshold: 4, sampleMs: 500, now, grab });
    w.start();
    w.stop();
    clock = 5000;
    tickAll();
    assert.equal(idleCalls, 0, 'stop 後不應觸發');
    w.start();
    clock = 5500;
    tickAll();
    clock = 6500;
    tickAll();
    assert.equal(idleCalls, 1, '重新 start 後可再次判定閒置');
  }
} finally {
  restoreTimers();
}

console.log('motion.test.mjs: ok');
