/**
 * Funnel events of the sign-up wizard (CS-D3): signup_started, signup_step, signup_completed,
 * whatsapp_connection_started, whatsapp_connection_result.
 *
 * Everything goes through trackFunnel() (src/lib/track.js), i.e. only allow-listed names and keys (src/lib/funnelEvents.js),
 * values that look like an address / number / token / link are dropped, Consent Mode v2 still applies, and
 * NEXT_PUBLIC_INTL_ANALYTICS=0 switches all of it off. No value the visitor typed, no organisation or company data, no IDs
 * other than `signup_id` (random letters, one per browser session) are ever passed in.
 *
 * Every function is best-effort: it never throws and never blocks the wizard.
 */
import { trackFunnel, getSignupId, getAttribution } from '@/lib/track';
import { readEntryContext, entryPageGroup } from '@/lib/signupAttribution';

const STARTED_KEY = 'gambot_signup_started';
const STEPS_KEY = 'gambot_signup_steps';
const COMPLETED_KEY = 'gambot_signup_completed_evt';

/**
 * The wizard language right now. <html lang> is written synchronously by LangSync before any child effect runs, whereas a value
 * taken from the React context inside an effect can still be the server default ("he") on the very first render.
 */
export function wizardLanguage() {
  try { return document.documentElement.lang === 'en' ? 'en' : 'he'; } catch { return 'he'; }
}

/** Same rule as LanguageContext.getCurrency(): the English wizard shows USD, the Hebrew one ILS. */
export function wizardCurrency(language) {
  return language === 'en' ? 'USD' : 'ILS';
}

/** "plan" -> 1, "sim" -> 2, "details" -> 3, "sim_payment" | "verify" -> 4, "whatsapp" -> 5. */
export function wizardStepName(step, payingForSim) {
  if (step === 1) return 'plan';
  if (step === 2) return 'sim';
  if (step === 3) return 'details';
  if (step === 4) return payingForSim ? 'sim_payment' : 'verify';
  return 'whatsapp';
}

/** True the first time `value` is seen under `key` in this browser session (a refresh or a step change must not report twice). */
function firstTime(key, value) {
  try {
    const seen = (window.sessionStorage.getItem(key) || '').split(',').filter(Boolean);
    if (seen.includes(String(value))) return false;
    seen.push(String(value));
    window.sessionStorage.setItem(key, seen.join(','));
    return true;
  } catch {
    return true;
  }
}

function context() {
  const entry = readEntryContext();
  const segment = entry.market === 'intl' ? 'international' : 'unknown';
  return { entry, segment, language: wizardLanguage(), signupId: getSignupId() };
}

/** A step of the wizard was reached. The first call of a browser session also reports "signup_started". */
export function reportWizardStep(step, stepName) {
  try {
    if (typeof window === 'undefined') return;
    const ctx = context();
    if (firstTime(STARTED_KEY, 'started')) {
      const entryGroup = entryPageGroup(getAttribution().landing_page);
      const currency = wizardCurrency(ctx.language);
      trackFunnel('signup_started', { signup_method: 'web', language: ctx.language, currency, entry_page_group: entryGroup, market_segment: ctx.segment, cta_id: ctx.entry.cta, signup_id: ctx.signupId });
    }
    if (firstTime(STEPS_KEY, step)) {
      trackFunnel('signup_step', { step_name: stepName, step_index: step, signup_id: ctx.signupId, market_segment: ctx.segment, language: ctx.language });
    }
  } catch { /* analytics must never break the wizard */ }
}

/** The account was created (createNewTrialSubscription answered 200). Reported once per browser session. */
export function reportSignupCompleted(plan, currency, coexistence) {
  try {
    if (typeof window === 'undefined' || !firstTime(COMPLETED_KEY, 'completed')) return;
    const ctx = context();
    const planLabel = String(plan || '');
    const currencyLabel = String(currency || '');
    trackFunnel('signup_completed', { signup_method: 'web', plan: planLabel, currency: currencyLabel, coexistence: !!coexistence, market_segment: ctx.segment, signup_id: ctx.signupId, language: ctx.language });
  } catch { /* analytics must never break the wizard */ }
}

/** Meta's embedded-signup window was opened (as observed in the browser). */
export function reportConnectionStarted(coexistence) {
  try {
    if (typeof window === 'undefined') return;
    const ctx = context();
    trackFunnel('whatsapp_connection_started', { coexistence: !!coexistence, language: ctx.language, signup_id: ctx.signupId });
  } catch { /* analytics must never break the wizard */ }
}

/** The window was closed: result = success (an authorisation code came back) | cancelled | error. errorClass is a category, never an error text. */
export function reportConnectionResult(result, coexistence, errorClass) {
  try {
    if (typeof window === 'undefined') return;
    const ctx = context();
    trackFunnel('whatsapp_connection_result', { result, error_class: errorClass, coexistence: !!coexistence, signup_id: ctx.signupId, language: ctx.language });
  } catch { /* analytics must never break the wizard */ }
}
