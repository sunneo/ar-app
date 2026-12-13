# HARNESS (read first)

Project: phone web app. Static ES modules in `web/` (GitHub Pages, no build step, no npm install).
Upstream: github.com/sunneo/ar-app, branch `main`.

## Shortcuts
- Run tests: `node tests/run.mjs` from the repo root (Node 16: no `node --test`, use `node:assert/strict`).
- Syntax check a module: `node --check web/js/<file>.js`.
- Root `package.json` has `"type":"module"`.
- TTS reference (read only, do not edit): `D:/Downloads/tw_stock_db_code/code/cloudflare-worker/worker.js` (search `edge-tts`),
  and `D:/Downloads/videos-嗨投資-desktop-app/desktop-app/edge-tts.js`.

## Guards
- Shared checkout: edit only the files your brief lists. Never switch branch, never `git add -A` / `git add .`.
  Commit with `git add <your files>` then `git commit -m "..." -- <your files>`. If `index.lock` exists, wait and retry.
- Never push, never deploy, never download or install packages.
- Libraries come from the CDN URLs already in `web/index.html`. Do not change versions.
- Exported names and signatures in `docs/CONTRACTS.md` are fixed; `web/app.js` depends on them.
- Scanned text is untrusted: never use innerHTML with it, never navigate to non-http(s) schemes.
- Do not draw or imitate Disney (or any copyrighted) characters.
- End every report with `WALLS: ...` (or `WALLS: none`).
