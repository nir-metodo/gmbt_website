/**
 * respond.io facts for /en/compare/respond-io-alternative/. Pure data (no imports): scripts/regression/check-facts.js loads it with plain Node.
 * Same rules as wati.js: every statement comes from respond.io's own public pages (pricing, help center), carries a source id and
 * the date it was read; nothing is inferred, calculated or taken from a third-party site; what could not be verified is in
 * `unverified` and never rendered.
 */

export const RESPONDIO_VERIFIED_AT = '2026-12-28';
export const RESPONDIO_VERIFIED_LABEL = '28 December 2026';

export const RESPONDIO_SOURCES = [
  { id: 'pricing', short: 'Pricing page', label: 'respond.io: pricing', url: 'https://respond.io/pricing' },
  {
    id: 'coexistence',
    short: 'Help center: Coexistence',
    label: 'respond.io help center: WhatsApp Business App Quick Start (Coexistence, 23 Dec 2026)',
    url: 'https://respond.io/help/whatsapp/whatsapp-coexistence',
  },
  {
    id: 'mcp',
    short: 'Help center: MCP',
    label: 'respond.io help center: Model Context Protocol (MCP, 9 Dec 2026)',
    url: 'https://respond.io/help/integrations/model-context-protocol-mcp',
  },
];

