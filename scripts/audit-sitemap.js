// Audit: which built pages (out/**/index.html) are missing from the sitemaps. Usage: node scripts/audit-sitemap.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'out');
const pub = path.join(root, 'public');

const locs = new Set();
for (const f of ['sitemap-pages.xml', 'sitemap-blog.xml', 'sitemap-guides.xml', 'sitemap-developers.xml']) {
  const x = fs.readFileSync(path.join(pub, f), 'utf8');
  (x.match(/<loc>[^<]+<\/loc>/g) || []).forEach((l) => {
    const p = decodeURI(l.replace(/<\/?loc>/g, '').replace('https://gambot.co.il', ''));
    locs.add(p.replace(/\/+$/, '') || '/');
  });
}

const pages = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name === '_next') continue; walk(full); }
    else if (e.name.endsWith('.html')) pages.push(full);
  }
};
walk(out);

const missing = [];
for (const f of pages) {
  const rel = '/' + path.relative(out, f).replace(/\\/g, '/');
  let url = rel.replace(/\/index\.html$/, '').replace(/\.html$/, '') || '/';
  if (url === '/index') url = '/';
  const html = fs.readFileSync(f, 'utf8');
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  const canonPath = canonical ? decodeURI(canonical.replace('https://gambot.co.il', '')).replace(/\/+$/, '') || '/' : '';
  const inMap = locs.has(url) || (canonPath && locs.has(canonPath));
  if (!inMap) missing.push({ url, robots, canonical: canonPath });
}
console.log('built html:', pages.length, ' sitemap urls:', locs.size);
console.log('NOT in sitemap:', missing.length);
missing.sort((a, b) => a.url.localeCompare(b.url)).forEach((m) => console.log((/noindex/i.test(m.robots) ? '[noindex] ' : '[INDEXABLE] ') + m.url + (m.canonical && m.canonical !== m.url ? '  canon=' + m.canonical : '')));
