'use strict';
// Facts policy (Tier 1). Every module under src/lib/facts (and src/lib/comparisons) holds statements about third parties - Meta,
// competitors - that were read from a public source on a given day. This check makes the day and the source part of the code:
//   - each module exports a *_VERIFIED_AT date (ISO, not in the future; a warning after 150 days: "read the source again")
//   - each *_SOURCES list is https, labelled, without duplicates
//   - a comparison fact is either verified (source + date) or marked "verification-required" and then it is never rendered
//   - Coexistence: the rollout table is in date order and every region of Meta's launch exclusion list is matched by a later entry
//   node scripts/regression/check-facts.js [--verbose]
const fs = require('fs');
const path = require('path');
const { ROOT, BASELINE_DIR, Report, exists, parseArgs, readJson } = require('./lib/util');

const DIRS = ['src/lib/facts', 'src/lib/comparisons'];
const STALE_DAYS = 150;
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

const isIso = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const daysAgo = (iso) => Math.floor((Date.now() - Date.parse(iso)) / 86400000);

/** "11 February 2025" -> Date (UTC) */
function parseLongDate(text) {
  const m = String(text).match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (!m) return null;
  const month = MONTHS.indexOf(m[2].toLowerCase());
  return month < 0 ? null : new Date(Date.UTC(+m[3], month, +m[1]));
}

function load(file) {
  try {
    return { mod: require(file) };
  } catch (e) {
    return { error: e };
  }
}

// The names used in Meta's launch exclusion list -> the wording of the later changelog entries.
const REGION_WORDS = {
  India: /\bIndia\b/,
  UK: /United Kingdom|\bUK\b/,
  EEA: /\bEEA\b|European Economic Area/,
  Turkey: /\bTurkey\b/,
  Japan: /\bJapan\b/,
  Nigeria: /\bNigeria\b/,
  Australia: /\bAustralia\b/,
  Philippines: /\bPhilippines\b/,
  'South Korea': /South Korea/,
  'South Africa': /South Africa/,
  Russia: /\bRussia\b/,
};

