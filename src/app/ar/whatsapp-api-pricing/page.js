import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /ar/whatsapp-api-pricing - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('ar', 'whatsapp-api-pricing');

export default function Route() {
  return <LocalizedPage lang="ar" page="whatsapp-api-pricing" />;
}
