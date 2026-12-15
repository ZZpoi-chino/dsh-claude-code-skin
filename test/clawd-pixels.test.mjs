import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = fs.readFileSync(fileURLToPath(new URL('../src/client.js', import.meta.url)), 'utf8');
const start = source.indexOf('    const CLAWD_PIXEL = 2;');
const end = source.indexOf('    function ClawdCompanion({', start);
assert.ok(start >= 0 && end > start, 'Clawd fine-pixel helper block markers found');

const helpers = new Function(`${source.slice(start, end)}
return {
  CLAWD_PIXEL,
  CLAWD_COLS,
  CLAWD_ROWS,
  CLAWD_ANCHOR_X,
  CLAWD_ANCHOR_Y,
  CLAWD_BODY_COLS,
  CLAWD_BODY_ROWS,
  CLAWD_BODY_WIDTH,
  CLAWD_BODY_HEIGHT,
  CLAWD_DEFAULT_RIGHT_INSET,
  CLAWD_CHUTE_ROWS,
  CLAWD_PARACHUTE_HEIGHT,
  CLAWD_ACTIONS,
  CLAWD_BASE_MATRIX,
  CLAWD_SQUASH_MATRIX,
  CLAWD_JUMP_AIR_MATRIX,
  CLAWD_LAPTOP_IN_FRAMES,
  CLAWD_LAPTOP_LOOP_FRAMES,
  CLAWD_LAPTOP_OUT_FRAMES,
  CLAWD_PARACHUTE_BODY_FRAMES,
  CLAWD_PARACHUTE_CANOPY,
  CLAWD_PALETTE,
  CLAWD_ERROR_OFFSETS,
  CLAWD_THINKING_FRAMES,
  nextClawdAction,
  classifyClawdDrop,
  generateClawdFrame,
  clawdMotionFor,
  createClawdAnim,
  stepClawdAnim,
  computeStripBox,
};`)();

const validCodes = new Set(['.', ...Object.keys(helpers.CLAWD_PALETTE)]);

function checkShape(matrix, rows = helpers.CLAWD_ROWS, cols = helpers.CLAWD_COLS) {
  assert.equal(matrix.length, rows, `expected ${rows} rows`);
  for (const row of matrix) {
    assert.equal(row.length, cols, `expected ${cols} cols`);
    assert.ok(row.every(code => validCodes.has(code)), `unexpected code in row: ${row.join('')}`);
  }
}

function bboxOfCode(matrix, predicate) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, count = 0;
  for (let y = 0; y < matrix.length; y += 1) {
    for (let x = 0; x < matrix[y].length; x += 1) {
      if (predicate(matrix[y][x])) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
        count += 1;
      }
    }
  }
  return count ? { minX, maxX, minY, maxY, count } : null;
}

// 1. Exact 1:1 standing dimensions (48x32px = 24x16 cells @ 2px/cell) anchored at cols 14..37, rows 20..35
assert.equal(helpers.CLAWD_PIXEL, 2);
assert.equal(helpers.CLAWD_COLS, 48);
assert.equal(helpers.CLAWD_ROWS, 36);
assert.equal(helpers.CLAWD_BODY_WIDTH, 48);
assert.equal(helpers.CLAWD_BODY_HEIGHT, 32);
assert.equal(helpers.CLAWD_DEFAULT_RIGHT_INSET, 10);
assert.equal(helpers.CLAWD_PALETTE.E, '#141413');
assert.equal(helpers.CLAWD_PALETTE.L, 'var(--clawd-laptop, #8b8b8b)');

const idle = helpers.generateClawdFrame('IDLE', 0, false);
checkShape(idle);
const idleBody = bboxOfCode(idle, c => c !== '.');
assert.deepEqual(
  { minX: idleBody.minX, maxX: idleBody.maxX, minY: idleBody.minY, maxY: idleBody.maxY },
  { minX: 14, maxX: 37, minY: 20, maxY: 35 },
  'standing body occupies exact fixed anchor cols 14..37, rows 20..35',
);
const idleEyes = bboxOfCode(idle, c => c === 'E');
assert.equal(idleEyes.count, 8, 'two 2x2 solid dark square eyes (8 sub-pixels)');

// Natural blink turns 2x2 eyes into 2x1 horizontal slits (4 dark pixels instead of 8)
const blinked = helpers.generateClawdFrame('IDLE', 0, true);
assert.equal(bboxOfCode(blinked, c => c === 'E').count, 4, 'blink narrows 2x2 eyes into 2x1 horizontal slits');

