'use strict';
// English-site page check (Tier 1: no build needed). Renders every page of src/app/en with the SWC + react-dom/server harness
// (lib/render.js) and verifies it against the registry (src/lib/enSite/pages.json) and the claims policy (lib/claims.js):
//   registry <-> routes     live pages exist, non-live pages are NOT exported, no page without a registry entry
//   per page                one h1, title/description/canonical/hreflang/OG/robots, JSON-LD parses and matches the visible FAQ,
//                           no Hebrew, no banned claim, no Israeli phone, English-only links that resolve, sign-up link policy,
//                           images with alt, external links with rel, heading order, no render warnings
//   across pages            unique titles / descriptions / h1
//   node scripts/regression/check-en-pages.js [--page /en/pricing/] [--verbose]
const path = require('path');
const { ROOT, BASELINE_DIR, Report, readJson, parseArgs, exists } = require('./lib/util');
const { parseHtml, decodeEntities } = require('./lib/html');
const { renderPage, listEnRoutes, resolveRoute } = require('./lib/render');
const { scanText } = require('./lib/claims');

const ORIGIN = 'https://gambot.co.il';
const SIGNUP_RE = /^\/OnboardingProcess\/\?lang=en&market=intl&cta=[a-z0-9_-]+$/;
// Targets that are allowed on English pages although the baseline marks them as not-English (bilingual / app pages):
const ALLOWED_NON_EN = new Set(['/login/', '/OnboardingProcess/', '/data-deletion/', '/developers/', '/TermOfUse/en/', '/TermOfPayments/en/', '/privacy/en/']);

