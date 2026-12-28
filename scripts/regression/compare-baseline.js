'use strict';
// Compares a fresh static export against baseline v2 and fails on ANY difference that is not declared in
// scripts/regression/expected-changes.json. This is the main "Israel did not change" guard: every Hebrew page must be
// field-for-field identical (title, description, h1, canonical, robots, hreflang, og:locale, JSON-LD, main text, <head>,
// <html lang/dir>, nav and footer).
//   node scripts/regression/compare-baseline.js [--out out] [--baseline <file>] [--verbose]
const fs = require('fs');
const path = require('path');
const { parseArgs, resolveOutDir, Report, readJson, exists, BASELINE_DIR, REGRESSION_DIR } = require('./lib/util');
const { loadOut } = require('./lib/out');

function pickBaseline(args) {
  if (args.baseline) return path.resolve(args.baseline);
  const files = fs.readdirSync(BASELINE_DIR).filter((f) => /^pages-baseline-v2-.*\.json$/.test(f)).sort();
  if (!files.length) { console.error('No pages-baseline-v2-*.json in ' + BASELINE_DIR); process.exit(2); }
  return path.join(BASELINE_DIR, files[files.length - 1]);
}

function loadPolicy() {
  const p = path.join(REGRESSION_DIR, 'expected-changes.json');
  return exists(p) ? readJson(p) : { newRoutePatterns: [], removedRoutes: [], changes: [] };
}

function main() {
  const args = parseArgs();
  const rep = new Report('compare-baseline', { verbose: !!args.verbose });
  const outDir = resolveOutDir(args);
  const baselineFile = pickBaseline(args);
  const base = readJson(baselineFile);
  const policy = loadPolicy();
  const cur = loadOut(outDir);
  console.log(`baseline: ${path.basename(baselineFile)} (${base.pageCount} pages) vs ${outDir} (${cur.size} pages)`);

  const changeRules = (policy.changes || []).map((c) => ({
    ...c,
    re: c.routePattern ? new RegExp(c.routePattern) : null,
    set: c.routes ? new Set(c.routes) : null,
    hits: 0,
  }));
  const newRes = (policy.newRoutePatterns || []).map((p) => new RegExp(p));
  const removedOk = new Set(policy.removedRoutes || []);
  const allowed = (route, field) => {
    for (const r of changeRules) {
      if (!r.fields.includes(field)) continue;
      if ((r.set && r.set.has(route)) || (r.re && r.re.test(route))) { r.hits++; return r; }
    }
    return null;
  };

  let identical = 0;
  let changedAllowed = 0;
  for (const [route, b] of Object.entries(base.pages)) {
    const c = cur.get(route);
    if (!c) {
      if (removedOk.has(route)) rep.warn(`removed (allowed): ${route}`);
      else rep.fail(`page missing from the new export: ${route}`);
      continue;
    }
    let pageDiff = 0;
    for (const field of base.fields) {
      const a = JSON.stringify(b[field] === undefined ? null : b[field]);
      const d = JSON.stringify(c.facts[field] === undefined ? null : c.facts[field]);
      if (a === d) continue;
      pageDiff++;
      const rule = allowed(route, field);
      if (rule && field === 'mainWords' && (rule.maxWordsAdded !== undefined || rule.maxWordsRemoved !== undefined)) {
        const grew = Number(c.facts[field]) - Number(b[field]);
        const up = rule.maxWordsAdded || 0;
        const down = rule.maxWordsRemoved || 0;
        if (!(grew >= -down && grew <= up)) { rep.fail(`${route} :: mainWords changed by ${grew} (allowed -${down}..${up}, [${rule.id}])`); continue; }
      }
      if (rule) { changedAllowed++; if (args.verbose) console.log(`  allowed [${rule.id}] ${route} :: ${field}`); }
      else rep.fail(`${route} :: ${field} changed\n        was: ${a.slice(0, 160)}\n        now: ${d.slice(0, 160)}`);
    }
    if (!pageDiff) identical++;
  }

  const newRoutes = [...cur.keys()].filter((r) => !base.pages[r]);
  const unexpectedNew = newRoutes.filter((r) => !newRes.some((re) => re.test(r)));
  for (const r of unexpectedNew) rep.fail(`new page outside the allowed patterns: ${r}`);
  console.log(`pages identical: ${identical}/${Object.keys(base.pages).length}; allowed field changes: ${changedAllowed}; new pages: ${newRoutes.length} (unexpected: ${unexpectedNew.length})`);
  for (const r of changeRules) {
    if (!r.hits) rep.warn(`expected-changes entry matched nothing (stale?): ${r.id}`);
  }
  rep.pass(`${identical} pages unchanged`);
  process.exit(rep.finish());
}
main();
