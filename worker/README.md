# 中文語音 Worker（/edge-tts）部署說明

這個 Worker 只提供一個路由：`POST /edge-tts`（外加 OPTIONS 預檢）。
它把文字轉成 Microsoft Edge 神經網路語音（mp3）回傳給手機網頁。不需要金鑰、不需要 npm。

## 一、部署到 Cloudflare（貼上程式碼，不用安裝任何工具）

1. 登入 <https://dash.cloudflare.com>，左側選 **Workers & Pages**。
2. 按 **Create** → **Create Worker**，名稱隨意（例如 `ar-app-edge-tts`），按 **Deploy**。
3. 進入剛建立的 Worker，按 **Edit code**。
4. 把編輯器內原本的程式碼全部刪除，把 `worker/worker.js` 的全部內容貼上。
5. 按 **Deploy**。
6. 回到 Worker 頁面，記下網址，格式像 `https://ar-app-edge-tts.你的帳號.workers.dev`。

### 設定允許的網站（選填）

預設只允許 `https://sunneo.github.io` 呼叫。如果要允許其他網站：

1. Worker 頁面 → **Settings** → **Variables and Secrets** → **Add**。
2. 類型選 **Text**，名稱填 `ALLOWED_ORIGINS`，值填允許的來源，多個用逗號分隔，例如：
   `https://sunneo.github.io,http://localhost:8000`
3. 儲存後重新部署。

注意：來源要寫到網域為止，不要加結尾的 `/`。

## 二、把網址填進網頁設定

打開 `web/config.js`，把 `ttsEndpoint` 改成 Worker 的網址（不要結尾斜線）：

```js
export const config = {
  ttsEndpoint: 'https://ar-app-edge-tts.你的帳號.workers.dev',
  // ...其餘不變
};
```

`ttsEndpoint` 留空字串時，網頁會改用手機內建的語音朗讀。

## 三、測試

用 PowerShell 測試（把網址換成你的）：

```powershell
Invoke-WebRequest -Uri "https://ar-app-edge-tts.你的帳號.workers.dev/edge-tts" -Method POST -ContentType "application/json" -Body '{"text":"你好","voice":"zh-TW-HsiaoChenNeural"}' -OutFile test.mp3
```

成功會得到 `test.mp3`，用播放器打開可以聽到聲音。失敗時 Worker 會回傳 JSON，`error` 欄位說明原因。

## 規格摘要

- 請求：`POST /edge-tts`，JSON 內容 `{"text":"...","voice":"zh-TW-HsiaoChenNeural","rate":"+0%","pitch":"+0Hz","volume":"+0%"}`
  - `text` 必填，最多 500 字元。
  - `voice` 必填，格式如 `zh-TW-HsiaoChenNeural`。
  - `rate`、`pitch`、`volume` 選填，格式不對就用預設值。
- 成功：`200`，`Content-Type: audio/mpeg`。
- 失敗：`400`（請求錯誤）、`502`（上游語音服務失敗），回傳 `{"ok":false,"error":"..."}`。

## 注意事項

- 送出的文字會經過 Cloudflare 及 Microsoft 的伺服器，請不要傳入敏感內容。
- Microsoft 的簽章規則偶爾會改變，若某天突然全部失敗（回傳 502 並提到拒絕連線），需要更新 `worker.js` 內的版本常數後重新貼上部署。
