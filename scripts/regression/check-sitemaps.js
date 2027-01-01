'use strict';
// Sitemap hygiene (works from public/*.xml + the baseline route set; no build needed). Every <loc> must be an absolute
// https://gambot.co.il URL with the canonical trailing slash, must point to a page that exists (baseline v2 routes or a live
// /en/ page from the registry), must be indexable and self-canonical, and appear once per file. With --out it also checks
// the freshly built export instead of the baseline.
//   node scripts/regression/check-sitemaps.js [--out out] [--verbose]
const fs = require('fs');
const path = require('path');
const { ROOT, BASELINE_DIR, Report, readText, readJson, parseArgs, exists } = require('./lib/util');
const { loadOut } = require('./lib/out');

const SITE = 'https://gambot.co.il';
const INTL_SITE = 'https://gambot.app';
const siteOf = (file) => (/^sitemap-(en|en-pages|intl)\.xml$/.test(file) ? INTL_SITE : SITE);
const PUBLIC = path.join(ROOT, 'public');
// Hygiene defects that existed BEFORE Phase 1 and are consciously left for Phase 2 (reported as warnings, not failures):
// /אודות/ is listed in sitemap-pages.xml although its canonical is /about/ (GSC_INDEXING_CHECKLIST.md: 23 of 274 pages not indexable).
const KNOWN_PREEXISTING = new Set(['https://gambot.co.il/%D7%90%D7%95%D7%93%D7%95%D7%AA/']);

function locs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s][^<]*?)\s*<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
}
function decPath(u) {
  try { return decodeURIComponent(new URL(u).pathname); } catch { return null; }
}

function loadRegistry() {
  const p = path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json');
  return exists(p) ? readJson(p) : { pages: [] };
}

function main() {
  const args = parseArgs();
  const rep = new Report('check-sitemaps', { verbose: !!args.verbose });
  // route facts source
  let routes;
  if (args.out) {
    routes = new Map([...loadOut(path.resolve(args.out)).entries()].map(([r, e]) => [r, { robots: e.facts.robots, canonical: e.facts.canonical }]));
  } else {
    const base = readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json'));
    routes = new Map(Object.entries(base.pages).map(([r, p]) => [r, { robots: p.robots, canonical: p.canonical }]));
  }
  const reg = loadRegistry();
  const regLive = new Map((reg.pages || []).filter((p) => p.live).map((p) => [p.path, p]));

  const files = fs.readdirSync(PUBLIC).filter((f) => /^(sitemap.*|video-sitemap)\.xml$/.test(f)).sort();
  const index = readText(path.join(PUBLIC, 'sitemap.xml'));
  const indexed = locs(index).map((u) => u.replace(SITE + '/', ''));
  for (const f of indexed) rep.check(files.includes(f), `index entry exists: ${f}`, `sitemap.xml lists a missing file: ${f}`);

  const seenAcross = new Map();
  for (const f of files) {
    if (f === 'sitemap.xml') continue;
    const xml = readText(path.join(PUBLIC, f));
    const list = locs(xml);
    const set = new Set();
    rep.check(list.length <= 50000, `${f}: ${list.length} URLs (<=50k)`, `${f}: too many URLs`);
    for (const u of list) {
      if (u.startsWith(siteOf(f) + '/') === false) { rep.fail(`${f}: not on the site origin: ${u}`); continue; }
      if (set.has(u)) { rep.fail(`${f}: duplicate <loc> ${u}`); continue; }
      set.add(u);
      seenAcross.set(u, (seenAcross.get(u) || []).concat(f));
      const p = decPath(u);
      if (f === 'video-sitemap.xml' && /\.(mp4|jpg|png|webp)$/i.test(p)) continue;
      const hasSlash = p.endsWith('/') || /\.[a-z0-9]+$/i.test(p);
      if (!hasSlash) { rep.fail(`${f}: missing canonical trailing slash: ${u}`); continue; }
      const page = routes.get(p) || (exists(path.join(ROOT, 'src', 'app', p, 'page.js')) ? {} : undefined); // a page newer than the baseline
      const reg1 = regLive.get(p);
      if (!page && !reg1) { rep.fail(`${f}: points to a page that does not exist (would 404): ${u}`); continue; }
      const robots = page ? page.robots : (reg1.indexable ? 'index, follow' : 'noindex');
      const canon = page ? page.canonical : p;
      if (/noindex/i.test(robots || '')) { rep.fail(`${f}: noindex page listed: ${u}`); continue; }
      if (canon && canon !== p) {
        if (KNOWN_PREEXISTING.has(u)) rep.warn(`${f}: known pre-Phase-1 defect (canonical=${canon}): ${p}`);
        else rep.fail(`${f}: URL is not its own canonical (canonical=${canon}): ${u}`);
        continue;
      }
      rep.pass(`${f}: ${p}`);
    }
  }
  // /en/ sitemap must be exactly the registry's inSitemap set
  const enPath = path.join(PUBLIC, 'sitemap-en.xml');
  if (exists(enPath)) {
    const inEn = new Set(locs(readText(enPath)).map(decPath));
    const want = new Set((reg.pages || []).filter((p) => p.live && p.indexable && p.inSitemap).map((p) => p.path));
    for (const w of want) rep.check(inEn.has(w), `sitemap-en.xml has ${w}`, `sitemap-en.xml is missing registry page ${w}`);
    for (const g of inEn) rep.check(want.has(g), `sitemap-en.xml entry is registered: ${g}`, `sitemap-en.xml lists an unregistered / not-live page: ${g}`);
    rep.check(indexed.includes('sitemap-en.xml') === false, 'sitemap.xml (index) does NOT list sitemap-en.xml (kept separate in GSC, robots.txt only)', 'sitemap.xml must stay unchanged in Phase 1');
    const robots = readText(path.join(PUBLIC, 'robots.txt'));
    rep.check(/^Sitemap:\s*https:\/\/gambot\.app\/sitemap-en\.xml\s*$/m.test(robots), 'robots.txt declares sitemap-en.xml', 'robots.txt lacks the sitemap-en.xml line');
  }
  process.exit(rep.finish());
}
main();
