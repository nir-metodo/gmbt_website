// One-off helper: splits the flat public/sitemap.xml into a sitemap index + themed sitemaps.
// Usage: node scripts/split-sitemap.js [--dry]
const fs = require('fs');
const path = require('path');

const pub = path.join(__dirname, '..', 'public');
const src = fs.readFileSync(path.join(pub, 'sitemap.xml'), 'utf8');
const dry = process.argv.includes('--dry');

const noComments = src.replace(/<!--[\s\S]*?-->/g, '');
const blocks = noComments.match(/<url>[\s\S]*?<\/url>/g) || [];

const bucketOf = (loc) => {
  const p = decodeURI(loc.replace('https://gambot.co.il', ''));
  if (/^\/(blog|בלוג)(\/|$)/i.test(p)) return 'blog';
  if (/^\/guides?(\/|$)/i.test(p)) return 'guides';
  if (/^\/(developers|whatsapp-mcp|whatsapp-api|api-docs|docs)(\/|$)/i.test(p)) return 'developers';
  return 'pages';
};

const buckets = { pages: [], blog: [], guides: [], developers: [] };
const seen = new Set();
for (const b of blocks) {
  const loc = (b.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  if (!loc || seen.has(loc)) continue;
  seen.add(loc);
  buckets[bucketOf(loc)].push(b.trim());
}

const files = {
  pages: 'sitemap-pages.xml',
  blog: 'sitemap-blog.xml',
  guides: 'sitemap-guides.xml',
  developers: 'sitemap-developers.xml',
};

for (const k of Object.keys(buckets)) console.log(`${files[k]}: ${buckets[k].length}`);
console.log('total', blocks.length, 'unique', seen.size);
if (dry) {
  for (const k of Object.keys(buckets)) console.log('\n#', k, '\n' + buckets[k].map((b) => decodeURI(b.match(/<loc>([^<]+)</)[1].replace('https://gambot.co.il', ''))).join('\n'));
  process.exit(0);
}

const head = '<?xml version="1.0" encoding="UTF-8"?>\n';
const today = new Date().toISOString().slice(0, 10);
for (const k of Object.keys(buckets)) {
  const body = buckets[k].map((b) => '  ' + b.replace(/\n/g, '\n  ')).join('\n');
  fs.writeFileSync(
    path.join(pub, files[k]),
    head + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + body + '\n</urlset>\n',
    'utf8'
  );
}
const entries = [...Object.values(files), 'video-sitemap.xml']
  .map((f) => `  <sitemap>\n    <loc>https://gambot.co.il/${f}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`)
  .join('\n');
fs.writeFileSync(
  path.join(pub, 'sitemap.xml'),
  head + '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</sitemapindex>\n',
  'utf8'
);
console.log('written');

