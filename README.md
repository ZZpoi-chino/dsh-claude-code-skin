# dsh-claude-code-skin

Windows-first Claude Code Desktop visual skin for DeepSeek Harness (DSH).

> Work in progress. This repository currently contains the installable theme foundation and the first shell cleanup pass. The custom Claude-style top bar, sidebar content and conversation chrome are still in progress.

## Download

Windows public preview: [v0.1.0 prerelease](https://github.com/ZZpoi-chino/dsh-claude-code-skin/releases/tag/v0.1.0). Download `dsh-claude-code-skin-0.1.0.tgz`, extract it, and add the extracted `package` directory as a DSH bundle. The release contains a prebuilt public fallback client that uses system fonts and does not embed proprietary fonts.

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
- The new-session hero replaces the DeepSeek whale canvas and branded headline with a self-drawn Claude-style spark mark and a serif weekday greeting (`周一快乐` / `Happy Monday`); the workspace and preset pickers move to the row below the prompt. The greeting intentionally omits a user name because DSH has no matching display name.
- In the hero composer, the prompt card keeps the add/send controls while the access-mode and model/effort controls are positioned in the row below, alongside the workspace and agent-preset pickers. They remain live DSH controls and keep their menus. The regular conversation composer is unchanged for now.
- A chain occupant on `conversation.input.placeholder` replaces the prompt guidance only for blank sessions with the target copy (`今天我能为您做些什么？` / `What can I help you with today?`); non-blank sessions keep DSH's own placeholder via the chain fallback.

## Development

The private development build embeds Claude Code Desktop's typography. Put the font files you are licensed to use in `assets/private/fonts/` and run:

```bash
node build.mjs
```

Then install this directory as a DSH bundle (Plugins → Add plugin, or the bundle install tool). Re-running `node build.mjs` and recomposing the plugin row reloads the Client half.

The current build is Windows-first and targets DSH `0.3.0-rc.2` on the `desktop` profile.

For a public, font-free build (the normal GitHub contribution path), run:

```bash
npm run build:public
```

That writes the fallback bundle to `lib/client.js` without embedding any font bytes. The build also falls back automatically when `assets/private/fonts/` is absent. Use `node build.mjs --out <directory>` to write a bundle somewhere other than `lib/`.

### Developer diagnostics

The source tree has an opt-in development hook: `CLAUDE_SKIN_DIAGNOSTICS=1 node build.mjs` makes the Client post its live DOM/theme snapshot to `http://127.0.0.1:9333`. It is off in normal builds.

## Distribution

`assets/private/` is intentionally ignored by Git. A public build must use open or otherwise redistributable assets; the official Anthropic fonts and Claude artwork are not part of the public repository policy.

Public repository: <https://github.com/ZZpoi-chino/dsh-claude-code-skin>. The package name is `dsh-claude-code-skin`.

This is an independent community style project. It is not affiliated with, endorsed by, or sponsored by Anthropic. Claude and Claude Code are trademarks of Anthropic. The public repository does not include Anthropic fonts or proprietary artwork.
