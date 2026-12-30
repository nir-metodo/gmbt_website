/**
 * Machine-translates every text of the solution pages (src/lib/intlSite/solutions.js) into src/lib/intlSite/solutions/<lang>.json.
 *   node scripts/translate-solution-pages.mjs es        (one language per run; resumable - existing entries are kept)
 * Brand / product names are protected. A first draft: have a native speaker read it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { solutionStrings } = await import(pathToFileURL(path.join(root, 'src/lib/intlSite/solutions.js')).href);
const lang = process.argv[2];
if (!['es', 'pt', 'ar'].includes(lang)) throw new Error('usage: node scripts/translate-solution-pages.mjs es|pt|ar');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function mt(text) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch('https://clients5.google.com/translate_a/t?client=dict-chrome-ex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `sl=en&tl=${lang}&q=${encodeURIComponent(text)}`,
      });
      if (r.status === 429) { await sleep(120000); continue; }
      if (r.status !== 200) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      await sleep(150);
      return (Array.isArray(j[0]) ? j[0] : j).join('');
    } catch (e) {
      if (attempt > 6) throw e;
      await sleep(4000 * (attempt + 1));
    }
  }
}

const KEEP = /\b(Gambot|WhatsApp Business API|WhatsApp Business|WhatsApp|Botomation|Meta|Google Sheets|Google Calendar|Google|CRM|API|Webhook|HTTP Request|Zapier|Make|Shopify|Wix|Excel|Facebook|Instagram|Claude|ChatGPT|SMS|PDF|QR|SIM|Gmail|Outlook|Zoom|PayPal|Stripe|Tranzila|Cardcom|Green Invoice|iCount)\b/g;
const BRAND = {
  es: [[/Gambote|Gambot[ií]n/g, 'Gambot']],
  pt: [[/Gamb[ôo]\b|Gambote/g, 'Gambot']],
  ar: [[/المناورة/g, 'Gambot'], [/غامبوت|جامبوت|غامبت/g, 'Gambot']],
};

async function tr(s) {
  const masked = s.replace(KEEP, '<span translate="no">$1</span>').replace(/\{(\w+)\}/g, '<span translate="no">{$1}</span>');
  let t = await mt(masked);
  t = t.replace(/<\/?span[^>]*>/g, '').replace(/\s+([.,;:!?])/g, (m, p) => (lang === 'ar' ? m : p));
  for (const [re, to] of BRAND[lang]) t = t.replace(re, to);
  return t.trim();
}

const file = path.join(root, 'src/lib/intlSite/solutions', `${lang}.json`);
const dict = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
const all = solutionStrings();
let n = 0;
for (const s of all) {
  if (dict[s]) continue;
  dict[s] = await tr(s);
  if (++n % 40 === 0) { fs.writeFileSync(file, `${JSON.stringify(dict, null, 1)}\n`); console.log(lang, `${n}/${all.length}`); }
}
fs.writeFileSync(file, `${JSON.stringify(dict, null, 1)}\n`);
console.log(lang, 'done, added', n, 'of', all.length);
