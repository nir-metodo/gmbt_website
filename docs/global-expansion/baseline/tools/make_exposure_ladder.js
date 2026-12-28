'use strict';
// Builds the `exposure_ladder` sheet of GSC_INDEXING_CHECKLIST.md section 4 as docs/global-expansion/geo/exposure_ladder.csv.
//
// What it fills (from files in the repo, no network): url, group, C (the page exists in code), P (it is live: present in baseline v2 =
// the live crawl of 2026-12-28), I (indexable: robots allows indexing and the canonical is the page itself), and - when a normalised
// Search Console "Pages" dump is given - the 6-month all-countries clicks / impressions / position.
// What it leaves empty on purpose (needs Search Console, only the owner can export it): G_verdict (URL Inspection), google_canonical,
// last_crawl, impr_28d per market (GB DE IN ZA AE SG US IL), exposed_in_markets, well_seen_in_markets, top_queries, render_ok, action.
//
//   node make_exposure_ladder.js [--gsc-norm <_gsc_norm.json>] [--out <file.csv>] [--stdout]
//
// A page is "exposed in market X" when it had >= 1 impression in the last 28 days in country X; "well seen" when its average position
// there is <= 10 with >= 10 impressions. Both are reported separately. Nothing is merged, redirected or removed because of this sheet.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const BASELINE = path.join(ROOT, 'docs', 'global-expansion', 'baseline', 'pages-baseline-v2-2026-12-28.json');
const REGISTRY = path.join(ROOT, 'src', 'lib', 'enSite', 'pages.json');

// GSC_INDEXING_CHECKLIST.md section 3 (the ~40 URLs of the ladder).
const A_EN_EXISTING = ['/bot-whatsapp/', '/crm-for-business/', '/one-time-whatsapp-broadcast/', '/recurring-whatsapp-broadcast/', '/whatsapp-ai-bot/', '/whatsapp-ai-lead-bot/', '/whatsapp-appointment-booking/', '/whatsapp-automation-guide/', '/whatsapp-automation/', '/whatsapp-bot-builder/', '/whatsapp-bot-campaign/', '/whatsapp-bot-types/', '/whatsapp-broadcast/', '/whatsapp-business-system/', '/whatsapp-business/', '/whatsapp-campaigns/', '/whatsapp-chatbot/', '/whatsapp-customer-service-bot/', '/whatsapp-invoices/', '/whatsapp-landing-page-leads/', '/whatsapp-lead-management/', '/whatsapp-marketing-reports/', '/whatsapp-marketing/', '/whatsapp-newsletter/', '/whatsapp-sales-bot/', '/whatsapp-shared-inbox/', '/whatsapp-task-management/', '/whatsapp-telephony/', '/whatsapp-time-tracking/', '/muse-whatsapp/en/'];
const MCP_PLATFORMS = ['claude', 'claude-code', 'chatgpt', 'cursor', 'codex', 'gemini', 'copilot-studio', 'vscode-copilot', 'windsurf', 'replit', 'lovable', 'base44', 'make', 'n8n', 'zapier', 'muse', 'manus', 'grok', 'perplexity', 'poke', 'town', 'instinct', 'openclaw'];
const API_SUBPAGES = ['analytics', 'automation', 'bulk-messaging', 'campaigns', 'scheduled-messages', 'webhooks'];
const B_MCP_API = ['/developers/', '/whatsapp-api-for-ai-agents/', '/whatsapp-api-for-developers/', '/whatsapp-api-vs-meta-cloud-api/', '/whatsapp-business-api/', '/whatsapp-cloud-api/', '/whatsapp-mcp/', '/whatsapp-mcp-vs-whatsapp-web/', '/whatsapp-mcp/agent-skill/']
  .concat(MCP_PLATFORMS.map((p) => `/whatsapp-mcp/${p}/`), API_SUBPAGES.map((p) => `/whatsapp-api/${p}/`));
