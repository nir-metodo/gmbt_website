import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /pt/blog - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('pt', 'blog');

export default function Route() {
  return <LocalizedPage lang="pt" page="blog" />;
}
