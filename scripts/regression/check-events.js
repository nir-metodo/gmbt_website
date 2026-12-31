'use strict';
// Analytics guard (Tier 1, no build). Proves the international funnel events cannot leak PII, cannot touch the existing
// (Israeli) events or conversions, and that every call in the source uses an allow-listed event with allow-listed keys.
//   node scripts/regression/check-events.js
const fs = require('fs');
const path = require('path');
const { ROOT, REGRESSION_DIR, Report, readText } = require('./lib/util');

const fe = require(path.join(ROOT, 'src', 'lib', 'funnelEvents.js'));

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!['node_modules', '.next', 'out'].includes(e.name)) walk(p, out); } else if (/\.(js|jsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

async function main() {
  const rep = new Report('check-events');

  // 1. the allow-list itself
  rep.check(fe.FUNNEL_EVENT_NAMES.length >= 7, `${fe.FUNNEL_EVENT_NAMES.length} funnel events on the allow-list`, 'allow-list is empty');
  const everyKey = new Set(Object.values(fe.FUNNEL_EVENTS).flat());
  for (const bad of ['email', 'phone', 'name', 'message', 'org', 'organization', 'company', 'token', 'url', 'page_url', 'user_id', 'uid', 'ip']) {
    rep.check(!everyKey.has(bad), `no "${bad}" property is accepted`, `allow-list accepts a PII-prone key: ${bad}`);
  }
  // the pre-existing events must never be redefined here
  const legacy = ['conversion', 'generate_lead', 'whatsapp_click', 'mcp_cta_click', 'seo_page_view', 'page_view', 'sign_up', 'purchase'];
  for (const n of legacy) rep.check(!fe.FUNNEL_EVENT_NAMES.includes(n), `existing event "${n}" is not part of the funnel allow-list`, `funnel allow-list redefines the existing event ${n}`);

  // 2. sanitiser behaviour
  const dirty = {
    cta_id: 'hero_signup', placement: 'hero', destination_group: 'signup', page_group: 'en', page_id: 'home',
    email: 'a@b.co', source: 'user@example.com', ai_channel: '+44 7700 900123', campaign: 'https://x.test/a?b=1',
    referrer_host: 'chatgpt.com',
  };
  const out = fe.sanitizeFunnelEvent('cta_click', dirty);
  rep.check(out && out.params.cta_id === 'hero_signup' && out.params.page_id === 'home', 'clean values pass through', 'clean values were altered');
  rep.check(out && !('email' in out.params), 'unknown key "email" is dropped', 'unknown key leaked');
  rep.check(out && !('source' in out.params) && out.dropped.includes('source'), 'e-mail address in a value is dropped', 'e-mail address was sent');
  rep.check(out && !('ai_channel' in out.params), 'phone number in a value is dropped', 'phone number was sent');
  const m = fe.sanitizeFunnelEvent('marketing_page_view', { campaign: 'https://x.test/a?b=1', referrer_host: 'chatgpt.com', source: 'a'.repeat(40) + 'b'.repeat(40) });
  rep.check(m && !('campaign' in m.params), 'URL in a value is dropped', 'URL was sent');
  rep.check(m && m.params.referrer_host === 'chatgpt.com', 'a bare host name (referrer_host) is allowed', 'referrer_host was dropped');
  rep.check(m && !('source' in m.params), 'long opaque token is dropped', 'opaque token was sent');
  rep.check(fe.sanitizeFunnelEvent('conversion', { a: 1 }) === null, 'unknown event name is rejected', 'unknown event accepted');
  rep.check(fe.funnelAnalyticsEnabled('0') === false && fe.funnelAnalyticsEnabled('1') === true && fe.funnelAnalyticsEnabled(undefined) === true, 'kill switch NEXT_PUBLIC_INTL_ANALYTICS=0 disables, default is on', 'kill switch logic is wrong');
  const longVal = fe.sanitizeFunnelEvent('cta_click', { cta_id: 'x'.repeat(101) });
  rep.check(longVal && !('cta_id' in longVal.params), 'value longer than 100 chars is dropped', 'long value was sent');

  // 3. every trackFunnel(...) call in the source is allow-listed
  let calls = 0;
  for (const file of walk(path.join(ROOT, 'src'))) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    if (rel === 'src/lib/track.js' || rel === 'src/lib/funnelEvents.js') continue;
    const src = readText(file);
    for (const c of src.matchAll(/trackFunnel\(\s*(['"`])([a-z_]+)\1\s*(?:,\s*\{([\s\S]*?)\}\s*)?\)/g)) {
      calls++;
      const name = c[2];
      const keys = [...(c[3] || '').matchAll(/(?:^|[\s,{])([A-Za-z_]\w*)\s*:/gm)].map((k) => k[1]);
      const allowed = fe.FUNNEL_EVENTS[name];
      if (!allowed) { rep.fail(`${rel}: trackFunnel('${name}') is not an allow-listed event`); continue; }
      const bad = keys.filter((k) => !allowed.includes(k));
      rep.check(!bad.length, `${rel}: ${name} uses allowed keys`, `${rel}: ${name} passes keys that are not allowed for it: ${bad.join(', ')}`);
    }
  }
  rep.check(calls > 0, `${calls} trackFunnel calls checked`, 'no trackFunnel calls found (scan broken?)');

  // 4. English components never fire Google Ads conversions or the Israeli lead events
  const englishFiles = walk(path.join(ROOT, 'src')).filter((f) => /[\\/](app[\\/]en[\\/]|components[\\/]English[A-Za-z]*[\\/])|NavbarEn|FooterEn|navEn\.data/.test(f));
  for (const f of englishFiles) {
    const src = readText(f);
    const rel = path.relative(ROOT, f).replace(/\\/g, '/');
    rep.check(!/gtag\(\s*['"]event['"]\s*,\s*['"](?:conversion|generate_lead)['"]/.test(src) && !/send_to|AW-\d+/.test(src), `${rel}: no Google Ads conversion / generate_lead`, `${rel}: fires a Google Ads conversion or generate_lead event (the Israeli campaign's)`);
    rep.check(!/fbq\(/.test(src), `${rel}: no Meta pixel call`, `${rel}: calls fbq`);
  }

  // 5. the baseline of existing events: track.js only grew (scope budget: maxRemoved 0) and trackEvent is unchanged
  const track = readText(path.join(ROOT, 'src', 'lib', 'track.js'));
  rep.check(/export function trackEvent\(name, params = \{\}\)/.test(track), 'trackEvent signature unchanged', 'trackEvent signature changed');
  rep.check(fs.existsSync(path.join(REGRESSION_DIR, 'allowed-paths.json')), 'scope policy present', 'scope policy missing');

  await checkSignupFunnel(rep);
  process.exit(rep.finish());
}

// 6. Sign-up attribution (CS-D1) and wizard funnel events (CS-D3): the real modules run in Node against a fake browser.
async function checkSignupFunnel(rep) {
  const { install } = require('./lib/render');
  await install(); // SWC + the "@/" alias: the modules import each other through it
  const sa = require(path.join(ROOT, 'src', 'lib', 'signupAttribution.js'));
  const wf = require(path.join(ROOT, 'src', 'lib', 'intl', 'wizardFunnel.js'));

  // --- pure helpers
  const p = sa.parseEntryParams('?lang=en&market=intl&cta=hero_home&utm_source=x&gclid=abc&email=a@b.co');
  rep.check(JSON.stringify(p) === JSON.stringify({ market: 'intl', lang: 'en', cta: 'hero_home' }), 'entry params: only market / lang / cta are read', `entry params: ${JSON.stringify(p)}`);
  rep.check(Object.keys(sa.parseEntryParams('?market=other&lang=fr&cta=<b>x</b>')).length === 0, 'entry params: unknown market / lang and an unsafe cta are ignored', 'entry params accepted an unknown or unsafe value');
  rep.check(Object.keys(sa.parseEntryParams('?cta=' + 'a'.repeat(61))).length === 0, 'entry params: a cta longer than 60 characters is ignored', 'entry params accepted a 61-character cta');

  const ft = {
    utm_source: 'google', utm_medium: 'organic', utm_campaign: 'wati_alternative_search_q1_2027_en_us', ai_channel: 'chatgpt',
    referrer: 'https://www.google.com/search?q=secret+words', landing_page: '/en/pricing/', utm_content: 'c', utm_term: 't', locale: 'en-US', timezone: 'America/New_York',
  };
  const a = sa.composeAttribution({ market: 'intl', lang: 'en', cta: 'hero_home' }, ft);
  const keys = Object.keys(a || {});
  rep.check(keys.length >= 14 && keys.length <= 24, `attribution stays within the 24 keys the server keeps (${keys.length})`, `attribution has ${keys.length} keys (server keeps 24)`);
  rep.check(keys.slice(0, 3).join() === 'market,lang,cta', 'attribution: market, lang, cta come first (they survive the cut)', `attribution key order: ${keys.join()}`);
  rep.check(a && a.channel === 'ai_chatgpt' && a.timezone === 'America/New_York', 'attribution: carries the readable channel and the timezone', `attribution channel = ${a && a.channel}`);
  rep.check(a && a.referrer === 'www.google.com', 'attribution: referrer is the host only (no path, no search words)', `attribution referrer = ${a && a.referrer}`);
  rep.check(a && a.landing_page === '/en/pricing/' && a.utm_campaign === ft.utm_campaign, 'attribution: landing page is a path, long campaign names survive', 'attribution altered landing_page or utm_campaign');
  rep.check(Object.values(a || {}).every((v) => typeof v === 'string' && v.length <= 200), 'attribution: flat strings of at most 200 characters', 'attribution has a non-string or an over-long value');

  const dirty = sa.composeAttribution({}, { utm_source: 'a@b.co', utm_medium: '+44 7700 900123', utm_campaign: 'https://x.test/y', utm_term: 'fine', referrer: '(direct)', landing_page: 'https://evil.test/x?token=1', locale: 'x'.repeat(500) });
  rep.check(dirty && !('utm_source' in dirty) && !('utm_medium' in dirty) && !('utm_campaign' in dirty), 'attribution: an address, a bare number or a link in a value is dropped', `attribution kept a sensitive value: ${JSON.stringify(dirty)}`);
  rep.check(dirty && dirty.utm_term === 'fine' && !('referrer' in dirty) && !('landing_page' in dirty), 'attribution: "(direct)" and a non-path landing page are dropped, clean values stay', `attribution: ${JSON.stringify(dirty)}`);
  rep.check(dirty && dirty.locale && dirty.locale.length === 200, 'attribution: values are cut at 200 characters', 'attribution did not cut a long value');
  const day = 86400000;
  const fbFirst = { landing_page: '/', referrer: 'https://l.facebook.com/', click_source: 'facebook', utm_source: 'facebook', utm_medium: 'paid_social', utm_campaign: 'muse_whatsapp', first_visit: '2026-12-28T10:00:00Z' };
  const fb = sa.composeAttribution({}, fbFirst, { journey: { sessions: 2, pages: 7, path: ['/', '/pricing/', '/muse-whatsapp/'] }, now: Date.parse('2026-12-31T10:00:00Z') });
  rep.check(fb && fb.channel === 'paid_facebook' && fb.click_source === 'facebook', 'attribution: an ad click id marks the account as paid_facebook', `fb attribution: ${JSON.stringify(fb)}`);
  rep.check(fb && fb.sessions === '2' && fb.pages_viewed === '7' && fb.days_since_first_visit === '3' && fb.journey === '/ > /pricing/ > /muse-whatsapp/', 'attribution: sessions, pages viewed, days since first visit and the pages read', `fb journey: ${JSON.stringify(fb)}`);
  const goog = sa.composeAttribution({}, { landing_page: '/en/pricing/', referrer: 'https://www.google.com/', first_visit: '2026-12-31T10:00:00Z' }, { lastTouch: { click_source: 'google', utm_campaign: 'brand', landing_page: '/' }, now: Date.parse('2026-12-31T10:00:00Z') });
  rep.check(goog && goog.channel === 'organic_google' && goog.last_channel === 'paid_google' && goog.last_utm_campaign === 'brand', 'attribution: first touch organic google, last touch a Google ad', `goog attribution: ${JSON.stringify(goog)}`);
  const same = sa.composeAttribution({}, { referrer: '(direct)', utm_source: 'x', first_visit: '2026-12-31T10:00:00Z' }, { lastTouch: { utm_source: 'x' } });
  rep.check(same && !('last_channel' in same) && same.channel === 'utm_x', 'attribution: last touch is omitted when it equals the first touch', `same attribution: ${JSON.stringify(same)}`);
  rep.check(sa.composeAttribution({}, {}) === undefined && sa.composeAttribution(null, null) === undefined && sa.composeAttribution('x', 5) === undefined, 'attribution: nothing known -> undefined (JSON.stringify omits the key)', 'attribution returned something for empty input');
  rep.check(JSON.stringify({ a: 1, attribution: undefined }) === '{"a":1}', 'an undefined attribution leaves the payload byte-identical', 'JSON.stringify keeps an undefined key');

  const groups = [['/en/pricing/', 'pricing'], ['/en/compare/wati-alternative/', 'compare'], ['/en/', 'en'], ['/whatsapp-mcp/claude/', 'mcp'], ['/whatsapp-api/', 'api'], ['/whatsapp-chatbot/', 'en'], ['/privacy/en/', 'en'], ['/', 'he'], ['/OnboardingProcess/', 'direct'], ['', 'unknown'], ['https://evil.test/', 'unknown']];
  for (const [input, want] of groups) rep.check(sa.entryPageGroup(input) === want, `entry page group ${JSON.stringify(input)} -> ${want}`, `entry page group ${JSON.stringify(input)} -> ${sa.entryPageGroup(input)} (wanted ${want})`);

  const names = [1, 2, 3, 4, 5].map((n) => wf.wizardStepName(n, false)).join();
  rep.check(names === 'plan,sim,details,verify,whatsapp' && wf.wizardStepName(4, true) === 'sim_payment', 'wizard step names', `wizard step names: ${names}`);
  const ctxSrc = readText(path.join(ROOT, 'src', 'contexts', 'LanguageContext.js'));
  rep.check(/getCurrency = \(\) => \(currentLanguage === 'he' \? 'ILS' : 'USD'\)/.test(ctxSrc) && wf.wizardCurrency('en') === 'USD' && wf.wizardCurrency('he') === 'ILS', 'wizard currency mirrors LanguageContext.getCurrency', 'wizardCurrency no longer mirrors LanguageContext.getCurrency');

  // --- end to end against a fake browser
  const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }; };
  const sent = [];
  const makeBrowser = ({ search, pathname, lang, referrer }) => {
    const w = { location: { search, pathname }, localStorage: mem(), sessionStorage: mem(), crypto: require('crypto').webcrypto, gtag: (...args) => sent.push(args) };
    Object.defineProperty(globalThis, 'window', { value: w, configurable: true, writable: true });
    Object.defineProperty(globalThis, 'document', { value: { referrer, documentElement: { lang } }, configurable: true, writable: true });
    Object.defineProperty(globalThis, 'navigator', { value: { language: 'en-US' }, configurable: true, writable: true });
    return w;
  };
  const events = () => sent.filter((a) => a[0] === 'event').map((a) => ({ name: a[1], params: a[2] }));

  makeBrowser({ search: '?lang=en&market=intl&cta=hero_home', pathname: '/OnboardingProcess/', lang: 'en', referrer: 'https://www.google.com/search?q=secret' });
  const entry = sa.rememberWizardEntry();
  rep.check(entry.market === 'intl' && entry.cta === 'hero_home', 'rememberWizardEntry keeps market / cta', `rememberWizardEntry: ${JSON.stringify(entry)}`);
  const built = sa.buildSignupAttribution();
  rep.check(built && built.market === 'intl' && built.lang === 'en' && built.cta === 'hero_home' && built.referrer === 'www.google.com', 'buildSignupAttribution (English wizard, URL params)', `buildSignupAttribution: ${JSON.stringify(built)}`);
  Object.defineProperty(globalThis.window, 'location', { value: { search: '', pathname: '/OnboardingProcess/' }, configurable: true, writable: true });
  const later = sa.buildSignupAttribution();
  rep.check(later && later.cta === 'hero_home' && later.market === 'intl', 'the entry context survives a refresh (sessionStorage)', `after refresh: ${JSON.stringify(later)}`);

  process.env.NEXT_PUBLIC_INTL_ANALYTICS = '1';
  wf.reportWizardStep(1, 'plan');
  wf.reportWizardStep(1, 'plan');
  wf.reportWizardStep(2, 'sim');
  let ev = events();
  rep.check(ev.map((e) => e.name).join() === 'signup_started,signup_step,signup_step', 'wizard: signup_started once, one signup_step per step, no duplicates on refresh', `wizard events: ${ev.map((e) => e.name).join()}`);
  rep.check(ev[0] && ev[0].params.language === 'en' && ev[0].params.currency === 'USD' && ev[0].params.market_segment === 'international' && ev[0].params.cta_id === 'hero_home' && ev[0].params.signup_method === 'web', 'signup_started carries language, currency, segment, cta, method', `signup_started params: ${JSON.stringify(ev[0] && ev[0].params)}`);
  rep.check(ev.every((e) => /^[a-z]{12}$/.test(e.params.signup_id || '')) && new Set(ev.map((e) => e.params.signup_id)).size === 1, 'wizard events share one random letters-only signup_id', 'signup_id is missing, not random letters or changes between events');
  wf.reportSignupCompleted('Pro', 'USD', true);
  wf.reportSignupCompleted('Pro', 'USD', true);
  wf.reportConnectionStarted(true);
  wf.reportConnectionResult('success', true);
  ev = events();
  rep.check(ev.filter((e) => e.name === 'signup_completed').length === 1, 'signup_completed is reported once per session', 'signup_completed was reported more than once');
  const done = ev.find((e) => e.name === 'signup_completed');
  rep.check(done && done.params.plan === 'Pro' && done.params.coexistence === true && done.params.currency === 'USD', 'signup_completed carries plan, currency, coexistence', `signup_completed params: ${JSON.stringify(done && done.params)}`);
  rep.check(ev.some((e) => e.name === 'whatsapp_connection_started') && ev.some((e) => e.name === 'whatsapp_connection_result' && e.params.result === 'success'), 'whatsapp_connection_started / _result are reported', 'whatsapp_connection events missing');
  const leak = JSON.stringify(ev);
  rep.check(!/@|https?:|secret|search\?q/.test(leak), 'no address, link or referrer search words in any event', 'an event carries an address, a link or referrer search words');

  const before = sent.length;
  process.env.NEXT_PUBLIC_INTL_ANALYTICS = '0';
  wf.reportWizardStep(3, 'details');
  wf.reportConnectionStarted(false);
  rep.check(sent.length === before, 'NEXT_PUBLIC_INTL_ANALYTICS=0 silences every wizard event', 'wizard events are still sent with the kill switch on');
  process.env.NEXT_PUBLIC_INTL_ANALYTICS = '1';

  // Hebrew wizard: same code path, Hebrew + ILS, nothing English-specific, still no crash without any storage or gtag
  sent.length = 0;
  makeBrowser({ search: '', pathname: '/OnboardingProcess/', lang: 'he', referrer: '' });
  wf.reportWizardStep(1, 'plan');
  const he = events()[0];
  rep.check(he && he.name === 'signup_started' && he.params.language === 'he' && he.params.currency === 'ILS' && he.params.market_segment === 'unknown', 'Hebrew wizard: language he, currency ILS, segment unknown', `Hebrew signup_started: ${JSON.stringify(he && he.params)}`);
  Object.defineProperty(globalThis, 'window', { value: {}, configurable: true, writable: true });
  let threw = false;
  try { wf.reportWizardStep(1, 'plan'); wf.reportSignupCompleted('x', 'y', false); wf.reportConnectionStarted(false); sa.rememberWizardEntry(); sa.buildSignupAttribution(); } catch { threw = true; }
  rep.check(!threw, 'every helper is a no-op / safe when storage and gtag are missing', 'a helper threw without storage or gtag');
  delete globalThis.window; delete globalThis.document;
  rep.check(sa.buildSignupAttribution() === undefined, 'on the server buildSignupAttribution() is undefined', 'buildSignupAttribution returned a value on the server');
}

main().catch((e) => { console.error(e); process.exit(2); });
