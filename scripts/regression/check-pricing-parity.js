'use strict';
// Price parity (Tier 1). The English site publishes USD prices; the numbers must be the ones the backend bills and the
// sign-up wizard shows. Compares, with no build:
//   usdPlans.js  <->  docs/global-expansion/baseline/backend-pricing-snapshot.json (frozen backend table)
//                <->  LanguageContext.getPlanPrices() (English)  <->  ILS price list / 3.5 (what the wizard shows in English)
//                <->  en.json plan texts (included quantities)    <->  the wizard's annual per-month figure
//                <->  the dollar amounts actually rendered on /en/ and /en/pricing/
//   node scripts/regression/check-pricing-parity.js
const path = require('path');
const { ROOT, BASELINE_DIR, Report, readJson, readText, parseArgs } = require('./lib/util');
const { renderPage } = require('./lib/render');
const { parseHtml } = require('./lib/html');

const usd = require(path.join(ROOT, 'src', 'lib', 'pricing', 'usdPlans.js'));

async function main() {
  const rep = new Report('check-pricing-parity', { verbose: !!parseArgs().verbose });
  const snap = readJson(path.join(BASELINE_DIR, 'backend-pricing-snapshot.json'));
  const en = readJson(path.join(ROOT, 'src', 'lib', 'translations', 'en.json'));
  const names = snap.planNames;

  // 1. usdPlans.js vs the frozen backend table
  rep.check(JSON.stringify(usd.USD_PLANS.map((p) => p.name)) === JSON.stringify(names), 'plan names and order match the backend', 'plan names/order differ from the backend table');
  for (const p of usd.USD_PLANS) rep.check(p.monthly === snap.currency.USD[p.name], `${p.name}: $${p.monthly}/month = backend USD`, `${p.name}: usdPlans.js says ${p.monthly}, backend table says ${snap.currency.USD[p.name]}`);
  rep.check(usd.SIM_MONTHLY_USD === snap.currency.USD.sim, `number: $${usd.SIM_MONTHLY_USD}/month = backend USD`, `number price differs from the backend (${usd.SIM_MONTHLY_USD} vs ${snap.currency.USD.sim})`);
  rep.check(usd.ANNUAL_DISCOUNT === 0.2 && /0\.8 \* 12/.test(snap.yearlyFormula), 'annual discount is 20% (monthly x 0.8 x 12)', 'annual discount differs from the backend formula');
  rep.check(usd.PRICING_CURRENCY === 'USD', 'currency is USD', 'currency is not USD');

  // 2. LanguageContext English prices + wizard ILS table
  const lc = readText(path.join(ROOT, 'src', 'contexts', 'LanguageContext.js'));
  const m = lc.match(/return \{ Growth: (\d+), Pro: (\d+), Business: (\d+), sim: (\d+) \};\s*\n\s*\};/);
  rep.check(!!m && [51, 103, 184, 10].every((v, i) => +m[i + 1] === v), 'LanguageContext English prices = 51 / 103 / 184 / 10', 'LanguageContext.getPlanPrices() English values differ from the backend table');
  const ps = readText(path.join(ROOT, 'src', 'components', 'OnBoard', 'PlanSelection.js'));
  const rate = +(ps.match(/CONVERSION_RATE = ([\d.]+)/) || [])[1];
  const ils = [...ps.matchAll(/\n\s+price: (\d+),\s*\n\s+yearlyPrice: (\d+) \* 12/g)].map((x) => ({ monthly: +x[1], yearlyPerMonth: +x[2] }));
  rep.check(rate === 3.5 && ils.length === 3, `wizard converts ILS at ${rate} (${ils.length} plans found)`, 'could not read the wizard conversion table');
  ils.forEach((row, i) => {
    const plan = usd.USD_PLANS[i];
    rep.check(Math.round(row.monthly / rate) === plan.monthly, `${plan.name}: wizard ${row.monthly} ILS / ${rate} = $${plan.monthly}`, `${plan.name}: wizard shows $${Math.round(row.monthly / rate)} but usdPlans.js says $${plan.monthly}`);
    rep.check(Math.round(row.yearlyPerMonth / rate) === usd.annualMonthlyDisplayUsd(plan.monthly), `${plan.name}: annual per month $${usd.annualMonthlyDisplayUsd(plan.monthly)} = wizard`, `${plan.name}: annual per-month figure differs from the wizard (${Math.round(row.yearlyPerMonth / rate)} vs ${usd.annualMonthlyDisplayUsd(plan.monthly)})`);
    rep.check(snap.currency.ILS[plan.name] === row.monthly, `${plan.name}: ILS table in the wizard = backend ILS`, `${plan.name}: wizard ILS price differs from the backend ILS table`);
  });

  // 3. included quantities vs the plan texts of the wizard (en.json)
  const keyOf = { Growth: 'basic', Pro: 'premium', Business: 'enterprise' };
  const textOf = (planName) => {
    const p = en.planSelection.plans[keyOf[planName]];
    return [...p.features, ...(p.moreFeatures || [])].join(' | ').toLowerCase();
  };
  for (const row of usd.INCLUDED_ROWS) {
    names.forEach((planName, i) => {
      const hay = textOf(planName);
      if (row.unit) {
        const v = row.values[i].toLowerCase();
        const re = new RegExp(`${v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+(?:new\\s+)?${row.unit.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
        rep.check(re.test(hay), `${planName}: "${row.values[i]} ${row.unit}" is in the wizard text`, `${planName}: "${row.label}" = ${row.values[i]} not found in en.json (${row.unit})`);
      } else if (row.texts) {
        rep.check(hay.includes(row.texts[i].toLowerCase()), `${planName}: "${row.label}" text is in the wizard`, `${planName}: "${row.label}" text "${row.texts[i]}" not found in en.json`);
      }
    });
  }

  // 4. what the pages actually show
  const allowed = new Set();
  usd.USD_PLANS.forEach((p) => { allowed.add(usd.formatUsd(p.monthly)); allowed.add(usd.formatUsd(usd.annualMonthlyDisplayUsd(p.monthly))); });
  allowed.add(usd.formatUsd(usd.SIM_MONTHLY_USD));
  for (const url of ['/en/', '/en/pricing/']) {
    const r = await renderPage(url);
    const f = parseHtml(r.html);
    const shown = new Set((f.mainText + ' ' + f.jsonld.join(' ')).match(/\$\s?\d(?:[\d,]*\d)?(?:\.\d+)?/g) || []);
    for (const s of shown) rep.check(allowed.has(s.replace(/\s/g, '')), `${url}: ${s} is a known price`, `${url}: shows ${s}, which is not in the price catalogue`);
    for (const p of usd.USD_PLANS) rep.check(f.mainText.includes(usd.formatUsd(p.monthly)), `${url}: shows ${p.name} ${usd.formatUsd(p.monthly)}`, `${url}: does not show ${p.name} ${usd.formatUsd(p.monthly)}`);
    rep.check(!/₪|ILS|NIS/.test(f.allText), `${url}: no shekel amount`, `${url}: a shekel amount is visible`);
  }

  // 5. CS-C4: the "outside Israel" block (three hub pages in both languages + llms.txt / llms-full.txt) uses the same catalogue
  const intl = require(path.join(ROOT, 'src', 'lib', 'intl', 'hubInternational.js'));
  const intlHe = require(path.join(ROOT, 'src', 'lib', 'intl', 'hubInternational.he.js'));
  const amounts = (t) => (t.match(/\$\s?\d(?:[\d,]*\d)?(?:\.\d+)?/g) || []).map((s) => s.replace(/\s/g, ''));
  const flat = (def) => def.items.map((segs) => segs.map((s) => (typeof s === 'string' ? s : s.label)).join('')).join(' ');
  const blocks = [['hub block (en)', flat(intl.INTL_EN)], ['hub block (he)', flat(intlHe.INTL_HE)], ['llms.txt block', intl.llmsInternationalBlock(false)], ['llms-full.txt block', intl.llmsInternationalBlock(true)]];
  for (const [label, t] of blocks) {
    for (const s of amounts(t)) rep.check(allowed.has(s), `${label}: ${s} is a known price`, `${label}: shows ${s}, which is not in the price catalogue`);
    for (const p of usd.USD_PLANS) rep.check(t.includes(usd.formatUsd(p.monthly)), `${label}: shows ${p.name} ${usd.formatUsd(p.monthly)}`, `${label}: does not show ${p.name} ${usd.formatUsd(p.monthly)}`);
    rep.check(!/₪|ILS|NIS/.test(t), `${label}: no shekel amount`, `${label}: a shekel amount is written`);
  }
  const hubs = [['/whatsapp-mcp/', ['en', 'he']], ['/whatsapp-api-for-ai-agents/', ['en', 'he']], ['/whatsapp-business-api/', ['en']]];
  for (const [url, langs] of hubs) {
    for (const lang of langs) {
      const r = await renderPage(url, { lang });
      const f = parseHtml(r.html);
      const title = lang === 'he' ? intlHe.INTL_HE.title : intl.INTL_EN.title;
      const at = f.mainText.indexOf(title);
      rep.check(at >= 0, `${url} [${lang}]: shows the "${title}" block`, `${url} [${lang}]: the "${title}" block is not rendered`);
      rep.check(r.warnings.length === 0, `${url} [${lang}]: renders without React warnings`, `${url} [${lang}]: React warnings: ${r.warnings.slice(0, 2).join(' | ').slice(0, 200)}`);
      if (at < 0) continue;
      const block = f.mainText.slice(at);
      for (const s of amounts(block)) rep.check(allowed.has(s), `${url} [${lang}]: ${s} is a known price`, `${url} [${lang}]: shows ${s}, which is not in the price catalogue`);
      for (const p of usd.USD_PLANS) rep.check(block.includes(usd.formatUsd(p.monthly)), `${url} [${lang}]: shows ${p.name} ${usd.formatUsd(p.monthly)}`, `${url} [${lang}]: does not show ${p.name} ${usd.formatUsd(p.monthly)}`);
    }
  }
  // 6. X3: the price lines of llms.txt / llms-full.txt that sit outside the generated block quote the catalogue price in USD
  for (const [file, re] of [['llms.txt', /starting from \$(\d+)\/month/], ['llms-full.txt', /plans start from \$(\d+) per month/]]) {
    const text = require('fs').readFileSync(path.join(ROOT, 'public', file), 'utf8');
    const m = text.match(re);
    const want = usd.USD_PLANS[0].monthly;
    rep.check(Boolean(m) && Number(m[1]) === want, `public/${file}: the plan price line says $${want}`, `public/${file}: the plan price line is missing or differs from the catalogue (${m ? '$' + m[1] : 'not found'})`);
  }
  process.exit(rep.finish());
}
main().catch((e) => { console.error(e); process.exit(2); });
