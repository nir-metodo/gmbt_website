'use strict';
// Publishes (or takes back) English pages that were built as drafts. A draft lives in the private folder src/app/en/_drafts/<path>/
// (Next.js does not route underscore folders, so it is not exported) and is marked "live": false, "draft": true in
// src/lib/enSite/pages.json. Activating a page, in one step:
//   1. moves  src/app/en/_drafts/<path>/page.js  ->  src/app/en/<path>/page.js   (the DRAFT comment is dropped)
//   2. flips the registry line to "live": true (+ today's lastmod) - the English nav/footer links and the sitemap follow the registry
//   3. regenerates public/sitemap-en.xml and the generated legacy-redirect region of firebase.json
//   4. runs the whole Tier-1 suite
// It changes the working tree only. It never builds, commits or deploys.
//
//   node scripts/regression/activate-en-page.js /en/compare/wati-alternative/ [/en/compare/ ...]
//   node scripts/regression/activate-en-page.js --all-compare          every comparison draft + the hub
//   node scripts/regression/activate-en-page.js --revert /en/compare/wati-alternative/    take a live page back to a draft
//   add --dry-run to print what would happen
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { ROOT, parseArgs } = require('./lib/util');

const REGISTRY = path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json');
const EN_APP = path.join(ROOT, 'src', 'app', 'en');
const HUB = '/en/compare/';

const rest = (p) => p.replace(/^\/en\//, '').replace(/\/$/, '');
const draftFile = (p) => path.join(EN_APP, '_drafts', ...rest(p).split('/'), 'page.js');
const liveFile = (p) => path.join(EN_APP, ...rest(p).split('/'), 'page.js');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

function readRegistry() {
  const text = fs.readFileSync(REGISTRY, 'utf8');
  return { text, data: JSON.parse(text.replace(/^\uFEFF/, '')) };
}

function removeEmptyDirs(dir, stopAt) {
  let cur = dir;
  while (cur.startsWith(stopAt) && cur !== stopAt && fs.existsSync(cur) && fs.readdirSync(cur).length === 0) {
    fs.rmdirSync(cur);
    cur = path.dirname(cur);
  }
}

function dropDraftComment(file) {
  const src = fs.readFileSync(file, 'utf8');
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const lines = src.split(/\r?\n/);
  const i = lines.findIndex((l) => l.startsWith('// DRAFT:'));
  if (i < 0) return;
  let j = i;
  while (j < lines.length && lines[j].startsWith('//')) j++;
  lines.splice(i, j - i);
  fs.writeFileSync(file, lines.join(eol));
}

function addDraftComment(file, p) {
  const src = fs.readFileSync(file, 'utf8');
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const lines = src.split(/\r?\n/);
  const at = lines.findIndex((l) => /^export const metadata/.test(l));
  const note = [
    '// DRAFT: this folder is private (underscore) so Next.js does not route it. scripts/regression/activate-en-page.js moves it to',
    `// src/app/en/${rest(p)}/ and sets live:true in src/lib/enSite/pages.json.`,
  ];
  lines.splice(at < 0 ? 0 : at, 0, ...note);
  fs.writeFileSync(file, lines.join(eol));
}

/** Replaces the flags on the registry line of `p` without re-serialising the file (it is formatted by hand, one page per line). */
function setRegistryFlags(text, p, toLive) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(/\r?\n/);
  const idx = lines.findIndex((l) => l.includes(`"path": "${p}"`));
  if (idx < 0) throw new Error(`${p} is not in pages.json`);
  let line = lines[idx];
  if (toLive) {
    if (!/"live": false, "draft": true,/.test(line)) throw new Error(`${p}: expected "live": false, "draft": true in the registry`);
    line = line.replace('"live": false, "draft": true,', '"live": true,');
    line = line.replace(/"lastmod": "[^"]+"/, `"lastmod": "${today()}"`);
  } else {
    if (!/"live": true,/.test(line)) throw new Error(`${p}: expected "live": true in the registry`);
    line = line.replace('"live": true,', '"live": false, "draft": true,');
  }
  lines[idx] = line;
  return lines.join(eol);
}

