/**
 * CS-C4: Hebrew counterpart of the "outside Israel" block of hubInternational.js, shown only when a visitor views one of the
 * two bilingual hub pages (/whatsapp-mcp/, /whatsapp-api-for-ai-agents/) in Hebrew. It is a separate file because
 * scripts/regression/check-claims.js polices src/lib/intl as English-site source and rejects Hebrew there; *.he.js files are
 * exempt from that scan. The dollar amounts still come from the price catalogue through PLANS_SENTENCE, and
 * check-pricing-parity.js renders both languages of both pages and checks every amount.
 *
 * The Israeli price list is only linked, never restated, so nothing about the shekel prices can drift from here.
 */
import { INTL_URLS, PLANS_SENTENCE, segmentsToHtml } from './hubInternational.js';

export const INTL_HE = {
  title: 'גמבוט מחוץ לישראל',
  items: [
    ['האתר, תהליך ההרשמה ותיעוד ה־API זמינים גם באנגלית: ', { href: INTL_URLS.home, label: 'gambot.co.il/en/' }, '.'],
    [`באתר באנגלית המחירים מוצגים בדולרים: ${PLANS_SENTENCE.replace(' and ', ' ו־')} לחודש. המחירון לעסקים בישראל נשאר כפי שהוא: `, { href: INTL_URLS.israelPriceList, label: 'מחירון גמבוט' }, '.'],
  ],
};

/** Hebrew counterpart of landingBlock: Landing merges `he.blocks` by index, so only title/bullets are given. */
export function landingBlockHe(def) {
  return { title: def.title, bullets: def.items.map((i) => segmentsToHtml(i)) };
}
