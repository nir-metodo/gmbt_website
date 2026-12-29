import { IntlAboutPage, intlPageMetadata } from '@/components/IntlSite/IntlPages';

// /ar/about - translation of the matching /en/ page. Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = intlPageMetadata('ar', 'about');

export default function Route() {
  return <IntlAboutPage lang="ar" />;
}