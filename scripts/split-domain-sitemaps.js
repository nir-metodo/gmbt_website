// Keeps the sitemaps separated by domain: English URLs that are listed in a gambot.co.il sitemap move to
// public/sitemap-en-pages.xml (gambot.app), and hreflang "en" / "x-default" alternates follow them.
// Safe to run again.  node scripts/split-domain-sitemaps.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const HE = 'https://gambot.co.il';
const INTL = 'https://gambot.app';
const OUT = path.join(ROOT, 'public', 'sitemap-en-pages.xml');

const src = fs.readFileSync(path.join(ROOT, 'src', 'lib', 'globalEnPaths.js'), 'utf8');
const list = (name) => [...src.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\];`))[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
const EN_SEGMENTS = new Set([...list('GLOBAL_EN_SSR_SEGMENTS'), ...list('EN_ALIAS_SEGMENTS'), ...list('EN_CAMPAIGN_SEGMENTS')]);

function isEnglishUrl(url) {
  const segs = new URL(url).pathname.split('/').filter(Boolean); // stays percent-encoded: Hebrew segments contain "%"
  if (!segs.length) return false;
  if (segs[0] === 'en' || EN_SEGMENTS.has(segs[0])) return true;
  if (segs.length === 2 && segs[1] === 'en') return true;
  return segs.length === 3 && segs[0] === 'blog' && !segs[2].includes('%');
}
const toIntl = (xml) => xml.replace(/https:\/\/gambot\.co\.il\/[^"<\s]*/g, (u) => (isEnglishUrl(u) ? INTL + u.slice(HE.length) : u));

const moved = new Map();
const keep = (block) => { moved.set(block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)[1], block.trim()); };
if (fs.existsSync(OUT)) (fs.readFileSync(OUT, 'utf8').match(/<url>[\s\S]*?<\/url>/g) || []).forEach(keep);

for (const file of ['sitemap-pages.xml', 'sitemap-blog.xml', 'sitemap-guides.xml', 'sitemap-developers.xml']) {
  const p = path.join(ROOT, 'public', file);
  const xml = fs.readFileSync(p, 'utf8').replace(/[ \t]*<url>[\s\S]*?<\/url>\r?\n?/g, (block) => {
    const loc = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)[1];
    if (isEnglishUrl(loc)) { keep(toIntl(block)); return ''; }
    return toIntl(block);
  });
  fs.writeFileSync(p, xml, 'utf8');
}
fs.writeFileSync(OUT, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  ${[...moved.values()].join('\n  ')}\n</urlset>\n`, 'utf8');
console.log(`public/sitemap-en-pages.xml: ${moved.size} URLs`);
