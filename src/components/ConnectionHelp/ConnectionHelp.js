'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  FaCircleCheck, FaLock, FaVideo, FaRegClock, FaArrowRight, FaArrowLeft, FaTriangleExclamation, FaRegCalendarCheck,
} from 'react-icons/fa6';
import { useLanguage } from '@/contexts/LanguageContext';
import './ConnectionHelp.css';

// A paid one-to-one session with the Gambot team - two pages, one flow (the `variant` prop):
//   connect : for an account that has not connected its Facebook / WhatsApp yet: personal help with the connection, the settings and a proper start
//             (a bot, a walkthrough of broadcasts, chats and the CRM). One hour or two hours (recommended), the visitor picks the package
//             gambot.co.il/connection-help/<org>   (products `connect` / `connect2`)
//   session : for an account that IS connected but does not work in the system (no bot, no broadcast): the same offer with its own wording
//             gambot.co.il/work-session/<org>   (products `work1` / `work2`)
// Step 1: pick a day and time (Sun-Thu 10:00-17:00 Israel time - the backend returns only the FREE slots for the product, read from the team calendar).
// Step 2: details + payment (hosted payment page in an iframe). A booking is confirmed by the payment provider's callback on the server;
// this page only shows what the server reports (polling /status). The price and the length always come from the server.
// Link: gambot.co.il/<connection-help|work-session>/<org>?name=&phone=&email=&lang=he|en
const API = (process.env.NEXT_PUBLIC_CONNECT_HELP_API || 'https://gambot.azurewebsites.net').replace(/\/$/, '');
const BASE = `${API}/api/public/connect-help`;
const SUPPORT_EMAIL = 'info@gambot.co.il';
const VARIANTS = {
  connect: { path: 'connection-help', storeKey: 'gambot_connect_help_booking_v1', products: ['connect', 'connect2'], defaultProduct: 'connect2' },
  session: { path: 'work-session', storeKey: 'gambot_work_session_booking_v1', products: ['work1', 'work2'], defaultProduct: 'work2' },
};

// What each page says about itself (the rest of the texts below is shared by both).
const V = {
  he: {
    connect: {
      title: 'ליווי אישי: מחיבור ועד שהמערכת עובדת בשבילכם',
      subtitle: 'עוד לא חיברתם את החשבון לפייסבוק? בואו נעשה את זה יחד, ונעזור לכם להתחיל לעבוד נכון מהיום הראשון.',
      perks: ['פגישת וידאו אישית עם איש צוות של גמבוט', 'חיבור החשבון והגדרות ראשוניות, ובהמשך הפגישה: בניית בוט והדרכה על הדיוורים, הצ׳אטים וה-CRM', 'שעה אחת או שעתיים, לבחירתכם. מקבלים אישור והזמנה ליומן במייל'],
      sumSession: 'ליווי אישי: חיבור, הגדרות והתחלה ({dur})',
      pkgTitle: 'כמה זמן אתם צריכים?',
      pkgs: {
        connect: { name: 'שעה אחת', desc: 'חיבור והגדרות ראשוניות, ובדרך כלל גם התחלה של בוט' },
        connect2: { name: 'שעתיים', desc: 'חיבור והגדרות, בניית בוט והדרכה על הדיוורים, הצ׳אטים וה-CRM' },
      },
      pkgSave: 'חיסכון של ₪{save} לעומת שתי שעות בנפרד',
      recommended: 'מומלץ',
    },
    session: {
      title: 'שעת עבודה אישית עם צוות גמבוט',
      subtitle: 'החשבון כבר מחובר, אבל עוד לא התחלתם לעבוד עם המערכת? בואו נשב יחד ונעזור לכם להתחיל לעבוד כמו שצריך.',
      perks: ['פגישת וידאו אישית עם איש צוות של גמבוט', 'אתם בוחרים על מה עובדים: בניית בוט, הגדרת דיוור, הדרכה על הצ׳אטים וה-CRM או כל דבר אחר', 'שעה אחת או שעתיים, לבחירתכם. מקבלים אישור והזמנה ליומן במייל'],
      sumSession: 'עבודה אישית עם צוות גמבוט ({dur})',
      pkgTitle: 'כמה זמן אתם צריכים?',
      pkgs: {
        work1: { name: 'שעה אחת', desc: 'מתאים למשימה ממוקדת, כמו בוט פשוט או הדרכה קצרה' },
        work2: { name: 'שעתיים', desc: 'מספיק זמן לבנות בוט ולעבור על שאר המערכת' },
      },
      pkgSave: 'חיסכון של ₪{save} לעומת שתי שעות בנפרד',
      recommended: 'מומלץ',
    },
  },
  en: {
    connect: {
      title: 'Personal help: from the connection to a system that works for you',
      subtitle: 'Have not connected your account to Facebook yet? Let us do it together, and help you start working the right way from day one.',
      perks: ['A personal video session with a member of the Gambot team', 'Connecting the account and the initial settings, and later in the session: building a bot and a walkthrough of broadcasts, chats and the CRM', 'One hour or two hours, your choice. You get a confirmation and a calendar invitation by e-mail'],
      sumSession: 'Personal help: connection, settings and a good start ({dur})',
      pkgTitle: 'How much time do you need?',
      pkgs: {
        connect: { name: 'One hour', desc: 'The connection and the initial settings, and usually the start of a bot too' },
        connect2: { name: 'Two hours', desc: 'The connection and settings, building a bot and a walkthrough of broadcasts, chats and the CRM' },
      },
      pkgSave: 'Save ₪{save} compared with two separate hours',
      recommended: 'Recommended',
    },
    session: {
      title: 'A personal working session with the Gambot team',
      subtitle: 'Your account is connected, but you have not started working in the system yet? Let us sit down together and help you start working properly.',
      perks: ['A personal video session with a member of the Gambot team', 'You choose what we work on: building a bot, setting up a broadcast, a walkthrough of chats and the CRM, or anything else', 'One hour or two hours, your choice. You get a confirmation and a calendar invitation by e-mail'],
      sumSession: 'Personal work with the Gambot team ({dur})',
      pkgTitle: 'How much time do you need?',
      pkgs: {
        work1: { name: 'One hour', desc: 'Good for one focused task, like a simple bot or a short walkthrough' },
        work2: { name: 'Two hours', desc: 'Enough time to build a bot and go over the rest of the system' },
      },
      pkgSave: 'Save ₪{save} compared with two separate hours',
      recommended: 'Recommended',
    },
  },
};

