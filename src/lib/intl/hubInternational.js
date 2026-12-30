/**
 * CS-C4 (plan M-3 / M-7): the short "outside Israel" block that is APPENDED to three existing English hub pages
 * (/whatsapp-mcp/, /whatsapp-api-for-ai-agents/, /whatsapp-business-api/) and, as plain text, to public/llms.txt and
 * public/llms-full.txt (scripts/build-llms-international.js writes it between the <!-- international:start/end --> markers).
 * Nothing that is already on those pages or in those files is changed or removed - this is an addition at the end.
 *
 * Every number is read from the price catalogue (pricing/usdPlans.js) and the trial / Meta-fee sentences come from
 * enSite/content.js, so a price change reaches the pages and the llms files from one place. check-pricing-parity.js and
 * `build-llms-international.js --check` fail when anything drifts. Only facts that are already public on the English site.
 *
 * A "segment list" is an array whose items are either a string or { href, label }. The same data renders as HTML (the
 * Landing data blocks) and as JSX (WhatsAppMcpContent), so the two can never say different things.
 *
 * English only: this folder is policed as English-site source by check-claims.js (USD only, no Hebrew, no banned claims).
 * The Hebrew counterpart for the two bilingual hub pages lives in hubInternational.he.js. The llms block does not repeat the
 * shekel price list: public/llms*.txt already link it above the International block.
 */
import { USD_PLANS, ANNUAL_DISCOUNT, INCLUDED_ROWS, formatUsd } from '../pricing/usdPlans.js';
import { TRIAL_TERMS, META_FEES_NOTE, OFFICIAL_PARTNER, API_INCLUDED_NOTE } from '../enSite/content.js';
import { SITE_ORIGIN, INTL_ORIGIN, SIGNUP_PATH } from '../enSite/site.js';

export const INTL_URLS = {
  home: `${INTL_ORIGIN}/en/`,
  pricing: `${INTL_ORIGIN}/en/pricing/`,
  coexistence: `${INTL_ORIGIN}/en/whatsapp-coexistence/`,
  integrations: `${INTL_ORIGIN}/en/integrations/`,
  templates: `${INTL_ORIGIN}/en/whatsapp-message-templates/`,
  ctwa: `${INTL_ORIGIN}/en/click-to-whatsapp-ads/`,
  apiPricing: `${INTL_ORIGIN}/en/whatsapp-api-pricing/`,
  about: `${INTL_ORIGIN}/en/about/`,
  contact: `${INTL_ORIGIN}/en/contact/`,
  israelPriceList: `${SITE_ORIGIN}/PriceList/`,
};

/** Sign-up link of the English flow, tagged so sign-ups that start from an AI answer can be told apart. */
export const signupFromLlms = () => `${SITE_ORIGIN}${SIGNUP_PATH}?lang=en&market=intl&cta=llms_txt`;

const joinAnd = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);

/** "Growth $51, Pro $103 and Business $184" */
export const PLANS_SENTENCE = joinAnd(USD_PLANS.map((p) => `${p.name} ${formatUsd(p.monthly)}`));
export const ANNUAL_OFF = `${Math.round(ANNUAL_DISCOUNT * 100)}%`;

/** English block for the hub pages. */
export const INTL_EN = {
  title: 'Gambot outside Israel',
  items: [
    [`Gambot is an ${OFFICIAL_PARTNER}. The website, the sign-up flow and the API documentation are available in English at `, { href: INTL_URLS.home, label: 'gambot.co.il/en/' }, '.'],
    [`The English price list is in US dollars: ${PLANS_SENTENCE} per month, with ${ANNUAL_OFF} off when billed annually. ${API_INCLUDED_NOTE} `, { href: INTL_URLS.pricing, label: 'See the English price list' }, '.'],
    [`${TRIAL_TERMS} ${META_FEES_NOTE}`],
    [{ href: INTL_URLS.coexistence, label: 'WhatsApp Coexistence' }, ' lets you keep using the WhatsApp Business app on the same number while Gambot runs on the official API, in the countries where Meta offers it.'],
    [{ href: INTL_URLS.integrations, label: 'Integrations' }, ' lists what Gambot connects to, with setup guides for AI agents and automation tools.'],
  ],
};

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** One segment list -> an HTML string (links styled like the other Landing links). */
export function segmentsToHtml(segments, linkStyle = 'color:#25D366') {
  return segments
    .map((s) => (typeof s === 'string' ? escapeHtml(s) : `<a href="${s.href}" style="${linkStyle}">${escapeHtml(s.label)}</a>`))
    .join('');
}

/** A Landing-shell `bullets` block (src/components/Landing/LandingShell.js) built from a block definition. */
export function landingBlock(def) {
  return { type: 'bullets', title: def.title, bullets: def.items.map((i) => segmentsToHtml(i)) };
}

/** One segment list -> plain text for the llms files ("label (href)" is written as "label: href"). */
function segmentsToText(segments) {
  return segments.map((s) => (typeof s === 'string' ? s : `${s.label}: ${s.href}`)).join('');
}

const allowances = () => INCLUDED_ROWS.filter((r) => r.unit && r.values.every((v) => /^[\d,]+$/.test(v)) && !/phone number/i.test(r.label))
  .map((r) => `${r.label.replace(/ per month$/, '')} ${r.values.join(' / ')}`);

/**
 * The text of the International block of public/llms.txt (full = false) and public/llms-full.txt (full = true).
 * Written for a reader that is an AI agent: facts and URLs only.
 */
export function llmsInternationalBlock(full) {
  const lines = [
    '## International / English',
    '',
    `Gambot is an ${OFFICIAL_PARTNER}. For readers outside Israel there is an English website, an English sign-up flow and an English price list in US dollars. The MCP, REST API and developer pages above are written in English already.`,
    '',
    `- English website: ${INTL_URLS.home}`,
    `- English price list in US dollars: ${INTL_URLS.pricing} . ${PLANS_SENTENCE} per month; ${ANNUAL_OFF} off when billed annually. ${API_INCLUDED_NOTE}`,
    `- ${TRIAL_TERMS}`,
    `- ${META_FEES_NOTE}`,
    `- WhatsApp Coexistence (keep using the WhatsApp Business app on the same number, in the countries where Meta offers it): ${INTL_URLS.coexistence}`,
    `- Integrations and setup guides for AI agents and automation tools, in English: ${INTL_URLS.integrations}`,
    `- WhatsApp message templates (the three categories, how Meta reviews them, why they are rejected, the limits Meta publishes): ${INTL_URLS.templates}`,
    `- Click-to-WhatsApp ads (the ad details Gambot saves with each contact, a campaign filter for bots, Meta's free entry point window): ${INTL_URLS.ctwa}`,
    `- WhatsApp Business API pricing explained (how Meta charges per message by category and country, what is free, volume tiers, when prices change; no rate figures): ${INTL_URLS.apiPricing}`,
    `- About Gambot and contact, in English: ${INTL_URLS.about} , ${INTL_URLS.contact}`,
    `- English sign-up (prices shown in US dollars): ${signupFromLlms()}`,
  ];
  if (full) {
    const support = INCLUDED_ROWS.find((r) => r.label === 'Support');
    lines.push(
      '',
      `Included per month on ${USD_PLANS.map((p) => p.name).join(' / ')}: ${allowances().join('; ')}.`,
      `Support on ${USD_PLANS.map((p) => p.name).join(' / ')}: ${support.values.join(' / ')}.`,
    );
  }
  return lines.join('\n');
}

export { segmentsToText };
