import { IntlPricingPage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /ar/pricing - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('ar', 'pricing');

export default function Route() {
  return <IntlPricingPage lang="ar" />;
}