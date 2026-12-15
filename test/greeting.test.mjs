import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fs.readFileSync(fileURLToPath(new URL('../src/client.js', import.meta.url)), 'utf8');
const localeStart = src.indexOf('    const SKIN_LOCALE = {');
const localeEnd = src.indexOf('    function TopBarIcon(', localeStart);
assert.ok(localeStart >= 0 && localeEnd > localeStart, 'SKIN_LOCALE block markers found');
const SKIN_LOCALE = new Function(`${src.slice(localeStart, localeEnd)}\nreturn SKIN_LOCALE;`)();

const start = src.indexOf('    const GREETING_SLOTS = [');
const end = src.indexOf('    function HeroBrandMark(', start);
assert.ok(start >= 0 && end > start, 'greeting block markers found');
const snippet = src.slice(start, end);

function makeResolver(locale, name) {
  const dict = SKIN_LOCALE[locale];
  const t = (key, params) => {
    let text = dict[key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replaceAll(`{${k}}`, String(v));
      }
    }
    return text;
  };
  const document = { documentElement: { lang: locale === 'zh' ? 'zh-CN' : 'en-US' } };
  const fn = new Function('PROFILE_NAME', 'document', `${snippet}\nreturn { resolveGreeting, resolveTimePeriod };`);
  const { resolveGreeting, resolveTimePeriod } = fn(name, document);
  return {
    greet: (date, scene = 'home', context = {}) => resolveGreeting(t, scene, date, context),
    period: (date) => resolveTimePeriod(date),
  };
}

// All 7 time periods across 24 hours
const probe = makeResolver('zh', '');
assert.equal(probe.period(new Date(2026, 11, 14, 2, 0)), 'lateNight');
assert.equal(probe.period(new Date(2026, 11, 14, 6, 30)), 'earlyMorning');
assert.equal(probe.period(new Date(2026, 11, 14, 10, 0)), 'morning');
assert.equal(probe.period(new Date(2026, 11, 14, 12, 30)), 'noon');
assert.equal(probe.period(new Date(2026, 11, 14, 15, 0)), 'afternoon');
assert.equal(probe.period(new Date(2026, 11, 14, 20, 0)), 'evening');
assert.equal(probe.period(new Date(2026, 11, 14, 23, 0)), 'night');

// 2026-12-14 is Monday; 2026-12-15 is Tuesday; 2026-12-19 is Saturday; 2026-12-20 is Sunday
const cases = [
  // Chinese Chat / Home across all 7 periods
  ['zh', 'Alex', new Date(2026, 11, 14, 2, 0), 'chat', {}, '您好，夜猫子'],
  ['zh', 'Alex', new Date(2026, 11, 14, 7, 15), 'home', {}, '早安，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 10, 0), 'chat', {}, '周一快乐，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 15, 10, 0), 'home', {}, '周二快乐，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 13, 0), 'home', {}, '中午好，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 15, 30), 'chat', {}, '下午好，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 19, 30), 'chat', {}, '晚上好，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 23, 0), 'home', {}, '您好，夜猫子'],
  ['zh', '', new Date(2026, 11, 14, 13, 0), 'home', {}, '中午好'],

  // Chinese Code scene (7 periods + weekend variation)
  ['zh', 'Alex', new Date(2026, 11, 14, 2, 0), 'code', {}, '凌晨还在写代码，注意休息'],
  ['zh', 'Alex', new Date(2026, 11, 14, 7, 30), 'code', {}, '早安，开始今天的构建，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 10, 0), 'code', {}, '上午好，今天交付什么功能，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 19, 10, 0), 'code', {}, '周末愉快，写点有趣的代码，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 20, 8, 0), 'code', {}, '周末愉快，写点有趣的代码，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 12, 30), 'code', {}, '中午好，午间来点新灵感，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 15, 0), 'code', {}, '下午好，继续推进代码，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 20, 0), 'code', {}, '晚上好，今晚交付点什么，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 23, 15), 'code', {}, '夜深了，专注编码'],
  ['zh', '', new Date(2026, 11, 14, 10, 0), 'code', {}, '上午好，今天交付什么功能'],

  // Chinese Workspace scene + empty workspace fallback to code
  ['zh', 'Alex', new Date(2026, 11, 14, 10, 0), 'workspace', { workspaceName: '风味claude' }, '上午好，推进 风味claude 的构建'],
  ['zh', 'Alex', new Date(2026, 11, 14, 20, 30), 'workspace', { workspaceName: '风味claude' }, '晚上好，今晚打磨 风味claude'],
  ['zh', 'Alex', new Date(2026, 11, 14, 2, 30), 'workspace', { workspaceName: '风味claude' }, '凌晨了，还在打磨 风味claude'],
  ['zh', '', new Date(2026, 11, 14, 10, 0), 'workspace', { workspaceName: '' }, '上午好，今天交付什么功能'],

  // English Chat / Code / Workspace
  ['en', 'Zoe', new Date(2026, 11, 14, 7, 30), 'home', {}, 'Good morning, Zoe'],
  ['en', 'Zoe', new Date(2026, 11, 14, 10, 0), 'chat', {}, 'Happy Monday, Zoe'],
  ['en', 'Zoe', new Date(2026, 11, 14, 12, 45), 'chat', {}, 'Good midday, Zoe'],
  ['en', 'Zoe', new Date(2026, 11, 14, 10, 0), 'code', {}, 'What are we shipping today, Zoe'],
  ['en', 'Zoe', new Date(2026, 11, 19, 10, 0), 'code', {}, 'Happy weekend — ready to build, Zoe'],
  ['en', 'Zoe', new Date(2026, 11, 14, 15, 0), 'code', {}, 'Back in the flow, Zoe'],
  ['en', 'Zoe', new Date(2026, 11, 14, 20, 0), 'code', {}, 'Shipping tonight, Zoe'],
  ['en', 'Zoe', new Date(2026, 11, 14, 23, 30), 'code', {}, 'Late-night coding'],
  ['en', 'Zoe', new Date(2026, 11, 14, 15, 0), 'workspace', { workspaceName: 'harness-ui' }, 'Afternoon sprint on harness-ui'],
  ['en', '', new Date(2026, 11, 14, 10, 0), 'home', {}, 'Happy Monday'],
  ['zh', 'Alex', new Date(2026, 11, 14, 10, 0), 'other', {}, ''],
];

for (const [locale, name, date, scene, context, expected] of cases) {
  const actual = makeResolver(locale, name).greet(date, scene, context);
  assert.equal(actual, expected, `${locale} ${date.toISOString()} scene=${scene} ctx=${JSON.stringify(context)}`);
}

console.log('greeting resolver: OK');