const T = {
  he: {
    durs: { 60: 'שעה', 120: 'שעתיים', other: '{n} דקות' },
    stepNames: ['בחירת מועד', 'תשלום'],
    step1: 'בחרו יום ושעה',
    step1Hint: 'ימים א׳–ה׳, \u206610:00–17:00\u2069 (שעון ישראל). משך הפגישה: {min} דקות.',
    loading: 'טוענים מועדים פנויים...',
    loadError: 'לא הצלחנו לטעון את המועדים הפנויים כרגע.',
    retry: 'נסו שוב',
    noSlots: 'אין כרגע מועדים פנויים. נסו שוב מאוחר יותר, או כתבו לנו ל-{mail}.',
    chosen: 'המועד שנבחר',
    pickFirst: 'בחרו שעה כדי להמשיך',
    cont: 'המשך לתשלום',
    step2: 'פרטים ותשלום',
    change: 'שינוי מועד',
    name: 'שם מלא',
    phone: 'טלפון',
    email: 'אימייל',
    emailHint: 'לשם שליחת האישור וההזמנה ליומן',
    goPay: 'לתשלום מאובטח',
    working: 'רגע...',
    sumVat: 'מע״מ',
    sumTotal: 'סה״כ לתשלום',
    held: 'המועד שמור עבורך עוד {time}',
    heldOver: 'זמן השמירה הסתיים. אם כבר שילמתם, האישור יגיע במייל. אחרת בחרו מועד מחדש.',
    secure: 'התשלום מתבצע בדף סליקה מאובטח. פרטי האשראי אינם נשמרים אצלנו.',
    processing: 'התשלום התקבל, מאשרים את הפגישה...',
    processingNote: 'אפשר להישאר בדף. אם סגרתם אותו, האישור יישלח אליכם במייל.',
    payFailed: 'התשלום לא הושלם.',
    payRetry: 'נסו שוב',
    doneTitle: 'הפגישה נקבעה!',
    doneText: 'שלחנו אישור והזמנה ליומן אל {email}.',
    join: 'קישור לפגישה',
    joinLater: 'קישור לפגישה יישלח אליכם במייל.',
    reviewTitle: 'התשלום התקבל',
    reviewText: 'נתקלנו בבעיה קטנה בקביעת המועד. ניצור איתכם קשר בהקדם כדי לתאם פגישה. אין צורך לשלם שוב.',
    backToSlots: 'זמן ההזמנה הסתיים. בחרו מועד מחדש. אם כבר חויבתם, האישור יישלח אליכם במייל.',
    support: 'שאלות? {mail}',
    lang: 'English',
    errors: {
      invalid_name: 'נא למלא שם מלא.',
      invalid_phone: 'מספר הטלפון אינו תקין.',
      invalid_email: 'כתובת האימייל אינה תקינה.',
      invalid_slot: 'בחרו מועד.',
      slot_taken: 'המועד שבחרתם נתפס ממש עכשיו. בחרו מועד אחר.',
      too_many_holds: 'יש כרגע יותר מדי הזמנות פתוחות. נסו שוב בעוד כמה דקות.',
      payment_unavailable: 'התשלום אינו זמין כרגע. נסו שוב בעוד רגע.',
      rate_limited: 'יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.',
      invalid_product: 'החבילה שנבחרה אינה זמינה. רעננו את הדף ונסו שוב.',
      disabled: 'קביעת הפגישות סגורה כרגע.',
      generic: 'משהו השתבש. נסו שוב.',
    },
  },
  en: {
    durs: { 60: '1 hour', 120: '2 hours', other: '{n} minutes' },
    stepNames: ['Choose a time', 'Payment'],
    step1: 'Choose a day and time',
    step1Hint: 'Sunday–Thursday, \u206610:00–17:00\u2069 (Israel time). Session length: {min} minutes.',
    loading: 'Loading available times...',
    loadError: 'We could not load the available times right now.',
    retry: 'Try again',
    noSlots: 'There are no free times right now. Please try again later, or write to us at {mail}.',
    chosen: 'Selected time',
    pickFirst: 'Pick a time to continue',
    cont: 'Continue to payment',
    step2: 'Details and payment',
    change: 'Change time',
    name: 'Full name',
    phone: 'Phone',
    email: 'E-mail',
    emailHint: 'We send the confirmation and calendar invitation here',
    goPay: 'Pay securely',
    working: 'One moment...',
    sumVat: 'VAT',
    sumTotal: 'Total',
    held: 'This time is held for you for {time}',
    heldOver: 'The hold has ended. If you already paid, the confirmation will arrive by e-mail. Otherwise please choose a time again.',
    secure: 'Payment is made on a secure payment page. We do not store your card details.',
    processing: 'Payment received, confirming your session...',
    processingNote: 'You can stay on this page. If you close it, the confirmation will be e-mailed to you.',
    payFailed: 'The payment was not completed.',
    payRetry: 'Try again',
    doneTitle: 'Your session is booked!',
    doneText: 'We sent a confirmation and a calendar invitation to {email}.',
    join: 'Meeting link',
    joinLater: 'The meeting link will be e-mailed to you.',
    reviewTitle: 'Payment received',
    reviewText: 'We hit a small problem booking the time. We will contact you shortly to arrange the session. There is no need to pay again.',
    backToSlots: 'The reservation time ended. Please choose a time again. If you were already charged, the confirmation will be e-mailed to you.',
    support: 'Questions? {mail}',
    lang: 'עברית',
    errors: {
      invalid_name: 'Please enter your full name.',
      invalid_phone: 'The phone number is not valid.',
      invalid_email: 'The e-mail address is not valid.',
      invalid_slot: 'Please choose a time.',
      slot_taken: 'That time was just taken. Please choose another one.',
      too_many_holds: 'There are too many open reservations right now. Please try again in a few minutes.',
      payment_unavailable: 'Payment is not available right now. Please try again in a moment.',
      rate_limited: 'Too many attempts. Please try again in a few minutes.',
      invalid_product: 'The selected package is not available. Please refresh the page and try again.',
      disabled: 'Booking is closed right now.',
      generic: 'Something went wrong. Please try again.',
    },
  },
};

