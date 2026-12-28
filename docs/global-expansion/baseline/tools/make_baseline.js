'use strict';
// Compact, diff-able baseline of every page in the last static export + the redirect table of firebase.json.
// Used by ISRAEL_REGRESSION_CHECKLIST.md: after any international change, the Hebrew pages must still match this baseline.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const hdec = (s) => (typeof s === 'string' ? s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>') : s);
const inv = require('./inventory_out.json').map((x) => ({ ...x, title: hdec(x.title), description: hdec(x.description), h1: (x.h1 || []).map(hdec) }));
const OUT = 'c:/Users/NirSegas/source/repos/gambot/gmbt_website/out';
const { parseHtml } = require('./parse');

const sha = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 16);
const text = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const toRoute = (href) => { try { return decodeURIComponent(new URL(href, 'https://gambot.co.il').pathname); } catch { return href; } };

const pages = {};
for (const x of inv) {
  const file = path.join(OUT, x.file);
  const html = fs.readFileSync(file, 'utf8');
  const main = (html.match(/<main[\s\S]*?<\/main>/i) || [''])[0];
  const head = (html.match(/<head>([\s\S]*?)<\/head>/i) || [, ''])[1];
  const ld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => sha(m[1]));
  pages[x.route] = {
    title: x.title,
    description: x.description,
    h1: x.h1,
    canonical: x.canonical ? toRoute(x.canonical) : null,
    robots: x.robots,
    hreflang: Object.fromEntries(x.alternates.map((a) => [a.lang, toRoute(a.href)])),
    ogLocale: x.ogLocale,
    ldTypes: x.ldTypes,
    ldSha: ld,
    mainWords: x.mainWords,
    mainTextSha: main ? sha(text(main)) : null,
    headSha: sha(head.replace(/\/_next\/static\/[^"']+/g, '')), // build hashes stripped
  };
}
const fb = JSON.parse(fs.readFileSync('c:/Users/NirSegas/source/repos/gambot/gmbt_website/firebase.json', 'utf8'));
const redirects = (fb.hosting.redirects || []).map((r) => ({ source: r.source || r.regex, destination: r.destination, type: r.type }));
const dir = 'c:/Users/NirSegas/source/repos/gambot/gmbt_website/docs/global-expansion/baseline';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(dir + '/pages-baseline-2026-12-28.json', JSON.stringify({ generatedAt: '2026-12-28', source: 'gmbt_website/out (last static export) == live gambot.co.il', pageCount: Object.keys(pages).length, pages }, null, 0));
fs.writeFileSync(dir + '/firebase-redirects-baseline-2026-12-28.json', JSON.stringify({ generatedAt: '2026-12-28', count: redirects.length, redirects }, null, 1));
console.log('pages', Object.keys(pages).length, 'redirects', redirects.length);
console.log('baseline size KB', Math.round(fs.statSync(dir + '/pages-baseline-2026-12-28.json').size / 1024));
