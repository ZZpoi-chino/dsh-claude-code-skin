# dsh-claude-code-skin

Windows-first Claude Code Desktop visual skin for DeepSeek Harness (DSH).

> Work in progress. The theme foundation, Claude-style shell, live home greeting, and the 18×6 programmatic Clawd companion with DSH session-state semantics are implemented. Some conversation surfaces, scene-based greeting variants, and the next public release are still being refined.

## Download

See [Releases](https://github.com/ZZpoi-chino/dsh-claude-code-skin/releases) for public previews. The previous [v0.1.0 prerelease](https://github.com/ZZpoi-chino/dsh-claude-code-skin/releases/tag/v0.1.0) contains the earlier public fallback client; the source tree now also contains the programmatic 18×6 Clawd described below.

## What is implemented

- DSH bundle scaffold (Host + Client halves), installed and enabled in the desktop profile
- Claude Code Desktop light/dark palette mapped onto DSH's `--dsw-alias-*` tokens:
  - dark page `#191919`, sidebar/fill `#1f1f1f`, raised composer `#303030`, selected rows `#404040`
  - Claude's neutral text, border and state colours
- Anthropic Sans / Serif / Mono family setup (private-development build)
- Typography, selection and radius adjustments
- Windows shell cleanup: DSH application menu and DeepSeek sidebar wordmark hidden; the new-session row becomes a left-aligned Claude-style action; the caption strip is split between the sidebar and page tones
- Selected session rows use Claude's lighter selection tone
- A Claude-style Windows top-bar overlay is mounted through `shell.overlay`:
  - hamburger button opens a live menu with a New Session action plus DSH's registered global panels (`sidebar.panellist`)
  - sidebar toggle is now controlled by the skin; the stock caption toggle is hidden
  - back/forward buttons keep a panel-navigation history and are disabled without history
  - the search/code pair sits in a shared Claude-style tool pill
  - the Search and Code icons take the filled active state while their panels are selected
  - search button opens the skin's Search panel
  - the overlay is Windows-only and leaves DSH's native window controls untouched
- Sidebar layout follows the installed Claude app's **Code** tab:
  - **New conversation**: the custom `sidebar.session.action` hoc row, now unfilled and labelled `新建会话` / `New conversation`
  - **Scheduled tasks**: maps the DSH schedule panel to the target row, using the stock clock icon
  - **Customize**: maps the DSH Plugins panel to the target row, with a self-drawn toolbox glyph
  - **Recent**: a flat recent-session list from DSH's Session store (blank, archived, and subagent rows excluded; sorted by `updatedAt`; current session highlighted)
  - the Recent header's search button opens the skin's Search page
  - the DSH workspace browser is shadowed by a `sidebar.workspaces` occupant (`priority: -1`); the workspace tree and its row actions are not shown in the sidebar
  - the workspace picker in the new-session hero and the Projects page remain available for selecting workspaces
  - the visible Scheduled tasks / Customize labels are localized CSS relabels; their accessible names remain DSH's original panel labels
- The chat-style **Search**, **Projects**, **Your library**, and **Explore** pages remain registered and are reachable from the top-bar navigation menu (their sidebar rows are hidden).
- Conversation and composer polish:
  - user bubbles and the composer use Claude's neutral raised surface (`#303030` dark)
  - primary send buttons use monochrome fills (dark ink on light, light ink on dark) instead of DeepSeek blue
  - the active conversation tab uses Claude's clay accent while links/focus retain blue
  - the composer add control is a bare glyph rather than a filled circle
- Light mode was verified through the running Client theme switch: white page, `#fafafa` sidebar, white composer, warm user bubble, dark primary button
- The DSH new-session row is wrapped through the `sidebar.session.action` hoc slot: it now uses the localized Claude label (`新建会话` / `New conversation`) and the plus glyph; the same action is available from the top-bar menu when the sidebar is collapsed or hidden
- The new-session hero replaces the DeepSeek whale canvas and branded headline with the Claude Spark mark and a live serif greeting; the workspace and preset pickers move to the row below the prompt.
  - the private development build uses the exact Claude Spark path extracted for local use; the public build falls back to the CC0 Simple Icons Claude geometry
  - the greeting uses the weekday greeting (`周一快乐` / `Happy Monday`) from 05:00–12:00, then `下午好` / `Good afternoon` (12:00–18:00), `晚上好` / `Good evening` (18:00–22:00), and the night-owl line otherwise
  - the current time slot is recomputed every minute while the page stays open
  - an optional private profile name is appended (for example `周一快乐，Alex`); public builds have no embedded name
  - the same surface-aware resolver is in place for adding other greeting scenes later
- In the hero composer, the prompt card keeps the add/send controls while the access-mode and model/effort controls are positioned in the row below, alongside the workspace and agent-preset pickers. They remain live DSH controls and keep their menus. The regular conversation composer is unchanged for now.
- A chain occupant on `conversation.input.placeholder` replaces the prompt guidance only for blank sessions with the target copy (`今天我能为您做些什么？` / `What can I help you with today?`); non-blank sessions keep DSH's own placeholder via the chain fallback.
- An 18×6 programmatic Clawd companion is mounted in `shell.overlay` in both public and private builds:
  - the fixed TUI base matrix is drawn as SVG `<rect>` elements with `shape-rendering="crispEdges"` (72×24 at 4px per cell), using the Clawd colours `#D97757`, hover `#E08668`, and error `#E05252`, with no external image frames
  - the Host half folds DSH's own session log into a `clawdActivity` session projection; the Client combines that with DSH's running and pending-interaction status instead of using Claude Code hooks
  - states: IDLE breathing and random blink; THINKING with the 10-frame star spinner; WORKING with the 4-phase gait and the active tool in the tooltip; WAITING for a pending interaction or input; ERROR as a red shake on a failed tool or turn; ASLEEP after 120 seconds without session activity, with closed eyes and a z/Z bubble; and INTERACT_JUMP on click (4 ticks, 420 ms, then back to the underlying state)
  - clicking Clawd plays the jump; dragging repositions it; it roams while IDLE/THINKING/WORKING and pauses while hovered, focused, or dragged
  - hover or keyboard focus shows a localized pointer-transparent tooltip with the current state, active tool, and click instruction; hover moves the sprite from primary to highlight color
  - `prefers-reduced-motion` suppresses auto-roaming and non-essential frame animation; state changes, the tooltip, and click interaction remain available
  - the earlier Clawd's Quest action-frame prototype (Hula, Wave, Desktop, etc.) is retired from the current companion, and its private strips are no longer bundled

## Development

The private development build embeds Claude Code Desktop's typography. Put the font files you are licensed to use in `assets/private/fonts/`. The Host half registers a DSH session projection and uses `zod`; install the dependency once with `pnpm install` (or `npm install`), then run:

```bash
node build.mjs
```

Then install this directory as a DSH bundle (Plugins → Add plugin, or the bundle install tool). Re-running `node build.mjs` and recomposing the plugin row reloads the Client half.

Optional private-only inputs, all ignored by Git:

- `assets/private/claude-spark.json` — the exact Claude Spark path in the local app's `viewBox`/`path` form
- `assets/private/profile.json` — `{ "name": "Your display name" }` for the hero greeting
The earlier prototype's Clawd action strips may remain in `assets/private/clawd/`, but they are ignored by Git and are no longer read by `build.mjs` or bundled. Without these optional inputs the build still succeeds: it uses the public logo fallback, omits the embedded name, and renders the same programmatic Clawd.

The current build is Windows-first and targets DSH `0.3.0-rc.2` on the `desktop` profile.

For a public, font-free build (the normal GitHub contribution path), run:

```bash
npm run build:public
```

That writes the fallback bundle to `lib/client.js` without embedding any font bytes; the programmatic 18×6 Clawd is included in both builds. The build also falls back automatically when `assets/private/fonts/` is absent. Use `node build.mjs --out <directory>` to write a bundle somewhere other than `lib/`.

### Developer diagnostics

The source tree has an opt-in development hook: `CLAUDE_SKIN_DIAGNOSTICS=1 node build.mjs` makes the Client post its live DOM/theme snapshot to `http://127.0.0.1:9333`. It is off in normal builds.

## References

- [Claude Code](https://claude.com/product/claude-code) — the product and Clawd mascot that this skin follows.
- The 18×6 TUI base pose, state timings, and SVG renderer follow the Clawd pixel specification supplied for this project.

## Distribution

`assets/private/` is intentionally ignored by Git. A public build must use open or otherwise redistributable assets; the official Anthropic fonts, the extracted official Claude Spark path, and the legacy Clawd action strips are not part of the public repository policy. The public Spark fallback geometry is from Simple Icons (CC0 1.0). Clawd is a character of Anthropic; the public package includes the programmatic 18×6 companion geometry, not the legacy official action frames.

Public repository: <https://github.com/ZZpoi-chino/dsh-claude-code-skin>. The package name is `dsh-claude-code-skin`.

This is an independent community style project. It is not affiliated with, endorsed by, or sponsored by Anthropic. Claude and Claude Code are trademarks of Anthropic. The public repository does not include Anthropic fonts or proprietary artwork.
