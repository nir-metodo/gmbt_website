'use strict';
// Existing English pages (live before the international project) - Tier 1, no network, no build. Guards owner decisions D-1 and D-3
// for the pages that were NOT written as part of /en/**:
//   * no "Business Solution Provider" / "BSP" self-description (the site says "Official Meta Partner"),
//   * no shekel price quoted to an international reader (self-serve and MCP accounts are created in USD by default),
//   * every "plans from $N/month" sentence quotes the catalogue price (single source: src/lib/pricing/usdPlans.js),
//   * where an existing English page does quote a shekel price (the two broadcast pages, llms.txt) it says "Israel only" (owner decision, final approval),
//   * every English page of the shared Landing template (MCP / API / Cloud API / comparison pages) links the USD price list /en/pricing/,
//   * in-page links go to the English pricing / Coexistence pages, not to the Hebrew price list / Hebrew guide.
// Each page is rendered with the same harness as the other checks (English language), so what is read is what is shipped.
//   node scripts/regression/check-legacy-en.js [--verbose]
const fs = require('fs');
const path = require('path');
const { BASELINE_DIR, Report, readJson, parseArgs } = require('./lib/util');
const R = require('./lib/render');
const { parseHtml, hrefsOf } = require('./lib/html');

// Pages that may quote shekels - with the reason (the final report lists them for the owner).
const SHEKEL_OK = {
  '/one-time-whatsapp-broadcast/': 'service for Israeli recipients, priced and billed in shekels',
  '/recurring-whatsapp-broadcast/': 'service for Israeli recipients, priced and billed in shekels',
  '/developers/': 'API reference: sample payloads of the e-signature endpoints contain a shekel amount (not a Gambot price)',
  '/TermOfUse/en/': 'legal text (English translation of the Hebrew terms)',
  '/TermOfPayments/en/': 'legal text (English translation of the Hebrew terms)',
  '/privacy/en/': 'legal text (English translation of the Hebrew policy)',
  '/one-time-broadcast-terms/en/': 'legal text (English translation of the Hebrew terms)',
};

const BSP = /Business Solution Provider|\bBSPs?\b/;
const SHEKEL = /₪\s?\d|\d\s?₪|\b(?:ILS|NIS)\s?\d|\d\s?(?:ILS|NIS)\b|"priceCurrency":"ILS"/;
const PLANS_FROM = /(?:plans?|paid plans?)\s+(?:start\s+)?from\s+\$(\d+)/gi;
const HEBREW_TARGET = /^\/(PriceList|guide\/whatsapp-coexistence)(\/|$)/;

// Owner decision (final approval): a shekel price on an English page is tagged "Israel only"; the shared Landing template links the USD price list.
const ISRAEL_ONLY = /Israel only/i;
const ISRAEL_TAGGED = ['/one-time-whatsapp-broadcast/', '/recurring-whatsapp-broadcast/'];
const INTL_PRICING = '/en/pricing/';
const APP_ROOT = path.join(__dirname, '..', '..');

/** Routes served by the shared Landing template: the src/app/<route>/page.js files that render <LandingShell>. */
function landingRoutes() {
  const out = new Set();
  const walk = (dir, rel) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) { if (!/^[[(@]/.test(e.name)) walk(path.join(dir, e.name), `${rel}${e.name}/`); continue; }
      if (e.name === 'page.js' && rel && /\bLandingShell\b/.test(fs.readFileSync(path.join(dir, e.name), 'utf8'))) out.add(`/${rel}`);
    }
  };
  walk(path.join(APP_ROOT, 'src', 'app'), '');
  return out;
}

const norm = (h) => {
  const u = String(h).trim().replace(/^https?:\/\/(www\.)?gambot\.(co\.il|app)/i, '');
  return u.startsWith('/') ? u.split('#')[0].split('?')[0] : null;
};