const C_HE_CORE = ['/', '/PriceList/', '/about/', '/ContactUs/'];
const D_PUBLISHED_28_12 = ['/muse-whatsapp/', '/TermOfUse/en/', '/TermOfPayments/en/', '/one-time-broadcast-terms/en/'];
const MARKETS = ['GB', 'DE', 'IN', 'ZA', 'AE', 'SG', 'US', 'IL'];

const HEADER = ['url', 'group', 'C', 'P', 'I', 'G_verdict', 'google_canonical', 'last_crawl', 'impr_6m_all', 'clicks_6m_all', 'pos_6m_all']
  .concat(MARKETS.map((m) => `impr_28d_${m}`), ['exposed_in_markets', 'well_seen_in_markets', 'top_queries', 'render_ok', 'action']);

/** The baseline stores canonicals as paths ("/whatsapp-chatbot/"); accept absolute URLs too. Compared decoded, like the route keys. */
function canonicalPath(c) {
  let p = String(c || '');
  try { p = new URL(p, 'https://gambot.co.il').pathname; } catch { /* keep as written */ }
  try { p = decodeURIComponent(p); } catch { /* keep encoded */ }
  return p;
}

const cell = (v) => { const t = v === undefined || v === null ? '' : String(v); return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
const mark = (b) => (b ? 'yes' : 'no');

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--gsc-norm') o.gscNorm = argv[++i];
    else if (argv[i] === '--out') o.out = argv[++i];
    else if (argv[i] === '--stdout') o.stdout = true;
    else throw new Error(`unknown option ${argv[i]}`);
  }
  return o;
}

function build(opts) {
  const base = JSON.parse(fs.readFileSync(BASELINE, 'utf8'));
  const reg = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
  const gsc = new Map();
  if (opts.gscNorm) for (const r of JSON.parse(fs.readFileSync(opts.gscNorm, 'utf8'))) gsc.set(r.p, r);
  const regByPath = new Map(reg.pages.map((p) => [p.path, p]));

  const list = [];
  const seen = new Set();
  const add = (url, group) => { if (!seen.has(url)) { seen.add(url); list.push({ url, group }); } };
  A_EN_EXISTING.forEach((u) => add(u, 'A_english_existing'));
  B_MCP_API.forEach((u) => add(u, 'B_mcp_api_developers'));
  C_HE_CORE.forEach((u) => add(u, 'C_hebrew_core'));
  reg.pages.filter((p) => p.path.startsWith('/en/')).forEach((p) => add(p.path, 'D_phase1_new'));
  D_PUBLISHED_28_12.forEach((u) => add(u, 'D_published_2026-12-28'));

  const lines = [HEADER.join(',')];
  for (const { url, group } of list) {
    const page = base.pages[url];
    const r = regByPath.get(url);
    const code = !!page || !!(r && r.live);
    const live = !!page; // the baseline is the live crawl: a page in it answered 200 on 2026-12-28
    let indexable = false;
    if (page) indexable = !/noindex/i.test(page.robots || '') && (!page.canonical || canonicalPath(page.canonical) === url);
    else if (r) indexable = !!(r.live && r.indexable); // a planned page that is not in code yet is not indexable
    const g = gsc.get(url);
    const row = {
      url, group, C: mark(code), P: mark(live), I: mark(indexable),
      impr_6m_all: g ? g.impr : '', clicks_6m_all: g ? g.clk : '', pos_6m_all: g ? Math.round(g.pos * 10) / 10 : '',
    };
    lines.push(HEADER.map((h) => cell(row[h])).join(','));
  }
  return { text: lines.join('\r\n') + '\r\n', count: list.length };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const { text, count } = build(opts);
  if (opts.stdout) { process.stdout.write(text); return; }
  const out = path.resolve(opts.out || path.join(ROOT, 'docs', 'global-expansion', 'geo', 'exposure_ladder.csv'));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, text, 'utf8');
  console.log(`wrote ${path.relative(process.cwd(), out)} (${count} URLs). Fill G_verdict, the per-market impressions and action from Search Console.`);
}

if (require.main === module) main();
module.exports = { build, HEADER };
