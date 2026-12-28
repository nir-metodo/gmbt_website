'use strict';
// Writes sitemap-urls-baseline-*.json (from live_crawl.json) and analytics-events-baseline-*.json (regex scan of gmbt_website/src).
// Run from the folder that holds live_crawl.json (C:/temp/global_audit). A URL listed in several sitemaps is counted under the first one found.
const fs = require('fs');
const path = require('path');
const live = require('./live_crawl.json');
const BASE = 'c:/Users/NirSegas/source/repos/gambot/gmbt_website/docs/global-expansion/baseline/';
const bySm = {};
for (const u of Object.values(live.urls)) { if (!u.inSitemap) continue; (bySm[u.sitemap] = bySm[u.sitemap] || []).push({ url: u.url, status: u.status, lastmod: u.lastmod || null }); }
const out = { generatedAt: '2026-12-28', note: 'URLs listed in the live sitemaps at audit time. After any international change every URL here must still be listed (additions allowed, removals need approval).', sitemapIndex: live.sitemapIndex, counts: Object.fromEntries(Object.entries(bySm).map(([k, v]) => [k, v.length])), sitemaps: Object.fromEntries(Object.entries(bySm).map(([k, v]) => [k, v.map((x) => x.url).sort()])) };
fs.writeFileSync(BASE + 'sitemap-urls-baseline-2026-12-28.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(out.counts), 'index', JSON.stringify(live.sitemapIndex).slice(0, 200));

// events baseline
const root = 'c:/Users/NirSegas/source/repos/gambot/gmbt_website/src';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(js|jsx)$/.test(e.name) && e.name !== 'posts.js') files.push(p); } })(root);
const names = {};
const pats = [/trackEvent\(\s*['"`]([a-zA-Z0-9_]+)['"`]/g, /gtag\(\s*['"]event['"]\s*,\s*['"`]([a-zA-Z0-9_]+)['"`]/g, /\bevent:\s*['"`]([a-z0-9_]+)['"`]/g, /fbq\(\s*['"]track(?:Custom)?['"]\s*,\s*['"`]([A-Za-z0-9_]+)['"`]/g, /dataLayer\.push\(\{\s*event:\s*['"`]([a-zA-Z0-9_]+)['"`]/g];
for (const f of files) { const s = fs.readFileSync(f, 'utf8'); for (const re of pats) { let m; re.lastIndex = 0; while ((m = re.exec(s))) { (names[m[1]] = names[m[1]] || new Set()).add(path.relative(root, f).replace(/\\/g, '/')); } } }
const ev = { generatedAt: '2026-12-28', note: 'Analytics event names emitted by gmbt_website/src (regex scan, posts.js excluded). After any change these names and call sites must remain (additions allowed).', events: Object.fromEntries(Object.entries(names).sort().map(([k, v]) => [k, [...v].sort()])) };
fs.writeFileSync(BASE + 'analytics-events-baseline-2026-12-28.json', JSON.stringify(ev, null, 1));
console.log('events', Object.keys(ev.events).length);
