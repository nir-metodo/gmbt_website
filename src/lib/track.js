/**
 * Lightweight, safe conversion-tracking helper for the global developer / MCP / AI-agent funnel.
 *
 * Wraps the site's existing analytics (GA4 `G-GFMXYNTV1N`, Google Ads `AW-18018385768`, Meta Pixel),
 * which are loaded globally in `src/app/layout.js`. This adds the developer/MCP funnel events the
 * business needs to answer: "How many registrations came from organic developer/MCP traffic?"
 *
 * Every call is best-effort and no-ops on the server or when analytics haven't loaded yet, so it is
 * safe to import from any client component. It never throws.
 *
 * Attribution: first-touch landing page + referrer + UTM params are captured once (first visit) in
 * localStorage and attached to every event, so the signup event can be tied back to the entry page.
 */

import { sanitizeFunnelEvent, funnelAnalyticsEnabled } from '@/lib/funnelEvents';

const ATTR_KEY = 'gmbt_first_touch';

/**
 * AI / developer-discovery channel of a visit, so the funnel can answer "which AI surface sent this
 * visitor?". Explicit `utm_source` / `ref` wins; otherwise the referrer host is used. Returns '' when the
 * visit is not from a recognised AI / developer-discovery surface (so ordinary organic traffic stays untagged).
 */
const SOURCE_ALIASES = [
  [/^(claude|claude[-_]?code|anthropic)$/, 'claude'],
  [/^(chatgpt|openai|gpt)$/, 'chatgpt'],
  [/^codex$/, 'codex'],
  [/^cursor$/, 'cursor'],
  [/^(gemini|gemini[-_]?cli|bard)$/, 'gemini'],
  [/^(copilot|vscode|vs[-_]?code)$/, 'copilot'],
  [/^(windsurf|codeium)$/, 'windsurf'],
  [/^(replit|lovable|base44|muse|instinct|poke|town|manus|openclaw|n8n|make|zapier|grok|copilot[-_]?studio)$/, null], // keep the platform name itself
  [/^perplexity$/, 'perplexity'],
  [/^github$/, 'github'],
  [/^npm$/, 'npm'],
  [/^(mcp[-_]?registry|mcp[-_]?directory|smithery|glama|pulsemcp|mcp[-_]?so)$/, 'mcp-directory'],
  [/^agent[-_]?skills?$/, 'agent-skill'],
  [/^mcp[-_]?oauth$/, 'mcp-oauth'],
];
const REFERRER_HOSTS = [
  [/(^|\.)claude\.ai$|(^|\.)anthropic\.com$/, 'claude'],
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$|(^|\.)openai\.com$/, 'chatgpt'],
  [/(^|\.)cursor\.com$|(^|\.)cursor\.sh$/, 'cursor'],
  [/(^|\.)gemini\.google\.com$|(^|\.)aistudio\.google\.com$/, 'gemini'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)grok\.com$/, 'grok'],
  [/(^|\.)manus\.im$/, 'manus'],
  [/(^|\.)poke\.com$/, 'poke'],
  [/(^|\.)town\.com$/, 'town'],
  [/(^|\.)copilot\.microsoft\.com$/, 'copilot'],
  [/(^|\.)github\.com$/, 'github'],
  [/(^|\.)npmjs\.com$/, 'npm'],
  [/(^|\.)registry\.modelcontextprotocol\.io$|(^|\.)smithery\.ai$|(^|\.)glama\.ai$|(^|\.)pulsemcp\.com$|(^|\.)mcp\.so$|(^|\.)cursor\.directory$/, 'mcp-directory'],
];

export function classifyAiChannel({ utm_source = '', ref = '', referrer = '' } = {}) {
  const explicit = String(utm_source || ref || '').trim().toLowerCase();
  if (explicit) {
    for (const [re, name] of SOURCE_ALIASES) if (re.test(explicit)) return name === null ? explicit : name;
  }
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    for (const [re, name] of REFERRER_HOSTS) if (re.test(host)) return name;
  } catch { /* no referrer / "(direct)" */ }
  return '';
}

// Ad-platform click ids -> the platform that sent the click. ONLY the platform name is kept, never the id itself.
const CLICK_ID_PLATFORMS = [
  ['fbclid', 'facebook'], ['gclid', 'google'], ['gbraid', 'google'], ['wbraid', 'google'],
  ['ttclid', 'tiktok'], ['msclkid', 'bing'], ['li_fat_id', 'linkedin'], ['twclid', 'twitter'],
];

/** "facebook" | "google" | ... when the URL carries an ad click id (fbclid / gclid ...), otherwise ''. */
export function clickSourceFromParams(params) {
  try {
    for (const [key, platform] of CLICK_ID_PLATFORMS) if (params.get(key)) return platform;
  } catch { /* no params */ }
  return '';
}

/** Read (and lazily persist on first visit) the first-touch attribution context. */
export function getAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    const existing = window.localStorage.getItem(ATTR_KEY);
    if (existing) return JSON.parse(existing);
    const params = new URLSearchParams(window.location.search);
    const attribution = {
      landing_page: window.location.pathname,
      referrer: document.referrer || '(direct)',
      click_source: clickSourceFromParams(params),
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_term: params.get('utm_term') || '',
      utm_content: params.get('utm_content') || '',
      // Visitor locale/timezone: lets us tell international organic traffic from Israeli traffic even
      // when the landing page and referrer look identical (country itself comes from GA4 geo).
      locale: (navigator.language || '').slice(0, 12),
      timezone: (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })(),
      first_visit: new Date().toISOString(),
    };
    attribution.ai_channel = classifyAiChannel({
      utm_source: attribution.utm_source,
      ref: params.get('ref') || '',
      referrer: document.referrer || '',
    });
    window.localStorage.setItem(ATTR_KEY, JSON.stringify(attribution));
    return attribution;
  } catch {
    return {};
  }
}

