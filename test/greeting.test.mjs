import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fs.readFileSync(fileURLToPath(new URL('../src/client.js', import.meta.url)), 'utf8');
const start = src.indexOf('    const GREETING_SLOTS = [');
const end = src.indexOf('    function HeroBrandMark({ t }) {', start);
assert.ok(start >= 0 && end > start, 'greeting block markers found');
const snippet = src.slice(start, end);

const dictionaries = {
  zh: {
    night: '您好，夜猫子', afternoon: '下午好', evening: '晚上好',
    'weekday.0': '周日快乐', 'weekday.1': '周一快乐', 'weekday.2': '周二快乐',
    'weekday.3': '周三快乐', 'weekday.4': '周四快乐', 'weekday.5': '周五快乐',
    'weekday.6': '周六快乐',
  },
  en: {
    night: 'Hello, night owl', afternoon: 'Good afternoon', evening: 'Good evening',
    'weekday.0': 'Happy Sunday', 'weekday.1': 'Happy Monday', 'weekday.2': 'Happy Tuesday',
    'weekday.3': 'Happy Wednesday', 'weekday.4': 'Happy Thursday', 'weekday.5': 'Happy Friday',
    'weekday.6': 'Happy Saturday',
  },
};

function makeResolver(locale, name) {
  const map = dictionaries[locale];
  const t = key => map[key.replace(/^greeting\./, '')] ?? key;
  const document = { documentElement: { lang: locale === 'zh' ? 'zh-CN' : 'en-US' } };
  const fn = new Function('t', 'PROFILE_NAME', 'document', `${snippet}\nreturn resolveGreeting;`);
  const resolver = fn(t, name, document);
  return (date, scene = 'home') => resolver(t, scene, date);
}

const cases = [
  ['zh', 'Alex', new Date(2026, 11, 14, 7, 45), 'home', '周一快乐，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 13, 0), 'home', '下午好，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 19, 0), 'home', '晚上好，Alex'],
  ['zh', 'Alex', new Date(2026, 11, 14, 23, 0), 'home', '您好，夜猫子'],
  ['zh', 'Alex', new Date(2026, 11, 15, 6, 0), 'home', '周二快乐，Alex'],
  ['en', 'Zoe', new Date(2026, 11, 14, 7, 45), 'home', 'Happy Monday, Zoe'],
  ['en', '', new Date(2026, 11, 14, 7, 45), 'home', 'Happy Monday'],
  ['zh', '', new Date(2026, 11, 14, 13, 0), 'home', '下午好'],
  ['zh', 'Alex', new Date(2026, 11, 14, 7, 45), 'other', ''],
];

for (const [locale, name, date, scene, expected] of cases) {
  const actual = makeResolver(locale, name)(date, scene);
  assert.equal(actual, expected, `${locale} ${date.toISOString()} scene=${scene} name=${JSON.stringify(name)}`);
}

console.log('greeting resolver: OK');
