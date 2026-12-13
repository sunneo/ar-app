import { config } from './config.js';
import { parseTarget, pageInput } from './js/router.js';
import { resolveShort } from './js/shortlink.js';
import { explain } from './js/dict.js';
import { createSpeaker } from './js/speech.js';
import { startCamera, stopCamera, focusAt } from './js/camera.js';
import { createScanner } from './js/scanner.js';
import { createScanGate } from './js/scangate.js';
import { createIdleWatcher } from './js/motion.js';

const $ = (id) => document.getElementById(id);
const video = $('video'), overlay = $('overlay'), caption = $('caption');
const replayBtn = $('replay'), openBtn = $('open'), closeArBtn = $('close-ar'), attachBtn = $('attach');

// 404.html 把 /ar-app/qrcode/... 轉成 ?p=...；模組路徑都是相對的，所以留在根目錄即可
const initial = pageInput(window.location);

let endpoint = config.ttsEndpoint;
try { endpoint = localStorage.getItem('ttsEndpoint') || endpoint; } catch (_) { /* 私密模式 */ }

const show = (text) => { caption.textContent = text; caption.hidden = !text; };
const speaker = createSpeaker({ endpoint, onError: show });

let replay = null, openUrl = null, arPromise = null, arOn = false;
const gate = createScanGate();
let running = false, starting = false, pending = initial, ticket = 0;

async function getAR() {
  // three.js 只在需要時載入
  arPromise ||= import('./js/ar.js').then((m) => m.createAR({
    canvas: $('ar'), video, onFloatingChange: (on) => { attachBtn.hidden = !on; },
  }));
  return arPromise;
}

// key：朗讀內容的代號；換到不同內容才自動播，同一個按「再念一次」
function setReplay(fn, key) {
  replay = fn;
  replayBtn.hidden = !fn;
  if (fn && gate.shouldSpeak(key)) fn();
}

async function handle(input, corners = null) {
  const target = parseTarget(input);
  const mine = ++ticket;
  openBtn.hidden = true;
  if (!target) { show(input); return; }

  if (target.type === 'tts') {
    show(target.text);
    // 先給按鈕，解釋查到後再念完整腳本
    const zh = await explain(target.text, { zh: target.zh, online: config.onlineDictionary });
    if (mine !== ticket) return;
    show(zh ? `${target.text}\n${zh}` : `${target.text}\n（查不到中文解釋）`);
    setReplay(() => speaker.speakScript(target.text, zh), `tts:${target.text.toLowerCase()}`);
  } else if (target.type === 'audio') {
    show('播放聲音');
    setReplay(() => speaker.playAudio(target.url), `audio:${target.url}`);
  } else if (target.type === 'ar') {
    setReplay(null);
    try {
      const ar = await getAR();
      await ar.show(target.id);
      ar.updateAnchor(corners);
      arOn = true;
      document.body.classList.add('ar-on');
      closeArBtn.hidden = false;
      show('點角色互動，拖曳拔起來移動，兩指縮放、旋轉');
    } catch (err) {
      arPromise = null;
      show('3D 角色載入失敗：' + err.message);
    }
  } else if (target.type === 'short') {
    show('查詢短網址…');
    const r = await resolveShort(target.code, { baseUrl: config.shortLinksBase });
    if (mine !== ticket) return;
    if (!r.ok) { show(r.error); return; }
    const next = parseTarget(r.url);
    if (!next) { show('短網址內容無法開啟'); return; }
    if (next.type === 'url') window.location.assign(next.url);
    else await handle(r.url, corners);
  } else {
    openUrl = target.url;
    openBtn.hidden = false;
    show(target.url);
  }
}

function onCode(text, corners) {
  const changed = text !== gate.current();
  // 只有新的 QR 才算「有動靜」；一直對著同一個不動的 QR，30 秒後照樣休眠
  if (gate.accept(text)) { if (changed) idle.poke(); handle(text, corners); }
  else if (text === gate.current() && arOn && parseTarget(text)?.type !== 'url') arPromise?.then((ar) => ar.updateAnchor(corners));
}

const scanner = createScanner({ video, onCode });
const idle = createIdleWatcher({ video, idleMs: config.idleMs, onIdle: () => sleep('畫面靜止超過 30 秒，已關閉攝影機\n點一下重新啟動') });

function sleep(message) {
  running = false;
  scanner.stop();
  idle.stop();
  stopCamera(video);
  closeAr();
  gate.reset();
  overlay.textContent = message;
  overlay.hidden = false;
}

// iOS 要在點擊當下詢問，才讀得到陀螺儀
function requestMotion() {
  globalThis.DeviceOrientationEvent?.requestPermission?.().catch(() => { /* 不給就只用 QR */ });
}

async function wake() {
  if (starting || running) return;
  starting = true;
  requestMotion();
  speaker.unlock();
  overlay.textContent = '啟動攝影機…';
  // 帶參數進站時，先念（不需要等攝影機）
  if (pending) { const p = pending; pending = null; handle(p); }
  try {
    await startCamera(video);
    running = true;
    overlay.hidden = true;
    scanner.start();
    idle.start();
  } catch (err) {
    overlay.textContent = `${err.message}\n點一下再試一次`;
  }
  starting = false;
}

overlay.addEventListener('click', wake);
// 沒帶參數進站時先顯示入口；掃描按鈕本身就是啟動攝影機與聲音所需的點擊
const home = $('home');
home.hidden = !!initial;
$('go-scan').addEventListener('click', () => { home.hidden = true; wake(); });
replayBtn.addEventListener('click', () => { idle.poke(); replay?.(); });
openBtn.addEventListener('click', () => { if (openUrl) window.location.assign(openUrl); });
function closeAr() {
  if (!arOn) return;
  arOn = false;
  arPromise?.then((ar) => ar.hide());
  document.body.classList.remove('ar-on');
  closeArBtn.hidden = true;
  show('');
}
closeArBtn.addEventListener('click', closeAr);
attachBtn.addEventListener('click', () => { idle.poke(); arPromise?.then((ar) => ar.attach()); });
$('ar').addEventListener('pointerdown', () => idle.poke());

// 點一下畫面對焦（拖曳、兩指縮放不算）
const focusRing = $('focus-ring');
let tap = null, noFocusTold = false;
const onCameraView = (el) => el === video || el === $('ar');
document.addEventListener('pointerdown', (e) => {
  tap = e.isPrimary && onCameraView(e.target) ? { x: e.clientX, y: e.clientY, t: Date.now() } : null;
});
document.addEventListener('pointerup', async (e) => {
  const from = tap;
  tap = null;
  if (!from || !running || !e.isPrimary) return;
  if (Math.hypot(e.clientX - from.x, e.clientY - from.y) > 10 || Date.now() - from.t > 400) return;
  idle.poke();
  const r = video.getBoundingClientRect();
  if (await focusAt(video, { x: e.clientX - r.left, y: e.clientY - r.top })) {
    focusRing.style.left = `${e.clientX}px`;
    focusRing.style.top = `${e.clientY}px`;
    focusRing.hidden = false;
    focusRing.getAnimations().forEach((a) => { a.cancel(); a.play(); });
  } else if (!noFocusTold && caption.hidden) {
    noFocusTold = true;
    show('這個瀏覽器不支援點一下對焦，相機會自動對焦');
    setTimeout(() => { if (caption.textContent.startsWith('這個瀏覽器不支援')) show(''); }, 2500);
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && running) sleep('已暫停攝影機\n點一下重新啟動');
});
