/**
 * Machine-translates the English text of the guides listed in src/lib/enSite/blog.js (FEATURED_POST_IDS) into es / pt / ar and writes
 * src/lib/intlSite/blog/<lang>.json (+ index.json with the list of translated post ids).
 *
 *   node scripts/translate-blog-posts.mjs [lang ...]        (default: es pt ar; already translated posts are kept)
 *   FORCE=1 node scripts/translate-blog-posts.mjs es        (translate again)
 *
 * It uses a free web endpoint, so it is slow and can be rate limited (it waits and retries). The output is a first draft: have a native
 * speaker read the guides before you rely on them for SEO. A post is translated block by block (paragraph, list item, table cell ...);
 * tags, links and inline styles are kept exactly as in the English post.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src', 'lib', 'intlSite', 'blog');
const { default: posts } = await import(pathToFileURL(path.join(root, 'src', 'lib', 'posts.js')).href);
const { FEATURED_POST_IDS: FEATURED } = await import(pathToFileURL(path.join(root, 'src', 'lib', 'enSite', 'blog.js')).href);

// Not translated on purpose: Israeli law (37 spam law, 45 Amendment 13), Israeli telephony (52 PBX) and the Israel-only one-time
// broadcast service (49, 55 - priced per recipient in Israel). Everything else is translated.
const SKIP = new Set([37, 45, 49, 52, 55]);
const FEATURED_POST_IDS = [...FEATURED, ...posts.map((p) => p.id).filter((id) => !FEATURED.includes(id) && !SKIP.has(id)).sort((a, b) => a - b)];

// Shekel prices of Gambot Israel -> US dollars at the rate the site already uses (ILS / 3.5: 179 -> $51, 359 -> $103, 645 -> $184).
const ILS_PER_USD = 3.5;
const API_USD = { '08': '$0.02', '04': '$0.01', '02': '$0.005', '01': '$0.0025', '005': '$0.00125' };
function usd(n) {
  const v = n / ILS_PER_USD;
  if (v >= 10) return `$${Math.round(v).toLocaleString('en-US')}`;
  if (v >= 1) return `$${v.toFixed(2).replace(/\.00$/, '')}`;
  return `$${v.toFixed(3)}`;
}
function usdify(s) {
  if (!s) return s;
  return s
    .replace(/<div[^>]*>\s*(?:\u{1F4A1}\s*)?<strong>Israel only:[\s\S]*?<\/div>/u, '<div style="background:#f0fdf4;border-inline-start:4px solid #128C7E;border-radius:8px;padding:14px 18px;margin:0 0 26px;font-size:0.95rem;color:#14532d;">\u{1F4A1} <strong>Prices in US dollars:</strong> the amounts in this article are converted from the Gambot Israel price list at 3.5 shekels to the dollar and are indicative. See the <a href="/en/pricing/">pricing page</a> for the plan prices.</div>')
    // API/MCP credits are billed to a dollar account at their own rates (ApiCreditRules), not ILS / 3.5
    .replace(/\u20aa0\.(08|04|02|01|005)(?!\d)/g, (m, d) => API_USD[d])
    .replace(/\u20aa220(?!\d)/g, '$55').replace(/\u20aa48(?!\d)/g, '$12').replace(/\u20aa400(?=[^0-9]{0,40}cap)/g, '$100')
    .replace(/\u20aa\s?(\d[\d,]*(?:\.\d+)?)/g, (_, n) => usd(Number(n.replace(/,/g, ''))))
    .replace(/\(Israel only: /g, '(')
    .replace(/ ?\(Israel only\)/g, '')
    .replace(/Israel only: /g, '');
}

// apply the dollar conversion to every English field that is translated
for (const p of posts) {
  if (p.content && p.content.en) p.content.en = usdify(p.content.en);
  for (const k of ['title', 'description', 'seoTitle', 'metaDescription']) if (p[k] && p[k].en) p[k].en = usdify(p[k].en);
  if (p.faq && p.faq.en) p.faq.en = p.faq.en.map((f) => ({ ...f, q: usdify(f.q || f.question), a: usdify(f.a || f.answer) }));
}

const LANGS =  process.argv.slice(2).length ? process.argv.slice(2) : ['es', 'pt', 'ar'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cache = new Map();

async function mt(tl, text) {
  const key = `${tl}\u0000${text}`;
  if (cache.has(key)) return cache.get(key);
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
      const out = (Array.isArray(j[0]) ? j[0] : j).join('');
      cache.set(key, out);
      await sleep(300);
      return out;
    } catch (e) {
      if (attempt > 6) throw e;
      await sleep(4000 * (attempt + 1));
    }
  }
}

/** Glossary fixes for the machine output: Meta's "Utility" category and the brand name. */
function fix(lang, s) {
  let t = s.replace(/Gambote|Gambot[ií]n/g, 'Gambot');
  if (lang === 'es') t = t.replace(/servicios públicos|servicio público/gi, 'utilidad').replace(/Utilice/g, 'Usa').replace(/Comience/g, 'Empieza');
  if (lang === 'pt') t = t.replace(/\bde utilitári[oa]s?/g, 'de utilidade').replace(/utilitári[oa]s?/g, 'de utilidade');
  if (lang === 'ar') t = t.replace(/الأدوات المساعدة/g, 'الخدمات').replace(/أداة مساعدة/g, 'الخدمات');
  return t;
}

