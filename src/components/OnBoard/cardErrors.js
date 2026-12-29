
import { trInline } from '@/i18n/inline';// What a Tranzila response code means to the customer who just typed a card (docs.tranzila.com, "transaction response codes"). The failure page gets the code from Tranzila's
// redirect (payment-failure-redirect.html -> ?code=447). Only the codes a customer can act on have a friendly text; any other code (or none) keeps the page's generic text.
// Mirror of FirestoreService.CardErrorReasonHe in the backend (the "error from the credit company" e-mail) - keep the two in step.
const REASONS = {
  '447': ['מספר הכרטיס שגוי', trInline('The card number is wrong')],
  '420': ['מספר הכרטיס אינו תקין', trInline('The card number is not valid')],
  '731': ['מספר הכרטיס לא נמצא', trInline('The card number was not found')],
  '015': ['הכרטיס פג תוקף', trInline('The card has expired')],
  '416': ['תאריך התוקף שגוי', trInline('The expiry date is wrong')],
  '006': ['תעודת הזהות או קוד ה-CVV שגויים', trInline('The ID number or the CVV is wrong')],
  '026': ['מספר תעודת הזהות שגוי', trInline('The ID number is wrong')],
  '001': ['חברת האשראי חסמה את הכרטיס', trInline('The card was blocked by the credit company')],
  '002': ['חברת האשראי חסמה את הכרטיס', trInline('The card was blocked by the credit company')],
  '005': ['חברת האשראי חסמה את הכרטיס', trInline('The card was blocked by the credit company')],
  '003': ['חברת האשראי מבקשת לאשר את העסקה', trInline('The credit company asks to approve the transaction')],
  '004': ['חברת האשראי דחתה את הכרטיס', trInline('The card was declined by the credit company')],
};

/** The friendly reason for a Tranzila response code, in the page's language; '' when the code is unknown / missing. */
export const cardErrorReason = (code, isRTL = true) => {
  const key = String(code === null || code === undefined ? '' : code).trim();
  if (!Object.prototype.hasOwnProperty.call(REASONS, key)) return ''; // the URL is user-controlled: "toString" must not find a function
  return isRTL ? REASONS[key][0] : REASONS[key][1];
};
