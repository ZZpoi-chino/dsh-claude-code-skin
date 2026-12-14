/** Host half of the Claude Code Desktop skin bundle. */
import { z } from 'zod';

const CLAWD_PHASE = z.enum(['idle', 'thinking', 'working']);

const clawdActivitySchema = z.object({
  phase: CLAWD_PHASE,
  pendingTools: z.number().int().nonnegative(),
  tool: z.string().nullable(),
  errorSeq: z.number().int().nonnegative(),
  errorTool: z.string().nullable(),
}).strict();

const EMPTY_ACTIVITY = {
  phase: 'idle',
  pendingTools: 0,
  tool: null,
  errorSeq: 0,
  errorTool: null,
};

function setPhase(state, phase) {
  return state.phase === phase ? state : { ...state, phase };
}

/**
 * Fold the durable session log into the small state machine the Clawd
 * companion renders. Client-visible via the session projection registry.
 */
const clawdActivityProjection = {
  key: 'clawdActivity',
  stateVersion: 1,
  stateSchema: clawdActivitySchema,
  init: () => EMPTY_ACTIVITY,
  apply(state, event) {
    switch (event.type) {
      case 'turn/start':
      case 'step/start':
      case 'user/message':
        return setPhase(state, 'thinking');
      case 'assistant/message':
        return state.pendingTools > 0 ? state : setPhase(state, 'thinking');
      case 'tool/call':
        return {
          ...state,
          phase: 'working',
          pendingTools: state.pendingTools + 1,
          tool: event.data.name || state.tool,
        };
      case 'tool/result': {
        const pendingTools = Math.max(0, state.pendingTools - 1);
        const failed = event.data.message?.isError === true;
        const errorSeq = failed ? event.seq : state.errorSeq;
        const errorTool = failed ? (state.tool || null) : state.errorTool;
        if (pendingTools > 0) {
          return { ...state, phase: 'working', pendingTools, errorSeq, errorTool };
        }
        return {
          ...state,
          phase: 'thinking',
          pendingTools: 0,
          tool: null,
          errorSeq,
          errorTool,
        };
      }
      case 'turn/end': {
        const failed = event.data.reason?.kind === 'error';
        const errorSeq = failed ? event.seq : state.errorSeq;
        const errorTool = failed ? null : state.errorTool;
        if (state.phase === 'idle'
          && state.pendingTools === 0
          && state.tool === null
          && state.errorSeq === errorSeq
          && state.errorTool === errorTool) {
          return state;
        }
        return {
          phase: 'idle',
          pendingTools: 0,
          tool: null,
          errorSeq,
          errorTool,
        };
      }
      default:
        return state;
    }
  },
  wire: {
    viewSchema: clawdActivitySchema,
    view: state => state,
  },
};

export const inject = ['sessionProjections'];

export async function apply(ctx) {
  await ctx.sessionProjections.register(clawdActivityProjection);
}