function run(label, args, dry) {
  console.log(`> node ${args.join(' ')}`);
  if (dry) return 0;
  const r = spawnSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) console.error(`${label} failed (exit ${r.status})`);
  return r.status;
}

function main() {
  const args = parseArgs();
  const dry = !!args['dry-run'];
  const revert = !!args.revert;
  const reg = readRegistry();
  const paths = [...args._];
  // flags that swallow the next positional (the parser reads "--revert /en/x/" as revert="/en/x/")
  for (const k of ['revert', 'dry-run', 'all-compare']) if (typeof args[k] === 'string' && args[k].startsWith('/en/')) paths.push(args[k]);
  if (args['all-compare']) {
    for (const p of reg.data.pages) if (p.group === 'compare' && p.draft) paths.push(p.path);
  }
  if (!paths.length) { console.error('usage: node scripts/regression/activate-en-page.js <path>... | --all-compare | --revert <path>... [--dry-run]'); process.exit(2); }

  // children first on the way up (the hub needs a live comparison), the hub first on the way down
  const unique = [...new Set(paths)];
  unique.sort((a, b) => (a === HUB ? 1 : 0) - (b === HUB ? 1 : 0));
  if (revert) unique.reverse();

  let text = reg.text;
  for (const p of unique) {
    const entry = reg.data.pages.find((x) => x.path === p);
    if (!entry) { console.error(`${p} is not in the registry`); process.exit(2); }
    if (revert) {
      if (!entry.live) { console.error(`${p} is not live`); process.exit(2); }
      if (!fs.existsSync(liveFile(p))) { console.error(`${p}: ${liveFile(p)} does not exist`); process.exit(2); }
      if (fs.existsSync(draftFile(p))) { console.error(`${p}: a draft copy already exists`); process.exit(2); }
    } else {
      if (entry.live || !entry.draft) { console.error(`${p} is not a draft (live=${entry.live}, draft=${!!entry.draft})`); process.exit(2); }
      if (!fs.existsSync(draftFile(p))) { console.error(`${p}: ${draftFile(p)} does not exist`); process.exit(2); }
      if (fs.existsSync(liveFile(p))) { console.error(`${p}: ${liveFile(p)} already exists`); process.exit(2); }
    }
  }

  // the hub only makes sense with at least one comparison page live
  const willBeLive = new Set(reg.data.pages.filter((x) => x.live).map((x) => x.path));
  for (const p of unique) (revert ? willBeLive.delete(p) : willBeLive.add(p));
  const compareLive = [...willBeLive].filter((p) => /^\/en\/compare\/.+-alternative\/$/.test(p));
  if (willBeLive.has(HUB) && !compareLive.length) { console.error(`${HUB} would be live without any comparison page: activate a comparison with it`); process.exit(2); }

  for (const p of unique) {
    const from = revert ? liveFile(p) : draftFile(p);
    const to = revert ? draftFile(p) : liveFile(p);
    console.log(`${revert ? 'revert ' : 'activate'} ${p}\n  ${path.relative(ROOT, from)}  ->  ${path.relative(ROOT, to)}`);
    if (dry) continue;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
    removeEmptyDirs(path.dirname(from), revert ? EN_APP : path.join(EN_APP, '_drafts'));
    if (revert) addDraftComment(to, p); else dropDraftComment(to);
    text = setRegistryFlags(text, p, !revert);
  }
  if (!dry) fs.writeFileSync(REGISTRY, text);

  let status = run('sitemap', ['scripts/build-sitemap-en.js', '--write'], dry);
  if (!status) status = run('redirects', ['scripts/generate-legacy-en-redirects.js', '--write'], dry);
  if (!status) status = run('regression', ['scripts/regression/run-all.js'], dry);
  console.log(dry ? '\n(dry run: nothing was changed)' : `\n${revert ? 'Reverted' : 'Activated'} ${unique.length} page(s). Build the site yourself to publish; nothing was built, committed or deployed.`);
  process.exit(status || 0);
}

main();
