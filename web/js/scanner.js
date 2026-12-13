// QR 掃描。Contract: docs/CONTRACTS.md「scanner.js」。
// 優先用 BarcodeDetector（qr_code），否則用全域 jsQR（index.html 已載入）。
// 模組頂層不碰 window/document；canvas 只在 start 之後才建立。

const JSQR_MAX_WIDTH = 640;

// 同框有多個 QR 時，只取最靠近畫面中央（瞄準框）的那一個
export function pickCentered(codes, width, height) {
  const off = (c) => Math.hypot(
    c.corners.reduce((s, p) => s + p.x, 0) / 4 - width / 2,
    c.corners.reduce((s, p) => s + p.y, 0) / 4 - height / 2,
  );
  return codes.reduce((best, c) => (!best || off(c) < off(best) ? c : best), null);
}

function makeBarcodeDetector() {
  if (typeof globalThis.BarcodeDetector !== 'function') return null;
  try {
    return new globalThis.BarcodeDetector({ formats: ['qr_code'] });
  } catch (_) {
    return null;
  }
}

export function createScanner({ video, onCode, intervalMs = 200 } = {}) {
  let running = false;
  let gen = 0;          // start/stop 會遞增；舊的非同步偵測結果看到 gen 不同就丟棄
  let timer = 0;
  let detector = null;
  let canvas = null;
  let ctx = null;

  function toCorners(points) {
    return points.map((p) => ({ x: p.x, y: p.y }));
  }

  async function detectWithBarcode() {
    const codes = await detector.detect(video);
    return codes
      .filter((c) => c && typeof c.rawValue === 'string' && c.rawValue && Array.isArray(c.cornerPoints) && c.cornerPoints.length === 4)
      .map((c) => ({ text: c.rawValue, corners: toCorners(c.cornerPoints) }));
  }

  function detectWithJsQR() {
    if (typeof globalThis.jsQR !== 'function') return [];
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    if (!vw || !vh) return [];
    const scale = Math.min(1, JSQR_MAX_WIDTH / vw);
    const w = Math.max(1, Math.round(vw * scale));
    const h = Math.max(1, Math.round(vh * scale));
    if (!canvas) {
      canvas = document.createElement('canvas');
      ctx = canvas.getContext('2d', { willReadFrequently: true });
    }
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(video, 0, 0, w, h);
    const img = ctx.getImageData(0, 0, w, h);
    const code = globalThis.jsQR(img.data, w, h, { inversionAttempts: 'dontInvert' });
    if (!code || !code.data) return [];
    const loc = code.location;
    const back = (p) => ({ x: p.x / scale, y: p.y / scale });
    return [{
      text: code.data,
      corners: [back(loc.topLeftCorner), back(loc.topRightCorner), back(loc.bottomRightCorner), back(loc.bottomLeftCorner)],
    }];
  }

  async function detectOnce() {
    if (!video || video.readyState < 2 || !video.videoWidth) return [];
    if (detector) return detectWithBarcode();
    return detectWithJsQR();
  }

  async function loop(myGen) {
    if (myGen !== gen || !running) return;
    let found = [];
    try {
      found = await detectOnce();
    } catch (_) {
      found = [];
      detector = null; // BarcodeDetector 出錯就改用 jsQR
    }
    if (myGen !== gen || !running) return;
    const r = pickCentered(found, video.videoWidth, video.videoHeight);
    if (r) {
      try { onCode(r.text, r.corners); } catch (_) { /* 呼叫端的錯誤不影響掃描迴圈 */ }
    }
    if (myGen !== gen || !running) return;
    timer = setTimeout(() => loop(myGen), intervalMs);
  }

  function start() {
    if (running) return;
    running = true;
    gen++;
    if (!detector) detector = makeBarcodeDetector();
    loop(gen);
  }

  function stop() {
    running = false;
    gen++;
    clearTimeout(timer);
    timer = 0;
  }

  return { start, stop };
}
