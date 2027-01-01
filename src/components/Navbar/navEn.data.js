/**
 * Navigation data for the English header (NavbarEn) and footer (FooterEn).
 *
 * Every link points at an English page that exists: the English alias pages (src/lib/enPages.js), the MCP / API cluster,
 * the English legal documents, or a page of the new English site. Links to /en/** pages carry `en: true` and are shown only
 * when the registry (src/lib/enSite/pages.json) says the page is live - so the menu can never point at a page that does not
 * exist. scripts/regression/check-chrome.js verifies every shown link against the exported site.
 *
 * Pure data, no imports (loadable from Node tests). The invoices page (Israeli tax invoices) is deliberately not listed.
 */

const L = (href, label, extra) => ({ href, label, ...(extra || {}) });
const EN = (href, label) => ({ href, label, en: true });

export const PLATFORM_GROUPS = [
  {
    title: 'WhatsApp API',
    items: [
      L('/whatsapp-business/', 'WhatsApp Business API'),
      EN('/en/whatsapp-coexistence/', 'WhatsApp Coexistence'),
      EN('/en/whatsapp-api-capabilities/', 'API capabilities'),
      EN('/en/integrations/', 'Integrations'),
    ],
  },
  {
    title: 'Conversations & bots',
    items: [
      L('/whatsapp-shared-inbox/', 'Shared team inbox'),
      L('/whatsapp-bot-builder/', 'No-code bot builder'),
      L('/bot-whatsapp/', 'WhatsApp bots'),
      L('/whatsapp-ai-bot/', 'AI bot'),
      L('/whatsapp-customer-service-bot/', 'Customer service bot'),
      L('/whatsapp-sales-bot/', 'Sales bot'),
    ],
  },
  {
    title: 'Campaigns & automation',
    items: [
      L('/whatsapp-broadcast/', 'Broadcasting'),
      EN('/en/whatsapp-message-templates/', 'Message templates'),
      L('/recurring-whatsapp-broadcast/', 'Recurring broadcasts'),
      L('/whatsapp-campaigns/', 'Campaigns'),
      EN('/en/click-to-whatsapp-ads/', 'Click-to-WhatsApp ads'),
      L('/whatsapp-automation/', 'Workflow automation'),
      L('/whatsapp-marketing-reports/', 'Marketing reports'),
    ],
  },
  {
    title: 'Leads & complementary tools',
    items: [
      L('/whatsapp-lead-management/', 'Lead management'),
      L('/whatsapp-ai-lead-bot/', 'AI lead bot'),
      L('/whatsapp-landing-page-leads/', 'Landing-page leads'),
      L('/whatsapp-appointment-booking/', 'Appointment booking'),
      L('/whatsapp-task-management/', 'Task management'),
      L('/whatsapp-telephony/', 'Telephony'),
      L('/whatsapp-time-tracking/', 'Time tracking'),
    ],
  },
];

export const AGENT_GROUPS = [
  {
    title: 'For AI agents (MCP)',
    items: [
      L('/whatsapp-mcp/', 'WhatsApp MCP server'),
      L('/whatsapp-api-for-ai-agents/', 'WhatsApp API for AI agents'),
      L('/whatsapp-mcp-vs-whatsapp-web/', 'MCP: Business API vs WhatsApp Web'),
      L('/muse-whatsapp/en/', 'Meta Muse'),
      L('/whatsapp-mcp/claude/', 'Claude'),
      L('/whatsapp-mcp/chatgpt/', 'ChatGPT'),
      L('/whatsapp-mcp/cursor/', 'Cursor'),
    ],
  },
  {
    title: 'For developers (API)',
    items: [
      L('/whatsapp-business-api/', 'Official WhatsApp Business API'),
      L('/whatsapp-api-for-developers/', 'API for developers'),
      L('/whatsapp-cloud-api/', 'WhatsApp Cloud API'),
      L('/whatsapp-api-vs-meta-cloud-api/', 'Gambot vs the Cloud API'),
      L('/developers/?lang=en', 'API documentation'),
    ],
  },
];

export const RESOURCE_ITEMS = [
  EN('/en/whatsapp-coexistence/', 'WhatsApp Coexistence'),
  EN('/en/integrations/', 'Integrations'),
  EN('/en/whatsapp-api-pricing/', 'WhatsApp API pricing'),
  EN('/en/blog/', 'Blog'),
  L('/whatsapp-api-vs-meta-cloud-api/', 'Gambot vs the Cloud API'),
];