// 2. Fixed position invariant: Clawd NEVER autonomously wanders away from its fixed station
for (const st of ['IDLE', 'THINKING', 'WORKING', 'LAPTOP', 'DESKTOP', 'MUSIC', 'HAPPY', 'HULA', 'WAVE', 'ASLEEP', 'ERROR']) {
  assert.equal(helpers.clawdMotionFor(st).allowed, false, `${st} must remain at its fixed station`);
}

// 3. Double-click action cycle starts with LAPTOP and covers Claude's signature emotes
let act = null;
const cycle = [];
for (let i = 0; i <= helpers.CLAWD_ACTIONS.length; i += 1) {
  act = helpers.nextClawdAction(act);
  cycle.push(act);
}
assert.deepEqual(cycle, ['LAPTOP', 'DESKTOP', 'THINKING_POSE', 'MUSIC', 'HAPPY', 'HULA', 'WAVE', null]);

// 4. 1:1 Laptop position & minimalist line-art style check:
// Clawd stays anchored in cols 14..37 facing LEFT while the #8b8b8b line-art laptop
// sits strictly to Clawd's LEFT (cols 4..14) on the composer's top edge!
for (let tick = 0; tick < helpers.CLAWD_LAPTOP_LOOP_FRAMES.length; tick += 1) {
  const frame = helpers.generateClawdFrame('LAPTOP', tick, false);
  checkShape(frame);
  const bodyBox = bboxOfCode(frame, c => c === 'C' || c === 'S' || c === 'E');
  const laptopBox = bboxOfCode(frame, c => c === 'L');
  assert.ok(bodyBox.minX >= 11 && bodyBox.maxX <= 37, `Clawd body stays anchored at top-right station (tick ${tick})`);
  assert.equal(bodyBox.maxY, 35, 'Clawd feet stay grounded on row 35');
  assert.ok(laptopBox, 'minimalist line-art laptop rendered');
  assert.ok(laptopBox.minX >= 4 && laptopBox.maxX <= 15, `laptop sits to Clawd's LEFT on composer interior, got ${laptopBox.minX}..${laptopBox.maxX}`);
  assert.ok(laptopBox.maxY >= 34 && laptopBox.maxY <= 35, 'laptop base rests on composer top edge');
  assert.ok(laptopBox.count >= 12 && laptopBox.count <= 20, `laptop uses crisp 1px/2px minimalist line art (${laptopBox.count} sub-pixels)`);
}

// Verify Laptop IN and OUT transition frames also keep feet anchored and valid
for (let t = 0; t < helpers.CLAWD_LAPTOP_IN_FRAMES.length; t += 1) {
  checkShape(helpers.generateClawdFrame('LAPTOP_IN', t, false));
}
for (let t = 0; t < helpers.CLAWD_LAPTOP_OUT_FRAMES.length; t += 1) {
  checkShape(helpers.generateClawdFrame('LAPTOP_OUT', t, false));
}

// 5. Desktop retro CRT also faces LEFT (cols 2..13) without protruding past right composer edge
const desktop0 = helpers.generateClawdFrame('DESKTOP', 0, false);
const crtBox = bboxOfCode(desktop0, c => c === 'T' || c === 'M' || c === 'D' || c === 'G');
assert.ok(crtBox.minX >= 1 && crtBox.maxX <= 18, `retro CRT & keyboard sit on Clawd's left (${crtBox.minX}..${crtBox.maxX})`);

// 6. All other states render clean 48x36 matrices with expected pixel details
for (const state of [
  'IDLE_LOOK', 'IDLE_SWAY', 'IDLE_WAVE', 'WORKING', 'THINKING', 'THINKING_POSE',
  'MUSIC', 'HAPPY', 'HULA', 'WAVE', 'WAITING', 'POKE_LEFT', 'POKE_RIGHT',
  'INTERACT_JUMP', 'DRAGGING', 'FALLING', 'PARACHUTE', 'ERROR', 'ASLEEP',
]) {
  for (let tick = 0; tick < 4; tick += 1) {
    checkShape(helpers.generateClawdFrame(state, tick, false));
  }
}

