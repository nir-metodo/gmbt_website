// After `next build`: keep a copy of each public-link page under /__shell/ so the shareMeta function (functions/index.js)
// can serve the page with a document-specific <head> (link previews). Runs automatically as the "postbuild" npm script.
//
// Firebase Hosting serves an exact-match static file BEFORE any rewrite. /quote and /invoice are real exported pages
// (out/quote/index.html), so their rewrite to the function would never run. For those two the file is MOVED (not copied)
// to /__shell/, which leaves /quote and /invoice to the rewrite. /esig and /form are only ever reached through rewrites
// (/*/esignature/*/sign/* and /*/form/*/*), so they are just copied.
const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, '..', 'out');
const pages = {
  quote: { dir: 'quote', move: true },
  invoice: { dir: 'invoice', move: true },
  esig: { dir: 'esig', move: false },
  form: { dir: 'form', move: false },
};

fs.mkdirSync(path.join(out, '__shell'), { recursive: true });
for (const [name, { dir, move }] of Object.entries(pages)) {
  const src = path.join(out, dir, 'index.html');
  if (!fs.existsSync(src)) { console.warn(`[copy-shells] missing ${src}`); continue; }
  fs.copyFileSync(src, path.join(out, '__shell', `${name}.html`));
  if (move) fs.unlinkSync(src);
  console.log(`[copy-shells] ${dir}/index.html -> __shell/${name}.html${move ? ' (moved)' : ''}`);
}