export const RESPONDIO = {
  slug: 'respond-io-alternative',
  path: '/en/compare/respond-io-alternative/',
  name: 'respond.io',
  verifiedAt: RESPONDIO_VERIFIED_AT,
  verifiedLabel: RESPONDIO_VERIFIED_LABEL,
  sources: RESPONDIO_SOURCES,
  title: 'respond.io Alternative: Gambot vs respond.io Compared',
  description: 'Compare Gambot and respond.io: pricing by plan or by active contacts, trial, API and webhooks, MCP and Coexistence history sync. Sourced and dated.',
  h1: 'respond.io alternative: Gambot vs respond.io',
  lead: 'Gambot and respond.io both give teams a shared inbox, broadcasts, workflows and AI agents on the official WhatsApp Business Platform, and both run an MCP server. '
    + 'They price differently and differ on Coexistence history sync and API access. This page sets out what each publishes.',
  cardText: 'Plans priced by allowance against plans priced by active contacts, and what each does with Coexistence history.',
  fairNote: 'Both companies run a hosted MCP server with OAuth sign-in and support Coexistence. The documented difference is history: '
    + 'respond.io says contact and message history syncing is not supported with Coexistence, while Gambot syncs contacts and recent chat history during onboarding.',
  glance: [
    'Gambot: plan-based pricing, {{trial.days}}-day trial',
    'respond.io: priced by monthly active contacts',
    'Coexistence: Gambot syncs history; respond.io does not',
  ],
  short: [
    'Both platforms offer a team inbox, broadcasts, workflows, AI agents and a hosted MCP server on the official WhatsApp Business Platform.',
    'respond.io prices by monthly active contacts; its plans start at 1,000 contacts, from $79 per month with yearly billing. Gambot prices by plan, from {{price.growth}} per month.',
    'Gambot offers a {{trial.days}}-day free trial with no credit card. respond.io offers a 7-day free trial with no credit card.',
    'respond.io lists the Developer API from Growth and webhooks from Advanced. Gambot includes the REST API, webhooks and MCP on every plan.',
    'With Coexistence, respond.io says contact and message history syncing is not supported. Gambot syncs contacts and up to {{coexistence.months}} months of one-to-one chat history where Meta allows it.',
  ],
  rows: [
    {
      topic: 'model',
      them: 'Priced by monthly active contacts: the people you talk to in a month. Plans start at 1,000 contacts. Enterprise is custom-priced.',
      source: 'pricing',
    },
    {
      topic: 'price',
      them: 'Starter $79, Growth $159 and Advanced $279 per month, billed yearly, at the starting tier of 1,000 monthly active contacts.',
      source: 'pricing',
    },
    {
      topic: 'trial',
      them: '7-day free trial with no credit card. It gives Growth plan features for 5 users and 1,000 monthly active contacts, except broadcasts.',
      source: 'pricing',
    },
    {
      topic: 'users',
      them: 'Starter 5, Growth 10 and Advanced 10 users included. Additional users cost $12, $20 and $24 per user per month. Enterprise has unlimited users.',
      source: 'pricing',
    },
    {
      topic: 'messageFees',
      them: 'WhatsApp fees are not included in any respond.io subscription. Meta charges them by usage. WhatsApp credit can be topped up on respond.io.',
      source: 'pricing',
    },
    {
      topic: 'api',
      them: 'Developer API from Growth. Incoming and outgoing webhooks from Advanced.',
      source: 'pricing',
    },
    {
      topic: 'mcp',
      them: 'Yes. A hosted MCP server with OAuth sign-in, listed in the integrations section of the pricing table. It works within your existing user permissions.',
      source: 'mcp',
    },
    {
      topic: 'coexistence',
      them: 'Supported. Contact and message history syncing is currently not supported, so past chats stay in the WhatsApp Business app.',
      source: 'coexistence',
    },
    {
      topic: 'ai',
      them: 'AI Agents on Growth, Advanced and Enterprise. AI credits per month: 5,000 on Starter, from 10,000 on Growth and from 20,000 on Advanced, growing with the contact tier.',
      source: 'pricing',
    },
    {
      topic: 'broadcasts',
      them: 'Broadcasts from Growth. Not included in Starter.',
      source: 'pricing',
    },
  ],
  fitsGambot: [
    {
      title: 'Your history comes along with Coexistence',
      text: 'When you connect a number that is in the WhatsApp Business app, Gambot syncs contacts and up to {{coexistence.months}} months of one-to-one chat history, with your approval and where Meta allows it. respond.io says history syncing is not supported.',
    },
    {
      title: 'A longer trial',
      text: 'Gambot offers {{trial.days}} days with no credit card when you connect your own number or use Coexistence. respond.io lists 7 days.',
    },
    {
      title: 'API and webhooks on every plan',
      text: 'Every Gambot plan includes the REST API, webhooks and the MCP server. respond.io lists the Developer API from Growth and webhooks from Advanced ($279 per month, billed yearly).',
    },
  ],
  fitsThem: [
    {
      title: 'Large teams and enterprise controls',
      text: 'respond.io Advanced lists multiple workspaces, single sign-on, phone number masking and custom channels, and Enterprise has unlimited users. Gambot\u2019s plans do not list these.',
    },
    {
      title: 'A big contact list with few active conversations',
      text: 'respond.io prices by the contacts you talk to in a month. Gambot plans list contact allowances of {{contacts.growth}}, {{contacts.pro}} and {{contacts.business}}.',
    },
  ],
  faq: [
    {
      q: 'Is Gambot an alternative to respond.io?',
      a: 'For many teams, yes. Both offer a team inbox, broadcasts, workflows, AI agents, Coexistence and an MCP server on the official WhatsApp Business Platform. '
        + 'They differ on pricing (plan-based at Gambot, by monthly active contacts at respond.io), on the length of the free trial and on Coexistence history sync. The table above shows each published figure with its source.',
    },
    {
      q: 'How much does respond.io cost compared with Gambot?',
      a: 'On 28 December 2026 respond.io listed Starter at $79, Growth at $159 and Advanced at $279 per month with yearly billing, starting at 1,000 monthly active contacts, plus Meta\u2019s WhatsApp fees. '
        + 'Gambot lists Growth at {{price.growth}}, Pro at {{price.pro}} and Business at {{price.business}} per month, billed monthly. The two price different things, so compare the allowances in each plan.',
    },
    {
      q: 'Does respond.io sync chat history with Coexistence?',
      a: 'respond.io\u2019s help center says contact and message history syncing is currently not supported with Coexistence. '
        + 'Gambot syncs contacts and up to {{coexistence.months}} months of one-to-one chat history during Coexistence onboarding, with your approval and where Meta allows it.',
    },
    {
      q: 'Does respond.io have an MCP server?',
      a: 'Yes. respond.io runs a hosted MCP server with OAuth sign-in that works within your existing user permissions. Gambot also runs a hosted MCP server, on every plan.',
    },
    {
      q: 'How current is this comparison?',
      a: 'Each respond.io figure was read from its public pages on 28 December 2026, and the date is shown on the page. Plans and prices change, so check respond.io\u2019s own site before you decide.',
    },
  ],
  /** Not verified: never rendered. Reported to the owner as "verification required". */
  unverified: [
    'respond.io price per contact tier above 1,000 monthly active contacts',
    'Which respond.io plans include the MCP server',
    'Moving numbers and contacts from respond.io to Gambot: steps, time and cost',
    'respond.io support quality, security certifications and customer reviews',
  ],
};
