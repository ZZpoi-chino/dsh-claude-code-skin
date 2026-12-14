import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = fs.readFileSync(fileURLToPath(new URL('../src/client.js', import.meta.url)), 'utf8');
const start = source.indexOf('    const CLAWD_PIXEL = 4;');
const end = source.indexOf('    function ClawdCompanion({', start);
assert.ok(start >= 0 && end > start, 'Clawd helper block markers found');
const helpersSource = `${source.slice(start, end)}
return { generateClawdFrame, CLAWD_BASE_MATRIX, CLAWD_ERROR_OFFSETS, CLAWD_THINKING_FRAMES, clawdMotionFor };`;
const helpers = new Function(helpersSource)();
const {
  generateClawdFrame,
  CLAWD_BASE_MATRIX,
  CLAWD_ERROR_OFFSETS,
  CLAWD_THINKING_FRAMES,
  clawdMotionFor,
} = helpers;

function checkShape(matrix) {
  assert.equal(matrix.length, 6);
  for (const row of matrix) {
    assert.equal(row.length, 18);
    assert.ok(row.every(value => value === 0 || value === 1));
  }
}

assert.equal(CLAWD_THINKING_FRAMES.join(''), '·✢✳∗✻✽✻∗✳✢');
assert.deepEqual([...CLAWD_ERROR_OFFSETS], [-1, 1, -1, 1, 0]);
assert.deepEqual(clawdMotionFor('IDLE'), { allowed: true, min: 22, max: 44 });
assert.equal(clawdMotionFor('ASLEEP').allowed, false);
assert.equal(clawdMotionFor('WAITING').allowed, false);
assert.equal(clawdMotionFor('ERROR').allowed, false);
assert.equal(clawdMotionFor('INTERACT_JUMP').allowed, false);

const idle0 = generateClawdFrame('IDLE', 0, false);
checkShape(idle0);
assert.deepEqual(idle0, CLAWD_BASE_MATRIX);

const idle1 = generateClawdFrame('IDLE', 1, false);
checkShape(idle1);
assert.equal(idle1[0][3], 0, 'squashed top row starts one cell lower');
assert.equal(idle1[4][4], 1, 'feet stay grounded while idle breathes');
assert.equal(idle1[2][5], 0, 'squashed eye row stays open');

const thinking0 = generateClawdFrame('THINKING', 0, false);
const thinking1 = generateClawdFrame('THINKING', 1, false);
assert.deepEqual(thinking0, CLAWD_BASE_MATRIX);
assert.deepEqual(thinking1, idle1, 'THINKING keeps the IDLE breathing rhythm');

const waitingBlink = generateClawdFrame('WAITING', 0, true);
assert.equal(waitingBlink[1][5], 1);
assert.equal(waitingBlink[1][12], 1);
assert.equal(generateClawdFrame('WAITING', 0, false)[1][5], 0);

const working1 = generateClawdFrame('WORKING', 1, false);
assert.equal(working1[4][4], 0);
assert.equal(working1[5][4], 1);
assert.equal(working1[5][13], 1);
assert.deepEqual(working1[4], CLAWD_BASE_MATRIX[4].map((value, index) => (index === 4 || index === 13 ? 0 : value)));

const working3 = generateClawdFrame('WORKING', 3, false);
assert.equal(working3[5][6], 1);
assert.equal(working3[5][11], 1);
assert.equal(working3[4][6], 0);
assert.equal(working3[4][11], 0);

const jump0 = generateClawdFrame('INTERACT_JUMP', 0, false);
assert.equal(jump0[0][3], 0);
assert.equal(jump0[4][4], 1);
const jump1 = generateClawdFrame('INTERACT_JUMP', 1, false);
assert.equal(jump1[1][1], 1);
assert.equal(jump1[2][1], 0);
assert.equal(jump1[1][16], 1);
assert.equal(jump1[2][16], 0);
assert.deepEqual(generateClawdFrame('INTERACT_JUMP', 2, false), jump1);
assert.deepEqual(generateClawdFrame('INTERACT_JUMP', 3, false), CLAWD_BASE_MATRIX);

const asleep = generateClawdFrame('ASLEEP', 0, false);
checkShape(asleep);
assert.equal(asleep[4][4], 1);
assert.equal(asleep[2][5], 1);
assert.equal(asleep[2][12], 1);

const error = generateClawdFrame('ERROR', 0, false);
checkShape(error);
assert.deepEqual(error, CLAWD_BASE_MATRIX);

console.log('Clawd 18x6 frame logic: OK');
