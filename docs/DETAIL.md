# Claude Code Desktop skin

This is an early, Windows-first skin for DeepSeek Harness. It changes the in-app appearance toward Claude Code Desktop while keeping DSH's own icon, language model routes, tools, and session data.

## Current status

- The theme foundation is installed: Claude-style neutral colours, Claude Code Desktop typography, radii, and the light/dark/system token mapping.
- The first shell cleanup is in place: the DSH application menu and DeepSeek sidebar wordmark are hidden, the new-session action is restyled, and the Windows caption strip uses the sidebar/page split tones.
- The desktop top bar (`shell.overlay`) now supports both Windows (`data-windows-titlebar`) and macOS (`data-platform="darwin"`, with 78 px traffic-light clearance and warm vibrancy overrides): navigation-panel menu with active-item state, skin-owned sidebar toggle, back/forward panel history, and a live **Chat / Code** scene switcher pill persisted in `localStorage`.
- The visible sidebar dynamically follows the active scene:
  - **Code scene**: New conversation, Scheduled tasks, Customize (toolbox glyph), and a flat Recent list with status dots (clay indicator on running sessions).
  - **Chat scene**: New chat (raised active pill on blank sessions), Search, Projects, Your library, Explore (Beta pill), Plugins (plug glyph), collapsible Pinned/Recent text-only sections, and View all.
- Conversation surfaces follow Claude's complete warm-neutral palette in both dark and light modes: remapped markdown/code-block/card/menu/tooltip/scrollbar/diff tokens, elevated composer cards, 8 px rounded-square clay send/stop buttons (`#c6613f` resting, muted terracotta when disabled), bare 8 px add glyph, hover-reveal turn navigator with clay active mark, warm user bubbles, refined process/tool rows, and quiet docked stats.
- The hero greeting and blank-session placeholder are scene- and time-aware (`chat`/`home` weekday & time slots vs `code` building slots), refreshing on a minute timer. Private builds use the exact Claude Spark geometry and optional profile name; public builds use the CC0 Simple Icons fallback without a name.
- Both builds mount a programmatic 18×6 Clawd companion in `shell.overlay`. The fixed base matrix is rendered with SVG `<rect>` elements and `shape-rendering="crispEdges"`; no official action frames are needed. It roams while IDLE/THINKING/WORKING, pauses while hovered, focused, or dragged, and can be repositioned by dragging. Clicking plays the 4-tick `INTERACT_JUMP` before returning to the underlying state. Hover or keyboard focus shows a localized tooltip with the current state, active tool, and click instruction.
- Clawd is driven by DSH's own session state, not Claude Code hooks. The Host half registers a `clawdActivity` session projection that folds the durable log's turn, step, message, tool-call, and tool-result events into `idle`/`thinking`/`working` phase plus the active tool and last error. The Client reads it through the session list/status hooks and overlays the interaction and error states. The priority order is `INTERACT_JUMP`, `ERROR`, `WAITING`, `WORKING`, `THINKING`, `ASLEEP`, then `IDLE`. ASLEEP starts after 120 seconds without session activity. `prefers-reduced-motion` suppresses auto-roaming and non-essential frame animation while leaving the state, tooltip, and click interaction available.
- The running/thinking status in the chat view replaces DSH's whale-tail icon with the Claude-style 10-frame star spinner (`· ✢ ✳ ∗ ✻ ✽ ✻ ∗ ✳ ✢`, 120 ms per frame), colored with the Claude clay accent. The localized status label, elapsed time, and accessible live-region text remain; reduced motion uses a static star.
- Dark and light modes (plus simulated `data-platform="darwin"` macOS chrome) were verified across Hero and Conversation renders; physical macOS hardware verification remains open.

## Private assets

The repository does not ship Anthropic proprietary fonts or official Clawd action frames. To build the private development variant, copy the font files you are entitled to use into `assets/private/fonts/`, optionally add `assets/private/claude-spark.json` and `assets/private/profile.json`, then run `node build.mjs`. That directory is ignored by Git. The legacy action strips in `assets/private/clawd/` are no longer read by the build. A public build keeps the CC0 Simple Icons Spark fallback and includes the same programmatic 18×6 companion.

The companion's 18×6 TUI base pose, state timings, and SVG renderer follow the Clawd pixel specification supplied for this project.
