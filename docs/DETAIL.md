# Claude Code Desktop skin

This is an early, Windows-first skin for DeepSeek Harness. It changes the in-app appearance toward Claude Code Desktop while keeping DSH's own icon, language model routes, tools, and session data.

## Current status

- The theme foundation is installed: Claude-style neutral colours, Claude Code Desktop typography, radii, and the light/dark/system token mapping.
- The first shell cleanup is in place: the DSH application menu and DeepSeek sidebar wordmark are hidden, the new-session action is restyled, and the Windows caption strip uses the sidebar/page split tones.
- The Windows top bar now has the first Claude-style controls: a navigation-panel menu backed by DSH's own `sidebar.panellist` entries and a skin-owned sidebar toggle.
- The visible sidebar follows the Claude app's Code tab: New conversation, Scheduled tasks, Customize, and a flat Recent session list. The workspace browser is shadowed by a `sidebar.workspaces` occupant; its workspace tree and row actions are not shown, while the new-session workspace picker and the Projects page remain available. Search, Projects, Your library, and Explore stay registered and accessible through the top-bar menu.
- Conversation surfaces now follow Claude's neutral palette: raised user bubbles and composer, monochrome primary controls, clay active-tab accent, and a bare add glyph.
- The Windows top bar adds back/forward panel-history buttons, including disabled states when no history exists.
- Search and Code top-bar icons now mirror the active panel with the target's filled state; the inactive state has no fill.
- The New-session row is now a custom `sidebar.session.action` hoc occupant with the target's unfilled, localized `新建会话` / `New conversation` label; the top-bar menu exposes the same action.
- The new-session hero injects a Claude-style mark through `conversation.hero.brand.mark`, hides the official pixel-whale canvas and DSH headline/preview badge, shows a time-driven serif greeting, and reorders the workspace/preset row below the prompt. The private build uses the exact Claude Spark geometry and an optional private profile name; the public build uses the CC0 Simple Icons fallback mark without a name.
- The hero greeting resolves weekday and time slots (weekday morning, afternoon, evening, and night owl), refreshes on a minute timer, and is structured around a scene-aware resolver so additional surfaces can be added. The public fallback text omits the personal name.
- The hero prompt card now holds only add/send; access-mode and model/effort controls are moved into the row below with CSS while remaining live DSH controls. The regular conversation composer keeps its original grouping for now.
- The blank-session placeholder is supplied by a `conversation.input.placeholder` chain selector that reads the sessions store; non-blank sessions decline and use the DSH fallback.
- Both builds mount a programmatic 18×6 Clawd companion in `shell.overlay`. The fixed base matrix is rendered with SVG `<rect>` elements and `shape-rendering="crispEdges"`; no official action frames are needed. It roams while IDLE/THINKING/WORKING, pauses while hovered, focused, or dragged, and can be repositioned by dragging. Clicking plays the 4-tick `INTERACT_JUMP` before returning to the underlying state. Hover or keyboard focus shows a localized tooltip with the current state, active tool, and click instruction.
- Clawd is driven by DSH's own session state, not Claude Code hooks. The Host half registers a `clawdActivity` session projection that folds the durable log's turn, step, message, tool-call, and tool-result events into `idle`/`thinking`/`working` phase plus the active tool and last error. The Client reads it through the session list/status hooks and overlays the interaction and error states. The priority order is `INTERACT_JUMP`, `ERROR`, `WAITING`, `WORKING`, `THINKING`, `ASLEEP`, then `IDLE`. ASLEEP starts after 120 seconds without session activity. `prefers-reduced-motion` suppresses auto-roaming and non-essential frame animation while leaving the state, tooltip, and click interaction available.
- The running/thinking status in the chat view replaces DSH's whale-tail icon with the Claude-style 10-frame star spinner (`· ✢ ✳ ∗ ✻ ✽ ✻ ∗ ✳ ✢`, 120 ms per frame), colored with the Claude clay accent. The localized status label, elapsed time, and accessible live-region text remain; reduced motion uses a static star.
- Light-mode colour values were verified against the live Client; the composer's inner control grouping and wider conversation chrome follow in later commits.

## Private assets

The repository does not ship Anthropic proprietary fonts or official Clawd action frames. To build the private development variant, copy the font files you are entitled to use into `assets/private/fonts/`, optionally add `assets/private/claude-spark.json` and `assets/private/profile.json`, then run `node build.mjs`. That directory is ignored by Git. The legacy action strips in `assets/private/clawd/` are no longer read by the build. A public build keeps the CC0 Simple Icons Spark fallback and includes the same programmatic 18×6 companion.

The companion's 18×6 TUI base pose, state timings, and SVG renderer follow the Clawd pixel specification supplied for this project.
