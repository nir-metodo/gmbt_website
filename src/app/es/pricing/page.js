import { IntlPricingPage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /es/pricing - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('es', 'pricing');

export default function Route() {
  return <IntlPricingPage lang="es" />;
}