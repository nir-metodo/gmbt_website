/**
 * AiSensy facts for /en/compare/aisensy-alternative/. Pure data (no imports): scripts/regression/check-facts.js loads it with plain Node.
 * Same rules as wati.js: every statement comes from AiSensy's own public pages (pricing in USD, the Coexistence guide, the MCP page),
 * carries a source id and the date it was read; nothing is inferred, calculated or taken from a third-party site; what could not be
 * verified is in `unverified` and never rendered.
 */

export const AISENSY_VERIFIED_AT = '2026-12-28';
export const AISENSY_VERIFIED_LABEL = '28 December 2026';

export const AISENSY_SOURCES = [
  { id: 'pricing', short: 'Pricing page', label: 'AiSensy: WhatsApp Business API pricing in USD', url: 'https://aisensy.com/pricing' },
  {
    id: 'coexistence',
    short: 'Coexistence guide',
    label: 'AiSensy: WhatsApp Co-Existence, everything you need to know',
    url: 'https://aisensy.com/tutorials/whatsapp-co-existence-everything-you-need-to-know',
  },
  {
    id: 'mcp',
    short: 'MCP for Claude',
    label: 'AiSensy: MCP for Claude (server at mcp.aisensy.com)',
    url: 'https://aisensy.com/aisensy-claude-mcp',
  },
];

