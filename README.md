# 风味 Claude · Claude Code Desktop skin for DeepSeek Harness

**Claude Code Desktop 风格 · DeepSeek Harness 换肤 / DSH 皮肤插件**<br>
**A community, Windows-first Claude Code Desktop–style skin for DeepSeek Harness (DSH).**

把 DeepSeek Harness 桌面端调成 Claude Code Desktop 的暖灰编辑感：Claude Spark、按星期与时段切换的问候、18×6 可交互 Clawd、Claude 风格思考星标，以及更接近 Claude Code 的侧栏、顶栏、新会话首页和输入区。模型路由、工具、会话与上下文仍由 DSH 负责；这个插件只替换外观、动效与陪伴。

A community, Windows-first Claude Code Desktop–style skin for DeepSeek Harness. It keeps DSH's model routes, tools, sessions and data intact while restyling the shell, typography, Claude Spark, time-aware greeting, thinking indicator and the programmatic 18×6 Clawd companion.

![DeepSeek Harness](https://img.shields.io/badge/DSH-0.3.x-191919?style=flat-square)
![Windows-first](https://img.shields.io/badge/platform-Windows%20first-0078D4?style=flat-square)
![License](https://img.shields.io/github/license/ZZpoi-chino/dsh-claude-code-skin?style=flat-square)
![Release](https://img.shields.io/github/v/release/ZZpoi-chino/dsh-claude-code-skin?style=flat-square)
![Tests](https://img.shields.io/github/actions/workflow/status/ZZpoi-chino/dsh-claude-code-skin/ci.yml?style=flat-square)

> 独立社区项目，与 Anthropic 无关联。公开构建不包含 Anthropic 专有字体、官方 Clawd 动作帧或提取的官方 Spark 路径；详见 [Distribution](#distribution)。

<p align="center">
  <img src="docs/assets/hero.png" width="900" alt="风味 Claude: Claude Code Desktop-style new conversation screen for DeepSeek Harness with Claude Spark, time-aware greeting and the 18×6 Clawd companion">
</p>

*Private development build preview (licensed local fonts and Spark path); public builds use system fonts and the CC0 Spark fallback.*

## 亮点 / Highlights

- **Claude Code Desktop 外观**：暖灰画布与全套无偏蓝中性色令牌、Anthropic 风格排版、Claude Spark、圆角矩形陶土发送/停止键、暖灰代码块与工具过程行（私有构建可使用授权的 Anthropic 字体）。
- **顶栏 Chat / Code 双场景切换**：顶栏切换胶囊支持在 **Chat**（新建/搜索/项目/您的资料库/探索 测试版/插件 + 已置顶/最近使用分组）与 **Code**（新建会话/定时任务/自定义工具箱 + 运行态红点扁平列表）之间一键切换，持久化保存偏好。
- **Claude Spark + 多场景时段问候**：Chat 场景按周一至周日与上午/下午/晚上/夜猫子切换问候，Code 场景按早/午/晚/深夜构建状态切换问候与输入框引导语；支持私有配置名，公共构建自动回退到无名称版本。
- **18×6 程序化 Clawd**：不依赖官方图片素材，由像素矩阵直接绘制；会到处跑、可拖动、点击跳跃，并跟随 DSH 的真实会话状态（思考、工作、等待、错误、睡眠）。
- **Claude 式思考星标**：运行中的“思考/等待”状态使用 10 帧星标等待动画替换 DSH 的鲸鱼尾巴图标，保留本地化文字和计时。
- **跨平台壳层准备**：Windows 优先已完整验证，同时按 `data-platform="darwin"` 补齐 macOS 端顶栏交通灯安全留白、重复切换按钮隐藏与去偏蓝毛玻璃暖灰材质覆写。
- **保留 DSH**：模型、工具、会话与上下文处理不做替换；插件通过 DSH 的 slot、主题、locale 与 Session projection 机制接入。
- **可公开构建**：公共包不包含专有字体或官方动作帧，程序化 Clawd 与思考动画都在 MIT 许可下发布。

<p align="center">
  <img src="docs/assets/claude-thinking.gif" width="64" alt="Claude-style 10-frame thinking star spinner animation">
</p>

*Claude 风格思考星标：DSH running indicator 使用 10 帧、120 ms/帧的等待动画。*

## 搜索关键词 / Search terms

Claude Code Desktop skin, Claude Code Desktop theme, Claude Code style for DeepSeek Harness, DeepSeek Harness plugin, DeepSeek Harness theme, DSH plugin, DSH plugins, DSH skin, DSH theme, DSH 插件, DSH 皮肤, DSH 换肤, DSH 美化, DSH 主题, Claude Code 桌面版, Claude Code 主题, Claude Code Desktop 风格, Clawd 桌宠, Claude thinking spinner, 风味 Claude.

## 安装 / Install

**Requirements:** Windows 10/11, DSH desktop `0.3.x` (targeted at `0.3.0-rc.2`), and Node.js 20+ when building from source.

### Build from source (latest features)

```bash
git clone https://github.com/ZZpoi-chino/dsh-claude-code-skin.git
cd dsh-claude-code-skin
npm install
npm run build:public
```

`npm run build:public` writes `lib/client.js` with public-safe assets (system fonts, the CC0 Spark fallback, the programmatic 18×6 Clawd and the Claude thinking spinner). Then add this folder as a DSH bundle (Plugins → Add plugin, or the bundle-install tool). The Host half registers the `clawdActivity` session projection and needs `zod`, which `npm install` provides.

Packaged previews are on [Releases](https://github.com/ZZpoi-chino/dsh-claude-code-skin/releases). The current [v0.2.0 package](https://github.com/ZZpoi-chino/dsh-claude-code-skin/releases/tag/v0.2.0) includes the 18×6 Clawd and Claude-style thinking spinner. Download `dsh-claude-code-skin-0.2.0.tgz`, extract it, run `npm install --omit=dev` in the extracted package folder, and add that folder as a DSH bundle (the Host half needs `zod`).

## What is implemented / 已实现内容

- DSH bundle scaffold (Host + Client halves), installed and enabled in the desktop profile
- Claude Code Desktop light/dark palette mapped onto DSH's `--dsw-alias-*` tokens:
  - dark page `#191919`, sidebar/fill `#1f1f1f`, raised composer `#303030`, selected rows `#404040`
  - Claude's neutral text, border and state colours
- Anthropic Sans / Serif / Mono family setup (private-development build)
- Typography, selection and radius adjustments
- Windows shell cleanup: DSH application menu and DeepSeek sidebar wordmark hidden; the new-session row becomes a left-aligned Claude-style action; the caption strip is split between the sidebar and page tones
- Selected session rows use Claude's lighter selection tone
- A Claude-style desktop top-bar overlay is mounted through `shell.overlay` (Windows `data-windows-titlebar` and macOS `data-platform="darwin"`):
  - hamburger button opens a live menu with a New Session action plus DSH's registered global panels (`sidebar.panellist`) with active-panel highlighting
  - sidebar toggle is controlled by the skin; the stock caption/top-strip toggle is hidden
  - back/forward buttons keep a panel-navigation history and are disabled without history
  - the **Chat / Code** mode pill switches the active scene (`chat` ↔ `code`, persisted in `localStorage`) with active pill state
  - on macOS (`data-platform="darwin"`), the overlay reserves 78 px leading clearance for native traffic lights and neutralizes DSH's bluish vibrancy washes
- Dual-scene sidebar layout mirrors Claude Desktop's **Code** and **Chat** tabs:
  - **Code scene**: unfilled `新建会话` / `New conversation`, **Scheduled tasks**, **Customize** (self-drawn toolbox glyph), and a flat **Recent** list with hollow dots (plus a clay indicator dot on running sessions) and quick Search button
  - **Chat scene**: subtle active highlight on `新建` / `New chat`, **Search**, **Projects**, **Your library**, **Explore** (with localized `测试版` / `Beta` pill), **Plugins** (plug glyph), plus collapsible **Pinned** and **Recent** text-only sections and a **View all** shortcut to Library
  - the DSH workspace browser is shadowed by a `sidebar.workspaces` occupant (`priority: -1`); the new-session workspace picker and Projects page remain available for selecting workspaces
- Conversation, markdown, process rows and composer polish:
  - full warm-neutral override of DSH's bluish markdown, code-block, card, menu, tooltip, scrollbar and diff tokens across dark and light modes
  - user bubbles and the composer use Claude's neutral raised surface (`#303030` dark, `#f4f2ee` / `#ffffff` light) with crisp hairline strokes and focus-within elevation
  - the composer's send/stop button uses Claude's **8 px rounded-square clay fill** (`#c6613f` resting, `#d97757` dark hover / `#b25232` light hover, muted terracotta when disabled) and the add control is a quiet 8 px bare glyph
  - the active conversation tab uses Claude's clay accent while links/focus retain blue; DSH's docked stats row stays live but quiet until hovered
  - DSH's left turn-navigator tick rail fades out at rest for a clean Claude canvas and reveals smoothly on gutter hover/focus with a clay active mark
  - expanded process/step icons carry a subtle clay accent, tool rows strip stray cool tints, and changed-files cards use Claude's git diff green/red markers
- Both dark and light modes were verified across Chat/Code Hero and Conversation views (including rounded-square clay send/stop buttons, thinking spinner, code blocks, and Clawd tooltip shadows)
- The new-session hero replaces the DeepSeek whale canvas and branded headline with the Claude Spark mark and a live serif greeting; the workspace and preset pickers move to the row below the prompt.
  - the private development build uses the exact Claude Spark path extracted for local use; the public build falls back to the CC0 Simple Icons Claude geometry
  - in **Chat** (`chat`/`home`) scene, the greeting uses the weekday greeting (`周一快乐` / `Happy Monday`) from 05:00–12:00, then `下午好` / `Good afternoon` (12:00–18:00), `晚上好` / `Good evening` (18:00–22:00), and the night-owl line otherwise
  - in **Code** (`code`) scene, the greeting switches to time-aware building copy (`开始今天的构建` / `Ready to build`, `继续推进代码` / `Back in the flow`, `今晚交付点什么` / `Shipping tonight`, `夜深了，专注编码` / `Late-night coding`) and updates the blank-session placeholder accordingly
  - the current time slot is recomputed every minute while the page stays open
  - an optional private profile name is appended on daytime/evening slots; public builds have no embedded name
- In the hero composer, the prompt card keeps the add/send controls while the access-mode and model/effort controls are positioned in the row below, alongside the workspace and agent-preset pickers. They remain live DSH controls and keep their menus.
- A chain occupant on `conversation.input.placeholder` replaces the prompt guidance only for blank sessions with scene-aware copy (`今天我能为您做些什么？` / `What can I help you with today?` in Chat; coding prompt in Code); non-blank sessions keep DSH's own placeholder via the chain fallback.
- An 18×6 programmatic Clawd companion is mounted in `shell.overlay` in both public and private builds:
  - the fixed TUI base matrix is drawn as SVG `<rect>` elements with `shape-rendering="crispEdges"` (72×24 at 4px per cell), using the Clawd colours `#D97757`, hover `#E08668`, and error `#E05252`, with no external image frames
  - the Host half folds DSH's own session log into a `clawdActivity` session projection; the Client combines that with DSH's running and pending-interaction status instead of using Claude Code hooks
  - states: IDLE breathing and random blink; THINKING with the 10-frame star spinner; WORKING with the 4-phase gait and the active tool in the tooltip; WAITING for a pending interaction or input; ERROR as a red shake on a failed tool or turn; ASLEEP after 120 seconds without session activity, with closed eyes and a z/Z bubble; and INTERACT_JUMP on click (4 ticks, 420 ms, then back to the underlying state)
  - clicking Clawd plays the jump; dragging repositions it; it roams while IDLE/THINKING/WORKING and pauses while hovered, focused, or dragged
  - hover or keyboard focus shows a localized pointer-transparent tooltip with the current state, active tool, and click instruction; hover moves the sprite from primary to highlight color
  - `prefers-reduced-motion` suppresses auto-roaming and non-essential frame animation; state changes, the tooltip, and click interaction remain available
  - the earlier Clawd's Quest action-frame prototype (Hula, Wave, Desktop, etc.) is retired from the current companion, and its private strips are no longer bundled
- The running/thinking status uses the Claude-style 10-frame star spinner (`· ✢ ✳ ∗ ✻ ✽ ✻ ∗ ✳ ✢`, 120 ms per frame) in place of DSH's whale-tail icon. The localized label, elapsed-time text and screen-reader status stay intact; `prefers-reduced-motion` falls back to a static star.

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

Pushing a `v*` tag runs the public release workflow: it installs dependencies, builds the public client, packs the tarball and creates a GitHub Release with the matching notes file under `docs/release-notes/<tag>.md` when present.

### Tests

After `npm install`, run:

```bash
npm test
```

The suite checks the Clawd `clawdActivity` projection fold, the 18×6 Clawd frame state machine, the multi-scene greeting resolver (`home`/`chat`/`code`), scene/platform helpers & CSS fidelity invariants, and the public-build asset isolation (no private fonts, profile name or extracted Spark path). GitHub Actions runs the same tests on pushes and pull requests and before every tagged release.

### Developer diagnostics

The source tree has an opt-in development hook: `CLAUDE_SKIN_DIAGNOSTICS=1 node build.mjs` makes the Client post its live DOM/theme snapshot to `http://127.0.0.1:9333`. It is off in normal builds.

## References

- [Claude Code](https://claude.com/product/claude-code) — the product and Clawd mascot that this skin follows.
- [Claude Code terminal configuration](https://code.claude.com/docs/en/terminal-config) — Claude's themeable thinking-indicator colors and terminal presentation.
- The 18×6 TUI base pose, state timings, and SVG renderer follow the Clawd pixel specification supplied for this project.

## Distribution

`assets/private/` is intentionally ignored by Git. A public build must use open or otherwise redistributable assets; the official Anthropic fonts, the extracted official Claude Spark path, and the legacy Clawd action strips are not part of the public repository policy. The public Spark fallback geometry is from Simple Icons (CC0 1.0). Clawd is a character of Anthropic; the public package includes the programmatic 18×6 companion geometry, not the legacy official action frames.

Public repository: <https://github.com/ZZpoi-chino/dsh-claude-code-skin>. The package name is `dsh-claude-code-skin`.

This is an independent community style project. It is not affiliated with, endorsed by, or sponsored by Anthropic. Claude and Claude Code are trademarks of Anthropic. The public repository does not include Anthropic fonts or proprietary artwork.

## Project status / 项目状态

Windows-first and tested against DSH `0.3.0-rc.2` on the `desktop` profile. The dual-scene Chat/Code shell, multi-scene greetings, rounded-square clay composer controls, warm-neutral conversation/markdown/tool surfaces, 18×6 Clawd, DSH-backed companion states, and Claude-style thinking spinner are implemented. The macOS platform chrome layer (`data-platform="darwin"`) is in place and verified in simulated headless renders, awaiting physical macOS hardware confirmation. Issues and pull requests are welcome.

如果这个插件让你的 DeepSeek Harness 更像 Claude Code，欢迎点一个 ⭐，让更多人搜索到 **风味 Claude**。
