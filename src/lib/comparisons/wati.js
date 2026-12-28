/**
 * WATI facts for /en/compare/wati-alternative/. Pure data (no imports): scripts/regression/check-facts.js loads it with plain Node.
 *
 * Rules (docs/global-expansion/GLOBAL_CONTENT_PLAN.md, comparison pages):
 *  - every statement is read from WATI's own public pages, carries a `source` id and the date it was read;
 *  - nothing is inferred, calculated or taken from a third-party site;
 *  - what could not be verified is listed in `unverified` and is never rendered;
 *  - re-check the sources and move WATI_VERIFIED_AT when any row changes (the page warns after 120 days).
 *
 * `rows[].topic` ids are defined in src/lib/enSite/compare.js (TOPICS); the Gambot side of every row is written there, once.
 */

export const WATI_VERIFIED_AT = '2026-12-28';
export const WATI_VERIFIED_LABEL = '28 December 2026';

export const WATI_SOURCES = [
  { id: 'pricing', short: 'Pricing page', label: 'WATI: pricing', url: 'https://www.wati.io/pricing/' },
  {
    id: 'coexistence',
    short: 'Help center: Coexistence',
    label: 'WATI help center: connect via WhatsApp Coexistence (updated 10 Dec 2026)',
    url: 'https://support.wati.io/en/articles/11822421-how-to-connect-your-whatsapp-number-to-wati-via-whatsapp-coexistence-coex',
  },
  { id: 'mcp', short: 'MCP product page', label: 'WATI: MCP product page', url: 'https://www.wati.io/products/mcp/' },
  { id: 'mcpdocs', short: 'MCP documentation', label: 'WATI API reference: MCP server', url: 'https://docs.wati.io/reference/mcp' },
];

