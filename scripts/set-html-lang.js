// After `next build` (postbuild): English-authored pages are exported with the site-wide <html lang="he" dir="rtl">, because
// the root layout is shared by every route. Crawlers that do not run JavaScript (and some social/AI fetchers) therefore see
// "Hebrew, right-to-left" on an English page. This rewrites ONLY the opening tag of those pages to lang="en" dir="ltr".
//
// Which pages (kept in sync with src/lib/globalEnPaths.js, parsed from that file so there is one list):
//   - everything under /en/**                                   (the new English site)
//   - the English MCP/API cluster (GLOBAL_EN_SSR_SEGMENTS, e.g. /whatsapp-mcp/**)
//   - the English alias pages (EN_ALIAS_SEGMENTS, e.g. /whatsapp-chatbot/)
//   - English pages published as /<something>/en/               (privacy, terms, Muse ... : exactly two segments, the second is "en")
//   - the English campaign pages (EN_CAMPAIGN_SEGMENTS) and English blog posts (/blog/<id>/<latin-slug>/)
//   - the translated marketing site /es/**, /pt/**, /ar/**      (INTL_SEGMENTS; lang=<code>, dir=rtl for Arabic)
// Hebrew pages and every other file (including the bilingual /developers/) are never touched.
//
// Fail-safe by design: any problem only logs a warning and exits 0 (the pages simply keep lang="he", the status quo), so this
// step can never break the owner's build. scripts/regression/check-chrome.js verifies the result.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const HE_TAG = '<html lang="he" dir="rtl"';
const EN_TAG = '<html lang="en" dir="ltr"';

function parseArray(src, name) {
  const m = src.match(new RegExp('export const ' + name + ' = \\[([\\s\\S]*?)\\];'));
  if (!m) return null;
  return [...m[1].matchAll(/'([^']+)'|"([^"]+)"/g)].map((x) => x[1] || x[2]);
}

function listIndexHtml(dir) {
  const files = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (e.name === '_next' || e.name === '__shell') continue; walk(p); }
      else if (e.name === 'index.html') files.push(p);
    }
  })(dir);
  return files;
}

function main() {
  try {
    if (!fs.existsSync(path.join(OUT, 'index.html'))) { console.warn('[set-html-lang] out/ not found - skipped'); return; }
    const src = fs.readFileSync(path.join(ROOT, 'src', 'lib', 'globalEnPaths.js'), 'utf8');
    const alias = parseArray(src, 'EN_ALIAS_SEGMENTS');
    if (!alias || alias.length < 20) { console.warn('[set-html-lang] EN_ALIAS_SEGMENTS not found in globalEnPaths.js - skipped (pages keep lang="he")'); return; }
    const aliasSet = new Set([...alias, ...(parseArray(src, 'GLOBAL_EN_SSR_SEGMENTS') || []), ...(parseArray(src, 'EN_CAMPAIGN_SEGMENTS') || [])]);
    // Translated marketing site: /es/**, /pt/**, /ar/** (INTL_SEGMENTS in globalEnPaths.js) -> lang=<code>, dir=rtl for Arabic.
    const intl = parseArray(src, 'INTL_SEGMENTS') || [];
    const intlSet = new Set(intl);
    let changed = 0;
    let already = 0;
    const touched = [];
    for (const file of listIndexHtml(OUT)) {
      const rel = path.relative(OUT, file).replace(/\\/g, '/');
      const segs = rel.split('/').slice(0, -1); // directory segments of <dir>/index.html
      if (!segs.length) continue;
      let seg0 = segs[0];
      try { seg0 = decodeURIComponent(seg0); } catch { /* keep raw */ }
      const isIntl = intlSet.has(seg0);
      const english = seg0 === 'en' || aliasSet.has(seg0) || (segs.length === 2 && segs[1] === 'en')
        || (seg0 === 'blog' && segs.length === 3 && /^[\x21-\x7e]+$/.test(decodeURIComponent(segs[2])));
      if (!english && !isIntl) continue;
      const targetTag = isIntl ? `<html lang="${seg0}" dir="${seg0 === 'ar' ? 'rtl' : 'ltr'}"` : EN_TAG;
      const html = fs.readFileSync(file, 'utf8');
      if (html.includes(targetTag)) { already++; continue; }
      const i = html.indexOf(HE_TAG);
      if (i < 0 || i > 40) { console.warn(`[set-html-lang] unexpected <html> tag in ${rel} - left unchanged`); continue; }
      fs.writeFileSync(file, html.slice(0, i) + targetTag + html.slice(i + HE_TAG.length), 'utf8');
      changed++;
      touched.push('/' + segs.join('/') + '/');
    }
    console.log(`[set-html-lang] <html lang="en" dir="ltr"> set on ${changed} page(s)${already ? `, ${already} already English` : ''}`);
    if (process.env.SET_HTML_LANG_VERBOSE) console.log(touched.join('\n'));
  } catch (err) {
    console.warn('[set-html-lang] skipped (non-fatal):', err && err.message);
  }
}

main();
