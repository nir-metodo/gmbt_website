import ApiPricingPage, { API_PRICING_TITLE, API_PRICING_DESCRIPTION } from '@/components/EnglishApiPricing/ApiPricingPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/whatsapp-api-pricing/', {
  title: API_PRICING_TITLE,
  description: API_PRICING_DESCRIPTION,
  keywords: 'WhatsApp Business API pricing, WhatsApp API cost, WhatsApp per-message pricing, WhatsApp message categories, WhatsApp service messages, Gambot',
});

export default function EnglishWhatsappApiPricingRoute() {
  return <ApiPricingPage />;
}
