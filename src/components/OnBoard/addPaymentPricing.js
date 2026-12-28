// What the add-card page (AddPayment.js) shows for money: pure functions, no React, so the figures can be checked on their own.
//
// The server bills in one way (Gambot-BE: BuildPaymentRequest / RecalculateAndUpdateTotalAmountAsync): the plan's MONTHLY price is the stored base price; an annual account is charged
// base x 0.8 x 12 at once (20% off for paying a year ahead), a SIM is charged x 12 with no annual reduction, a custom discount (discount_by_percentage / _sim) comes off the amount, and
// the ILS prices are before VAT (Tranzila adds it). The page must show exactly what will be charged, so it uses the same arithmetic.

/** Paying for a year ahead costs 80% of twelve months. */
export const YEARLY_FACTOR = 0.8;
export const YEARLY_DISCOUNT_PERCENT = 20;

const PLAN_LIST_MONTHLY_ILS = { Growth: 179, Pro: 359, Business: 645 };
const SIM_MONTHLY = { ILS: 35, USD: 10 };
const ILS_PER_USD = 3.5;

/** List prices per month for a currency (ILS, anything else = USD). `yearly` = the per-month price of an annual plan as the page always showed it for the link of an account that is ALREADY annual. */
export const getListPrices = (currency) => {
  if (currency === 'ILS') {
    return {
      monthly: { ...PLAN_LIST_MONTHLY_ILS },
      yearly: {
        Growth: PLAN_LIST_MONTHLY_ILS.Growth * YEARLY_FACTOR,
        Pro: PLAN_LIST_MONTHLY_ILS.Pro * YEARLY_FACTOR,
        Business: PLAN_LIST_MONTHLY_ILS.Business * YEARLY_FACTOR,
      },
      sim: SIM_MONTHLY.ILS,
    };
  }
  return {
    monthly: {
      Growth: Math.round(PLAN_LIST_MONTHLY_ILS.Growth / ILS_PER_USD),
      Pro: Math.round(PLAN_LIST_MONTHLY_ILS.Pro / ILS_PER_USD),
      Business: Math.round(PLAN_LIST_MONTHLY_ILS.Business / ILS_PER_USD),
    },
    yearly: {
      Growth: (PLAN_LIST_MONTHLY_ILS.Growth * YEARLY_FACTOR) / ILS_PER_USD,
      Pro: (PLAN_LIST_MONTHLY_ILS.Pro * YEARLY_FACTOR) / ILS_PER_USD,
      Business: (PLAN_LIST_MONTHLY_ILS.Business * YEARLY_FACTOR) / ILS_PER_USD,
    },
    sim: SIM_MONTHLY.USD,
  };
};

const positive = (n) => (Number.isFinite(n) && n > 0 ? n : 0);
const off = (amount, percent) => (percent > 0 ? amount * (1 - percent / 100) : amount);

/**
 * The figures of one way of paying.
 *
 * @param {object} o
 * @param {string} o.currency          'ILS' | 'USD'
 * @param {string} o.plan              Growth / Pro / Business (any other name: only the URL price can price it)
 * @param {number} o.urlPrice          the link's `price` = the plan's MONTHLY base price (0 = unknown)
 * @param {string} o.urlCycle          the link's `paymentCycle` ('monthly' | 'yearly')
 * @param {string} o.cycle             the way of paying shown: 'monthly' | 'yearly'
 * @param {boolean} o.hasSim           true = the customer has his own number (no SIM charge)
 * @param {number} o.discountPct       custom discount on the plan (0 = none)
 * @param {number} o.discountSimPct    custom discount on the SIM (0 = none)
 *
 * @returns baseMonthly  the plan's monthly price before the annual reduction - the anchor ("instead of")
 *          perMonth     the plan's price per month at this cycle, before a custom discount
 *          planCharge   what the plan costs per billing period (a month or a year), after a custom discount
 *          simCharge    what the SIM costs per billing period, after a custom discount (0 = no SIM)
 *          total        planCharge + simCharge: what each billing period charges (before VAT)
 *          perMonthTotal total spread over the months of the period
 *          fullYearAtMonthly  twelve months at the monthly price (the plan only) - what the annual price is compared with
 *          yearlySaving       what paying a year ahead saves on the plan (0 = not an annual way of paying)
 *          annualBreakdown    true when the annual price is exactly 12 x the monthly price - 20% (so the page can list "12 months" and "-20%" as lines)
 */
export const computeAmounts = ({ currency, plan, urlPrice, urlCycle, cycle, hasSim, discountPct = 0, discountSimPct = 0 }) => {
  const list = getListPrices(currency);
  const price = positive(Number(urlPrice));
  const yearly = cycle === 'yearly';
  const legacyAnnualLink = urlCycle === 'yearly'; // the link of an account that is already annual: priced from the list, as the page always did

  const baseMonthly = legacyAnnualLink
    ? (list.monthly[plan] || price || 0)
    : (price > 0 && urlCycle === 'monthly' ? price : (list.monthly[plan] || 0));

  let perMonth;
  if (legacyAnnualLink) perMonth = list.yearly[plan] || list.monthly[plan] || 0;
  else perMonth = yearly ? baseMonthly * YEARLY_FACTOR : baseMonthly;

  const planCharge = off(perMonth, discountPct) * (yearly ? 12 : 1);
  const simBase = hasSim ? 0 : list.sim * (yearly ? 12 : 1);
  const simCharge = off(simBase, hasSim ? 0 : discountSimPct);
  const total = planCharge + simCharge;
  const months = yearly ? 12 : 1;
  const annualBreakdown = yearly && !legacyAnnualLink;
  const fullYearAtMonthly = baseMonthly * 12;

  return {
    yearly,
    baseMonthly,
    perMonth,
    planCharge,
    simCharge,
    total,
    perMonthTotal: total / months,
    fullYearAtMonthly,
    yearlySaving: annualBreakdown ? fullYearAtMonthly - baseMonthly * YEARLY_FACTOR * 12 : 0,
    annualBreakdown,
    simPerPeriod: simBase,
    discountPct,
    discountSimPct: hasSim ? 0 : discountSimPct,
  };
};

/**
 * Money for display: the symbol first, thousands separated, two decimals ("₪1,718.40"); `auto` drops the decimals of a whole amount ("₪179").
 * The result is plain text: wrap it in <bdi dir="ltr"> so the symbol stays in front of the number in a right-to-left sentence.
 */
export const formatMoney = (amount, currency, { auto = false } = {}) => {
  const symbol = currency === 'ILS' ? '₪' : '$';
  const n = Number.isFinite(amount) ? amount : 0;
  const whole = auto && Math.abs(n - Math.round(n)) < 0.005;
  const text = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  });
  return `${n < 0 ? '-' : ''}${symbol}${text}`;
};