export const WATI = {
  slug: 'wati-alternative',
  path: '/en/compare/wati-alternative/',
  name: 'WATI',
  verifiedAt: WATI_VERIFIED_AT,
  verifiedLabel: WATI_VERIFIED_LABEL,
  sources: WATI_SOURCES,
  title: 'WATI Alternative: Gambot vs WATI Compared Side by Side',
  description: 'Compare Gambot and WATI: plans in USD, free trial, users, API and webhooks, MCP, Coexistence and support. Sourced from public pages and dated.',
  h1: 'WATI alternative: Gambot vs WATI',
  lead: 'Gambot and WATI are both WhatsApp Business platforms with a shared inbox, broadcasts, chatbots and AI agents. Both support WhatsApp Coexistence and both run an MCP server. '
    + 'This page sets out where their published plans differ.',
  cardText: 'Two platforms with a shared inbox, AI agents, Coexistence and an MCP server, and where their plans differ.',
  fairNote: 'Both companies run an MCP server and support Coexistence, so neither is unique to one side. What differs is how each is offered: Gambot includes MCP on every plan '
    + 'and lets an AI agent create a trial account, while WATI\u2019s MCP server connects an AI client to an existing workspace and is free on its three plans.',
  glance: [
    'Both: shared inbox, broadcasts, bots, AI agents, Coexistence, MCP',
    'Gambot: {{trial.days}}-day trial, API, webhooks and MCP on every plan',
    'WATI: more channels and larger broadcast volumes',
  ],
  short: [
    'Both platforms connect to the official WhatsApp Business Platform, with a team inbox, broadcasts, chatbots and AI agents.',
    'Both support WhatsApp Coexistence, including a sync of contacts and up to {{coexistence.months}} months of one-to-one chat history, and both run an MCP server.',
    'Gambot starts at {{price.growth}} per month and offers a {{trial.days}}-day free trial. WATI starts at $64 per month, billed quarterly, and offers a 7-day free trial.',
    'Gambot includes the REST API, webhooks and the MCP server on every plan. WATI Growth lists a 10k API-call limit and no webhooks.',
    'WATI lists more channels (TikTok, webchat, RCS) and unlimited broadcasts on Pro and Business.',
  ],
  rows: [
    {
      topic: 'price',
      them: 'Growth $64, Pro $135 and Business $315 per month, billed quarterly.',
      source: 'pricing',
    },
    { topic: 'trial', them: '7-day free trial.', source: 'pricing' },
    {
      topic: 'users',
      them: 'Growth 3, Pro 5 and Business 5 users included. Growth has no additional users. Extra users cost $39 (Pro) or $89 (Business) per user per month.',
      source: 'pricing',
    },
    {
      topic: 'messageFees',
      them: 'Additional charges apply for template messages. The price per message varies for marketing, utility and authentication messages. WATI publishes a rate card.',
      source: 'pricing',
    },
    {
      topic: 'api',
      them: 'API calls per month: 10k on Growth, 200k on Pro, 20M on Business. Webhooks: none on Growth, limited on Pro, extensive on Business.',
      source: 'pricing',
    },
    {
      topic: 'mcp',
      them: 'Yes. A hosted MCP server with OAuth sign-in, with global, EU and KSA endpoints. Free on Growth, Pro and Business, and during a trial. Some tools need Pro or Business.',
      source: 'mcp',
    },
    {
      topic: 'coexistence',
      them: 'Yes, on all plans. Syncs contacts, up to 6 months of one-to-one chat history and up to 2 weeks of media during onboarding.',
      source: 'coexistence',
    },
    {
      topic: 'ai',
      them: 'Astra AI agents: 1 on Growth, 2 on Pro, unlimited on Business. Wati AI credits per month: 2,000, 5,000 and 20,000.',
      source: 'pricing',
    },
    {
      topic: 'channels',
      them: 'Inbox for WhatsApp, calling, Facebook, Instagram, TikTok, webchat, RCS and more, as listed under Growth.',
      source: 'pricing',
    },
    {
      topic: 'broadcasts',
      them: 'Up to 15k broadcasts per month on Growth. Unlimited on Pro and Business, at standard rates.',
      source: 'pricing',
    },
    {
      topic: 'support',
      them: 'Growth: email support, 24x5. Pro: email and chat, 24x7. Business: priority email and chat, 24x7, with dedicated customer success managers.',
      source: 'pricing',
    },
  ],
  fitsGambot: [
    {
      title: 'A longer trial',
      text: 'Gambot offers {{trial.days}} days with no credit card when you connect your own number or use Coexistence. WATI lists a 7-day trial.',
    },
    {
      title: 'API, webhooks and MCP from the first plan',
      text: 'Every Gambot plan includes the REST API, webhooks and the MCP server. WATI Growth lists 10k API calls a month and no webhooks.',
    },
    {
      title: 'More team users on the top plan',
      text: 'Gambot Business includes {{users.business}} users. WATI Business includes 5, with additional users at $89 per user per month.',
    },
    {
      title: 'An AI agent that can open the account',
      text: 'Gambot\u2019s onboarding endpoint lets an AI agent create a free-trial account without a token. WATI\u2019s MCP server connects an AI client to an existing workspace with OAuth.',
    },
  ],
  fitsThem: [
    {
      title: 'More channels in one inbox',
      text: 'WATI lists TikTok, webchat and RCS next to WhatsApp, Facebook and Instagram. Gambot\u2019s plans list WhatsApp, Facebook Messenger and Instagram DMs.',
    },
    {
      title: 'Very large broadcasts',
      text: 'WATI Pro and Business list unlimited broadcasts at standard rates. Gambot plans include {{broadcasts.growth}}, {{broadcasts.pro}} or {{broadcasts.business}} broadcast messages a month.',
    },
    {
      title: 'Human support on the entry plan',
      text: 'WATI Growth includes email support, 24x5. Gambot Growth is self-serve, with a knowledge center of videos and guides.',
    },
  ],
  faq: [
    {
      q: 'Is Gambot a good alternative to WATI?',
      a: 'It depends on what you need. Both are WhatsApp Business platforms with a shared inbox, broadcasts, chatbots, AI agents, Coexistence and an MCP server. '
        + 'Gambot offers a {{trial.days}}-day trial and API, webhooks and MCP on every plan. WATI lists more channels and larger broadcast volumes on its higher plans. The table above shows each published figure with its source.',
    },
    {
      q: 'How much does WATI cost compared with Gambot?',
      a: 'On 28 December 2026 WATI listed Growth at $64, Pro at $135 and Business at $315 per month, billed quarterly, plus charges for template messages. '
        + 'Gambot lists Growth at {{price.growth}}, Pro at {{price.pro}} and Business at {{price.business}} per month, billed monthly. The plans include different allowances, so compare the rows in the table, not only the price.',
    },
    {
      q: 'Does WATI support WhatsApp Coexistence?',
      a: 'Yes. WATI\u2019s help center says Coexistence is available on all plans and can sync contacts, up to 6 months of one-to-one chat history and up to 2 weeks of media during onboarding. '
        + 'Gambot supports Coexistence too, where Meta offers it.',
    },
    {
      q: 'Does WATI have an MCP server?',
      a: 'Yes. WATI runs a hosted MCP server with OAuth sign-in, free on Growth, Pro and Business. Gambot also runs a hosted MCP server, on every plan.',
    },
    {
      q: 'Who pays the WhatsApp message fees?',
      a: 'With Gambot, Meta charges the fees directly to the payment method in your own Meta Business account. They are separate from the plan. '
        + 'WATI lists additional charges for template messages and publishes a rate card; check it for the current per-message prices.',
    },
    {
      q: 'How current is this comparison?',
      a: 'Each WATI figure was read from WATI\u2019s public pages on 28 December 2026, and the date is shown on the page. Plans and prices change, so check WATI\u2019s own site before you decide.',
    },
  ],
  /** Not verified: never rendered. Reported to the owner as "verification required". */
  unverified: [
    'Moving numbers, contacts and templates from WATI to Gambot: steps, time and cost',
    'WATI rate card values and any markup over Meta fees',
    'WATI annual-plan prices (the page shows quarterly billing and "save up to 10%")',
    'WATI reliability record, support quality and customer reviews',
  ],
};
