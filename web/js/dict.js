// 英文單字的中文解釋：先用 QR 帶來的 zh，再查本地 dict.json，最後（可選）查線上翻譯。永不拋錯。

async function loadLocal(dictUrl, fetchFn) {
  try {
    const res = await fetchFn(dictUrl, { cache: 'no-cache' });
    if (!res || !res.ok) return {};
    const data = await res.json();
    return data && typeof data === 'object' ? data : {};
  } catch (_) {
    return {};
  }
}

async function loadOnline(word, fetchFn) {
  try {
    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(word)
      + '&langpair=en|zh-TW';
    const res = await fetchFn(url);
    if (!res || !res.ok) return null;
    const data = await res.json();
    const text = data && data.responseData && typeof data.responseData.translatedText === 'string'
      ? data.responseData.translatedText.trim()
      : '';
    if (!text) return null;
    if (text.toLowerCase() === word.toLowerCase()) return null;
    if (/MYMEMORY WARNING/i.test(text)) return null;
    return text;
  } catch (_) {
    return null;
  }
}

/**
 * @param {string} word
 * @param {{zh?: string|null, fetchFn?: Function, dictUrl?: string, online?: boolean}} opts
 * @returns {Promise<string|null>}
 */
export async function explain(word, {
  zh = null,
  fetchFn = fetch,
  dictUrl = './dict.json',
  online = true,
} = {}) {
  try {
    const fromQr = typeof zh === 'string' ? zh.trim() : '';
    if (fromQr) return fromQr;

    const raw = typeof word === 'string' ? word.trim() : '';
    if (!raw) return null;
    const key = raw.toLowerCase();

    const dict = await loadLocal(dictUrl, fetchFn);
    if (Object.prototype.hasOwnProperty.call(dict, key)
      && typeof dict[key] === 'string' && dict[key].trim()) {
      return dict[key].trim();
    }

    if (online) return await loadOnline(raw, fetchFn);
    return null;
  } catch (_) {
    return null;
  }
}
