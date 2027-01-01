'use strict';
// Header / footer guard.
//  Tier 1 (source, no build): which pages switch to the English header + footer, that the Hebrew site and the MCP/API cluster
//  do NOT, that the shared head script array is untouched, and that every link the English chrome can show resolves.
//  Tier 2 (--out <export>): the exported English-chrome pages have English-only nav/footer text, every link resolves in the
//  export, <html lang/dir> are right, and the Hebrew pages keep their baseline navSha / footerSha / htmlLang / htmlDir.
//   node scripts/regression/check-chrome.js [--out out] [--list]
const path = require('path');
const { ROOT, BASELINE_DIR, Report, readJson, parseArgs, exists } = require('./lib/util');
const { scanText } = require('./lib/claims');

const paths = require(path.join(ROOT, 'src', 'lib', 'globalEnPaths.js'));
const navData = require(path.join(ROOT, 'src', 'components', 'Navbar', 'navEn.data.js'));

// Frozen copy of GLOBAL_EN_SSR_SEGMENTS at b829dbb. It is inlined into the <head> script of EVERY page (layout.js), so a change
// here would change the head of every Hebrew page.
const FROZEN_SSR_SEGMENTS = ['whatsapp-mcp', 'whatsapp-mcp-vs-whatsapp-web', 'whatsapp-api', 'whatsapp-api-for-ai-agents', 'whatsapp-api-for-developers', 'whatsapp-api-vs-meta-cloud-api', 'whatsapp-business-api', 'whatsapp-cloud-api'];
const ALLOWED_NON_EN = new Set(['/login/', '/OnboardingProcess/', '/data-deletion/', '/developers/', '/TermOfUse/en/', '/TermOfPayments/en/', '/privacy/en/']);

