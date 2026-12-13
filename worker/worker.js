// AR app 用的最小 Cloudflare Worker：只提供 POST /edge-tts（+ OPTIONS 預檢）。
// 把文字經 Microsoft Edge 神經網路語音轉成 mp3 位元組回傳。
// 部署方式見 worker/README.md（直接貼到 Cloudflare Dashboard 即可，不需要 npm）。
//
// 環境變數（選填）：
//   ALLOWED_ORIGINS  逗號分隔的允許來源，預設 https://sunneo.github.io

const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const CHROMIUM_VERSION = '143.0.3650.75';
const CHROMIUM_MAJOR = CHROMIUM_VERSION.split('.')[0];
const WINDOWS_EPOCH_OFFSET_SEC = 11644473600;
const VOICE_PATTERN = /^[A-Za-z]{2}-[A-Za-z]{2,8}-[A-Za-z0-9]+Neural$/;
const PROSODY_PATTERN = /^[+-]?\d{1,3}(%|Hz)$/;
const MAX_TEXT_LENGTH = 500;
const TIMEOUT_MS = 15000;
const DEFAULT_ORIGINS = 'https://sunneo.github.io';

function allowedOrigins(env) {
  const raw = (env && env.ALLOWED_ORIGINS) || DEFAULT_ORIGINS;
  return raw.split(',').map((s) => s.trim()).filter(Boolean);
}

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const headers = {
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };
  if (origin && allowedOrigins(env).includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(obj, status, cors) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors },
  });
}

function escapeXml(s) {
  return s.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]);
}

function randomHex(bytes) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

async function secMsGec() {
  let ticks = Date.now() / 1000 + WINDOWS_EPOCH_OFFSET_SEC;
  ticks -= ticks % 300;
  ticks *= 1e9 / 100;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${ticks.toFixed(0)}${TRUSTED_CLIENT_TOKEN}`));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

async function toBytes(data) {
  if (data instanceof Uint8Array) return data;
  if (data instanceof ArrayBuffer) return new Uint8Array(data);
  if (typeof Blob !== 'undefined' && data instanceof Blob) return new Uint8Array(await data.arrayBuffer());
  return null;
}

// 二進位 frame：前 2 bytes 為 big-endian 的 header 長度，接著是文字 header，其後才是音訊。
function parseFrame(bytes) {
  if (bytes.length < 2) return null;
  const headerLen = (bytes[0] << 8) | bytes[1];
  if (bytes.length < 2 + headerLen) return null;
  const text = new TextDecoder().decode(bytes.slice(2, 2 + headerLen));
  const headers = {};
  for (const line of text.split('\r\n')) {
    const i = line.indexOf(':');
    if (i > 0) headers[line.slice(0, i)] = line.slice(i + 1).trim();
  }
  return { headers, body: bytes.slice(2 + headerLen) };
}

async function synthesize({ text, voice, rate, pitch, volume }) {
  const gec = await secMsGec();
  const connectionId = crypto.randomUUID().replace(/-/g, '');
  const url = 'https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1'
    + `?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${gec}&Sec-MS-GEC-Version=1-${CHROMIUM_VERSION}&ConnectionId=${connectionId}`;

  let upstream;
  try {
    upstream = await fetch(url, {
      headers: {
        Upgrade: 'websocket',
        'Sec-WebSocket-Version': '13',
        'User-Agent': `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_MAJOR}.0.0.0 Safari/537.36 Edg/${CHROMIUM_MAJOR}.0.0.0`,
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        'Accept-Language': 'en-US,en;q=0.9',
        Cookie: `muid=${randomHex(16)};`,
      },
    });
  } catch (err) {
    return { ok: false, error: '連線 Microsoft 語音服務失敗：' + String((err && err.message) || err) };
  }
  const ws = upstream.webSocket;
  if (!ws) return { ok: false, error: `Microsoft 語音服務拒絕連線（HTTP ${upstream.status}）` };
  ws.accept();

  const chunks = [];
  const result = await new Promise((resolve) => {
    const timer = setTimeout(() => resolve({ ok: false, error: `逾時（${TIMEOUT_MS / 1000} 秒內沒有收到完整音訊）` }), TIMEOUT_MS);
    const finish = (r) => { clearTimeout(timer); resolve(r); };
    ws.addEventListener('message', (evt) => {
      (async () => {
        if (typeof evt.data === 'string') {
          if (/Path:turn\.end/.test(evt.data)) {
            finish(chunks.length ? { ok: true } : { ok: false, error: '收到結束訊號但沒有音訊' });
          }
          return;
        }
        const bytes = await toBytes(evt.data);
        const frame = bytes && parseFrame(bytes);
        if (frame && frame.headers.Path === 'audio' && frame.body.length > 0) chunks.push(frame.body);
      })();
    });
    ws.addEventListener('close', () => finish(chunks.length ? { ok: true } : { ok: false, error: 'WebSocket 關閉時還沒收到音訊' }));
    ws.addEventListener('error', () => finish({ ok: false, error: 'WebSocket 連線錯誤' }));

    ws.send('Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n'
      + '{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"true"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}');
    const ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>"
      + `<voice name='${voice}'><prosody pitch='${pitch}' rate='${rate}' volume='${volume}'>${escapeXml(text)}</prosody></voice></speak>`;
    ws.send(`X-RequestId:${crypto.randomUUID().replace(/-/g, '')}\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n${ssml}`);
  });
  try { ws.close(); } catch (_) { /* 已關閉 */ }

  if (!result.ok) return result;
  const total = chunks.reduce((n, c) => n + c.length, 0);
  const merged = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { merged.set(c, off); off += c.length; }
  return { ok: true, audio: merged };
}

async function handleEdgeTts(request, env, cors) {
  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: 'JSON 格式錯誤' }, 400, cors);
  }
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!text) return jsonResponse({ ok: false, error: '缺少 text' }, 400, cors);
  if (text.length > MAX_TEXT_LENGTH) {
    return jsonResponse({ ok: false, error: `文字過長（${text.length} 字元，上限 ${MAX_TEXT_LENGTH}）` }, 400, cors);
  }
  const voice = typeof body.voice === 'string' ? body.voice.trim() : '';
  if (!VOICE_PATTERN.test(voice)) {
    return jsonResponse({ ok: false, error: `voice 格式不合法（例如 zh-TW-HsiaoChenNeural）：${voice}` }, 400, cors);
  }
  const pick = (v, d) => (typeof v === 'string' && PROSODY_PATTERN.test(v) ? v : d);
  const r = await synthesize({
    text,
    voice,
    rate: pick(body.rate, '+0%'),
    pitch: pick(body.pitch, '+0Hz'),
    volume: pick(body.volume, '+0%'),
  });
  if (!r.ok) return jsonResponse({ ok: false, error: r.error }, 502, cors);
  return new Response(r.audio, {
    status: 200,
    headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store', ...cors },
  });
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }
    if (url.pathname === '/edge-tts' && request.method === 'POST') {
      return handleEdgeTts(request, env, cors);
    }
    return jsonResponse({ ok: false, error: '找不到路由' }, 404, cors);
  },
};