const attrsOf = (s) => Object.fromEntries([...s.matchAll(/([a-zA-Z_:][\w:.-]*)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), decodeEntities(m[2])]));
const textOf = (s) => decodeEntities(s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function loadKnown() {
  const base = readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json'));
  const reg = readJson(path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json'));
  const routes = new Map(Object.entries(base.pages));
  const live = new Map(reg.pages.filter((p) => p.live).map((p) => [p.path, p]));
  return { routes, live, reg };
}

function normRoute(href) {
  let u = href;
  if (u.startsWith(ORIGIN)) u = u.slice(ORIGIN.length) || '/';
  const q = u.indexOf('?');
  const h = u.indexOf('#');
  const cut = [q, h].filter((i) => i >= 0).sort((a, b) => a - b)[0];
  let p = cut === undefined ? u : u.slice(0, cut);
  const query = q >= 0 ? u.slice(q + 1).split('#')[0] : '';
  try { p = decodeURIComponent(p); } catch { /* keep */ }
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return { route: p, query };
}

function checkPage(rep, entry, rendered, known) {
  const { path: urlPath } = entry;
  const tag = `[${urlPath}]`;
  const facts = parseHtml(rendered.html);
  const md = rendered.metadata || {};
  const html = rendered.html;

  rep.check(rendered.warnings.length === 0, `${tag} renders without React warnings`, `${tag} React warnings: ${rendered.warnings.slice(0, 3).map((w) => w.slice(0, 200)).join(' | ')}`);

  // --- headings
  rep.check(facts.h1.length === 1 && facts.h1[0].length > 5 && facts.h1[0].length <= 100, `${tag} exactly one h1`, `${tag} needs exactly one h1 of 6-100 chars (found ${JSON.stringify(facts.h1)})`);
  const heads = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  let jump = false;
  for (let i = 1; i < heads.length; i++) if (heads[i] - heads[i - 1] > 1) jump = true;
  if (jump) rep.warn(`${tag} heading levels skip (${heads.join('')})`);

  // --- metadata
  const title = md.title && (md.title.absolute || md.title);
  rep.check(typeof title === 'string' && title.length >= 20 && title.length <= 70, `${tag} title length ${title && title.length}`, `${tag} title must be 20-70 chars (is ${title && title.length}: ${title})`);
  rep.check(typeof md.description === 'string' && md.description.length >= 70 && md.description.length <= 165, `${tag} description length ${md.description && md.description.length}`, `${tag} description must be 70-165 chars (is ${md.description && md.description.length})`);
  const canonical = `${ORIGIN}${urlPath}`;
  const alt = (md.alternates || {});
  rep.check(alt.canonical === canonical, `${tag} canonical is self`, `${tag} canonical must be ${canonical} (is ${alt.canonical})`);
  const langs = alt.languages || {};
  const isMarket = known.reg.pages.some((p) => p.path === urlPath && p.group === 'country');
  if (isMarket) rep.check(Object.values(langs).includes(alt.canonical), `${tag} market hreflang cluster includes itself`, `${tag} market hreflang cluster lacks the page itself`);
  else rep.check(Object.keys(langs).every((k) => ['en', 'x-default'].includes(k)) && Object.values(langs).every((v) => v === canonical), `${tag} hreflang is en + x-default, self-referencing`, `${tag} hreflang must be self-referencing en/x-default only (is ${JSON.stringify(langs)})`);
  const og = md.openGraph || {};
  rep.check(og.url === canonical && og.locale === 'en_US' && og.title === title, `${tag} Open Graph matches`, `${tag} Open Graph url/locale/title mismatch`);
  const ogImage = og.images && og.images[0] && og.images[0].url;
  const ogFile = ogImage && path.join(ROOT, 'public', ogImage.replace(ORIGIN, ''));
  rep.check(ogImage && exists(ogFile), `${tag} OG image exists in public/`, `${tag} OG image missing: ${ogImage}`);
  rep.check(md.twitter && md.twitter.card === 'summary_large_image', `${tag} twitter card`, `${tag} twitter card missing`);
  const regPage = known.reg.pages.find((p) => p.path === urlPath);
  const wantsIndex = regPage ? regPage.indexable !== false : true;
  const noindex = !!(md.robots && md.robots.index === false);
  rep.check(wantsIndex ? !noindex : noindex, `${tag} robots matches registry (indexable=${wantsIndex})`, `${tag} robots/noindex disagrees with the registry`);

  // --- JSON-LD
  const types = new Set();
  let ldOk = true;
  const faqLd = [];
  for (const raw of facts.jsonld) {
    try {
      const o = JSON.parse(raw);
      const t = [].concat(o['@type']);
      t.forEach((x) => types.add(x));
      if (t.includes('FAQPage')) o.mainEntity.forEach((q) => faqLd.push({ q: q.name, a: q.acceptedAnswer.text }));
    } catch { ldOk = false; }
  }
  rep.check(ldOk, `${tag} JSON-LD parses`, `${tag} JSON-LD does not parse`);
  rep.check([...types].some((t) => /^(WebPage|AboutPage|ContactPage|CollectionPage|ItemPage)$/.test(t)), `${tag} has a WebPage-type JSON-LD`, `${tag} missing WebPage-type JSON-LD`);
  if (urlPath !== '/en/') rep.check(types.has('BreadcrumbList'), `${tag} has BreadcrumbList`, `${tag} missing BreadcrumbList`);
  const details = [...html.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<div[^>]*>([\s\S]*?)<\/div>\s*<\/details>/g)]
    .map((m) => ({ q: textOf(m[1]), a: textOf(m[2]) }));
  if (faqLd.length || details.length) {
    rep.check(JSON.stringify(faqLd) === JSON.stringify(details), `${tag} FAQ JSON-LD equals the visible FAQ (${details.length} items)`, `${tag} FAQ JSON-LD differs from the visible FAQ (${faqLd.length} vs ${details.length})`);
  }

  // --- language + claims (visible text, metadata, JSON-LD)
  const navNoSwitch = facts.navText.replace('עברית', ' ');
  const scanned = [
    ['main', facts.mainText], ['nav', navNoSwitch], ['footer', facts.footText],
    ['title', title || ''], ['description', md.description || ''], ['json-ld', facts.jsonld.join(' ')],
  ];
  for (const [where, text] of scanned) {
    const { fails, warns } = scanText(text, { competitorFreePlan: /^\/en\/compare\//.test(urlPath) });
    for (const f of fails) rep.fail(`${tag} ${where}: ${f.id} "${f.match}" - ${f.why}`);
    for (const w of warns) rep.warn(`${tag} ${where}: ${w.id} "${w.match}" - ${w.why}`);
    if (!fails.length) rep.pass(`${tag} ${where}: claims/language clean`);
  }
  rep.check(/<div class="[^"]*" lang="en" dir="ltr">/.test(html.slice(html.indexOf('<main'))), `${tag} page wrapper is lang=en dir=ltr`, `${tag} page wrapper is not lang=en dir=ltr`);

  // --- links
  let signupLinks = 0;
  const seenIds = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/<a\s([^>]*)>/g)) {
    const a = attrsOf(m[1]);
    const href = a.href;
    if (href === undefined) { rep.fail(`${tag} <a> without href`); continue; }
    if (/^mailto:/i.test(href)) { rep.pass(`${tag} mailto ${href}`); continue; }
    if (href.startsWith('#')) { rep.check(seenIds.has(href.slice(1)), `${tag} anchor ${href}`, `${tag} anchor ${href} has no target on the page`); continue; }
    const isHeSwitch = a.hreflang === 'he' && a.lang === 'he';
    if (/^https?:\/\//i.test(href) && !href.startsWith(ORIGIN)) {
      rep.check(href.startsWith('https://'), `${tag} external https ${href}`, `${tag} external link is not https: ${href}`);
      if (a.target === '_blank') rep.check(/noopener/.test(a.rel || ''), `${tag} external _blank has rel=noopener`, `${tag} external target=_blank without rel=noopener: ${href}`);
      continue;
    }
    if (isHeSwitch) { rep.pass(`${tag} language switch -> ${href}`); continue; }
    const { route, query } = normRoute(href);
    if (/(^|&)utm_/i.test(query)) rep.fail(`${tag} utm_ parameter on an internal link: ${href}`);
    if (route === '/OnboardingProcess/') {
      signupLinks++;
      rep.check(SIGNUP_RE.test(href), `${tag} sign-up link follows the CTA policy`, `${tag} sign-up link breaks the CTA policy (lang=en&market=intl&cta=...): ${href}`);
      continue;
    }
    if (route.startsWith('/en/')) {
      rep.check(known.live.has(route), `${tag} link ${route} is a live English page`, `${tag} links to an English page that is not live: ${route}`);
      continue;
    }
    const base = known.routes.get(route);
    const file = exists(path.join(ROOT, 'public', route));
    if (!base && !file) { rep.fail(`${tag} link to a page that does not exist: ${href}`); continue; }
    if (base && base.ogLocale !== 'en_US' && !ALLOWED_NON_EN.has(route) && route !== '/') rep.fail(`${tag} English page links to a non-English page (${base.ogLocale}): ${route}`);
    else rep.pass(`${tag} link ${route}`);
  }
  rep.check(signupLinks >= 2, `${tag} has sign-up links (${signupLinks})`, `${tag} needs at least a nav + a page sign-up link (found ${signupLinks})`);

  // --- images
  for (const m of html.matchAll(/<img\s([^>]*)>/g)) {
    const a = attrsOf(m[1]);
    rep.check(a.alt !== undefined && (a.alt.trim() !== '' || a.role === 'presentation'), `${tag} img has alt`, `${tag} <img ${a.src}> has no alt text`);
  }

  // --- size / thin content
  rep.check(html.length < 160000, `${tag} HTML size ${(html.length / 1024).toFixed(0)} KB`, `${tag} HTML is too large (${(html.length / 1024).toFixed(0)} KB)`);
  if (facts.mainWords < 150 && urlPath !== '/en/contact/') rep.warn(`${tag} thin content: ${facts.mainWords} words`);
  return { title, description: md.description, h1: facts.h1[0] };
}

async function main() {
  const args = parseArgs();
  const rep = new Report('check-en-pages', { verbose: !!args.verbose });
  const known = loadKnown();
  const routed = await listEnRoutes();
  const routedPaths = new Set(routed.map((r) => r.path));

  // registry <-> routes
  for (const p of known.reg.pages) {
    if (p.live) rep.check(routedPaths.has(p.path), `registry live page ${p.path} has a route`, `registry says ${p.path} is live but src/app/en has no such page`);
    else rep.check(!routedPaths.has(p.path), `non-live ${p.path} is not exported`, `${p.path} is NOT live in the registry but src/app/en exports it (it would ship unlinked, un-sitemapped but reachable)`);
    if (p.live && p.he) rep.check(p.he === '/' || known.routes.has(decodeURI(p.he)), `${p.path}: Hebrew counterpart ${p.he} exists`, `${p.path}: Hebrew counterpart ${p.he} is not a known page`);
  }
  for (const r of routed) rep.check(known.reg.pages.some((p) => p.path === r.path), `${r.path} is registered`, `${r.path} exists in src/app/en but is missing from pages.json`);

  // Drafts: built and tested, but kept in the private folder src/app/en/_drafts/ (Next does not route it) until the owner approves
  // them; scripts/regression/activate-en-page.js moves one out and flips the registry in one step.
  const drafts = known.reg.pages.filter((p) => p.draft);
  for (const p of known.reg.pages) {
    if (p.draft) {
      rep.check(!p.live, `draft ${p.path} is not live`, `${p.path} is marked both draft and live in the registry`);
      rep.check(!!resolveRoute(p.path, { draft: true }), `draft ${p.path} has its private page in src/app/en/_drafts`, `${p.path} is marked draft but src/app/en/_drafts has no such page`);
    } else if (p.live) {
      rep.check(!resolveRoute(p.path, { draft: true }), `live ${p.path} has no leftover draft copy`, `${p.path} is live but a draft copy is still in src/app/en/_drafts (two pages for one URL)`);
    }
  }
  // A comparison hub with nothing to list would be a thin, empty page in the sitemap.
  const compareHub = known.reg.pages.find((p) => p.path === '/en/compare/');
  if (compareHub && compareHub.live) {
    const liveComparisons = known.reg.pages.filter((p) => p.live && /^\/en\/compare\/[^/]+-alternative\/$/.test(p.path));
    rep.check(liveComparisons.length >= 1, `live /en/compare/ hub lists ${liveComparisons.length} comparison(s)`, '/en/compare/ is live but no comparison page is live: the hub would be empty');
  }

  const seen = { title: new Map(), description: new Map(), h1: new Map() };
  const toCheck = [
    ...routed.filter((r) => known.live.has(r.path)).map((r) => ({ ...r, render: { params: r.params } })),
    ...drafts.map((p) => ({ path: p.path, draft: true, render: { draft: true } })),
  ];
  for (const r of toCheck) {
    if (args.page && r.path !== args.page) continue;
    const rendered = await renderPage(r.path, r.render);
    if (!rendered.html) { rep.fail(`[${r.path}] could not be rendered: ${rendered.warnings.join('; ')}`); continue; }
    const info = checkPage(rep, r, rendered, known);
    for (const k of ['title', 'description', 'h1']) {
      if (!info[k]) continue;
      if (seen[k].has(info[k])) rep.fail(`duplicate ${k} on ${r.path} and ${seen[k].get(info[k])}`);
      seen[k].set(info[k], r.path);
    }
  }
  if (drafts.length) rep.info(`${drafts.length} draft page(s) rendered from src/app/en/_drafts: ${drafts.map((p) => p.path).join(', ')}`);
  process.exit(rep.finish());
}

main().catch((e) => { console.error(e); process.exit(2); });
