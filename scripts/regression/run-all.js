'use strict';
// Runs the whole regression package and prints one verdict.
//   node scripts/regression/run-all.js                 Tier 1 (source only, no build needed)
//   node scripts/regression/run-all.js --out out       Tier 1 + Tier 2 (after the owner runs `npm run build`)
// Tier 1: scope, Israeli wizard payload, redirects, sitemaps, English pages (render), pricing parity, analytics, chrome, claims.
// Tier 2 adds: compare-baseline (every Hebrew page unchanged except what expected-changes.json declares), the exported
// nav/footer/lang checks, hreflang audit of the export.
const path = require('path');
const { spawnSync } = require('child_process');
const { parseArgs } = require('./lib/util');

const args = parseArgs();
const out = args.out ? path.resolve(args.out) : null;
const here = __dirname;
const root = path.resolve(here, '..', '..');

const steps = [
  ['check-scope', path.join(here, 'check-scope.js'), []],
  ['check-israel-wizard', path.join(here, 'check-israel-wizard.js'), []],
  ['check-redirects', path.join(here, 'check-redirects.js'), []],
  ['check-sitemaps', path.join(here, 'check-sitemaps.js'), out ? ['--out', out] : []],
  ['check-en-pages', path.join(here, 'check-en-pages.js'), []],
  ['check-pricing-parity', path.join(here, 'check-pricing-parity.js'), []],
  ['check-events', path.join(here, 'check-events.js'), []],
  ['check-chrome', path.join(here, 'check-chrome.js'), out ? ['--out', out] : []],
  ['check-claims', path.join(here, 'check-claims.js'), []],
  ['check-geo', path.join(here, 'check-geo.js'), []],
  ['check-facts', path.join(here, 'check-facts.js'), []],
  ['check-legacy-en', path.join(here, 'check-legacy-en.js'), []],
  ['sitemap-en up to date', path.join(root, 'scripts', 'build-sitemap-en.js'), []],
  ['llms international block', path.join(root, 'scripts', 'build-llms-international.js'), ['--check']],
  ['audit-hreflang', path.join(root, 'scripts', 'audit-hreflang.js'), out ? ['--out', out, '--fail-new'] : []],
];
if (out) steps.push(['compare-baseline', path.join(here, 'compare-baseline.js'), ['--out', out]]);

const results = [];
for (const [name, file, extra] of steps) {
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [file, ...extra], { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  const text = `${r.stdout || ''}${r.stderr || ''}`;
  const summary = (text.split('\n').filter((l) => /^\[[\w-]+\]|up to date|out of date|\[audit-hreflang\]/.test(l)).pop() || '').trim();
  results.push({ name, code: r.status, ms: Date.now() - t0, summary, text });
  console.log(`${r.status === 0 ? 'PASS' : 'FAIL'}  ${name.padEnd(24)} ${String(Date.now() - t0).padStart(6)} ms  ${summary}`);
  if (r.status !== 0 && !args.quiet) console.log(text.split('\n').filter((l) => /FAIL|error|Error/.test(l)).slice(0, 25).map((l) => '      ' + l).join('\n'));
}
const failed = results.filter((r) => r.code !== 0);
console.log(`\n${failed.length ? 'REGRESSION CHECKS FAILED' : 'ALL REGRESSION CHECKS PASSED'}  (${results.length - failed.length}/${results.length})${out ? '' : '  [Tier 1 only: run again with --out out after the build]'}`);
process.exit(failed.length ? 1 : 0);
