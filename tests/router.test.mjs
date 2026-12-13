import assert from 'node:assert/strict';
import { test } from './lib.mjs';
import { parseTarget, pageInput } from '../web/js/router.js';

test('tts: 基本路徑', () => {
  assert.deepEqual(parseTarget('/qrcode/tts/en/apple'),
    { type: 'tts', lang: 'en', text: 'apple', zh: null });
});

test('tts: ?zh= 帶中文', () => {
  assert.deepEqual(parseTarget('/qrcode/tts/en/apple?zh=蘋果'),
    { type: 'tts', lang: 'en', text: 'apple', zh: '蘋果' });
});

test('tts: 百分比編碼的 zh 與文字會被解碼', () => {
  const t = parseTarget('/qrcode/tts/en/apple?zh=' + encodeURIComponent('蘋果'));
  assert.equal(t.zh, '蘋果');
  assert.equal(parseTarget('/qrcode/tts/en/' + encodeURIComponent('ice cream')).text, 'ice cream');
});

test('tts: 完整網址、任意 base path', () => {
  assert.deepEqual(parseTarget('https://x.github.io/ar-app/qrcode/tts/en/apple'),
    { type: 'tts', lang: 'en', text: 'apple', zh: null });
});

test('tts: hash 與 ?p= 形式', () => {
  assert.equal(parseTarget('#/qrcode/tts/en/dog').text, 'dog');
  const t = parseTarget('?p=/qrcode/tts/en/apple?zh=蘋果');
  assert.deepEqual(t, { type: 'tts', lang: 'en', text: 'apple', zh: '蘋果' });
});

test('tts: 沒有文字則不是 tts', () => {
  assert.equal(parseTarget('/qrcode/tts/en/'), null);
});

test('ar: 3dmodel id 驗證', () => {
  assert.deepEqual(parseTarget('/qrcode/ar/3dmodel/disney.micky'),
    { type: 'ar', kind: '3dmodel', id: 'disney.micky' });
  assert.deepEqual(parseTarget('https://h.example/app/qrcode/ar/3dmodel/bear_01'),
    { type: 'ar', kind: '3dmodel', id: 'bear_01' });
  assert.equal(parseTarget('/qrcode/ar/3dmodel/bad%20id'), null);
  assert.equal(parseTarget('/qrcode/ar/3dmodel/' + 'a'.repeat(65)), null);
  assert.equal(parseTarget('/qrcode/ar/3dmodel/..'), null);
});

test('short: 代碼解析與安全檢查', () => {
  assert.deepEqual(parseTarget('/short/apple'), { type: 'short', code: 'apple' });
  assert.deepEqual(parseTarget('https://h.example/app/short/en-dog'), { type: 'short', code: 'en-dog' });
  assert.equal(parseTarget('/short/../etc'), null);
  assert.equal(parseTarget('/short/' + 'a'.repeat(81)), null);
});

test('audio: mp3 等副檔名不分大小寫', () => {
  assert.deepEqual(parseTarget('https://cdn.example/a/Song.MP3'),
    { type: 'audio', url: 'https://cdn.example/a/Song.MP3' });
  for (const ext of ['m4a', 'ogg', 'wav', 'aac']) {
    assert.equal(parseTarget(`https://cdn.example/x.${ext}`).type, 'audio');
  }
});

test('audio: /qrcode/mp3/{encoded url}', () => {
  const target = 'https://cdn.example/x/y.bin';
  assert.deepEqual(parseTarget('/qrcode/mp3/' + encodeURIComponent(target)),
    { type: 'audio', url: target });
  assert.equal(parseTarget('/qrcode/mp3/' + encodeURIComponent('javascript:alert(1)')), null);
});

test('url: 一般 http(s) 網址', () => {
  assert.deepEqual(parseTarget('https://example.com/page'),
    { type: 'url', url: 'https://example.com/page' });
  assert.deepEqual(parseTarget('http://example.com/'),
    { type: 'url', url: 'http://example.com/' });
});

test('null: 純文字、危險 scheme、空字串', () => {
  assert.equal(parseTarget('hello world'), null);
  assert.equal(parseTarget('javascript:alert(1)'), null);
  assert.equal(parseTarget('data:text/html,<b>x</b>'), null);
  assert.equal(parseTarget(''), null);
  assert.equal(parseTarget('   '), null);
  assert.equal(parseTarget(null), null);
  assert.equal(parseTarget(undefined), null);
});

test('pageInput: ?p= 優先，保留它自己的 query', () => {
  assert.equal(pageInput({ search: '?p=/qrcode/tts/en/apple?zh=蘋果', hash: '#/qrcode/tts/en/dog', pathname: '/qrcode/x' }),
    '/qrcode/tts/en/apple?zh=蘋果');
});

test('pageInput: #/ 次之', () => {
  assert.equal(pageInput({ search: '', hash: '#/qrcode/tts/en/dog', pathname: '/' }), '/qrcode/tts/en/dog');
});

test('pageInput: pathname 含 /qrcode/ 或 /short/', () => {
  assert.equal(pageInput({ search: '?zh=蘋果', hash: '', pathname: '/ar-app/qrcode/tts/en/apple' }),
    '/qrcode/tts/en/apple?zh=蘋果');
  assert.equal(pageInput({ search: '', hash: '', pathname: '/ar-app/short/apple' }), '/short/apple');
});

test('pageInput: 都沒有則 null', () => {
  assert.equal(pageInput({ search: '', hash: '', pathname: '/' }), null);
  assert.equal(pageInput({ search: '?p=', hash: '', pathname: '/' }), null);
});
