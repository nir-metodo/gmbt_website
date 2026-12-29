import { IntlAboutPage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /pt/about - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('pt', 'about');

export default function Route() {
  return <IntlAboutPage lang="pt" />;
}