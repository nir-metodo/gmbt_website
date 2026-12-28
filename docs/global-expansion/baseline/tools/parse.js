'use strict';
// Shared HTML -> facts parser used by the audit scripts (regex based, good enough for Next.js static export HTML).
const he = /[\u0590-\u05FF]/g;
const lat = /[A-Za-z]/g;
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<template[\s\S]*?<\/template>/gi, ' ');
const text = (s) => strip(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const ratio = (t) => { const h = (t.match(he) || []).length; const l = (t.match(lat) || []).length; const tot = h + l; return tot ? { he: h, lat: l, heShare: +(h / tot).toFixed(3) } : { he: 0, lat: 0, heShare: null }; };
const attr = (tag, name) => { const m = tag.match(new RegExp('\\s' + name + '="([^"]*)"', 'i')); return m ? m[1] : null; };
const dec = (u) => { try { return decodeURIComponent(u); } catch { return u; } };
const cls = (r) => (r.heShare === null ? 'none' : r.heShare >= 0.7 ? 'he' : r.heShare <= 0.15 ? 'en' : 'mixed');
const decodeEntities = (s) => (s || '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function parseHtml(html) {
  const head = (html.match(/<head>([\s\S]*?)<\/head>/i) || [, ''])[1];
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];
  const rootTag = (html.match(/<html[^>]*>/i) || [''])[0];
  const title = decodeEntities(((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ''])[1] || '').trim());
  const metas = [...head.matchAll(/<meta\s[^>]*>/gi)].map((m) => m[0]);
  const metaBy = (key, val) => { const m = metas.find((t) => (attr(t, key) || '').toLowerCase() === val); return m ? decodeEntities(attr(m, 'content')) : null; };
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
  const hrefs = [...body.matchAll(/<a\s[^>]*href="([^"]+)"/gi)].map((m) => decodeEntities(m[1]));
  const internal = []; const external = []; const app = [];
  for (const h of hrefs) {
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
  const h1 = [...body.matchAll(/<h1[\s\S]*?<\/h1>/gi)].map((m) => text(m[0]));
  return {
    htmlLang: attr(rootTag, 'lang'), htmlDir: attr(rootTag, 'dir'),
    title, titleLen: title.length,
    description: metaBy('name', 'description'), descLen: (metaBy('name', 'description') || '').length,
    h1,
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
    h1Lang: cls(ratio(h1.join(' '))), titleLang: cls(ratio(title)),
    bailout: (html.match(/BAILOUT_TO_CLIENT_SIDE_RENDERING/g) || []).length,
    hasMain: !!mainM, hasNoscript: /<noscript/i.test(body),
    internalLinks: internal, externalLinkCount: external.length, appLinks: app,
    langQueryLinks: hrefs.filter((h) => /[?&]lang=/.test(h)),
  };
}
module.exports = { parseHtml, dec };
