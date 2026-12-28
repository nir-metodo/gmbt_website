'use strict';
// Proves that the live site equals the last static export: compares title, description, canonical and robots of every live-crawled
// page (live_crawl.json) with the same route in out/ (inventory_out.json). Run after live_crawl.js and inventory_out.js.
const fs = require('fs');
const inv = JSON.parse(fs.readFileSync('C:/temp/global_audit/inventory_out.json', 'utf8'));
const live = JSON.parse(fs.readFileSync('C:/temp/global_audit/live_crawl.json', 'utf8'));
const by = {};
for (const u of Object.values(live.urls)) { try { by[decodeURIComponent(new URL(encodeURI(u.url)).pathname)] = u; } catch { /* ignore */ } }
const hd = (s) => (typeof s === 'string' ? s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim() : s);
let n = 0; let same = 0; const diffs = [];
for (const x of inv) {
  const l = by[x.route];
  if (!l || l.status !== 200 || !l.facts) continue;
  n++;
  const f = l.facts; const d = [];
  if (hd(f.title || '') !== hd(x.title || '')) d.push('title');
  if (hd(f.description || '') !== hd(x.description || '')) d.push('description');
  if ((f.canonical || '') !== (x.canonical || '')) d.push('canonical');
  if ((f.robots || '') !== (x.robots || '')) d.push('robots');
  if (d.length) diffs.push(x.route + ' ' + d.join(',')); else same++;
}
console.log('compared', n, '| identical (title, description, canonical, robots):', same, '| different:', diffs.length);
for (const d of diffs.slice(0, 30)) console.log(' ', d);
