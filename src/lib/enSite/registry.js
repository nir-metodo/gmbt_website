import data from './pages.json';
import { enMetadata, normalizeEnPath } from './site.js';
import { alternatesForEnPath } from '../intlSite/langs.js';

/**
 * Page registry of the English marketing site (/en/**). See pages.json for the meaning of each flag.
 * Plain functions only, so it can be used from server components, client components and (via the JSON file) Node scripts.
 */
export const EN_SITE_ORIGIN = data.origin;
export const EN_SITE_PAGES = data.pages;

export function getEnPage(path) {
  const p = normalizeEnPath(path);
  return EN_SITE_PAGES.find((page) => page.path === p) || null;
}

/** Linked from the header/footer, in the sitemap and served by the page (not redirected). */
export function isEnPageLive(path) {
  const page = getEnPage(path);
  return !!(page && page.live);
}

export function liveEnPages() {
  return EN_SITE_PAGES.filter((page) => page.live);
}

/** The Hebrew-site URL that corresponds to an English-site path (language switch); "/" when unknown. */
export function hebrewCounterpart(path) {
  const page = getEnPage(path);
  return (page && page.he) || '/';
}

/** Next.js metadata for a registered page: the registry decides indexability (indexable:false -> noindex). */
export function buildEnMetadata(path, fields) {
  const page = getEnPage(path);
  // Pages that also exist in es / pt / ar (home, pricing, about, contact) declare the full hreflang set (reciprocal with the translations).
  const languages = fields && fields.languages ? fields.languages : alternatesForEnPath(path);
  return enMetadata({ path, ...fields, languages, noindex: page ? page.indexable === false : false });
}
