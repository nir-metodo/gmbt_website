import PricingPage, { PRICING_TITLE, PRICING_DESCRIPTION } from '@/components/EnglishPricing/PricingPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/pricing/', {
  title: PRICING_TITLE,
  description: PRICING_DESCRIPTION,
  keywords: 'Gambot pricing, WhatsApp Business API pricing, WhatsApp Business platform pricing, WhatsApp platform plans USD',
});

export default function EnglishPricingRoute() {
  return <PricingPage />;
}