async function main() {
  const args = parseArgs();
  const rep = new Report('check-legacy-en');
  await R.install();
  const { USD_PLANS } = require(path.join(__dirname, '..', '..', 'src', 'lib', 'pricing', 'usdPlans.js'));
  const catalogue = USD_PLANS[0].monthly;
  const base = readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json')).pages;
  const routes = Object.keys(base).filter((r) => base[r].ogLocale === 'en_US' && !r.startsWith('/blog/') && !r.startsWith('/en/'));

  const landing = landingRoutes();
  let landingChecked = 0;
  let scanned = 0;
  let skipped = 0;
  let withPrice = 0;
  for (const route of routes) {
    let r = null;
    try { r = await R.renderPage(route, { lang: 'en' }); } catch (e) { r = null; }
    if (!r || !r.html) { skipped++; if (args.verbose) rep.info(`not rendered by the harness: ${route}`); continue; }
    scanned++;
    const f = parseHtml(r.html);
    const md = r.metadata || {};
    const title = typeof md.title === 'string' ? md.title : (md.title && (md.title.absolute || md.title.default)) || '';
    // keywords are search terms of the topic, not a statement about Gambot, so they are not part of the claim text
    const text = [`${title}\n${md.description || ''}`, f.mainText, f.jsonld.join(' ')];

    rep.check(!text.some((t) => BSP.test(t)), `${route}: no BSP / Business Solution Provider wording`, `${route}: still says "Business Solution Provider" / "BSP" (the site says "Official Meta Partner")`);

    if (SHEKEL_OK[route]) rep.info(`${route}: shekel prices allowed - ${SHEKEL_OK[route]}`);
    else rep.check(!text.some((t) => SHEKEL.test(t)), `${route}: no shekel price`, `${route}: quotes a shekel price to an English reader (USD is the English price)`);
    if (ISRAEL_TAGGED.includes(route)) {
      // every part of the page that quotes a shekel price says "Israel only": title and description (search results), visible text, structured data
      for (const [name, t] of [['title', title], ['meta description', md.description || ''], ['page text', f.mainText], ['structured data', f.jsonld.join(' ')]]) {
        if (SHEKEL.test(t)) rep.check(ISRAEL_ONLY.test(t) || /"eligibleRegion":\s?"IL"/.test(t), `${route}: the ${name} quotes a shekel price and says "Israel only"`, `${route}: the ${name} quotes a shekel price without saying "Israel only"`);
      }
    }

    let amounts = [];
    for (const t of text) amounts = amounts.concat([...t.matchAll(PLANS_FROM)].map((m) => Number(m[1])));
    if (amounts.length) {
      withPrice++;
      rep.check(amounts.every((a) => a === catalogue), `${route}: "plans from $${catalogue}/month" matches the catalogue`, `${route}: quotes $${[...new Set(amounts)].join(', $')} but the catalogue says $${catalogue}`);
    }

    const main = r.html.match(/<main[\s\S]*<\/main>/i);
    const mainHrefs = hrefsOf(main ? main[0] : r.html).map(norm).filter(Boolean);
    const hebrew = [...new Set(mainHrefs.filter((h) => HEBREW_TARGET.test(h)))];
    rep.check(!hebrew.length, `${route}: links the English pricing / Coexistence pages`, `${route}: links the Hebrew page ${hebrew.join(', ')} (use /en/pricing/ and /en/whatsapp-coexistence/)`);
    if (landing.has(route)) {
      landingChecked++;
      rep.check(mainHrefs.includes(INTL_PRICING), `${route}: the shared Landing template links the USD price list (${INTL_PRICING})`, `${route}: renders through the shared Landing template but does not link ${INTL_PRICING} - readers outside Israel have no international price`);
    }
  }

  rep.check(scanned >= 60, `${scanned} existing English pages were rendered and read`, `only ${scanned} existing English pages could be rendered (expected 60 or more)`);
  rep.check(skipped <= 6, `${skipped} page(s) skipped (the harness cannot render them)`, `${skipped} pages could not be rendered - the check would miss them`);
  rep.check(landingChecked >= 30, `${landingChecked} pages of the shared Landing template were rendered and checked for the USD price link`, `only ${landingChecked} Landing-template pages were checked for the USD price link (expected 30 or more)`);
  // llms.txt / llms-full.txt are read by AI crawlers: a line that quotes a shekel price says it is the Israeli price
  for (const name of ['llms.txt', 'llms-full.txt']) {
    fs.readFileSync(path.join(APP_ROOT, 'public', name), 'utf8').split(/\r?\n/).forEach((line, i) => {
      if (SHEKEL.test(line)) rep.check(/Israel/i.test(line), `public/${name}:${i + 1}: the shekel price is tagged as the Israeli price`, `public/${name}:${i + 1}: quotes a shekel price without saying it is the Israeli price ("Israel only")`);
    });
  }
  rep.check(withPrice >= 30, `${withPrice} pages quote the USD plan price (single source FROM_PRICE)`, `only ${withPrice} pages quote the USD plan price - the shared builders no longer carry it`);
  process.exit(rep.finish());
}
main().catch((e) => { console.error(e); process.exit(2); });
