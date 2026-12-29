import { IntlHomePage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /pt/ - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('pt', 'home');

export default function Route() {
  return <IntlHomePage lang="pt" />;
}