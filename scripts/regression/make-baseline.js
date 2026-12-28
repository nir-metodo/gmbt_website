'use strict';
// Writes baseline v2 from a static export: every page's head/main fingerprints + <html lang/dir> + nav/footer fingerprints.
//   node scripts/regression/make-baseline.js [--out out] [--file pages-baseline-v2-2026-12-28.json]
// Run it ONLY against an export that equals what is live (it is the "before" picture for compare-baseline.js).
const fs = require('fs');
const path = require('path');
const { parseArgs, resolveOutDir, BASELINE_DIR } = require('./lib/util');
const { loadOut } = require('./lib/out');

const FIELDS = [
  'title', 'description', 'h1', 'canonical', 'robots', 'hreflang', 'ogLocale', 'ldTypes', 'ldSha',
  'mainWords', 'mainTextSha', 'headCoreSha', 'htmlLang', 'htmlDir', 'navSha', 'footerSha', 'chromeSha',
];

function main() {
  const args = parseArgs();
  const outDir = resolveOutDir(args);
  const file = path.join(BASELINE_DIR, args.file || 'pages-baseline-v2-2026-12-28.json');
  const pages = {};
  const entries = [...loadOut(outDir).entries()].sort((a, b) => a[0].localeCompare(b[0]));
  for (const [route, e] of entries) {
    pages[route] = {};
    for (const k of FIELDS) pages[route][k] = e.facts[k] === undefined ? null : e.facts[k];
  }
  const doc = {
    schema: 2,
    generatedAt: new Date().toISOString().slice(0, 10),
    source: `static export of gmbt_website (${path.basename(outDir)}/) == live gambot.co.il at generation time`,
    fields: FIELDS,
    pageCount: entries.length,
    pages,
  };
  fs.writeFileSync(file, JSON.stringify(doc));
  console.log(`baseline v2: ${entries.length} pages -> ${path.relative(process.cwd(), file)} (${Math.round(fs.statSync(file).size / 1024)} KB)`);
}
main();
