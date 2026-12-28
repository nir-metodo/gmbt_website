'use strict';
// Normalises the Performance > Pages tab (all countries, 6 months) to site routes: decoded path, trailing slash added, variants merged.
// Writes C:/temp/global_audit/gsc/_gsc_norm.json = [{ p, clk, impr, pos, raws[] }], consumed by gen_inventory.js (the "G" rung).
// Note: page-level impressions are NOT additive across pages (one search can show several pages); per-page values are fine on their own.
const fs = require('fs');
const { get, objs } = require('./gsc_lib');

const toRoute = (href) => { try { return decodeURIComponent(new URL(href, 'https://gambot.co.il').pathname); } catch { return href; } };
const norm = (p) => (p.endsWith('/') || /\.[a-z0-9]{2,5}$/i.test(p) ? p : p + '/');

const rows = objs(get('PERF_ALL', 'דפים'));
const key = 'הדפים המובילים';
const gsc = new Map();
let merged = 0;
for (const r of rows) {
  const raw = toRoute(r[key]);
  const p = norm(raw);
  if (p !== raw) merged++;
  const cur = gsc.get(p) || { clk: 0, impr: 0, posW: 0, raws: [] };
  cur.clk += r['קליקים']; cur.impr += r['הופעות']; cur.posW += r['מקום'] * r['הופעות']; cur.raws.push(raw);
  gsc.set(p, cur);
}
for (const v of gsc.values()) v.pos = v.posW / (v.impr || 1);
fs.writeFileSync('C:/temp/global_audit/gsc/_gsc_norm.json', JSON.stringify([...gsc.entries()].map(([p, v]) => ({ p, clk: v.clk, impr: v.impr, pos: v.pos, raws: v.raws }))));
console.log('GSC rows', rows.length, '-> distinct routes', gsc.size, '(rows merged by trailing slash:', merged + ')');
