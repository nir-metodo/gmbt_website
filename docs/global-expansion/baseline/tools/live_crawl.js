'use strict';
// Read-only live check of https://gambot.co.il : sitemaps -> every URL (status, redirect, head facts). Polite: concurrency 4.
const fs = require('fs');
const { parseHtml, dec } = require('./parse');
const BASE = 'https://gambot.co.il';
const UA = 'Mozilla/5.0 (compatible; GambotAudit/1.0; +read-only)';

async function get(url, opts = {}) {
  const r = await fetch(url, { redirect: 'manual', headers: { 'user-agent': UA, ...(opts.headers || {}) }, signal: AbortSignal.timeout(30000) });
  return r;
}
const locs = (xml) => [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
  const b = m[1];
  const loc = (b.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  const lastmod = (b.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || null;
  const alts = [...b.matchAll(/<xhtml:link[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/g)].map((a) => ({ lang: a[1], href: dec(a[2]) }));
  return { loc, lastmod, alts };
});

(async () => {
  const out = { sitemaps: {}, urls: {} };
  const idx = await (await get(BASE + '/sitemap.xml')).text();
  const children = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  out.sitemapIndex = children;
  const sitemapUrls = new Map();
  for (const c of children) {
    const r = await get(c);
    const xml = await r.text();
    const items = /<urlset/.test(xml) ? locs(xml) : [];
    const videoItems = /<urlset/.test(xml) && /video:video/.test(xml) ? items.length : 0;
    out.sitemaps[c] = { status: r.status, count: items.length, video: videoItems, lastmods: [...new Set(items.map((i) => i.lastmod))].slice(0, 5) };
    for (const i of items) { if (!sitemapUrls.has(i.loc)) sitemapUrls.set(i.loc, { ...i, sitemap: c }); }
  }
  out.sitemapUrlCount = sitemapUrls.size;
  const inv = JSON.parse(fs.readFileSync('C:/temp/global_audit/inventory_out.json', 'utf8'));
  const outRoutes = inv.filter((p) => !p.route.startsWith('/__shell') && !/\.html$/.test(p.route) && p.route !== '/404/').map((p) => BASE + encodeURI(p.route));
  const all = new Set([...sitemapUrls.keys(), ...outRoutes]);
  const list = [...all];
  console.log('urls to check', list.length, 'sitemap', sitemapUrls.size, 'out', outRoutes.length);
  let i = 0;
  async function worker() {
    while (i < list.length) {
      const url = list[i++];
      const rec = { url: dec(url), inSitemap: sitemapUrls.has(url), sitemap: (sitemapUrls.get(url) || {}).sitemap || null, lastmod: (sitemapUrls.get(url) || {}).lastmod || null, sitemapAlts: (sitemapUrls.get(url) || {}).alts || [] };
      try {
        const r = await get(url);
        rec.status = r.status;
        rec.location = r.headers.get('location');
        rec.contentType = r.headers.get('content-type');
        rec.xRobots = r.headers.get('x-robots-tag');
        rec.linkHeader = r.headers.get('link');
        if (r.status === 200 && /html/.test(rec.contentType || '')) {
          const html = await r.text();
          rec.facts = parseHtml(html);
          rec.bytes = html.length;
        } else { await r.arrayBuffer().catch(() => {}); }
      } catch (e) { rec.error = String(e && e.message || e); }
      out.urls[url] = rec;
      if (i % 40 === 0) console.log('..', i);
    }
  }
  await Promise.all([1, 2, 3, 4].map(worker));
  fs.writeFileSync('C:/temp/global_audit/live_crawl.json', JSON.stringify(out, null, 1));
  const st = {};
  for (const r of Object.values(out.urls)) st[r.status || r.error] = (st[r.status || r.error] || 0) + 1;
  console.log('done', st);
})().catch((e) => { console.error(e); process.exit(1); });
