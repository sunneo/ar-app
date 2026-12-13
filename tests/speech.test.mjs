// buildScript 測試（speech.js）。由 tests/run.mjs 匯入執行，頂層直接 assert。
import assert from 'node:assert/strict';
import { buildScript } from '../web/js/speech.js';

// 單字 + 中文：念單字、拼字、中文解釋（順序固定）
{
  const s = buildScript('apple', '蘋果');
  assert.deepEqual(s, [
    { text: 'apple', lang: 'en-US', rate: 1 },
    { text: 'A, P, P, L, E', lang: 'en-US', rate: 0.7 },
    { text: '蘋果', lang: 'zh-TW', rate: 1 },
  ]);
}

// 沒有中文解釋：只有單字 + 拼字
{
  const s = buildScript('cat', null);
  assert.equal(s.length, 2);
  assert.equal(s[0].text, 'cat');
  assert.equal(s[1].text, 'C, A, T');
  assert.equal(s[1].lang, 'en-US');
}

// 空白與空字串
assert.deepEqual(buildScript('', '蘋果'), []);
assert.deepEqual(buildScript('   ', undefined), []);

// 多字：逐字拆開，每個字各自拼
{
  const s = buildScript('ice cream', '冰淇淋');
  const texts = s.map((x) => x.text);
  assert.deepEqual(texts, ['ice cream', 'I, C, E', 'C, R, E, A, M', '冰淇淋']);
}

// 超過 30 個字母：不拼字
{
  const long = 'abcdefghijklmnopqrstuvwxyzabcde'; // 33 letters
  const s = buildScript(long, '長');
  assert.deepEqual(s.map((x) => x.text), [long, '長']);
}

// 恰好 30 個字母仍拼字
{
  const exact = 'abcdefghijklmnopqrstuvwxyzabcd'; // 30 letters
  const s = buildScript(exact, null);
  assert.equal(s.length, 2);
  assert.equal(s[1].text.split(', ').length, 30);
}

// 沒有英文字母（例如純數字）：不拼字
assert.deepEqual(buildScript('123', '一二三').map((x) => x.text), ['123', '一二三']);

// zh 為 null/undefined/空白：不產生中文步驟
assert.equal(buildScript('dog', '  ').length, 2);

console.log('speech.test.mjs: ok');
