'use client';

import React, { useState, useEffect, useRef, Suspense } from "react";
import axios from "axios";
import "./AddPayment.css";
import LoadingOverlay from './LoadingOverlay';
import { newPlanOfferRef, rememberPlanOfferSession } from './planOffer';
import { computeAmounts, formatMoney, getListPrices, YEARLY_DISCOUNT_PERCENT } from './addPaymentPricing';
import { useSearchParams } from "next/navigation";
import { useLanguage } from '@/contexts/LanguageContext'; // Import language context
import { getCanonicalPlanName } from '@/lib/planNames'; // The plan's one name: Growth / Pro / Business
import { trackEvent } from '@/lib/track';
import useEnglishTitle from '@/lib/useEnglishTitle';
import { trInline } from '@/i18n/inline';

const REMINDER_URL_API = "https://gambot.azurewebsites.net/api/Webhooks/GetPaymentReminderUrl";
const SUPPORT_WHATSAPP_URL = "https://wa.me/97233768997";
const SUPPORT_PHONE = "03-376-8997";
const SUPPORT_PHONE_INTL = "+972 3-376-8997"; // what a customer abroad has to dial (the English "noPlanFailed" text below already says it this way)

// The card form is left through payment-success-redirect.html / payment-failure-redirect.html (they run inside the Tranzila iframe and send the whole tab on to /payment-success or /payment-failure).
// They are told the language the customer saw here, so the page they land on speaks it too: an English customer whose browser or network says "Israel" must not end up on a Hebrew thank-you page.
// English only - Hebrew is what those pages do by themselves.
const PAY_LANG_KEY = 'gambot_pay_lang';
const rememberPayLanguage = (isHebrew) => {
  try {
    if (isHebrew) window.sessionStorage.removeItem(PAY_LANG_KEY);
    else window.sessionStorage.setItem(PAY_LANG_KEY, 'en');
  } catch { /* storage blocked: the return page picks its language as it always did */ }
};
const SERVER_ANSWER_TIMEOUT_MS = 4000; // an answer that comes later than this is ignored: the page never changes under the customer's hands

// ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// The add-card page. Goals, in this order:
//   1. the customer enters a payment card;
//   2. a customer still inside the trial, on monthly billing, is offered the ANNUAL plan (20% less): the server decides who (GetPaymentReminderUrl → AnnualBilling,
//      the very rule TranzilaWebhookCallback applies), the page only shows what will really happen;
//   3. the annual plan comes with the approval of its automatic renewal (pre-ticked, explained, recorded by the server with the version of the terms).
// What the page sends to Tranzila (iframe parameters, echoed to TranzilaWebhookCallback): organization, trial_conversion, offerref - as always - and, only when the annual plan AND the
// approval of the renewal are chosen, billing_cycle=yearly + auto_renew=1. The amounts are computed by addPaymentPricing.js with the server's own arithmetic.
// ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────

