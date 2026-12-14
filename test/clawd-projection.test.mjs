import assert from 'node:assert/strict';
import { apply } from '../index.js';

let definition;
await apply({
  sessionProjections: {
    async register(value) {
      definition = value;
      return { async dispose() {} };
    },
  },
});

assert.equal(definition.key, 'clawdActivity');
assert.equal(definition.stateVersion, 1);
definition.stateSchema.parse(definition.init());

function event(type, seq, data = {}) {
  return { type, seq, time: 0, data };
}

let state = definition.init();
assert.deepEqual(state, {
  phase: 'idle', pendingTools: 0, tool: null, errorSeq: 0, errorTool: null,
});

const untouched = { type: 'request/context', seq: 1, time: 0, data: {} };
assert.equal(definition.apply(state, untouched), state, 'unrelated events keep the same reference');

state = definition.apply(state, event('turn/start', 2, { turn: 1 }));
assert.equal(state.phase, 'thinking');
state = definition.apply(state, event('step/start', 3, { turn: 1, step: 1 }));
state = definition.apply(state, event('tool/call', 4, { name: 'Bash' }));
assert.deepEqual(state, {
  phase: 'working', pendingTools: 1, tool: 'Bash', errorSeq: 0, errorTool: null,
});
state = definition.apply(state, event('tool/result', 5, { message: { isError: false } }));
assert.deepEqual(state, {
  phase: 'thinking', pendingTools: 0, tool: null, errorSeq: 0, errorTool: null,
});

state = definition.apply(state, event('tool/call', 6, { name: 'Read' }));
state = definition.apply(state, event('tool/result', 7, { message: { isError: true } }));
assert.deepEqual(state, {
  phase: 'thinking', pendingTools: 0, tool: null, errorSeq: 7, errorTool: 'Read',
});

state = definition.apply(state, event('tool/call', 8, { name: 'Grep' }));
state = definition.apply(state, event('tool/call', 9, { name: 'Edit' }));
assert.equal(state.pendingTools, 2);
state = definition.apply(state, event('tool/result', 10, { message: { isError: false } }));
assert.equal(state.phase, 'working');
assert.equal(state.pendingTools, 1);
state = definition.apply(state, event('turn/end', 11, { reason: { kind: 'completed' } }));
assert.deepEqual(state, {
  phase: 'idle', pendingTools: 0, tool: null, errorSeq: 7, errorTool: 'Read',
});

state = definition.apply(state, event('turn/start', 12, { turn: 2 }));
state = definition.apply(state, event('turn/end', 13, { reason: { kind: 'error' } }));
assert.equal(state.phase, 'idle');
assert.equal(state.errorSeq, 13);
assert.equal(state.errorTool, null);
assert.equal(definition.wire.view(state), state, 'the client view shares the state reference');

console.log('clawd projection fold: OK');
