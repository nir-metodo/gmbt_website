'use strict';
// Prints the T0 numbers quoted in GSC_INDEXING_CHECKLIST.md section 6 from the dumped Search Console exports (see gsc_dump.js).
// Caveat built into the method: the Israel-filtered Pages/Queries tabs exclude anonymised-query traffic, so ALL-minus-IL differencing is only
// valid at CHART / COUNTRIES level (totals), never per page or per query. Query classes below are computed per tab, without differencing.
const { get, objs } = require('./gsc_lib');
const f1 = (n) => (Math.round(n * 10) / 10).toFixed(1);
const pct = (n) => (100 * n).toFixed(1) + '%';
const CH = (id) => objs(get(id, 'תרשים')).map((r) => ({ d: r['תאריך'], clk: r['קליקים'], impr: r['הופעות'], pos: r['מקום'] }));
const A = CH('PERF_ALL'); const I = CH('PERF_IL');
const sum = (a, k) => a.reduce((s, r) => s + r[k], 0);
const wpos = (a) => a.reduce((s, r) => s + r.pos * r.impr, 0) / (sum(a, 'impr') || 1);
console.log('WINDOW', A[0].d, '->', A[A.length - 1].d, 'days', A.length);
console.log('ALL  clicks', sum(A, 'clk'), 'impr', sum(A, 'impr'), 'ctr', pct(sum(A, 'clk') / sum(A, 'impr')), 'pos', f1(wpos(A)));
console.log('IL   clicks', sum(I, 'clk'), 'impr', sum(I, 'impr'), 'ctr', pct(sum(I, 'clk') / sum(I, 'impr')), 'pos', f1(wpos(I)));
const nc = sum(A, 'clk') - sum(I, 'clk'); const ni = sum(A, 'impr') - sum(I, 'impr');
console.log('NON-IL (chart difference) clicks', nc, 'impr', ni, 'ctr', pct(nc / ni));

console.log('\nMONTH | ALL clk | ALL impr | IL clk | IL impr | IL pos | nonIL clk | nonIL impr | nonIL share of impr | nonIL ctr');
const months = {};
A.forEach((r, i) => { const m = r.d.slice(0, 7); (months[m] = months[m] || { a: [], i: [] }); months[m].a.push(r); months[m].i.push(I[i]); });
for (const [m, o] of Object.entries(months)) {
  const nci = sum(o.a, 'clk') - sum(o.i, 'clk'); const nii = sum(o.a, 'impr') - sum(o.i, 'impr');
  console.log(`${m} (${o.a.length}d) | ${sum(o.a, 'clk')} | ${sum(o.a, 'impr')} | ${sum(o.i, 'clk')} | ${sum(o.i, 'impr')} | ${f1(wpos(o.i))} | ${nci} | ${nii} | ${pct(nii / sum(o.a, 'impr'))} | ${pct(nci / (nii || 1))}`);
}

console.log('\nCOUNTRIES (ALL tab): country | clicks | impr | ctr | pos');
const C = objs(get('PERF_ALL', 'מדינות'));
const key = 'מדינה';
C.slice(0, 16).forEach((r) => console.log(`${r[key]} | ${r['קליקים']} | ${r['הופעות']} | ${pct(r['שיעור קליקים'])} | ${r['מקום']}`));
const nonIL = C.filter((r) => r[key] !== 'ישראל');
console.log('countries with >=1 click (non-IL):', nonIL.filter((r) => r['קליקים'] > 0).length, '/ total rows', C.length);
console.log('countries tab non-IL sum clicks', nonIL.reduce((s, r) => s + r['קליקים'], 0), 'impr', nonIL.reduce((s, r) => s + r['הופעות'], 0));
console.log('top non-IL by impressions:', nonIL.slice().sort((a, b) => b['הופעות'] - a['הופעות']).slice(0, 14).map((r) => `${r[key]} ${r['הופעות']}/${r['קליקים']}c pos${r['מקום']}`).join(' ; '));
console.log('\nDEVICES ALL:', objs(get('PERF_ALL', 'מכשירים')).map((r) => `${r['מכשיר']} ${r['קליקים']}c/${r['הופעות']}i/pos${r['מקום']}`).join(' ; '));

const he = (s) => /[\u0590-\u05FF]/.test(s);
const lat = (s) => /[A-Za-z]/.test(s);
const brandRe = /gambot|גמבוט|גאמבוט|גמבט|גמבות|гамбот|gam bot/i;
const mcpRe = /\bmcp\b/i;
const cls = (q) => (brandRe.test(q) ? 'brand' : mcpRe.test(q) ? 'mcp-nonbrand' : he(q) ? 'hebrew-nonbrand' : lat(q) ? 'english-nonbrand' : 'other');
for (const id of ['PERF_ALL', 'PERF_IL']) {
  const Q = objs(get(id, 'שאילתות')).map((r) => ({ q: String(r['השאילתות המובילות']), clk: r['קליקים'], impr: r['הופעות'], pos: r['מקום'] }));
  const agg = {};
  for (const r of Q) { const c = cls(r.q); const o = agg[c] || (agg[c] = { n: 0, clk: 0, impr: 0, posW: 0 }); o.n++; o.clk += r.clk; o.impr += r.impr; o.posW += r.pos * r.impr; }
  const tc = Q.reduce((s, r) => s + r.clk, 0); const ti = Q.reduce((s, r) => s + r.impr, 0);
  console.log(`\nQUERY CLASSES ${id} (rows ${Q.length}, visible clicks ${tc}, visible impr ${ti})`);
  for (const [c, o] of Object.entries(agg)) console.log(`${c} | rows ${o.n} | clicks ${o.clk} (${pct(o.clk / tc)}) | impr ${o.impr} (${pct(o.impr / ti)}) | ctr ${pct(o.clk / (o.impr || 1))} | pos ${f1(o.posW / (o.impr || 1))}`);
}
const QA = objs(get('PERF_ALL', 'שאילתות')).map((r) => ({ q: String(r['השאילתות המובילות']), clk: r['קליקים'], impr: r['הופעות'], pos: r['מקום'] }));
console.log('\nTOP 12 ALL queries by clicks:'); QA.slice().sort((a, b) => b.clk - a.clk).slice(0, 12).forEach((r) => console.log(`"${r.q.slice(0, 60)}" clk=${r.clk} impr=${r.impr} pos=${r.pos}`));
console.log('\nMCP/English non-brand with impr (top 15):'); QA.filter((r) => cls(r.q) === 'mcp-nonbrand' || cls(r.q) === 'english-nonbrand').sort((a, b) => b.impr - a.impr).slice(0, 15).forEach((r) => console.log(`"${r.q.slice(0, 70)}" clk=${r.clk} impr=${r.impr} pos=${r.pos}`));

console.log('\nCOVERAGE (Page indexing) reasons:');
objs(get('COV', 'בעיות קריטיות')).forEach((r) => console.log(`${r['סיבה']} | ${r['מקור']} | ${r['דפים']}`));
const cov = objs(get('COV', 'תרשים')).filter((r) => r['נוספו לאינדקס'] != null);
const pick = ['2026-10-04', '2026-10-24', '2026-11-10', '2026-12-01', '2026-12-15', cov[cov.length - 1]['תאריך']];
for (const d of pick) { const r = cov.find((x) => x['תאריך'] === d); if (r) console.log(`${d}: indexed ${r['נוספו לאינדקס']} | not indexed ${r['לא נוספו לאינדקס']}`); }
