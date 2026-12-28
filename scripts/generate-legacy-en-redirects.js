'use strict';
/**
 * CS-A2 / CS-B3: replaces the catch-all `/en/:path*` redirect in firebase.json with an EXPLICIT, finite list, so real pages
 * can live under /en/ (a catch-all is evaluated before static files and would shadow them).
 *
 * Behaviour preserved exactly for every legacy path (scripts/legacy-en-routes.json):
 *     /en/<path>  and  /en/<path>/   ->  301  /<path>        (query string preserved by Firebase)
 * One declared exception (legacy-en-routes.json "destinationOverrides", CS-C3): /en/muse-whatsapp/ -> /muse-whatsapp/en/ (the
 * English twin of the Hebrew Muse page) instead of the Hebrew page.
 * Hebrew paths use the raw Hebrew form in `source`/`destination` (Firebase matches the decoded path and percent-encodes
 * the Location). Paths that are LIVE English pages (src/lib/enSite/pages.json, live:true) are left out, so they are served.
 *
 * Usage:
 *   node scripts/generate-legacy-en-redirects.js --check            verify firebase.json == generated (exit 1 on drift)
 *   node scripts/generate-legacy-en-redirects.js --write            rewrite ONLY the generated region of firebase.json
 *   node scripts/generate-legacy-en-redirects.js --write --no-registry   ignore the page registry (A2 equivalence test)
 *   node scripts/generate-legacy-en-redirects.js --print            print the generated rules (JSON)
 *   add --ascii-only to any of the above to leave the Hebrew-path rules out (fallback if a deploy ever rejects them; the
 *   only effect is that the never-linked URLs /en/<hebrew-slug>/ answer 404 instead of redirecting).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FIREBASE = path.join(ROOT, 'firebase.json');
const ROUTES = path.join(__dirname, 'legacy-en-routes.json');
const REGISTRY = path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json');

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

function livePages(useRegistry) {
  if (!useRegistry || !fs.existsSync(REGISTRY)) return [];
  return (readJson(REGISTRY).pages || []).filter((p) => p.live).map((p) => norm(p.path));
}

/** Head rules that stay in front of the generated block. */
function headRules(live) {
  const rules = [];
  // /en/ live: NO rule for /en or /en/. Firebase matches a rule for "/en" against "/en/" as well, so "/en -> /en/" would be an
  // endless redirect loop. Hosting already redirects the directory URL /en to /en/ by itself when it serves out/en/index.html.
  if (!live.includes('/en')) rules.push({ source: '/en', destination: '/', type: 301 }, { source: '/en/', destination: '/', type: 301 });
  rules.push({ source: '/en/developers', destination: '/developers/?lang=en', type: 301 });
  rules.push({ source: '/en/developers/', destination: '/developers/?lang=en', type: 301 });
  return rules;
}

function generated(live, asciiOnly) {
  const doc = readJson(ROUTES);
  const liveSet = new Set(live);
  const bases = new Map(); // base path (no trailing slash) -> isFile
  for (const r of doc.routes) bases.set(norm(r), /\.[a-z0-9]+$/i.test(r) && !r.endsWith('/'));
  for (const s of doc.literalSources) if (!bases.has(norm(s))) bases.set(norm(s), /\.[a-z0-9]+$/i.test(s));
  // CS-C3: the only deliberate difference from the old catch-all (see "overridesNote" in legacy-en-routes.json)
  const overrides = new Map(Object.entries(doc.destinationOverrides || {}).map(([k, v]) => [norm(k), v]));
  const rules = [];
  const skipped = [];
  for (const [base, isFile] of [...bases.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))) {
    if (asciiOnly && /[^\x00-\x7F]/.test(base)) continue;
    if (liveSet.has('/en' + base)) { skipped.push('/en' + base); continue; } // a real English page lives here
    const destination = overrides.get(base) || base;
    rules.push({ source: '/en' + base, destination, type: 301 });
    if (!isFile) rules.push({ source: '/en' + base + '/', destination, type: 301 });
  }
  return { rules, skipped };
}

const fmt = (r) => `      { "source": ${JSON.stringify(r.source)}, "destination": ${JSON.stringify(r.destination)}, "type": ${r.type} }`;

function splitRegion(lines) {
  const start = lines.findIndex((l) => /"redirects"\s*:\s*\[/.test(l));
  if (start < 0) throw new Error('"redirects": [ not found in firebase.json');
  let end = -1;
  for (let i = start + 1; i < lines.length; i++) if (/^\s*\]\s*,?\s*\r?$/.test(lines[i])) { end = i; break; }
  if (end < 0) throw new Error('end of redirects array not found');
  // owned rules: the old catch-all, the head rules and any previously generated rule (all "/en..." sources)
  const owned = (l) => /^\s*\{\s*"source"\s*:\s*"\/en(\/[^"]*)?"\s*,/.test(l);
  let first = -1;
  let last = -1;
  for (let i = start + 1; i < end; i++) if (owned(lines[i])) { if (first < 0) first = i; last = i; }
  if (first < 0) throw new Error('no /en rules found to replace');
  for (let i = first; i <= last; i++) if (!owned(lines[i])) throw new Error(`firebase.json line ${i + 1}: foreign rule inside the /en region`);
  return { start, end, first, last };
}

function main() {
  const args = new Set(process.argv.slice(2));
  const useRegistry = !args.has('--no-registry');
  const live = livePages(useRegistry);
  const head = headRules(live);
  const { rules, skipped } = generated(live, args.has('--ascii-only'));
  const all = [...head, ...rules];
  if (args.has('--print')) { console.log(JSON.stringify(all, null, 1)); return; }

  const raw = fs.readFileSync(FIREBASE, 'utf8');
  const lines = raw.split('\n');
  const eolOf = (l) => (l.endsWith('\r') ? '\r' : '');
  const region = splitRegion(lines);
  const newLines = all.map((r) => fmt(r) + ',');

  if (args.has('--write')) {
    // the whole replaced region uses the file's dominant EOL (LF); untouched lines keep their original bytes
    const out = [...lines.slice(0, region.first), ...newLines, ...lines.slice(region.last + 1)];
    fs.writeFileSync(FIREBASE, out.join('\n'), 'utf8');
    JSON.parse(fs.readFileSync(FIREBASE, 'utf8')); // must stay valid JSON
    console.log(`firebase.json: replaced ${region.last - region.first + 1} line(s) with ${newLines.length} generated rule(s) (${skipped.length} skipped for live pages: ${skipped.join(', ') || 'none'})`);
    return;
  }
  // --check
  const cur = lines.slice(region.first, region.last + 1).map((l) => l.replace(/\r$/, '').replace(/\s*,\s*$/, ''));
  const want = newLines.map((l) => l.replace(/\s*,\s*$/, ''));
  let drift = 0;
  if (cur.length !== want.length) { console.log(`DRIFT: ${cur.length} rules in firebase.json vs ${want.length} generated`); drift++; }
  for (let i = 0; i < Math.min(cur.length, want.length); i++) if (cur[i] !== want[i]) { console.log(`DRIFT at rule ${i + 1}:\n  have ${cur[i]}\n  want ${want[i]}`); if (++drift > 5) break; }
  void eolOf;
  if (drift) { console.log('firebase.json is out of sync with scripts/legacy-en-routes.json + the page registry. Run: node scripts/generate-legacy-en-redirects.js --write'); process.exit(1); }
  console.log(`firebase.json /en redirects are in sync (${want.length} rules; ${skipped.length} legacy path(s) skipped for live pages)`);
}
main();