const STR = {
  he: {
    eyebrow: 'עוד רגע ממשיכים',
    title: 'הוספת אמצעי תשלום',
    subtitle: 'כדי שהשירות ימשיך לעבוד ללא הפסקה, נשאר רק להוסיף כרטיס אשראי.',
    subtitleOffer: 'כדי שהשירות ימשיך לעבוד ללא הפסקה, נשאר לבחור אופן תשלום ולהוסיף כרטיס אשראי.',
    stepsLabel: 'שלבי התהליך',
    stepChoose: 'בחירת מסלול',
    stepConfirm: 'סיכום ואישור',
    stepCard: 'פרטי כרטיס',
    forOrganization: 'עבור',
    pickerTitle: 'איך נוח לכם לשלם?',
    planOverviewTitle: 'המסלול שלכם',
    annual: 'שנתי',
    monthly: 'חודשי',
    savePct: 'חסכו {pct}%',
    perMonth: 'לחודש',
    instead: 'במקום',
    billedOnceYear: 'חיוב אחד בשנה: {amount}',
    youSave: 'חוסכים {amount} בשנה, יותר מחודשיים חינם',
    monthlyHint: 'חיוב כל חודש, ללא התחייבות שנתית',
    monthlyMore: '{amount} יותר בשנה לעומת שנתי',
    annualNote: 'המנוי השנתי מתחדש אוטומטית מדי שנה, ואפשר להפסיק את החידוש בכל עת.',
    monthlyNote: 'אפשר לעבור למסלול השנתי בכל עת, בהגדרות ← הגדרת מסלול.',
    vatNote: 'המחירים אינם כוללים מע״מ, שיתווסף לפי החוק.',
    summaryTitle: 'סיכום הזמנה',
    rowPlanCycle: 'מסלול {plan} · {cycle}',
    rowTwelveMonths: 'מסלול {plan} × 12 חודשים',
    rowAnnualDiscount: 'הנחת מנוי שנתי ({pct}%)',
    rowSim: 'מספר ייעודי (SIM)',
    rowSimYear: 'מספר ייעודי (SIM) × 12',
    rowDiscount: 'הנחה ({pct}%)',
    rowSimDiscount: 'הנחה על ה-SIM ({pct}%)',
    totalMonthly: 'סה״כ לחודש',
    totalYearly: 'סה״כ לשנה',
    equivalent: 'שווה ערך ל-{amount} לחודש',
    firstChargeMonthly: 'החיוב החודשי הראשון',
    firstChargeYearly: 'החיוב השנתי הראשון',
    chargeStartsTodayMonthly: 'החיוב החודשי מתחיל היום',
    chargeStartsTodayYearly: 'החיוב השנתי מתחיל היום',
    today: 'היום',
    tomorrow: 'מחר',
    orQuota: 'או עם סיום מכסת הניסיון, המוקדם מביניהם',
    thenEveryYear: 'ומדי שנה באותו תאריך',
    verifyNotCharge: 'אימות הכרטיס אינו חיוב.',
    renewLabel: 'אני מאשר/ת חידוש אוטומטי של המנוי השנתי',
    renewBody: 'המנוי יתחדש מדי שנה באופן אוטומטי, במחיר השנתי התקף במועד החידוש, בחיוב אמצעי התשלום השמור.',
    renewStop: 'אפשר להפסיק את החידוש בכל עת: בהגדרות ← הגדרת מסלול מסירים את הסימון ומאשרים בחלון שיקפוץ. המנוי ימשיך עד תום התקופה ששולמה, ואפשר לעבור במקום זאת למסלול החודשי.',
    renewError: 'כדי להצטרף למסלול השנתי יש לאשר חידוש אוטומטי, או להמשיך במסלול החודשי.',
    renewSwitchMonthly: 'להמשיך במסלול החודשי',
    termsPrefix: 'אני מאשר/ת את',
    termsOfUse: 'תנאי השימוש',
    termsAnd: 'ואת',
    termsOfPayment: 'תנאי התשלום',
    termsError: 'יש לאשר את תנאי השימוש והתשלום כדי להמשיך',
    continue: 'המשך להזנת כרטיס אשראי',
    trust: 'הכרטיס מוזן באזור מאובטח של חברת הסליקה Tranzila. גמבוט לא שומרת את מספר הכרטיס.',
    secure: 'תשלום מאובטח',
    cardTitle: 'הזנת פרטי כרטיס',
    cardInstruction: 'מלאו את פרטי הכרטיס באזור המאובטח שלמטה.',
    recapLabel: 'המסלול שבחרתם',
    recapAnnualRenew: 'שנתי · חידוש אוטומטי',
    recapChange: 'שינוי',
    faqTitle: 'שאלות נפוצות',
    faqWhenQ: 'מתי יחויב הכרטיס?',
    faqWhenA: 'אימות הכרטיס אינו חיוב. הכרטיס יחויב לראשונה במועד המצוין בסיכום ההזמנה.',
    faqChangeQ: 'אפשר לשנות את המסלול בהמשך?',
    faqChangeA: 'כן. בהגדרות ← הגדרת מסלול אפשר לעבור בין מסלול חודשי לשנתי. עד לחיוב השנתי הראשון המעבר לחודשי מיידי; אחרי ששולם מנוי שנתי, המעבר לחודשי נכנס לתוקף במועד החידוש.',
    faqStopQ: 'איך מפסיקים חידוש אוטומטי?',
    faqStopA: 'בהגדרות ← הגדרת מסלול מסירים את הסימון ״חידוש אוטומטי של המנוי השנתי״ ומאשרים בחלון שיקפוץ. המנוי ימשיך עד תום התקופה ששולמה, ואפשר לעבור במקום זאת למסלול החודשי.',
    help: 'צריכים עזרה? נשמח לעזור בוואטסאפ:',
    noPlanFailed: 'לא הצלחנו לטעון את פרטי המסלול. אנא פנו אלינו בוואטסאפ ונשלים את התשלום יחד: 03-376-8997',
    iframeTitle: 'הזנת פרטי כרטיס אשראי',
    verifyButton: 'אימות כרטיס',
  },
  en: {
    eyebrow: trInline('Almost there'),
    title: trInline('Add a payment method'),
    subtitle: trInline('To keep the service running without interruption, all that is left is to add a credit card.'),
    subtitleOffer: trInline('To keep the service running without interruption, choose how you would like to pay and add a credit card.'),
    stepsLabel: trInline('Steps'),
    stepChoose: trInline('Choose a plan'),
    stepConfirm: trInline('Review and approve'),
    stepCard: trInline('Card details'),
    forOrganization: trInline('For'),
    pickerTitle: trInline('How would you like to pay?'),
    planOverviewTitle: trInline('Your plan'),
    annual: trInline('Annual'),
    monthly: trInline('Monthly'),
    savePct: trInline('Save {pct}%'),
    perMonth: trInline('per month'),
    instead: trInline('instead of'),
    billedOnceYear: trInline('Billed once a year: {amount}'),
    youSave: trInline('You save {amount} a year, more than 2 months free'),
    monthlyHint: trInline('Billed every month, no yearly commitment'),
    monthlyMore: trInline('{amount} more per year than annual'),
    annualNote: trInline('The annual plan renews automatically every year, and you can stop the renewal at any time.'),
    monthlyNote: trInline('You can switch to the annual plan at any time in Settings → Plan Settings.'),
    vatNote: trInline('Prices exclude VAT, which is added as required by law.'),
    summaryTitle: trInline('Order summary'),
    rowPlanCycle: trInline('{plan} plan · {cycle}'),
    rowTwelveMonths: trInline('{plan} plan × 12 months'),
    rowAnnualDiscount: trInline('Annual plan discount ({pct}%)'),
    rowSim: trInline('Dedicated number (SIM)'),
    rowSimYear: trInline('Dedicated number (SIM) × 12'),
    rowDiscount: trInline('Discount ({pct}%)'),
    rowSimDiscount: trInline('SIM discount ({pct}%)'),
    totalMonthly: trInline('Total per month'),
    totalYearly: trInline('Total per year'),
    equivalent: trInline('Equivalent to {amount} per month'),
    firstChargeMonthly: trInline('First monthly charge'),
    firstChargeYearly: trInline('First annual charge'),
    chargeStartsTodayMonthly: trInline('Monthly billing starts today'),
    chargeStartsTodayYearly: trInline('Annual billing starts today'),
    today: 'today',
    tomorrow: 'tomorrow',
    orQuota: trInline('or when your trial quota ends, whichever comes first'),
    thenEveryYear: trInline('then every year on the same date'),
    verifyNotCharge: trInline('Verifying your card is not a charge.'),
    renewLabel: trInline('I approve automatic renewal of the annual subscription'),
    renewBody: trInline('The subscription renews automatically every year at the annual price in effect on the renewal date, charged to the saved payment method.'),
    renewStop: trInline('You can stop the renewal at any time: in Settings → Plan Settings, untick the box and confirm in the window that opens. The subscription then continues until the end of the paid period, or you can switch to the monthly plan instead.'),
    renewError: trInline('To join the annual plan, please approve automatic renewal, or continue with the monthly plan.'),
    renewSwitchMonthly: trInline('Continue with the monthly plan'),
    termsPrefix: trInline('I agree to the'),
    termsOfUse: trInline('Terms of Use'),
    termsAnd: trInline('and the'),
    termsOfPayment: trInline('Payment Terms'),
    termsError: trInline('You must agree to the terms to continue'),
    continue: trInline('Continue to card details'),
    trust: trInline('Your card is entered in the secure area of our payment processor, Tranzila. Gambot never stores your card number.'),
    secure: trInline('Secure payment'),
    cardTitle: trInline('Card details'),
    cardInstruction: trInline('Fill in your card details in the secure area below.'),
    recapLabel: trInline('Your selection'),
    recapAnnualRenew: trInline('Annual · automatic renewal'),
    recapChange: trInline('Change'),
    faqTitle: trInline('Common questions'),
    faqWhenQ: trInline('When will my card be charged?'),
    faqWhenA: trInline('Verifying your card is not a charge. The card is charged for the first time on the date shown in the order summary.'),
    faqChangeQ: trInline('Can I change the plan later?'),
    faqChangeA: trInline('Yes. In Settings → Plan Settings you can switch between monthly and annual. Until the first annual charge the switch to monthly is immediate; after an annual subscription has been paid, the switch to monthly takes effect on the renewal date.'),
    faqStopQ: trInline('How do I stop the automatic renewal?'),
    faqStopA: trInline('In Settings → Plan Settings, untick "Automatic renewal of the annual subscription" and confirm in the window that opens. The subscription continues until the end of the paid period, or you can switch to the monthly plan instead.'),
    help: trInline('Need help? We are happy to help on WhatsApp:'),
    noPlanFailed: trInline('We couldn\'t load your plan details. Please contact us on WhatsApp: +972 3-376-8997'),
    iframeTitle: trInline('Credit card details'),
    verifyButton: trInline('Verify Card'),
  },
};

