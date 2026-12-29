import { IntlHomePage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /es/ - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('es', 'home');

export default function Route() {
  return <IntlHomePage lang="es" />;
}