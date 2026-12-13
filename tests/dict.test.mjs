import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from './lib.mjs';
import { explain } from '../web/js/dict.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const DICT_TEXT = readFileSync(path.join(here, '..', 'web', 'dict.json'), 'utf8');

// 只提供本地 dict.json；任何其他網址都回傳 404 並記錄
function localOnly(extra) {
  const calls = [];
  const fn = async (url) => {
    calls.push(url);
    if (url === './dict.json') return { ok: true, status: 200, json: async () => JSON.parse(DICT_TEXT) };
    if (extra) return extra(url);
    return { ok: false, status: 404, json: async () => ({}) };
  };
  fn.calls = calls;
  return fn;
}

test('dict: zh 參數優先，且不查網路', async () => {
  const f = localOnly();
  assert.equal(await explain('apple', { zh: '蘋果', fetchFn: f }), '蘋果');
  assert.equal(f.calls.length, 0);
});

test('dict: 本地 dict.json 命中（apple）', async () => {
  const f = localOnly();
  assert.equal(await explain('apple', { fetchFn: f, online: false }), '蘋果，一種水果');
});

test('dict: 大小寫不敏感', async () => {
  assert.equal(await explain('Apple', { fetchFn: localOnly(), online: false }), '蘋果，一種水果');
});

test('dict: 本地沒有且 online:false 回傳 null', async () => {
  assert.equal(await explain('zyxwvut', { fetchFn: localOnly(), online: false }), null);
});

test('dict: 本地沒有時查線上翻譯', async () => {
  const f = localOnly(async () => ({
    ok: true, status: 200,
    json: async () => ({ responseData: { translatedText: '鱷魚' } }),
  }));
  assert.equal(await explain('crocodile', { fetchFn: f }), '鱷魚');
  assert.ok(f.calls.some((u) => u.startsWith('https://api.mymemory.translated.net/get?q=crocodile')));
});

test('dict: 線上翻譯回傳原字或警告時視為查不到', async () => {
  const same = localOnly(async () => ({ ok: true, status: 200, json: async () => ({ responseData: { translatedText: 'Crocodile' } }) }));
  assert.equal(await explain('crocodile', { fetchFn: same }), null);
  const warn = localOnly(async () => ({ ok: true, status: 200, json: async () => ({ responseData: { translatedText: 'MYMEMORY WARNING: quota' } }) }));
  assert.equal(await explain('crocodile', { fetchFn: warn }), null);
});

test('dict: 網路失敗、空字串都不拋錯', async () => {
  const boom = localOnly(async () => { throw new TypeError('offline'); });
  assert.equal(await explain('crocodile', { fetchFn: boom }), null);
  assert.equal(await explain('', { fetchFn: localOnly() }), null);
  assert.equal(await explain(undefined, { fetchFn: localOnly() }), null);
});

test('dict.json: 格式正確、key 為小寫、含 apple 與 dog', () => {
  const d = JSON.parse(DICT_TEXT);
  const keys = Object.keys(d);
  assert.ok(keys.length >= 100, 'at least 100 words');
  for (const k of keys) {
    assert.equal(k, k.toLowerCase(), k);
    assert.equal(typeof d[k], 'string');
    assert.ok(d[k].length > 0, k);
  }
  assert.ok(d.apple);
  assert.ok(d.dog);
});
