# Module contracts (L1). All modules are ES modules in `web/js/`.

## router.js
`parseTarget(input: string)` returns one of, or `null`:
- `{type:'tts', lang:'en', text, zh: string|null}` for `/qrcode/tts/en/{text}` (`?zh=` gives zh)
- `{type:'ar', kind:'3dmodel', id}` for `/qrcode/ar/3dmodel/{id}` (id `^[A-Za-z0-9._-]{1,64}$`)
- `{type:'short', code}` for `/short/{code}` (code `^[A-Za-z0-9._/-]{1,80}$`, no `..`)
- `{type:'audio', url}` for an http(s) URL whose pathname ends `.mp3 .m4a .ogg .wav .aac` (any case), also `/qrcode/mp3/{encoded http url}`
- `{type:'url', url}` for any other http(s) URL
`input` may be a full URL with any host and any base path (e.g. `https://x.github.io/ar-app/qrcode/tts/en/apple`),
a bare path `/qrcode/...`, a hash `#/qrcode/...`, or `?p=/qrcode/...`. Percent-decoding must not throw.
Other schemes (`javascript:`, `data:`) and plain text return `null`.

`pageInput(loc: {href, pathname, search, hash})` returns the input string carried by the current page URL, or `null`
(order: `?p=`, then `#/...`, then a pathname containing `/qrcode/` or `/short/`; for `?p=` include its own query, e.g. `?zh=`).

## shortlink.js
`async resolveShort(code, {baseUrl, fetchFn = fetch})` -> `{ok:true, url}` or `{ok:false, error}` (error: short Traditional Chinese).
Data lives on git branch `short-links`; `baseUrl` is its raw root (ends with `/`).
- `manifest.json`: `{"version":1,"maps":[{"prefix":"","file":"maps/default.json"},{"prefix":"en-","file":"maps/en.json"}]}`
- map file: `{"links":{"code":"target"}}`
The longest matching prefix wins. The map key is the FULL code. Targets: http(s) URL or a string starting `/qrcode/`.
A target that is itself `/short/x` is followed, at most 3 hops. `file` must be relative, no `..`, no scheme.
Fetch with `{cache:'no-cache'}`. Network or JSON errors return `ok:false`, never throw.

## dict.js
`async explain(word, {zh = null, fetchFn = fetch, dictUrl = './dict.json', online = true} = {})` -> Chinese string or `null`.
Order: `zh` argument; `dict.json` (`{"apple":"蘋果，一種水果"}`, lower-case keys, ~150 common children's words);
then `https://api.mymemory.translated.net/get?q=<word>&langpair=en|zh-TW` when `online`. Never throws.

## speech.js
`buildScript(word, zh)` -> `[{text, lang:'en-US'|'zh-TW', rate:number}]`: the word; its spelling letter by letter
(`A, P, P, L, E`; multiple words spelled word by word; no spelling if the text has over 30 letters); then zh if given.
`createSpeaker({endpoint = '', voices = {'en-US':'en-US-AriaNeural','zh-TW':'zh-TW-HsiaoChenNeural'}, onError} = {})` ->
- `unlock()` synchronous, called inside a tap: primes one reused `Audio` element and `speechSynthesis` (iOS autoplay).
- `async speakScript(word, zh)` speaks the steps in order. If `endpoint` set: `POST {endpoint}/edge-tts`
  JSON `{text, voice, rate}` (rate like `-20%`) -> mp3 blob; on any failure fall back to `speechSynthesis` for that step.
- `async playAudio(url)` plays an mp3 URL on the same element; report failure through `onError(message)`.
- `stop()` cancels everything; a new speakScript/playAudio call stops the previous one (no overlap).

## camera.js
`async startCamera(video)` (rear camera, `playsinline muted`, waits for metadata; rejects with an Error whose message is
Traditional Chinese: permission denied / no camera / insecure context). `stopCamera(video)` stops all tracks.
`async focusAt(video, {x,y})` (CSS px relative to the video element) asks the track to focus there; resolves `false` when
the browser exposes no `focusMode` capability (e.g. iOS Safari). `screenToVideoNorm(point, {vw,vh,cw,ch})` is pure.

## scanner.js
`createScanner({video, onCode, intervalMs = 200})` -> `{start(), stop()}`. `onCode(text, corners)` is called on EVERY
successful detection; `corners` = `[{x,y}×4]` (top-left, top-right, bottom-right, bottom-left) in video pixel coords.
Use `BarcodeDetector` if it supports `qr_code`, else global `jsQR` (canvas, downscale to max 640 wide, scale corners back).
No overlapping detections; stop() is final until start() is called again.
With several codes in one frame only the one nearest the centre is reported. `scangate.js` debounces the results and
auto-plays a word/audio only when it differs from the last one played (the replay button repeats it).

## motion.js
`frameDiff(a, b)` -> mean absolute difference (0..255) of two equal-length grayscale arrays.
`createIdleWatcher({video, idleMs = 30000, onIdle, threshold = 4, sampleMs = 500, now = Date.now})` ->
`{start(), stop(), poke()}`: samples the video at 64×48; if no sample differs from the last "moved" reference by more
than `threshold` for `idleMs`, call `onIdle()` once and stop. `poke()` resets the timer.

## ar.js
`async createAR({canvas, video, modelBase = './models/', onFloatingChange})` -> `{show(id), hide(), updateAnchor(corners|null), attach(), dispose()}`.
three.js (import `'three'`, `'three/addons/...'`; importmap is in index.html), transparent canvas over the video.
The video is shown with `object-fit: cover`: with `s = max(cw/vw, ch/vh)`, `screen = video*s + ((cw - vw*s)/2, (ch - vh*s)/2)`.
`updateAnchor(corners)` places the character standing on the QR code, sized by the QR width, smoothed; `null` keeps the
last position (screen centre if never anchored). `show(id)` loads `models/<id>.glb` if it exists (play its first animation),
else an ORIGINAL procedural cartoon character (not resembling any existing franchise character) with idle animation.
Interaction: tap character = wave/jump; drag = lift it off the QR and leave it floating (drop it back on the QR, or call
`attach()`, to re-anchor); two fingers = scale + twist to turn. `show` with the id already on screen keeps position/state.

## pose.js (pure)
`qrRotation(corners, {vw,vh}, up)` -> model->view rotation as columns `[X,Y,Z]` (null if degenerate): standing on a flat
QR, upright and facing out on a vertical one. `deviceMatrix(alpha,beta,gamma,screenAngle)` -> view->world. ar.js uses the
QR pose while the code is seen, and DeviceOrientation to keep the pose (and a floating character's place) world-fixed.