// ── small presentational helpers ───────────────────────────────────────────────────────────────────────────────

/** "Hello {name}" + { name: <b>x</b> } → an array React can render (strings and elements), so an amount can be a styled element inside a sentence. */
const fill = (template, vars = {}) =>
  String(template).split(/(\{\w+\})/g).map((part, i) => {
    const m = /^\{(\w+)\}$/.exec(part);
    if (!m) return part;
    const v = vars[m[1]];
    return v === undefined ? part : <React.Fragment key={i}>{v}</React.Fragment>;
  });

const SvgIcon = ({ children, className = '' }) => (
  <svg className={`ap-icon ${className}`} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
);
const IconCheck = (p) => <SvgIcon {...p}><path d="M20 6 9 17l-5-5" /></SvgIcon>;
const IconLock = (p) => <SvgIcon {...p}><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></SvgIcon>;
const IconShield = (p) => <SvgIcon {...p}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></SvgIcon>;
const IconCalendar = (p) => <SvgIcon {...p}><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></SvgIcon>;
const IconArrow = (p) => <SvgIcon {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></SvgIcon>;
const IconRenew = (p) => <SvgIcon {...p}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></SvgIcon>;
const IconAlert = (p) => <SvgIcon {...p}><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></SvgIcon>;
const IconChevron = (p) => <SvgIcon {...p}><path d="m6 9 6 6 6-6" /></SvgIcon>;
const IconTag = (p) => <SvgIcon {...p}><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" x2="7.01" y1="7" y2="7" /></SvgIcon>;

const prefersReducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollToElement = (el, block = 'start') => {
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block });
};

