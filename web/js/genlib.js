// QR 產生器的純函式：把使用者輸入轉成 QR 內容，以及版面計算。不依賴 DOM。
import { parseTarget } from './router.js';
import { findModel } from './models.js';

export const TYPES = {
  tts: { name: '英文發音', hint: '每行一個英文單字或句子，可加中文：apple|蘋果', expect: 'tts' },
  ar: { name: '3D 角色', hint: '點下面的角色加入，或每行輸入一個代號', expect: 'ar' },
  mp3: { name: 'mp3 播放', hint: '每行一個 mp3 網址（https://…）', expect: 'audio' },
  short: { name: '短網址', hint: '每行一個短網址代碼', expect: 'short' },
  url: { name: '一般網址', hint: '每行一個網址（https://…）' },
};

// 一行輸入 → { type, label, content }；格式不對回傳 null。base 要以 / 結尾。
export function buildItem(type, line, base) {
  const raw = String(line || '').trim();
  if (!raw || !TYPES[type]) return null;
  let content;
  let label = raw;
  let id;
  if (type === 'tts') {
    const [text, zh = ''] = raw.split(/[|｜\t]/).map((s) => s.trim());
    if (!text) return null;
    content = `${base}qrcode/tts/en/${encodeURIComponent(text)}${zh ? `?zh=${encodeURIComponent(zh)}` : ''}`;
    label = zh ? `${text}　${zh}` : text;
  } else if (type === 'ar') {
    const model = findModel(raw);
    content = `${base}qrcode/ar/3dmodel/${encodeURIComponent(model ? model.id : raw)}`;
    if (model) { label = `${model.zh} ${model.id}`; id = model.id; }
  } else if (type === 'mp3') {
    if (!/^https?:\/\//i.test(raw)) return null;
    content = `${base}qrcode/mp3/${encodeURIComponent(raw)}`;
    label = raw.split('/').pop() || raw;
  } else if (type === 'short') {
    content = `${base}short/${encodeURI(raw)}`;
  } else {
    if (!/^https?:\/\//i.test(raw)) return null;
    content = raw;
  }
  // 產出的內容要能被掃描器認得
  const expect = TYPES[type].expect;
  if (expect && parseTarget(content)?.type !== expect) return null;
  return { type, label, content, ...(id && { id }) };
}

// A4（200 dpi）版面：回傳每一格的位置。
export const PAGE_W = 1654;
export const PAGE_H = 2339;
export const LAYOUTS = { 1: [1, 1], 6: [2, 3], 12: [3, 4] };

export function layoutPages(count, perPage, margin = 80) {
  const [cols, rows] = LAYOUTS[perPage] || LAYOUTS[6];
  const w = (PAGE_W - margin * 2) / cols;
  const h = (PAGE_H - margin * 2) / rows;
  const pages = [];
  for (let i = 0; i < count; i++) {
    const n = i % (cols * rows);
    if (n === 0) pages.push([]);
    pages[pages.length - 1].push({ index: i, x: margin + (n % cols) * w, y: margin + Math.floor(n / cols) * h, w, h });
  }
  return pages;
}
