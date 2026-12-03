/**
 * shareMeta - link previews for the public links the system sends (quote / invoice / document to sign / form).
 *
 * WhatsApp / SMS / e-mail crawlers do not run JavaScript, so they only see the static <head> of the exported
 * Next.js page. This function answers those URLs instead of the static file: it takes the page's own HTML (a copy
 * of the exported page kept at /__shell/<name>, see scripts/copy-shells.js), asks the backend (GetShareMeta) for the
 * business name / logo / recipient and writes them into og:title, og:description and og:image. People get exactly
 * the same page as before; only the head differs.
 *
 * It must NEVER break the link: on any failure (backend slow / down / unknown id) the page is served unchanged.
 * See SHARE_PREVIEW.md for how to activate it.
 */
const { onRequest } = require('firebase-functions/v2/https');

const API = 'https://gambot.azurewebsites.net/api/Webhooks';
// The shells are static hosting files; fetched from the project's own default domain.
const SHELL_ORIGIN = 'https://gambot-a383d.web.app';
const SHELL_PATH = { quote: '/__shell/quote', invoice: '/__shell/invoice', esign: '/__shell/esig', form: '/__shell/form' };

const shellCache = {}; // kind -> { html, at }
const SHELL_TTL_MS = 5 * 60 * 1000;

const FALLBACK_IMAGE = 'https://gambot.co.il/android-chrome-512x512.png';

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Which public link is this, and which ids does the backend need? */
function parseRequest(req) {
  const path = (req.path || '').replace(/\/+$/, '');
  const q = req.query || {};
  const lang = String(q.lang || 'he').toLowerCase() === 'en' ? 'en' : 'he';
  if (path === '/quote' && q.org && q.id) return { kind: 'quote', org: q.org, id: q.id, lang };
  if (path === '/invoice' && q.org && q.id) return { kind: 'invoice', org: q.org, id: q.id, lang };
  let m = path.match(/^\/([^/]+)\/esignature\/([^/]+)\/sign\/([^/]+)$/);
  if (m) return { kind: 'esign', org: decodeURIComponent(m[1]), id: m[2], token: m[3], lang };
  m = path.match(/^\/([^/]+)\/form\/([^/]+)\/([^/]+)$/);
  if (m) return { kind: 'form', org: decodeURIComponent(m[1]), id: m[2], token: m[3], lang };
  return null;
}

async function getShell(kind) {
  const hit = shellCache[kind];
  if (hit && Date.now() - hit.at < SHELL_TTL_MS) return hit.html;
  const r = await fetch(SHELL_ORIGIN + SHELL_PATH[kind], { redirect: 'follow' });
  if (!r.ok) throw new Error('shell ' + r.status);
  const html = await r.text();
  shellCache[kind] = { html, at: Date.now() };
  return html;
}

async function getMeta(p) {
  const qs = new URLSearchParams({ org: p.org, kind: p.kind, id: p.id, lang: p.lang });
  if (p.token) qs.set('token', p.token);
  const r = await fetch(`${API}/GetShareMeta?${qs}`, { signal: AbortSignal.timeout(3000) });
  if (!r.ok) return null;
  const j = await r.json();
  return j && j.success ? j : null;
}

/** Replace the page's title / description / og / twitter tags with the document-specific ones. */
function injectHead(html, meta, url) {
  const stripped = html
    .replace(/<title[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]*|twitter:[^"]*)"[^>]*>/gi, '');
  // No business logo: Gambot's own mark at 512px - without an og:image WhatsApp falls back to the tiny favicon, which looks blurry.
  const image = meta.image || FALLBACK_IMAGE;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(meta.siteName || 'Gambot')}">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(image)}">`,
    `<meta name="twitter:card" content="summary">`,
    `<meta name="twitter:title" content="${esc(meta.title)}">`,
    `<meta name="twitter:description" content="${esc(meta.description)}">`,
    `<meta name="twitter:image" content="${esc(image)}">`,
  ].filter(Boolean).join('');
  return stripped.replace(/<\/head>/i, tags + '</head>');
}

exports.shareMeta = onRequest({ region: 'europe-west1', memory: '256MiB', timeoutSeconds: 15, maxInstances: 20 }, async (req, res) => {
  const p = parseRequest(req);
  if (!p) { res.status(404).send('Not found'); return; }

  let html;
  try {
    html = await getShell(p.kind);
  } catch (e) {
    // The page copy lives on this project's own static hosting, so this means hosting is down / the copy was not deployed
    // (scripts/copy-shells.js did not run). A redirect would break the esign / form pages (they read the URL path), so just retry later.
    res.status(503).set('Retry-After', '30').send('Temporarily unavailable');
    return;
  }

  try {
    const meta = await getMeta(p);
    if (meta && meta.title) html = injectHead(html, meta, `https://${req.hostname}${req.originalUrl || req.url}`);
  } catch (e) {
    // keep the page as it is
  }

  res.set('Content-Type', 'text/html; charset=utf-8');
  res.set('Cache-Control', 'public, max-age=0, s-maxage=300');
  res.status(200).send(html);
});
