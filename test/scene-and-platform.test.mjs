import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const clientSrc = fs.readFileSync(fileURLToPath(new URL('../src/client.js', import.meta.url)), 'utf8');
const themeCss = fs.readFileSync(fileURLToPath(new URL('../src/theme.css', import.meta.url)), 'utf8');

const start = clientSrc.indexOf('    const SCENE_STORAGE_KEY = ');
const end = clientSrc.indexOf('    const GREETING_SLOTS = [', start);
assert.ok(start >= 0 && end > start, 'scene/platform helper block markers found');
const helpers = new Function(`${clientSrc.slice(start, end)}\nreturn { normalizeScene, detectDesktopPlatform, CHAT_ONLY_PANELS };`)();

assert.equal(helpers.normalizeScene('chat'), 'chat');
assert.equal(helpers.normalizeScene('code'), 'code');
assert.equal(helpers.normalizeScene(''), 'code');
assert.equal(helpers.normalizeScene(null), 'code');
assert.equal(helpers.normalizeScene(undefined), 'code');
assert.equal(helpers.normalizeScene('unknown'), 'code');

assert.equal(helpers.CHAT_ONLY_PANELS.has('claude-search'), true);
assert.equal(helpers.CHAT_ONLY_PANELS.has('claude-projects'), true);
assert.equal(helpers.CHAT_ONLY_PANELS.has('claude-library'), true);
assert.equal(helpers.CHAT_ONLY_PANELS.has('claude-explore'), true);

function fakeDoc(attrs) {
  return {
    documentElement: {
      hasAttribute: name => Object.prototype.hasOwnProperty.call(attrs, name),
      getAttribute: name => (Object.prototype.hasOwnProperty.call(attrs, name) ? attrs[name] : null),
    },
  };
}

assert.equal(helpers.detectDesktopPlatform(fakeDoc({ 'data-windows-titlebar': '', 'data-platform': 'win32' })), 'win32');
assert.equal(helpers.detectDesktopPlatform(fakeDoc({ 'data-platform': 'darwin' })), 'darwin');
assert.equal(helpers.detectDesktopPlatform(fakeDoc({ 'data-platform': 'linux' })), null);
assert.equal(helpers.detectDesktopPlatform(fakeDoc({})), null);
assert.equal(helpers.detectDesktopPlatform(null), null);

// Verify core visual fidelity rules stay intact in src/theme.css.
assert.ok(themeCss.includes('--claude-clay-emphasized: #c6613f;'), 'emphasized clay token defined');
assert.ok(themeCss.includes('body[data-dsh-claude-skin] .GRgSLq_primary {\n  border-radius: 8px !important;'), 'send button uses Claude 8px rounded square');
assert.ok(themeCss.includes('[data-claude-scene="chat"]'), 'dual-scene Chat sidebar rules present');
assert.ok(themeCss.includes('body[data-dsh-claude-skin] .SNx2jG_frame'), 'turn navigator quiet reveal rule present');
assert.ok(themeCss.includes('--dsw-alias-markdown-code-block: #141413 !important;'), 'warm neutral dark code block token present');
assert.ok(themeCss.includes('.claude-code-topbar--darwin'), 'macOS topbar traffic-light clearance rule present');
assert.ok(themeCss.includes('html[data-platform="darwin"] body[data-dsh-claude-skin]'), 'macOS warm vibrancy override present');
assert.ok(themeCss.includes('.claude-code-clawd__chute'), 'Clawd parachute canopy style present');
assert.ok(themeCss.includes('.claude-code-clawd__hit'), 'Clawd tight pointer hit-box rule present');
assert.ok(themeCss.includes('width: 96px;\n  height: 72px;'), 'Clawd 48x36 fine-pixel SVG canvas dimensions present');

console.log('scene and platform layer: OK');