const BLOCK = 'p|li|td|th|h[1-6]|summary|figcaption|blockquote|div|span|dt|dd|caption';
const NESTED = 'p|li|td|th|h[1-6]|ul|ol|table|thead|tbody|tr|div|section|blockquote|details|summary|dl|dt|dd|caption';
const LEAF = new RegExp(`<(${BLOCK})\\b([^>]*)>((?:(?!<\\/?(?:${NESTED})\\b)[\\s\\S])*?)<\\/\\1>`, 'gi');

async function translateHtml(lang, html) {
  const found = [];
  html.replace(LEAF, (m, tag, attrs, inner, offset) => { found.push({ m, tag, attrs, inner, offset }); return m; });
  let out = '';
  let last = 0;
  for (const f of found) {
    out += html.slice(last, f.offset);
    last = f.offset + f.m.length;
    if (!/[A-Za-z]{2,}/.test(f.inner.replace(/<[^>]*>/g, ''))) { out += f.m; continue; }
    // inline style attributes are masked (shorter request, nothing to translate in them)
    const styles = [];
    const masked = f.inner.replace(/style="[^"]*"/g, (s) => { styles.push(s); return `style="@${styles.length - 1}"`; });
    let t = await mt(lang, masked);
    t = t.replace(/style="@(\d+)"/g, (_, i) => styles[Number(i)] || '');
    out += `<${f.tag}${f.attrs}>${fix(lang, t)}</${f.tag}>`;
  }
  return out + html.slice(last);
}

const text = async (lang, s) => (s ? fix(lang, await mt(lang, s)) : s);

for (const lang of LANGS) {
  const file = path.join(outDir, `${lang}.json`);
  fs.mkdirSync(outDir, { recursive: true });
  const data = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  for (const id of FEATURED_POST_IDS) {
    if (data[id] && !process.env.FORCE) continue;
    const p = posts.find((x) => x.id === id);
    const faqEn = (p.faq && p.faq.en) || [];
    const entry = {
      title: await text(lang, p.title.en),
      description: await text(lang, p.description.en),
      seoTitle: await text(lang, p.seoTitle && p.seoTitle.en),
      metaDescription: await text(lang, p.metaDescription && p.metaDescription.en),
      keywords: [],
      category: typeof p.category === 'string' ? await text(lang, p.category) : p.category && p.category.en ? await text(lang, p.category.en) : '',
      faq: [],
      content: '',
    };
    for (const k of (p.keywords && p.keywords.en) || []) entry.keywords.push(await text(lang, k));
    for (const f of faqEn) entry.faq.push({ q: await text(lang, f.q || f.question), a: await text(lang, f.a || f.answer) });
    entry.content = await translateHtml(lang, p.content.en);
    data[id] = entry;
    fs.writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`);
    console.log(lang, 'post', id, 'done');
  }
}

// the translated pages use the English slug of each post (computed at build time by getSeoUrl)
fs.writeFileSync(path.join(outDir, 'index.json'), `${JSON.stringify({ ids: FEATURED_POST_IDS }, null, 1)}\n`);
const { getSeoUrl } = await import(pathToFileURL(path.join(root, 'src', 'lib', 'posts.js')).href);
fs.writeFileSync(path.join(outDir, 'slugs.json'), `${JSON.stringify(FEATURED_POST_IDS.map((id) => { const p = posts.find((x) => x.id === id); return { id, slug: getSeoUrl(p.title.en), lastmod: String(p.modifiedDate || p.publishedDate || '').slice(0, 10) }; }), null, 1)}\n`);
console.log('done');
