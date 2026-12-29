import { IntlContactPage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /es/contact - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('es', 'contact');

export default function Route() {
  return <IntlContactPage lang="es" />;
}