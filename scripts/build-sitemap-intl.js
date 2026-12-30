// Generates public/sitemap-intl.xml: the translated marketing pages (/es, /pt, /ar) with their hreflang alternates
// (English counterpart + every translation, x-default = English). Run:  node scripts/build-sitemap-intl.js
const fs = require('fs');
const path = require('path');

const ORIGIN = 'https://gambot.app';         // the international site (es / pt / ar / en pages)
const HE_ORIGIN = 'https://gambot.co.il';    // the English blog posts (shared with the Hebrew blog) stay on the main domain
const LANGS = ['es', 'pt', 'ar'];
const PAGES = ['home', 'pricing', 'about', 'contact', 'whatsapp-coexistence', 'whatsapp-message-templates', 'click-to-whatsapp-ads', 'whatsapp-api-pricing', 'integrations', 'blog'];
const LASTMOD = process.env.SITEMAP_LASTMOD || new Date().toISOString().slice(0, 10);

const en = (p) => (p === 'home' ? '/en/' : `/en/${p}/`);
const loc = (l, p) => (p === 'home' ? `/${l}/` : `/${l}/${p}/`);

const urls = [];
// translated guides: /<lang>/blog/<id>/<english-slug>/ (ids in src/lib/intlSite/blog/index.json, slugs written by scripts/translate-blog-posts.mjs)
const BLOG = path.join(__dirname, '..', 'src', 'lib', 'intlSite', 'blog');
const guides = fs.existsSync(path.join(BLOG, 'slugs.json')) ? JSON.parse(fs.readFileSync(path.join(BLOG, 'slugs.json'), 'utf8')) : [];
for (const g of guides) {
  const rel = `blog/${g.id}/${g.slug}`;
  const alts = [`    <xhtml:link rel="alternate" hreflang="en" href="${HE_ORIGIN}/blog/${g.id}/${g.slug}/"/>`]
    .concat(LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}/${l}/${rel}/"/>`))
    .concat([`    <xhtml:link rel="alternate" hreflang="x-default" href="${HE_ORIGIN}/blog/${g.id}/${g.slug}/"/>`]);
  for (const l of LANGS) urls.push(`  <url>\n    <loc>${ORIGIN}/${l}/${rel}/</loc>\n    <lastmod>${g.lastmod || LASTMOD}</lastmod>\n${alts.join('\n')}\n  </url>`);
}
for (const page of PAGES) {
  const alts = [`    <xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}${en(page)}"/>`]
    .concat(LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${loc(l, page)}"/>`))
    .concat([`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${en(page)}"/>`]);
  for (const l of LANGS) {
    urls.push(`  <url>\n    <loc>${ORIGIN}${loc(l, page)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alts.join('\n')}\n  </url>`);
  }
}

// translated solution pages: /<lang>/<slug>/ for every English solution page of src/lib/enPages.js (the English page is the root URL on the main domain)
const enPagesSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'lib', 'enPages.js'), 'utf8');
const solutionBlock = enPagesSrc.slice(enPagesSrc.indexOf('export const EN_PAGES'), enPagesSrc.indexOf('export const EN_SLUGS'));
const SOLUTIONS = [...solutionBlock.matchAll(/^  '([a-z0-9-]+)': \{/gm)].map((m) => m[1]);
for (const slug of SOLUTIONS) {
  const alts = [`    <xhtml:link rel="alternate" hreflang="en" href="${HE_ORIGIN}/${slug}/"/>`]
    .concat(LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}/${l}/${slug}/"/>`))
    .concat([`    <xhtml:link rel="alternate" hreflang="x-default" href="${HE_ORIGIN}/${slug}/"/>`]);
  for (const l of LANGS) urls.push(`  <url>\n    <loc>${ORIGIN}/${l}/${slug}/</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alts.join('\n')}\n  </url>`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(__dirname, '..', 'public', 'sitemap-intl.xml'), xml, 'utf8');
console.log(`public/sitemap-intl.xml written: ${urls.length} URLs (lastmod ${LASTMOD})`);
