'use strict';
// Builds the "existing English URL map" tables used by GLOBAL_CONTENT_PLAN.md (read-only, from the static export inventory).
const inv = require('./inventory_out.json');
const hdec = (s) => (typeof s === 'string' ? s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'") : s);
const toRoute = (href) => { try { return decodeURIComponent(new URL(href, 'https://gambot.co.il').pathname); } catch { return href; } };
const esc = (s) => String(s == null ? '' : s).replace(/\|/g, '¦').replace(/\s+/g, ' ').trim();
const cut = (s, n) => { s = esc(hdec(s)); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

const isIdx = (x) => /^index/.test(x.robots || '');
const isEnBody = (x) => x.mainLang === 'en' && isIdx(x) && !/^\/(__shell|404)/.test(x.route) && !/\.html$/.test(x.route);
const en = inv.filter(isEnBody);
const isMcp = (r) => /^\/(whatsapp-mcp|whatsapp-api|whatsapp-business-api|whatsapp-cloud-api|developers)/.test(r);
const cluster = en.filter((x) => isMcp(x.route)).sort((a, b) => a.route.localeCompare(b.route));
const alias = en.filter((x) => !isMcp(x.route) && !x.route.startsWith('/blog/')).sort((a, b) => a.route.localeCompare(b.route));

let md = '';
md += `### א. דפי EN ברמת שורש (alias לדפי פתרונות עבריים + דפים ייעודיים) — ${alias.length}\n\n| # | URL באנגלית | מקביל עברי (hreflang he) | Title | nav/footer ב-HTML |\n|---|---|---|---|---|\n`;
alias.forEach((x, i) => {
  const he = (x.alternates || []).find((a) => a.lang === 'he');
  md += `| ${i + 1} | \`${x.route}\` | ${he ? '`' + toRoute(he.href) + '`' : '—'} | ${cut(x.title, 64)} | ${x.navLang}/${x.footLang} |\n`;
});
md += `\n### ב. אשכול MCP / API / מפתחים (SSR באנגלית) — ${cluster.length}\n\n| # | URL | H1 | nav/footer ב-HTML |\n|---|---|---|---|\n`;
cluster.forEach((x, i) => { md += `| ${i + 1} | \`${x.route}\` | ${cut((x.h1 || [])[0] || '—', 70)} | ${x.navLang}/${x.footLang} |\n`; });
const other = inv.filter((x) => !isEnBody(x) && x.mainLang !== 'he' && isIdx(x) && !/^\/(__shell|404)/.test(x.route) && !/\.html$/.test(x.route));
md += `\n### ג. דפים נוספים עם תוכן אנגלי/מעורב (לא נספרו למעלה)\n\n| URL | שפת תוכן | Title |\n|---|---|---|\n`;
other.forEach((x) => { md += `| \`${x.route}\` | ${x.mainLang} | ${cut(x.title, 70)} |\n`; });
require('fs').writeFileSync('C:/temp/global_audit/en_map.md', md);
console.log('alias', alias.length, 'cluster', cluster.length, 'other', other.length);
