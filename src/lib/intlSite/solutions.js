/**
 * The translated solution pages: /es/<slug>/, /pt/<slug>/, /ar/<slug>/ for every English solution page of the registry (src/lib/enPages.js,
 * e.g. /whatsapp-shared-inbox/). Isomorphic and pure (no React, no JSON imports) so the build routes AND scripts/translate-solution-pages.mjs share it.
 *
 * The English content (src/lib/solutionContent.js) stays the single source: a translation is a dictionary { "<English text>": "<translation>" }
 * (src/lib/intlSite/solutions/<lang>.json, machine translated by the script). A text that has no entry (the English changed) falls back to the English.
 */
import { SOLUTIONS } from '../solutionContent.js';
import { EN_PAGES, withEnRelated } from '../enPages.js';
import { SOLUTION_UI_STRINGS } from './solutionUi.js';

/** Object keys whose string values are data, not text. */
const DATA_KEYS = new Set(['id', 'href', 'icon', 'videoId', 'url', 'src', 'demo', 'key', 'type']);

const HE_TO_EN_SLUG = Object.fromEntries(Object.entries(EN_PAGES).map(([en, p]) => [p.heSlug, en]));

/** The English content object of a page (flat), with its related-solutions list. */
export function englishContentOf(slug) {
  const p = EN_PAGES[slug];
  const c = withEnRelated(SOLUTIONS[p.solutionKey], slug);
  return c.he && c.en ? c.en : c;
}

function walk(v, fn, key) {
  if (typeof v === 'string') return fn(v, key);
  if (Array.isArray(v)) return v.map((x) => walk(x, fn, key));
  if (v && typeof v === 'object') {
    const out = {};
    for (const k of Object.keys(v)) out[k] = DATA_KEYS.has(k) ? v[k] : walk(v[k], fn, k);
    return out;
  }
  return v;
}

const HAS_TEXT = (s) => /[A-Za-z]{2}/.test(s) && !/^(https?:|\/)/.test(s);

/** Every English text that a translated solution page needs, in a stable order. */
export function solutionStrings() {
  const set = new Set(SOLUTION_UI_STRINGS);
  for (const slug of Object.keys(EN_PAGES)) {
    const p = EN_PAGES[slug];
    [p.title, p.description, p.keywords, p.label].forEach((s) => s && set.add(s));
    walk(englishContentOf(slug), (s) => { if (HAS_TEXT(s)) set.add(s); return s; });
  }
  return [...set];
}

/** A link of the English content -> the same page in `lang` (English slug or Hebrew slug of a solution page, /PriceList/); otherwise unchanged. */
export function localizeSolutionHref(lang, href) {
  const m = /^\/([^/?#]+)\/?([?#].*)?$/.exec(href || '');
  if (!m) return href;
  let slug = decodeURIComponent(m[1]);
  if (HE_TO_EN_SLUG[slug]) slug = HE_TO_EN_SLUG[slug];
  if (EN_PAGES[slug]) return `/${lang}/${slug}/${m[2] || ''}`;
  if (slug === 'PriceList') return `/${lang}/pricing/`;
  return href;
}

/** The content of one solution page in `lang`, ready for <LandingPageContent content=... forceLang="en" intl=... />. */
export function buildIntlContent(lang, slug, dict) {
  const t = (s) => (HAS_TEXT(s) && dict[s]) || s;
  const content = walk(englishContentOf(slug), (s) => t(s));
  const fixLinks = (o) => {
    if (Array.isArray(o)) return o.map(fixLinks);
    if (o && typeof o === 'object') {
      const out = {};
      for (const k of Object.keys(o)) out[k] = k === 'href' && typeof o[k] === 'string' ? localizeSolutionHref(lang, o[k]) : fixLinks(o[k]);
      return out;
    }
    return o;
  };
  return fixLinks(content);
}

export function buildIntlUi(dict) {
  return Object.fromEntries(SOLUTION_UI_STRINGS.map((s) => [s, dict[s] || s]));
}

export function intlSolutionMeta(slug, dict) {
  const p = EN_PAGES[slug];
  const t = (s) => (s && dict[s]) || s;
  return { title: t(p.title), description: t(p.description), keywords: t(p.keywords) };
}

export const SOLUTION_SLUGS = Object.keys(EN_PAGES);
