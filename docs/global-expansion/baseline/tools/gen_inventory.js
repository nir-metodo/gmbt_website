'use strict';
// Builds GLOBAL_URL_INVENTORY.md (14 columns per URL) + prints aggregate stats used by the other documents.
const fs = require('fs');
const hdec = (s) => (typeof s === 'string' ? s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>') : s);
const inv = require('./inventory_out.json').map((x) => ({ ...x, title: hdec(x.title), description: hdec(x.description), h1: (x.h1 || []).map(hdec) }));
const live = require('./live_crawl.json');
const BASE = 'https://gambot.co.il';
const byRoute = Object.fromEntries(inv.map((x) => [x.route, x]));
const liveByRoute = {};
for (const u of Object.values(live.urls)) { try { liveByRoute[decodeURIComponent(new URL(encodeURI(u.url)).pathname)] = u; } catch { /* ignore */ } }
// Optional GSC input (T0 export, Performance > Pages, all countries, last 6 months), slash-normalised per route by gsc_pages_norm.js.
// When present, the "G" rung is filled with real exposure (impressions) instead of "?".
let gscByRoute = null;
try { gscByRoute = new Map(JSON.parse(fs.readFileSync('C:/temp/global_audit/gsc/_gsc_norm.json', 'utf8')).map((v) => [v.p, v])); } catch { gscByRoute = null; }
// Routes first published on 2026-12-28 05:43 GMT, i.e. AFTER the GSC window ended (2026-12-26): their G is "⏳" (not yet measurable), not "✗0".
const PUBLISHED_AFTER_GSC = new Set(['/muse-whatsapp/', '/muse-whatsapp/en/', '/TermOfUse/en/', '/TermOfPayments/en/', '/one-time-broadcast-terms/en/']);
const nonAscii = (s) => /[^\x00-\x7F]/.test(s);
const toRoute = (href) => { try { return decodeURIComponent(new URL(href, BASE).pathname); } catch { return href; } };
const normLink = (l) => { let u = l.split('#')[0]; const q = u.indexOf('?'); if (q >= 0) u = u.slice(0, q); if (!u.endsWith('/')) u += '/'; return u; };
const esc = (s) => String(s == null ? '' : s).replace(/\|/g, '¦').replace(/\s+/g, ' ').trim();
const cut = (s, n) => { s = esc(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

const EN_ALIAS_SET = new Set(inv.filter((x) => x.mainLang === 'en' && (x.navLang === 'he' || x.navLang === 'none') && /index, follow/.test(x.robots || '') && !/^\/(privacy|PriceList|whatsapp-mcp|whatsapp-api|developers|whatsapp-business-api|whatsapp-cloud-api)/.test(x.route) && !x.route.startsWith('/blog/')).map((x) => x.route));
const isUtilityNoindex = (x) => /noindex/.test(x.robots || '') || /^\/__shell|\.html$|^\/404\/$/.test(x.route);

function group(x) {
  const r = x.route;
  if (/^\/__shell|\.html$|^\/404\/$/.test(r)) return 'G7';
  if (/^\/blog\/\d+\//.test(r)) return 'G4';
  if (r === '/blog/') return 'G4';
  if (/^\/guide\//.test(r) || r === '/guide/') return 'G5';
  if (/^\/(privacy|TermOfUse|TermOfPayments|data-deletion|accessibility|one-time-broadcast-terms)\//.test(r)) return 'G6';
  if (isUtilityNoindex(x)) return 'G7';
  if (/^\/whatsapp-mcp\/|^\/whatsapp-mcp-vs|^\/whatsapp-api\/|^\/whatsapp-api-for-|^\/whatsapp-api-vs|^\/whatsapp-business-api\/|^\/whatsapp-cloud-api\/|^\/developers\/$|^\/whatsapp-mcp\/$/.test(r)) return 'G3';
  if (EN_ALIAS_SET.has(r)) return 'G2';
  return 'G1';
}
const GROUPS = {
  G1: 'G1 · דפי ליבה בעברית (שיווק, מחירון, תמיכה, כלים) — מקור הדירוגים בישראל',
  G2: 'G2 · דפי פתרונות באנגלית (alias ברמת שורש: EN_PAGES + דפי EN ייעודיים)',
  G3: 'G3 · אשכול MCP / API / מפתחים (אנגלית, SSR באנגלית)',
  G4: 'G4 · בלוג (שני URL לכל פוסט: slug עברי + slug אנגלי)',
  G5: 'G5 · מדריכי משתמש (/guide/)',
  G6: 'G6 · משפטי ותקנוני',
  G7: 'G7 · דפי אפליקציה / שירות / noindex / shell',
};

function hrefLangSummary(x) {
  if (!x.alternates.length) return '—';
  const langs = x.alternates.map((a) => a.lang).join('+');
  const xd = x.alternates.find((a) => a.lang === 'x-default');
  let t = '';
  if (xd) { const tr = toRoute(xd.href); t = tr === x.route ? '→self' : (nonAscii(tr) ? '→HE' : '→EN'); }
  return langs.replace('x-default', 'xd' + t);
}
function canonSummary(x) {
  if (!x.canonical) return '—';
  const c = toRoute(x.canonical);
  return c === x.route ? 'self' : '→' + cut(c, 28);
}
function enVersion(x, g) {
  // returns [exists, fixedUrl]
  const enAlt = x.alternates.find((a) => a.lang === 'en');
  const heAlt = x.alternates.find((a) => a.lang === 'he');
  const self = x.route;
  if (g === 'G3') {
    const he = heAlt && toRoute(heAlt.href) !== self ? 'HE: ' + toRoute(heAlt.href) : '';
    return ['EN-native' + (x.route === '/developers/' ? ' (דו-לשוני, החלפה ב-JS)' : ''), 'Y', he];
  }
  if (g === 'G2') return ['EN-native', 'Y', heAlt ? 'HE: ' + cut(toRoute(heAlt.href), 40) : ''];
  if (x.mainLang === 'en' && !nonAscii(self)) return ['EN-native', 'Y', ''];
  if (enAlt && toRoute(enAlt.href) !== self) return ['Y → ' + cut(toRoute(enAlt.href), 46), 'Y', ''];
  if (enAlt && toRoute(enAlt.href) === self && x.mainLang === 'he') return ['JS-only (אותו URL, ללא כתובת EN נפרדת)', 'N', ''];
  if (g === 'G4') return ['—', '—', ''];
  return ['N', 'N', ''];
}
function noJs(x) {
  const w = x.mainWords;
  const kind = w <= 5 ? 'shell' : w < 200 ? 'thin' : 'full';
  return `${kind} (${w}w) · main:${x.mainLang} nav:${x.navLang} foot:${x.footLang}`;
}
function linkStats(x) {
  const links = x.internalLinks.map(normLink);
  const n = links.length;
  if (!n) return '0';
  let heT = 0;
  for (const l of links) {
    const t = byRoute[l];
    if (l === '/' || /^\/PriceList\/?$/.test(l) || nonAscii(l) || (t && t.mainLang === 'he')) heT++;
  }
  return `${n} · ${Math.round((100 * heT) / n)}% → עברית`;
}
function indexable(x) {
  const idx = /noindex/.test(x.robots || '') ? 'noindex' : 'index';
  const l = liveByRoute[x.route];
  const sm = l ? (l.inSitemap ? 'SM✓' : 'SM✗') : '—';
  return idx === 'noindex' ? 'noindex' : `index · ${sm}`;
}

// 4-level indexing ladder (owner requirement 2026-12-28): the page EXISTS IN CODE (C) -> is AVAILABLE IN PRODUCTION (P, HTTP 200 on
// the live crawl) -> is INDEXABLE (I: no noindex meta/header and the canonical is the page itself) -> is ACTUALLY INDEXED / EXPOSED (G).
// G can only be proven with Google Search Console (URL Inspection / Page indexing / Performance by country). Without a GSC input it is
// "?". With the T0 Performance export (all countries, 6 months) it is "✓<impressions>" (the URL was shown in Google at least once),
// "✗0" (indexable but never shown in 6 months) or "—" (not expected to be indexed). Per-market exposure still needs the per-country
// exports in GSC_INDEXING_CHECKLIST.md. An English URL existing in this table proves nothing about exposure.
function ladderParts(x) {
  const l = liveByRoute[x.route];
  const P = l ? (l.status === 200 ? '✓' : '✗' + l.status) : '?';
  const noindex = /noindex/.test(x.robots || '') || !!(l && l.xRobots && /noindex/i.test(l.xRobots));
  const selfCanon = !x.canonical || toRoute(x.canonical) === x.route;
  let I = '—';
  if (P === '✓') I = !noindex && selfCanon ? '✓' : '✗' + (noindex ? ' noindex' : ' canon→אחר');
  let G = '?';
  if (gscByRoute) {
    if (P !== '✓' || I !== '✓') G = '—';
    else if (PUBLISHED_AFTER_GSC.has(x.route)) G = '⏳';
    else { const g = gscByRoute.get(x.route); G = g && g.impr > 0 ? '✓' + g.impr : '✗0'; }
  }
  return { C: '✓', P, I, G };
}
function ladder(x) { const s = ladderParts(x); return `C${s.C} P${s.P} I${s.I} G${s.G}`; }

function plan(x, g) {
  const r = x.route;
  const o = { fit: '', action: '', risk: '' };
  const SPECIAL = {
    '/': { fit: 'IL (באנגלית רק אחרי JS, תוכן "Israel #1")', action: 'Keep (עברית ללא שינוי) + Create ‎/en/ חדש', risk: 'גבוה' },
    '/PriceList/': { fit: 'IL (₪; USD=המרה ‎÷3.5 ב-JS)', action: 'Keep + Create ‎/en/pricing/ חדש (USD)', risk: 'גבוה' },
    '/about/': { fit: 'IL-ממוצב ("Israel\'s leading"); גוף עברי + title אנגלי', action: 'Improve (hreflang שבור מול /אודות/) + Create ‎/en/about/ גלובלי', risk: 'בינוני' },
    '/אודות/': { fit: 'IL; canonical→/about/', action: 'Keep (לא לגעת); לתקן hreflang בצד /about/', risk: 'בינוני' },
    '/developers/': { fit: 'INTL (תיעוד API דו-לשוני, 33K מילים; HTML מוצג בעברית/מעורב)', action: 'Improve: SSR אנגלי (בלי לפגוע בעברית); שמירה על ‎?lang=en', risk: 'בינוני' },
    '/OnboardingProcess/': { fit: 'BOTH (הרשמה; USD לפי שפה)', action: 'Keep (אסור לשנות זרימה) — רק תוספת attribution/events', risk: 'גבוה' },
    '/bot-builder/': { fit: 'IL-כותרת; כלי חינמי (CSR) — פוטנציאל ‎/en/tools/', action: 'Localize (SSR טקסט) + Create EN tool page', risk: 'בינוני' },
    '/one-time-broadcast/': { fit: 'IL (כלי self-serve; ה-EN: ‎/one-time-whatsapp-broadcast/)', action: 'Keep', risk: 'בינוני' },
    '/multi-number-whatsapp/': { fit: 'BOTH; תוכן עברי בלבד', action: 'Localize (Create EN alias)', risk: 'נמוך' },
    '/customers/': { fit: 'IL', action: 'Keep (noindex follow)', risk: 'נמוך' },
    '/ContactUs/': { fit: 'IL (טלפון ישראלי)', action: 'Localize (EN contact)', risk: 'נמוך' },
    '/PriceList/MetaPricing/': { fit: 'INTL-ready (טבלת USD לפי מדינה; title עברי)', action: 'Localize (EN title/meta + URL EN) — נתוני Meta נשארים', risk: 'בינוני' },
    '/PriceList/WhatsAppMessagingPricingBlog/': { fit: 'BOTH', action: 'Localize', risk: 'נמוך' },
    '/PriceList/OnboardingServices/': { fit: 'IL (₪700/שעה וכו\')', action: 'Keep; EN רק לאחר החלטת מחיר', risk: 'נמוך' },
    '/whatsapp-api-pricing/': { fit: 'דף עברי דק (193 מילים), מוסתר ע"י 301 → /PriceList/ (איחוד קיים; לא דף אנגלי)', action: 'לא לגעת; ‎/en/pricing/ הוא דף חדש בכוונה אנגלית נפרדת', risk: 'בינוני' },
    '/crm-לעסקים/': { fit: 'IL', action: 'Keep', risk: 'גבוה' },
  };
  if (SPECIAL[r]) return SPECIAL[r];
  switch (g) {
    case 'G1':
      if (/^\/(בוט|צאט|דיוור|דיוור|שיווק|ניהול|מערכת|אוטומציה|וואטסאפ|חשבוניות|חתימה|הצעות|טלפוניה|זימון|דיווח|דפי|סוגי|יצירת|מדריך|קמפיין)/.test(r.slice(0, 20)) || nonAscii(r)) {
        const hasEn = x.alternates.some((a) => a.lang === 'en');
        const noIntl = /וואטסאפ-ל(בתי|חנויות|סוכני)|הצעות-מחיר|חתימה-דיגיטלית|וואטסאפ-crm/.test(r);
        return { fit: noIntl ? 'IL (תכונה/אנכי ישראלי; לאמת זמינות בחו"ל)' : 'IL', action: hasEn ? 'Keep (יש מקביל אנגלי)' : (noIntl ? 'Keep; Create EN רק אחרי אימות' : 'Keep; Create EN alias'), risk: 'גבוה' };
      }
      return { fit: 'IL', action: 'Keep', risk: 'בינוני' };
    case 'G2': {
      const israeli = /invoices|time-tracking|telephony/.test(r);
      return { fit: israeli ? 'INTL-capable; מוצר עם הקשר ישראלי — לאמת' : 'INTL (תוכן אנגלי; nav/footer בעברית ב-HTML)', action: 'Improve (nav/footer EN ב-SSR, קישורים ל-EN, html lang)', risk: 'נמוך' };
    }
    case 'G3':
      return { fit: 'INTL (אנגלית) · קישורים החוצה לעמודים עבריים', action: 'Improve (יעדי קישור EN, CTA, אחידות טענות)', risk: 'בינוני — רגיש להמלצות Muse/AI; שינוי תוספתי בלבד' };
    case 'G4': {
      const isEnSlug = !nonAscii(r) && /^\/blog\/\d+\//.test(r);
      if (r === '/blog/') return { fit: 'IL (אינדקס עברי)', action: 'Keep + Create ‎/en/blog/', risk: 'בינוני' };
      return isEnSlug
        ? { fit: 'BOTH — title/meta באנגלית, גוף+H1 בעברית ב-HTML', action: 'Localize (SSR אנגלי לפי slug) + תיקון og:image', risk: 'בינוני' }
        : { fit: 'IL', action: 'Keep (עברית; תיקון og:image בלבד אם רלוונטי)', risk: 'בינוני' };
    }
    case 'G5': return { fit: 'IL (עברית בלבד)', action: 'Keep; Create EN help-center בהדרגה', risk: 'נמוך' };
    case 'G6': return { fit: /\/en\/$/.test(r) ? 'INTL (אנגלית)' : 'IL (דין ישראלי)', action: /\/en\/$/.test(r) ? 'Improve (hreflang הדדי)' : 'Keep; החלטה משפטית לבינ"ל', risk: 'נמוך' };
    default: return { fit: 'לא רלוונטי ל-SEO', action: 'Keep', risk: 'נמוך' };
  }
}

const rowsByGroup = {};
for (const x of inv) {
  const g = group(x);
  (rowsByGroup[g] = rowsByGroup[g] || []).push(x);
}
let md = '';
md += `# GLOBAL_URL_INVENTORY — מיפוי כתובות האתר (Phase 0, קריאה בלבד)\n\n`;
md += `נוצר: 2026-12-28 · מקור: ייצוא סטטי אחרון (\`gmbt_website/out/\`, ${inv.length} קבצי HTML) + סריקה חיה של https://gambot.co.il (${Object.keys(live.urls).length} כתובות, קריאה בלבד) + 5 ה-sitemaps החיים.\n\n`;
const nProd = inv.filter((x) => (liveByRoute[x.route] || {}).status === 200).length;
md += `> הערה: **הייצוא הסטטי (\`out/\`, build של 07:30 שעון ישראל) זהה לאתר החי** אחרי הפרסום שביצע הבעלים ב-2026-12-28 (05:43 GMT — \`Last-Modified\` בכל הדפים): ב-${nProd} כתובות שנסרקו חי — title, description, canonical ו-robots זהים ל-\`out/\` (נבדק בסקריפט \`verify_live_matches_out.js\`). הפרסום הזה הוסיף חמש כתובות (\`/muse-whatsapp/\`, \`/muse-whatsapp/en/\`, \`/TermOfUse/en/\`, \`/TermOfPayments/en/\`, \`/one-time-broadcast-terms/en/\`) ו-hreflang בארבעה דפי משפט; **אף דף ליבה עברי לא השתנה** (ההשוואה מול ה-baseline שלפני הפרסום: \`baseline/archive/pre-deploy-2026-12-28-0100/\`). ההבדלים היחידים בין הסריקה החיה ל-\`out/\`: 13 כתובות מדריכים מופיעות ב-sitemap בלי סלאש סופי (הדפים עצמם קיימים עם סלאש, וה-canonical שלהם עם סלאש), כתובת בלוג 38 מיושנת ב-\`video-sitemap.xml\` שמחזירה 404, ו-12 דפי שירות/shell/noindex שאינם ב-sitemap. **השינויים ב-working tree ובגרסת האתר החיה אינם ב-git** (HEAD לא השתנה מאז 2026-12-23) — ראו תנאי קדם P-0.\n\n`;
md += `## מקרא עמודות\n\n`;
md += `1. **URL** — נתיב (מפוענח) · 2. **שפה ב-HTML** — שפת התוכן הראשי כפי שהוא נשלח *ללא JS* (he/en/mixed) · 3. **גרסה אנגלית** — קיימת? · 4. **URL קבוע** — Y = ל-EN יש כתובת ייעודית; N = אין · 5. **Title** · 6. **H1** · 7. **Canonical** (self / →אחר / —) · 8. **Hreflang** (xd = x-default וליעד שלו) · 9. **Indexable** (index/noindex · SM✓ = ב-sitemap) · 9א. **סולם אינדוקס** (ראו להלן) · 10. **תוכן ללא JS** (full ≥200 מילים · thin · shell ≤5; ושפת main/nav/footer) · 11. **קישורים פנימיים** (מספר · אחוז שמוביל לעמוד עברי) · 12. **התאמה ישראל/בינ"ל** · 13. **פעולה** (Keep / Improve / Localize / Create) · 14. **סיכון לישראל** (נמוך/בינוני/גבוה = הסיכון לדירוג/המרה הישראליים אם ניגע בדף).\n\n`;
md += `קיצורים: \`nav:he\` = התפריט העליון ב-HTML הסטטי בעברית; \`foot:he\` = הפוטר בעברית; \`xd→EN/HE/self\` = היעד של x-default.\n\n`;
md += `## סולם האינדוקס (ארבע רמות — אין להניח שכתובת קיימת היא כתובת חשופה)\n\n`;
md += `| רמה | משמעות | איך נקבע כאן | מה מוכיח / מה לא |\n|---|---|---|---|\n`;
md += `| **C** — Code | הדף קיים בקוד ונבנה לייצוא הסטטי (\`out/\`) | נוכחות הקובץ ב-\`out/\` | רק שהקוד קיים; לא שהדף פורסם |\n`;
md += `| **P** — Production | הדף זמין באתר החי (HTTP 200, בלי redirect) | סריקה חיה (קריאה בלבד) 2026-12-28 | הדף נגיש; לא שהוא אינדקסבילי |\n`;
md += `| **I** — Indexable | אין \`noindex\` (meta או \`X-Robots-Tag\`) וה-canonical הוא הדף עצמו | \`robots\` + canonical מה-HTML + כותרות התגובה | גוגל *רשאי* לאנדקס; לא שהוא אינדקס בפועל |\n`;
md += `| **G** — Google | הדף **מאונדקס בפועל ונחשף** (חשיפות/קליקים) בשווקי היעד | **לא ניתן לקבוע מהריפו**; דורש Search Console. ${gscByRoute ? 'מולא מייצוא T0 (Performance › Pages, כל המדינות, 6 החודשים עד 2026-12-26): \`G✓N\` = N חשיפות; \`G✗0\` = אינדקסבילי ולא הוצג אף פעם ב-6 חודשים; \`G—\` = לא צפוי להיות מאונדקס; \`G⏳\` = פורסם ב-2026-12-28 אחרי סוף חלון הייצוא (נמדד רק בייצוא הבא). **חשיפה לפי מדינת יעד עדיין לא נבדקה** (דורש ייצוא לפי מדינה — X-1).' : 'כל השורות \`G?\` עד מילוי לפי \`GSC_INDEXING_CHECKLIST.md\`.'} | זה המדד היחיד לחשיפה אמיתית; \`G✓\` מוכיח שהדף הוצג בגוגל (ולכן מאונדקס), \`G✗0\` **אינו** מוכיח "לא מאונדקס" (ייתכן מאונדקס ללא ביקוש) — לכך נדרש URL Inspection (X-5) |\n\n`;
md += `קריאת הסולם בשורה: \`C✓ P✓ I✓ G✓123\` = קיים, חי, אינדקסבילי, והוצג 123 פעמים. \`G✗0\` = אינדקסבילי ולא הוצג. \`P✗301\` / \`P✗404\` = לא חי כמו שהוא. \`I✗ canon→אחר\` / \`I✗ noindex\` = גוגל לא אמור לאנדקס את הכתובת הזו כעצמה.\n\n`;

// ---- summary table by group
{
  const cnt = (list, f) => list.filter(f).length;
  const gCell = (list) => (gscByRoute ? `${cnt(list, (x) => /^✓/.test(ladderParts(x).G))} מתוך ${cnt(list, (x) => ladderParts(x).I === '✓' && ladderParts(x).G !== '⏳')}` : 'לא נבדק');
  md += `## סיכום לפי קבוצה\n\n| קבוצה | כתובות | תוכן ראשי ללא JS (en/he/mixed/none) | nav בעברית ב-HTML | \`<html lang="he">\` | index · thin/shell (<200 מילים) | P✓ (חי, 200) | I✓ (אינדקסבילי) | G✓ מתוך I✓ (הוצג ≥פעם ב-6 חודשים, כל המדינות) |\n|---|---|---|---|---|---|---|---|---|\n`;
  for (const gk of Object.keys(GROUPS)) {
    const list = rowsByGroup[gk] || [];
    md += `| ${GROUPS[gk].split(' — ')[0]} | ${list.length} | ${['en', 'he', 'mixed', 'none'].map((k) => cnt(list, (x) => x.mainLang === k)).join(' / ')} | ${cnt(list, (x) => x.navLang === 'he')} | ${cnt(list, (x) => x.htmlLang === 'he')} | ${cnt(list, (x) => /index, follow/.test(x.robots || '') && x.mainWords < 200)} | ${cnt(list, (x) => ladderParts(x).P === '✓')} | ${cnt(list, (x) => ladderParts(x).I === '✓')} | ${gCell(list)} |\n`;
  }
  md += `| **סה"כ** | **${inv.length}** | | | | | **${cnt(inv, (x) => ladderParts(x).P === '✓')}** | **${cnt(inv, (x) => ladderParts(x).I === '✓')}** | **${gCell(inv)}** |\n\n`;
}
let totals = {};
for (const gk of Object.keys(GROUPS)) {
  const list = (rowsByGroup[gk] || []).sort((a, b) => a.route.localeCompare(b.route));
  if (!list.length) continue;
  md += `\n## ${GROUPS[gk]} — ${list.length} כתובות\n\n`;
  md += `| # | URL | שפה ב-HTML | גרסה אנגלית | URL קבוע | Title | H1 | Canonical | Hreflang | Indexable | סולם | תוכן ללא JS | קישורים פנימיים | התאמה | פעולה | סיכון לישראל |\n`;
  md += `|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n`;
  let i = 0;
  for (const x of list) {
    i++;
    const [en, fixed, extra] = enVersion(x, gk);
    const pl = plan(x, gk);
    const lang = `${x.mainLang}${x.titleLangMismatch ? '' : ''}` + (x.mainLang !== 'none' && /[\u0590-\u05FF]/.test(x.title) !== (x.mainLang === 'he') && x.mainLang !== 'mixed' ? ' ⚠title≠body' : '');
    md += `| ${i} | \`${esc(x.route)}\` | ${lang} | ${esc(en)}${extra ? '; ' + esc(extra) : ''} | ${fixed} | ${cut(x.title, 58)} | ${cut(x.h1[0] || '(אין)', 44)}${x.h1.length > 1 ? ' (+' + (x.h1.length - 1) + ')' : ''} | ${canonSummary(x)} | ${hrefLangSummary(x)} | ${indexable(x)} | ${ladder(x)} | ${noJs(x)} | ${linkStats(x)} | ${esc(pl.fit)} | ${esc(pl.action)} | ${pl.risk} |\n`;
    totals[gk] = (totals[gk] || 0) + 1;
  }
}
// ---- appendix: ladder gaps among the 282 pages + routes that exist ONLY in the working tree (C✓ P✗)
{
  md += `\n## נספח: פערים בסולם האינדוקס\n\n`;
  md += `### א. כתובות שנכשלות ברמה P או I (מתוך ${inv.length} בייצוא הסטטי)\n\n`;
  const gaps = inv.filter((x) => { const s = ladderParts(x); return s.P !== '✓' || s.I !== '✓'; }).sort((a, b) => a.route.localeCompare(b.route));
  md += `| # | URL | סולם | סוג | הערה |\n|---|---|---|---|---|\n`;
  let gi = 0;
  for (const x of gaps) {
    gi++;
    const s = ladderParts(x);
    const kind = group(x) === 'G7' ? 'G7 · שירות / shell / noindex' : GROUPS[group(x)].split(' — ')[0].split(' (')[0];
    const lv = liveByRoute[x.route];
    const note = s.P === '?' ? 'לא נסרק חי (דף שירות / shell / redirect שאינו ב-sitemaps)'
      : s.P !== '✓' ? (lv && lv.location ? `HTTP ${lv.status} → ${decodeURIComponent(lv.location)} — הדף קיים בקוד אך מוסתר ע"י redirect מכוון (G-01; ל-/whatsapp-api-pricing/ זהו דף עברי דק שאוחד ל-/PriceList/)` : `HTTP ${lv ? lv.status : '?'}`)
        : /noindex/.test(s.I) ? 'noindex מכוון — תקין עבור דף שירות'
          : 'ה-canonical מצביע לדף אחר — הכתובת הזו אינה אמורה להיות מאונדקסת כעצמה';
    md += `| ${gi} | \`${esc(x.route)}\` | C${s.C} P${s.P} I${s.I} G${s.G} | ${kind} | ${note} |\n`;
  }
  md += `\n### ב. נתיבים שפורסמו ב-2026-12-28 05:43 GMT (עד אז היו ב-working tree בלבד; בבדיקה של 01:00 היו 404)\n\n`;
  md += `| # | URL | מה זה | סולם | הערה |\n|---|---|---|---|---|\n`;
  const NEWLY_LIVE = [
    ['/muse-whatsapp/', 'דף נחיתה Muse (עברית)', 'כתובת חדשה (G-14); מופיעה גם ב-sitemap-pages.xml וב-video-sitemap.xml'],
    ['/muse-whatsapp/en/', 'דף נחיתה Muse (אנגלית) — כתובת קנונית אחת ל-Muse', 'הקנוני הבינלאומי; לא `/en/muse-whatsapp/`'],
    ['/TermOfUse/en/', 'תנאי שימוש באנגלית', 'דין ישראלי ושיפוט ישראלי; סקירה משפטית (D-5)'],
    ['/TermOfPayments/en/', 'תנאי תשלום באנגלית', 'כנ"ל; `Footer.js` מקשר אליו'],
    ['/one-time-broadcast-terms/en/', 'תנאי דיוור חד-פעמי באנגלית', 'כנ"ל'],
  ];
  NEWLY_LIVE.forEach((w, i) => { const x = byRoute[w[0]]; md += `| ${i + 1} | \`${w[0]}\` | ${w[1]} | ${x ? ladder(x) : 'C? P? I? G?'} | ${w[2]} |\n`; });
  md += `\nהכתובות האלה חיות (200) ואינדקסביליות, אך **טרם נמדדו ב-GSC**: חלון הייצוא של T0 הסתיים ב-2026-12-26, לפני הפרסום. יש לבדוק אותן ב-URL Inspection בייצוא הבא; אין להניח אינדוקס. השינויים ב-working tree שפורסמו **אינם ב-git** (HEAD = \`191fa6e\` מ-2026-12-23) — ראו \`PHASE1_IMPLEMENTATION_PLAN.md\` תנאי קדם P-0.\n`;
}
fs.writeFileSync('C:/temp/global_audit/GLOBAL_URL_INVENTORY.md', md);
console.log('written', md.length, 'chars; totals', totals);

// aggregate stats for docs
const stat = (list, f) => list.filter(f).length;
for (const gk of Object.keys(GROUPS)) {
  const list = rowsByGroup[gk] || [];
  console.log(gk, 'n=', list.length, '| main en/he/mixed/none:', ['en', 'he', 'mixed', 'none'].map((k) => stat(list, (x) => x.mainLang === k)).join('/'), '| nav he:', stat(list, (x) => x.navLang === 'he'), '| htmlLang he:', stat(list, (x) => x.htmlLang === 'he'), '| thin/shell indexable:', stat(list, (x) => /index, follow/.test(x.robots || '') && x.mainWords < 200));
}
