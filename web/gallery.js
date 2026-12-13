// 3D 模型圖鑑：縮圖清單；點一個可轉動觀看，並取得連結與 QR code。
import { CATALOG } from './js/models.js';
import { makeRenderer, makeStage, dispose, snapshots } from './js/thumbs.js';
import { buildItem } from './js/genlib.js';

const $ = (id) => document.getElementById(id);
const BASE = new URL('./', window.location.href).href;
const dialog = $('detail');

// ---- 清單：一個離屏 renderer 逐一拍縮圖 ----
function buildList() {
  const groups = new Map();
  const images = new Map();
  for (const m of CATALOG) {
    if (!groups.has(m.group)) groups.set(m.group, []);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.dataset.id = m.id;
    const img = document.createElement('img');
    img.alt = '';
    const label = document.createElement('span');
    label.textContent = m.zh;
    const code = document.createElement('small');
    code.textContent = m.id;
    const qr = document.createElement('img');
    qr.className = 'qr';
    qr.alt = `${m.zh} 的 QR code`;
    card.append(img, label, code, qr);
    card.addEventListener('click', () => show(m));
    groups.get(m.group).push(card);
    images.set(m.id, img);
  }
  $('total').textContent = CATALOG.length;
  $('groups').replaceChildren(...[...groups].map(([name, cards]) => {
    const title = document.createElement('h2');
    title.textContent = name;
    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.append(...cards);
    const section = document.createElement('section');
    section.dataset.group = name;
    section.append(title, grid);
    return section;
  }));
  $('filter').append(...[...groups.keys()].map((name) => new Option(name, name)));
  return images;
}

// ---- 詳細：可轉動的模型、連結、QR code ----
let viewer = null;
let stage = null;
let angle = 0;
let dragX = null;

function frame(ms) {
  if (!stage) return;
  const t = ms / 1000;
  stage.update?.(t);
  // 沒在拖曳時左右輕輕擺動
  stage.pivot.rotation.y = angle + (dragX === null ? Math.sin(t * 0.8) * 0.35 : 0);
  viewer.render(stage.scene, stage.camera);
  requestAnimationFrame(frame);
}

function drawQr(canvas, content) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (!window.qrcode) return false;
  const qr = window.qrcode(0, 'M');
  qr.addData(content);
  qr.make();
  const n = qr.getModuleCount();
  const cell = Math.floor(canvas.width / (n + 8));
  const offset = Math.round((canvas.width - cell * n) / 2);
  ctx.fillStyle = '#000';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(offset + c * cell, offset + r * cell, cell, cell);
  }
  return true;
}

let current = null;

function show(m) {
  const { content } = buildItem('ar', m.id, BASE);
  current = { id: m.id, content };
  $('name').textContent = `${m.zh}（${m.id}）`;
  $('link').textContent = content;
  $('link').href = content;
  $('open-ar').href = `./?p=${encodeURIComponent(`/qrcode/ar/3dmodel/${m.id}`)}`;
  $('copy').textContent = '複製連結';
  $('save').hidden = !drawQr($('qr'), content);
  viewer ||= makeRenderer($('view'), 560);
  if (stage) dispose(stage.scene);
  stage = makeStage(m.id);
  angle = 0;
  dialog.showModal();
  requestAnimationFrame(frame);
}

$('view').addEventListener('pointerdown', (e) => { dragX = e.clientX; e.target.setPointerCapture(e.pointerId); });
$('view').addEventListener('pointermove', (e) => {
  if (dragX === null) return;
  angle += (e.clientX - dragX) * 0.012;
  dragX = e.clientX;
});
for (const type of ['pointerup', 'pointercancel']) $('view').addEventListener(type, () => { dragX = null; });

$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(current.content);
    $('copy').textContent = '已複製';
  } catch (_) { $('copy').textContent = '無法複製，請長按連結'; }
});
$('save').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = $('qr').toDataURL('image/png');
  a.download = `qr-${current.id}.png`;
  a.click();
});
$('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (stage) dispose(stage.scene); stage = null; });

// ---- 顯示方式（記住上次的選擇） ----
window.qrcode && (window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8']);
const VIEW_KEY = 'modelView';
function setView(mode) {
  const value = ['big', 'small', 'list', 'card'].includes(mode) ? mode : 'small';
  $('groups').dataset.view = value;
  for (const b of document.querySelectorAll('.modes button')) b.setAttribute('aria-pressed', String(b.dataset.mode === value));
  try { localStorage.setItem(VIEW_KEY, value); } catch (_) { /* 私密模式 */ }
  $('print').hidden = value !== 'card';
  if (value === 'card') fillQr();
}

// 圖卡用的 QR 第一次切過去才產生
let qrDone = false;
function fillQr() {
  if (qrDone || !window.qrcode) return;
  qrDone = true;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 400;
  CATALOG.forEach((m) => {
    if (drawQr(canvas, buildItem('ar', m.id, BASE).content)) {
      document.querySelector(`.card[data-id="${m.id}"] .qr`).src = canvas.toDataURL();
    }
  });
}

$('filter').addEventListener('change', () => {
  for (const section of $('groups').children) section.hidden = !!$('filter').value && section.dataset.group !== $('filter').value;
});
$('print').addEventListener('click', () => window.print());
for (const b of document.querySelectorAll('.modes button')) b.addEventListener('click', () => setView(b.dataset.mode));
const images = buildList();
let saved = null;
try { saved = localStorage.getItem(VIEW_KEY); } catch (_) { /* 私密模式 */ }
setView(saved);

snapshots([...images.keys()], 256, (id, url) => { images.get(id).src = url; });
