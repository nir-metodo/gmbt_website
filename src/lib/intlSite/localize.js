/**
 * Server-side localizer of the English marketing pages for /es/**, /pt/** and /ar/**.
 *
 * The English page components (src/components/English*) stay exactly as they are - they are the single source of the content and of the
 * facts (prices, limits, dates). A translated page renders the SAME component and then walks the element tree it returned:
 *   - every string (text, attribute, JSON-LD value, table cell ...) is looked up, as the exact English sentence, in
 *     src/lib/intlSite/pages/<lang>.json; a string that is not in the dictionary (a URL, a class name, a number) is left as it is;
 *   - function components (the shared building blocks) are expanded so their built-in texts ("Breadcrumb", "Learn more") are translated too;
 *   - links and JSON-LD URLs that point to a translated /en/ page are pointed to the same page in this language;
 *   - the page wrapper gets this language and direction, and the language-aware page-view event.
 * An English sentence that changed (for example a fact that now has another value) is simply not found any more: the page then shows the
 * English sentence instead of a stale translation, and the build log lists it ("[intl-i18n] untranslated ...") so it can be translated.
 *
 * Server components only (it reads the dictionaries and expands components); never import it from a client component.
 */
import React from 'react';
import { INTL_LANGS, INTL_PAGES, INTL_SOLUTION_SLUGS } from './langs.js';
import { EN_PAGES } from '../enPages.js';
import { TRANSLATED_POST_IDS } from './blogData.js';
import es from './pages/es.json';
import pt from './pages/pt.json';
import ar from './pages/ar.json';
import { EnPage, JsonLd } from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { IntlPageView } from '@/components/IntlSite/IntlClient';

const DICTS = { es, pt, ar };

