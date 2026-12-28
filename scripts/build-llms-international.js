'use strict';
/**
 * CS-C4 (M-3): writes the "International / English" block at the END of public/llms.txt and public/llms-full.txt, between
 *   <!-- international:start -->  and  <!-- international:end -->
 * Additions only: everything outside the two markers is never read or changed, so the existing text that AI agents already
 * rely on stays byte-for-byte as it was. The text comes from src/lib/intl/hubInternational.js, which reads the USD price
 * catalogue - a price change is one edit plus `--write`.
 *
 *   node scripts/build-llms-international.js --check     exit 1 when a file differs from what this script would write
 *   node scripts/build-llms-international.js --write     create or refresh the block
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const START = '<!-- international:start -->';
const END = '<!-- international:end -->';
const FILES = [
  { rel: 'public/llms.txt', full: false },
  { rel: 'public/llms-full.txt', full: true },
];

// The library is an ES module that Node loads with require(); silence Node's "module type not specified" notice.
process.removeAllListeners('warning');
const lib = require(path.join(ROOT, 'src', 'lib', 'intl', 'hubInternational.js'));

function withBlock(text, block) {
  const body = `${START}\n${block}\n${END}`;
  const s = text.indexOf(START);
  const e = text.indexOf(END);
  if (s >= 0 && e > s) return text.slice(0, s) + body + text.slice(e + END.length);
  if (s >= 0 || e >= 0) throw new Error('only one of the two international markers is present');
  return `${text.replace(/\s*$/, '')}\n\n${body}\n`;
}

function main() {
  const write = process.argv.includes('--write');
  let drift = 0;
  for (const f of FILES) {
    const file = path.join(ROOT, f.rel);
    const cur = fs.readFileSync(file, 'utf8');
    const next = withBlock(cur, lib.llmsInternationalBlock(f.full));
    // text outside the markers must be untouched
    const outside = (t) => t.replace(/<!-- international:start -->[\s\S]*?<!-- international:end -->/, '').replace(/\s+$/, '');
    if (outside(cur) !== outside(next)) throw new Error(`${f.rel}: the existing text would change - refusing`);
    if (cur === next) { console.log(`${f.rel}: international block is up to date`); continue; }
    if (write) { fs.writeFileSync(file, next, 'utf8'); console.log(`${f.rel}: international block written (${next.length - cur.length >= 0 ? '+' : ''}${next.length - cur.length} chars)`); } else { drift++; console.log(`${f.rel}: DRIFT - run: node scripts/build-llms-international.js --write`); }
  }
  process.exit(drift ? 1 : 0);
}
main();
