'use strict';
// HTML -> facts for the regression package. Regex based (good enough for Next.js static-export HTML, same approach as
// docs/global-expansion/baseline/tools/parse.js). Field definitions for title/description/h1/canonical/robots/hreflang/
// ogLocale/ldTypes/ldSha/mainWords/mainTextSha/headSha are IDENTICAL to baseline/tools/make_baseline.js so baseline v1
// and v2 are comparable; v2 adds htmlLang/htmlDir and the chrome (nav/footer) fingerprints.
const { sha } = require('./util');

const HE = /[\u0590-\u05FF]/g;
const LAT = /[A-Za-z]/g;
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<template[\s\S]*?<\/template>/gi, ' ');
const decodeEntities = (s) => (s || '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (s) => strip(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
// baseline text(): identical to make_baseline.js (used ONLY for mainTextSha)
const baselineText = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const attr = (tag, name) => { const m = tag.match(new RegExp('\\s' + name + '="([^"]*)"', 'i')); return m ? m[1] : null; };
const dec = (u) => { try { return decodeURIComponent(u); } catch { return u; } };
const toRoute = (href) => { try { return decodeURIComponent(new URL(href, 'https://gambot.co.il').pathname); } catch { return href; } };
const ratio = (t) => { const h = (t.match(HE) || []).length; const l = (t.match(LAT) || []).length; const tot = h + l; return tot ? { he: h, lat: l, heShare: +(h / tot).toFixed(3) } : { he: 0, lat: 0, heShare: null }; };
const langClass = (r) => (r.heShare === null ? 'none' : r.heShare >= 0.7 ? 'he' : r.heShare <= 0.15 ? 'en' : 'mixed');
const hrefsOf = (html) => [...html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)].map((m) => decodeEntities(m[1]));

function parseHtml(html) {
  const head = (html.match(/<head>([\s\S]*?)<\/head>/i) || [null, ''])[1];
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [null, html])[1];
  const rootTag = (html.match(/<html[^>]*>/i) || [''])[0];
  const title = decodeEntities(((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [null, ''])[1] || '').trim());
  const metas = [...head.matchAll(/<meta\s[^>]*>/gi)].map((m) => m[0]);
  const metaBy = (key, val) => { const m = metas.find((t) => (attr(t, key) || '').toLowerCase() === val); return m ? decodeEntities(attr(m, 'content')) : null; };
  const links = [...head.matchAll(/<link\s[^>]*>/gi)].map((m) => m[0]);
  const canonicalTag = links.find((t) => (attr(t, 'rel') || '').toLowerCase() === 'canonical');
  const alternates = links
    .filter((t) => (attr(t, 'rel') || '').toLowerCase() === 'alternate' && attr(t, 'hreflang'))
    .map((t) => ({ lang: attr(t, 'hreflang'), href: dec(attr(t, 'href') || '') }));
  const jsonldRaw = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const ldTypes = new Set();
  for (const j of jsonldRaw) {
    try {
      const o = JSON.parse(j);
      const visit = (x) => {
        if (!x || typeof x !== 'object') return;
        if (Array.isArray(x)) return x.forEach(visit);
        if (x['@type']) [].concat(x['@type']).forEach((t) => ldTypes.add(t));
        if (x['@graph']) visit(x['@graph']);
      };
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
  const h1 = [...body.matchAll(/<h1[\s\S]*?<\/h1>/gi)].map((m) => decodeEntities(text(m[0])));
  // chrome fingerprints: visible text + ordered hrefs (class names/hashes intentionally excluded, so CSS-module hash
  // changes do not count, and the page-specific "active link" class does not either).
  const chromeSig = (m) => (m ? text(m[0]) + '\n' + hrefsOf(m[0]).join('\n') : '');
  const navSig = chromeSig(navM);
  const footSig = chromeSig(footM);
  const hrefs = hrefsOf(body);
  const internal = [];
  const externalHrefs = [];
  const appHrefs = [];
  for (const h of hrefs) {
    if (/^(mailto:|tel:|#|javascript:)/i.test(h)) continue;
    let u = h;
    if (/^https?:\/\//i.test(h)) {
      if (/^https?:\/\/(www\.)?gambot\.co\.il/i.test(h)) u = h.replace(/^https?:\/\/(www\.)?gambot\.co\.il/i, '') || '/';
      else if (/^https?:\/\/app\.gambot\.co\.il/i.test(h)) { appHrefs.push(h); continue; }
      else { externalHrefs.push(h); continue; }
    }
    if (!u.startsWith('/')) continue;
    internal.push(dec(u));
  }
  const ldSha = jsonldRaw.map((j) => sha(j));
  return {
    htmlLang: attr(rootTag, 'lang'),
    htmlDir: attr(rootTag, 'dir'),
    title,
    description: metaBy('name', 'description'),
    h1,
    canonical: canonicalTag ? toRoute(dec(attr(canonicalTag, 'href'))) : null,
    robots: metaBy('name', 'robots'),
    hreflang: Object.fromEntries(alternates.map((a) => [a.lang, toRoute(a.href)])),
    alternates,
    ogLocale: metaBy('property', 'og:locale'),
    ogTitle: metaBy('property', 'og:title'),
    ogUrl: metaBy('property', 'og:url'),
    ogImage: metaBy('property', 'og:image'),
    twitterCard: metaBy('name', 'twitter:card'),
    ldTypes: [...ldTypes],
    ldSha,
    jsonld: jsonldRaw,
    mainWords: mainTxt.split(' ').filter(Boolean).length,
    mainTextSha: mainM ? sha(baselineText(mainM[0])) : null,
    headSha: sha(head.replace(/\/_next\/static\/[^"']+/g, '')),
    // The <head> without the build's asset tags (<script>/<link> pointing at /_next/static/): the number of shared chunks changes whenever shared
    // code changes, while every other <head> tag (meta, link rel, JSON-LD, inline script, image preloads) must stay. compare-baseline.js uses this.
    headCoreSha: sha(head.replace(/<(?:script|link)\b[^>]*\/_next\/static\/[^>]*>(?:<\/script>)?/gi, '').replace(/\/_next\/static\/[^"']+/g, '')),
    navSha: navM ? sha(navSig) : null,
    footerSha: footM ? sha(footSig) : null,
    chromeSha: sha(navSig + '\n--\n' + footSig),
    mainLang: langClass(ratio(mainTxt)),
    navLang: langClass(ratio(navTxt)),
    footLang: langClass(ratio(footTxt)),
    // not part of the baseline (large) - used by the Tier-1 checks
    mainText: mainTxt,
    navText: navTxt,
    footText: footTxt,
    allText: allTxt,
    internalLinks: internal,
    externalLinks: externalHrefs,
    appLinks: appHrefs,
    rawHrefs: hrefs,
    hasMain: !!mainM,
  };
}

module.exports = { parseHtml, text, decodeEntities, toRoute, dec, ratio, langClass, hrefsOf };
