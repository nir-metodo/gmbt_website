/**
 * Copy shared by several pages of the English site, written once so the same sentence never says two different things.
 * Every statement here is already public on gambot.co.il, in the sign-up wizard or in the API documentation, or comes from
 * the owner's decisions (docs/global-expansion): the trial terms, the "Official Meta Partner" wording, the two payment methods.
 * Nothing about taxes, uptime, certifications or customer numbers - those are not published until they are verified.
 */
import { USD_PLANS, SIM_MONTHLY_USD, formatUsd } from '../pricing/usdPlans.js';
import { TRIAL_LIMITS_URL } from './site.js';

export const FROM_PRICE = formatUsd(USD_PLANS[0].monthly);

/** The trial terms, in one place. */
export const TRIAL_TERMS =
  '30-day free trial, no credit card, when you connect a number you already own or use WhatsApp Coexistence. '
  + 'A new number bought from Gambot is prepaid, with no trial.';
export const TRIAL_TERMS_SHORT = '30-day free trial when you connect your own number or use WhatsApp Coexistence.';
export { TRIAL_LIMITS_URL };

/** Who pays Meta. Source: the public onboarding API documentation ("two separate payment methods"). */
export const META_FEES_NOTE =
  'WhatsApp message fees are charged by Meta, directly to the Meta payment method you add in your own Meta Business account. '
  + 'They are separate from your Gambot plan.';

/** Plan-independent: src/lib/pricing/usdPlans.js COMMON_INCLUDED lists "REST API, webhooks and MCP server" for every plan. */
export const API_INCLUDED_NOTE = 'The REST API, webhooks and MCP server are included from the first plan.';

export const NUMBER_NOTE = `A new WhatsApp number from Gambot is ${formatUsd(SIM_MONTHLY_USD)} per month, prepaid, with no free trial. Availability is shown during sign-up.`;

export const OFFICIAL_PARTNER = 'Official Meta Partner';
