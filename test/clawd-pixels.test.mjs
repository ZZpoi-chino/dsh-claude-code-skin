import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = fs.readFileSync(fileURLToPath(new URL('../src/client.js', import.meta.url)), 'utf8');
const start = source.indexOf('    const CLAWD_PIXEL = 3;');
const end = source.indexOf('    function ClawdCompanion({', start);
assert.ok(start >= 0 && end > start, 'Clawd helper block markers found');

const helpersSource = `${source.slice(start, end)}
return {
  CLAWD_PIXEL,
  CLAWD_COLS,
  CLAWD_ROWS,
  CLAWD_CHUTE_ROWS,
  CLAWD_PARACHUTE_HEIGHT,
  CLAWD_ACTIONS,
  CLAWD_BASE_MATRIX,
  CLAWD_SQUASH_MATRIX,
  CLAWD_JUMP_AIR_MATRIX,
  CLAWD_PARACHUTE_BODY_FRAMES,
  CLAWD_PARACHUTE_CANOPY,
  CLAWD_PALETTE,
  CLAWD_ERROR_OFFSETS,
  CLAWD_THINKING_FRAMES,
  nextClawdAction,
  classifyClawdDrop,
  generateClawdFrame,
  clawdMotionFor,
};`;

const helpers = new Function(helpersSource)();
const {
  CLAWD_PIXEL,
  CLAWD_COLS,
  CLAWD_ROWS,
  CLAWD_CHUTE_ROWS,
  CLAWD_PARACHUTE_HEIGHT,
  CLAWD_ACTIONS,
  CLAWD_BASE_MATRIX,
  CLAWD_SQUASH_MATRIX,
  CLAWD_JUMP_AIR_MATRIX,
  CLAWD_PARACHUTE_BODY_FRAMES,
  CLAWD_PARACHUTE_CANOPY,
  CLAWD_PALETTE,
  CLAWD_ERROR_OFFSETS,
  CLAWD_THINKING_FRAMES,
  nextClawdAction,
  classifyClawdDrop,
  generateClawdFrame,
  clawdMotionFor,
} = helpers;

const validCodes = new Set(['.', ...Object.keys(CLAWD_PALETTE)]);

function checkShape(matrix, rows = CLAWD_ROWS, cols = CLAWD_COLS) {
  assert.equal(matrix.length, rows, `expected ${rows} rows`);
  for (const row of matrix) {
    assert.equal(row.length, cols, `expected ${cols} columns`);
    assert.ok(row.every(code => validCodes.has(code)), `unexpected palette code in row: ${row.join('')}`);
  }
}

function countCode(matrix, target) {
  let total = 0;
  for (const row of matrix) {
    for (const code of row) {
      if (code === target) total += 1;
    }
  }
  return total;
}

assert.equal(CLAWD_PIXEL, 3);
assert.equal(CLAWD_COLS, 24);
assert.equal(CLAWD_ROWS, 16);
assert.equal(CLAWD_PALETTE.E, '#141413', 'eyes use solid dark pixel color so Light Mode stays crisp');
assert.equal(CLAWD_THINKING_FRAMES.join(''), '·✢✳∗✻✽✻∗✳✢');
assert.deepEqual([...CLAWD_ERROR_OFFSETS], [-2, 2, -2, 2, 0]);
assert.deepEqual([...CLAWD_ACTIONS], ['LAPTOP', 'DESKTOP', 'HULA', 'WAVE', 'DANCE']);

// Double-click action cycle: null -> LAPTOP -> DESKTOP -> HULA -> WAVE -> DANCE -> null
let action = null;
const visited = [];
for (let i = 0; i <= CLAWD_ACTIONS.length; i += 1) {
  action = nextClawdAction(action);
  visited.push(action);
}
assert.deepEqual(visited, ['LAPTOP', 'DESKTOP', 'HULA', 'WAVE', 'DANCE', null]);

// Drop height physics thresholds
assert.equal(classifyClawdDrop(0), 'perched');
assert.equal(classifyClawdDrop(-20), 'perched');
assert.equal(classifyClawdDrop(10), 'perched');
assert.equal(classifyClawdDrop(11), 'falling');
assert.equal(classifyClawdDrop(CLAWD_PARACHUTE_HEIGHT - 1), 'falling');
assert.equal(classifyClawdDrop(CLAWD_PARACHUTE_HEIGHT), 'parachuting');
assert.equal(classifyClawdDrop(260), 'parachuting');

// Composer patrol motion rules
assert.deepEqual(clawdMotionFor('IDLE'), { allowed: true, min: 26, max: 46 });
assert.deepEqual(clawdMotionFor('WALKING'), { allowed: true, min: 26, max: 46 });
for (const pinned of ['ASLEEP', 'WAITING', 'ERROR', 'INTERACT_JUMP', 'LAPTOP', 'DESKTOP', 'HULA', 'WAVE', 'DANCE', 'DRAGGING', 'PARACHUTE']) {
  assert.equal(clawdMotionFor(pinned).allowed, false, `${pinned} should not patrol`);
}

