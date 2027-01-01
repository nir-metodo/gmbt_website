/**
 * First-path-segments of the English-authored GLOBAL developer / MCP / AI-agent pages.
 *
 * These pages are written in English (title, meta, schema, canonical are all English), so their
 * server-rendered HTML must be English too — otherwise crawlers that don't run JavaScript (AI
 * crawlers, most social/preview bots) see an English <title> over a Hebrew body.
 *
 * Deliberately a NARROW list: Israeli (Hebrew) pages and the bilingual /developers/ page are NOT
 * included, so their server-rendered output — and Israeli SEO — is unchanged.
 */
export const GLOBAL_EN_SSR_SEGMENTS = [
  'whatsapp-mcp',
  'whatsapp-mcp-vs-whatsapp-web',
  'whatsapp-api',
  'whatsapp-api-for-ai-agents',
  'whatsapp-api-for-developers',
  'whatsapp-api-vs-meta-cloud-api',
  'whatsapp-business-api',
  'whatsapp-cloud-api',
];

/** First path segment, e.g. "/whatsapp-mcp/claude/" -> "whatsapp-mcp". */
export function firstPathSegment(path) {
  try {
    return decodeURIComponent(path || '').replace(/^\/+/, '').split('/')[0] || '';
  } catch {
    return (path || '').replace(/^\/+/, '').split('/')[0] || '';
  }
}

/**
 * English-authored pages that live at the site root next to the Hebrew pages ("English alias pages",
 * see src/lib/enPages.js, plus the dedicated English routes of the same kind).
 *
 * Their main content is English, but until now their header/footer were server-rendered in Hebrew.
 * These pages are rendered with the English header/footer (NavbarEn / FooterEn) and an English
 * server-render language, and scripts/set-html-lang.js gives their static HTML lang="en" dir="ltr".
 *
 * NOT in GLOBAL_EN_SSR_SEGMENTS on purpose: that array is inlined into the <head> script of EVERY page
 * (layout.js), so changing it would change the <head> of every Hebrew page. This list is only read by
 * the components below (and, as text, by scripts/set-html-lang.js - keep it a plain array literal).
 */
export const EN_ALIAS_SEGMENTS = [
  'bot-whatsapp',
  'one-time-whatsapp-broadcast',
  'recurring-whatsapp-broadcast',
  'whatsapp-ai-bot',
  'whatsapp-ai-lead-bot',
  'whatsapp-appointment-booking',
  'whatsapp-automation',
  'whatsapp-automation-guide',
  'whatsapp-bot-builder',
  'whatsapp-broadcast',
  'whatsapp-business',
  'whatsapp-campaigns',
  'whatsapp-chatbot',
  'whatsapp-customer-service-bot',
  'whatsapp-invoices',
  'whatsapp-landing-page-leads',
  'whatsapp-lead-management',
  'whatsapp-marketing-reports',
  'whatsapp-newsletter',
  'whatsapp-sales-bot',
  'whatsapp-shared-inbox',
  'whatsapp-task-management',
  'whatsapp-telephony',
  'whatsapp-time-tracking',
];

/**
 * English-only campaign pages (dedicated English components). Same rule as the alias pages: English <html>, canonical on
 * gambot.app. Read by scripts/set-html-lang.js too - keep it a plain array literal.
 */
export const EN_CAMPAIGN_SEGMENTS = [
  'data-deletion', 'crm-for-business',
  'whatsapp-bot-campaign',
  'whatsapp-bot-types',
  'whatsapp-business-system',
  'whatsapp-marketing',
];

/** All non-empty, decoded path segments: "/privacy/en/" -> ["privacy", "en"]. */
export function pathSegments(path) {
  let p = path || '';
  try { p = decodeURIComponent(p); } catch { /* keep raw */ }
  return p.split(/[?#]/)[0].split('/').filter(Boolean);
}

/** True for an English blog post: /blog/<id>/<latin-slug>/ (the Hebrew post of the same id has a Hebrew slug). */
export function isEnglishBlogPath(path) {
  const segs = pathSegments(path);
  return segs.length === 3 && segs[0] === 'blog' && /^[\x21-\x7e]+$/.test(segs[2]);
}

/** True for the new English marketing site: /en and everything under /en/. */
export function isEnglishSitePath(path) {
  return pathSegments(path)[0] === 'en';
}

/**
 * True when the page must render the ENGLISH header and footer (NavbarEn / FooterEn):
 *   - the new English site (/en/**)
 *   - the English alias pages (EN_ALIAS_SEGMENTS)
 *   - English documents published as /<section>/en/ (privacy, terms, Muse ... - exactly two segments, the last being "en")
 * Everything else - every Hebrew page and the 8 MCP/API cluster segments - keeps the existing header/footer.
 */
export function isEnglishChromePath(path) {
  const segs = pathSegments(path);
  if (!segs.length) return false;
  if (segs[0] === 'en') return true;
  if (isEnglishBlogPath(path)) return true;
  if (EN_ALIAS_SEGMENTS.includes(segs[0])) return true;
  return segs.length === 2 && segs[1] === 'en';
}

/**
 * First path segments of the translated marketing site (Spanish, Portuguese, Arabic): /es/**, /pt/**, /ar/**.
 * Keep in sync with INTL_LANGS (src/lib/intlSite/langs.js) and scripts/set-html-lang.js.
 */
export const INTL_SEGMENTS = ['es', 'pt', 'ar'];

/** True for /es, /pt, /ar and everything under them (they get NavbarIntl / FooterIntl and their own <html lang/dir>). */
export function isIntlSitePath(path) {
  return INTL_SEGMENTS.includes(pathSegments(path)[0]);
}

export function isGlobalEnSsrPath(path) {
  // The translated pages server-render the shared widgets (cookie banner, WhatsApp widget ...) in English, not in the Hebrew default.
  return GLOBAL_EN_SSR_SEGMENTS.includes(firstPathSegment(path)) || EN_CAMPAIGN_SEGMENTS.includes(firstPathSegment(path)) || isEnglishChromePath(path) || isIntlSitePath(path);
}
