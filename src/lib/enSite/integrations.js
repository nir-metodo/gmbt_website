/**
 * CS-X1: content of the English integrations hub (/en/integrations/).
 *
 * Rule of the page: only what Gambot does today and what the site already documents. Nothing is "tested", "certified",
 * "official" or a partnership, and no number of integrations is claimed. Where each part comes from (checked 2026-12-28):
 *  - BUILT_IN         the provider tiles of the app's "New connection" screen (gmbt_frontend, Settings > Connections; Shopify and
 *                     WooCommerce open Settings > Orders > Stores), worded like the app's own English descriptions (i18n
 *                     `connections.*`). Left out on purpose: Facebook Messenger + Instagram DMs - the app shows that connection only
 *                     to internal organisations until Meta's App Review is complete (src/utils/metaSocialAccess.js).
 *  - STORE_SAFETY     the write-safety guards of ShopifyProvider.cs and WooCommerceProvider.cs: DELETE is blocked, product
 *                     titles / prices cannot be written (WooCommerce: stock quantity only, opt-in), every other write is deny-by-default.
 *  - OPEN_INTERFACES  the REST API, webhooks, MCP server and landing-page pages that already exist on the site.
 *  - GUIDE_GROUPS     the setup guides under /whatsapp-mcp/ (the roster of public/llms-full.txt); check-facts.js verifies that
 *                     every slug is a page of the site and that no guide page is missing here.
 *
 * Pure data without imports: scripts/regression/check-facts.js loads this file directly in Node.
 */
export const INTEGRATIONS_CHECKED_AT = '2026-12-28';

/** Built-in connections, in the order of the app's "New connection" screen. */
export const BUILT_IN = [
  {
    id: 'google-workspace',
    group: 'Email and calendar',
    name: 'Google Workspace',
    summary: 'Gmail, Calendar, Sheets and Drive',
    text: 'Send and receive Gmail, manage Google Calendar events and read Google Sheets and Drive files from Gambot. You sign in with Google once and approve access.',
  },
  {
    id: 'microsoft-365',
    group: 'Email and calendar',
    name: 'Microsoft 365',
    summary: 'Outlook, Calendar, Excel and OneDrive',
    text: 'Send and receive Outlook email, create calendar events and read Excel and OneDrive files from Gambot. You sign in with Microsoft once and approve access.',
  },
  {
    id: 'google-ads',
    group: 'Ads and lead generation',
    name: 'Google Ads',
    summary: 'Campaign costs, ROI and conversion tracking',
    text: 'Track campaign costs, ROI and conversions. When a lead is won, Gambot sends an offline conversion back to Google, so the sale is attributed to the right campaign.',
  },
  {
    id: 'facebook-lead-ads',
    group: 'Ads and lead generation',
    name: 'Facebook and Instagram Lead Ads',
    summary: 'Lead forms from Facebook and Instagram',
    text: 'Receive the leads from your Facebook and Instagram Lead Ads in Gambot in real time. Each new lead starts an automation.',
  },
  {
    id: 'tiktok-lead-ads',
    group: 'Ads and lead generation',
    name: 'TikTok Lead Ads',
    summary: 'TikTok Instant Form leads',
    text: 'TikTok Instant Form leads flow into Gambot and appear in Leads with the source TikTok. A new lead can start an automation.',
  },
  {
    id: 'shopify',
    group: 'Online stores',
    name: 'Shopify',
    summary: 'Products, customers and orders',
    text: 'Import products and customers and sync orders.',
  },
  {
    id: 'woocommerce',
    group: 'Online stores',
    name: 'WooCommerce',
    summary: 'Products, customers and orders',
    text: 'Import products and customers and sync orders.',
  },
];

/** How the online-store connections behave (visible list on the page, and the FAQ answer is built from the first two). */
export const STORE_SAFETY = [
  'Gambot never deletes anything in your Shopify or WooCommerce store.',
  'It does not change product titles or prices. The one product change it can make is a stock quantity update, and only if you turn stock sync on.',
  'Other changes are limited to a short fixed list, such as registering webhooks, creating orders and updating orders.',
];

/** Open interfaces: any tool that can call an API or send a webhook. `href` is a page that already exists on the site. */
export const OPEN_INTERFACES = [
  {
    id: 'rest-api',
    name: 'REST API',
    text: 'Send messages and templates, read conversations, and manage contacts, leads, campaigns, bots and automations with an API key.',
    href: '/whatsapp-api-for-developers/',
    label: 'See the API',
  },
  {
    id: 'webhooks',
    name: 'Webhooks',
    text: 'Gambot forwards incoming WhatsApp messages and events to your endpoint as JSON, so your own software can react in real time.',
    href: '/whatsapp-api/webhooks/',
    label: 'How webhooks work',
  },
  {
    id: 'mcp',
    name: 'MCP server',
    text: 'A hosted MCP server lets AI assistants and agents use your WhatsApp numbers. A person completes the Meta connection step in a browser.',
    href: '/whatsapp-mcp/',
    label: 'See the MCP server',
  },
  {
    id: 'landing-forms',
    name: 'Landing-page forms',
    text: 'Any form builder that can send a webhook, for example Wix, Webflow or WordPress, can send leads into Gambot, where an automation can message them on WhatsApp.',
    href: '/whatsapp-landing-page-leads/',
    label: 'Connect a landing page',
  },
];

/** Setup guides. `slug` = /whatsapp-mcp/<slug>/ . Names follow the site's own roster (components/Landing/data/mcpPlatforms.js). */
export const GUIDE_GROUPS = [
  {
    title: 'AI assistants and personal agents',
    items: [
      { name: 'ChatGPT', slug: 'chatgpt' },
      { name: 'Claude Desktop', slug: 'claude' },
      { name: 'Grok', slug: 'grok' },
      { name: 'Perplexity', slug: 'perplexity' },
      { name: 'Meta Muse', slug: 'muse' },
      { name: 'Manus', slug: 'manus' },
      { name: 'Instinct', slug: 'instinct' },
      { name: 'Poke', slug: 'poke' },
      { name: 'Town', slug: 'town' },
      { name: 'OpenClaw', slug: 'openclaw' },
    ],
  },
  {
    title: 'Coding tools and app builders',
    items: [
      { name: 'Claude Code', slug: 'claude-code' },
      { name: 'Cursor', slug: 'cursor' },
      { name: 'OpenAI Codex', slug: 'codex' },
      { name: 'Gemini CLI', slug: 'gemini' },
      { name: 'VS Code and GitHub Copilot', slug: 'vscode-copilot' },
      { name: 'Windsurf', slug: 'windsurf' },
      { name: 'Replit', slug: 'replit' },
      { name: 'Lovable', slug: 'lovable' },
      { name: 'Base44', slug: 'base44' },
      { name: 'Gambot Agent Skill', slug: 'agent-skill' },
    ],
  },
  {
    title: 'Workflow and enterprise builders',
    items: [
      { name: 'n8n', slug: 'n8n' },
      { name: 'Make', slug: 'make' },
      { name: 'Zapier', slug: 'zapier' },
      { name: 'Microsoft Copilot Studio', slug: 'copilot-studio' },
    ],
  },
];

/** Said once under the guides: what a guide is, and what it is not. */
export const GUIDE_NOTE =
  'Each guide shows the platform\u2019s own way of adding a remote MCP server (for Zapier, Webhooks by Zapier with the REST API) and the Gambot side. '
  + 'A guide does not mean the platform\u2019s vendor has tested or approved Gambot.';

export const guidePath = (slug) => `/whatsapp-mcp/${slug}/`;
