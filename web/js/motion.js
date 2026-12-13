// 畫面靜止偵測（省電用）。Contract: docs/CONTRACTS.md「motion.js」。
// 模組頂層不碰 window/document；canvas 只在取樣時才建立。
// 測試用：可注入 grab(video) 取代取樣；計時器用全域 setInterval（測試可替換）。

const SAMPLE_W = 64;
const SAMPLE_H = 48;

// 兩個等長灰階陣列的平均絕對差（0..255）。
export function frameDiff(a, b) {
  if (!a || !b || a.length !== b.length) throw new RangeError('frameDiff: 兩個陣列長度必須相同');
  const n = a.length;
  if (n === 0) return 0;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += Math.abs(a[i] - b[i]);
  return sum / n;
}

let sampleCanvas = null;
let sampleCtx = null;

// 預設取樣：把目前影格縮到 64×48，轉灰階。影格還沒準備好時回傳 null。
function defaultGrab(video) {
  if (!video || video.readyState < 2 || !video.videoWidth) return null;
  if (!sampleCanvas) {
    sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = SAMPLE_W;
    sampleCanvas.height = SAMPLE_H;
    sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  }
  sampleCtx.drawImage(video, 0, 0, SAMPLE_W, SAMPLE_H);
  const px = sampleCtx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
  const gray = new Uint8Array(SAMPLE_W * SAMPLE_H);
  for (let i = 0, j = 0; i < gray.length; i++, j += 4) {
    gray[i] = (px[j] * 299 + px[j + 1] * 587 + px[j + 2] * 114) / 1000;
  }
  return gray;
}

export function createIdleWatcher({
  video,
  idleMs = 30000,
  onIdle,
  threshold = 4,
  sampleMs = 500,
  now = Date.now,
  grab = defaultGrab,
} = {}) {
  let running = false;
  let timer = null;
  let reference = null; // 上一次「有動」的影格
  let lastMovedAt = 0;

  function tick() {
    if (!running) return;
    const frame = grab(video);
    if (frame) {
      if (!reference) {
        reference = frame; // 第一張影格只當基準，計時從 start() 開始算
      } else if (frameDiff(frame, reference) > threshold) {
        reference = frame;
        lastMovedAt = now();
      }
    }
    if (now() - lastMovedAt >= idleMs) {
      stop();
      if (typeof onIdle === 'function') onIdle();
    }
  }

  function start() {
    if (running) return;
    running = true;
    reference = null;
    lastMovedAt = now();
    timer = setInterval(tick, sampleMs);
  }

  function stop() {
    running = false;
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function poke() {
    lastMovedAt = now();
  }

  return { start, stop, poke };
}
