'use strict';
// Read-only dump of the Search Console xlsx exports (docs/global-expansion/baseline/gsc/) into JSON under C:/temp/global_audit/gsc/.
// File names are index-based because the sheet names are Hebrew. Usage: node gsc_dump.js [exports-dir]
const path = require('path');
const fs = require('fs');
const XLSX = require('c:/Users/NirSegas/source/repos/gambot/gmbt_website/node_modules/xlsx');

const dl = process.argv[2] || path.join(__dirname, '..', 'gsc');
const out = 'C:/temp/global_audit/gsc';
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^(COV|LINKS|PERF_IL|PERF_ALL)_\d+\.json$|^_index\.json$/.test(f)) fs.unlinkSync(path.join(out, f));

// id per export: COV = Page indexing (Coverage), LINKS = "More sample links", PERF_IL = Performance filtered to Israel, PERF_ALL = Performance, all countries
const ID = (f) => (f.includes('Coverage') ? 'COV'
  : f.includes('More sample links') ? 'LINKS'
    : f.includes('ISRAEL') ? 'PERF_IL'
      : f.includes('Performance-on-Search') ? 'PERF_ALL' : null);

const files = fs.readdirSync(dl).filter((f) => f.startsWith('https___gambot.co.il_-') && f.endsWith('.xlsx'));
const index = [];
for (const f of files) {
  const id = ID(f);
  if (!id) continue;
  const wb = XLSX.readFile(path.join(dl, f));
  wb.SheetNames.forEach((sn, i) => {
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: null });
    const file = `${id}_${i}.json`;
    fs.writeFileSync(path.join(out, file), JSON.stringify(rows));
    index.push({ id, i, sheet: sn, rows: rows.length, file, header: rows[0] });
  });
}
fs.writeFileSync(path.join(out, '_index.json'), JSON.stringify(index, null, 1));
for (const x of index) console.log(`${x.id}#${x.i} "${x.sheet}" rows=${x.rows} header=${JSON.stringify(x.header)}`);
