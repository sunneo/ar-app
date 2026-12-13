import assert from 'node:assert/strict';
import { createScanGate } from '../web/js/scangate.js';
import { pickCentered } from '../web/js/scanner.js';

let t = 0;
const gate = createScanGate({ now: () => t });
const at = (ms, code) => { t = ms; return gate.accept(code); };

assert.equal(at(0, 'dog'), true);
assert.equal(at(200, 'dog'), false, 'still in view');
assert.equal(at(400, 'cat'), false, 'a second code in the same frame is ignored');
assert.equal(at(600, 'dog'), false);
assert.equal(at(2500, 'cat'), true, 'switches once the first is gone');
assert.equal(at(9000, 'cat'), true, 'shown again after it left the view');
assert.equal(gate.shouldSpeak('tts:cat'), true);
assert.equal(gate.shouldSpeak('tts:cat'), false, 'same one is not repeated');
assert.equal(gate.shouldSpeak('tts:dog'), true);
assert.equal(gate.shouldSpeak('tts:cat'), true, 'switching back speaks again');
gate.reset();
assert.equal(at(9100, 'dog'), true);
assert.equal(gate.shouldSpeak('tts:cat'), false, 'reset keeps the last spoken one');
const square = (x, text) => ({ text, corners: [[x, 0], [x + 2, 0], [x + 2, 2], [x, 2]].map(([px, py]) => ({ x: px, y: py })) });
assert.equal(pickCentered([square(0, 'a'), square(48, 'b'), square(90, 'c')], 100, 2).text, 'b');
assert.equal(pickCentered([], 100, 100), null);
console.log('scangate: all passed');
