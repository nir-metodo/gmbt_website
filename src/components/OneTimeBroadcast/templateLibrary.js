/*
 * Ready-made WhatsApp templates for the one-time broadcast wizard.
 *
 * The one-time broadcast carries SERVICE messages only (the server refuses anything that does not read as one): confirmations and
 * reminders for guests who already confirmed attendance, joining a WhatsApp group or channel, conference / webinar / event details and reminders, and one-off updates.
 * The texts below are written the way Meta's service (UTILITY) messages look in practice: plain logistics, the facts of the event,
 * one neutral request, no invitation or hype wording, no emojis, no exclamation marks, no perks.
 *
 * Bodies use concept tokens — {{name}} {{subject}} {{date}} {{time}} {{place}} — which applyLibraryTemplate() maps to the
 * customer's Excel columns by header synonyms. A concept with no matching column becomes plain text instead
 * (the name falls back to "לקוח/ה יקר/ה"; the others become a [placeholder] the customer must complete — the wizard
 * blocks the order until no [placeholder] is left). Link / call buttons come without an address on purpose: the
 * customer fills in their own. Quick-reply buttons ship with a ready auto-reply the customer can edit.
 */

export const LIB_DOMAINS = [
  { id: 'rsvp', label: 'אישורי הגעה (למי שאישר)', icon: '✅' },
  { id: 'group', label: 'הצטרפות לקבוצה / ערוץ', icon: '👥' },
  { id: 'event', label: 'כנס / וובינר / הרצאה', icon: '🎟️' },
  { id: 'update', label: 'עדכון חד פעמי', icon: '📣' },
];

export const LIB_TEMPLATES = [
  // ── אישורי הגעה ──
  // Meta: a message is a service (UTILITY) message only when it is about something the recipient already did. A first-contact invitation or a
  // request to confirm attendance is MARKETING (Meta's own example), however factual. These texts are for guests who ALREADY confirmed
  // (tested live: this wording was approved by Meta as UTILITY, with and without an image header).
  {
    id: 'rsvp-confirmed', domain: 'rsvp', title: 'אישור הגעה שהתקבל + פרטי האירוע (למי שאישר)',
    body: 'שלום {{name}}, אישור ההגעה שלך לאירוע {{subject}} נקלט במערכת.\nתזכורת לפרטי האירוע:\nמועד: {{date}} בשעה {{time}}\nמקום: {{place}}\n\nלשינוי או ביטול של אישור ההגעה ניתן להיכנס לטופס בלחצן למטה.',
    buttons: [
      { type: 'URL', text: 'שינוי אישור הגעה' },
    ],
  },
  {
    // only for recipients who really asked to receive the invitation (e.g. left their number in a form for it) - the text says so
    id: 'rsvp-requested-invitation', domain: 'rsvp', title: 'שליחת ההזמנה למי שביקש לקבל אותה (ההזמנה בתמונה)',
    body: 'שלום, בהמשך לבקשתך לקבל את ההזמנה ל{{subject}}, ההזמנה מצורפת בתמונה, עם מועד ומקום האירוע.\nלאישור ההגעה ניתן להשתמש בלחצן למטה.',
    buttons: [
      { type: 'URL', text: 'אישור הגעה' },
    ],
  },
  {
    id: 'rsvp-reminder', domain: 'rsvp', title: 'תזכורת לאירוע (למי שאישר הגעה)',
    body: 'שלום {{name}}, תזכורת: האירוע {{subject}}, שאישרת הגעה אליו, יתקיים בתאריך {{date}} בשעה {{time}}.\nמקום: {{place}}.\nאם חל שינוי בתכניות שלך, ניתן לעדכן אותנו בלחצן למטה.',
    buttons: [
      { type: 'QUICK_REPLY', text: 'לא אוכל להגיע', autoReply: 'תודה על העדכון, רשמנו שלא תוכל/י להגיע.' },
      { type: 'URL', text: 'לפרטי האירוע' },
    ],
  },

  // ── הצטרפות לקבוצה / ערוץ ──
  {
    id: 'group-whatsapp', domain: 'group', title: 'קישור להצטרפות לקבוצת וואטסאפ',
    body: 'שלום {{name}}, קישור להצטרפות לקבוצת הוואטסאפ: {{subject}}.\nהקבוצה משמשת להודעות ועדכונים בנושא זה בלבד. ההצטרפות בלחיצה על הלחצן למטה, וניתן לעזוב את הקבוצה בכל עת.',
    buttons: [
      { type: 'URL', text: 'להצטרפות לקבוצה' },
    ],
  },
  {
    id: 'group-channel', domain: 'group', title: 'קישור להצטרפות לערוץ עדכונים',
    body: 'שלום {{name}}, קישור להצטרפות לערוץ הוואטסאפ: {{subject}}.\nהערוץ משמש לפרסום עדכונים בנושא זה. ההצטרפות בלחיצה על הלחצן למטה, וניתן לעזוב את הערוץ בכל עת.',
    buttons: [
      { type: 'URL', text: 'להצטרפות לערוץ' },
    ],
  },

  // ── כנס / וובינר / הרצאה ──
  {
    id: 'event-webinar', domain: 'event', title: 'פרטי הצטרפות לוובינר / מפגש מקוון',
    body: 'שלום {{name}}, פרטי ההשתתפות במפגש המקוון: {{subject}}.\nמועד: {{date}} בשעה {{time}}.\nקישור ההצטרפות בלחצן למטה. מומלץ להתחבר מספר דקות לפני תחילת המפגש.',
    buttons: [
      { type: 'URL', text: 'להצטרפות למפגש' },
    ],
  },
  {
    id: 'event-conference', domain: 'event', title: 'פרטי כנס / אירוע',
    body: 'שלום {{name}}, להלן פרטי האירוע: {{subject}}.\nמועד: {{date}} בשעה {{time}}.\nמקום: {{place}}.\nלפרטים נוספים ולמסלול ההגעה ניתן להשתמש בלחצן למטה.',
    buttons: [
      { type: 'URL', text: 'לפרטים נוספים' },
    ],
  },
  {
    id: 'event-reminder', domain: 'event', title: 'תזכורת לכנס / וובינר / הרצאה',
    body: 'שלום {{name}}, תזכורת: {{subject}} מתקיים בתאריך {{date}} בשעה {{time}}.\nאם חל שינוי בתכניות שלך, ניתן לעדכן אותנו בלחצן למטה.',
    buttons: [
      { type: 'QUICK_REPLY', text: 'לא אוכל להגיע', autoReply: 'תודה על העדכון, רשמנו שלא תוכל/י להגיע.' },
      { type: 'URL', text: 'לפרטי האירוע' },
    ],
  },

  // ── עדכון חד פעמי ──
  {
    id: 'update-event-change', domain: 'update', title: 'שינוי במועד / במיקום האירוע',
    body: 'שלום {{name}}, עדכון לגבי האירוע: {{subject}}.\nהמועד החדש: {{date}} בשעה {{time}}. מקום: {{place}}.\nמתנצלים על אי הנוחות.',
    buttons: [
      { type: 'QUICK_REPLY', text: 'קיבלתי, תודה', autoReply: 'תודה על העדכון.' },
      { type: 'QUICK_REPLY', text: 'לא אוכל להגיע', autoReply: 'תודה על העדכון, רשמנו שלא תוכל/י להגיע.' },
    ],
  },
  {
    id: 'update-new-number', domain: 'update', title: 'עברנו למספר וואטסאפ חדש',
    body: 'שלום {{name}}, עדכון חד פעמי: מעכשיו אנחנו זמינים בוואטסאפ במספר הזה.\nאפשר לשמור אותו ולפנות אלינו בכל שאלה. תודה שאתם איתנו.',
    buttons: [
      { type: 'QUICK_REPLY', text: 'קיבלתי, תודה', autoReply: 'תודה! שמרנו אותך ונשמח לעמוד לשירותך 🙏' },
    ],
  },
  {
    id: 'update-address', domain: 'update', title: 'מעבר לכתובת חדשה / סניף חדש',
    body: 'שלום {{name}}, רצינו לעדכן שעברנו לכתובת חדשה, ושעות הפעילות נשארו כפי שהיו.',
    buttons: [
      { type: 'URL', text: 'לניווט לכתובת החדשה' },
      { type: 'PHONE_NUMBER', text: 'התקשרו אלינו' },
    ],
  },
  {
    id: 'update-closure', domain: 'update', title: 'שינוי חריג / סגירה זמנית',
    body: 'שלום {{name}}, רצינו לעדכן אותך על שינוי חד פעמי: בתאריך {{date}} נהיה סגורים או נפעל בשעות מצומצמות.\nמתנצלים על אי הנוחות, ונחזור לפעילות רגילה מיד לאחר מכן.',
    buttons: [
      { type: 'QUICK_REPLY', text: 'קיבלתי, תודה', autoReply: 'תודה על ההבנה! נשמח לראותך בחזרה בפעילות הרגילה 🙏' },
      { type: 'PHONE_NUMBER', text: 'צרו קשר' },
    ],
  },
];

