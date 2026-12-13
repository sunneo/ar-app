// 執行所有 tests/*.test.mjs。任何失敗或匯入錯誤都會 exit 1。
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runTests } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const files = readdirSync(dir).filter((f) => f.endsWith('.test.mjs')).sort();

let importFailures = 0;
if (files.length === 0) {
  console.error('no tests/*.test.mjs files found');
  process.exit(1);
}
for (const f of files) {
  try {
    await import(pathToFileURL(path.join(dir, f)).href);
  } catch (err) {
    importFailures++;
    console.error('not ok - import ' + f + '\n  ' + ((err && err.stack) || err));
  }
}

const { passed, failed } = await runTests();
console.log(`\n${passed} passed, ${failed + importFailures} failed (${files.length} files)`);
process.exit(failed + importFailures > 0 ? 1 : 0);
