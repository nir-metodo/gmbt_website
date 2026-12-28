'use strict';
// Read-only inventory of the LAST STATIC EXPORT of gmbt_website (out/). Writes inventory_out.json.
const fs = require('fs');
const path = require('path');

const OUT = 'c:/Users/NirSegas/source/repos/gambot/gmbt_website/out';
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name === '_next') continue; walk(p); }
    else if (e.name.endsWith('.html')) files.push(p);
  }
})(OUT);

const he = /[\u0590-\u05FF]/g;
const lat = /[A-Za-z]/g;
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<template[\s\S]*?<\/template>/gi, ' ');
const text = (s) => strip(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const ratio = (t) => { const h = (t.match(he) || []).length; const l = (t.match(lat) || []).length; const tot = h + l; return tot ? { he: h, lat: l, heShare: +(h / tot).toFixed(3) } : { he: 0, lat: 0, heShare: null }; };
const attr = (tag, name) => { const m = tag.match(new RegExp('\\s' + name + '="([^"]*)"', 'i')); return m ? m[1] : null; };
const dec = (u) => { try { return decodeURIComponent(u); } catch { return u; } };
const cls = (r) => (r.heShare === null ? 'none' : r.heShare >= 0.7 ? 'he' : r.heShare <= 0.15 ? 'en' : 'mixed');

const pages = [];
for (const f of files) {
  const rel = path.relative(OUT, f).replace(/\\/g, '/');
  let route;
  if (rel === 'index.html') route = '/';
  else if (rel.endsWith('/index.html')) route = '/' + rel.slice(0, -'index.html'.length);
  else route = '/' + rel; // e.g. 404.html, payment-success-redirect.html
  const html = fs.readFileSync(f, 'utf8');
  const head = (html.match(/<head>([\s\S]*?)<\/head>/i) || [, ''])[1];
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];
  const rootTag = (html.match(/<html[^>]*>/i) || [''])[0];
  const title = ((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ''])[1] || '').trim();
  const metas = [...head.matchAll(/<meta\s[^>]*>/gi)].map((m) => m[0]);
  const metaBy = (key, val) => { const m = metas.find((t) => (attr(t, key) || '').toLowerCase() === val); return m ? attr(m, 'content') : null; };
  const links = [...head.matchAll(/<link\s[^>]*>/gi)].map((m) => m[0]);
  const canonicalTag = links.find((t) => (attr(t, 'rel') || '').toLowerCase() === 'canonical');
  const alternates = links.filter((t) => (attr(t, 'rel') || '').toLowerCase() === 'alternate' && attr(t, 'hreflang')).map((t) => ({ lang: attr(t, 'hreflang'), href: dec(attr(t, 'href') || '') }));
  const jsonld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const ldTypes = new Set();
  for (const j of jsonld) {
    try {
      const o = JSON.parse(j);
      const visit = (x) => { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(visit); if (x['@type']) [].concat(x['@type']).forEach((t) => ldTypes.add(t)); if (x['@graph']) visit(x['@graph']); };
      visit(o);
    } catch { ldTypes.add('(unparseable)'); }
  }
  const navM = body.match(/<nav[\s\S]*?<\/nav>/i);
  const footM = body.match(/<footer[\s\S]*?<\/footer>/i);
  const mainM = body.match(/<main[\s\S]*?<\/main>/i);
  const mainTxt = mainM ? text(mainM[0]) : text(body);
  const navTxt = navM ? text(navM[0]) : '';
  const footTxt = footM ? text(footM[0]) : '';
  const allTxt = text(body);
  const hrefs = [...body.matchAll(/<a\s[^>]*href="([^"]+)"/gi)].map((m) => m[1]);
  const internal = []; const external = []; const app = [];
  for (let h of hrefs) {
    if (/^(mailto:|tel:|#|javascript:)/i.test(h)) continue;
    let u = h;
    if (/^https?:\/\//i.test(h)) {
      if (/^https?:\/\/(www\.)?gambot\.co\.il/i.test(h)) u = h.replace(/^https?:\/\/(www\.)?gambot\.co\.il/i, '') || '/';
      else if (/^https?:\/\/app\.gambot\.co\.il/i.test(h)) { app.push(h); continue; }
      else { external.push(h); continue; }
    }
    if (!u.startsWith('/')) continue;
    internal.push(dec(u));
  }
  pages.push({
    route: dec(route), file: rel, size: html.length,
    htmlLang: attr(rootTag, 'lang'), htmlDir: attr(rootTag, 'dir'),
    title, titleLen: title.length,
    description: metaBy('name', 'description'), descLen: (metaBy('name', 'description') || '').length,
    h1: [...body.matchAll(/<h1[\s\S]*?<\/h1>/gi)].map((m) => text(m[0])),
    canonical: canonicalTag ? dec(attr(canonicalTag, 'href')) : null,
    alternates,
    robots: metaBy('name', 'robots'),
    ogTitle: metaBy('property', 'og:title'), ogImage: metaBy('property', 'og:image'), ogLocale: metaBy('property', 'og:locale'), ogUrl: metaBy('property', 'og:url'), ogType: metaBy('property', 'og:type'),
    twitterCard: metaBy('name', 'twitter:card'),
    ldTypes: [...ldTypes],
    words: allTxt.split(' ').filter(Boolean).length,
    mainWords: mainTxt.split(' ').filter(Boolean).length,
    mainRatio: ratio(mainTxt), navRatio: ratio(navTxt), footRatio: ratio(footTxt), allRatio: ratio(allTxt),
    mainLang: cls(ratio(mainTxt)), navLang: cls(ratio(navTxt)), footLang: cls(ratio(footTxt)),
    bailout: (html.match(/BAILOUT_TO_CLIENT_SIDE_RENDERING/g) || []).length,
    hasMain: !!mainM, hasNoscript: /<noscript/i.test(body),
    internalLinks: internal, externalLinkCount: external.length, appLinks: app,
    langQueryLinks: hrefs.filter((h) => /[?&]lang=/.test(h)),
  });
}
pages.sort((a, b) => a.route.localeCompare(b.route));
fs.writeFileSync('C:/temp/global_audit/inventory_out.json', JSON.stringify(pages, null, 1));
console.log('pages', pages.length);
const by = (k) => pages.reduce((m, p) => { m[p[k]] = (m[p[k]] || 0) + 1; return m; }, {});
console.log('mainLang', by('mainLang'), 'htmlLang', by('htmlLang'), 'robots', by('robots'));
