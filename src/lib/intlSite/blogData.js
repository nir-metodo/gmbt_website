/**
 * The translated guides (es / pt / ar): the English guides listed in src/lib/enSite/blog.js, translated by
 * scripts/translate-blog-posts.mjs into src/lib/intlSite/blog/<lang>.json. Server-side only (the JSON files are large).
 * A translated guide lives at /<lang>/blog/<id>/<english-slug>/ and is paired (hreflang) with the English guide and the Hebrew one.
 */
import es from './blog/es.json';
import pt from './blog/pt.json';
import ar from './blog/ar.json';
import index from './blog/index.json';

const DATA = { es, pt, ar };

/** Ids of the guides that exist in every translated language. */
export const TRANSLATED_POST_IDS = index.ids.filter((id) => ['es', 'pt', 'ar'].every((l) => DATA[l][id]));

export function getIntlPost(lang, id) {
  const entry = DATA[lang] && DATA[lang][id];
  return entry && TRANSLATED_POST_IDS.includes(Number(id)) ? entry : null;
}
