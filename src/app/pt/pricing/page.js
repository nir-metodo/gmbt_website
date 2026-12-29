import { IntlPricingPage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /pt/pricing - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('pt', 'pricing');

export default function Route() {
  return <IntlPricingPage lang="pt" />;
}