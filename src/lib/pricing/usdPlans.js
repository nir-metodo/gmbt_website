/**
 * The USD price catalogue of the English site. ONE copy of the backend price table - never derived from the Hebrew
 * (shekel) catalogue at runtime, never contains a shekel amount.
 *
 * Source of truth: Gambot-BE ... OnboardingV1Controller.cs PlanMonthlyPrice / SimMonthlyPrice / ApplyServerPricing
 *   Growth 51 / Pro 103 / Business 184 USD per month, number (SIM) 10 USD per month,
 *   yearly = monthly x 0.8 x 12 (+ number x 12 when the customer buys a number from Gambot).
 * Frozen snapshot: docs/global-expansion/baseline/backend-pricing-snapshot.json.
 * scripts/regression/check-pricing-parity.js fails when this file, the snapshot, LanguageContext.getPlanPrices() (English)
 * or the ILS / 3.5 conversion disagree - change them together.
 *
 * Included quantities come from the plan texts of the sign-up wizard (src/lib/translations/en.json, planSelection.plans.*),
 * with every shekel add-on price left out on purpose: add-on prices are not published in dollars, so this page does not
 * state them. check-pricing-parity verifies each quantity below against en.json.
 */

export const PRICING_CURRENCY = 'USD';
export const SIM_MONTHLY_USD = 10;
export const ANNUAL_DISCOUNT = 0.2; // yearly billing = monthly x 0.8 x 12

export const USD_PLANS = [
  {
    id: 'Growth',
    name: 'Growth',
    monthly: 51,
    forWho: 'Self-serve: for teams that set things up themselves.',
    featured: false,
  },
  {
    id: 'Pro',
    name: 'Pro',
    monthly: 103,
    forWho: 'For growing teams: more volume, more channels, WhatsApp support.',
    featured: true,
  },
  {
    id: 'Business',
    name: 'Business',
    monthly: 184,
    forWho: 'Highest limits, priority support and a monthly consultation call.',
    featured: false,
  },
];

/** Yearly total exactly as the server computes it for a customer who connects an existing number: monthly x 0.8 x 12. */
export function annualTotalUsd(monthly) {
  return Math.round(monthly * (1 - ANNUAL_DISCOUNT) * 12 * 100) / 100;
}

/** What the yearly plan costs per month, exact (parity check only). */
export function annualMonthlyEquivalentUsd(monthly) {
  return Math.round(monthly * (1 - ANNUAL_DISCOUNT) * 100) / 100;
}

/**
 * The per-month figure the pricing page shows for annual billing: whole dollars, the same rounding the sign-up wizard uses
 * (143 / 3.5 -> $41, 287 / 3.5 -> $82, 516 / 3.5 -> $147). The page never states a yearly TOTAL: the wizard rounds each figure
 * separately, so a total printed here could differ from the one on the payment step by a few dollars.
 */
export function annualMonthlyDisplayUsd(monthly) {
  return Math.round(monthly * (1 - ANNUAL_DISCOUNT));
}

export function formatUsd(amount) {
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: hasCents ? 2 : 0, maximumFractionDigits: 2 })}`;
}

/**
 * Included per month. Row order = display order. `values` are [Growth, Pro, Business], shown as written.
 * Parity check (check-pricing-parity.js) against the plan texts of en.json:
 *   `unit`  - numeric row: "<value> [new] <unit>" must appear in that plan's text;
 *   `texts` - text row: the three strings must each appear in that plan's text.
 */
export const INCLUDED_ROWS = [
  { label: 'Conversations per month', values: ['300', '1,000', '3,000'], unit: 'conversations' },
  { label: 'Broadcast messages per month', values: ['1,000', '5,000', '20,000'], unit: 'broadcast messages' },
  { label: 'Contacts', values: ['3,000', '10,000', '35,000'], unit: 'contacts' },
  { label: 'Bot conversations and automation runs per month', values: ['1,500', '5,000', '15,000'], unit: 'automation runs' },
  { label: 'AI credits per month', values: ['2,500', '8,000', '15,000'], unit: 'AI credits' },
  { label: 'API and MCP credits per month', values: ['1,500', '5,000', '20,000'], unit: 'API/MCP credits' },
  { label: 'WhatsApp phone numbers included', values: ['1', '1', '1'], unit: 'WhatsApp phone number included' },
  { label: 'Team users', values: ['2', '5', '12'], unit: 'users' },
  { label: 'File storage', values: ['2 GB', '10 GB', '50 GB'], unit: 'file storage' },
  {
    label: 'Channels',
    values: ['WhatsApp', 'WhatsApp, Facebook Messenger, Instagram DMs', 'WhatsApp, Facebook Messenger, Instagram DMs'],
    texts: ['WhatsApp channel only', 'WhatsApp + Facebook Messenger + Instagram DMs', 'WhatsApp + Facebook Messenger + Instagram DMs'],
  },
  {
    label: 'AI agent in Zoom meetings',
    values: ['No', 'Yes', 'Yes'],
    texts: ['AI agent in Zoom meetings \u2014 from the Pro plan', 'AI agent in Zoom meetings \u2014 joins', 'AI agent in Zoom meetings \u2014 joins'],
  },
  {
    label: 'Support',
    values: ['Knowledge center (videos and guides)', 'WhatsApp support, reply within 48 hours', 'Priority support, reply within 24 hours, monthly consultation call'],
    texts: ['Knowledge center only', 'reply within 48 hours', 'reply within 24 hours'],
  },
];

/** Things every plan has in common (shown once). */
export const COMMON_INCLUDED = [
  'Official WhatsApp Business API access',
  'Shared team inbox, broadcasts and campaigns',
  'No-code bot builder and workflow automation',
  'AI bots and lead management',
  'REST API, webhooks and MCP server',
  'WhatsApp Coexistence (use the Business app and the API together) where Meta offers it',
];