function checkSources(rep, rel, name, list) {
  rep.check(Array.isArray(list) && list.length > 0, `${rel}: ${name} is a non-empty list`, `${rel}: ${name} must be a non-empty list`);
  if (!Array.isArray(list)) return;
  const seen = new Set();
  for (const s of list) {
    const url = s && s.url;
    rep.check(typeof url === 'string' && /^https:\/\//.test(url), `${rel}: source ${url} is https`, `${rel}: source without an https url (${JSON.stringify(s)})`);
    rep.check(s && typeof s.label === 'string' && s.label.length >= 8, `${rel}: source has a label`, `${rel}: source ${url} has no label`);
    rep.check(!seen.has(url), `${rel}: source ${url} listed once`, `${rel}: source ${url} is listed twice`);
    seen.add(url);
  }
}

function checkCoexistence(rep, rel, mod) {
  const rows = mod.COEXISTENCE_ROLLOUT;
  rep.check(Array.isArray(rows) && rows.length >= 4 && rows.every((r) => Array.isArray(r) && r.length === 2), `${rel}: rollout is a table of [date, text]`, `${rel}: COEXISTENCE_ROLLOUT must be [date, text] rows`);
  if (!Array.isArray(rows)) return;
  const dates = rows.map((r) => parseLongDate(r[0]));
  rep.check(dates.every(Boolean), `${rel}: every rollout date parses`, `${rel}: a rollout date is not "D Month YYYY": ${rows.map((r) => r[0]).join(' | ')}`);
  rep.check(dates.every((d, i) => i === 0 || d >= dates[i - 1]), `${rel}: rollout rows are in date order`, `${rel}: rollout rows are not in date order`);
  rep.check(dates.every((d) => d && d.getTime() <= Date.now()), `${rel}: no rollout date is in the future`, `${rel}: a rollout date is in the future`);

  // the launch announcement row lists the exclusions; later rows must add each of them
  const launchIdx = rows.findIndex((r) => /rollout that leaves out/i.test(r[1]));
  rep.check(launchIdx >= 0, `${rel}: the launch announcement row is present`, `${rel}: no row with the launch exclusion list ("a global rollout that leaves out ...")`);
  const exclusions = mod.COEXISTENCE_LAUNCH_EXCLUSIONS;
  rep.check(Array.isArray(exclusions) && exclusions.length === 11, `${rel}: 11 regions in Meta's launch exclusion list`, `${rel}: Meta's launch announcement names 11 regions (found ${exclusions && exclusions.length})`);
  if (launchIdx < 0 || !Array.isArray(exclusions)) return;
  const launchText = rows[launchIdx][1];
  const later = rows.slice(launchIdx + 1).map((r) => r[1]).join(' ');
  for (const region of exclusions) {
    const re = REGION_WORDS[region];
    if (!re) { rep.fail(`${rel}: no wording rule for the region "${region}" (add it to REGION_WORDS)`); continue; }
    rep.check(re.test(launchText), `${rel}: ${region} is in the launch exclusion row`, `${rel}: ${region} is missing from the launch exclusion row`);
    rep.check(re.test(later), `${rel}: ${region} is added by a later entry`, `${rel}: ${region} was excluded at launch but no later entry adds it - the page says every region has since been added`);
  }

  const feat = mod.COEXISTENCE_FEATURE_ROWS;
  rep.check(Array.isArray(feat) && feat.length >= 10 && feat.every((r) => Array.isArray(r) && r.length === 3 && r.every((c) => typeof c === 'string' && c.length > 3)), `${rel}: feature table rows have 3 cells`, `${rel}: COEXISTENCE_FEATURE_ROWS must be [feature, app, api] rows`);
  if (Array.isArray(feat)) rep.check(new Set(feat.map((r) => r[0])).size === feat.length, `${rel}: feature names are unique`, `${rel}: duplicate feature names`);

  const errs = mod.COEXISTENCE_ERRORS;
  rep.check(Array.isArray(errs) && errs.length >= 5 && errs.every((r) => Array.isArray(r) && r.length === 3 && /^\d{7}(, \d{7})*$/.test(r[0]) && r[1].length > 10 && r[2].length > 10), `${rel}: Meta error table rows are [codes, meaning, fix]`, `${rel}: COEXISTENCE_ERRORS must be [codes, meaning, fix] rows with 7-digit Meta codes`);
  if (Array.isArray(errs)) {
    const codes = errs.flatMap((r) => r[0].split(', '));
    rep.check(new Set(codes).size === codes.length, `${rel}: every Meta error code is listed once`, `${rel}: a Meta error code is listed twice`);
  }

  const f = mod.COEXISTENCE_FACTS || {};
  rep.check(/^\d+\.\d+\.\d+$/.test(f.minAppVersion || ''), `${rel}: app version looks like a version (${f.minAppVersion})`, `${rel}: minAppVersion is not a version string`);
  for (const k of ['messagesPerSecond', 'chatHistoryMonths', 'mediaHistoryDays', 'linkedDevices', 'inactivityDays', 'historyLoadHours']) {
    rep.check(Number.isInteger(f[k]) && f[k] > 0, `${rel}: ${k} = ${f[k]}`, `${rel}: ${k} must be a positive integer`);
  }
}

/** A table of text cells: every row has `width` string cells of at least `min` characters. */
const cellsOk = (rows, width, min = 3) => Array.isArray(rows) && rows.every((r) => Array.isArray(r) && r.length === width && r.every((c) => typeof c === 'string' && c.length >= min));

/** /en/whatsapp-message-templates/ - Meta's template rules (src/lib/facts/templates.js). */
function checkTemplates(rep, rel, mod) {
  const f = mod.TEMPLATE_FACTS || {};
  for (const k of Object.keys(f)) rep.check(Number.isInteger(f[k]) && f[k] > 0, `${rel}: ${k} = ${f[k]}`, `${rel}: ${k} must be a positive integer`);
  rep.check(f.quickReplyButtonsMax <= f.buttonsMax && f.urlButtonsMax <= f.buttonsMax, `${rel}: per-type button limits fit in the button total`, `${rel}: a per-type button limit is higher than the total`);
  rep.check(f.firstPauseHours < f.secondPauseHours, `${rel}: the second pause is longer than the first`, `${rel}: pause durations must grow (first pause, then a longer one, then disabled)`);
  const shapes = [['TEMPLATE_CATEGORY_ROWS', 4, 3, 3], ['TEMPLATE_APPROVAL_STEPS', 2, 4, 12], ['TEMPLATE_STATUS_ROWS', 3, 5, 12], ['TEMPLATE_QUALITY_ROWS', 2, 4, 12], ['TEMPLATE_REJECTION_ROWS', 3, 6, 20], ['TEMPLATE_LIMIT_ROWS', 2, 6, 20], ['TEMPLATE_CATEGORY_CHANGE_ROWS', 2, 3, 12]];
  for (const [name, width, min, max] of shapes) {
    const rows = mod[name];
    rep.check(cellsOk(rows, width) && rows.length >= min && rows.length <= max, `${rel}: ${name} is a table of ${width} cells`, `${rel}: ${name} must be ${min}-${max} rows of ${width} text cells`);
    if (Array.isArray(rows)) rep.check(new Set(rows.map((r) => r[0])).size === rows.length, `${rel}: ${name} rows are unique`, `${rel}: ${name} has a duplicate first cell`);
  }
  const cats = (mod.TEMPLATE_CATEGORY_ROWS || []).map((r) => r[0]).join(',');
  rep.check(cats === 'Marketing,Utility,Authentication', `${rel}: the three Meta categories`, `${rel}: categories must be Marketing, Utility, Authentication (found ${cats})`);
  const un = mod.TEMPLATES_UNVERIFIED;
  rep.check(Array.isArray(un) && un.every((u) => u && u.claim && u.why), `${rel}: unverified claims carry a reason`, `${rel}: TEMPLATES_UNVERIFIED entries need claim and why`);
}

const META_REFERRAL_FIELDS = ['source_url', 'source_id', 'source_type', 'headline', 'body', 'media_type', 'image_url', 'video_url', 'thumbnail_url', 'ctwa_clid', 'ref'];

/** /en/click-to-whatsapp-ads/ - Meta's referral object and the free entry point window (src/lib/facts/ctwa.js). */
function checkCtwa(rep, rel, mod) {
  const f = mod.CTWA_FACTS || {};
  rep.check(Number.isInteger(f.fepDaysMax) && f.fepDaysMax > 0, `${rel}: fepDaysMax = ${f.fepDaysMax}`, `${rel}: fepDaysMax must be a positive integer`);
  const rows = mod.CTWA_REFERRAL_ROWS;
  rep.check(cellsOk(rows, 2) && rows.length >= 6, `${rel}: referral table rows are [Meta field, meaning]`, `${rel}: CTWA_REFERRAL_ROWS must be at least 6 rows of 2 text cells`);
  if (Array.isArray(rows)) {
    const named = rows.flatMap((r) => r[0].split(',').map((s) => s.trim()));
    for (const n of named) rep.check(META_REFERRAL_FIELDS.includes(n), `${rel}: ${n} is a field of Meta's referral object`, `${rel}: ${n} is not a field of Meta's documented referral object`);
    for (const n of META_REFERRAL_FIELDS.filter((x) => x !== 'ref')) rep.check(named.includes(n), `${rel}: ${n} is covered`, `${rel}: Meta's referral field ${n} is not in the table`);
  }
  const un = mod.CTWA_UNVERIFIED;
  rep.check(Array.isArray(un) && un.length >= 1 && un.every((u) => u && u.claim && u.why), `${rel}: unverified claims carry a reason`, `${rel}: CTWA_UNVERIFIED entries need claim and why`);
  // The page must not render the unverified list, nor make conversion-tracking claims (sending conversions to Meta is not proven yet).
  const pageRel = 'src/components/EnglishCtwa/CtwaPage.js';
  const page = fs.existsSync(path.join(ROOT, pageRel)) ? fs.readFileSync(path.join(ROOT, pageRel), 'utf8') : '';
  rep.check(page.length > 0 && !/CTWA_UNVERIFIED/.test(page), `${pageRel}: does not render the unverified list`, `${pageRel}: renders CTWA_UNVERIFIED or is missing`);
  const conv = page.match(/Conversions? API|\bCAPI\b|offline conversion|conversion event|optimi[sz]e (?:your )?ads|\bROAS\b/i);
  rep.check(!conv, `${pageRel}: no conversion-tracking claims`, `${pageRel}: mentions "${conv && conv[0]}" - sending conversions to Meta is not verified yet (see CTWA_UNVERIFIED)`);
}

/** /en/whatsapp-api-pricing/ - how Meta charges per message (src/lib/facts/apipricing.js). The page carries no rate. */
function checkApiPricing(rep, rel, mod) {
  const f = mod.API_PRICING_FACTS || {};
  for (const k of Object.keys(f)) rep.check(Number.isInteger(f[k]) && f[k] > 0, `${rel}: ${k} = ${f[k]}`, `${rel}: ${k} must be a positive integer`);
  rep.check(f.markets === f.namedMarkets + f.regions, `${rel}: ${f.markets} markets = ${f.namedMarkets} named countries + ${f.regions} regions`, `${rel}: markets must equal namedMarkets + regions`);
  rep.check(f.rateCardNoticeMonths < f.addOnNoticeMonths && f.addOnNoticeMonths < f.modelChangeNoticeMonths, `${rel}: the notice periods grow with the size of the change`, `${rel}: notice must be shortest for a rate card, longer for an add-on, longest for a model change`);
  const shapes = [['API_PRICING_CATEGORY_ROWS', 3, 5, 5], ['API_PRICING_FREE_ROWS', 3, 3, 6], ['API_PRICING_CALENDAR_ROWS', 3, 3, 3], ['API_PRICING_TIMELINE_ROWS', 2, 2, 8]];
  for (const [name, width, min, max] of shapes) {
    const rows = mod[name];
    rep.check(cellsOk(rows, width) && rows.length >= min && rows.length <= max, `${rel}: ${name} is a table of ${width} cells`, `${rel}: ${name} must be ${min}-${max} rows of ${width} text cells`);
    if (Array.isArray(rows)) rep.check(new Set(rows.map((r) => r[0])).size === rows.length, `${rel}: ${name} rows are unique`, `${rel}: ${name} has a duplicate first cell`);
  }
  const cats = (mod.API_PRICING_CATEGORY_ROWS || []).map((r) => r[0]).join(',');
  rep.check(cats === 'Marketing,Utility,Authentication,Service,Meta Business Agent', `${rel}: Meta's five categories`, `${rel}: categories must be Marketing, Utility, Authentication, Service, Meta Business Agent (found ${cats})`);
  const dates = (mod.API_PRICING_TIMELINE_ROWS || []).map((r) => parseLongDate(r[0]));
  rep.check(dates.length > 0 && dates.every(Boolean) && dates.every((d, i) => i === 0 || d > dates[i - 1]), `${rel}: timeline dates parse and run oldest first`, `${rel}: API_PRICING_TIMELINE_ROWS needs dates like '1 October 2026', oldest first`);
  const un = mod.API_PRICING_UNVERIFIED;
  rep.check(Array.isArray(un) && un.length >= 1 && un.every((u) => u && u.claim && u.why), `${rel}: unverified claims carry a reason`, `${rel}: API_PRICING_UNVERIFIED entries need claim and why`);
  // The page explains the rules and links to Meta's rate cards. A rate on it would be wrong within a quarter, and the unverified list is never shown.
  const pageRel = 'src/components/EnglishApiPricing/ApiPricingPage.js';
  const page = fs.existsSync(path.join(ROOT, pageRel)) ? fs.readFileSync(path.join(ROOT, pageRel), 'utf8') : '';
  const factsText = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  rep.check(page.length > 0 && !/API_PRICING_UNVERIFIED/.test(page), `${pageRel}: does not render the unverified list`, `${pageRel}: renders API_PRICING_UNVERIFIED or is missing`);
  for (const [label, text] of [[pageRel, page], [rel, factsText]]) {
    const rate = text.match(/[$\u20AC\u00A3\u20AA]\s?\d|\d\s?\u00A2|\d+(?:\.\d+)?\s?(?:cents?|USD|EUR|GBP)\b/);
    rep.check(!rate, `${label}: no Meta rate figures`, `${label}: contains "${rate && rate[0]}" - the page must not copy Meta's rates (they change each quarter)`);
  }
}
/** The comparison data files (src/lib/comparisons) through the one module that joins them with the Gambot column. */
function checkComparisons(rep) {
  const rel = 'src/lib/enSite/compare.js';
  const { mod, error } = load(path.join(ROOT, rel));
  if (error) { rep.fail(`${rel}: cannot be loaded without the build (${String(error.message).split('\n')[0]})`); return 0; }
  const list = mod.COMPARISONS || [];
  const files = fs.readdirSync(path.join(ROOT, 'src/lib/comparisons')).filter((n) => /\.js$/.test(n));
  rep.check(list.length === files.length, `${rel}: ${list.length} comparisons registered for ${files.length} data files`, `${rel}: ${files.length} data files in src/lib/comparisons but ${list.length} comparisons registered in COMPARISONS`);
  const slugs = list.map((c) => c.slug);
  rep.check(new Set(slugs).size === slugs.length, `${rel}: comparison slugs are unique`, `${rel}: duplicate comparison slug`);
  for (const [key, value] of Object.entries(mod.GAMBOT_TOKENS || {})) {
    rep.check(typeof value === 'string' && value.length > 0, `Gambot token {{${key}}} = ${value}`, `Gambot token {{${key}}} has no value - usdPlans.js or content.js changed shape`);
  }
  for (const c of list) {
    const problems = mod.validateComparison(c);
    rep.check(problems.length === 0, `${c.path}: comparison data is valid (${c.rows.length} rows, ${c.sources.length} sources, verified ${c.verifiedAt})`, `${c.path}: ${problems.join(' | ')}`);
    const age = daysAgo(c.verifiedAt);
    if (age > mod.STALE_AFTER_DAYS) rep.warn(`${c.path}: verified ${age} days ago - the page shows a "check current terms" notice after ${mod.STALE_AFTER_DAYS} days`);
    if (c.unverified && c.unverified.length) rep.info(`${c.path}: ${c.unverified.length} items marked "verification required" (not rendered)`);
  }
  return list.length;
}

/**
 * CS-C4: the "outside Israel" block (three hub pages + llms.txt / llms-full.txt) links to a fixed set of pages. Every /en/ target
 * must be LIVE in the registry (a hub must never point at a draft or an unpublished page), every other target must be a page that
 * already exists on the Israeli site (baseline export) and the English sign-up link must carry the llms source tag.
 */
function checkIntl(rep) {
  const rel = 'src/lib/intl/hubInternational.js';
  const file = path.join(ROOT, rel);
  if (!exists(file)) return;
  const { mod, error } = load(file);
  if (error) { rep.fail(`${rel}: cannot be loaded without the build (${String(error.message).split('\n')[0]})`); return; }
  const reg = readJson(path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json'));
  const live = new Set(reg.pages.filter((p) => p.live).map((p) => p.path));
  const baseline = readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json'));
  for (const [key, url] of Object.entries(mod.INTL_URLS || {})) {
    const p = new URL(url).pathname;
    if (p.startsWith('/en/')) rep.check(live.has(p), `${rel}: ${key} -> ${p} is live in the registry`, `${rel}: ${key} links to ${p}, which is not a live English page`);
    else rep.check(Boolean(baseline.pages[p]), `${rel}: ${key} -> ${p} is an existing page`, `${rel}: ${key} links to ${p}, which is not in the baseline export`);
  }
  const signup = typeof mod.signupFromLlms === 'function' ? mod.signupFromLlms() : '';
  rep.check(/\/OnboardingProcess\/\?lang=en&market=intl&cta=llms_txt$/.test(signup), `${rel}: the sign-up link for llms.txt is tagged (${signup.replace(/^https?:\/\/[^/]+/, '')})`, `${rel}: the sign-up link for llms.txt is not the tagged English sign-up URL (${signup})`);
}

/**
 * CS-X1: the integrations hub (src/lib/enSite/integrations.js) is first-party data, so what is checked is that it points at pages
 * that exist: every guide slug is a real src/app/whatsapp-mcp/<slug>/ page that is English in the live export, every guide
 * folder of the site is listed (nothing is silently missing), and every other link of the hub is an existing English page.
 */
function checkIntegrations(rep) {
  const rel = 'src/lib/enSite/integrations.js';
  const file = path.join(ROOT, rel);
  if (!exists(file)) return;
  const { mod, error } = load(file);
  if (error) { rep.fail(`${rel}: cannot be loaded without the build (${String(error.message).split('\n')[0]})`); return; }
  const stamp = mod.INTEGRATIONS_CHECKED_AT;
  if (!isIso(stamp)) rep.fail(`${rel}: INTEGRATIONS_CHECKED_AT = ${JSON.stringify(stamp)} is not an ISO date`);
  else {
    const age = daysAgo(stamp);
    rep.check(age >= 0, `${rel}: INTEGRATIONS_CHECKED_AT ${stamp} is not in the future`, `${rel}: INTEGRATIONS_CHECKED_AT ${stamp} is in the future`);
    if (age > STALE_DAYS) rep.warn(`${rel}: the integrations were checked ${age} days ago - compare with the app's Connections screen again`);
  }
  const baseline = readJson(path.join(BASELINE_DIR, 'pages-baseline-v2-2026-12-28.json'));
  const english = (route) => Boolean(baseline.pages[route]) && baseline.pages[route].ogLocale === 'en_US';

  const slugs = mod.GUIDE_GROUPS.flatMap((g) => g.items.map((i) => i.slug));
  rep.check(new Set(slugs).size === slugs.length, `${rel}: every guide is listed once (${slugs.length})`, `${rel}: a guide is listed twice`);
  for (const s of slugs) {
    rep.check(exists(path.join(ROOT, 'src', 'app', 'whatsapp-mcp', s, 'page.js')), `${rel}: guide ${s} is a page of the site`, `${rel}: guide ${s} has no src/app/whatsapp-mcp/${s}/page.js`);
    rep.check(english(mod.guidePath(s)), `${rel}: guide ${mod.guidePath(s)} is an English page in the export`, `${rel}: ${mod.guidePath(s)} is not an English page of the live export`);
  }
  const folders = fs.readdirSync(path.join(ROOT, 'src', 'app', 'whatsapp-mcp'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  for (const d of folders) rep.check(slugs.includes(d), `${rel}: guide folder ${d} is listed on the hub`, `${rel}: src/app/whatsapp-mcp/${d} exists but the hub does not list it`);

  for (const o of mod.OPEN_INTERFACES) rep.check(english(o.href), `${rel}: ${o.name} -> ${o.href} is an English page in the export`, `${rel}: ${o.name} links to ${o.href}, which is not an English page of the live export`);
  const ids = [...mod.BUILT_IN.map((b) => b.id), ...mod.OPEN_INTERFACES.map((o) => o.id)];
  rep.check(new Set(ids).size === ids.length, `${rel}: ids are unique (${ids.length})`, `${rel}: duplicate id`);
  rep.check(mod.BUILT_IN.every((b) => b.name && b.group && b.summary && b.text), `${rel}: every built-in connection has a name, group, summary and text`, `${rel}: a built-in connection is incomplete`);
}

/**
 * CS-X4: the English blog hub (src/lib/enSite/blog.js) LISTS existing posts, so a post may only be listed while its English text
 * keeps the owner's wording rules: a real English title, description and body, no shekel price, no Israel-only wording, no "BSP",
 * no unsupported superlative or statistic, no Hebrew letters. A later edit of a listed post can therefore never put a claim of that
 * kind behind a link of the English site without this check failing. The hub must link the English-slug URL of the post, and that
 * URL must be one the site already publishes in public/sitemap-blog.xml.
 */
const BLOG_RULES = [
  ['a shekel price', /₪|\bILS\b|\bNIS\b|shekel|agorot/i],
  ['Israel-only wording', /\bIsrael(?:i|is)?\b/],
  ['"BSP" wording', /Business Solution Provider|\bBSPs?\b/],
  ['an unsupported superlative', /#\s?1\b|\bnumber one\b|\bthe best\b(?! of both worlds)|\bleading\b|world'?s (?:first|best)|\bonly (?:platform|solution|provider)\b/i],
  ['an unsupported statistic or certification', /99\.9|ISO\s?27001|GDPR[- ]compliant|SOC ?2\b|\b100\+ /i],
  ['Hebrew letters', /[\u0590-\u05FF]/],
];
const htmlText = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

function checkBlog(rep) {
  const rel = 'src/lib/enSite/blog.js';
  const file = path.join(ROOT, rel);
  if (!exists(file)) return;
  const { mod, error } = load(file);
  if (error) { rep.fail(`${rel}: cannot be loaded without the build (${String(error.message).split('\n')[0]})`); return; }
  const stamp = mod.BLOG_REVIEWED_AT;
  if (!isIso(stamp)) rep.fail(`${rel}: BLOG_REVIEWED_AT = ${JSON.stringify(stamp)} is not an ISO date`);
  else {
    const age = daysAgo(stamp);
    rep.check(age >= 0, `${rel}: BLOG_REVIEWED_AT ${stamp} is not in the future`, `${rel}: BLOG_REVIEWED_AT ${stamp} is in the future`);
    if (age > STALE_DAYS) rep.warn(`${rel}: the listed posts were read ${age} days ago - read their English text again (Meta rules and prices change)`);
  }
  const loaded = load(path.join(ROOT, 'src', 'lib', 'posts.js'));
  if (loaded.error) { rep.fail(`src/lib/posts.js: cannot be loaded (${String(loaded.error.message).split('\n')[0]})`); return; }
  const posts = loaded.mod.default;
  const sitemap = fs.readFileSync(path.join(ROOT, 'public', 'sitemap-en-pages.xml'), 'utf8'); // English posts live on gambot.app

  const ids = mod.FEATURED_POST_IDS;
  rep.check(ids.length >= 1 && new Set(ids).size === ids.length, `${rel}: ${ids.length} posts, each listed once`, `${rel}: a post is listed twice or no post is listed`);
  let groups;
  try { groups = mod.featuredGroups(); } catch (e) { rep.fail(`${rel}: ${e.message}`); return; }
  for (const g of groups) rep.check(g.title && g.intro && g.posts.length >= 1, `${rel}: group "${g.id}" has a title, an intro and ${g.posts.length} post(s)`, `${rel}: group "${g.id}" is incomplete`);

  for (const e of groups.flatMap((g) => g.posts)) {
    const post = posts.find((p) => p.id === e.id);
    const tag = `${rel}: post ${e.id}`;
    const heSlug = loaded.mod.getSeoUrl(post.title.he || '');
    rep.check(e.path === `/blog/${e.id}/${loaded.mod.getSeoUrl(post.title.en)}/` && !e.path.endsWith(`/${heSlug}/`), `${tag}: links its English-slug URL`, `${tag}: ${e.path} is not the English-slug URL of the post`);
    rep.check(sitemap.includes(`<loc>https://gambot.app${e.path}</loc>`), `${tag}: ${e.path} is in sitemap-en-pages.xml`, `${tag}: ${e.path} is not in public/sitemap-en-pages.xml`);
    const body = post.content && typeof post.content === 'object' ? post.content.en : '';
    const words = htmlText(body).split(' ').filter(Boolean).length;
    rep.check(words >= 300, `${tag}: English body has ${words} words`, `${tag}: the English body has only ${words} words (a thin or stub translation is not listed)`);
    // BlogPostContent shows the FAQ in two shapes: { he: [...], en: [...] } of {q, a} strings, or ONE array whose question/answer are
    // { he, en } objects (post 43 is one). Both are English page text, so both are read - the array form used to be skipped.
    const en = (v) => (v && typeof v === 'object' ? v.en : v);
    const faq = Array.isArray(post.faq) ? post.faq : (post.faq && post.faq.en) || [];
    const text = [
      post.title.en, post.description && post.description.en, post.seoTitle && post.seoTitle.en, post.metaDescription && post.metaDescription.en,
      htmlText(body), faq.map((q) => `${en(q.q || q.question)} ${en(q.a || q.answer)}`).join(' '),
    ].filter(Boolean).join(' ');
    for (const [name, re] of BLOG_RULES) {
      const m = text.match(re);
      rep.check(!m, `${tag}: English text is free of ${name}`, `${tag}: the English text contains ${name}: "${m && m[0]}" - fix the post or take it off the hub`);
    }
  }
}

/**
 * Final approval (owner decision): wherever the ENGLISH text of an existing blog post quotes a shekel price it says "Israel only" (English readers
 * are mostly outside Israel and are priced in US dollars). Every post is read: the English halves are what BlogPostContent shows to an English reader
 * and what the English-slug page uses as its meta description. Posts 37 and 45 are exempt: they quote the fines of Israeli law, not a Gambot price.
 * (The hub posts of checkBlog above have no shekel price at all.)
 */
const SHEKEL_AMOUNT = /₪\s?\d|\d\s?₪|\b(?:ILS|NIS)\s?\d|\d\s?(?:ILS|NIS)\b/;
const LAW_POSTS = new Set([37, 45]);
function checkIsraelTags(rep) {
  const loaded = load(path.join(ROOT, 'src', 'lib', 'posts.js'));
  if (loaded.error) { rep.fail(`src/lib/posts.js: cannot be loaded (${String(loaded.error.message).split('\n')[0]})`); return; }
  const en = (v) => (v && typeof v === 'object' ? v.en : v);
  let quoted = 0;
  for (const post of loaded.mod.default) {
    if (LAW_POSTS.has(Number(post.id))) continue;
    const faq = Array.isArray(post.faq) ? post.faq : (post.faq && post.faq.en) || [];
    const parts = [
      ['title', en(post.title)], ['description', en(post.description)], ['SEO title', en(post.seoTitle)], ['meta description', en(post.metaDescription)],
      ['body', post.content && typeof post.content === 'object' ? post.content.en : ''],
      ...faq.map((q, i) => [`FAQ ${i + 1}`, `${en(q.q || q.question)} ${en(q.a || q.answer)}`]),
    ];
    for (const [name, text] of parts) {
      if (typeof text !== 'string' || !SHEKEL_AMOUNT.test(text)) continue;
      // the Hebrew halves (an array-shaped FAQ is Hebrew-only in some posts) are not English text - the Hebrew content is not touched
      if ((text.match(/[\u0590-\u05FF]/g) || []).length > (text.match(/[A-Za-z]/g) || []).length) continue;
      quoted++;
      rep.check(/Israel only/i.test(text), `post ${post.id}: the English ${name} quotes a shekel price and says "Israel only"`, `post ${post.id}: the English ${name} quotes a shekel price without saying "Israel only"`);
    }
  }
  rep.info(`${quoted} English post strings quote a shekel price (each says "Israel only")`);
}

// Pages the kit may link to that are real routes but not listed in a sitemap (legal pages and the sign-up flow).
const KIT_EXTRA_PATHS = new Set(['/privacy/en/', '/TermOfUse/en/', '/TermOfPayments/en/', '/OnboardingProcess/']);

/**
 * The distribution kit (docs/global-expansion/DISTRIBUTION_KIT.md, CS-D4). Every ```text block is copy for an external listing or
 * post that the owner pastes by hand, so it is held to the same rules as the site: the claims policy, dollar amounts that exist
 * in the catalogue, the canonical trial / fee / partner sentences verbatim, and links to pages that exist and are live.
 */
function checkKit(rep) {
  const rel = 'docs/global-expansion/DISTRIBUTION_KIT.md';
  const file = path.join(ROOT, rel);
  if (!exists(file)) { rep.info(`${rel}: not present`); return; }
  const usd = load(path.join(ROOT, 'src/lib/pricing/usdPlans.js'));
  const content = load(path.join(ROOT, 'src/lib/enSite/content.js'));
  if (usd.error || content.error) { rep.fail(`${rel}: cannot load the catalogue to check against (${String((usd.error || content.error).message).split('\n')[0]})`); return; }
  const { scanText } = require('./lib/claims');
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const blocks = [...raw.matchAll(/^```text\n([\s\S]*?)^```/gm)].map((m) => m[1]);
  rep.check(blocks.length >= 12, `${rel}: ${blocks.length} copy blocks`, `${rel}: only ${blocks.length} copy blocks found - a block must open with \`\`\`text on its own line`);

  // 1. the claims policy (no shekel, no BSP wording, no superlatives, no free plan, no Hebrew, ...)
  let bad = 0;
  blocks.forEach((b, i) => {
    for (const f of scanText(b).fails) { bad++; rep.fail(`${rel}: copy block ${i + 1}: ${f.id} "${f.match}" - ${f.why}`); }
  });
  if (!bad) rep.pass(`${rel}: all ${blocks.length} copy blocks pass the claims policy`);

  // 2. dollar amounts: only what the catalogue publishes
  const { USD_PLANS, SIM_MONTHLY_USD, annualMonthlyDisplayUsd } = usd.mod;
  const allowed = new Set([...USD_PLANS.map((p) => p.monthly), ...USD_PLANS.map((p) => annualMonthlyDisplayUsd(p.monthly)), SIM_MONTHLY_USD]);
  let amounts = 0;
  for (const b of blocks) {
    for (const m of b.matchAll(/\$(\d+(?:,\d{3})*(?:\.\d+)?)/g)) {
      amounts++;
      rep.check(allowed.has(Number(m[1].replace(/,/g, ''))), `${rel}: $${m[1]} is a catalogue price`, `${rel}: $${m[1]} is not in the USD catalogue (${[...allowed].join(', ')})`);
    }
  }
  rep.info(`${rel}: ${amounts} dollar amounts in copy blocks`);

  // 3. the canonical sentences, verbatim (the fact sheet must say what the site says)
  const { TRIAL_TERMS, META_FEES_NOTE, API_INCLUDED_NOTE, OFFICIAL_PARTNER } = content.mod;
  const plans = USD_PLANS.map((p) => `${p.name} $${p.monthly}`);
  const plansSentence = `${plans.slice(0, -1).join(', ')} and ${plans[plans.length - 1]} per month`;
  const canon = [['trial terms', TRIAL_TERMS], ['Meta fees sentence', META_FEES_NOTE], ['API-included sentence', API_INCLUDED_NOTE], ['partner wording', OFFICIAL_PARTNER], ['plan prices', plansSentence]];
  for (const [name, text] of canon) rep.check(raw.includes(text), `${rel}: the fact sheet quotes the ${name} verbatim`, `${rel}: the ${name} no longer matches the site - update the kit: "${text}"`);

  // 4. every gambot.co.il link points at a page that exists (English pages: live in the registry; others: in a sitemap)
  const reg = readJson(path.join(ROOT, 'src/lib/enSite/pages.json'));
  const live = new Set(reg.pages.filter((p) => p.live).map((p) => p.path));
  const inSitemaps = new Set();
  for (const n of fs.readdirSync(path.join(ROOT, 'public')).filter((x) => /^sitemap.*\.xml$/.test(x))) {
    for (const m of fs.readFileSync(path.join(ROOT, 'public', n), 'utf8').matchAll(/<loc>https:\/\/gambot\.(?:co\.il|app)([^<]*)<\/loc>/g)) inSitemaps.add(m[1]);
  }
  const paths = new Set();
  for (const m of raw.matchAll(/https:\/\/gambot\.(?:co\.il|app)(\/[^\s)`"'<>]*)?/g)) {
    const p = (m[1] || '/').replace(/[.,;:]+$/, '').split('?')[0];
    paths.add(p);
  }
  for (const p of [...paths].sort()) {
    const ok = p.startsWith('/en/') ? live.has(p) : (inSitemaps.has(p) || KIT_EXTRA_PATHS.has(p));
    rep.check(ok, `${rel}: link ${p} resolves`, `${rel}: link ${p} is not a live page (English pages must be live in pages.json; others must be in a sitemap)`);
  }
}

function main() {
  const args = parseArgs();
  const rep = new Report('check-facts', { verbose: !!args.verbose });
  let modules = 0;
  for (const dir of DIRS) {
    const abs = path.join(ROOT, dir);
    if (!exists(abs)) continue;
    for (const name of fs.readdirSync(abs).filter((n) => /\.js$/.test(n)).sort()) {
      const file = path.join(abs, name);
      const rel = `${dir}/${name}`;
      const { mod, error } = load(file);
      if (error) { rep.fail(`${rel}: cannot be loaded without the build (${String(error.message).split('\n')[0]}) - fact modules must be pure data`); continue; }
      modules++;

      const stamps = Object.keys(mod).filter((k) => /_VERIFIED_AT$/.test(k));
      rep.check(stamps.length >= 1, `${rel}: exports a *_VERIFIED_AT date`, `${rel}: exports no *_VERIFIED_AT date (when was this read from its source?)`);
      for (const k of stamps) {
        const v = mod[k];
        if (!isIso(v)) { rep.fail(`${rel}: ${k} = ${JSON.stringify(v)} is not an ISO date (YYYY-MM-DD)`); continue; }
        const age = daysAgo(v);
        rep.check(age >= 0, `${rel}: ${k} ${v} is not in the future`, `${rel}: ${k} ${v} is in the future`);
        if (age > STALE_DAYS) rep.warn(`${rel}: ${k} is ${age} days old - read the sources again before the next publication`);
        else rep.pass(`${rel}: ${k} ${v} (${age} days old)`);
      }

      for (const k of Object.keys(mod).filter((x) => /_SOURCES$/.test(x))) checkSources(rep, rel, k, mod[k]);
      if (name === 'coexistence.js') checkCoexistence(rep, rel, mod);
      if (name === 'templates.js') checkTemplates(rep, rel, mod);
      if (name === 'ctwa.js') checkCtwa(rep, rel, mod);
      if (name === 'apipricing.js') checkApiPricing(rep, rel, mod);
      if (typeof mod.checkFacts === 'function') {
        // comparison modules bring their own consistency rules (see src/lib/comparisons/*)
        const problems = mod.checkFacts() || [];
        rep.check(problems.length === 0, `${rel}: checkFacts() is clean`, `${rel}: ${problems.join(' | ')}`);
      }
    }
  }
  checkIntl(rep);
  checkIntegrations(rep);
  checkBlog(rep);
  checkIsraelTags(rep);
  checkKit(rep);
  const comparisons = checkComparisons(rep);
  rep.info(`${modules} fact modules, ${comparisons} comparisons`);
  process.exit(rep.finish());
}

main();