// concept → how to find a column for it, and what to use when the customer's file has none
const CONCEPTS = {
  name: { rx: /שם|name|לקוח|customer|contact/i, prefer: /פרטי|first/i, fallback: 'לקוח/ה יקר/ה', literal: 'לקוח/ה יקר/ה' },
  subject: { rx: /אירוע|כנס|וובינר|ובינר|הרצאה|מפגש|קבוצה|ערוץ|נושא|event|webinar|group|channel|subject|topic/i, fallback: 'האירוע', literal: '[שם האירוע / הקבוצה]' },
  date: { rx: /תאריך|date|יום|day/i, fallback: 'בקרוב', literal: '[תאריך]' },
  time: { rx: /שעה|time|hour/i, fallback: 'השעה שנקבעה', literal: '[שעה]' },
  place: { rx: /מקום|מיקום|כתובת|אולם|place|location|venue|address/i, fallback: 'המקום שנקבע', literal: '[מקום האירוע]' },
};

/**
 * Turns a library template into editor state for the customer's file.
 * Returns { spec: {headerType, header, headerMedia: null, body, buttons}, fallbacks, placeholders: [string] }.
 */
export function applyLibraryTemplate(tpl, headers, newButton) {
  const fallbacks = {};
  const placeholders = [];
  const body = tpl.body.replace(/\{\{(\w+)\}\}/g, (m, key) => {
    const c = CONCEPTS[key];
    if (!c) return m;
    const cands = headers.filter((h) => c.rx.test(h));
    const col = (c.prefer && cands.find((h) => c.prefer.test(h))) || cands.sort((a, b) => a.length - b.length)[0];
    if (col) {
      fallbacks[col] = fallbacks[col] || c.fallback;
      return `{{${col}}}`;
    }
    if (c.literal.startsWith('[')) placeholders.push(c.literal);
    return c.literal;
  });
  return {
    spec: {
      headerType: tpl.header ? 'TEXT' : 'NONE',
      header: tpl.header || '',
      headerMedia: null,
      body,
      buttons: (tpl.buttons || []).map((b) => newButton(b.type, b.text, b.autoReply || '')),
    },
    fallbacks,
    placeholders: Array.from(new Set(placeholders)),
  };
}
