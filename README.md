# 短網址資料（short-links 分支）範例

這個資料夾是 `short-links` 分支的範例內容。正式資料放在 git 分支 `short-links` 的根目錄，
應用程式會從 `https://raw.githubusercontent.com/sunneo/ar-app/short-links/` 讀取。

## 檔案結構

```
manifest.json        根目錄：列出每個 map 檔負責哪個代碼前綴
maps/default.json    前綴 "" （所有代碼都會落到這裡，除非有更長的前綴）
maps/en.json         前綴 "en-" 的代碼
```

### manifest.json

```json
{
  "version": 1,
  "maps": [
    { "prefix": "", "file": "maps/default.json" },
    { "prefix": "en-", "file": "maps/en.json" }
  ]
}
```

- `prefix`：代碼開頭的字串。空字串代表「全部」。
- `file`：對應的 map 檔，必須是相對路徑，不能含 `..`，也不能有 `https:` 之類的開頭。
- 如果有多個 prefix 符合，**最長的前綴優先**。例如 `en-dog` 會用 `en-` 那一個檔。

### maps/*.json

```json
{
  "links": {
    "apple": "/qrcode/tts/en/apple?zh=蘋果",
    "mickey": "/qrcode/ar/3dmodel/disney.micky"
  }
}
```

- `links` 的 key 是**完整代碼**（包含前綴，例如 `en-dog`，不是 `dog`）。
- value 是目的地，只接受兩種：
  - `http://` 或 `https://` 開頭的網址（直接轉址）。
  - `/qrcode/` 開頭的站內路徑（會被當成 QR 內容再解析一次）。
  - 也可以是 `/short/代碼`，會再查一次，最多轉 3 次。

## 如何新增一個短網址

1. 決定代碼，例如 `dog-zh`。
2. 看它的前綴，選對應的 map 檔。沒有特別前綴就放 `maps/default.json`。
   要新增新前綴（例如 `zh-`）：
   - 新增 `maps/zh.json`。
   - 在 `manifest.json` 的 `maps` 陣列加入 `{ "prefix": "zh-", "file": "maps/zh.json" }`。
3. 在 map 檔的 `links` 加一行，例如：
   ```json
   "dog-zh": "/qrcode/tts/en/dog?zh=狗"
   ```
4. 確認每個檔案都是合法 JSON（逗號、引號不能漏）。
5. 提交並推送到 `short-links` 分支。之後 QR 內容 `https://<網站>/short/dog-zh` 就會轉到目的地。

## 注意

- 代碼只能用英文字母、數字、`.`、`_`、`-`、`/`，長度 1 到 80 字元，不能含 `..`。
- 不要放來源不明的網址，也不要放非 http(s) 的 scheme（例如 `javascript:`）。
- 不要在這裡放受版權保護角色的 3D 模型或圖片，除非你有授權。
