import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /pt/whatsapp-api-pricing - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('pt', 'whatsapp-api-pricing');

export default function Route() {
  return <LocalizedPage lang="pt" page="whatsapp-api-pricing" />;
}
