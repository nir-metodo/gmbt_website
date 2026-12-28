'use strict';
// Scope guard: lists every file that differs from the Phase-0 commit (tracked changes + untracked files) and FAILS when
// a file outside the allow-list was touched (e.g. any Hebrew page, the Hebrew navbar/footer, the Israeli price list, the
// signup steps other than the three allowed ones, the MCP tool code ...). Shared files carry added/removed line budgets so
// the change stays additive.
//   node scripts/regression/check-scope.js [--base b829dbb] [--list]
const path = require('path');
const { execFileSync } = require('child_process');
const { ROOT, REGRESSION_DIR, Report, readJson, parseArgs } = require('./lib/util');

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
}

function main() {
  const args = parseArgs();
  const policy = readJson(path.join(REGRESSION_DIR, 'allowed-paths.json'));
  const base = String(args.base || policy.base);
  const rep = new Report('check-scope');
  const rules = policy.allow.map((r) => ({ ...r, re: new RegExp(r.pattern) }));

  const numstat = new Map();
  for (const line of git(['diff', '--numstat', base, '--']).split('\n').filter(Boolean)) {
    const [a, d, ...rest] = line.split('\t');
    numstat.set(rest.join('\t'), { added: a === '-' ? 0 : +a, removed: d === '-' ? 0 : +d });
  }
  const files = new Map(); // path -> status
  for (const line of git(['diff', '--name-status', base, '--']).split('\n').filter(Boolean)) {
    const parts = line.split('\t');
    files.set(parts[parts.length - 1], parts[0][0]);
  }
  for (const f of git(['ls-files', '--others', '--exclude-standard']).split('\n').filter(Boolean)) files.set(f, 'A');

  const sorted = [...files.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const buckets = { modified: [], added: [], deleted: [] };
  for (const [f, st] of sorted) {
    const rule = rules.find((r) => r.re.test(f));
    const ns = numstat.get(f) || { added: 0, removed: 0 };
    if (st === 'M') buckets.modified.push(`${f}  (+${ns.added} -${ns.removed})`);
    else if (st === 'D') buckets.deleted.push(f);
    else buckets.added.push(f);
    if (!rule) { rep.fail(`file outside the project scope was touched: ${f} [${st}]`); continue; }
    if (st === 'D' && !rule.allowDelete) { rep.fail(`deleting is not allowed: ${f}`); continue; }
    if (st === 'M') {
      if (rule.maxAdded !== undefined && ns.added > rule.maxAdded) rep.fail(`${f}: +${ns.added} lines exceeds the additive budget (${rule.maxAdded})`);
      else if (rule.maxRemoved !== undefined && ns.removed > rule.maxRemoved) rep.fail(`${f}: -${ns.removed} removed lines exceeds the budget (${rule.maxRemoved})`);
      else rep.pass(`${f} within budget (+${ns.added} -${ns.removed})`);
    } else rep.pass(`${f} [${st}] in scope`);
  }
  if (args.list) {
    console.log(`\nMODIFIED existing files (${buckets.modified.length}):\n  ` + buckets.modified.join('\n  '));
    console.log(`\nADDED files (${buckets.added.length}); first 400:\n  ` + buckets.added.slice(0, 400).join('\n  '));
    if (buckets.deleted.length) console.log(`\nDELETED (${buckets.deleted.length}):\n  ` + buckets.deleted.join('\n  '));
  }
  console.log(`changed vs ${base}: modified ${buckets.modified.length}, added ${buckets.added.length}, deleted ${buckets.deleted.length}`);
  process.exit(rep.finish());
}
main();