/** The billing date of the link, in words: past (the backend re-anchors the first charge to today), today, tomorrow (a "Start paid plan" link), or a date. */
const describeChargeDate = (raw, isHe) => {
  if (!raw) return null;
  const d = new Date(raw);
  if (isNaN(d.getTime())) return { kind: 'raw', text: String(raw) };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const day = new Date(d); day.setHours(0, 0, 0, 0);
  const diffDays = Math.round((day.getTime() - today.getTime()) / 86400000);
  const text = d.toLocaleDateString(isHe ? 'he-IL' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  if (diffDays < 0) return { kind: 'past', text };
  if (diffDays === 0) return { kind: 'today', text };
  if (diffDays === 1) return { kind: 'tomorrow', text };
  return { kind: 'date', text };
};

const AddPaymentInner = () => {
  // ✅ Fix malformed URLs where WhatsApp strips '?' from template button variables
  // WhatsApp converts "addpayment?org=..." to "addpaymentorg=..." (strips '?')
  // Firebase rewrite serves this page for "/addpayment**", so we detect and fix it here
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const href = window.location.href;
    // Legacy API URLs used addpayment%3F — Firebase treats params as path → 404 without this fix
    if (/addpayment%3F/i.test(href)) {
      window.location.replace(href.replace(/addpayment%3F/i, 'addpayment?'));
      return;
    }

    const pathname = window.location.pathname; // e.g. "/addpaymentorganizationName=..."
    if (pathname.startsWith('/addpayment') && pathname.length > '/addpayment'.length && !pathname.startsWith('/addpayment/')) {
      const rawParams = pathname.replace(/^\/addpayment/i, '').replace(/^%3F/i, '').replace(/^\?/, '');
      const existingSearch = window.location.search.replace(/^[?&]/, '&');
      window.location.replace('/addpayment?' + rawParams + existingSearch);
    }
  }, []);

  const searchParams = useSearchParams();
  const queryParams = searchParams;

  // Extract values from query parameters
  const organizationName = queryParams.get("organizationName") || queryParams.get("organization");
  // Growth / Pro / Business. A link sent before the rename (payment reminders already in customers' inboxes) still carries Basic / Premium / Enterprise: same plan, same price, shown and charged under the new name.
  const plan = getCanonicalPlanName(queryParams.get("plan")) || null;
  const price = queryParams.get("price");
  const paymentCycle = queryParams.get("paymentCycle");
  const hasSim = queryParams.get("hasSim")?.toLowerCase() === "true"; // Backend sends "True"/"False" (C#), support both
  const companyName = queryParams.get("companyName");
  const contactEmail = queryParams.get("contactEmail");
  const contactPhoneNumber = queryParams.get("contactPhoneNumber");
  const contactFullName = queryParams.get("contactFullName");
  const discountByPercentage = parseFloat(queryParams.get("discount_by_percentage")) || 0;
  const discountByPercentageSim = parseFloat(queryParams.get("discount_by_percentage_sim")) || 0;
  const urlCurrency = queryParams.get("currency") || "ILS"; // Get currency from URL (default to ILS for backward compatibility)
  const nextChargeDate = queryParams.get("nextChargeDate"); // Next charge date from reminder URL
  // 🎟️→💳 Trial→paid conversion flow (the trial e-mails / WhatsApp "start paid plan" link carries conversion=1). Echoed to TranzilaWebhookCallback,
  // which then activates the account and moves the first charge to tomorrow - only after the card is saved. Same as the app copy of this page.
  const isTrialConversion = queryParams.get("conversion") === "1";

  // Bare link (e.g. from the login "trial ended" popup) carries only the organization - no plan/price/cycle.
  // Without them the page shows an empty summary and the card is charged against nothing. Resolve the
  // org's real plan details server-side and reload this page with the full reminder URL.
  const [reminderFailed, setReminderFailed] = useState(false);
  useEffect(() => {
    if (!organizationName || plan) return;
    let cancelled = false;
    axios
      .post(REMINDER_URL_API, { organization: organizationName })
      .then((res) => {
        const url = (res?.data?.ReminderUrl || "").replace(/addpayment%3F/gi, "addpayment?");
        if (!cancelled && res?.data?.Success && url) window.location.replace(url);
        else if (!cancelled) setReminderFailed(true);
      })
      .catch((e) => {
        console.warn("GetPaymentReminderUrl failed:", e?.message);
        if (!cancelled) setReminderFailed(true);
      });
    return () => { cancelled = true; };
  }, [organizationName, plan]);

  // What the SERVER says about this account, asked once for every link (also the ones already sent, which carry no such flags):
  //  • trialQuotaCharge - still inside the trial: the next charge is the date shown OR the moment the trial quota ends, whichever comes first (a saved card is charged when the AI replies / bot runs /
  //    API-MCP credits run out). A "Start paid plan" link (conversion=1) bills tomorrow, so it never says it.
  //  • annualBilling - "offer": a customer inside the trial on monthly billing may choose the annual plan (20% less) here; "yearly": already annual, only the renewal approval is asked; "": nothing.
  //    The very rule the card-saved callback applies, so the page never offers what will not happen. No answer (or a late one) = the plain page, as before.
  const [facts, setFacts] = useState({ status: 'loading', trialQuotaCharge: false, annualBilling: '' });
  useEffect(() => {
    if (!organizationName || !plan) { setFacts((f) => (f.status === 'done' ? f : { ...f, status: 'done' })); return undefined; }
    let cancelled = false;
    const settle = (next) => setFacts((f) => (f.status === 'done' ? f : { status: 'done', trialQuotaCharge: false, annualBilling: '', ...next }));
    const timer = setTimeout(() => { if (!cancelled) settle({}); }, SERVER_ANSWER_TIMEOUT_MS);
    axios
      .post(REMINDER_URL_API, { organization: organizationName })
      .then((res) => {
        if (cancelled) return;
        const mode = res?.data?.AnnualBilling;
        settle({
          trialQuotaCharge: res?.data?.TrialQuotaCharge === true,
          annualBilling: mode === 'offer' || mode === 'yearly' ? mode : '',
        });
      })
      .catch(() => { if (!cancelled) settle({}); /* no answer = the plain billing date and no offer, as before */ });
    return () => { cancelled = true; clearTimeout(timer); };
  }, [organizationName, plan]);

  // Get language context and currency helpers
  const { language, setCurrentLanguage } = useLanguage();

  // Set initial language: an explicit ?lang=en|he wins (used by MCP/API onboarding links that
  // target a global/English audience); otherwise fall back to the currency default (ILS→he, else→en).
  // Currency still drives PRICING regardless of UI language (an ILS account pays in ₪ even in English UI).
  // Note: User can still manually change language via header toggle after mount.
  useEffect(() => {
    const qLang = (queryParams.get("lang") || "").toLowerCase();
    const targetLanguage = (qLang === "he" || qLang === "en")
      ? qLang
      : (urlCurrency === "ILS" ? "he" : "en");
    if (setCurrentLanguage) setCurrentLanguage(targetLanguage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlCurrency]); // Only re-run if URL currency changes

  // ✅ Use language context for translations if set, otherwise fallback to URL currency
  // This allows: 1) URL currency sets default, 2) User can manually toggle language
  const effectiveLanguage = language || (urlCurrency === "ILS" ? "he" : "en");
  const isHe = effectiveLanguage === 'he';
  const s = isHe ? STR.he : STR.en;
  const dir = isHe ? 'rtl' : 'ltr';
  const isIls = urlCurrency === "ILS";
  useEnglishTitle(!isHe, 'Add a payment method | Gambot'); // the route's static title is Hebrew

  // ── what the customer chooses ──
  const [pickedCycle, setPickedCycle] = useState('yearly');   // the annual plan is the default of the offer
  const [autoRenew, setAutoRenew] = useState(true);            // the approval of the annual plan's automatic renewal: pre-ticked, explained next to it, recorded by the server
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState({ renew: false, terms: false });
  // ✅ Tranzila iframe state
  const [showIframe, setShowIframe] = useState(false);
  const [iframeUrl, setIframeUrl] = useState("");
  const [committed, setCommitted] = useState(null);            // what was chosen when the card form opened: the form's parameters are fixed then, so the page shows exactly that until "change"

  const isUrlYearly = paymentCycle === 'yearly';
  const listPrices = getListPrices(urlCurrency);
  const urlPriceNum = parseFloat(price) || 0;
  const offerBaseMonthly = paymentCycle === 'monthly' && urlPriceNum > 0 ? urlPriceNum : (listPrices.monthly[plan] || 0);
  const offerAvailable = facts.annualBilling === 'offer' && paymentCycle === 'monthly' && discountByPercentage === 0 && offerBaseMonthly > 0;
  const alreadyAnnual = facts.annualBilling === 'yearly';
  const mayOfferSoon = facts.status === 'loading' && paymentCycle === 'monthly' && discountByPercentage === 0 && offerBaseMonthly > 0;     // the answer is awaited: reserve the room, never jump
  const mayBeAnnualSoon = facts.status === 'loading' && isUrlYearly;

  const liveCycle = (isUrlYearly || alreadyAnnual) ? 'yearly' : (offerAvailable ? pickedCycle : 'monthly');
  const liveRenewalApplies = (offerAvailable && liveCycle === 'yearly') || alreadyAnnual;
  const viewCycle = showIframe && committed ? committed.cycle : liveCycle;
  const viewRenewal = showIframe && committed ? committed.renewal : (liveRenewalApplies && autoRenew);
  const viewRenewalApplies = showIframe && committed ? committed.renewalApplies : liveRenewalApplies;

  const amounts = computeAmounts({
    currency: urlCurrency, plan, urlPrice: urlPriceNum, urlCycle: paymentCycle, cycle: viewCycle,
    hasSim, discountPct: discountByPercentage, discountSimPct: discountByPercentageSim,
  });
  const monthlyView = computeAmounts({ currency: urlCurrency, plan, urlPrice: urlPriceNum, urlCycle: paymentCycle, cycle: 'monthly', hasSim, discountPct: 0, discountSimPct: 0 });
  const yearlyView = computeAmounts({ currency: urlCurrency, plan, urlPrice: urlPriceNum, urlCycle: paymentCycle, cycle: 'yearly', hasSim, discountPct: 0, discountSimPct: 0 });

  const chargeDate = describeChargeDate(nextChargeDate, isHe);
  const quotaPhrase = facts.trialQuotaCharge && !isTrialConversion && chargeDate && chargeDate.kind !== 'past';

  // ── analytics: what the page offered, what was picked (no personal data, no organization) ──
  const viewTracked = useRef(false);
  useEffect(() => {
    if (facts.status !== 'done' || viewTracked.current || !plan) return;
    viewTracked.current = true;
    trackEvent('addpayment_view', { offer: offerAvailable ? 'annual_offer' : (alreadyAnnual ? 'annual_account' : 'none'), currency: urlCurrency, language: effectiveLanguage });
  }, [facts.status, plan, offerAvailable, alreadyAnnual, urlCurrency, effectiveLanguage]);

  // ── refs: focus / scroll ──
  const topRef = useRef(null);
  const renewInputRef = useRef(null);
  const termsInputRef = useRef(null);
  const cardSectionRef = useRef(null);

  useEffect(() => {
    if (!showIframe) return;
    const el = cardSectionRef.current;
    if (!el) return;
    scrollToElement(el);
    try { el.focus({ preventScroll: true }); } catch { /* old browser */ }
  }, [showIframe]);

  // While the card form is open, the return pages are told which language this page speaks (see PAY_LANG_KEY); it follows a language switch made meanwhile.
  useEffect(() => {
    if (showIframe) rememberPayLanguage(isHe);
  }, [showIframe, isHe]);

  // ✅ Build Tranzila iframe URL (offerRef = this card session's plan-offer reference, see openCardForm)
  const buildTranzilaIframeUrl = (offerRef, choice) => {
    const terminalName = "gambot1"; // Your Tranzila terminal name
    //const terminalName = "fxpgambot"; // OLD terminal
    const baseUrl = `https://direct.tranzila.com/${terminalName}/iframenew.php`;

    // Build query parameters
    const params = new URLSearchParams({
      supplier: terminalName,
      sum: "1", // 1 ILS for verification (will be hidden)
      currency: urlCurrency === "ILS" ? "1" : "2", // 1=ILS, 2=USD
      tranmode: "VK", // VK = Verification with token creation (allows hidesum)
      cred_type: "1", // 1 = Credit card
      hidesum: "1", // ✅ Hide payment sum to avoid customer confusion
      company: companyName || organizationName,
      contact: contactFullName || "",
      email: contactEmail || "",
      phone: contactPhoneNumber || "",
      address: "",
      city: "",
      remarks: `Plan: ${plan}, Cycle: ${choice.cycle}`,
      // ✅ Pass organization in remarks instead of myid to avoid showing in form
      organization: organizationName, // Backend will use this
      trial_conversion: isTrialConversion ? "1" : "0",
      // 📅 The annual plan together with the approval of its automatic renewal (one choice): echoed to TranzilaWebhookCallback, which - only for a customer inside the trial who was never charged,
      // has no custom discount and is not cancelling (AnnualBillingRules.Decide) - moves the billing to annual BEFORE the card-saved charge and records the approval. Never sent for a monthly choice.
      ...(choice.renewal ? { billing_cycle: "yearly", auto_renew: "1" } : {}),
      // 🆙 Echoed to TranzilaWebhookCallback: tells the server this card session completed, so the thank-you page can offer a better-fitting plan (planOffer.js)
      ...(offerRef ? { offerref: offerRef } : {}),
      pdesc: `${plan} Plan - ${choice.cycle}`,
      buttonLabel: s.verifyButton,
      // ✅ Tranzila webhook URLs
      notify_url_address: `https://gambot.azurewebsites.net/api/Webhooks/TranzilaWebhookCallback`,
      success_url_address: `${window.location.origin}/payment-success-redirect.html`,
      fail_url_address: `${window.location.origin}/payment-failure-redirect.html`
    });

    return `${baseUrl}?${params.toString()}`;
  };

  // ✅ Handle opening the card form: the choice is fixed from here on (until "change")
  const openCardForm = () => {
    const choice = { cycle: liveCycle, renewal: liveRenewalApplies && autoRenew, renewalApplies: liveRenewalApplies };
    // 🆙 One random reference per card session: Tranzila echoes it to our webhook (offerref) and the thank-you page asks the server for the plan offer with it (planOffer.js).
    const offerRef = newPlanOfferRef();
    if (offerRef) rememberPlanOfferSession({ organization: organizationName, ref: offerRef, currency: urlCurrency });
    setCommitted(choice);
    setIframeUrl(buildTranzilaIframeUrl(offerRef, choice));
    setShowIframe(true);
  };

  const handleContinue = () => {
    const next = { renew: liveRenewalApplies && !autoRenew, terms: !termsAccepted };
    setErrors(next);
    if (next.renew || next.terms) {
      trackEvent('addpayment_blocked', { reason: next.renew ? 'autorenew' : 'terms' });
      const input = next.renew ? renewInputRef.current : termsInputRef.current;
      if (input) {
        scrollToElement(input, 'center');
        try { input.focus({ preventScroll: true }); } catch { /* old browser */ }
      }
      return;
    }
    trackEvent('addpayment_continue', { cycle: liveCycle, auto_renew: liveRenewalApplies ? (autoRenew ? 'yes' : 'no') : 'n/a', offer: offerAvailable ? 'annual_offer' : (alreadyAnnual ? 'annual_account' : 'none') });
    openCardForm();
  };

  const handleChangeChoice = () => {
    setShowIframe(false);
    setIframeUrl("");
    setCommitted(null);
    trackEvent('addpayment_change_choice', {});
    setTimeout(() => scrollToElement(topRef.current), 0);
  };

  const handlePickCycle = (cycle) => {
    if (cycle === pickedCycle) return;
    setPickedCycle(cycle);
    setErrors((e) => ({ ...e, renew: false }));
    trackEvent('addpayment_cycle_select', { cycle, currency: urlCurrency });
  };

  const handleToggleRenew = (checked) => {
    setAutoRenew(checked);
    setErrors((e) => ({ ...e, renew: false }));
    trackEvent('addpayment_autorenew_toggle', { checked: checked ? 'yes' : 'no' });
  };

  // ℹ️ NOTE: Tranzila iframe redirects user to success_url_address or fail_url_address
  // after payment completion. We don't need to listen for postMessage events.
  // The webhook (notify_url_address) is called separately by Tranzila to save the token.

  // Bare link (no plan yet): don't render the price summary - it would crash on an undefined plan.
  // Wait for the redirect to the full reminder URL.
  if (!plan) {
    return (
      <div className="ap-page" dir={dir} lang={isHe ? 'he' : 'en'}>
        <div className="ap-shell ap-shell-narrow">
          {reminderFailed ? (
            <p className="ap-alert" role="alert"><IconAlert />{s.noPlanFailed}</p>
          ) : (
            <LoadingOverlay loading={true}></LoadingOverlay>
          )}
        </div>
      </div>
    );
  }

  // ── pieces of the page ──
  const M = (n, opts) => <bdi dir="ltr" className="ap-num">{formatMoney(n, urlCurrency, opts)}</bdi>;
  const cycleName = (c) => (c === 'yearly' ? s.annual : s.monthly);
  const orgText = `${companyName || organizationName || ''}${companyName && organizationName ? ` (${organizationName})` : ''}`;
  const annualSelected = viewCycle === 'yearly';
  const firstChargeLabel = annualSelected ? s.firstChargeYearly : s.firstChargeMonthly;
  const dateLine = (() => {
    if (!chargeDate) return null;
    if (chargeDate.kind === 'past') return { label: annualSelected ? s.chargeStartsTodayYearly : s.chargeStartsTodayMonthly, value: null };
    const value = chargeDate.kind === 'tomorrow' ? `${s.tomorrow}, ${chargeDate.text}`
      : chargeDate.kind === 'today' ? `${s.today}, ${chargeDate.text}`
      : chargeDate.text;
    return { label: firstChargeLabel, value };
  })();

  const consentVisible = !showIframe && (liveRenewalApplies || mayBeAnnualSoon);
  const announce = offerAvailable && !showIframe
    ? `${cycleName(liveCycle)}: ${formatMoney(amounts.total, urlCurrency)} ${liveCycle === 'yearly' ? s.totalYearly : s.totalMonthly}`
    : '';

  return (
    <div className="ap-page" dir={dir} lang={isHe ? 'he' : 'en'}>
      <div className="ap-shell" ref={topRef}>
        {/* ── header ── */}
        <header className="ap-header">
          <p className="ap-eyebrow"><span className="ap-eyebrow-dot" aria-hidden="true" />{s.eyebrow}</p>
          <h1 className="ap-title">{s.title}</h1>
          <p className="ap-subtitle">{offerAvailable || mayOfferSoon ? s.subtitleOffer : s.subtitle}</p>
          <ol className="ap-steps" aria-label={s.stepsLabel}>
            <li className={`ap-step ${showIframe ? 'is-done' : 'is-current'}`} aria-current={showIframe ? undefined : 'step'}>
              <span className="ap-step-num">{showIframe ? <IconCheck /> : '1'}</span>
              <span className="ap-step-label">{offerAvailable || mayOfferSoon ? s.stepChoose : s.stepConfirm}</span>
            </li>
            <li className="ap-step-line" aria-hidden="true" />
            <li className={`ap-step ${showIframe ? 'is-current' : ''}`} aria-current={showIframe ? 'step' : undefined}>
              <span className="ap-step-num">2</span>
              <span className="ap-step-label">{s.stepCard}</span>
            </li>
          </ol>
        </header>

        <div className="ap-grid">
          {/* ── 1. the plan: the choice of the way to pay (offer) / the plan overview / the recap while the card form is open ── */}
          <section className="ap-card ap-area-picker" aria-labelledby="ap-picker-title">
            {orgText && (
              <p className="ap-org">
                <span className="ap-org-label">{s.forOrganization}</span>
                <bdi className="ap-org-name" dir="auto">{orgText}</bdi>
              </p>
            )}

            {showIframe && committed ? (
              <div className="ap-recap">
                <div className="ap-recap-main">
                  <p className="ap-recap-label" id="ap-picker-title">{s.recapLabel}</p>
                  <p className="ap-recap-value">
                    <span className="ap-recap-plan">{plan}</span>
                    <span className="ap-recap-sep" aria-hidden="true">·</span>
                    <span>{committed.renewal ? s.recapAnnualRenew : cycleName(committed.cycle)}</span>
                  </p>
                </div>
                <button type="button" className="ap-link-btn" onClick={handleChangeChoice}>{s.recapChange}</button>
              </div>
            ) : offerAvailable ? (
              <>
                <h2 className="ap-card-title" id="ap-picker-title">{s.pickerTitle}</h2>
                <div className="ap-plans" role="radiogroup" aria-labelledby="ap-picker-title">
                  {/* annual (the default) */}
                  <label className="ap-plan ap-plan-annual">
                    <input type="radio" name="ap-cycle" value="yearly" checked={liveCycle === 'yearly'} onChange={() => handlePickCycle('yearly')} aria-labelledby="ap-plan-annual-name" aria-describedby="ap-plan-annual-body" />
                    <span className="ap-plan-card">
                      <span className="ap-badge"><IconTag className="ap-badge-icon" />{fill(s.savePct, { pct: YEARLY_DISCOUNT_PERCENT })}</span>
                      <span className="ap-plan-head">
                        <span className="ap-radio" aria-hidden="true"><IconCheck /></span>
                        <span className="ap-plan-name" id="ap-plan-annual-name">{s.annual}</span>
                      </span>
                      <span id="ap-plan-annual-body">
                        <span className="ap-price">
                          <span className="ap-price-main">{M(yearlyView.perMonth, { auto: true })}</span>
                          <span className="ap-price-unit">{s.perMonth}</span>
                          <s className="ap-price-was"><span className="ap-sr">{s.instead} </span>{M(monthlyView.perMonth, { auto: true })}</s>
                        </span>
                        <span className="ap-plan-sub">{fill(s.billedOnceYear, { amount: M(yearlyView.planCharge) })}</span>
                        <span className="ap-save-strip"><IconCheck /><span>{fill(s.youSave, { amount: M(yearlyView.yearlySaving) })}</span></span>
                      </span>
                    </span>
                  </label>
                  {/* monthly */}
                  <label className="ap-plan ap-plan-monthly">
                    <input type="radio" name="ap-cycle" value="monthly" checked={liveCycle === 'monthly'} onChange={() => handlePickCycle('monthly')} aria-labelledby="ap-plan-monthly-name" aria-describedby="ap-plan-monthly-body" />
                    <span className="ap-plan-card">
                      <span className="ap-plan-head">
                        <span className="ap-radio" aria-hidden="true"><IconCheck /></span>
                        <span className="ap-plan-name" id="ap-plan-monthly-name">{s.monthly}</span>
                      </span>
                      <span id="ap-plan-monthly-body">
                        <span className="ap-price">
                          <span className="ap-price-main">{M(monthlyView.perMonth, { auto: true })}</span>
                          <span className="ap-price-unit">{s.perMonth}</span>
                        </span>
                        <span className="ap-plan-sub">{s.monthlyHint}</span>
                        <span className="ap-plan-loss">{fill(s.monthlyMore, { amount: M(yearlyView.yearlySaving) })}</span>
                      </span>
                    </span>
                  </label>
                </div>
                <p className="ap-picker-note">{liveCycle === 'yearly' ? s.annualNote : s.monthlyNote}</p>
              </>
            ) : mayOfferSoon ? (
              <div className="ap-plans ap-plans-skeleton" aria-hidden="true">
                <span className="ap-skeleton ap-skeleton-plan" />
                <span className="ap-skeleton ap-skeleton-plan" />
              </div>
            ) : (
              <>
                <h2 className="ap-card-title" id="ap-picker-title">{s.planOverviewTitle}</h2>
                <div className="ap-overview">
                  <span className="ap-overview-check" aria-hidden="true"><IconCheck /></span>
                  <div className="ap-overview-text">
                    <p className="ap-overview-plan">{plan}<span className="ap-recap-sep" aria-hidden="true">·</span>{cycleName(viewCycle)}</p>
                    <p className="ap-overview-price">
                      {fill(`{amount} ${s.perMonth}`, { amount: M(amounts.perMonth, { auto: true }) })}
                      {discountByPercentage > 0 && <span className="ap-overview-discount">{fill(s.rowDiscount, { pct: discountByPercentage })}</span>}
                    </p>
                  </div>
                </div>
              </>
            )}
          </section>

          {/* ── 2. the order summary (sticky next to the form on a wide screen) ── */}
          <aside className="ap-card ap-area-summary" aria-labelledby="ap-summary-title">
            <h2 className="ap-card-title" id="ap-summary-title">{s.summaryTitle}</h2>
            <p className="ap-sr" aria-live="polite">{announce}</p>

            <dl className="ap-rows">
              {amounts.annualBreakdown ? (
                <>
                  <div className="ap-row"><dt>{fill(s.rowTwelveMonths, { plan })}</dt><dd>{M(amounts.fullYearAtMonthly)}</dd></div>
                  <div className="ap-row is-saving"><dt>{fill(s.rowAnnualDiscount, { pct: YEARLY_DISCOUNT_PERCENT })}</dt><dd>{M(-amounts.yearlySaving)}</dd></div>
                </>
              ) : (
                <div className="ap-row">
                  <dt>{fill(s.rowPlanCycle, { plan, cycle: cycleName(viewCycle) })}</dt>
                  <dd>{M(amounts.perMonth * (amounts.yearly ? 12 : 1))}</dd>
                </div>
              )}
              {discountByPercentage > 0 && (
                <div className="ap-row is-saving">
                  <dt>{fill(s.rowDiscount, { pct: discountByPercentage })}</dt>
                  <dd>{M(amounts.planCharge - amounts.perMonth * (amounts.yearly ? 12 : 1))}</dd>
                </div>
              )}
              {!hasSim && (
                <>
                  <div className="ap-row"><dt>{amounts.yearly ? s.rowSimYear : s.rowSim}</dt><dd>{M(amounts.simPerPeriod)}</dd></div>
                  {discountByPercentageSim > 0 && (
                    <div className="ap-row is-saving">
                      <dt>{fill(s.rowSimDiscount, { pct: discountByPercentageSim })}</dt>
                      <dd>{M(amounts.simCharge - amounts.simPerPeriod)}</dd>
                    </div>
                  )}
                </>
              )}
            </dl>

            <div className="ap-total">
              <span className="ap-total-label">{annualSelected ? s.totalYearly : s.totalMonthly}</span>
              <span className="ap-total-value">{M(amounts.total)}</span>
            </div>
            {annualSelected && (
              <p className="ap-equivalent">{fill(s.equivalent, { amount: M(amounts.perMonthTotal) })}</p>
            )}
            {isIls && s.vatNote && <p className="ap-fine">{s.vatNote}</p>}

            {dateLine && (
              <div className="ap-date">
                <IconCalendar className="ap-date-icon" />
                <p className="ap-date-text">
                  <span className="ap-date-label">{dateLine.label}</span>
                  {dateLine.value && <strong className="ap-date-value">{dateLine.value}</strong>}
                  {quotaPhrase && <span className="ap-date-extra">{s.orQuota}</span>}
                  {viewRenewal && <span className="ap-date-extra">{s.thenEveryYear}</span>}
                </p>
              </div>
            )}
            <p className="ap-verify-note"><IconShield className="ap-verify-icon" />{s.verifyNotCharge}</p>
          </aside>

          {/* ── 3. approvals + the button, or the card form ── */}
          {!showIframe ? (
            <section className="ap-card ap-area-action" aria-label={s.continue}>
              {consentVisible && (
                mayBeAnnualSoon && !liveRenewalApplies ? (
                  <div className="ap-skeleton ap-skeleton-consent" aria-hidden="true" />
                ) : (
                  <div className={`ap-consent ${autoRenew ? 'is-on' : ''} ${errors.renew ? 'has-error' : ''}`}>
                    <label className="ap-check">
                      <input
                        ref={renewInputRef}
                        type="checkbox"
                        checked={autoRenew}
                        onChange={(e) => handleToggleRenew(e.target.checked)}
                        aria-describedby="ap-renew-desc"
                        aria-invalid={errors.renew ? 'true' : undefined}
                      />
                      <span className="ap-check-body">
                        <span className="ap-check-title"><IconRenew className="ap-check-icon" />{s.renewLabel}</span>
                        <span className="ap-check-desc" id="ap-renew-desc">
                          {s.renewBody}
                          <span className="ap-check-desc-line">{s.renewStop}</span>
                        </span>
                      </span>
                    </label>
                    {errors.renew && (
                      <p className="ap-error" role="alert">
                        <IconAlert />
                        <span>
                          {s.renewError}
                          {offerAvailable && (
                            <>
                              {' '}
                              <button type="button" className="ap-link-btn" onClick={() => handlePickCycle('monthly')}>{s.renewSwitchMonthly}</button>
                            </>
                          )}
                        </span>
                      </p>
                    )}
                  </div>
                )
              )}

              <div className={`ap-terms ${errors.terms ? 'has-error' : ''}`}>
                <label className="ap-check ap-check-plain">
                  <input
                    ref={termsInputRef}
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => { setTermsAccepted(e.target.checked); setErrors((x) => ({ ...x, terms: false })); }}
                    aria-invalid={errors.terms ? 'true' : undefined}
                    aria-describedby={errors.terms ? 'ap-terms-error' : undefined}
                  />
                  <span className="ap-check-body">
                    <span className="ap-terms-text">
                      {s.termsPrefix}{' '}
                      <a href="/TermOfUse" target="_blank" rel="noopener noreferrer" className="ap-terms-link">{s.termsOfUse}</a>
                      {' '}{s.termsAnd}{' '}
                      <a href="/TermOfPayments" target="_blank" rel="noopener noreferrer" className="ap-terms-link">{s.termsOfPayment}</a>
                    </span>
                  </span>
                </label>
                {errors.terms && (
                  <p className="ap-error" role="alert" id="ap-terms-error"><IconAlert /><span>{s.termsError}</span></p>
                )}
              </div>

              <button type="button" className="ap-cta" onClick={handleContinue}>
                <IconLock className="ap-cta-lock" />
                <span>{s.continue}</span>
                <IconArrow className="ap-cta-arrow" />
              </button>
              <p className="ap-trust"><IconShield className="ap-trust-icon" /><span>{s.trust}</span></p>
            </section>
          ) : (
            <section className="ap-area-action ap-card-form" ref={cardSectionRef} tabIndex={-1} aria-labelledby="ap-card-title">
              <div className="ap-card-form-head">
                <div>
                  <h2 className="ap-card-title" id="ap-card-title">{s.cardTitle}</h2>
                  <p className="ap-card-hint">{s.cardInstruction}</p>
                </div>
                <span className="ap-secure"><IconLock className="ap-secure-icon" />{s.secure}</span>
              </div>
              <div className="ap-iframe-box">
                <iframe
                  src={iframeUrl}
                  title={s.iframeTitle}
                  className="ap-iframe"
                  frameBorder="0"
                  scrolling="yes"
                />
              </div>
              <p className="ap-trust"><IconShield className="ap-trust-icon" /><span>{s.trust} {s.verifyNotCharge}</span></p>
            </section>
          )}

          {/* ── 4. the questions a customer asks at this moment ── */}
          <section className="ap-area-info" aria-labelledby="ap-faq-title">
            <h2 className="ap-info-title" id="ap-faq-title">{s.faqTitle}</h2>
            <details className="ap-faq">
              <summary>{s.faqWhenQ}<IconChevron className="ap-faq-chevron" /></summary>
              <p>{s.faqWhenA}{quotaPhrase ? ` (${s.orQuota})` : ''}</p>
            </details>
            <details className="ap-faq">
              <summary>{s.faqChangeQ}<IconChevron className="ap-faq-chevron" /></summary>
              <p>{s.faqChangeA}</p>
            </details>
            {(viewRenewalApplies || offerAvailable) && (
              <details className="ap-faq">
                <summary>{s.faqStopQ}<IconChevron className="ap-faq-chevron" /></summary>
                <p>{s.faqStopA}</p>
              </details>
            )}
            <p className="ap-help">
              {s.help}{' '}
              <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ap-terms-link"><bdi dir="ltr">{isHe ? SUPPORT_PHONE : SUPPORT_PHONE_INTL}</bdi></a>
            </p>
          </section>
        </div>

        {/* ℹ️ Success/Failure handled by Tranzila redirect to /payment-success or /payment-failure */}
      </div>
    </div>
  );
};

const AddPayment = () => (
  <Suspense fallback={<div />}>
    <AddPaymentInner />
  </Suspense>
);

export default AddPayment;
