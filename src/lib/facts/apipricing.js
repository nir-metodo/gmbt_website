/**
 * Verified facts for /en/whatsapp-api-pricing/.
 *
 * Every rule below comes from Meta's own pricing page (API_PRICING_SOURCES), read on API_PRICING_VERIFIED_AT. The page explains HOW
 * Meta charges. It deliberately carries no rate: Meta publishes the rates as downloadable rate cards for 16 currencies and may
 * change them on the first day of each quarter, so a copy would be wrong within months. The page links to Meta's rate cards instead.
 *
 * Not on the page (see API_PRICING_UNVERIFIED): any statement about Gambot adding to or leaving out a margin on Meta's fees, a
 * comparison of the service rate with the utility rate, and the India / Brazil billing-localization deadlines (they apply to
 * Meta's "eligible customers", and whether Gambot or a Gambot customer is one has not been confirmed).
 *
 * Before changing a value, read the source again and move API_PRICING_VERIFIED_AT with it.
 * Pure data (no imports) so scripts/regression can load it directly.
 */
export const API_PRICING_VERIFIED_AT = '2026-12-28';
export const API_PRICING_VERIFIED_LABEL = '28 December 2026';

export const API_PRICING_SOURCES = [
  {
    label: 'Meta: Pricing on the WhatsApp Business Platform',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
  },
];

export const META_API_PRICING_URL = API_PRICING_SOURCES[0].url;

/** Numbers Meta publishes. The quoted text is the sentence each value comes from. */
export const API_PRICING_FACTS = {
  freeServiceMessagesPerMonth: 1000, // "each business phone number has one free tier of 1,000 delivered service messages per month"
  fepDaysMax: 7, // "The FEP window may remain open for up to 7 days."
  markets: 47, // "Meta has 47 markets on its rate card."
  namedMarkets: 39, // "39 of these represent named countries"
  regions: 8, // "8 of these represent regions (like Rest of Latin America)"
  currencies: 16, // "Meta has 16 currencies enabled on the WhatsApp Business Platform"
  rateCardNoticeMonths: 1, // pricing calendar: rate card update, minimum advance notice
  addOnNoticeMonths: 3, // pricing calendar: pricing model add-on
  modelChangeNoticeMonths: 6, // pricing calendar: pricing model change
};

const F = API_PRICING_FACTS;

/** Meta's five message categories: [category, what it is, how Meta charges it]. A message has exactly one category and one charge. */
export const API_PRICING_CATEGORY_ROWS = [
  [
    'Marketing',
    'A template message with a promotional goal.',
    'Per delivered message, at the marketing rate of the customer\u2019s market.',
  ],
  [
    'Utility',
    'A template message with a transactional or informational goal.',
    'Per delivered message, at the utility rate of the customer\u2019s market. Volume tiers can lower the rate. Utility messages sent inside an open customer service window were free from 1 July 2025 and have been charged again since 1 October 2026.',
  ],
  [
    'Authentication',
    'A template message that verifies a customer\u2019s identity.',
    'Per delivered message, at the authentication rate of the customer\u2019s market. Volume tiers can lower the rate.',
  ],
  [
    'Service',
    'Any message that is not a template and is not powered by Meta Business Agent, sent inside an open 24-hour customer service window. A person, a bot or a third-party AI can write it.',
    `Per delivered message, from the ${(F.freeServiceMessagesPerMonth + 1).toLocaleString('en-US')}st message each month for each business phone number. The first ${F.freeServiceMessagesPerMonth.toLocaleString('en-US')} each month are free.`,
  ],
  [
    'Meta Business Agent',
    'Any message that is not a template and is written by Meta\u2019s own AI agent platform.',
    'Per message, based on the tokens the AI agent uses, at one global rate that Meta publishes. Volume tiers and free messages do not apply.',
  ],
];

/** When Meta does not charge: [situation, what is not charged, the conditions]. */
export const API_PRICING_FREE_ROWS = [
  [
    'Messages from a customer to you',
    'Every message.',
    'Always. Meta charges only for messages from a business to a customer.',
  ],
  [
    'A free entry point window',
    'Marketing, utility, authentication and service messages.',
    `The customer messages you from a Click-to-WhatsApp ad on the WhatsApp app for Android or iOS, and you reply within the customer service window. The free window can stay open for up to ${F.fepDaysMax} days. Meta Business Agent messages are still charged.`,
  ],
  [
    `The first ${F.freeServiceMessagesPerMonth.toLocaleString('en-US')} service messages each month`,
    'Service messages.',
    'Counted for each business phone number. Unused messages do not roll over, and the count starts again each month. A number with no payment method keeps its free tier, but Meta stops delivering its service messages once the tier is used up.',
  ],
];

/** How Meta announces pricing changes: [type of update, example, minimum notice]. */
export const API_PRICING_CALENDAR_ROWS = [
  [
    'Rate card update',
    'Changing the rate for one market and category, changing the volume tiers for one market and category (utility and authentication only), or moving a market to another pricing region or onto its own rate.',
    `${F.rateCardNoticeMonths} month`,
  ],
  [
    'Pricing model add-on',
    'The volume tiers for utility and authentication messages, introduced on 1 July 2025.',
    `${F.addOnNoticeMonths} months`,
  ],
  [
    'Pricing model change',
    'The move from conversation-based to per-message pricing on 1 July 2025.',
    `${F.modelChangeNoticeMonths} months`,
  ],
];

/** Dated changes, oldest first: [date, what changed]. */
export const API_PRICING_TIMELINE_ROWS = [
  [
    '1 July 2025',
    'Meta moved from conversation-based pricing to per-message pricing and introduced volume tiers for utility and authentication messages. Utility messages sent inside an open customer service window became free.',
  ],
  [
    '1 October 2026',
    `Meta resumed charging for service messages, with a free tier of ${F.freeServiceMessagesPerMonth.toLocaleString('en-US')} a month for each business phone number, and for utility messages sent inside an open customer service window. Meta also updated 40 rates and gave nine markets their own rate instead of a regional one.`,
  ],
  [
    '1 January 2027',
    'New rate cards take effect. On the USD rate card, rates for messages to India and Indonesia decrease. Colombia gets higher utility, authentication and service rates.',
  ],
];

/** Claims the page does not make, with the reason. Never rendered. */
export const API_PRICING_UNVERIFIED = [
  { claim: 'Gambot adds no margin to Meta\u2019s fees', why: 'The onboarding documentation says Meta bills the fees to the customer\u2019s own payment method; a statement about margin is not confirmed.' },
  { claim: 'The service rate equals the utility rate', why: 'Meta\u2019s page implies it in an example but does not state it as a rule.' },
  { claim: 'Rates per market', why: 'They change every quarter and sit in Meta\u2019s downloadable rate cards; the page links to them.' },
  { claim: 'India (INR) and Brazil (BRL) billing-localization deadlines', why: 'They apply to Meta\u2019s eligible customers; whether Gambot or a Gambot customer is one is not confirmed.' },
];
