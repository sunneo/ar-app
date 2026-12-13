// 極簡測試框架（Node 16，不用 node --test）。test() 註冊，runTests() 執行。
const registry = [];

export function test(name, fn) {
  registry.push({ name, fn });
}

export async function runTests() {
  let passed = 0;
  let failed = 0;
  for (const t of registry) {
    try {
      await t.fn();
      passed++;
      console.log('ok - ' + t.name);
    } catch (err) {
      failed++;
      console.error('not ok - ' + t.name + '\n  ' + ((err && err.stack) || err));
    }
  }
  return { passed, failed };
}
