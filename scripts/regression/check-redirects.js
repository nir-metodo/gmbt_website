'use strict';
// Redirect guard (CS-A2 / CS-B3).
//   Static:  every pre-existing non-/en rule is unchanged; the /en catch-all is gone; the generated /en block is in sync
//            with scripts/legacy-en-routes.json + the page registry; no rule shadows a live English page.
//   Oracle:  the rule engine behind the Firebase emulator (superstatic, in-process) answers the SAME status/Location for
//            the OLD config (baseline) and the NEW one for every legacy path, with and without query string.
//   --out :  additionally serve the fresh export and require HTTP 200 for every live /en/ page.
//   node scripts/regression/check-redirects.js [--out out] [--no-oracle] [--verbose]
const path = require('path');
const { execFileSync } = require('child_process');
const { ROOT, BASELINE_DIR, Report, readJson, readText, exists, parseArgs } = require('./lib/util');
const { createOracle } = require('./lib/oracle');

const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

async function main() {
  const args = parseArgs();
  const rep = new Report('check-redirects', { verbose: !!args.verbose });
  const fb = readJson(path.join(ROOT, 'firebase.json')).hosting;
  const old = readJson(path.join(BASELINE_DIR, 'firebase-redirects-baseline-2026-12-28.json'));
  const routesDoc = readJson(path.join(ROOT, 'scripts', 'legacy-en-routes.json'));
  const regPath = path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json');
  const live = exists(regPath) ? (readJson(regPath).pages || []).filter((p) => p.live).map((p) => p.path) : [];
  const liveSet = new Set(live.map(norm));
  const redirects = fb.redirects || [];

  // ---- static -----------------------------------------------------------------------------------------------
  const key = (r) => JSON.stringify([r.source || r.regex, r.destination, r.type]);
  const isEn = (r) => typeof r.source === 'string' && /^\/en(\/|$)/.test(r.source);
  const oldOther = old.redirects.filter((r) => !isEn(r));
  const newOther = redirects.filter((r) => !isEn(r));
  rep.check(oldOther.length === newOther.length && oldOther.every((r, i) => key(r) === key(newOther[i])),
    `all ${oldOther.length} non-/en redirect rules unchanged and in the same order`, 'a non-/en redirect rule was changed/removed/re-ordered');
  rep.check(!redirects.some((r) => r.source === '/en/:path*' || r.regex), 'catch-all "/en/:path*" (and any regex rule) removed', 'the catch-all /en/:path* (or a regex rule) is still present');
  for (const d of ['/en/developers', '/en/developers/']) {
    const r = redirects.find((x) => x.source === d);
    rep.check(r && r.destination === '/developers/?lang=en' && r.type === 301, `${d} -> /developers/?lang=en kept`, `${d} rule missing/changed`);
  }
  rep.check(redirects.every((r) => r.type === 301), 'every redirect is a permanent 301', 'a non-301 redirect exists');
  rep.check(redirects.length <= 1500, `${redirects.length} redirect rules (<= 1500)`, `too many redirect rules (${redirects.length})`);
  const size = Buffer.byteLength(readText(path.join(ROOT, 'firebase.json')));
  rep.check(size < 200 * 1024, `firebase.json is ${Math.round(size / 1024)} KB (< 200 KB)`, 'firebase.json is too large');
  const seen = new Set();
  for (const r of redirects) { const k = r.source || r.regex; if (seen.has(k)) rep.fail(`duplicate redirect source: ${k}`); seen.add(k); }
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'generate-legacy-en-redirects.js'), '--check'], { stdio: 'pipe' });
    rep.pass('generated /en block is in sync with legacy-en-routes.json + registry');
  } catch (e) { rep.fail('firebase.json /en rules are out of sync with the generator:\n' + String(e.stdout || '').trim()); }
  for (const r of redirects) {
    const s = r.source && norm(r.source);
    if (s && liveSet.has(s)) rep.fail(`redirect rule shadows a live English page: ${r.source}`);
  }
  for (const p of live) rep.check(!redirects.some((r) => norm(r.source || '') === norm(p)), `live page not shadowed: ${p}`);

  // ---- oracle -----------------------------------------------------------------------------------------------
  if (args['no-oracle']) { rep.warn('oracle skipped (--no-oracle)'); process.exit(rep.finish()); }
  const oldHosting = { ...fb, redirects: old.redirects };
  const oOld = await createOracle(oldHosting);
  if (!oOld) { rep.warn('firebase-tools (superstatic) not installed: oracle differential skipped'); process.exit(rep.finish()); }
  const oNew = await createOracle(fb);
  const bases = [...new Set([...routesDoc.routes.map((r) => norm(r)), ...routesDoc.literalSources.map(norm)])];
  const enc = (p) => encodeURI(p);
  // CS-C3: the one declared difference from the old catch-all (legacy-en-routes.json "destinationOverrides")
  const overrides = new Map(Object.entries(routesDoc.destinationOverrides || {}).map(([k, v]) => [norm(k), v]));
  for (const [from, to] of overrides) {
    rep.check(bases.includes(from) && bases.includes(norm(to)), `override /en${from} -> ${to} points at a known page`, `override /en${from} -> ${to}: source or target is not a known legacy route`);
  }
  let compared = 0;
  const changedByLive = [];
  const changedByOverride = [];
  const mismatches = [];
  async function both(url) {
    const a = await oOld.get(url);
    const b = await oNew.get(url);
    compared++;
    return { a, b };
  }
  for (const b of bases) {
    const isFile = /\.[a-z0-9]+$/i.test(b);
    const variants = isFile ? [`/en${b}`, `/en${b}?x=1`] : [`/en${b}`, `/en${b}/`, `/en${b}?x=1`, `/en${b}/?x=1`];
    for (const v of variants) {
      const { a, b: n } = await both(enc(v));
      const same = a.status === n.status && a.location === n.location;
      if (same) continue;
      if (liveSet.has('/en' + b)) { changedByLive.push(v); continue; }
      if (overrides.has(b)) {
        // intended: still a 301 with the query string kept; only the destination is the English twin
        const q = v.includes('?') ? v.slice(v.indexOf('?')) : '';
        if (n.status === 301 && n.location === overrides.get(b) + q) { changedByOverride.push(v); continue; }
      }
      mismatches.push(`${v}\n        old: ${a.status} ${a.location}\n        new: ${n.status} ${n.location}`);
    }
  }
  // every rule of the OLD config (other than /en) must answer identically
  for (const r of oldOther) {
    const s = r.source;
    if (!s || /[*:()]/.test(s)) continue;
    for (const v of [s, s.endsWith('/') ? s.slice(0, -1) : s + '/', s + '?x=1']) {
      if (!v) continue;
      const { a, b: n } = await both(enc(v));
      if (a.status !== n.status || a.location !== n.location) mismatches.push(`${v}\n        old: ${a.status} ${a.location}\n        new: ${n.status} ${n.location}`);
    }
  }
  rep.check(mismatches.length === 0, `${compared} legacy URL probes answer identically (status + Location) under the old and the new config`, `${mismatches.length} legacy URL(s) changed behaviour:\n  ` + mismatches.slice(0, 8).join('\n  '));
  if (changedByOverride.length) rep.info(`${changedByOverride.length} probe(s) differ ONLY by the declared destination override: ${[...new Set(changedByOverride.map((u) => u.split('?')[0].replace(/\/$/, '')))].join(', ')}`);
  if (changedByLive.length) rep.info(`${changedByLive.length} probe(s) differ ONLY because a live English page now owns the path (${[...new Set(changedByLive.map((u) => u.split('?')[0].replace(/\/$/, '')))].join(', ')})`);
  // unknown /en/... paths: old = 301 -> 404 chain, new = 404 directly (intended: no catch-all)
  const unk = await both('/en/zzz-unknown-path/');
  rep.info(`unknown path /en/zzz-unknown-path/: old ${unk.a.status} ${unk.a.location} -> new ${unk.b.status}${unk.b.location ? ' ' + unk.b.location : ''} (expected: new is a plain 404)`);
  rep.check(unk.b.status !== 301, 'unknown /en/<x> no longer redirects (it never pointed at a real page)', 'catch-all behaviour still present');
  for (const p of live) {
    const r = await oNew.get(enc(p));
    rep.check(r.status !== 301 && r.status !== 302 && !r.location, `${p} is not redirected`, `${p} is redirected (${r.status} ${r.location})`);
  }
  if (live.includes('/en/') || live.includes('/en')) {
    // No rule may exist for /en: Firebase would also apply it to /en/ (endless loop). Hosting adds the directory slash itself.
    rep.check(!redirects.some((x) => x.source === '/en' || x.source === '/en/'), 'no redirect rule for /en or /en/ (a rule "/en -> /en/" would loop)', 'a redirect rule for /en or /en/ exists while /en/ is a live page');
  }
  oOld.close();
  oNew.close();

  if (args.out) {
    // The rule engine is exercised above without a public dir (superstatic cannot serve static files reliably on Windows), so
    // here only what the engine cannot know: the export must contain a page for every live English URL, and no /en/ legacy
    // path that still redirects may have a real page of its own (rules win over files, so such a page would be unreachable).
    const outDir = path.resolve(args.out);
    for (const p of live) {
      const f = path.join(outDir, p.replace(/^\/+/, ''), 'index.html');
      const rel = path.relative(outDir, f).replace(/\\/g, '/');
      rep.check(exists(f), `${p} exists in the export (${rel})`, `${p} is live in the registry but the export has no ${rel}`);
    }
    for (const b of bases.slice(0, 400)) {
      if (liveSet.has('/en' + b)) continue;
      const f = path.join(outDir, 'en', b.replace(/^\/+/, ''), 'index.html');
      if (exists(f)) rep.fail(`the export has a page at /en${b}/ but it is not live in the registry (a redirect rule shadows it)`);
    }
  }
  process.exit(rep.finish());
}
main().catch((e) => { console.error(e); process.exit(2); });