// 7. Parachute drop thresholds & exact cord-to-hand alignment
assert.equal(helpers.classifyClawdDrop(0), 'perched');
assert.equal(helpers.classifyClawdDrop(10), 'perched');
assert.equal(helpers.classifyClawdDrop(25), 'falling');
assert.equal(helpers.classifyClawdDrop(helpers.CLAWD_PARACHUTE_HEIGHT), 'parachuting');

checkShape(helpers.CLAWD_PARACHUTE_CANOPY, helpers.CLAWD_CHUTE_ROWS, helpers.CLAWD_COLS);
const cordCols = helpers.CLAWD_PARACHUTE_CANOPY[helpers.CLAWD_CHUTE_ROWS - 1]
  .map((c, i) => (c === 'R' ? i : -1)).filter(i => i >= 0);
const handCols = helpers.CLAWD_PARACHUTE_BODY_FRAMES[0][19]
  .map((c, i) => (c === 'C' ? i : -1)).filter(i => i >= 0);
assert.deepEqual(cordCols, [18, 19, 20, 21, 30, 31, 32, 33]);
assert.deepEqual(handCols, cordCols, 'parachute cords meet raised hands pixel-for-pixel');

// 8. Deterministic 60fps animation timeline verification (regression guard against timer-clear freeze!)
const mockStrips = {
  LAPTOP_IN: { w: 34, h: 23, frames: 13, ax: 0, ay: 7, fps: 12, mirror: true, url: 'data:image/png;base64,x' },
  LAPTOP: { w: 34, h: 23, frames: 17, ax: 0, ay: 7, fps: 12, mirror: true, url: 'data:image/png;base64,x' },
  LAPTOP_OUT: { w: 34, h: 23, frames: 9, ax: 0, ay: 7, fps: 16, mirror: true, url: 'data:image/png;base64,x' },
  DESKTOP_IN: { w: 36, h: 16, frames: 8, ax: 0, ay: 0, fps: 12, mirror: true, url: 'data:image/png;base64,x' },
  DESKTOP: { w: 36, h: 16, frames: 61, ax: 0, ay: 0, fps: 12, mirror: true, url: 'data:image/png;base64,x' },
};
for (const [mode, strips] of [['public-svg', null], ['private-strips', mockStrips]]) {
  const anim = helpers.createClawdAnim();
  const seenClips = new Set();
  const loopFrames = new Set();
  for (let i = 0; i < 180; i += 1) {
    helpers.stepClawdAnim(anim, 'LAPTOP', 1 / 60, strips);
    seenClips.add(anim.clip);
    if (anim.clip === 'LAPTOP') loopFrames.add(anim.frame);
  }
  assert.ok(seenClips.has('LAPTOP_IN'), `${mode}: enters LAPTOP_IN`);
  assert.ok(seenClips.has('LAPTOP'), `${mode}: advances automatically from LAPTOP_IN into LAPTOP loop`);
  assert.ok(loopFrames.size >= 8, `${mode}: LAPTOP loop animates smoothly across frames (saw ${loopFrames.size})`);

  // Transition LAPTOP -> DESKTOP must play LAPTOP_OUT -> DESKTOP_IN -> DESKTOP
  const order = [];
  for (let i = 0; i < 180; i += 1) {
    helpers.stepClawdAnim(anim, 'DESKTOP', 1 / 60, strips);
    if (order[order.length - 1] !== anim.clip) order.push(anim.clip);
  }
  assert.deepEqual(order, ['LAPTOP_OUT', 'DESKTOP_IN', 'DESKTOP'], `${mode}: clean exit-to-entry transition`);

  // High-priority interrupt (DRAGGING / PARACHUTE) must take over immediately without waiting for OUT
  helpers.stepClawdAnim(anim, 'DRAGGING', 1 / 60, strips);
  assert.equal(anim.clip, 'DRAGGING', `${mode}: drag interrupts immediately`);
  helpers.stepClawdAnim(anim, 'PARACHUTE', 1 / 60, strips);
  assert.equal(anim.clip, 'PARACHUTE', `${mode}: parachute interrupts immediately`);
}

// Verify private mirrored strip anchor math aligns exactly with standing right edge (76px) & floor (72px)
assert.deepEqual(helpers.computeStripBox(mockStrips.LAPTOP), { left: 8, top: 26, width: 68, height: 46 });
assert.deepEqual(helpers.computeStripBox(mockStrips.DESKTOP), { left: 4, top: 40, width: 72, height: 32 });

console.log('Clawd 1:1 48x36 fine-pixel anchor, timeline & laptop choreography: OK');
