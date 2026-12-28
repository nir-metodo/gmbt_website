// Gambot telephony price list (ILS, before VAT) - single source for the price-list sections and their calculators.
// There is no automatic telephony billing in the backend (usage is invoiced by hand), so nothing here has to mirror code
// - EXCEPT the voice AI agent block at the bottom of this file, which the backend mirrors (Gambot-BE Services/VoiceAiPricing.cs).
//
//  • EXTENSION: one per user who works in the system. Every concurrent call needs its own extension (and Gambot pays for
//    every concurrent channel), so the price is per user, not per organization.
//  • MINUTES: a monthly bundle shared by all the organization's extensions. A bigger bundle costs less per minute.
//    Above MAX_SELF_SERVE_MINUTES the customer gets a tailored quote.
//
// To change a price, edit the numbers below - the price list, the table and the calculators all read from here.

import { AI_PLANS } from './aiCreditTiers';

export const EXTENSION_PRICE = 29; // per user / month

export const MINUTE_BUNDLES = [
  { minutes: 300, price: 49 },
  { minutes: 500, price: 75 },
  { minutes: 1000, price: 119 },
  { minutes: 2000, price: 219 },
  { minutes: 3000, price: 299 },
  { minutes: 5000, price: 449 },
  { minutes: 10000, price: 799 },
];

export const MAX_SELF_SERVE_MINUTES = MINUTE_BUNDLES[MINUTE_BUNDLES.length - 1].minutes;

export const SMS_PRICE_ILS = 0.09; // per message

// Price of one minute inside a bundle.
export const bundlePerMinute = (bundle) => bundle.price / bundle.minutes;

// The smallest bundle that covers `minutes`, or null when the need is above the self-serve range
// (a need of 0 or less means "no minute bundle").
export function pickBundle(minutes) {
  const need = Number(minutes) || 0;
  if (need <= 0) return null;
  return MINUTE_BUNDLES.find((b) => b.minutes >= need) || null;
}

// Monthly quote for `extensions` users and `minutes` of talk time.
//   custom: the minutes are above the self-serve range -> only the extensions are priced, the minutes need a quote.
export function quoteTelephony(extensions, minutes) {
  const users = Math.max(0, Math.floor(Number(extensions) || 0));
  const need = Math.max(0, Math.floor(Number(minutes) || 0));
  const extensionsTotal = users * EXTENSION_PRICE;
  const bundle = pickBundle(need);
  const custom = need > MAX_SELF_SERVE_MINUTES;
  const minutesTotal = bundle ? bundle.price : 0;
  return {
    users,
    minutes: need,
    extensionsTotal,
    bundle,
    custom,
    minutesTotal,
    total: extensionsTotal + minutesTotal,
  };
}

// ── Voice AI agent: an AI agent that answers regular phone calls through the PBX ─────────────────────────────────────
// Prepaid pay-as-you-go. The organization loads money into a dedicated balance (kept before VAT; VAT is added when the
// payment method is charged) and every minute the voice agent is active is deducted from it at the rate of the customer's
// subscription plan.
//  • The per-minute rate includes telephony, AI processing, speech recognition and voice generation.
//  • Voice-agent minutes are NOT taken from the AI-credits quota and NOT from the regular telephony minute bundle.
//  • After a hand-off to a human agent the rest of the call is a regular call (regular minute bundle) - never billed twice.
//  • Not part of the free trial. Self-setup has no setup fee; professional onboarding is billed separately.
//  • The PBX connection costs the same EXTENSION_PRICE as an agent's extension.
// STATUS: the backend meters and bills the voice agent from a prepaid bank (Organization/{org}/VoiceAi). The rates and limits
// below are mirrored by ONE backend pricing class - Gambot-BE Services/VoiceAiPricing.cs (plan prices come from AI_PLANS).
// Change a rate / minimum here -> change it there too. Limits enforced by the backend: first top-up and every top-up at least
// 100, automatic-recharge amount at least 100, its trigger balance at least 20. Billing goes live with the backend deploy:
// publish this price page only after that deploy.
export const VOICE_AI_PER_MINUTE = { growth: 0.89, pro: 0.79, business: 0.69 }; // ILS per call minute, by AI_PLANS key
export const VOICE_AI_MINUTE_PRESETS = [100, 200, 500, 1000, 2000, 5000, 10000]; // quick picks in the calculator
export const VOICE_AI_TOPUP_OPTIONS = [100, 200, 500, 1000]; // selectable balance top-ups (ILS, before VAT)
export const VOICE_AI_AUTO_RECHARGE = { amount: 100, threshold: 20 }; // defaults; the threshold must stay below the amount