const EN_PATH = /^(https:\/\/gambot\.co\.il)?\/en\/(?:([a-z0-9-]+)\/)?([#?].*)?$/;

/** "/en/pricing/" -> "/es/pricing/" (also absolute URLs and #anchors) when that page is translated; anything else is returned unchanged. */
const POST_PATH = /^(https:\/\/gambot\.co\.il)?\/blog\/(\d+)\/([^/#?]+)\/([#?].*)?$/;

// root-level links of the Hebrew / English site that have a translated counterpart: solution pages (English or Hebrew slug), contact / demo, pricing
const ROOT_PATH = /^(https:\/\/gambot\.co\.il)?\/([^/?#]+)\/?([#?].*)?$/;
const HE_TO_EN = Object.fromEntries(Object.entries(EN_PAGES).map(([en, p]) => [p.heSlug, en]));
const ROOT_ALIASES = { ContactUs: 'contact', demo: 'contact', PriceList: 'pricing', pricing: 'pricing' };
// hand-made / machine-made links to the localized pricing page of the old drafts ("/es/precios/")
const BROKEN_LOCALIZED = /^(https:\/\/gambot\.app)?\/(es|pt|ar)\/(precios|precos|preços|الأسعار)\/?([#?].*)?$/;

export function localizePath(lang, value) {
  const broken = BROKEN_LOCALIZED.exec(value);
  if (broken) return `${broken[1] || ''}/${broken[2]}/pricing/${broken[4] || ''}`;
  if (/^\/OnboardingProcess\/?$/.test(value)) return `/OnboardingProcess/?lang=en&market=intl&ui=${lang}`;
  if (/^(https:\/\/gambot\.co\.il)?\/PriceList\/(MetaPricing|WhatsAppMessagingPricingBlog)\/?$/.test(value)) return `/${lang}/whatsapp-api-pricing/`;
  const root = ROOT_PATH.exec(value);
  if (root) {
    let seg = root[2];
    try { seg = decodeURIComponent(seg); } catch (e) { /* keep */ }
    const slug = HE_TO_EN[seg] || seg;
    if (INTL_SOLUTION_SLUGS.includes(slug)) return `/${lang}/${slug}/${root[3] || ''}`;
    if (ROOT_ALIASES[seg]) return `/${lang}/${ROOT_ALIASES[seg]}/${root[3] || ''}`;
  }
  // an English guide that has a translation: /blog/<id>/<slug>/ -> /<lang>/blog/<id>/<slug>/
  const post = POST_PATH.exec(value);
  if (post) return TRANSLATED_POST_IDS.includes(Number(post[2])) ? `${post[1] || ''}/${lang}/blog/${post[2]}/${post[3]}/${post[4] || ''}` : value;
  const m = EN_PATH.exec(value);
  if (!m) return value;
  const slug = m[2] || 'home';
  if (!INTL_PAGES.includes(slug)) return value;
  return `${m[1] || ''}/${lang}/${slug === 'home' ? '' : `${slug}/`}${m[3] || ''}`;
}

// Text that should have been translated: it has a space between letters (a sentence) or is one capitalised word. Class names (hashed CSS modules) never match.
const LOOKS_LIKE_PROSE = (s) => !s.includes('__') && ((/[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(s) && !/^(https?:|\/|[\w.-]+@)/.test(s)) || /^[A-Z][a-z]{2,}$/.test(s));

// Product / brand names, schema.org types and rel values that are intentionally never translated.
const NEVER_TRANSLATED = new Set([
  'Gambot', 'Question', 'Answer', 'noopener noreferrer', 'WhatsApp Coexistence', 'WhatsApp API', 'Meta Verified', 'Meta Business Agent',
  'Google Workspace', 'Gmail, Calendar, Sheets and Drive', 'Google Ads', 'Facebook and Instagram Lead Ads', 'TikTok Lead Ads', 'Shopify',
  'Claude Desktop', 'Grok', 'Perplexity', 'Meta Muse', 'Manus', 'Instinct', 'Poke', 'Town', 'Claude Code', 'Cursor', 'OpenAI Codex', 'Gemini CLI',
  'VS Code and GitHub Copilot', 'Windsurf', 'Replit', 'Lovable', 'Gambot Agent Skill', 'Make', 'Zapier', 'Microsoft Copilot Studio',
]);

const missing = new Set();
function noteMissing(lang, s) {
  if (NEVER_TRANSLATED.has(s) || !LOOKS_LIKE_PROSE(s)) return;
  const key = `${lang}\u0000${s}`;
  if (missing.has(key)) return;
  missing.add(key);
  if (process.env.INTL_RECORD) {
    try {
      // eslint-disable-next-line global-require, @typescript-eslint/no-var-requires
      require('fs').appendFileSync('.intl-missing.jsonl', `${JSON.stringify({ lang, s })}\n`);
    } catch (e) { /* recorder is a dev aid only */ }
  } else {
    console.warn(`[intl-i18n] untranslated (${lang}): ${s.length > 110 ? `${s.slice(0, 110)}...` : s}`);
  }
}

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const DATE = new RegExp(`^(\\d{1,2}) (${MONTHS.map((m) => m[0].toUpperCase() + m.slice(1)).join('|')}) (\\d{4})$`);

export function tr(lang, s) {
  if (typeof s !== 'string' || s.length === 0) return s;
  const dict = DICTS[lang];
  if (!dict) return s;
  const hit = dict[s];
  if (typeof hit === 'string' && hit) return hit;
  const t = s.trim();
  if (t !== s && t) {
    const h2 = dict[t];
    if (typeof h2 === 'string' && h2) return s.slice(0, s.indexOf(t)) + h2 + s.slice(s.indexOf(t) + t.length);
  }
  const path = localizePath(lang, s);
  if (path !== s) return path;
  const date = DATE.exec(t);
  if (date) {
    // "1 July 2025" -> "1 de julio de 2025" / "1 de julho de 2025" / "1 يوليو 2025" (Latin digits, like the rest of the page)
    const month = MONTHS.indexOf(date[2].toLowerCase());
    const locale = lang === 'ar' ? 'ar-u-nu-latn' : lang;
    return s.replace(t, new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(+date[3], month, +date[1]))));
  }
  noteMissing(lang, s);
  return s;
}

const isPlain = (o) => o && typeof o === 'object' && (Object.getPrototypeOf(o) === Object.prototype || Object.getPrototypeOf(o) === null);
const isClientRef = (type) => typeof type === 'function' && type.$$typeof !== undefined;

function localizeValue(lang, v, ctx) {
  if (typeof v === 'string') return tr(lang, v);
  if (Array.isArray(v)) return v.map((x) => localizeValue(lang, x, ctx));
  if (React.isValidElement(v)) return localizeElement(lang, v, ctx);
  if (isPlain(v)) {
    const out = {};
    for (const k of Object.keys(v)) {
      if (k === 'dangerouslySetInnerHTML' || k === 'style') out[k] = v[k];
      else if (k === 'inLanguage' && v[k] === 'en') out[k] = lang;
      else out[k] = localizeValue(lang, v[k], ctx);
    }
    return out;
  }
  return v;
}

function localizeElement(lang, el, ctx) {
  let { type } = el;
  let props = el.props || {};

  // the page wrapper: this language + direction, and the language-aware page view (instead of the English one)
  if (type === EnPage) {
    props = {
      ...props,
      lang,
      dir: INTL_LANGS[lang].dir,
      skipPageView: true,
      children: [React.createElement(IntlPageView, { key: 'intl-page-view', lang, page: ctx.page }), props.children],
    };
  }
  // JSON-LD is serialised inside the component, so its data is localized before the component runs
  if (type === JsonLd) props = { ...props, data: localizeValue(lang, props.data, ctx) };
  // call-to-action buttons that have a built-in label
  if ((type === SignupCta) && (props.children === undefined || props.children === null)) props = { ...props, children: 'Start free trial' };

  // shared building blocks (plain function components) are expanded with their ORIGINAL props and the result is localized once, so the texts
  // built into them are translated as well and nothing is translated twice
  if (typeof type === 'function' && !isClientRef(type) && !(type.prototype && type.prototype.isReactComponent)) {
    try {
      const out = type(props);
      if (out && typeof out.then !== 'function') {
        const done = localizeValue(lang, out, ctx);
        if (el.key !== null && el.key !== undefined) {
          return React.isValidElement(done)
            ? React.cloneElement(done, { key: el.key })
            : React.createElement(React.Fragment, { key: el.key }, done);
        }
        return done;
      }
    } catch (e) { /* a component that needs React hooks / context is left to React */ }
  }

  // DOM elements, client components and anything that was not expanded: their props are localized
  const nextProps = {};
  for (const k of Object.keys(props)) {
    if (k === 'dangerouslySetInnerHTML' || k === 'style' || k === 'className') nextProps[k] = props[k];
    else nextProps[k] = localizeValue(lang, props[k], ctx);
  }
  return React.cloneElement(el, nextProps);
}

/** Localizes the element tree returned by an English page component. */
export function localizeTree(lang, tree, ctx = {}) {
  return localizeValue(lang, tree, ctx);
}
