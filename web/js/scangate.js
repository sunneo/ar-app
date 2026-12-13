// 掃描結果的 debounce。純邏輯，可在 Node 測試。
// accept(code)：true = 當成一次新的掃描；false = 同一個還在鏡頭前，或剛換太快（不處理）。
// shouldSpeak(key)：跟上一次自動念的不同才回 true；同一個不重念（使用者仍可按「再念一次」）。

export function createScanGate({ goneMs = 3000, switchMs = 1500, now = Date.now } = {}) {
  let code = null, seenAt = 0;
  let spoken = null;
  return {
    accept(text) {
      const t = now();
      // 目前這個還看得到時，忽略其他代碼（兩個 QR 同框不會來回跳）
      if (code !== null && text !== code && t - seenAt < switchMs) return false;
      const isNew = text !== code || t - seenAt > goneMs;
      code = text;
      seenAt = t;
      return isNew;
    },
    current: () => code,
    shouldSpeak(key) {
      if (key === spoken) return false;
      spoken = key;
      return true;
    },
    // 攝影機關閉時：下次掃到要重新顯示，但剛唸過的那個不重念
    reset() { code = null; },
  };
}