/** Fire a GA4/Ads event with first-touch attribution attached. Safe/no-op if gtag is unavailable. */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, { ...getAttribution(), ...params });
    }
  } catch {
    /* analytics must never break the page */
  }
}

// ---------------------------------------------------------------------------------------------------------------
// International funnel events (CS-D3) - additive; nothing above this line behaves differently.
// Only the event names / properties allow-listed in src/lib/funnelEvents.js are sent, values that look like an
// e-mail, phone number, token or URL are dropped, and the whole thing can be switched off with
// NEXT_PUBLIC_INTL_ANALYTICS=0. Goes through gtag(), so Consent Mode v2 (denied by default) still applies.
// ---------------------------------------------------------------------------------------------------------------

/** Random letters-only id, one per browser session, used only to line up the steps of ONE visit. Not an account/org id. */
export function getSignupId() {
  if (typeof window === 'undefined') return '';
  try {
    let id = window.sessionStorage.getItem('gambot_signup_id');
    if (!id) {
      const bytes = new Uint8Array(12);
      (window.crypto || { getRandomValues: (a) => a.map(() => Math.floor(Math.random() * 256)) }).getRandomValues(bytes);
      id = Array.from(bytes, (b) => 'abcdefghijklmnopqrstuvwxyz'[b % 26]).join('');
      window.sessionStorage.setItem('gambot_signup_id', id);
    }
    return id;
  } catch {
    return '';
  }
}

/** Fire one allow-listed funnel event. Safe/no-op on the server, when disabled, or when gtag is unavailable. */
export function trackFunnel(name, props = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (!funnelAnalyticsEnabled() || typeof window.gtag !== 'function') return;
    const attr = getAttribution();
    let referrerHost = '';
    try { referrerHost = new URL(attr.referrer).hostname.replace(/^www\./, ''); } catch { /* "(direct)" or none */ }
    const clean = sanitizeFunnelEvent(name, {
      source: attr.utm_source,
      medium: attr.utm_medium,
      campaign: attr.utm_campaign,
      ai_channel: attr.ai_channel,
      referrer_host: referrerHost,
      ...props,
    });
    if (clean) window.gtag('event', clean.name, clean.params);
  } catch {
    /* analytics must never break the page */
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Visit journey + last touch (sign-up attribution). First touch alone answers "how did they first find us"; these two answer
// "what brought them back / which ad did they click last" and "which sales pages did they read before signing up".
// Everything stays in this browser (localStorage) until the sign-up payload picks it up. Never throws, no-op on the server.
// ---------------------------------------------------------------------------------------------------------------

const LAST_TOUCH_KEY = 'gmbt_last_touch';
const JOURNEY_KEY = 'gmbt_journey';
const SESSION_KEY = 'gmbt_sess';
const WIZARD_PATHS = /^\/(login|onboardingprocess|addpayment|payment-success|payment-failure|complete-waba|wa-connect|oauth-success)(\/|$)/i;

/** Called on every page view (ClientLayout): keeps the last campaign touch, the page count, the session count and the last pages read. */
export function recordVisit(pathname) {
  if (typeof window === 'undefined') return;
  try {
    getAttribution(); // make sure the first touch exists from the very first page
    const params = new URLSearchParams(window.location.search);
    const click = clickSourceFromParams(params);
    if (['utm_source', 'utm_medium', 'utm_campaign'].some((k) => params.get(k)) || click) {
      window.localStorage.setItem(LAST_TOUCH_KEY, JSON.stringify({
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        utm_content: params.get('utm_content') || '',
        click_source: click,
        landing_page: pathname || window.location.pathname,
        at: new Date().toISOString(),
      }));
    }

    let journey = {};
    try { journey = JSON.parse(window.localStorage.getItem(JOURNEY_KEY) || '{}') || {}; } catch { journey = {}; }
    journey.pages = (Number(journey.pages) || 0) + 1;
    if (!window.sessionStorage.getItem(SESSION_KEY)) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
      journey.sessions = (Number(journey.sessions) || 0) + 1;
    }
    journey.sessions = journey.sessions || 1;
    const path = String(pathname || window.location.pathname || '').slice(0, 50);
    const list = Array.isArray(journey.path) ? journey.path : [];
    if (path && !WIZARD_PATHS.test(path) && list[list.length - 1] !== path) list.push(path);
    journey.path = list.slice(-10); // the last 10 sales pages read
    window.localStorage.setItem(JOURNEY_KEY, JSON.stringify(journey));
  } catch {
    /* tracking must never break the page */
  }
}

/** { utm_source, utm_medium, utm_campaign, utm_content, click_source, landing_page, at } of the latest campaign click, or {}. */
export function getLastTouch() {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(window.localStorage.getItem(LAST_TOUCH_KEY) || '{}') || {}; } catch { return {}; }
}

/** { pages, sessions, path: [..] } - page views and sessions in this browser, and the last sales pages read. */
export function getJourney() {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(window.localStorage.getItem(JOURNEY_KEY) || '{}') || {}; } catch { return {}; }
}
