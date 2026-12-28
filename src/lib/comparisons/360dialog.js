/**
 * 360dialog facts for /en/compare/360dialog-alternative/. Pure data (no imports): scripts/regression/check-facts.js loads it with plain Node.
 * Same rules as wati.js: every statement comes from 360dialog's own public pricing page, carries a source id and the date it was read;
 * nothing is inferred, calculated or taken from a third-party site; what could not be verified is in `unverified` and never rendered.
 *
 * 360dialog shows prices in EUR by default (the page has a EUR / USD switch); the page quotes the euro figures as published
 * and does not convert them.
 */

export const DIALOG360_VERIFIED_AT = '2026-12-28';
export const DIALOG360_VERIFIED_LABEL = '28 December 2026';

export const DIALOG360_SOURCES = [
  { id: 'pricing', short: 'Pricing page', label: '360dialog: pricing', url: 'https://360dialog.com/pricing' },
];

export const DIALOG360 = {
  slug: '360dialog-alternative',
  path: '/en/compare/360dialog-alternative/',
  name: '360dialog',
  verifiedAt: DIALOG360_VERIFIED_AT,
  verifiedLabel: DIALOG360_VERIFIED_LABEL,
  sources: DIALOG360_SOURCES,
  title: '360dialog Alternative: Gambot vs 360dialog Compared',
  description: 'Compare Gambot and 360dialog: per-number API pricing against an all-in-one platform, trial, support, MCP and Coexistence. Sourced and dated.',
  h1: '360dialog alternative: Gambot vs 360dialog',
  lead: '360dialog is a WhatsApp Business API provider priced per phone number. Gambot is a complete platform, with the inbox, bots, broadcasts and AI included. '
    + 'This page sets out what each one publishes on price, trial, support, MCP and Coexistence.',
  cardText: 'API access priced per number, against an all-in-one platform with the inbox, bots and AI included.',
  fairNote: '360dialog lists Coexistence support from its Regular plan and a Messaging MCP from Premium; Gambot includes both on every plan. '
    + 'The bigger difference is the product: API access priced per number, or a complete platform priced per workspace.',
  glance: [
    '360dialog: API access priced per number',
    'Gambot: inbox, bots, AI and the API in one plan',
    'Both: Coexistence and MCP (360dialog from Premium)',
  ],
  short: [
    '360dialog sells WhatsApp API access per phone number per month: Regular \u20AC49, Premium \u20AC99 and Scale \u20AC500, plus Meta\u2019s messaging fees.',
    'Gambot is priced per workspace, from {{price.growth}} per month, with the shared inbox, broadcasts, no-code bots, AI bots and lead management on every plan.',
    '360dialog lists Coexistence support on Regular and a Messaging MCP from Premium. Gambot includes Coexistence and the MCP server on every plan.',
    '360dialog lists round-the-clock human support with a stated first response time. Gambot Growth is self-serve; Pro and Business have human support.',
  ],
  rows: [
    {
      topic: 'model',
      them: 'A WhatsApp API provider priced per phone number per month. Plans can be billed monthly, for 6 months or for 12 months.',
      source: 'pricing',
    },
    {
      topic: 'price',
      them: 'Regular \u20AC49, Premium \u20AC99 and Scale \u20AC500 per number per month, shown in euros. The page has a EUR and USD switch.',
      source: 'pricing',
    },
    {
      topic: 'trial',
      them: 'Not listed for the WhatsApp API plans. The pricing page offers one free month of 360Pilot, its analytics product.',
      source: 'pricing',
    },
    {
      topic: 'messageFees',
      them: 'Meta\u2019s WhatsApp messaging fees are charged in addition to every plan. They vary by country and conversation type.',
      source: 'pricing',
    },
    {
      topic: 'product',
      them: 'Regular lists API access, 24/7 human support, a direct Meta escalation path, Zapier, Make and n8n integrations and build-ready templates. Inbox, Sendout, Automation and Measurement add-ons are listed from Premium.',
      source: 'pricing',
    },
    {
      topic: 'mcp',
      them: 'Messaging MCP is listed from Premium (\u20AC99). It is not listed on Regular.',
      source: 'pricing',
    },
    {
      topic: 'coexistence',
      them: 'Coexistence support is listed on Regular, so it is included in the plans above it.',
      source: 'pricing',
    },
    {
      topic: 'support',
      them: '24/7 human support on every plan. First response under 4 hours on Regular and under 30 minutes on Premium. A direct Meta escalation path.',
      source: 'pricing',
    },
  ],
  fitsGambot: [
    {
      title: 'An inbox, bots and CRM in one product',
      text: 'Every Gambot plan includes the shared team inbox, broadcasts, no-code bots, AI bots and lead management. On 360dialog, Inbox, Sendout and Automation are listed from Premium (\u20AC99 per number).',
    },
    {
      title: 'A free trial',
      text: 'Gambot offers {{trial.days}} days with no credit card when you connect your own number or use Coexistence. A trial is not listed for 360dialog\u2019s WhatsApp API plans.',
    },
    {
      title: 'MCP from the first plan',
      text: 'The Gambot MCP server is included in every plan. 360dialog lists Messaging MCP from Premium.',
    },
    {
      title: 'Team users in the plan',
      text: 'Gambot plans include {{users.growth}}, {{users.pro}} or {{users.business}} team users in the shared inbox.',
    },
  ],
  fitsThem: [
    {
      title: 'API access only, priced per number',
      text: 'If you have developers and want API access without an inbox, 360dialog Regular is \u20AC49 per number per month, with 24/7 human support and a direct Meta escalation path.',
    },
    {
      title: 'A fast first response from support',
      text: '360dialog lists a first response under 4 hours on Regular and under 30 minutes on Premium, around the clock. Gambot lists replies within {{reply.pro}} hours on Pro and {{reply.business}} hours on Business; Growth has no human support.',
    },
    {
      title: 'Very high throughput',
      text: '360dialog Scale lists up to 1,000 messages per second. Gambot\u2019s plans do not list a throughput figure.',
    },
    {
      title: 'Reselling WhatsApp inside your own software',
      text: '360dialog\u2019s Partner Platform, from \u20AC250 per month, is built for software companies that manage many WhatsApp Business Accounts through one API.',
    },
  ],
  faq: [
    {
      q: 'Is Gambot an alternative to 360dialog?',
      a: 'For many businesses, yes, but they are built differently. 360dialog sells WhatsApp API access per phone number, and its inbox, sendout and automation tools are listed from Premium. '
        + 'Gambot is a complete platform with the inbox, bots, broadcasts, AI and the API in one plan. If you only need API access for your own developers, 360dialog Regular may be enough.',
    },
    {
      q: 'How much does 360dialog cost compared with Gambot?',
      a: 'On 28 December 2026 360dialog listed Regular at \u20AC49, Premium at \u20AC99 and Scale at \u20AC500 per number per month, plus Meta\u2019s messaging fees. '
        + 'Gambot lists Growth at {{price.growth}}, Pro at {{price.pro}} and Business at {{price.business}} per month, with the inbox, bots and AI included. The two are priced differently, so compare what each plan includes.',
    },
    {
      q: 'Does 360dialog support WhatsApp Coexistence?',
      a: 'Yes. 360dialog lists Coexistence support on its Regular plan. Gambot supports Coexistence too, where Meta offers it, with a {{trial.days}}-day free trial.',
    },
    {
      q: 'Does 360dialog have an MCP server?',
      a: 'Yes. 360dialog lists a Messaging MCP on its Premium plan and above. Gambot includes its MCP server in every plan.',
    },
    {
      q: 'How current is this comparison?',
      a: 'Each 360dialog figure was read from its public pricing page on 28 December 2026, and the date is shown on the page. Plans and prices change, so check 360dialog\u2019s own site before you decide.',
    },
  ],
  /** Not verified: never rendered. Reported to the owner as "verification required". */
  unverified: [
    '360dialog USD prices (the page shows euros by default; the USD view was not read)',
    'What 360dialog Inbox, Sendout, Automation and Measurement include',
    'Moving numbers from 360dialog to Gambot: steps, time and cost',
    '360dialog support quality and customer reviews',
  ],
};
