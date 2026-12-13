import assert from 'node:assert/strict';
import { focusAt, screenToVideoNorm } from '../web/js/camera.js';

const ok = (cond, name) => assert.ok(cond, name);

const fakeVideo = (focusMode, calls) => ({
  videoWidth: 1280, videoHeight: 720, clientWidth: 360, clientHeight: 720,
  srcObject: { getVideoTracks: () => [{
    getCapabilities: () => (focusMode ? { focusMode } : {}),
    applyConstraints: async (c) => calls.push(c.advanced[0]),
  }] },
});

const center = screenToVideoNorm({ x: 180, y: 360 }, { vw: 1280, vh: 720, cw: 360, ch: 720 });
ok(center.x === 0.5 && center.y === 0.5, 'screen center maps to frame center');
const left = screenToVideoNorm({ x: 0, y: 0 }, { vw: 1280, vh: 720, cw: 360, ch: 720 });
ok(left.x > 0.3 && left.x < 0.4 && left.y === 0, 'cover crop offsets the left edge');

const none = [];
ok((await focusAt(fakeVideo(null, none), { x: 1, y: 1 })) === false && none.length === 0, 'no focusMode -> false');

const calls = [];
ok(await focusAt(fakeVideo(['single-shot', 'continuous'], calls), { x: 180, y: 360 }), 'focus requested');
ok(calls[0].focusMode === 'single-shot' && calls[0].pointsOfInterest[0].x === 0.5, 'single-shot at the tapped point');
await new Promise((r) => setTimeout(r, 3100));
ok(calls[1]?.focusMode === 'continuous', 'returns to continuous focus');
