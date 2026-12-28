// Re-formats public/sitemap-pages.xml: uniform indentation, grouped by topic with a comment per group, sorted by priority.
// It never adds or removes a URL (it verifies the count before writing). URLs that are not in a group below
// land in the last "Other" group, so a new page is never lost — just add its path to the right group here.
// Usage: node scripts/format-sitemap.js [--check]
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'public', 'sitemap-pages.xml');
const src = fs.readFileSync(file, 'utf8');
const blocks = src.replace(/<!--[\s\S]*?-->/g, '').match(/<url>[\s\S]*?<\/url>/g) || [];

const GROUPS = [
  { title: 'Home, about & contact | דף הבית, אודות ויצירת קשר', paths: ['/', '/about', '/אודות', '/ContactUs'] },
  { title: 'WhatsApp Business overview | וואטסאפ עסקי', paths: ['/וואטסאפ-עסקי', '/מערכת-וואטסאפ-לעסקים', '/whatsapp-business', '/whatsapp-business-system'] },
  { title: 'Bots & AI | בוטים ובינה מלאכותית', paths: [
    '/בוט-וואטסאפ', '/בוט-ai-וואטסאפ', '/צאטבוט-וואטסאפ', '/בוט-לידים-וואטסאפ', '/בוט-שירות-לקוחות-וואטסאפ', '/בוט-מכירות-וואטסאפ',
    '/סוגי-בוט-וואטסאפ', '/יצירת-בוטים-וואטסאפ', '/מדריך-בוט-לוואטסאפ-לעסק', '/אוטומציה-בוואטסאפ', '/מערכת-אוטומציה-וואטסאפ', '/זימון-תורים-וואטסאפ',
    '/bot-whatsapp', '/whatsapp-chatbot', '/whatsapp-automation', '/whatsapp-bot-campaign', '/whatsapp-bot-types', '/bot-builder',
    '/whatsapp-ai-bot', '/whatsapp-ai-lead-bot', '/whatsapp-automation-guide', '/whatsapp-bot-builder', '/whatsapp-appointment-booking',
    '/whatsapp-customer-service-bot', '/whatsapp-sales-bot'] },
  { title: 'Broadcasts & campaigns | דיוור וקמפיינים', paths: [
    '/דיוור-בוואטסאפ', '/דיוור-חד-פעמי', '/דיוור-קבוע-בוואטסאפ', '/קמפיינים-בוואטסאפ', '/שיווק-בוואטסאפ', '/מערכת-שיווק-בוואטסאפ', '/שיווק-בוואטסאפ-לעסקים',
    '/מערכת-דיוור-וואטסאפ', '/one-time-broadcast', '/one-time-whatsapp-broadcast', '/recurring-whatsapp-broadcast', '/whatsapp-marketing',
    '/whatsapp-broadcast', '/whatsapp-campaigns', '/whatsapp-newsletter', '/whatsapp-marketing-reports'] },
  { title: 'CRM & business management | CRM וניהול העסק', paths: [
    '/וואטסאפ-crm', '/crm-לעסקים', '/ניהול-לידים', '/דפי-נחיתה-לידים', '/הצעות-מחיר', '/חתימה-דיגיטלית', '/חשבוניות-דיגיטליות', '/ניהול-משימות',
    '/דיווח-שעות-עובדים', '/טלפוניה-וואטסאפ', '/ניהול-מדיה', '/crm-for-business', '/whatsapp-shared-inbox', '/whatsapp-task-management',
    '/whatsapp-invoices', '/whatsapp-time-tracking', '/whatsapp-telephony', '/whatsapp-lead-management', '/whatsapp-landing-page-leads', '/multi-number-whatsapp'] },
  { title: 'API & developers | API ומפתחים', paths: [
    '/whatsapp-api-for-ai-agents', '/whatsapp-api-for-developers', '/whatsapp-business-api', '/whatsapp-cloud-api', '/whatsapp-mcp-vs-whatsapp-web',
    '/whatsapp-api-vs-meta-cloud-api', '/whatsapp-api-pricing'] },
  { title: 'AI agents & MCP | סוכני AI ו-MCP', paths: ['/muse-whatsapp', '/muse-whatsapp/en'] },
  { title: 'Industries | ענפים', paths: ['/וואטסאפ-לסוכני-ביטוח', '/וואטסאפ-לבתי-ספר', '/וואטסאפ-לחנויות-אונליין'] },
  { title: 'Pricing & onboarding | מחירים וקליטה', paths: [
    '/PriceList', '/PriceList/WhatsAppMessagingPricingBlog', '/PriceList/MetaPricing', '/PriceList/OnboardingServices', '/OnboardingProcess'] },
  { title: 'Legal & accessibility | משפטי ונגישות', paths: [
    '/accessibility', '/privacy', '/privacy/en', '/TermOfUse', '/TermOfUse/en', '/TermOfPayments', '/TermOfPayments/en',
    '/one-time-broadcast-terms', '/one-time-broadcast-terms/en', '/data-deletion'] },
];

const norm = (loc) => decodeURI(loc.replace('https://gambot.co.il', '')).replace(/\/+$/, '') || '/';
const parse = (b, i) => ({
  i,
  loc: b.match(/<loc>([^<]+)<\/loc>/)[1],
  links: b.match(/<xhtml:link [^>]*\/>/g) || [],
  lastmod: (b.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1],
  changefreq: (b.match(/<changefreq>([^<]+)<\/changefreq>/) || [])[1],
  priority: (b.match(/<priority>([^<]+)<\/priority>/) || [])[1],
});

const entries = blocks.map(parse);
const placed = new Set();
const out = [];
const render = (e) => {
  const lines = ['  <url>', `    <loc>${e.loc}</loc>`];
  e.links.forEach((l) => lines.push('    ' + l));
  if (e.lastmod) lines.push(`    <lastmod>${e.lastmod}</lastmod>`);
  if (e.changefreq) lines.push(`    <changefreq>${e.changefreq}</changefreq>`);
  if (e.priority) lines.push(`    <priority>${Number(e.priority).toFixed(2)}</priority>`);
  lines.push('  </url>');
  return lines.join('\n');
};

const section = (title, list) => {
  if (!list.length) return;
  out.push(`  <!-- ===== ${title} (${list.length}) ===== -->`);
  list.sort((a, b) => Number(b.priority || 0) - Number(a.priority || 0) || a.i - b.i);
  list.forEach((e) => out.push(render(e)));
  out.push('');
};

GROUPS.forEach((g) => {
  const list = [];
  g.paths.forEach((p) => {
    const e = entries.find((x) => norm(x.loc) === p);
    if (e && !placed.has(e)) { placed.add(e); list.push(e); }
  });
  section(g.title, list);
});
section('Other | אחר', entries.filter((e) => !placed.has(e)));

if (blocks.length !== entries.length || out.filter((l) => l.startsWith('  <url>')).length !== entries.length) {
  throw new Error('URL count changed — aborting');
}

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n\n' +
  out.join('\n').replace(/\n+$/, '') + '\n</urlset>\n';

const other = entries.filter((e) => !placed.has(e)).map((e) => norm(e.loc));
console.log('urls:', entries.length, ' ungrouped ("Other"):', other.length, other.join(', '));
if (!process.argv.includes('--check')) { fs.writeFileSync(file, xml, 'utf8'); console.log('written', file); }