const norm = (href) => {
  let p = href.split(/[?#]/)[0];
  try { p = decodeURIComponent(p); } catch { /* keep */ }
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return p;
};

async function main() {
  const args = parseArgs();
  const rep = new Report('check-chrome');
  const base = readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json'));
  const reg = readJson(path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json'));
  const regPaths = new Set(reg.pages.map((p) => p.path));
  const regLive = new Set(reg.pages.filter((p) => p.live).map((p) => p.path));

  // ---- Tier 1.A: the shared head script array is untouched
  rep.check(JSON.stringify(paths.GLOBAL_EN_SSR_SEGMENTS) === JSON.stringify(FROZEN_SSR_SEGMENTS), 'GLOBAL_EN_SSR_SEGMENTS is unchanged (head of every page)', 'GLOBAL_EN_SSR_SEGMENTS changed: the <head> of every Hebrew page would change');

  // ---- Tier 1.B: classification of every baseline route
  const english = [];
  for (const [route, page] of Object.entries(base.pages)) {
    const eng = paths.isEnglishChromePath(route);
    if (eng && !paths.isEnglishBlogPath(route)) english.push(route); // English blog posts are English by design
    const first = paths.pathSegments(route)[0] || '';
    if (paths.isEnglishBlogPath(route)) continue;
    if (/[^\x00-\x7F]/.test(first) || route === '/') rep.check(!eng, `Hebrew/home route keeps the Hebrew chrome: ${route}`, `Hebrew route would switch to the English chrome: ${route}`);
    if (paths.GLOBAL_EN_SSR_SEGMENTS.includes(first) && !paths.EN_ALIAS_SEGMENTS.includes(first)) rep.check(!eng, `MCP/API cluster keeps its chrome: ${route}`, `MCP/API cluster page would switch chrome: ${route}`);
    if (page.ogLocale === 'he_IL' && !/\/en\/$/.test(route)) rep.check(!eng, `he_IL page keeps the Hebrew chrome: ${route}`, `he_IL page would switch to the English chrome: ${route}`);
  }
  if (args.list) english.forEach((r) => console.log(r));
  const aliasPages = english.filter((r) => !/\/en\/$/.test(r));
  rep.info(`${english.length} existing pages switch to the English chrome (${aliasPages.length} alias pages, ${english.length - aliasPages.length} /<section>/en/ documents)`);
  const expected = new Set([...paths.EN_ALIAS_SEGMENTS.map((s) => `/${s}/`)]);
  for (const r of aliasPages) rep.check(expected.has(r), `alias page ${r} is on the alias list`, `unexpected page switches chrome: ${r}`);

  // ---- Tier 1.B2: expected-changes.json declares exactly the pages that switch chrome (so compare-baseline can never tolerate a Hebrew page)
  const policy = readJson(path.join(__dirname, 'expected-changes.json'));
  const CHROME_FIELDS = new Set(['htmlLang', 'htmlDir', 'navSha', 'footerSha', 'chromeSha']);
  const chromeEntries = (policy.changes || []).filter((c) => (c.fields || []).some((f) => CHROME_FIELDS.has(f)));
  const contentEntries = (policy.changes || []).filter((c) => !chromeEntries.includes(c));
  const declared = new Set();
  for (const c of chromeEntries) for (const r of c.routes || []) declared.add(r);
  for (const r of english) rep.check(declared.has(r), `expected-changes.json declares the chrome change of ${r}`, `expected-changes.json does not declare ${r}, which switches chrome`);
  for (const r of declared) rep.check(english.includes(r), `declared page ${r} really switches chrome`, `expected-changes.json tolerates changes on ${r}, which does not switch chrome`);
  rep.check((policy.changes || []).every((c) => !c.routePattern), 'expected-changes.json uses explicit routes only (no pattern that could cover a Hebrew page)', 'expected-changes.json has a routePattern entry: use explicit routes');
  // Content entries (the CS-C4 international block, the X3 wording / price correction): explicit routes of existing pages; main-text
  // fields, JSON-LD and - on at most 5 routes - the meta description and the <head> tags derived from it or from a gained header (headCoreSha:
  // the <head> without the build's asset tags); the title only on ONE explicitly named page (the owner's "Israel only" tag on a shekel price);
  // never h1 / canonical / hreflang / robots / chrome.
  // A cap on how much text may be added (and removed).
  const BODY_FIELDS = new Set(['mainWords', 'mainTextSha', 'ldSha', 'description', 'metaSha', 'headCoreSha', 'title']);
  for (const c of contentEntries) {
    rep.check(Array.isArray(c.routes) && c.routes.length > 0 && (c.fields || []).length > 0 && c.fields.every((f) => BODY_FIELDS.has(f)), `expected-changes entry "${c.id}" tolerates main-text / JSON-LD / description fields on explicit routes only`, `expected-changes entry "${c.id}" tolerates more than main-text / JSON-LD / description fields (or has no explicit routes)`);
    if (c.fields.includes('mainWords')) rep.check(Number.isInteger(c.maxWordsAdded) && c.maxWordsAdded > 0, `expected-changes entry "${c.id}" caps the words it may add (${c.maxWordsAdded})`, `expected-changes entry "${c.id}" has no maxWordsAdded cap`);
    if (c.maxWordsRemoved !== undefined) rep.check(Number.isInteger(c.maxWordsRemoved) && c.maxWordsRemoved >= 0, `expected-changes entry "${c.id}" caps the words it may remove (${c.maxWordsRemoved})`, `expected-changes entry "${c.id}" has an invalid maxWordsRemoved`);
    if (c.fields.some((f) => f === 'description' || f === 'metaSha')) rep.check(c.routes.length <= 5, `expected-changes entry "${c.id}" changes the meta description of at most 5 pages (${c.routes.length})`, `expected-changes entry "${c.id}" changes the meta description of ${c.routes.length} pages (max 5)`);
    if (c.fields.includes('title')) rep.check(c.routes.length === 1, `expected-changes entry "${c.id}" changes the title of exactly one page`, `expected-changes entry "${c.id}" changes the title of ${c.routes.length} pages (exactly one is allowed)`);
    if (c.fields.includes('headCoreSha')) rep.check(c.routes.length <= 5, `expected-changes entry "${c.id}" changes the <head> of at most 5 pages (${c.routes.length})`, `expected-changes entry "${c.id}" changes the <head> of ${c.routes.length} pages (max 5)`);
    for (const r of c.routes || []) rep.check(Boolean(base.pages[r]), `"${c.id}" route ${r} is an existing page`, `"${c.id}" route ${r} is not in the baseline`);
  }

  // ---- Tier 1.C: chrome links
  const live = navData.allEnglishChromeLinks();
  for (const href of live) {
    const route = norm(href);
    if (route.startsWith('/en/')) { rep.check(regPaths.has(route), `chrome link ${route} is in the registry`, `chrome links to ${route}, which is not in the registry`); continue; }
    const page = base.pages[route];
    if (!page && !exists(path.join(ROOT, 'public', route))) { rep.fail(`chrome link does not exist: ${href}`); continue; }
    if (page && page.ogLocale !== 'en_US' && !ALLOWED_NON_EN.has(route)) rep.fail(`English chrome links to a non-English page (${page.ogLocale}): ${route}`);
    else rep.pass(`chrome link ${route}`);
  }
  // with nothing live there must be no /en/ link at all
  const hidden = [];
  const collect = (items) => items.forEach((n) => { if (n.href) hidden.push(n.href); (n.groups || []).forEach((g) => g.items.forEach((i) => hidden.push(i.href))); (n.items || []).forEach((i) => hidden.push(i.href)); });
  collect(navData.buildNavEn(() => false)); collect(navData.buildFooterEn(() => false));
  rep.check(!hidden.some((h) => h.startsWith('/en/')), 'with no live /en/ page the chrome shows no /en/ link', `the chrome links to /en/ pages that are not live: ${hidden.filter((h) => h.startsWith('/en/')).join(', ')}`);
  const shown = [];
  const collect2 = (items) => items.forEach((n) => { if (n.href) shown.push(n.href); (n.groups || []).forEach((g) => g.items.forEach((i) => shown.push(i.href))); (n.items || []).forEach((i) => shown.push(i.href)); });
  collect2(navData.buildNavEn((p) => regLive.has(p))); collect2(navData.buildFooterEn((p) => regLive.has(p)));
  for (const h of shown.filter((x) => x.startsWith('/en/'))) rep.check(regLive.has(h), `shown chrome link ${h} is live`, `shown chrome link ${h} is not live`);
  // labels are English
  const labels = JSON.stringify([navData.buildNavEn(), navData.buildFooterEn()]);
  const sc = scanText(labels);
  rep.check(sc.fails.length === 0, 'chrome labels: no Hebrew / banned claim', `chrome labels: ${sc.fails.map((f) => `${f.id} "${f.match}"`).join(', ')}`);

  // ---- Tier 2
  if (args.out) {
    const { loadOut } = require('./lib/out');
    const out = loadOut(path.resolve(args.out));
    const outRoutes = new Set(out.keys());
    for (const [route, e] of out) {
      const f = e.facts;
      const eng = paths.isEnglishChromePath(route);
      if (eng) {
        rep.check(f.htmlLang === 'en' && f.htmlDir === 'ltr', `${route}: <html lang=en dir=ltr>`, `${route}: <html lang=${f.htmlLang} dir=${f.htmlDir}> (expected en/ltr)`);
        const navTxt = (f.navText || '').replace('עברית', ' ');
        const bad = scanText(navTxt + ' ' + f.footText, {});
        rep.check(!bad.fails.some((x) => x.id === 'hebrew'), `${route}: nav/footer have no Hebrew`, `${route}: nav/footer contain Hebrew text`);
        const linkRoutes = f.internalLinks.map(norm);
        for (const lr of new Set(linkRoutes)) if (!outRoutes.has(lr) && !exists(path.join(args.out, lr))) rep.fail(`${route}: link to a page missing from the export: ${lr}`);
      } else if (paths.GLOBAL_EN_SSR_SEGMENTS.includes(paths.firstPathSegment(route))) {
        // The English MCP/API cluster: English <html>; it keeps the shared header/footer, whose English links changed.
        rep.check(f.htmlLang === 'en' && f.htmlDir === 'ltr', `${route}: <html lang=en dir=ltr>`, `${route}: <html lang=${f.htmlLang} dir=${f.htmlDir}> (expected en/ltr)`);
      } else if (base.pages[route]) {
        const b = base.pages[route];
        rep.check(f.navSha === b.navSha && f.footerSha === b.footerSha, `${route}: nav/footer fingerprints unchanged`, `${route}: nav/footer changed vs baseline`);
        rep.check(f.htmlLang === b.htmlLang && f.htmlDir === b.htmlDir, `${route}: html lang/dir unchanged`, `${route}: html lang/dir changed (${b.htmlLang}/${b.htmlDir} -> ${f.htmlLang}/${f.htmlDir})`);
      }
    }
  } else {
    rep.info('Tier 2 skipped (pass --out <export dir> after the owner builds)');
  }
  process.exit(rep.finish());
}
main().catch((e) => { console.error(e); process.exit(2); });
