'use strict';
// One-off: adds `headCoreSha` to baseline v2 and makes compare-baseline.js compare it instead of `headSha`.
//
// Why: `headSha` fingerprints the whole <head> with only the asset URLs blanked, so it also counts HOW MANY shared
// <script>/<link> asset tags the build emits. That number changes for every page as soon as shared code changes (the English
// header/footer now ship in the shared layout bundle), although no tag of the page itself changed. `headCoreSha` drops the
// asset tags (everything that points at /_next/static/) and keeps every other <head> tag: meta, link rel=canonical/alternate,
// JSON-LD, inline scripts, preloads of site images, fonts, ... (scripts/regression/lib/html.js).
//
// Source of the new values: the LIVE site, which is the release the baseline was generated from. For every route the live page
// must first reproduce every other baseline field (title ... chromeSha); otherwise the route is not taken from live. A route that
// live answers with a redirect (e.g. /whatsapp-api-pricing/ -> /PriceList/, the static file is unreachable) falls back to the
// local export (--out) provided that export reproduces the other baseline fields; those routes are listed in the file.
//
// Run it BEFORE the new build goes live (afterwards "live" is the new site) and only once:
//   node scripts/regression/backfill-head-core-sha.js [--out out] [--dry-run]
const fs = require('fs');
const path = require('path');
const https = require('https');
const { parseArgs, resolveOutDir, readJson, BASELINE_DIR } = require('./lib/util');
const { parseHtml } = require('./lib/html');
const { loadOut } = require('./lib/out');

const FILE = path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json');
const ORIGIN = 'https://gambot.co.il';

function fetchLive(route) {
  return new Promise((resolve) => {
    const req = https.get(ORIGIN + encodeURI(route), { headers: { 'user-agent': 'gambot-regression-baseline', accept: 'text/html' } }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString('utf8') }));
    });
    req.on('error', (e) => resolve({ status: 0, body: '', error: e.message }));
    req.setTimeout(30000, () => req.destroy(new Error('timeout')));
  });
}

async function main() {
  const args = parseArgs();
  const doc = readJson(FILE);
  if (doc.fields.includes('headCoreSha') && Object.values(doc.pages).every((p) => p.headCoreSha)) {
    console.log('baseline already has headCoreSha: nothing to do');
    return;
  }
  const compared = doc.fields.filter((f) => f !== 'headSha' && f !== 'headCoreSha');
  const same = (a, b) => compared.every((f) => JSON.stringify(a[f] === undefined ? null : a[f]) === JSON.stringify(b[f] === undefined ? null : b[f]));
  const out = loadOut(resolveOutDir(args));
  const routes = Object.keys(doc.pages);
  const fromLive = new Map();
  const fromOut = [];
  const problems = [];
  let next = 0;
  async function worker() {
    while (next < routes.length) {
      const route = routes[next++];
      let live = await fetchLive(route);
      // Firebase cleanUrls answers /x.html with a redirect to /x, and the not-found page is served (status 404) for any unknown path
      if (live.status >= 300 && live.status < 400 && /\.html$/.test(route)) live = await fetchLive(route === '/404.html' ? '/regression-probe-no-such-page' : route.replace(/\.html$/, ''));
      if (route === '/404.html' && live.status !== 404) live = await fetchLive('/regression-probe-no-such-page');
      const usable = live.body && (live.status === 200 || (route === '/404.html' && live.status === 404));
      if (usable && same(doc.pages[route], parseHtml(live.body))) { fromLive.set(route, parseHtml(live.body).headCoreSha); continue; }
      const local = out.get(route);
      if (local && same(doc.pages[route], local.facts)) { fromOut.push(route); continue; }
      problems.push(`${route} (live status ${live.status})`);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`routes ${routes.length}: ${fromLive.size} taken from live, ${fromOut.length} from the local export, ${problems.length} problems`);
  fromOut.forEach((r) => console.log(`  from export (live is not comparable): ${r}`));
  if (problems.length) {
    problems.forEach((p) => console.error(`  PROBLEM ${p}`));
    console.error('aborted: some routes do not reproduce the baseline on live or in the export, so the baseline would be wrong');
    process.exit(1);
  }
  if (args['dry-run']) { console.log('dry run: nothing written'); return; }
  for (const route of routes) doc.pages[route].headCoreSha = fromLive.has(route) ? fromLive.get(route) : out.get(route).facts.headCoreSha;
  doc.fields = doc.fields.map((f) => (f === 'headSha' ? 'headCoreSha' : f));
  doc.headCoreSha = {
    note: 'compare-baseline.js compares headCoreSha (the <head> without /_next/static asset tags) instead of headSha; headSha stays in every page record for reference. Values taken from the live site of the baseline release, see scripts/regression/backfill-head-core-sha.js.',
    backfilledOn: new Date().toISOString().slice(0, 10),
    fromLiveRoutes: fromLive.size,
    fromExportRoutes: fromOut,
  };
  fs.writeFileSync(FILE, JSON.stringify(doc));
  console.log(`baseline updated: ${path.relative(process.cwd(), FILE)}`);
}
main();
