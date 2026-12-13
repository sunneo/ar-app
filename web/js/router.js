// 解析進入網頁的目標（QR 內容、頁面網址、hash、?p=）。純函式，不依賴 DOM。

const AUDIO_EXT = /\.(mp3|m4a|ogg|wav|aac)$/i;
const AR_ID = /^[A-Za-z0-9._-]{1,64}$/;
const SHORT_CODE = /^[A-Za-z0-9._/-]{1,80}$/;

function decodeSafe(s) {
  try { return decodeURIComponent(s); } catch (_) { return s; }
}

function httpUrl(s) {
  try {
    const u = new URL(s);
    return (u.protocol === 'http:' || u.protocol === 'https:') ? u : null;
  } catch (_) { return null; }
}

// 路徑形式的路由：path 以 /qrcode/ 或 /short/ 開頭，query 為 "?..." 或 ""
function routePath(path, query) {
  const params = new URLSearchParams(query || '');

  if (path.startsWith('/qrcode/tts/en/')) {
    const text = decodeSafe(path.slice('/qrcode/tts/en/'.length));
    if (!text) return null;
    const zh = (params.get('zh') || '').trim();
    return { type: 'tts', lang: 'en', text, zh: zh || null };
  }

  if (path.startsWith('/qrcode/ar/3dmodel/')) {
    const id = decodeSafe(path.slice('/qrcode/ar/3dmodel/'.length));
    if (!AR_ID.test(id) || id.includes('..')) return null;
    return { type: 'ar', kind: '3dmodel', id };
  }

  if (path.startsWith('/qrcode/mp3/')) {
    const u = httpUrl(decodeSafe(path.slice('/qrcode/mp3/'.length)));
    return u ? { type: 'audio', url: u.href } : null;
  }

  if (path.startsWith('/short/')) {
    const code = decodeSafe(path.slice('/short/'.length));
    if (!SHORT_CODE.test(code) || code.includes('..')) return null;
    return { type: 'short', code };
  }

  return null;
}

// 本地形式：/qrcode/...、/short/...，可帶 ?query（hash 內亦同）
function parseLocal(s) {
  if (!s.startsWith('/')) return null;
  const q = s.indexOf('?');
  const path = q === -1 ? s : s.slice(0, q);
  const query = q === -1 ? '' : s.slice(q);
  return routePath(path, query);
}

function parseExternal(u) {
  for (const marker of ['/qrcode/', '/short/']) {
    const i = u.pathname.indexOf(marker);
    if (i !== -1) {
      const hit = routePath(u.pathname.slice(i), u.search);
      if (hit) return hit;
    }
  }
  if (AUDIO_EXT.test(u.pathname)) return { type: 'audio', url: u.href };
  return { type: 'url', url: u.href };
}

/**
 * 將輸入字串解析成目標。無法辨識（純文字、javascript:、data: 等）回傳 null。
 * @param {string} input
 */
export function parseTarget(input) {
  if (typeof input !== 'string') return null;
  const s = input.trim();
  if (!s) return null;

  if (/^https?:\/\//i.test(s)) {
    const u = httpUrl(s);
    return u ? parseExternal(u) : null;
  }
  if (s.startsWith('#')) return parseLocal(s.slice(1));
  if (s.startsWith('?')) {
    const p = new URLSearchParams(s).get('p');
    return p ? parseTarget(p) : null;
  }
  if (s.startsWith('/')) return parseLocal(s);
  return null;
}

/**
 * 取得目前頁面網址所帶的輸入字串；沒有則回傳 null。
 * 順序：?p=（保留它自己的 query），然後 #/...，最後 pathname 含 /qrcode/ 或 /short/。
 * @param {{href?: string, pathname?: string, search?: string, hash?: string}} loc
 */
export function pageInput(loc) {
  const search = (loc && loc.search) || '';
  const hash = (loc && loc.hash) || '';
  const pathname = (loc && loc.pathname) || '';

  const p = new URLSearchParams(search).get('p');
  if (p) return p;

  if (hash.startsWith('#/')) return hash.slice(1);

  for (const marker of ['/qrcode/', '/short/']) {
    const i = pathname.indexOf(marker);
    if (i !== -1) return pathname.slice(i) + search;
  }
  return null;
}
