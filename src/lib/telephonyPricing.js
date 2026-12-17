// Gambot telephony price list (ILS, before VAT) - single source for the price-list section and its calculator.
// There is no automatic telephony billing in the backend (usage is invoiced by hand), so nothing here has to mirror code.
//
//  • EXTENSION: one per user who works in the system. Every concurrent call needs its own extension (and Gambot pays for
//    every concurrent channel), so the price is per user, not per organization.
//  • MINUTES: a monthly bundle shared by all the organization's extensions. A bigger bundle costs less per minute.
//    Above MAX_SELF_SERVE_MINUTES the customer gets a tailored quote.
//
// To change a price, edit the numbers below - the price list, the table and the calculator all read from here.

export const EXTENSION_PRICE = 29; // per user / month

export const MINUTE_BUNDLES = [
  { minutes: 300, price: 49 },
  { minutes: 500, price: 75 },
  { minutes: 1000, price: 119 },
  { minutes: 2000, price: 219 },
  { minutes: 3000, price: 299 },
  { minutes: 5000, price: 449 },
  { minutes: 10000, price: 799 },
];

export const MAX_SELF_SERVE_MINUTES = MINUTE_BUNDLES[MINUTE_BUNDLES.length - 1].minutes;

export const SMS_PRICE_ILS = 0.09; // per message

// Price of one minute inside a bundle.
export const bundlePerMinute = (bundle) => bundle.price / bundle.minutes;

// The smallest bundle that covers `minutes`, or null when the need is above the self-serve range
// (a need of 0 or less means "no minute bundle").
export function pickBundle(minutes) {
  const need = Number(minutes) || 0;
  if (need <= 0) return null;
  return MINUTE_BUNDLES.find((b) => b.minutes >= need) || null;
}

// Monthly quote for `extensions` users and `minutes` of talk time.
//   custom: the minutes are above the self-serve range -> only the extensions are priced, the minutes need a quote.
export function quoteTelephony(extensions, minutes) {
  const users = Math.max(0, Math.floor(Number(extensions) || 0));
  const need = Math.max(0, Math.floor(Number(minutes) || 0));
  const extensionsTotal = users * EXTENSION_PRICE;
  const bundle = pickBundle(need);
  const custom = need > MAX_SELF_SERVE_MINUTES;
  const minutesTotal = bundle ? bundle.price : 0;
  return {
    users,
    minutes: need,
    extensionsTotal,
    bundle,
    custom,
    minutesTotal,
    total: extensionsTotal + minutesTotal,
  };
}
