import { IntlHomePage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /ar/ - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('ar', 'home');

export default function Route() {
  return <IntlHomePage lang="ar" />;
}