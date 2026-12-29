import { LocalizedPage, localizedPageMetadata } from '@/components/IntlSite/LocalizedEn';

// /es/blog - translation of the matching /en/ page (see lib/intlSite/localize.js). Self-canonical, full hreflang set (en + es + pt + ar).
export const metadata = localizedPageMetadata('es', 'blog');

export default function Route() {
  return <LocalizedPage lang="es" page="blog" />;
}
