// Fails when a rate on a country landing page differs from components/Pricing/MetaPricingTable.js.
//   node scripts/check-country-pages.js
const fs = require('fs');
const path = require('path');

const read = (f) => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const table = read('components/Pricing/MetaPricingTable.js');
const markets = [...read('lib/countries/markets.js').matchAll(/iso: '(\w\w)', dial: '[^']+',\r?\n\s*rates: \{ marketing: ([\d.]+), utility: ([\d.]+|null) \}/g)];
let failed = 0;
for (const [, iso, marketing, utility] of markets) {
  const row = table.match(new RegExp(`iso: "${iso}".*?marketing: ([\\d.]+), utility: ([\\d.]+)`));
  const ok = row && +row[1] === +marketing && (utility === 'null' || +row[2] === +utility);
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${iso} marketing ${marketing} utility ${utility}`);
}
if (markets.length !== 6) { console.log(`FAIL expected 6 markets, found ${markets.length}`); failed++; }
process.exit(failed ? 1 : 0);
