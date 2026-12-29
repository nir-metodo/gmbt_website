import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /pt/click-to-whatsapp-ads - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('pt', 'click-to-whatsapp-ads');

export default function Route() {
  return <LocalizedPage lang="pt" page="click-to-whatsapp-ads" />;
}
