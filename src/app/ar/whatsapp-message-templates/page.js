import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /ar/whatsapp-message-templates - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('ar', 'whatsapp-message-templates');

export default function Route() {
  return <LocalizedPage lang="ar" page="whatsapp-message-templates" />;
}
