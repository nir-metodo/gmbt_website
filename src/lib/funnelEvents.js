/**
 * Allow-list and sanitiser for the international-funnel analytics events (CS-D3).
 *
 * Pure functions, no browser APIs: unit-testable in Node (scripts/regression/check-events.js loads this file).
 * The browser side (trackFunnel in src/lib/track.js) only ever sends what sanitizeFunnelEvent() returns.
 *
 * Privacy rules (docs/global-expansion/INTERNATIONAL_ANALYTICS_PLAN.md §2-§3):
 *   - only the event names and property keys listed below are accepted;
 *   - values must be short strings / numbers / booleans;
 *   - a value that looks like an e-mail address, a phone number, a token or a URL is dropped (the key is removed,
 *     the event is still sent) - the funnel never carries PII, message content, organisation names or IDs;
 *   - the existing events (conversion, whatsapp_click, mcp_cta_click, generate_lead ... ) are not touched by any of this.
 */

/** Event name -> the only property keys it may carry. */
export const FUNNEL_EVENTS = {
  // A marketing page of the English site was viewed.
  marketing_page_view: ['page_language', 'page_group', 'page_id', 'ai_channel', 'source', 'medium', 'campaign', 'referrer_host'],
  // A primary call-to-action was clicked (sign-up, pricing, MCP docs, contact).
  cta_click: ['cta_id', 'placement', 'destination_group', 'page_group', 'page_id', 'ai_channel', 'source'],
  // The sign-up wizard was opened (once per browser session).
  signup_started: ['signup_method', 'language', 'currency', 'source', 'medium', 'campaign', 'ai_channel', 'entry_page_group', 'market_segment', 'cta_id', 'signup_id'],
  // A step of the wizard was reached. Never the values typed into it.
  signup_step: ['step_name', 'step_index', 'signup_id', 'market_segment', 'language'],
  // The account was created (createNewTrialSubscription succeeded).
  signup_completed: ['signup_method', 'plan', 'currency', 'coexistence', 'market_segment', 'signup_id', 'language'],
  // Meta's embedded-signup window was opened / closed (as observed in the browser).
  whatsapp_connection_started: ['coexistence', 'language', 'signup_id'],
  whatsapp_connection_result: ['result', 'error_class', 'coexistence', 'signup_id', 'language'],
  // The contact form of the English site was submitted (no field values, only where it happened).
  contact_submitted: ['page_group', 'page_id', 'source'],
};

export const FUNNEL_EVENT_NAMES = Object.keys(FUNNEL_EVENTS);

const MAX_VALUE_LENGTH = 100;
const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const URL_RE = /(?:https?:)?\/\/\S+/i; // full or scheme-relative URLs (a bare host name such as referrer_host is allowed)
// 8+ digits, optionally split by spaces, dots, dashes or brackets, with an optional leading +.
const PHONE_RE = /(?:\+|\b)\d[\d\s().-]{6,}\d/;
// Long opaque strings: API keys, JWTs, UUID-like ids, OAuth codes.
const TOKEN_RE = /[A-Za-z0-9_-]{32,}|eyJ[A-Za-z0-9_-]{8,}\./;

/** True when the value must never be sent to analytics. */
export function looksSensitive(value) {
  if (typeof value !== 'string') return false;
  return EMAIL_RE.test(value) || URL_RE.test(value) || PHONE_RE.test(value) || TOKEN_RE.test(value);
}

/**
 * Validate + clean one event.
 * @returns {{ name: string, params: object, dropped: string[] } | null}  null when the event is not on the allow-list.
 */
export function sanitizeFunnelEvent(name, props) {
  const allowed = FUNNEL_EVENTS[name];
  if (!allowed) return null;
  const params = {};
  const dropped = [];
  for (const [key, raw] of Object.entries(props && typeof props === 'object' ? props : {})) {
    if (!allowed.includes(key)) { dropped.push(key); continue; }
    if (raw === undefined || raw === null || raw === '') continue;
    if (typeof raw === 'boolean' || (typeof raw === 'number' && Number.isFinite(raw))) { params[key] = raw; continue; }
    if (typeof raw !== 'string') { dropped.push(key); continue; }
    const value = raw.trim();
    if (!value) continue;
    if (value.length > MAX_VALUE_LENGTH || looksSensitive(value)) { dropped.push(key); continue; }
    params[key] = value;
  }
  return { name, params, dropped };
}

/**
 * The new events can be switched off without a code change: NEXT_PUBLIC_INTL_ANALYTICS=0 (build-time flag).
 * The literal `process.env.NEXT_PUBLIC_INTL_ANALYTICS` is what Next.js inlines into the browser bundle.
 */
export function funnelAnalyticsEnabled(flag = process.env.NEXT_PUBLIC_INTL_ANALYTICS) {
  return String(flag ?? '1') !== '0';
}
