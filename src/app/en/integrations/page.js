import IntegrationsPage, { INTEGRATIONS_TITLE, INTEGRATIONS_DESCRIPTION } from '@/components/EnglishIntegrations/IntegrationsPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/integrations/', {
  title: INTEGRATIONS_TITLE,
  description: INTEGRATIONS_DESCRIPTION,
  keywords: 'Gambot integrations, WhatsApp Business API integrations, WhatsApp Shopify, WhatsApp WooCommerce, WhatsApp Google Calendar, WhatsApp Facebook Lead Ads, WhatsApp Zapier, WhatsApp MCP',
});

export default function EnglishIntegrationsRoute() {
  return <IntegrationsPage />;
}
