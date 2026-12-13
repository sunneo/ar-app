import { TYPES, buildItem, layoutPages, PAGE_W, PAGE_H } from './js/genlib.js';
import { CATALOG } from './js/models.js';

const $ = (id) => document.getElementById(id);
const KEY = 'qrItems';
const BASE = new URL('./', window.location.href).href;

let items = load();

function load() {
  try {
    // 只存 type 與原始行，內容依目前網址重新產生
    return JSON.parse(localStorage.getItem(KEY) || '[]')
      .map(({ type, line }) => toItem(type, line)).filter(Boolean);
  } catch (_) { return []; }
}

function toItem(type, line) {
  const item = buildItem(type, line, BASE);
  return item && { ...item, line };
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(items.map(({ type, line }) => ({ type, line })))); } catch (_) { /* 私密模式 */ }
}

function message(text) { $('message').textContent = text; }

function renderList() {
  $('list').replaceChildren(...items.map((item, i) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = `${TYPES[item.type].name}：${item.label}`;
    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = '刪除';
    del.addEventListener('click', () => { items.splice(i, 1); changed(); });
    li.append(span, del);
    return li;
  }));
  $('count').textContent = items.length;
  $('generate').disabled = $('clear').disabled = !items.length;
}

// 清單一變，舊的預覽與 PDF 就不算數
function changed() {
  save();
  renderList();
  $('preview').replaceChildren();
  $('download').disabled = true;
}

function add() {
  const type = $('type').value;
  const lines = $('input').value.split('\n').map((s) => s.trim()).filter(Boolean);
  const bad = [];
  for (const line of lines) {
    const item = toItem(type, line);
    if (item) items.push(item); else bad.push(line);
  }
  $('input').value = bad.join('\n');
  message(bad.length ? `有 ${bad.length} 行格式不符，留在輸入框` : lines.length ? '' : '請先輸入內容');
  changed();
}

function drawQr(ctx, content, x, y, size) {
  const qr = window.qrcode(0, 'M');
  qr.addData(content);
  qr.make();
  const n = qr.getModuleCount();
  const cell = Math.floor(size / (n + 8)); // 四周各留 4 格白邊
  const left = Math.round(x + (size - cell * n) / 2);
  const top = Math.round(y + (size - cell * n) / 2);
  ctx.fillStyle = '#000';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) ctx.fillRect(left + c * cell, top + r * cell, cell, cell);
    }
  }
}

function fitText(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let s = text;
  while (s && ctx.measureText(`${s}…`).width > maxWidth) s = s.slice(0, -1);
  return `${s}…`;
}

function drawPage(cells, pictures) {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const { index, x, y, w, h } of cells) {
    const item = items[index];
    const font = Math.round(Math.min(w * 0.07, 64));
    // 3D 角色多一張圖：圖、QR、文字由上而下
    const picture = pictures.get(item.id);
    const pic = picture ? Math.min(w * 0.6, h * 0.36) : 0;
    const size = Math.min(w, h - pic - font * 2.4) * 0.94;
    const top = y + (h - pic - size - font * 1.8) / 2 + pic;
    if (picture) {
      ctx.fillStyle = '#e8f1fc';
      ctx.beginPath();
      ctx.arc(x + w / 2, top - pic / 2, pic * 0.48, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(picture, x + (w - pic) / 2, top - pic, pic, pic);
    }
    drawQr(ctx, item.content, x + (w - size) / 2, top, size);
    ctx.fillStyle = '#000';
    ctx.font = `${font}px system-ui, "Noto Sans TC", "Microsoft JhengHei", sans-serif`;
    ctx.fillText(fitText(ctx, item.label, w * 0.9), x + w / 2, top + size + font * 0.9);
    ctx.strokeStyle = '#ccc'; // 裁切線
    ctx.strokeRect(x, y, w, h);
  }
  return canvas;
}

// 清單裡的 3D 角色拍成圖；three.js 載不到時就只印 QR 和文字
async function loadPictures() {
  const pictures = new Map();
  const ids = [...new Set(items.map((item) => item.id).filter(Boolean))];
  if (!ids.length) return pictures;
  try {
    const { snapshots } = await import('./js/thumbs.js');
    const loading = [];
    await snapshots(ids, 320, (id, url) => {
      const img = new Image();
      img.src = url;
      loading.push(img.decode().then(() => pictures.set(id, img)));
    });
    await Promise.all(loading);
  } catch (err) { console.warn('[qr] 無法產生角色圖片', err); }
  return pictures;
}

async function generate() {
  if (!window.qrcode) { message('QR 函式庫載入失敗，請檢查網路後重新整理'); return; }
  try {
    const pictures = await loadPictures();
    const pages = layoutPages(items.length, Number($('per-page').value)).map((cells) => drawPage(cells, pictures));
    $('preview').replaceChildren(...pages);
    $('download').disabled = false;
    message(`已產生 ${items.length} 個 QR code，共 ${pages.length} 頁`);
    $('download').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (err) {
    message(`產生失敗（內容可能太長）：${err.message || err}`);
  }
}

function download() {
  if (!window.jspdf) { message('PDF 函式庫載入失敗，請檢查網路後重新整理'); return; }
  const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true });
  [...$('preview').children].forEach((canvas, i) => {
    if (i) pdf.addPage();
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  });
  pdf.save('qrcodes.pdf');
}

window.qrcode && (window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8']);
$('type').replaceChildren(...Object.entries(TYPES).map(([value, t]) => new Option(t.name, value)));
function addModel(id) {
  items.push(toItem('ar', id));
  message(`已加入 ${items[items.length - 1].label}`);
  changed();
}

function renderModels() {
  const groups = new Map();
  for (const m of CATALOG) {
    if (!groups.has(m.group)) groups.set(m.group, []);
    groups.get(m.group).push(m);
  }
  $('models').replaceChildren(...[...groups].map(([name, list]) => {
    const row = document.createElement('div');
    row.className = 'row';
    const title = document.createElement('span');
    title.textContent = name;
    row.append(title, ...list.map((m) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = m.zh;
      b.title = m.id;
      b.addEventListener('click', () => addModel(m.id));
      return b;
    }));
    return row;
  }));
}

const hint = () => {
  $('input').placeholder = TYPES[$('type').value].hint;
  $('models').hidden = $('type').value !== 'ar';
};
$('type').addEventListener('change', hint);
$('add').addEventListener('click', add);
$('clear').addEventListener('click', () => { if (window.confirm('清空整個清單？')) { items = []; changed(); } });
$('generate').addEventListener('click', generate);
$('per-page').addEventListener('change', () => { if ($('preview').children.length) generate(); });
$('download').addEventListener('click', download);
renderModels();
hint();
renderList();
