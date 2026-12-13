import assert from 'node:assert/strict';
import { test } from './lib.mjs';
import { resolveShort } from '../web/js/shortlink.js';

const BASE = 'https://example.test/short-links/';

// 假的 fetch：url -> 物件（JSON）或 {status}
function fakeFetch(files) {
  const calls = [];
  const fn = async (url, opts) => {
    calls.push({ url, opts });
    const key = url.slice(BASE.length);
    if (!(key in files)) return { ok: false, status: 404, json: async () => ({}) };
    const body = files[key];
    if (body === 'BAD_JSON') return { ok: true, status: 200, json: async () => { throw new SyntaxError('bad'); } };
    return { ok: true, status: 200, json: async () => body };
  };
  fn.calls = calls;
  return fn;
}

const MANIFEST = {
  version: 1,
  maps: [
    { prefix: '', file: 'maps/default.json' },
    { prefix: 'en-', file: 'maps/en.json' },
  ],
};

const DEFAULT = {
  links: {
    apple: '/qrcode/tts/en/apple?zh=蘋果',
    mickey: '/qrcode/ar/3dmodel/disney.micky',
    hop1: '/short/hop2',
    hop2: '/short/hop3',
    hop3: '/short/hop4',
    hop4: '/short/hop5',
    web: 'https://example.com/a?b=1',
    bad: 'javascript:alert(1)',
    evil: '../../etc/passwd',
  },
};
const EN = { links: { 'en-dog': '/qrcode/tts/en/dog', 'en-cat': 'https://example.com/cat' } };

function site(extra = {}) {
  return fakeFetch({ 'manifest.json': MANIFEST, 'maps/default.json': DEFAULT, 'maps/en.json': EN, ...extra });
}

test('short: 解析到 /qrcode 目的地', async () => {
  const r = await resolveShort('apple', { baseUrl: BASE, fetchFn: site() });
  assert.deepEqual(r, { ok: true, url: '/qrcode/tts/en/apple?zh=蘋果' });
});

test('short: 完整 http(s) 目的地', async () => {
  const r = await resolveShort('web', { baseUrl: BASE, fetchFn: site() });
  assert.deepEqual(r, { ok: true, url: 'https://example.com/a?b=1' });
});

test('short: 最長前綴優先（en-dog 用 en.json）', async () => {
  const f = site();
  const r = await resolveShort('en-dog', { baseUrl: BASE, fetchFn: f });
  assert.deepEqual(r, { ok: true, url: '/qrcode/tts/en/dog' });
  assert.ok(f.calls.some((c) => c.url === BASE + 'maps/en.json'));
  assert.ok(!f.calls.some((c) => c.url === BASE + 'maps/default.json'));
});

test('short: 請求使用 cache: no-cache', async () => {
  const f = site();
  await resolveShort('apple', { baseUrl: BASE, fetchFn: f });
  assert.ok(f.calls.length >= 2);
  for (const c of f.calls) assert.equal(c.opts.cache, 'no-cache');
});

test('short: 不存在的代碼回傳 ok:false 與中文錯誤', async () => {
  const r = await resolveShort('nope', { baseUrl: BASE, fetchFn: site() });
  assert.equal(r.ok, false);
  assert.match(r.error, /[\u4e00-\u9fff]/);
});

test('short: 代碼含 .. 或格式錯誤直接拒絕', async () => {
  const f = site();
  const r = await resolveShort('../x', { baseUrl: BASE, fetchFn: f });
  assert.equal(r.ok, false);
  assert.equal(f.calls.length, 0);
});

test('short: 最多轉 3 次', async () => {
  // hop1 -> hop2 -> hop3 -> hop4 -> hop5（第 4 次轉址）應失敗
  const r = await resolveShort('hop1', { baseUrl: BASE, fetchFn: site() });
  assert.equal(r.ok, false);
});

test('short: 3 次以內的轉址可以成功', async () => {
  const files = {
    'manifest.json': MANIFEST,
    'maps/default.json': { links: { a: '/short/b', b: '/short/c', c: '/short/d', d: 'https://example.com/end' } },
    'maps/en.json': EN,
  };
  const r = await resolveShort('a', { baseUrl: BASE, fetchFn: fakeFetch(files) });
  assert.deepEqual(r, { ok: true, url: 'https://example.com/end' });
});

test('short: 不安全的目的地被拒絕', async () => {
  for (const code of ['bad', 'evil']) {
    const r = await resolveShort(code, { baseUrl: BASE, fetchFn: site() });
    assert.equal(r.ok, false, code);
  }
});

test('short: 不安全的 file 路徑被拒絕', async () => {
  const bad = { version: 1, maps: [{ prefix: '', file: '../secret.json' }] };
  const r = await resolveShort('apple', { baseUrl: BASE, fetchFn: fakeFetch({ 'manifest.json': bad }) });
  assert.equal(r.ok, false);
  const scheme = { version: 1, maps: [{ prefix: '', file: 'https://evil.example/m.json' }] };
  const r2 = await resolveShort('apple', { baseUrl: BASE, fetchFn: fakeFetch({ 'manifest.json': scheme }) });
  assert.equal(r2.ok, false);
});

test('short: 網路錯誤、JSON 錯誤都回傳 ok:false，不拋錯', async () => {
  const throwing = async () => { throw new TypeError('network down'); };
  const r = await resolveShort('apple', { baseUrl: BASE, fetchFn: throwing });
  assert.equal(r.ok, false);
  const r2 = await resolveShort('apple', { baseUrl: BASE, fetchFn: fakeFetch({ 'manifest.json': 'BAD_JSON' }) });
  assert.equal(r2.ok, false);
});

test('short: 原型鏈 key 不會被當成連結', async () => {
  const r = await resolveShort('constructor', { baseUrl: BASE, fetchFn: site() });
  assert.equal(r.ok, false);
});