const fill = (s, p) => String(s).replace(/\{(\w+)\}/g, (_, k) => (p && p[k] !== undefined ? p[k] : `{${k}}`));
const pad = (n) => String(n).padStart(2, '0');
const money = (n) => Number(n).toLocaleString('en-US', Number(n) % 1 === 0 ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const addMinutes = (hhmm, m) => {
  const [h, mi] = hhmm.split(':').map(Number);
  const t = h * 60 + mi + m;
  return `${pad(Math.floor(t / 60) % 24)}:${pad(t % 60)}`;
};
const splitKey = (key) => { const [date, time] = String(key).split('T'); return { date, time }; };
const fmtDate = (date, lang, opts) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'he-IL', { ...opts, timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
const isEmail = (s) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(s);
const phoneDigits = (s) => String(s || '').replace(/\D/g, '');

function readStore(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}
function writeStore(key, v) {
  try { if (v) localStorage.setItem(key, JSON.stringify(v)); else localStorage.removeItem(key); } catch { /* private mode */ }
}

export default function ConnectionHelp({ variant = 'connect' }) {
  const { currentLanguage, setCurrentLanguage } = useLanguage();
  const lang = currentLanguage === 'en' ? 'en' : 'he';
  const t = T[lang];
  const vc = VARIANTS[variant] || VARIANTS.connect;
  const v = V[lang][vc === VARIANTS.session ? 'session' : 'connect'];
  const isSession = vc === VARIANTS.session;
  const dir = lang === 'en' ? 'ltr' : 'rtl';

  const [org, setOrg] = useState('');
  const [product, setProduct] = useState(vc.defaultProduct);   // connect | connect2 | work1 | work2 (the server decides the length and the price)
  const [data, setData] = useState(null);            // { product, slots, pricing, slotMinutes, products }
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [step, setStep] = useState('slots');          // slots | pay | done
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState('');               // yyyy-MM-ddTHH:mm (Israel local)
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [booking, setBooking] = useState(null);       // { bookingId, paymentUrl, holdExpiresAt, slotLocal }
  const [phase, setPhase] = useState('form');         // form | paying | processing | failed
  const [iframeKey, setIframeKey] = useState(0);
  const [result, setResult] = useState(null);         // { status, joinUrl, email, name, slotLocal, slotEndLocal }
  const [now, setNow] = useState(() => Date.now());
  const topRef = useRef(null);

  const scrollTop = () => { try { topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch { /* old browsers */ } };

  // ── slots ──────────────────────────────────────────────────────────────
  // `forProduct`: the package to load the free times for (the one just chosen); none = the current one
  const loadSlots = useCallback(async (forProduct) => {
    const p = typeof forProduct === 'string' ? forProduct : product;
    setLoading(true); setLoadError('');
    try {
      const res = await fetch(`${BASE}/slots?product=${encodeURIComponent(p)}`);
      const j = await res.json().catch(() => null);
      if (!res.ok || !j?.success) throw new Error(j?.error || 'error');
      setData(j);
      setDay((cur) => (cur && j.slots.some((k) => k.startsWith(cur)) ? cur : (j.slots[0] ? splitKey(j.slots[0]).date : '')));
      setSlot((cur) => (cur && j.slots.includes(cur) ? cur : ''));
    } catch (e) {
      setLoadError(t.loadError);
    } finally {
      setLoading(false);
    }
  }, [t.loadError, product]);

  // ── status handling ────────────────────────────────────────────────────
  const backToSlots = useCallback((message) => {
    writeStore(vc.storeKey, null);
    setBooking(null); setPhase('form'); setStep('slots'); setNotice(message || '');
    loadSlots(); scrollTop();
  }, [loadSlots, vc.storeKey]);

  const handleStatus = useCallback((j) => {
    if (!j) return;
    if (!j.success) { if (j.error === 'not_found') backToSlots(''); return; }
    switch (j.status) {
      case 'confirmed':
        writeStore(vc.storeKey, null); setResult(j); setStep('done'); scrollTop(); break;
      case 'needs_review':
        writeStore(vc.storeKey, null); setResult({ status: 'needs_review' }); setStep('done'); scrollTop(); break;
      case 'processing':
        setPhase('processing'); break;
      case 'expired': case 'released': case 'failed':
        backToSlots(t.backToSlots); break;
      default: break;   // held: keep waiting
    }
  }, [backToSlots, t.backToSlots, vc.storeKey]);

  // first load: query-string prefill, org from the link, resume an open booking
  useEffect(() => {
    const parts = window.location.pathname.replace(/\/+$/, '').split('/');
    const i = parts.indexOf(vc.path);
    const qs = new URLSearchParams(window.location.search);
    const fromPath = i >= 0 && parts[i + 1] ? decodeURIComponent(parts[i + 1]) : '';
    setOrg((fromPath || qs.get('org') || '').trim());
    // the link of an English message / e-mail opens the page in English (the visitor can still switch with the button)
    const wantedLang = (qs.get('lang') || '').toLowerCase();
    if (wantedLang === 'en' || wantedLang === 'he') setCurrentLanguage(wantedLang);
    setForm({ name: (qs.get('name') || '').slice(0, 80), phone: (qs.get('phone') || '').slice(0, 30), email: (qs.get('email') || '').slice(0, 200) });

    // an open booking decides the package (its length and price are what the payment step shows)
    const saved = readStore(vc.storeKey);
    const savedProduct = vc.products.includes(saved?.product) ? saved.product : vc.defaultProduct;
    if (savedProduct !== product) setProduct(savedProduct);
    loadSlots(savedProduct);

    if (saved?.bookingId && saved?.holdExpiresAt && new Date(saved.holdExpiresAt).getTime() > Date.now() - 60 * 60 * 1000) {
      (async () => {
        try {
          const res = await fetch(`${BASE}/status/${encodeURIComponent(saved.bookingId)}`);
          const j = await res.json().catch(() => null);
          if (j?.success && (j.status === 'held' || j.status === 'processing')) {
            setBooking(saved); setSlot(saved.slotLocal || ''); setForm((f) => ({ ...f, ...(saved.form || {}) }));
            setPhase(j.status === 'processing' ? 'processing' : 'paying'); setStep('pay');
          } else if (j?.success && (j.status === 'confirmed' || j.status === 'needs_review')) {
            handleStatus(j);
          } else writeStore(vc.storeKey, null);
        } catch { /* keep the stored booking, the page works without it */ }
      })();
    } else if (saved) writeStore(vc.storeKey, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // poll the server while a payment is open
  useEffect(() => {
    if (step !== 'pay' || !booking || phase === 'form') return undefined;
    let stop = false;
    const tick = async () => {
      try {
        const res = await fetch(`${BASE}/status/${encodeURIComponent(booking.bookingId)}`);
        const j = await res.json().catch(() => null);
        if (!stop) handleStatus(j);
      } catch { /* try again on the next tick */ }
    };
    const id = setInterval(tick, phase === 'processing' ? 2000 : 4000);
    return () => { stop = true; clearInterval(id); };
  }, [step, booking, phase, handleStatus]);

  // the payment page (inside the iframe) tells us when the card was accepted / declined; the server stays the judge
  useEffect(() => {
    const onMessage = (ev) => {
      const d = ev?.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === 'payment_success' || d.Response === '000') setPhase((p) => (p === 'paying' || p === 'failed' ? 'processing' : p));
      else if (d.type === 'payment_failed') setPhase((p) => (p === 'paying' ? 'failed' : p));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (step !== 'pay' || !booking) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [step, booking]);

  // ── derived ────────────────────────────────────────────────────────────
  const days = useMemo(() => {
    const map = new Map();
    (data?.slots || []).forEach((k) => { const { date, time } = splitKey(k); if (!map.has(date)) map.set(date, []); map.get(date).push(time); });
    return Array.from(map.entries()).map(([date, times]) => ({ date, times }));
  }, [data]);
  const dayTimes = days.find((d) => d.date === day)?.times || [];
  const minutes = data?.slotMinutes || 60;
  const pricing = data?.pricing;
  const durText = t.durs[minutes] || fill(t.durs.other, { n: minutes });
  // the packages of the page (one hour / two hours), with the length and the price the server reports
  const oneHourId = vc.products[0];
  const twoHoursId = vc.products[1];
  const packages = vc.products.map((id) => (data?.products || []).find((p) => p.id === id)).filter(Boolean);
  const priceOf = (id) => packages.find((p) => p.id === id)?.pricing?.beforeVat;
  const saving = priceOf(oneHourId) && priceOf(twoHoursId) ? Math.round(2 * priceOf(oneHourId) - priceOf(twoHoursId)) : 0;
  const remaining = booking ? Math.max(0, Math.floor((new Date(booking.holdExpiresAt).getTime() - now) / 1000)) : 0;
  const timeLeft = `${pad(Math.floor(remaining / 60))}:${pad(remaining % 60)}`;
  const slotDate = slot ? splitKey(slot) : null;

  // ── actions ────────────────────────────────────────────────────────────
  const goPay = () => { if (!slot) return; setNotice(''); setFormError(''); setStep('pay'); setPhase('form'); scrollTop(); };

  const changeSlot = () => {
    if (booking) {
      try { fetch(`${BASE}/release`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ bookingId: booking.bookingId }), keepalive: true }); } catch { /* best effort */ }
    }
    writeStore(vc.storeKey, null); setBooking(null); setPhase('form'); setStep('slots'); setNotice('');
    loadSlots(); scrollTop();
  };

  // the visitor picks the one-hour or the two-hour package; the free times are those of that length
  const choosePackage = (id) => {
    if (id === product || loading) return;
    setProduct(id); setSlot(''); setNotice('');
    loadSlots(id);
  };

  const checkout = async (e) => {
    e.preventDefault();
    if (busy) return;
    const name = form.name.trim(); const email = form.email.trim();
    if (name.length < 2) return setFormError(t.errors.invalid_name);
    const digits = phoneDigits(form.phone);
    if (digits.length < 8 || digits.length > 15) return setFormError(t.errors.invalid_phone);
    if (!isEmail(email)) return setFormError(t.errors.invalid_email);
    setFormError(''); setBusy(true);
    try {
      const res = await fetch(`${BASE}/checkout`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone: form.phone.trim(), email, slot, lang, org, product }),
      });
      const j = await res.json().catch(() => null);
      if (!res.ok || !j?.success) {
        const code = j?.error || 'generic';
        if (code === 'slot_taken') { setStep('slots'); setNotice(t.errors.slot_taken); loadSlots(); scrollTop(); }
        else setFormError(t.errors[code] || t.errors.generic);
        return;
      }
      const b = { bookingId: j.bookingId, paymentUrl: j.paymentUrl, holdExpiresAt: j.holdExpiresAt, slotLocal: slot, product, form: { name, phone: form.phone.trim(), email } };
      writeStore(vc.storeKey, b); setBooking(b); setPhase('paying'); setNow(Date.now());
    } catch {
      setFormError(t.errors.generic);
    } finally {
      setBusy(false);
    }
  };

  const Arrow = lang === 'en' ? FaArrowRight : FaArrowLeft;
  // only an https payment page is framed (a local http page is allowed in development builds, for testing with a mock)
  const payUrlOk = !!booking?.paymentUrl && (/^https:\/\//i.test(booking.paymentUrl)
    || (process.env.NODE_ENV !== 'production' && /^http:\/\/localhost[:/]/i.test(booking.paymentUrl)));
  const stepIdx = step === 'slots' ? 0 : 1;

  return (
    <div className="ch-root" dir={dir} lang={lang}>
      <header className="ch-top">
        <a className="ch-brand" href="https://gambot.co.il/" aria-label="Gambot">
          <Image src="/apple-touch-icon.png" alt="" width={34} height={34} className="ch-brand-logo" />
          <span>Gambot</span>
        </a>
        <button type="button" className="ch-lang" onClick={() => setCurrentLanguage(lang === 'en' ? 'he' : 'en')}>{t.lang}</button>
      </header>

      <main className="ch-main" ref={topRef}>
        <section className="ch-hero">
          <h1>{v.title}</h1>
          <p>{v.subtitle}</p>
          <ul className="ch-perks">
            {v.perks.map((p) => (<li key={p}><FaCircleCheck aria-hidden="true" /><span>{fill(p, { min: minutes })}</span></li>))}
          </ul>
        </section>

        {step !== 'done' && (
          <ol className="ch-steps" aria-label="steps">
            {t.stepNames.map((n, i) => (
              <li key={n} className={`ch-stepdot${i === stepIdx ? ' is-active' : ''}${i < stepIdx ? ' is-done' : ''}`} aria-current={i === stepIdx ? 'step' : undefined}>
                <span className="ch-stepnum">{i < stepIdx ? <FaCircleCheck aria-hidden="true" /> : i + 1}</span>
                <span className="ch-stepname">{n}</span>
              </li>
            ))}
          </ol>
        )}

        {notice && <div className="ch-notice" role="alert"><FaTriangleExclamation aria-hidden="true" /><span>{notice}</span></div>}

        {/* ── STEP 1: choose a time ── */}
        {step === 'slots' && (
          <section className="ch-card" aria-labelledby="ch-s1">
            {packages.length > 0 && (
              <div className="ch-pkgs" role="radiogroup" aria-label={v.pkgTitle}>
                <h2 className="ch-pkgs-title">{v.pkgTitle}</h2>
                <div className="ch-pkg-list">
                  {packages.map((p) => {
                    const info = v.pkgs[p.id] || { name: p.id, desc: '' };
                    const on = p.id === product;
                    return (
                      <button key={p.id} type="button" role="radio" aria-checked={on} disabled={loading && !on}
                        className={`ch-pkg${on ? ' is-on' : ''}${p.id === twoHoursId ? ' is-rec' : ''}`} onClick={() => choosePackage(p.id)}>
                        {p.id === twoHoursId && <span className="ch-pkg-badge">{v.recommended}</span>}
                        <span className="ch-pkg-name">{info.name}</span>
                        <span className="ch-pkg-price">
                          <bdi dir="ltr">₪{money(p.pricing.beforeVat)}</bdi>
                          <small>{lang === 'en' ? '+ VAT' : '+ מע״מ'}</small>
                        </span>
                        <span className="ch-pkg-desc">{info.desc}</span>
                        {p.id === twoHoursId && saving > 0 && <span className="ch-pkg-save">{fill(v.pkgSave, { save: saving })}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <h2 id="ch-s1">{t.step1}</h2>
            <p className="ch-hint">{fill(t.step1Hint, { min: minutes })}</p>

            {loading && <div className="ch-loading" role="status"><span className="ch-spin" />{t.loading}</div>}
            {!loading && loadError && (
              <div className="ch-empty"><p>{loadError}</p><button type="button" className="ch-btn ch-btn-ghost" onClick={loadSlots}>{t.retry}</button></div>
            )}
            {!loading && !loadError && days.length === 0 && <div className="ch-empty"><p>{fill(t.noSlots, { mail: SUPPORT_EMAIL })}</p></div>}

            {!loading && !loadError && days.length > 0 && (
              <>
                <div className="ch-days" role="tablist" aria-label={t.step1}>
                  {days.map((d) => (
                    <button key={d.date} type="button" role="tab" aria-selected={d.date === day}
                      className={`ch-day${d.date === day ? ' is-on' : ''}`} onClick={() => { setDay(d.date); setSlot(''); }}>
                      <span className="ch-day-w">{fmtDate(d.date, lang, { weekday: 'short' })}</span>
                      <span className="ch-day-d">{fmtDate(d.date, lang, { day: 'numeric' })}</span>
                      <span className="ch-day-m">{fmtDate(d.date, lang, { month: 'short' })}</span>
                    </button>
                  ))}
                </div>
                <div className="ch-times" role="group" aria-label={fmtDate(day, lang, { weekday: 'long', day: 'numeric', month: 'long' })}>
                  {dayTimes.map((tm) => {
                    const key = `${day}T${tm}`;
                    return (
                      <button key={key} type="button" aria-pressed={slot === key} className={`ch-time${slot === key ? ' is-on' : ''}`} onClick={() => setSlot(key)}>
                        <FaRegClock aria-hidden="true" />
                        <span dir="ltr">{tm}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="ch-foot">
                  <div className="ch-picked" aria-live="polite">
                    {slotDate ? (
                      <>
                        <span className="ch-picked-l">{t.chosen}</span>
                        <strong>{fmtDate(slotDate.date, lang, { weekday: 'long', day: 'numeric', month: 'long' })}, <bdi dir="ltr">{slotDate.time}–{addMinutes(slotDate.time, minutes)}</bdi></strong>
                      </>
                    ) : <span className="ch-picked-l">{t.pickFirst}</span>}
                  </div>
                  <button type="button" className="ch-btn ch-btn-primary" disabled={!slot} onClick={goPay}>
                    <span>{t.cont}</span><Arrow aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {/* ── STEP 2: details + payment ── */}
        {step === 'pay' && slotDate && (
          <section className="ch-card" aria-labelledby="ch-s2">
            <h2 id="ch-s2">{t.step2}</h2>

            <div className="ch-summary">
              <div className="ch-sum-when">
                <FaRegCalendarCheck aria-hidden="true" />
                <div>
                  <strong>{fmtDate(slotDate.date, lang, { weekday: 'long', day: 'numeric', month: 'long' })}</strong>
                  <span dir="ltr">{slotDate.time}–{addMinutes(slotDate.time, minutes)}</span>
                </div>
                {(phase === 'form' || phase === 'failed') && <button type="button" className="ch-link" onClick={changeSlot}>{t.change}</button>}
              </div>
              {pricing && (
                <dl className="ch-sum-rows">
                  <div><dt>{fill(v.sumSession, { dur: durText })}</dt><dd><bdi dir="ltr">₪{money(pricing.beforeVat)}</bdi></dd></div>
                  <div><dt>{t.sumVat} ({money(pricing.vatPercent)}%)</dt><dd><bdi dir="ltr">₪{money(pricing.vat)}</bdi></dd></div>
                  <div className="ch-sum-total"><dt>{t.sumTotal}</dt><dd><bdi dir="ltr">₪{money(pricing.total)}</bdi></dd></div>
                </dl>
              )}
            </div>

            {phase === 'form' && (
              <form className="ch-form" onSubmit={checkout} noValidate>
                <label>
                  <span>{t.name}</span>
                  <input type="text" autoComplete="name" value={form.name} maxLength={80} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </label>
                <label>
                  <span>{t.phone}</span>
                  <input type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={form.phone} maxLength={30} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                </label>
                <label>
                  <span>{t.email}</span>
                  <input type="email" inputMode="email" autoComplete="email" dir="ltr" value={form.email} maxLength={200} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  <small>{t.emailHint}</small>
                </label>
                {formError && <div className="ch-error" role="alert">{formError}</div>}
                <button type="submit" className="ch-btn ch-btn-primary ch-btn-wide" disabled={busy}>
                  <FaLock aria-hidden="true" /><span>{busy ? t.working : t.goPay}</span>
                </button>
                <p className="ch-secure"><FaLock aria-hidden="true" />{t.secure}</p>
              </form>
            )}

            {phase === 'paying' && booking && (
              <div className="ch-pay">
                <div className={`ch-hold${remaining === 0 ? ' is-over' : ''}`} role="timer" aria-live="off">
                  <FaRegClock aria-hidden="true" />
                  <span>{remaining > 0 ? fill(t.held, { time: timeLeft }) : t.heldOver}</span>
                </div>
                {payUrlOk && <iframe key={iframeKey} className="ch-iframe" src={booking.paymentUrl} title={t.goPay} allow="payment" />}
                <p className="ch-secure"><FaLock aria-hidden="true" />{t.secure}</p>
                {remaining === 0 && <button type="button" className="ch-btn ch-btn-ghost" onClick={changeSlot}>{t.change}</button>}
              </div>
            )}

            {phase === 'failed' && (
              <div className="ch-pay ch-center">
                <div className="ch-error" role="alert">{t.payFailed}</div>
                <button type="button" className="ch-btn ch-btn-primary" onClick={() => { setIframeKey((k) => k + 1); setPhase('paying'); }}>{t.payRetry}</button>
              </div>
            )}

            {phase === 'processing' && (
              <div className="ch-pay ch-center" role="status">
                <span className="ch-spin ch-spin-lg" />
                <h3>{t.processing}</h3>
                <p>{t.processingNote}</p>
              </div>
            )}
          </section>
        )}

        {/* ── DONE ── */}
        {step === 'done' && result && (
          <section className="ch-card ch-done" role="status">
            {result.status === 'confirmed' ? (
              <>
                <FaCircleCheck className="ch-done-icon" aria-hidden="true" />
                <h2>{t.doneTitle}</h2>
                {result.slotLocal && (
                  <p className="ch-done-when">
                    {fmtDate(splitKey(result.slotLocal).date, lang, { weekday: 'long', day: 'numeric', month: 'long' })}, <bdi dir="ltr">{splitKey(result.slotLocal).time}–{splitKey(result.slotEndLocal).time}</bdi>
                  </p>
                )}
                <p>{fill(t.doneText, { email: result.email || form.email })}</p>
                {result.joinUrl
                  ? <a className="ch-btn ch-btn-primary" href={result.joinUrl} target="_blank" rel="noopener noreferrer"><FaVideo aria-hidden="true" /><span>{t.join}</span></a>
                  : <p className="ch-hint">{t.joinLater}</p>}
              </>
            ) : (
              <>
                <FaCircleCheck className="ch-done-icon" aria-hidden="true" />
                <h2>{t.reviewTitle}</h2>
                <p>{t.reviewText}</p>
              </>
            )}
          </section>
        )}
      </main>

      <footer className="ch-bottom">{fill(t.support, { mail: '' })}<a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></footer>
    </div>
  );
}
