// 後鏡頭開關。Contract: docs/CONTRACTS.md「camera.js」。
// 模組頂層不碰 window/document；只在函式被呼叫時取用 navigator/video。

const METADATA_TIMEOUT_MS = 10000;

function cameraError(e) {
  const name = (e && e.name) || '';
  const msg = (e && e.message) || '';
  if (name === 'NotAllowedError' || name === 'SecurityError' || /permission/i.test(msg)) {
    return new Error('沒有攝影機權限，請在瀏覽器網站設定中允許攝影機後再試');
  }
  if (name === 'NotFoundError' || name === 'OverconstrainedError' || name === 'DevicesNotFoundError') {
    return new Error('找不到可用的攝影機');
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return new Error('攝影機正被其他程式使用，無法開啟');
  }
  return new Error('無法開啟攝影機：' + (msg || name || '未知錯誤'));
}

function waitForMetadata(video) {
  return new Promise((resolve, reject) => {
    if (video.readyState >= 1 && video.videoWidth) return resolve();
    let timer = 0;
    const cleanup = () => {
      clearTimeout(timer);
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('error', onErr);
    };
    const onMeta = () => { cleanup(); resolve(); };
    const onErr = () => { cleanup(); reject(new Error('攝影機畫面無法載入')); };
    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('error', onErr);
    timer = setTimeout(() => { cleanup(); reject(new Error('攝影機啟動逾時，請重試')); }, METADATA_TIMEOUT_MS);
  });
}

export async function startCamera(video) {
  const insecure = typeof globalThis.isSecureContext === 'boolean' && !globalThis.isSecureContext;
  if (insecure) throw new Error('需要 HTTPS 安全連線才能使用攝影機');
  const md = globalThis.navigator && navigator.mediaDevices;
  if (!md || typeof md.getUserMedia !== 'function') throw new Error('此瀏覽器不支援攝影機');

  let stream;
  try {
    stream = await md.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false,
    });
  } catch (e) {
    throw cameraError(e);
  }

  video.setAttribute('playsinline', '');
  video.setAttribute('muted', '');
  video.playsInline = true;
  video.muted = true;
  video.srcObject = stream;
  try {
    await waitForMetadata(video);
  } catch (e) {
    stopCamera(video);
    throw e;
  }
  try {
    await video.play();
  } catch (_) {
    // 自動播放被擋時 muted+playsinline 通常仍能顯示；不視為失敗
  }
  const track = videoTrack(video);
  if (focusModes(track).includes('continuous')) await applyFocus(track, { focusMode: 'continuous' });
}

// ---- 點一下對焦 ----
// 只有部分瀏覽器（主要是 Android Chrome）開放對焦控制；iOS Safari 沒有，相機自己自動對焦。
const REFOCUS_BACK_MS = 3000;
let focusTimer = 0;

const videoTrack = (video) => video?.srcObject?.getVideoTracks?.()[0] || null;
const focusModes = (track) => track?.getCapabilities?.().focusMode || [];

async function applyFocus(track, constraint) {
  try {
    await track.applyConstraints({ advanced: [constraint] });
    return true;
  } catch (_) {
    return false;
  }
}

// 畫面座標 → video 影格的 0..1 座標（video 以 object-fit: cover 顯示）
export function screenToVideoNorm(point, { vw, vh, cw, ch }) {
  const s = Math.max(cw / vw, ch / vh);
  const unit = (v) => Math.min(1, Math.max(0, v));
  return {
    x: unit((point.x - (cw - vw * s) / 2) / (vw * s)),
    y: unit((point.y - (ch - vh * s) / 2) / (vh * s)),
  };
}

// point 是相對於 video 元素的 CSS 像素。回傳是否真的送出了對焦要求。
export async function focusAt(video, point) {
  const track = videoTrack(video);
  const modes = focusModes(track);
  const mode = ['single-shot', 'continuous'].find((m) => modes.includes(m));
  if (!mode || !video.videoWidth) return false;
  const norm = screenToVideoNorm(point, {
    vw: video.videoWidth, vh: video.videoHeight, cw: video.clientWidth, ch: video.clientHeight,
  });
  clearTimeout(focusTimer);
  const ok = await applyFocus(track, { focusMode: mode, pointsOfInterest: [norm] });
  if (ok && mode === 'single-shot' && modes.includes('continuous')) {
    focusTimer = setTimeout(() => applyFocus(track, { focusMode: 'continuous' }), REFOCUS_BACK_MS);
  }
  return ok;
}

export function stopCamera(video) {
  clearTimeout(focusTimer);
  const stream = video && video.srcObject;
  if (stream && typeof stream.getTracks === 'function') {
    for (const t of stream.getTracks()) {
      try { t.stop(); } catch (_) { /* ignore */ }
    }
  }
  if (video) {
    try { video.srcObject = null; } catch (_) { /* ignore */ }
  }
}
