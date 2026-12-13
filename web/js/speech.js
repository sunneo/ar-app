// 念單字腳本與語音播放。Contract: docs/CONTRACTS.md「speech.js」。
// 模組頂層不碰 window/document；Audio、speechSynthesis 只在 createSpeaker 被呼叫後才取用。

const DEFAULT_VOICES = { 'en-US': 'en-US-AriaNeural', 'zh-TW': 'zh-TW-HsiaoChenNeural' };
const MAX_SPELL_LETTERS = 30;
const SPELL_RATE = 0.7;

// 文字 → 腳本步驟：單字 → 拼字（A, P, P, L, E；多字則逐字拆開各自拼）→ 中文解釋。
export function buildScript(word, zh) {
  const text = String(word == null ? '' : word).trim();
  if (!text) return [];
  const steps = [{ text, lang: 'en-US', rate: 1 }];

  const letters = (text.match(/[A-Za-z]/g) || []).length;
  if (letters > 0 && letters <= MAX_SPELL_LETTERS) {
    const words = text.split(/\s+/).filter(Boolean);
    for (const w of words) {
      const spelled = (w.match(/[A-Za-z]/g) || []).map((c) => c.toUpperCase()).join(', ');
      if (spelled) steps.push({ text: spelled, lang: 'en-US', rate: SPELL_RATE });
    }
  }

  const chinese = zh == null ? '' : String(zh).trim();
  if (chinese) steps.push({ text: chinese, lang: 'zh-TW', rate: 1 });
  return steps;
}

// rate 數字 → Edge SSML prosody 字串：1 → "+0%"，0.7 → "-30%"。
function ratePercent(rate) {
  const p = Math.max(-50, Math.min(50, Math.round((Number(rate) - 1) * 100)));
  return (p >= 0 ? '+' : '') + p + '%';
}

// 產生一段極短的靜音 WAV（用來在使用者點擊時解鎖 Audio，iOS 才允許之後自動播放）。
function silentWavUrl() {
  const rate = 8000;
  const samples = 800;
  const buf = new ArrayBuffer(44 + samples);
  const v = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
  writeStr(0, 'RIFF'); v.setUint32(4, 36 + samples, true); writeStr(8, 'WAVE');
  writeStr(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true);
  writeStr(36, 'data'); v.setUint32(40, samples, true);
  for (let i = 0; i < samples; i++) v.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
}

