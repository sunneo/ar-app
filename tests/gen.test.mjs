import assert from 'node:assert/strict';
import { test } from './lib.mjs';
import { parseTarget } from '../web/js/router.js';
import { buildItem, layoutPages, PAGE_W, PAGE_H } from '../web/js/genlib.js';
import { CATALOG, findModel } from '../web/js/models.js';

const base = 'https://x.github.io/ar-app/';

test('gen: 各類型產出的內容，掃描器解得回原值', () => {
  const t = parseTarget(buildItem('tts', 'ice cream | 冰淇淋', base).content);
  assert.equal(t.text, 'ice cream');
  assert.equal(t.zh, '冰淇淋');
  assert.equal(parseTarget(buildItem('ar', 'disney.micky', base).content).id, 'disney.micky');
  const mp3 = 'https://a.example/s/x y.mp3?v=1&k=2';
  assert.equal(parseTarget(buildItem('mp3', mp3, base).content).url, new URL(mp3).href);
  assert.equal(parseTarget(buildItem('short', 'en-dog', base).content).code, 'en-dog');
  assert.equal(buildItem('url', 'https://example.com/', base).content, 'https://example.com/');
});

test('gen: 格式不對回傳 null', () => {
  assert.equal(buildItem('tts', '  ', base), null);
  assert.equal(buildItem('ar', '../x', base), null);
  assert.equal(buildItem('mp3', 'x.mp3', base), null);
  assert.equal(buildItem('url', 'javascript:alert(1)', base), null);
});

test('gen: 版面分頁且不超出紙張', () => {
  const pages = layoutPages(13, 12);
  assert.deepEqual(pages.map((p) => p.length), [12, 1]);
  for (const c of pages.flat()) assert.ok(c.x >= 0 && c.y >= 0 && c.x + c.w <= PAGE_W && c.y + c.h <= PAGE_H);
  assert.equal(layoutPages(0, 6).length, 0);
});

test('models: 清單代號都合法、別名找得到、QR 內容解得回', () => {
  assert.equal(new Set(CATALOG.map((m) => m.id)).size, CATALOG.length);
  for (const m of CATALOG) assert.equal(parseTarget(buildItem('ar', m.id, base).content).id, m.id);
  assert.equal(findModel('roost').id, 'rooster');
  assert.equal(findModel('constructor'), null);
});
