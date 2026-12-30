/**
 * Fills src/i18n/inline.{es,pt,ar}.json with the English wizard / login strings of src/lib/translations/en.json that have no entry yet
 * (namespaces: onboarding, planSelection, simSelection, login, loginError), by machine translation.
 *
 *   node scripts/translate-wizard-strings.mjs
 *
 * {placeholders} are protected with translate="no" spans. The output is a first draft - have a native speaker read it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const en = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/translations/en.json'), 'utf8'));
const NAMESPACES = ['onboarding', 'planSelection', 'simSelection', 'login', 'loginError'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function mt(tl, text) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch('https://clients5.google.com/translate_a/t?client=dict-chrome-ex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `sl=en&tl=${tl}&q=${encodeURIComponent(text)}`,
      });
      if (r.status === 429) { await sleep(120000); continue; }
      if (r.status !== 200) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      await sleep(250);
      return (Array.isArray(j[0]) ? j[0] : j).join('');
    } catch (e) {
      if (attempt > 6) throw e;
      await sleep(4000 * (attempt + 1));
    }
  }
}

const BRAND = {
  es: [[/Gambote|Gambot[ií]n/g, 'Gambot']],
  pt: [[/Gamb[ôo]\b|Gambote/g, 'Gambot']],
  ar: [[/المناورة/g, 'Gambot'], [/كلود/g, 'Claude'], [/المؤشر/g, 'Cursor'], [/غامبوت|جامبوت/g, 'Gambot']],
};

async function tr(lang, s) {
  const masked = s.replace(/\{(\w+)\}/g, '<span translate="no">{$1}</span>');
  let t = await mt(lang, masked);
  t = t.replace(/<span translate="no">(\{\w+\})<\/span>/g, '$1').replace(/<\/?span[^>]*>/g, '');
  for (const [re, to] of BRAND[lang]) t = t.replace(re, to);
  return t;
}

const strings = new Set();
const walk = (o) => { for (const v of Object.values(o)) { if (typeof v === 'string') { if (/[A-Za-z]{3}/.test(v)) strings.add(v); } else if (v && typeof v === 'object') walk(v); } };
for (const ns of NAMESPACES) walk(en[ns]);

// cookie banner (src/components/Compliance/CookieConsent.js, T.en)
const COOKIE = [
  'Your privacy matters',
  'We use essential cookies to make the site work, and analytics & marketing cookies (Google, Meta) only if you agree. You can change your choice at any time.',
  'Privacy Policy', 'Accept all', 'Reject all', 'Customize', 'Save choices', 'Back', 'Essential',
  'Needed for the site to work, security, language, accessibility and remembering your consent. Always on.',
  'Analytics', 'Google Analytics — helps us understand how the site is used so we can improve it.',
  'Marketing', 'Google Ads and Meta Pixel — conversion measurement and relevant advertising.',
  'Always on', 'Cookie settings',
];
COOKIE.forEach((s) => strings.add(s));

for (const lang of ['es', 'pt', 'ar']) {
  const file = path.join(root, 'src/i18n', `inline.${lang}.json`);
  const dict = JSON.parse(fs.readFileSync(file, 'utf8'));
  let n = 0;
  for (const s of strings) {
    if (dict[s]) continue;
    dict[s] = await tr(lang, s);
    n++;
  }
  fs.writeFileSync(file, `${JSON.stringify(dict, null, 1)}\n`);
  console.log(lang, 'added', n);
}
