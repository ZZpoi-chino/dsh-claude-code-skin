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
- The new-session hero injects a Claude-style mark through `conversation.hero.brand.mark`, hides the official pixel-whale canvas and DSH headline/preview badge, uses a weekday greeting, and reorders the workspace/preset row below the prompt.
- The hero prompt card now holds only add/send; access-mode and model/effort controls are moved into the row below with CSS while remaining live DSH controls. The regular conversation composer keeps its original grouping for now.
- The blank-session placeholder is supplied by a `conversation.input.placeholder` chain selector that reads the sessions store; non-blank sessions decline and use the DSH fallback.
- Light-mode colour values were verified against the live Client; the composer's inner control grouping and wider conversation chrome follow in later commits.

## Private assets

The repository does not ship Anthropic proprietary fonts. To build the private development variant, copy the font files you are entitled to use into `assets/private/fonts/` and run `node build.mjs`. That directory is ignored by Git.
