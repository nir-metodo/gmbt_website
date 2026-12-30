/**
 * Shared constants and builders for the English marketing site (/en/**): canonical URLs, Next.js metadata,
 * JSON-LD, and the single sign-up link policy. Pure and isomorphic (server components, client components, Node):
 * no imports, so scripts/regression can load it directly.
 */
export const SITE_ORIGIN = 'https://gambot.co.il';
/**
 * The international site (English /en/**, and the es / pt / ar translations) lives on its own domain; Hebrew stays on SITE_ORIGIN.
 * One static export serves both domains, so the canonical / hreflang / sitemap URLs of the international pages are built here.
 */
export const INTL_ORIGIN = 'https://gambot.app';
/** Paths whose first segment is one of these belong to the international site. */
const INTL_SEGMENTS = ['en', 'es', 'pt', 'ar'];
export function originFor(path) {
  const first = String(path || '/').split(/[?#]/)[0].split('/').filter(Boolean)[0];
  return INTL_SEGMENTS.includes(first) ? INTL_ORIGIN : SITE_ORIGIN;
}
export const SITE_NAME = 'Gambot';
export const OG_IMAGE = `${SITE_ORIGIN}/og/gambot-en-platform.jpg`;
export const OG_IMAGE_ALT = 'Gambot - the WhatsApp Business platform for teams and AI agents';
export const SIGNUP_PATH = '/OnboardingProcess/';
export const LOGIN_PATH = '/login';
export const TRIAL_LIMITS_URL = 'https://api.gambot.co.il/api/v1/trial-limits';
export const CONTACT_EMAIL = 'info@gambot.co.il';

/** "/en/pricing" , "/en/pricing/?x=1" -> "/en/pricing/" */
export function normalizeEnPath(path) {
  let p = String(path || '/').split(/[?#]/)[0];
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p.replace(/\/{2,}/g, '/');
}

/** "/en/pricing/" -> "pricing", "/en/" -> "home", "/whatsapp-chatbot/" -> "whatsapp-chatbot", "/privacy/en/" -> "privacy-en". */
export function pageIdFromPath(path) {
  const segs = String(path || '/').split(/[?#]/)[0].split('/').filter(Boolean);
  const rest = segs[0] === 'en' ? segs.slice(1) : segs;
  const id = (rest.length ? rest.join('-') : 'home')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  return id || 'home';
}

/** Analytics page group for a path (see INTERNATIONAL_ANALYTICS_PLAN.md): pricing | compare | blog | en. */
export function pageGroupFromPath(path) {
  const segs = String(path || '/').split(/[?#]/)[0].split('/').filter(Boolean);
  const rest = segs[0] === 'en' ? segs.slice(1) : segs;
  if (rest[0] === 'pricing') return 'pricing';
  if (rest[0] === 'compare') return 'compare';
  if (rest[0] === 'blog') return 'blog';
  return 'en';
}

/**
 * The ONE sign-up link used by the English site: opens the existing wizard in English and tags the entry point.
 * `cta` = "<placement>_<page>" (placement: nav, hero, footer, pricing, ...). No utm_* on internal links: they would
 * overwrite the visitor's original traffic source in GA4; the origin is kept in the first-touch record instead.
 */
export function signupHref(placement, path) {
  const cta = `${String(placement || 'link').replace(/[^a-z0-9_-]/gi, '')}_${pageIdFromPath(path)}`;
  // From a translated page (/es, /pt, /ar) the wizard opens in that language (?ui=, see LangSync / LanguageContext.uiLang).
  const first = String(path || '').split(/[?#]/)[0].split('/').filter(Boolean)[0];
  const ui = first === 'es' || first === 'pt' || first === 'ar' ? `&ui=${first}` : '';
  return `${SIGNUP_PATH}?lang=en&market=intl${ui}&cta=${cta}`;
}

/** Absolute canonical URL with a trailing slash. */
export function canonicalUrl(path) {
  return `${originFor(path)}${normalizeEnPath(path)}`;
}

/**
 * Next.js `metadata` for a page of the English site. Self-canonical, self-referencing hreflang (en + x-default),
 * en_US Open Graph. `noindex: true` serves the page with robots noindex,follow.
 */
export function enMetadata({ path, title, description, keywords, noindex, languages, ogImage }) {
  const canonical = canonicalUrl(path);
  const image = ogImage || OG_IMAGE;
  const meta = {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languages || { en: canonical, 'x-default': canonical } },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: OG_IMAGE_ALT }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
  if (keywords) meta.keywords = keywords;
  if (noindex === true) meta.robots = { index: false, follow: true, googleBot: { index: false, follow: true } };
  return meta;
}

// ---------------------------------------------------------------- JSON-LD builders (page level) --------------------------
// Rules: only what is visible on the page, no ratings/reviews/awards, no claims that are not on the page.

const ORG_ID = `${SITE_ORIGIN}/#organization`;

export function webPageLd({ path, name, description, type = 'WebPage' }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${canonicalUrl(path)}#webpage`,
    url: canonicalUrl(path),
    name,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    publisher: { '@id': ORG_ID },
  };
}

export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

/** `faqs`: [{ q, a }] where `a` is plain text identical to the visible answer. */
export function faqLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
