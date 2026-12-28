'use strict';
// Claims policy over SOURCE (Tier 1). check-en-pages.js already scans every rendered /en/** page; this one scans the strings in
// the English-site source - including data modules of pages that are not live yet - plus the "international" additions to
// public/llms*.txt, so a banned claim cannot hide in a page that is switched on later.
//   node scripts/regression/check-claims.js [--verbose]
const fs = require('fs');
const path = require('path');
const { ROOT, Report, readText, exists, parseArgs } = require('./lib/util');
const { scanText } = require('./lib/claims');

const TARGET_DIRS = ['src/lib/enSite', 'src/lib/pricing', 'src/lib/facts', 'src/lib/comparisons', 'src/lib/intl', 'src/app/en'];
const TARGET_PREFIXES = ['src/components/English'];
const TARGET_FILES = ['src/components/Navbar/NavbarEn.js', 'src/components/Navbar/navEn.data.js', 'src/components/Footer/FooterEn.js'];
// Hebrew is expected in exactly these strings (the language switch label of the English header).
const HEBREW_OK = [/^עברית$/, /🇮🇱/];

function walk(dir, out = []) {
  if (!exists(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else if (/\.(js|jsx|json)$/.test(e.name)) out.push(p);
  }
  return out;
}

function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
}

function literals(src, isJson) {
  const text = isJson ? src : stripComments(src);
  const out = [];
  for (const m of text.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)) out.push(m[1] ?? m[2] ?? m[3]);
  // JSX text nodes: >text< on one line
  if (!isJson) for (const m of text.matchAll(/>([^<>{}\n]{12,})</g)) out.push(m[1]);
  return out.map((s) => s.replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))).filter((s) => s.trim().length >= 10);
}

function main() {
  const args = parseArgs();
  const rep = new Report('check-claims', { verbose: !!args.verbose });
  const files = new Set();
  for (const d of TARGET_DIRS) walk(path.join(ROOT, d)).forEach((f) => files.add(f));
  for (const pre of TARGET_PREFIXES) {
    const parent = path.join(ROOT, path.dirname(pre));
    for (const e of fs.readdirSync(parent, { withFileTypes: true })) if (e.isDirectory() && (path.dirname(pre) + '/' + e.name).startsWith(pre)) walk(path.join(parent, e.name)).forEach((f) => files.add(f));
  }
  for (const f of TARGET_FILES) if (exists(path.join(ROOT, f))) files.add(path.join(ROOT, f));

  let strings = 0;
  for (const file of [...files].sort()) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const isJson = file.endsWith('.json');
    if (/\.module\.css$/.test(file)) continue;
    // *.he.js = Hebrew counterpart of an English block (e.g. src/lib/intl/hubInternational.he.js), rendered in Hebrew mode only:
    // the English-site claim rules (Hebrew text, USD only) do not apply to it; check-pricing-parity.js renders and checks it.
    if (/\.he\.js$/.test(file)) { rep.info(`${rel}: Hebrew counterpart, not scanned as English-site source`); continue; }
    const list = literals(readText(file), isJson);
    let bad = 0;
    for (const s of list) {
      strings++;
      if (HEBREW_OK.some((re) => re.test(s.trim()))) continue;
      // import paths, class names and CSS are not claims
      if (/^[./@\w-]+(\/[./@\w-]+)*$/.test(s)) continue;
      const { fails } = scanText(s, { competitorFreePlan: /^src\/lib\/comparisons\//.test(rel) });
      for (const f of fails) { bad++; rep.fail(`${rel}: ${f.id} "${f.match}" - ${f.why}  <  ${s.slice(0, 90)}`); }
    }
    if (!bad) rep.pass(`${rel}: ${list.length} strings clean`);
  }

  // international additions to the LLM files: only the marked block is policed (the Hebrew-era text is the owner's)
  for (const f of ['public/llms.txt', 'public/llms-full.txt', 'public/llms-en.txt']) {
    const p = path.join(ROOT, f);
    if (!exists(p)) continue;
    const t = readText(p);
    const block = t.match(/<!-- international:start -->([\s\S]*?)<!-- international:end -->/);
    if (!block) { rep.info(`${f}: no international block yet`); continue; }
    const { fails } = scanText(block[1]);
    rep.check(fails.length === 0, `${f}: international block is clean`, `${f}: ${fails.map((x) => `${x.id} "${x.match}"`).join(', ')}`);
  }
  rep.info(`${files.size} files, ${strings} strings scanned`);
  process.exit(rep.finish());
}
main();
