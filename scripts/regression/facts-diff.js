'use strict';
// Before/after picture of what a SOURCE change does to rendered pages - no build needed.
//   node scripts/regression/facts-diff.js save <file> [--set alias,mcp,api,muse,docs,israel,en,baseline] [--lang en|he] [<route> ...]
//   (--lang renders the bilingual client components in that language - the exported MCP/API/alias pages are English at SSR time;
//   without it they render Hebrew. The language is stored in <file>, so `diff` re-renders the same way.)
//   (set "baseline" = every route of the frozen live export, 287 pages; saving it twice and diffing finds the pages whose
//   output changes between two identical renders, e.g. a Math.random() counter)
//   node scripts/regression/facts-diff.js diff <file> [--verbose]          (re-renders exactly the routes saved in <file>)
// Each page is rendered with the same harness as the Tier-1 checks (scripts/regression/lib/render.js) and reduced to the
// fields compare-baseline.js cares about: title / description / canonical / robots / hreflang (from the page's metadata) and
// h1 / word count / main-text hash / JSON-LD hashes (from its HTML). `diff` lists the fields that changed per route, which
// is exactly what must be declared in expected-changes.json before the owner's Tier-2 run (compare-baseline.js).
// The harness always wraps a page in the English header/footer, so nav/footer are NOT compared here (check-chrome does that).
const fs = require('fs');
const path = require('path');
const { ROOT, BASELINE_DIR, parseArgs, sha, readJson } = require('./lib/util');
const { renderPage, install, listEnRoutes, APP } = require('./lib/render');
const { parseHtml } = require('./lib/html');

const FIELDS = ['title', 'description', 'canonical', 'robots', 'hreflang', 'h1', 'mainWords', 'mainTextSha', 'ldSha', 'metaSha'];

function pageDirs(root, base) {
  const out = [];
  (function walk(dir, segs) {
    if (['page.js', 'page.jsx', 'page.tsx'].some((f) => fs.existsSync(path.join(dir, f)))) out.push(`/${[...base, ...segs].join('/')}/`.replace('//', '/'));
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && !e.name.startsWith('_') && !/^\[|^\(/.test(e.name)) walk(path.join(dir, e.name), [...segs, e.name]);
    }
  })(root, []);
  return out;
}

async function routesOfSet(name) {
  await install();
  const gl = require(path.join(ROOT, 'src', 'lib', 'globalEnPaths.js'));
  switch (name) {
    case 'alias': return gl.EN_ALIAS_SEGMENTS.map((s) => `/${s}/`);
    case 'mcp': {
      const roots = gl.GLOBAL_EN_SSR_SEGMENTS.filter((s) => s !== 'whatsapp-mcp' && s !== 'whatsapp-api').map((s) => `/${s}/`);
      return [...pageDirs(path.join(APP, 'whatsapp-mcp'), ['whatsapp-mcp']), ...roots];
    }
    case 'api': return pageDirs(path.join(APP, 'whatsapp-api'), ['whatsapp-api']);
    case 'muse': return ['/muse-whatsapp/', '/muse-whatsapp/en/'];
    case 'docs': return ['/privacy/en/', '/TermOfUse/en/', '/TermOfPayments/en/', '/one-time-broadcast-terms/en/'];
    case 'israel': {
      const hebrew = fs.readdirSync(APP, { withFileTypes: true }).filter((e) => e.isDirectory() && /[\u0590-\u05FF]/.test(e.name)).map((e) => `/${e.name}/`);
      return ['/', '/PriceList/', '/OnboardingProcess/', '/ContactUs/', '/about/', ...hebrew];
    }
    case 'en': return (await listEnRoutes()).map((r) => r.path);
    case 'baseline': return Object.keys(readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json')).pages);
    default: throw new Error(`unknown set "${name}"`);
  }
}

async function factsOf(route, lang) {
  try {
    const r = await renderPage(route, lang ? { lang } : {});
    if (!r.html) return { error: r.warnings.join('; ') || 'no route' };
    const f = parseHtml(r.html);
    const m = r.metadata || {};
    const title = typeof m.title === 'string' ? m.title : (m.title && (m.title.absolute || m.title.default)) || null;
    const al = m.alternates || {};
    const robots = m.robots ? JSON.stringify(m.robots) : null;
    return {
      title,
      description: m.description || null,
      canonical: al.canonical || null,
      robots,
      hreflang: al.languages ? JSON.stringify(al.languages) : null,
      h1: f.h1.join(' | '),
      mainWords: f.mainWords,
      mainTextSha: f.mainTextSha,
      ldSha: f.ldSha.join(','),
      metaSha: sha(JSON.stringify(m, (k, v) => (typeof v === 'function' ? '[fn]' : v))),
    };
  } catch (e) {
    return { error: String(e && e.message || e).slice(0, 200) };
  }
}

async function main() {
  const args = parseArgs();
  const argv = process.argv.slice(2);
  const cmd = argv[0];
  const file = argv[1];
  if (!['save', 'diff'].includes(cmd) || !file) { console.error('usage: facts-diff.js save|diff <file> [--set a,b] [routes...]'); process.exit(2); }
  let routes;
  if (cmd === 'save') {
    const sets = String(args.set || '').split(',').filter(Boolean);
    routes = argv.slice(2).filter((a) => a.startsWith('/'));
    for (const s of sets) routes.push(...(await routesOfSet(s)));
    routes = [...new Set(routes)];
    if (!routes.length) { console.error('no routes selected'); process.exit(2); }
    const pages = {};
    for (const r of routes) { pages[r] = await factsOf(r, args.lang); process.stdout.write('.'); }
    fs.writeFileSync(file, JSON.stringify({ savedAt: new Date().toISOString(), lang: args.lang || null, pages }));
    console.log(`\nsaved ${routes.length} page(s) -> ${file}`);
    return;
  }
  const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
  const before = saved.pages;
  let changed = 0;
  let same = 0;
  for (const [route, b] of Object.entries(before)) {
    const a = await factsOf(route, saved.lang);
    if (b.error || a.error) {
      if (b.error && a.error) { same++; continue; }
      console.log(`${route}\n    render error ${b.error ? 'before' : 'after'}: ${b.error || a.error}`); changed++; continue;
    }
    const diffs = FIELDS.filter((k) => JSON.stringify(b[k]) !== JSON.stringify(a[k]));
    if (!diffs.length) { same++; continue; }
    changed++;
    console.log(`${route}\n    changed: ${diffs.join(', ')}${diffs.includes('mainWords') ? `  (words ${b.mainWords} -> ${a.mainWords})` : ''}`);
    if (args.verbose) for (const k of diffs) console.log(`      ${k}\n        was: ${String(b[k]).slice(0, 140)}\n        now: ${String(a[k]).slice(0, 140)}`);
  }
  console.log(`\n${same} page(s) identical, ${changed} changed (of ${Object.keys(before).length})`);
}
main().catch((e) => { console.error(e); process.exit(2); });
