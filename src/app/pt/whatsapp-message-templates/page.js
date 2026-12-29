import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /pt/whatsapp-message-templates - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('pt', 'whatsapp-message-templates');

export default function Route() {
  return <LocalizedPage lang="pt" page="whatsapp-message-templates" />;
}
