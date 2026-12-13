// /short/{code} 短網址解析。資料放在 git 分支 short-links：manifest.json + 多個 map JSON。

const SHORT_CODE = /^[A-Za-z0-9._/-]{1,80}$/;
const MAX_HOPS = 3;
const NOT_FOUND = '找不到這個短網址';
const LOAD_FAIL = '短網址資料讀取失敗，請稍後再試';

function fail(error) { return { ok: false, error }; }

function isSafeRelativeFile(file) {
  return typeof file === 'string'
    && file.length > 0
    && !file.startsWith('/')
    && !file.includes('..')
    && !file.includes('\\')
    && !/^[a-z][a-z0-9+.-]*:/i.test(file);
}

function isHttpUrl(s) {
  try {
    const u = new URL(s);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch (_) { return false; }
}

// 目的地只接受 http(s) 網址、/qrcode/... 路徑，或是 /short/... 再轉一次
function isSafeTarget(t) {
  return typeof t === 'string'
    && (isHttpUrl(t) || t.startsWith('/qrcode/') || t.startsWith('/short/'));
}

async function getJson(fetchFn, url) {
  const res = await fetchFn(url, { cache: 'no-cache' });
  if (!res || !res.ok) throw new Error('http ' + (res && res.status));
  return res.json();
}

function withSlash(base) {
  return base.endsWith('/') ? base : base + '/';
}

/**
 * 解析短網址代碼，回傳最終目的地。
 * @param {string} code  例如 "apple"、"en-dog"（/short/ 後面的部分）
 * @param {{baseUrl: string, fetchFn?: Function}} opts
 * @returns {Promise<{ok: true, url: string} | {ok: false, error: string}>}
 */
export async function resolveShort(code, { baseUrl, fetchFn = fetch } = {}) {
  try {
    if (typeof code !== 'string' || !SHORT_CODE.test(code) || code.includes('..')) {
      return fail('短網址格式不正確');
    }
    const base = withSlash(String(baseUrl || ''));
    const manifest = await getJson(fetchFn, base + 'manifest.json');
    const maps = manifest && Array.isArray(manifest.maps) ? manifest.maps : [];

    let current = code;
    let hops = 0;
    for (;;) {
      // 最長的 prefix 優先
      let best = null;
      for (const m of maps) {
        if (!m || typeof m.prefix !== 'string' || !isSafeRelativeFile(m.file)) continue;
        if (!current.startsWith(m.prefix)) continue;
        if (!best || m.prefix.length > best.prefix.length) best = m;
      }
      if (!best) return fail(NOT_FOUND);

      const data = await getJson(fetchFn, base + best.file);
      const links = data && data.links;
      if (!links || typeof links !== 'object'
        || !Object.prototype.hasOwnProperty.call(links, current)) {
        return fail(NOT_FOUND);
      }
      const target = links[current];
      if (!isSafeTarget(target)) return fail('短網址目的地不安全，無法開啟');

      if (target.startsWith('/short/')) {
        hops++;
        if (hops > MAX_HOPS) return fail('短網址轉址次數太多');
        const next = target.slice('/short/'.length);
        if (!SHORT_CODE.test(next) || next.includes('..')) return fail('短網址格式不正確');
        current = next;
        continue;
      }
      return { ok: true, url: target };
    }
  } catch (_) {
    return fail(LOAD_FAIL);
  }
}
