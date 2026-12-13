# ar-app

手機掃 QR code 的網頁：攝影機畫面上疊掃描圈，支援單字朗讀、mp3 播放、短網址與 3D 角色。

## QR 內容格式

網址前面接網站位置 `https://sunneo.github.io/ar-app`。

| 路徑 | 動作 |
|---|---|
| `/qrcode/tts/en/{英文}`（可加 `?zh=中文解釋`） | 念英文、拼字、中文解釋 |
| `/qrcode/mp3/{編碼後的 http 網址}`，或直接是 `.mp3` 網址 | 播放聲音 |
| `/qrcode/ar/3dmodel/{代號}` | 在畫面上顯示 3D 角色（見 `web/models/README.md`） |
| `/short/{代碼}` | 查 `short-links` 分支後轉到實際網址 |

## 首頁與 QR code 產生器

首頁有三個入口：掃描 QR code、QR code 產生器（`generate.html`）、3D 模型圖鑑（`models.html`）。產生器可分類型一次加入多行（英文發音可寫 `apple|蘋果`），按「一次產生」後下載 A4 PDF 列印，3D 角色的格子會帶圖片。帶參數的 QR 網址會略過首頁。

## 短網址

資料在 `short-links` 分支：根目錄 `manifest.json` 依代碼前綴指到 `maps/*.json`。新增方式見 `docs/short-links-sample/README.md`。

## 中文解釋

依序使用：網址的 `?zh=`、`web/dict.json`、線上翻譯 MyMemory（單字會送到該服務；`web/config.js` 的 `onlineDictionary` 可關閉）。

## 語音

預設用手機內建語音。要用 Edge 神經語音，部署 `worker/`（見 `worker/README.md`），再把網址填到 `web/config.js` 的 `ttsEndpoint`。

## 開發

- 測試：`node tests/run.mjs`
- 本機預覽：`python -m http.server 8765`，開 `http://localhost:8765/web/`
- 部署：推上 `main` 後由 GitHub Actions 把 `web/` 發佈到 Pages（repo 設定的 Pages 來源需選 GitHub Actions）
- 攝影機需要 HTTPS 或 localhost

## 3D 模型圖鑑

內建角色由 `web/js/models.js` 以程式建模（不需模型檔），網址是 `/qrcode/ar/3dmodel/{代號}`；`web/models/{代號}.glb` 存在時優先使用。

圖鑑頁可切換大圖、小圖、清單、圖卡，也能依分類篩選。點一個角色可轉動觀看，並取得連結與 QR code；「圖卡」模式（圖、名稱、QR code）可直接用瀏覽器列印。代號清單看圖鑑頁的「清單」模式。
