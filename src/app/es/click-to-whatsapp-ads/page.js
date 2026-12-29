import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /es/click-to-whatsapp-ads - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('es', 'click-to-whatsapp-ads');

export default function Route() {
  return <LocalizedPage lang="es" page="click-to-whatsapp-ads" />;
}
