import es from './es.js';
import pt from './pt.js';
import ar from './ar.js';
import { USD_PLANS, SIM_MONTHLY_USD, COMMON_INCLUDED, formatUsd } from '../../pricing/usdPlans.js';

const CONTENT = { es, pt, ar };

export function getContent(lang) {
  return CONTENT[lang];
}

/** Replace {token} placeholders. Unknown tokens are left as they are (check-intl-content.js reports them). */
export function fill(text, vars) {
  return String(text).replace(/\{(\w+)\}/g, (m, key) => (vars && key in vars ? String(vars[key]) : m));
}

/** Variables shared by every page: prices come from the single USD catalogue. */
export function commonVars(c) {
  return {
    price: formatUsd(USD_PLANS[0].monthly),
    from: formatUsd(USD_PLANS[0].monthly),
    sim: formatUsd(SIM_MONTHLY_USD),
    plans: USD_PLANS.map((p) => `${p.name} ${formatUsd(p.monthly)}`).join(', '),
    trialTerms: c.common.trialTerms,
    metaFees: c.common.metaFees,
    numberNote: fill(c.common.numberNote, { sim: formatUsd(SIM_MONTHLY_USD) }),
    common: c.pricing.common.join('. '),
    email: 'info@gambot.co.il',
  };
}

export { COMMON_INCLUDED };
