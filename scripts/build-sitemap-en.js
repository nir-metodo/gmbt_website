'use strict';
// Builds public/sitemap-en.xml from the English-site registry (src/lib/enSite/pages.json): every page that is
// live + indexable + inSitemap, nothing else. The file is NOT listed in public/sitemap.xml (the Hebrew index stays as it is);
// robots.txt declares it, and it is submitted separately in Search Console so the English site can be read on its own.
//   node scripts/build-sitemap-en.js            -> prints what would be written, exits 1 when public/sitemap-en.xml differs
//   node scripts/build-sitemap-en.js --write    -> writes public/sitemap-en.xml
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const REGISTRY = path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json');
const OUT = path.join(ROOT, 'public', 'sitemap-en.xml');

function build() {
  const reg = JSON.parse(fs.readFileSync(REGISTRY, 'utf8').replace(/^\uFEFF/, ''));
  const pages = reg.pages.filter((p) => p.live && p.indexable && p.inSitemap);
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];
  for (const p of pages) {
    lines.push('  <url>');
    lines.push(`    <loc>${p.path.startsWith('/en/') || p.path === '/en' ? 'https://gambot.app' : reg.origin}${p.path}</loc>`);
    lines.push(`    <lastmod>${p.lastmod}</lastmod>`);
    lines.push('  </url>');
  }
  lines.push('</urlset>', '');
  return { xml: lines.join('\n'), count: pages.length };
}

const { xml, count } = build();
if (process.argv.includes('--write')) {
  fs.writeFileSync(OUT, xml, 'utf8');
  console.log(`wrote ${path.relative(ROOT, OUT)} (${count} URLs)`);
} else {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : null;
  if (current === xml) { console.log(`public/sitemap-en.xml is up to date (${count} URLs)`); } else {
    console.log(`public/sitemap-en.xml is ${current === null ? 'missing' : 'out of date'} (${count} URLs expected). Run with --write.`);
    process.exit(1);
  }
}