const round2 = (n) => Math.round(n * 100) / 100;

export const voiceAiPlan = (planKey) => AI_PLANS.find((p) => p.key === planKey) || AI_PLANS[0];
export const voiceAiRate = (planKey) => VOICE_AI_PER_MINUTE[voiceAiPlan(planKey).key];

// Whole call minutes a top-up of `amount` (ILS, before VAT) buys on `planKey`.
export const voiceAiMinutesForAmount = (amount, planKey) => Math.floor((Number(amount) || 0) / voiceAiRate(planKey));

// Monthly quote for one plan. `aiMinutes` are voice-agent minutes (paid from the prepaid balance); `regularMinutes` are
// regular call minutes (the minute bundle). The two are never added together, so an AI minute is never billed twice.
//   custom: the regular minutes are above the self-serve range -> the bundle needs a quote and is not in the total.
export function quoteVoiceAi({ planKey, extensions, aiMinutes, regularMinutes }) {
  const plan = voiceAiPlan(planKey);
  const rate = VOICE_AI_PER_MINUTE[plan.key];
  const tel = quoteTelephony(extensions, regularMinutes);
  const ai = Math.max(0, Math.floor(Number(aiMinutes) || 0));
  const aiTotal = round2(ai * rate);
  const addition = round2(tel.total + aiTotal);
  return {
    plan,
    rate,
    subscription: plan.price,
    users: tel.users,
    extensionsTotal: tel.extensionsTotal,
    aiMinutes: ai,
    aiTotal,
    regularMinutes: tel.minutes,
    bundle: tel.bundle,
    custom: tel.custom,
    regularTotal: tel.minutesTotal,
    addition, // extensions + voice-agent minutes + regular bundle
    total: round2(plan.price + addition),
  };
}

// The same activity priced on every plan, plus the cheapest one (on a tie the cheaper subscription wins).
export function compareVoiceAiPlans({ extensions, aiMinutes, regularMinutes }) {
  const rows = AI_PLANS.map((p) => quoteVoiceAi({ planKey: p.key, extensions, aiMinutes, regularMinutes }));
  const best = rows.reduce((a, b) => (b.total < a.total ? b : a), rows[0]);
  return { rows, best };
}

// Voice minutes per month above which the next plan's lower rate pays back its higher subscription. Extensions and the
// regular bundle cost the same on every plan, so they do not move the break-even. Empty when the plans do not form a clean
// ladder (each step needs a higher price AND a lower rate, with growing thresholds).
export function voiceAiBreakpoints() {
  const steps = [];
  for (let i = 0; i < AI_PLANS.length - 1; i += 1) {
    const from = AI_PLANS[i];
    const to = AI_PLANS[i + 1];
    const drop = round2(VOICE_AI_PER_MINUTE[from.key] - VOICE_AI_PER_MINUTE[to.key]);
    const extraPrice = to.price - from.price;
    if (drop <= 0 || extraPrice <= 0) return [];
    steps.push({ from, to, minutes: Math.round(extraPrice / drop) });
  }
  return steps.every((s, i) => i === 0 || s.minutes > steps[i - 1].minutes) ? steps : [];
}
