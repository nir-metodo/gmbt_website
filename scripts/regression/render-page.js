'use strict';
// Prints what one English page renders to (no build needed): the metadata and the page text in reading order, for proofreading.
//   node scripts/regression/render-page.js /en/compare/wati-alternative/ [--draft] [--html] [--lang en|he]
// --draft reads the page from src/app/en/_drafts/ (built but not yet published); --html prints the markup instead of the text;
// --lang renders a bilingual page in that language (default: what useLanguage() falls back to without a provider = Hebrew).
const { renderPage } = require('./lib/render');
const { decodeEntities } = require('./lib/html');
const { parseArgs } = require('./lib/util');

function toText(html) {
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const noScript = main.replace(/<script[\s\S]*?<\/script>/gi, '');
  const lines = noScript
    .replace(/<\/(p|li|h[1-6]|tr|div|section|header|summary|caption|ol|ul|table)>/gi, '$&\n')
    .replace(/<\/(td|th)>/gi, ' | ')
    .replace(/<[^>]+>/g, '')
    .split('\n')
    .map((l) => decodeEntities(l).replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  return lines.join('\n');
}

async function main() {
  const args = parseArgs();
  // "--draft /en/x/" would be read as draft=/en/x/ by the flag parser: accept both orders
  const target = (args._ && args._[0]) || (typeof args.draft === 'string' ? args.draft : null) || (typeof args.html === 'string' ? args.html : null);
  if (!target) { console.error('usage: node scripts/regression/render-page.js /en/<page>/ [--draft] [--html]'); process.exit(2); }
  const opts = {};
  if (args.draft) opts.draft = true;
  if (typeof args.lang === 'string') opts.lang = args.lang;
  const out = await renderPage(target, Object.keys(opts).length ? opts : undefined);
  if (!out.html) { console.error(`cannot render ${target}: ${out.warnings.join('; ')}`); process.exit(1); }
  const md = out.metadata || {};
  console.log(`title:       ${md.title && (md.title.absolute || md.title)}`);
  console.log(`description: ${md.description}`);
  console.log(`canonical:   ${md.alternates && md.alternates.canonical}`);
  console.log(`warnings:    ${out.warnings.length}`);
  console.log('');
  console.log(args.html ? out.html : toText(out.html));
}

main().catch((e) => { console.error(e); process.exit(2); });
