'use strict';
const p = require('./inventory_out.json');
const base = 'https://gambot.co.il';
const byRoute = Object.fromEntries(p.map((x) => [x.route, x]));
const toRoute = (href) => { try { return decodeURIComponent(new URL(href, base).pathname); } catch { return href; } };
const issues = { missingSelf: [], notReciprocal: [], targetMissing: [], targetNonCanonical: [], sameUrlAllLangs: [], multiHeToOneEn: {} };
for (const x of p) {
  if (!x.alternates.length) continue;
  const self = x.canonical ? toRoute(x.canonical) : x.route;
  const selfAlt = x.alternates.find((a) => toRoute(a.href) === x.route);
  if (!selfAlt) issues.missingSelf.push(x.route);
  const urls = new Set(x.alternates.filter((a) => a.lang !== 'x-default').map((a) => toRoute(a.href)));
  if (urls.size === 1 && x.alternates.length > 1) issues.sameUrlAllLangs.push(x.route);
  for (const a of x.alternates) {
    if (a.lang === 'x-default') continue;
    const tr = toRoute(a.href);
    if (tr === x.route) continue;
    const t = byRoute[tr];
    if (!t) { issues.targetMissing.push(x.route + ' -> ' + tr); continue; }
    if (t.canonical && toRoute(t.canonical) !== tr) issues.targetNonCanonical.push(x.route + ' -> ' + tr + ' (canonical ' + toRoute(t.canonical) + ')');
    const back = t.alternates.find((b) => toRoute(b.href) === x.route);
    if (!back) issues.notReciprocal.push(x.route + ' [' + a.lang + '] -> ' + tr + ' (no return link)');
  }
}
// English page whose "he" alternate is claimed as the English counterpart by more than one Hebrew page
const enToHe = {};
for (const x of p) for (const a of x.alternates) if (a.lang === 'en' && toRoute(a.href) !== x.route) { (enToHe[toRoute(a.href)] = enToHe[toRoute(a.href)] || []).push(x.route); }
for (const [en, hes] of Object.entries(enToHe)) if (hes.length > 1) issues.multiHeToOneEn[en] = hes;
for (const [k, v] of Object.entries(issues)) {
  const n = Array.isArray(v) ? v.length : Object.keys(v).length;
  console.log('\n##', k, n);
  if (Array.isArray(v)) v.slice(0, 25).forEach((s) => console.log('  ', s)); else console.log(JSON.stringify(v, null, 1));
}
