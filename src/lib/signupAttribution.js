/**
 * Acquisition context sent with the sign-up payload (CS-D1).
 *
 * The backend already accepts and stores it: `NewCustomerOnBoarding.attribution` -> OnboardingV1Controller.ParseAttribution
 * (flat string values, at most 12 non-empty ones, key <= 40 chars, value <= 200 chars) -> RecordWebSignupAttributionAsync
 * -> McpFunnel/{org} + OrganizationInfo (acquisitionSource / utmSource / utmCampaign / referrer ...). The website never sent it,
 * so "where did this account come from?" had no answer for web sign-ups.
 *
 * What it carries: the visitor's first-touch record (src/lib/track.js, localStorage `gmbt_first_touch`: landing page, UTM, AI
 * channel, referrer host, browser locale / time zone) plus how THIS visit entered the wizard (`market`, `lang`, `cta` from the
 * link the English site uses: /OnboardingProcess/?lang=en&market=intl&cta=<placement>_<page>).
 *
 * What it never carries: any value the visitor typed, any identifier, a click id, a full referrer URL (host only), a query string.
 * Any failure returns undefined, and `attribution: undefined` is dropped by JSON.stringify, so the payload is then identical to today's.
 *
 * Pure helpers (composeAttribution, parseEntryParams, entryPageGroup) take plain data so scripts/regression/check-events.js can test them in Node.
 */
import { getAttribution } from '@/lib/track';
import { pageGroupFromPath } from '@/lib/enSite/site';
import { GLOBAL_EN_SSR_SEGMENTS, firstPathSegment, isEnglishChromePath } from '@/lib/globalEnPaths';

const ENTRY_KEY = 'gambot_entry_ctx';
const MAX_KEYS = 12;
const MAX_VALUE = 200;

// The server keeps the FIRST 12 non-empty values, so the keys that matter most come first.
export const ATTRIBUTION_KEY_ORDER = [
  'market', 'lang', 'cta',
  'utm_source', 'utm_medium', 'utm_campaign', 'ai_channel',
  'referrer', 'landing_page',
  'utm_content', 'utm_term', 'locale', 'timezone',
];

const AT_SIGN_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const DIGITS_ONLY_RE = /^\+?\d[\d\s().-]{6,}\d$/;
const SCHEME_RE = /(?:https?:)?\/\/\S+/i;

/** A value is dropped when it is empty or looks like something the visitor could have typed (address, number-only, link). */
function cleanValue(raw) {
  if (typeof raw !== 'string') return '';
  const value = raw.trim().slice(0, MAX_VALUE);
  if (!value || AT_SIGN_RE.test(value) || DIGITS_ONLY_RE.test(value) || SCHEME_RE.test(value)) return '';
  return value;
}

/** "https://www.google.com/search?q=x" -> "www.google.com"; "(direct)" / garbage -> "". Never a path or a query. */
export function referrerHost(raw) {
  if (typeof raw !== 'string' || !raw || raw === '(direct)') return '';
  try { return new URL(raw).host.slice(0, 100); } catch { return ''; }
}

/** The landing page is a path only ("/en/pricing/"): no query, no host, nothing typed. */
function cleanPath(raw) {
  if (typeof raw !== 'string') return '';
  const value = raw.trim();
  return /^\/[^?#\s@]{0,198}$/.test(value) ? value : '';
}

/** market / lang / cta from a query string. Anything else (utm_*, click ids, unknown values) is ignored. */
export function parseEntryParams(search) {
  const out = {};
  try {
    const params = new URLSearchParams(search || '');
    if ((params.get('market') || '').toLowerCase() === 'intl') out.market = 'intl';
    const lang = (params.get('lang') || '').toLowerCase();
    if (lang === 'en' || lang === 'he') out.lang = lang;
    const cta = params.get('cta') || '';
    if (/^[a-z0-9_-]{1,60}$/i.test(cta)) out.cta = cta;
  } catch { /* no query string support: nothing to read */ }
  return out;
}

/**
 * Build the flat attribution object.
 * @param {{market?:string, lang?:string, cta?:string}} entry how this visit entered the wizard
 * @param {object} firstTouch the `gmbt_first_touch` record
 * @returns {Object<string,string>|undefined} undefined when there is nothing to send
 */
export function composeAttribution(entry, firstTouch) {
  const en = entry && typeof entry === 'object' ? entry : {};
  const ft = firstTouch && typeof firstTouch === 'object' ? firstTouch : {};
  const candidates = {
    market: en.market,
    lang: en.lang,
    cta: en.cta,
    utm_source: ft.utm_source,
    utm_medium: ft.utm_medium,
    utm_campaign: ft.utm_campaign,
    ai_channel: ft.ai_channel,
    referrer: referrerHost(ft.referrer),
    landing_page: cleanPath(ft.landing_page),
    utm_content: ft.utm_content,
    utm_term: ft.utm_term,
    locale: ft.locale,
    timezone: ft.timezone,
  };
  const out = {};
  for (const key of ATTRIBUTION_KEY_ORDER) {
    if (Object.keys(out).length >= MAX_KEYS) break;
    const value = key === 'landing_page' ? cleanPath(candidates[key]) : cleanValue(candidates[key]);
    if (value) out[key] = value;
  }
  return Object.keys(out).length ? out : undefined;
}

/** Where the first visit landed, as an analytics group: en | pricing | compare | blog | mcp | api | he | direct | unknown. */
export function entryPageGroup(landingPage) {
  const path = cleanPath(landingPage);
  if (!path) return 'unknown';
  const first = firstPathSegment(path);
  if (first === 'OnboardingProcess') return 'direct';
  if (first === 'en') return pageGroupFromPath(path);
  if (first === 'whatsapp-mcp' || first === 'whatsapp-mcp-vs-whatsapp-web') return 'mcp';
  if (GLOBAL_EN_SSR_SEGMENTS.includes(first)) return 'api';
  if (isEnglishChromePath(path)) return 'en';
  return 'he';
}

/** market / lang / cta of this visit: the URL wins, otherwise what an earlier page of this tab session remembered. */
export function readEntryContext() {
  if (typeof window === 'undefined') return {};
  let saved = {};
  let fresh = {};
  try { saved = JSON.parse(window.sessionStorage.getItem(ENTRY_KEY) || '{}') || {}; } catch { saved = {}; }
  try { fresh = parseEntryParams(window.location.search); } catch { fresh = {}; }
  return { ...saved, ...fresh };
}

/** Called once when the wizard opens: keeps market / lang / cta for the rest of the tab session (a refresh or a step change loses the query string). */
export function rememberWizardEntry() {
  const ctx = readEntryContext();
  try { if (Object.keys(ctx).length) window.sessionStorage.setItem(ENTRY_KEY, JSON.stringify(ctx)); } catch { /* storage blocked: the URL still works */ }
  return ctx;
}

/** The value of `attribution` in the sign-up payload. undefined (key omitted by JSON.stringify) when nothing is known or on any error. */
export function buildSignupAttribution() {
  try {
    if (typeof window === 'undefined') return undefined;
    return composeAttribution(readEntryContext(), getAttribution());
  } catch {
    return undefined;
  }
}
