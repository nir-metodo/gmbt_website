// Checks the translated copy (src/lib/intlSite/content/{es,pt,ar}.js): every language has exactly the same structure as Spanish
// (same keys, same array lengths), no empty strings, and every {token} is one the renderers fill.
// Run:  node --experimental-default-type=module scripts/check-intl-content.mjs
import es from '../src/lib/intlSite/content/es.js';
import pt from '../src/lib/intlSite/content/pt.js';
import ar from '../src/lib/intlSite/content/ar.js';
import { INCLUDED_ROWS, USD_PLANS } from '../src/lib/pricing/usdPlans.js';

const KNOWN = new Set(['price', 'from', 'sim', 'plans', 'trialTerms', 'metaFees', 'numberNote', 'common', 'email', 'n', 'amt', 'api', 'mcp', 'linkedin']);
const langs = { es, pt, ar };
const problems = [];

function walk(a, b, path, lang) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) { problems.push(`${lang}: ${path} should be an array of ${a.length}`); return; }
    a.forEach((x, i) => walk(x, b[i], `${path}[${i}]`, lang));
  } else if (a && typeof a === 'object') {
    if (!b || typeof b !== 'object') { problems.push(`${lang}: ${path} missing`); return; }
    for (const k of Object.keys(a)) { if (!(k in b)) problems.push(`${lang}: ${path}.${k} missing`); else walk(a[k], b[k], `${path}.${k}`, lang); }
    for (const k of Object.keys(b)) if (!(k in a)) problems.push(`${lang}: ${path}.${k} is extra`);
  } else if (typeof a === 'string') {
    if (typeof b !== 'string' || !b.trim()) problems.push(`${lang}: ${path} empty`);
  }
}
function tokens(v, path, lang) {
  if (typeof v === 'string') { for (const m of v.matchAll(/\{(\w+)\}/g)) if (!KNOWN.has(m[1])) problems.push(`${lang}: ${path} unknown token {${m[1]}}`); }
  else if (Array.isArray(v)) v.forEach((x, i) => tokens(x, `${path}[${i}]`, lang));
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) tokens(v[k], `${path}.${k}`, lang);
}
for (const [lang, c] of Object.entries(langs)) {
  if (lang !== 'es') walk(es, c, '', lang);
  tokens(c, '', lang);
  if (c.pricing.rowLabels.length !== INCLUDED_ROWS.length) problems.push(`${lang}: rowLabels must have ${INCLUDED_ROWS.length} entries`);
  for (const p of USD_PLANS) if (!c.pricing.forWho[p.id]) problems.push(`${lang}: pricing.forWho.${p.id} missing`);
  if (c.pricing.support.length !== 3) problems.push(`${lang}: pricing.support needs 3 entries`);
  if (/₪|ש"ח/.test(JSON.stringify(c))) problems.push(`${lang}: contains a shekel amount`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('intl content OK: es / pt / ar have the same structure, no empty strings, all tokens known');
