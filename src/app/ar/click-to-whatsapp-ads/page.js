import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /ar/click-to-whatsapp-ads - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('ar', 'click-to-whatsapp-ads');

export default function Route() {
  return <LocalizedPage lang="ar" page="click-to-whatsapp-ads" />;
}