export const AISENSY = {
  slug: 'aisensy-alternative',
  path: '/en/compare/aisensy-alternative/',
  name: 'AiSensy',
  verifiedAt: AISENSY_VERIFIED_AT,
  verifiedLabel: AISENSY_VERIFIED_LABEL,
  sources: AISENSY_SOURCES,
  title: 'AiSensy Alternative: Gambot vs AiSensy Compared',
  description: 'Compare Gambot and AiSensy: a free plan against a trial, chatbot and AI add-ons, API and webhooks, MCP and Coexistence. Every figure is sourced and dated.',
  h1: 'AiSensy alternative: Gambot vs AiSensy',
  lead: 'Gambot and AiSensy both give teams a shared inbox, broadcasts, chatbots and AI agents on the official WhatsApp Business Platform, and both run an MCP server. '
    + 'They package it differently: AiSensy has a free plan without broadcasting and sells chatbot flows, the AI agent and extra agent seats as add-ons. This page sets out what each publishes.',
  cardText: 'A free plan with paid add-ons for bots and AI, against plans that include them, and how each handles API access and Coexistence.',
  fairNote: 'Both companies run a hosted MCP server and support Coexistence. The documented differences are packaging: AiSensy has a Free Forever plan and sells chatbots and AI as add-ons, '
    + 'while Gambot includes them in every plan and offers a {{trial.days}}-day trial.',
  glance: [
    'Gambot: plan-based pricing, {{trial.days}}-day trial',
    'AiSensy: Free Forever plan, paid plans from $45 a month',
    'Chatbots and AI: included at Gambot, add-ons at AiSensy',
  ],
  short: [
    'Both platforms offer a shared team inbox, broadcasts, chatbots, AI agents and a hosted MCP server on the official WhatsApp Business Platform.',
    'AiSensy has a Free Forever plan at $0 and paid plans from $45 per month. Chatbot flows ($80 per month) and the AI agent ($50 per month) are add-ons. Gambot prices by plan, from {{price.growth}} per month, with bots and AI included.',
    'Gambot offers a {{trial.days}}-day free trial with no credit card. AiSensy offers a Free Forever plan with no card required, without broadcasting.',
    'AiSensy lists Project APIs from Pro ($99 per month) and webhooks from Premium ($299 per month). Gambot includes the REST API, webhooks and MCP on every plan.',
    'Both support Coexistence. AiSensy says it is in beta and that its team enables it on your number. Gambot connects the number through its sign-up flow.',
  ],
  rows: [
    {
      topic: 'model',
      them: 'Priced by plan, billed monthly, quarterly or yearly and paid in advance. Chatbot flows, the AI agent and extra agent seats are add-ons billed on top of any plan.',
      source: 'pricing',
    },
    {
      topic: 'price',
      them: 'Free Forever $0, Basic $45, Pro $99, Premium $299 and Unlimited $899 per month, billed monthly. Enterprise is custom-priced.',
      source: 'pricing',
    },
    {
      topic: 'trial',
      them: 'A Free Forever plan at $0, with no card required. It includes the WhatsApp Business API but not broadcasting, which starts on the paid Basic plan.',
      source: 'pricing',
    },
    {
      topic: 'users',
      them: 'Basic and Pro include 5 agent seats, Premium 9 and Unlimited up to 200. Extra agent seats cost $20 per seat per month.',
      source: 'pricing',
    },
    {
      topic: 'messageFees',
      them: 'Not part of the subscription. WhatsApp credit is recharged separately and each marketing, utility, authentication and service message is charged at the recipient\u2019s country rate. From 1 October 2026 the first 1,000 service messages each month are free.',
      source: 'pricing',
    },
    {
      topic: 'product',
      them: 'Every paid plan lists unlimited contacts, a shared team inbox with multi-agent live chat, broadcasting and retargeting, and a Click-to-WhatsApp Ads Manager.',
      source: 'pricing',
    },
    {
      topic: 'api',
      them: 'A template message API from Basic. Project APIs for contacts, campaigns and messaging from Pro. Webhooks start on Premium with 1 webhook, and Unlimited has 3.',
      source: 'pricing',
    },
    {
      topic: 'mcp',
      them: 'Yes. A hosted MCP server at mcp.aisensy.com for Claude and ChatGPT, free to connect. You choose View only, View and edit, or View, edit and send access, and nothing is sent without your confirmation.',
      source: 'mcp',
    },
    {
      topic: 'coexistence',
      them: 'Supported, in beta. It is not self-serve yet: the AiSensy team enables it on your number. Up to six months of one-to-one chat history can sync during onboarding, with your approval.',
      source: 'coexistence',
    },
    {
      topic: 'ai',
      them: 'The AI agent is an add-on at $50 per month for 1,000 AI messages, with 500 free messages for testing. Chatbot flows, up to 5, are a separate $80 per month add-on.',
      source: 'pricing',
    },
    {
      topic: 'broadcasts',
      them: 'Broadcasting from Basic, at 40 messages per second on Basic and Pro, 250 on Premium and 1,000 on Unlimited. Scheduling starts on Pro.',
      source: 'pricing',
    },
    {
      topic: 'support',
      them: 'Priority support from Premium. A dedicated account manager on Unlimited.',
      source: 'pricing',
    },
  ],
  fitsGambot: [
    {
      title: 'Chatbots and AI are part of the plan',
      text: 'Every Gambot plan includes no-code bots, workflow automation and AI bots, with {{aiCredits.growth}}, {{aiCredits.pro}} and {{aiCredits.business}} AI credits per month. AiSensy lists chatbot flows at $80 per month and the AI agent at $50 per month on top of any plan.',
    },
    {
      title: 'API, webhooks and MCP from the first plan',
      text: 'Every Gambot plan includes the REST API, webhooks and the MCP server. AiSensy lists Project APIs from Pro ($99 per month) and webhooks from Premium ($299 per month).',
    },
    {
      title: 'Coexistence through the sign-up flow',
      text: 'Gambot connects a number that is in the WhatsApp Business app through its sign-up flow, and syncs contacts and up to {{coexistence.months}} months of one-to-one chat history where Meta allows it. AiSensy says Coexistence is in beta and that its team enables it for you.',
    },
  ],
  fitsThem: [
    {
      title: 'A free plan to start',
      text: 'AiSensy\u2019s Free Forever plan costs $0, needs no card and includes the WhatsApp Business API. AiSensy describes it as a way to test before you scale, and it has no broadcasting. Gambot offers a {{trial.days}}-day trial.',
    },
    {
      title: 'Unlimited contacts and a built-in ads manager',
      text: 'AiSensy lists unlimited contacts and a Click-to-WhatsApp Ads Manager on every paid plan. Gambot plans list contact allowances of {{contacts.growth}}, {{contacts.pro}} and {{contacts.business}}.',
    },
    {
      title: 'Very high broadcast speed',
      text: 'AiSensy lists sending speeds of up to 1,000 messages per second on Unlimited ($899 per month). Gambot\u2019s plans do not list a sending speed.',
    },
  ],
  faq: [
    {
      q: 'Is Gambot an alternative to AiSensy?',
      a: 'For many teams, yes. Both offer a team inbox, broadcasts, chatbots, AI agents, Coexistence and an MCP server on the official WhatsApp Business Platform. '
        + 'They differ on packaging: AiSensy has a Free Forever plan and sells chatbots and AI as add-ons, while Gambot includes them in every plan. The table above shows each published figure with its source.',
    },
    {
      q: 'How much does AiSensy cost compared with Gambot?',
      a: 'On 28 December 2026 AiSensy listed Free Forever at $0, Basic at $45, Pro at $99, Premium at $299 and Unlimited at $899 per month, billed monthly, plus WhatsApp message charges, chatbot flows at $80 and the AI agent at $50 per month. '
        + 'Gambot lists Growth at {{price.growth}}, Pro at {{price.pro}} and Business at {{price.business}} per month, billed monthly, with bots and AI included. The two package things differently, so compare the allowances in each plan.',
    },
    {
      q: 'Does AiSensy have an MCP server?',
      a: 'Yes. AiSensy runs a hosted MCP server at mcp.aisensy.com for Claude and ChatGPT, free to connect, with View only, View and edit, or View, edit and send access. Gambot also runs a hosted MCP server, on every plan.',
    },
    {
      q: 'Does AiSensy support WhatsApp Coexistence?',
      a: 'Yes. AiSensy says Coexistence is in beta and not self-serve yet: its team enables it on your number, and up to six months of one-to-one chat history can sync during onboarding. '
        + 'Gambot connects a number through its sign-up flow and syncs contacts and up to {{coexistence.months}} months of one-to-one chat history where Meta allows it.',
    },
    {
      q: 'How current is this comparison?',
      a: 'Each AiSensy figure was read from its public pages on 28 December 2026, and the date is shown on the page. Plans and prices change, so check AiSensy\u2019s own site before you decide.',
    },
  ],
  /** Not verified: never rendered. Reported to the owner as "verification required". */
  unverified: [
    'AiSensy price per message for each destination country',
    'Which AiSensy plans include the MCP server',
    'Moving numbers and contacts from AiSensy to Gambot: steps, time and cost',
    'AiSensy support quality, security certifications and customer reviews',
  ],
};
