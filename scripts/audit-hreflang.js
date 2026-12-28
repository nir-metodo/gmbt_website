'use strict';
// hreflang audit. Reads the frozen baseline (docs/global-expansion/baseline/pages-baseline-v2-*.json) or, with --out, the exported
// site, and reports every hreflang problem Google would also see: a page that does not reference itself, an annotation that points
// to a page that does not exist / is noindex / is not its own canonical, and a pair that is not reciprocal.
// Defects that already exist in the baseline are listed as "pre-existing"; with --fail-new the script fails only for defects
// that are not in the baseline (what this project may have introduced).
//   node scripts/audit-hreflang.js [--out out] [--fail-new] [--verbose]
const path = require('path');
const { ROOT, BASELINE_DIR, readJson, parseArgs } = require('./regression/lib/util');

function load(args) {
  if (args.out) {
    const { loadOut } = require('./regression/lib/out');
    return new Map([...loadOut(path.resolve(args.out)).entries()].map(([r, e]) => [r, { canonical: e.facts.canonical, robots: e.facts.robots, hreflang: e.facts.hreflang }]));
  }
  const base = readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json'));
  return new Map(Object.entries(base.pages).map(([r, p]) => [r, { canonical: p.canonical, robots: p.robots, hreflang: p.hreflang || {} }]));
}

function audit(pages) {
  const problems = [];
  for (const [route, p] of pages) {
    const h = p.hreflang || {};
    const langs = Object.keys(h);
    if (!langs.length) continue;
    const selfRef = Object.values(h).includes(route);
    if (!selfRef) problems.push({ route, kind: 'no-self-reference', detail: JSON.stringify(h) });
    if (langs.length > 1 && !h['x-default']) problems.push({ route, kind: 'no-x-default', detail: langs.join(',') });
    for (const [lang, target] of Object.entries(h)) {
      if (target === route) continue;
      const t = pages.get(target);
      if (!t) { problems.push({ route, kind: 'target-missing', detail: `${lang} -> ${target}` }); continue; }
      if (/noindex/i.test(t.robots || '')) problems.push({ route, kind: 'target-noindex', detail: `${lang} -> ${target}` });
      if (t.canonical && t.canonical !== target) problems.push({ route, kind: 'target-not-canonical', detail: `${lang} -> ${target} (canonical ${t.canonical})` });
      if (lang !== 'x-default' && !Object.values(t.hreflang || {}).includes(route)) problems.push({ route, kind: 'not-reciprocal', detail: `${lang} -> ${target}` });
    }
  }
  return problems;
}

function main() {
  const args = parseArgs();
  const pages = load(args);
  const problems = audit(pages);
  const key = (p) => `${p.route}|${p.kind}|${p.detail}`;
  let fresh = problems;
  if (args.out) {
    const baseProblems = new Set(audit(load({})).map(key));
    fresh = problems.filter((p) => !baseProblems.has(key(p)));
    console.log(`[audit-hreflang] ${problems.length} problems in the export, ${problems.length - fresh.length} pre-existing, ${fresh.length} new`);
  } else {
    console.log(`[audit-hreflang] ${problems.length} problems in the baseline (pre-existing)`);
  }
  const byKind = {};
  for (const p of problems) byKind[p.kind] = (byKind[p.kind] || 0) + 1;
  console.log('  by kind:', JSON.stringify(byKind));
  if (args.verbose || (args['fail-new'] && fresh.length)) for (const p of (args.verbose ? problems : fresh)) console.log(`  ${p.kind}: ${p.route}  ${p.detail}`);
  process.exit(args['fail-new'] && fresh.length ? 1 : 0);
}
main();
void ROOT;
