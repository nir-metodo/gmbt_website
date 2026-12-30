/**
 * Inline translation of the sign-up wizard (and any other component that only knows he/en) into es / pt / ar.
 *
 * The wizard keeps its Hebrew/English logic exactly as it was: Hebrew visitors get Hebrew, everybody else the English text.
 * The English text is wrapped in trInline('English text'); when the visitor chose Spanish, Portuguese or Arabic
 * (LanguageContext.uiLang, set from ?ui=es|pt|ar) the English text is looked up in inline.<lang>.json and replaced.
 * No uiLang, or a missing entry -> the English text itself, so Hebrew and English are never affected.
 *
 * Placeholders: trInline('Your plan is now {0}', [plan]) - {0}, {1} ... are replaced after the lookup.
 */
import es from './inline.es.json';
import pt from './inline.pt.json';
import ar from './inline.ar.json';

const DICTS = { es, pt, ar };
export const UI_LANGS = Object.keys(DICTS);

let current = null;

export function setInlineLang(lang) {
  current = lang && DICTS[lang] ? lang : null;
}

export function getInlineLang() {
  return current;
}

/** True while the UI is Hebrew/English (no translated UI language selected). `isRTL && isHebrewUi()` = "Hebrew". */
export function isHebrewUi() {
  return current === null;
}

export function trInline(en, args) {
  let out = en;
  if (current) {
    const hit = DICTS[current][en];
    if (typeof hit === 'string' && hit) out = hit;
  }
  if (args) out = out.replace(/\{(\d+)\}/g, (m, i) => (args[i] !== undefined ? String(args[i]) : m));
  return out;
}

/** Translation of an English string into a given language, independent of the current one (components outside the wizard, e.g. the cookie banner). */
export function trFor(lang, en) {
  const hit = lang && DICTS[lang] ? DICTS[lang][en] : null;
  return typeof hit === 'string' && hit ? hit : en;
}
