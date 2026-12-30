/**
 * The translated marketing site: /es/** (Spanish), /pt/** (Portuguese), /ar/** (Arabic).
 *
 * Added NEXT TO the Hebrew site (Israel, unchanged) and the English site (/en/**, unchanged except for extra hreflang
 * alternates): every page here is a translation of the matching /en/ page and points back to it. Pure and isomorphic
 * (no imports except the English site helpers), so server components, client components and Node scripts can load it.
 *
 * To add a language: add it to INTL_LANGS, create src/lib/intlSite/content/<code>.js, src/app/<code>/** (copy of /es/**),
 * and add the segment to INTL_SEGMENTS in src/lib/globalEnPaths.js and to scripts/set-html-lang.js.
 */
import { INTL_ORIGIN, SITE_NAME, OG_IMAGE, originFor } from '../enSite/site.js';
import { EN_PAGES } from '../enPages.js';

export const INTL_LANGS = {
  es: { code: 'es', dir: 'ltr', locale: 'es_ES', native: 'Español', flag: '🇪🇸' },
  pt: { code: 'pt', dir: 'ltr', locale: 'pt_BR', native: 'Português', flag: '🇧🇷' },
  ar: { code: 'ar', dir: 'rtl', locale: 'ar_AR', native: 'العربية', flag: '🌍' },
};

export const INTL_CODES = Object.keys(INTL_LANGS);

/** Pages that exist in every translated language (same slugs as /en/). */
export const INTL_PAGES = ['home', 'pricing', 'about', 'contact', 'whatsapp-coexistence', 'whatsapp-message-templates', 'click-to-whatsapp-ads', 'whatsapp-api-pricing', 'integrations', 'blog'];

/** The solution pages (/whatsapp-shared-inbox/ ...): English at the root of the Hebrew domain, translated at /<lang>/<slug>/ (see solutions.js). */
export const INTL_SOLUTION_SLUGS = Object.keys(EN_PAGES);
export const isSolutionSlug = (page) => INTL_SOLUTION_SLUGS.includes(page);
/** A page that exists in every translated language: a marketing page or a solution page. */
export const isIntlPage = (page) => INTL_PAGES.includes(page) || isSolutionSlug(page);

export function intlPath(lang, page) {
  return page === 'home' ? `/${lang}/` : `/${lang}/${page}/`;
}

export function enPathFor(page) {
  if (isSolutionSlug(page)) return `/${page}/`;
  return page === 'home' ? '/en/' : `/en/${page}/`;
}

export function pageFromEnPath(path) {
  const segs = String(path || '').split(/[?#]/)[0].split('/').filter(Boolean);
  if (segs.length === 1 && isSolutionSlug(segs[0])) return segs[0];
  if (segs[0] !== 'en') return null;
  if (segs.length === 1) return 'home';
  return segs.length === 2 && INTL_PAGES.includes(segs[1]) ? segs[1] : null;
}

/** "/es/pricing/" -> { lang: 'es', page: 'pricing' }; null when the path is not a translated page. */
export function parseIntlPath(path) {
  const segs = String(path || '').split(/[?#]/)[0].split('/').filter(Boolean);
  const lang = segs[0];
  if (!INTL_CODES.includes(lang)) return null;
  if (segs.length === 1) return { lang, page: 'home' };
  return segs.length === 2 && isIntlPage(segs[1]) ? { lang, page: segs[1] } : { lang, page: null };
}

const abs = (p) => `${originFor(p)}${p}`;

/** hreflang alternates of one page: English + every translation (+ x-default = English). Hebrew is a different, Israel-targeted page. */
export function intlAlternates(page) {
  const languages = { en: abs(enPathFor(page)) };
  for (const code of INTL_CODES) languages[code] = abs(intlPath(code, page));
  languages['x-default'] = abs(enPathFor(page));
  return languages;
}

/** Next.js metadata of a translated page: self-canonical, full hreflang set, locale-specific Open Graph. */
export function intlMetadata({ lang, page, title, description, keywords }) {
  const canonical = abs(intlPath(lang, page));
  const meta = {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: intlAlternates(page) },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: INTL_LANGS[lang].locale,
      type: 'website',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  };
  if (keywords) meta.keywords = keywords;
  return meta;
}

/** hreflang alternates for an English page that has translations; undefined otherwise. */
export function alternatesForEnPath(path) {
  const page = pageFromEnPath(path);
  return page ? intlAlternates(page) : undefined;
}

export function intlCanonical(lang, page) {
  return abs(intlPath(lang, page));
}

/** Where the language switch of a page leads: the same page in another language ("/" level fallback = that language's home). */
export function counterpartHref(targetLang, page) {
  if (targetLang === 'en') return enPathFor(page || 'home');
  return intlPath(targetLang, page || 'home');
}
