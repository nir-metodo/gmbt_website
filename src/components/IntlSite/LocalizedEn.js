import CoexistencePage, { COEXISTENCE_TITLE, COEXISTENCE_DESCRIPTION } from '@/components/EnglishCoexistence/CoexistencePage';
import TemplatesPage, { TEMPLATES_TITLE, TEMPLATES_DESCRIPTION } from '@/components/EnglishTemplates/TemplatesPage';
import CtwaPage, { CTWA_TITLE, CTWA_DESCRIPTION } from '@/components/EnglishCtwa/CtwaPage';
import ApiPricingPage, { API_PRICING_TITLE, API_PRICING_DESCRIPTION } from '@/components/EnglishApiPricing/ApiPricingPage';
import IntegrationsPage, { INTEGRATIONS_TITLE, INTEGRATIONS_DESCRIPTION } from '@/components/EnglishIntegrations/IntegrationsPage';
import BlogIndexPage, { BLOG_TITLE, BLOG_DESCRIPTION } from '@/components/EnglishBlog/BlogIndexPage';
import { intlMetadata } from '@/lib/intlSite/langs';
import { localizeTree, tr } from '@/lib/intlSite/localize';

/**
 * The /es /pt /ar versions of the English marketing pages. The English component stays the single source of the content and the facts;
 * this renders it and translates the result with the dictionaries in src/lib/intlSite/pages (see lib/intlSite/localize.js).
 * The keys of PAGES are the page ids in INTL_PAGES (= the /en/<slug>/ slug).
 */
const PAGES = {
  'whatsapp-coexistence': {
    Component: CoexistencePage,
    title: COEXISTENCE_TITLE,
    description: COEXISTENCE_DESCRIPTION,
    keywords: 'WhatsApp Coexistence, WhatsApp Business app and API on the same number, onboard WhatsApp Business app users, Embedded Signup, Gambot',
  },
  'whatsapp-message-templates': {
    Component: TemplatesPage,
    title: TEMPLATES_TITLE,
    description: TEMPLATES_DESCRIPTION,
    keywords: 'WhatsApp message templates, WhatsApp template categories, WhatsApp template approval, WhatsApp template rejected, marketing utility authentication templates, Gambot',
  },
  'click-to-whatsapp-ads': {
    Component: CtwaPage,
    title: CTWA_TITLE,
    description: CTWA_DESCRIPTION,
    keywords: 'Click-to-WhatsApp ads, CTWA ads, Facebook ads to WhatsApp, Instagram ads to WhatsApp, WhatsApp ad leads, ad attribution, Gambot',
  },
  'whatsapp-api-pricing': {
    Component: ApiPricingPage,
    title: API_PRICING_TITLE,
    description: API_PRICING_DESCRIPTION,
    keywords: 'WhatsApp Business API pricing, WhatsApp API cost, WhatsApp per-message pricing, WhatsApp message categories, WhatsApp service messages, Gambot',
  },
  integrations: {
    Component: IntegrationsPage,
    title: INTEGRATIONS_TITLE,
    description: INTEGRATIONS_DESCRIPTION,
    keywords: 'Gambot integrations, WhatsApp Business API integrations, WhatsApp Shopify, WhatsApp WooCommerce, WhatsApp Google Calendar, WhatsApp Facebook Lead Ads, WhatsApp Zapier, WhatsApp MCP',
  },
  blog: {
    Component: BlogIndexPage,
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    keywords: 'Gambot blog, WhatsApp Business API guides, WhatsApp MCP server, WhatsApp message templates, WhatsApp Business Platform, Official Meta Partner',
  },
};

export function localizedPageMetadata(lang, page) {
  const p = PAGES[page];
  return intlMetadata({
    lang,
    page,
    title: tr(lang, p.title),
    description: tr(lang, p.description),
    keywords: tr(lang, p.keywords),
  });
}

export function LocalizedPage({ lang, page }) {
  return localizeTree(lang, PAGES[page].Component(), { page });
}