function isHttpUrl(url) {
  try {
    const u = new URL(url, 'https://placeholder.invalid/');
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch (_) {
    return false;
  }
}

export function createSpeaker({ endpoint = '', voices = DEFAULT_VOICES, onError } = {}) {
  const report = (msg) => { try { if (onError) onError(msg); } catch (_) { /* ignore */ } };
  const base = String(endpoint || '').replace(/\/+$/, '');

  let audio = null; // 唯一重複使用的 Audio 元素（惰性建立）
  let gen = 0;      // 每次 speakScript / playAudio / stop 都會遞增，舊的流程看到不一樣就放棄
  let controller = null; // 目前 fetch 的 AbortController
  let pendingResolve = null; // 目前等待播放結束的 resolver（用來 stop 時解除等待）

  function getAudio() {
    if (!audio) audio = new Audio();
    return audio;
  }

  function settlePending() {
    const r = pendingResolve;
    pendingResolve = null;
    if (r) r();
  }

  function unlock() {
    try {
      const a = getAudio();
      const url = silentWavUrl();
      a.muted = true;
      a.src = url;
      const p = a.play();
      if (p && typeof p.then === 'function') {
        // 這個回呼可能晚於下一段聲音開始播放：src 已換掉時不可暫停或清掉它
        const done = () => {
          if (a.src === url) { a.pause(); a.muted = false; a.removeAttribute('src'); }
          URL.revokeObjectURL(url);
        };
        p.then(done, done);
      }
    } catch (_) { /* 解鎖失敗不影響之後的播放 */ }
    try {
      if (typeof speechSynthesis !== 'undefined') {
        const u = new SpeechSynthesisUtterance('');
        u.volume = 0;
        speechSynthesis.speak(u);
      }
    } catch (_) { /* ignore */ }
  }

  // 播放一個音訊 URL，直到結束或出錯。回傳 Promise：正常結束 resolve(true)，出錯 reject(Error)，被 stop 則 resolve(false)。
  function playUrlOnElement(url, myGen) {
    return new Promise((resolve, reject) => {
      const a = getAudio();
      a.muted = false;
      const done = (fn, v) => {
        a.removeEventListener('ended', onEnded);
        a.removeEventListener('error', onErr);
        pendingResolve = null;
        fn(v);
      };
      const onEnded = () => done(resolve, true);
      const onErr = () => done(reject, new Error('無法播放這段聲音'));
      a.addEventListener('ended', onEnded);
      a.addEventListener('error', onErr);
      pendingResolve = () => { if (myGen !== gen) { a.pause(); done(resolve, false); } };
      a.src = url;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch((e) => done(reject, e instanceof Error ? e : new Error(String(e))));
    });
  }

  // 用手機內建語音念一段（speechSynthesis）。不支援或出錯就 resolve(false)。
  function speakNative(text, lang, rate, myGen) {
    return new Promise((resolve) => {
      if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') {
        report('此瀏覽器不支援語音朗讀');
        return resolve(false);
      }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      const finish = (ok) => { pendingResolve = null; resolve(ok); };
      u.onend = () => finish(true);
      u.onerror = () => finish(false);
      pendingResolve = () => { if (myGen !== gen) { try { speechSynthesis.cancel(); } catch (_) { /* ignore */ } finish(false); } };
      try { speechSynthesis.speak(u); } catch (_) { finish(false); }
    });
  }

  // 透過 endpoint 取得 mp3，回傳 blob URL；失敗回傳 null。
  async function fetchTts(step, signal) {
    const res = await fetch(base + '/edge-tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: step.text, voice: voices[step.lang] || voices['en-US'], rate: ratePercent(step.rate) }),
      signal,
    });
    if (!res.ok) throw new Error('TTS HTTP ' + res.status);
    const blob = await res.blob();
    if (!blob || !blob.size) throw new Error('TTS 沒有音訊');
    return URL.createObjectURL(blob);
  }

  async function speakScript(word, zh) {
    stop();
    const myGen = gen;
    const steps = buildScript(word, zh);
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    controller = ctl;
    for (const step of steps) {
      if (myGen !== gen) break;
      let played = false;
      if (base) {
        let blobUrl = null;
        try {
          blobUrl = await fetchTts(step, ctl ? ctl.signal : undefined);
          if (myGen !== gen) { URL.revokeObjectURL(blobUrl); break; }
          await playUrlOnElement(blobUrl, myGen);
          played = true;
        } catch (_) {
          // 任何失敗都退回手機語音（這一步）
        } finally {
          if (blobUrl) URL.revokeObjectURL(blobUrl);
        }
        if (myGen !== gen) break;
      }
      if (!played) {
        await speakNative(step.text, step.lang, step.rate, myGen);
      }
    }
    if (controller === ctl) controller = null;
  }

  async function playAudio(url) {
    stop();
    const myGen = gen;
    if (!isHttpUrl(url)) {
      report('只能播放 http(s) 網址的聲音');
      return;
    }
    try {
      await playUrlOnElement(url, myGen);
    } catch (_) {
      if (myGen === gen) report('無法播放這段聲音');
    }
  }

  function stop() {
    gen++;
    if (controller) { try { controller.abort(); } catch (_) { /* ignore */ } controller = null; }
    if (typeof speechSynthesis !== 'undefined') { try { speechSynthesis.cancel(); } catch (_) { /* ignore */ } }
    if (audio) { try { audio.pause(); } catch (_) { /* ignore */ } }
    settlePending();
  }

  return { unlock, speakScript, playAudio, stop };
}