export const LEGAL_ITEMS = [
  L('/TermOfUse/en/', 'Terms of Use'),
  L('/TermOfPayments/en/', 'Payment Terms'),
  L('/privacy/en/', 'Privacy Policy'),
  L('/data-deletion/', 'Data deletion'),
];

const COMPARE_HUB = '/en/compare/';
const COMPARE_FIRST = '/en/compare/wati-alternative/';

function visible(items, isLive) {
  return items.filter((item) => !item.en || isLive(item.href));
}

function visibleGroups(groups, isLive) {
  return groups
    .map((g) => ({ ...g, items: visible(g.items, isLive) }))
    .filter((g) => g.items.length > 0);
}

/**
 * The header model. `isLive(path)` tells which /en/** pages are live (registry); default: all.
 * Items: { label, href } or { label, groups: [{ title, items: [{ href, label }] }] }.
 */
export function buildNavEn(isLive = () => true) {
  const nav = [];
  const platform = visibleGroups(PLATFORM_GROUPS, isLive);
  if (platform.length) nav.push({ label: 'Platform', groups: platform });
  const agents = visibleGroups(AGENT_GROUPS, isLive);
  if (agents.length) nav.push({ label: 'AI agents & developers', groups: agents });
  if (isLive('/en/pricing/')) nav.push({ label: 'Pricing', href: '/en/pricing/' });
  if (isLive(COMPARE_HUB)) nav.push({ label: 'Compare', href: COMPARE_HUB });
  else if (isLive(COMPARE_FIRST)) nav.push({ label: 'Compare', href: COMPARE_FIRST });
  const resources = visible(RESOURCE_ITEMS, isLive);
  if (resources.length) nav.push({ label: 'Resources', groups: [{ title: 'Learn', items: resources }] });
  if (isLive('/en/about/')) nav.push({ label: 'About', href: '/en/about/' });
  if (isLive('/en/contact/')) nav.push({ label: 'Contact', href: '/en/contact/' });
  return nav;
}

/** The footer model: columns of { title, items }. */
export function buildFooterEn(isLive = () => true) {
  const company = visible(
    [
      EN('/en/pricing/', 'Pricing'),
      EN('/en/whatsapp-api-pricing/', 'WhatsApp API pricing'),
      EN('/en/compare/', 'Compare'),
      EN('/en/compare/wati-alternative/', 'Gambot vs WATI'),
      EN('/en/integrations/', 'Integrations'),
      EN('/en/uae/', 'United Arab Emirates'),
      EN('/en/south-africa/', 'South Africa'),
      EN('/en/blog/', 'Blog'),
      EN('/en/about/', 'About'),
      EN('/en/contact/', 'Contact'),
    ],
    isLive,
  );
  const platform = visible(
    [
      L('/whatsapp-shared-inbox/', 'Shared team inbox'),
      L('/whatsapp-broadcast/', 'Broadcasting'),
      EN('/en/whatsapp-message-templates/', 'Message templates'),
      L('/whatsapp-bot-builder/', 'No-code bot builder'),
      L('/whatsapp-ai-bot/', 'AI bot'),
      L('/whatsapp-lead-management/', 'Lead management'),
      EN('/en/click-to-whatsapp-ads/', 'Click-to-WhatsApp ads'),
      L('/whatsapp-automation/', 'Workflow automation'),
      EN('/en/whatsapp-coexistence/', 'WhatsApp Coexistence'),
    ],
    isLive,
  );
  const agents = [
    L('/whatsapp-mcp/', 'WhatsApp MCP server'),
    L('/whatsapp-api-for-ai-agents/', 'API for AI agents'),
    L('/whatsapp-business-api/', 'WhatsApp Business API'),
    L('/whatsapp-cloud-api/', 'WhatsApp Cloud API'),
    L('/developers/?lang=en', 'API documentation'),
    L('/muse-whatsapp/en/', 'Meta Muse'),
  ];
  return [
    { title: 'Platform', items: platform },
    { title: 'AI agents & developers', items: agents },
    { title: 'Company', items: company },
    { title: 'Legal', items: LEGAL_ITEMS },
  ].filter((col) => col.items.length > 0);
}

/** Every internal link the header + footer can show (all /en/** pages live): used by scripts/regression/check-chrome.js. */
export function allEnglishChromeLinks() {
  const out = new Set();
  const walk = (nav) => nav.forEach((n) => {
    if (n.href) out.add(n.href);
    (n.groups || []).forEach((g) => g.items.forEach((i) => out.add(i.href)));
    (n.items || []).forEach((i) => out.add(i.href));
  });
  walk(buildNavEn(() => true));
  walk(buildFooterEn(() => true));
  return [...out];
}