// Base standing silhouette: authentic 13x8 body grounded on row 15 with 4 stubby 2px-tall legs
const idle0 = generateClawdFrame('IDLE', 0, false);
checkShape(idle0);
assert.deepEqual(idle0, CLAWD_BASE_MATRIX);
assert.equal(countCode(idle0, 'E'), 2, 'standing Clawd has two solid dark eyes');
assert.equal(idle0[9][8], 'E');
assert.equal(idle0[9][14], 'E');
assert.equal(idle0[15][7], 'C', 'leg 1 grounded on row 15');
assert.equal(idle0[15][9], 'C', 'leg 2 grounded on row 15');
assert.equal(idle0[15][13], 'C', 'leg 3 grounded on row 15');
assert.equal(idle0[15][15], 'C', 'leg 4 grounded on row 15');

// Idle breathing squash keeps feet grounded on row 15
const idle1 = generateClawdFrame('IDLE', 1, false);
checkShape(idle1);
assert.deepEqual(idle1, CLAWD_SQUASH_MATRIX);
assert.equal(idle1[8][7], '.', 'squashed top row moves one cell down');
assert.equal(idle1[15][7], 'C', 'squashed legs stay grounded on row 15');

// Blink replaces solid dark eyes 'E' with shadow 'S'
const blinkFrame = generateClawdFrame('IDLE', 0, true);
assert.equal(countCode(blinkFrame, 'E'), 0);
assert.equal(blinkFrame[9][8], 'S');
assert.equal(blinkFrame[9][14], 'S');

// Sleep frame stays grounded with closed eyes (no 'E')
const asleep = generateClawdFrame('ASLEEP', 0, false);
checkShape(asleep);
assert.equal(countCode(asleep, 'E'), 0);
assert.equal(asleep[15][7], 'C');

// Jump sequence: squash -> air (raised arms) -> air -> squash
assert.deepEqual(generateClawdFrame('INTERACT_JUMP', 0, false), CLAWD_SQUASH_MATRIX);
const jumpAir = generateClawdFrame('INTERACT_JUMP', 1, false);
checkShape(jumpAir);
assert.deepEqual(jumpAir, CLAWD_JUMP_AIR_MATRIX);
assert.equal(jumpAir[3][7], 'C', 'left arm raised high in jump');
assert.equal(jumpAir[3][14], 'C', 'right arm raised high in jump');
assert.deepEqual(generateClawdFrame('INTERACT_JUMP', 2, false), CLAWD_JUMP_AIR_MATRIX);
assert.deepEqual(generateClawdFrame('INTERACT_JUMP', 3, false), CLAWD_SQUASH_MATRIX);

// Verify all interactive/activity frames have valid 24x16 shapes and expected props
for (const state of ['WALKING', 'WORKING', 'LAPTOP', 'DESKTOP', 'HULA', 'WAVE', 'WAITING', 'DANCE', 'DRAGGING', 'FALLING', 'PARACHUTE', 'ERROR']) {
  for (let tick = 0; tick < 4; tick += 1) {
    const frame = generateClawdFrame(state, tick, false);
    checkShape(frame);
    assert.equal(countCode(frame, 'E'), 2, `${state} tick ${tick} keeps both dark eyes`);
  }
}

const laptop0 = generateClawdFrame('LAPTOP', 0, false);
const laptop1 = generateClawdFrame('LAPTOP', 1, false);
assert.ok(countCode(laptop0, 'L') > 0 && countCode(laptop0, 'K') > 0, 'laptop includes silver lid and dark keyboard');
assert.notDeepEqual(laptop0, laptop1, 'laptop animation updates typing/screen across ticks');
assert.deepEqual(generateClawdFrame('WORKING', 0, false), laptop0, 'WORKING uses laptop coding animation');

const desktop0 = generateClawdFrame('DESKTOP', 0, false);
assert.ok(countCode(desktop0, 'T') > 0 && countCode(desktop0, 'B') > 0, 'desktop includes retro teal CRT');

const hula0 = generateClawdFrame('HULA', 0, false);
assert.ok(countCode(hula0, 'V') > 0 && countCode(hula0, 'U') > 0, 'hula includes green skirt');

// Parachute canopy alignment: 11x24 grid with cords meeting raised hands at cols 7-8 & 14-15
checkShape(CLAWD_PARACHUTE_CANOPY, CLAWD_CHUTE_ROWS, CLAWD_COLS);
assert.ok(countCode(CLAWD_PARACHUTE_CANOPY, 'W') > 0 && countCode(CLAWD_PARACHUTE_CANOPY, 'C') > 0, 'striped canopy');
const canopyBottom = CLAWD_PARACHUTE_CANOPY[CLAWD_CHUTE_ROWS - 1];
assert.equal(canopyBottom[7], 'R');
assert.equal(canopyBottom[8], 'R');
assert.equal(canopyBottom[14], 'R');
assert.equal(canopyBottom[15], 'R');
assert.equal(CLAWD_PARACHUTE_BODY_FRAMES[0][5][7], 'C', 'left raised hand meets parachute cord');
assert.equal(CLAWD_PARACHUTE_BODY_FRAMES[0][5][14], 'C', 'right raised hand meets parachute cord');

console.log('Clawd 24x16 frame & physics logic: OK');
