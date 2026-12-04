// Demo data for the e-commerce landing page ("וואטסאפ לחנויות אונליין").
//
// Everything here is white-labelled (no real store / customer name). The order-update messages mirror the
// approved UTILITY templates of a real Gambot store setup (order received / out for delivery / ready for pickup /
// date changed), and the live bot answers the way the Gambot AI bot does: order inquiries come from the store's
// system, everything else from the store's knowledge base (FAQ), and unknown questions go to a human.
//
// Tokens {{key}} are replaced by the example values in `vars` and highlighted; *text* is bold.

export const VARS = {
  name: 'דנה',
  store: 'החנות שלך',
  order: '10482',
  items: 'ספה תלת-מושבית + שולחן קפה',
  eta: 'מחר, 04/12',
  pickupAddress: 'המחסן שלנו, רח׳ הדוגמה 12',
  hours: 'א׳-ה׳ 09:00-18:00',
  newDate: '10/12',
};

/* ───────────── order updates (notifications the store sends by itself) ───────────── */

export const UPDATE_TABS = [
  {
    id: 'delivery',
    icon: '🚚',
    label: 'הזמנה עם משלוח',
    blurb: 'מרגע שהלקוח משלים הזמנה באתר ועד שהחבילה אצלו. כל שלב במערכת שלכם הופך להודעת וואטסאפ אישית, בלי שמישהו יקליד.',
    steps: [
      {
        event: 'לקוח השלים הזמנה באתר',
        bot: 'שלום {{name}}, תודה שקנית ב{{store}}! 🙏\nהזמנה מספר *{{order}}* התקבלה בהצלחה ונכנסה לתהליך ההכנה.\n*מה הזמנת:* {{items}}',
      },
      {
        event: 'ההזמנה עברה לייצור / הכנה',
        bot: '{{name}}, ההזמנה שלך מספר *{{order}}* נמצאת בהכנה 🛠️\nנעדכן אותך כאן ברגע שהיא יוצאת אליך.',
      },
      {
        event: 'ההזמנה נארזה ונמסרה לחברת המשלוחים',
        bot: '{{name}}, ההזמנה שלך מספר *{{order}}* נארזה ויצאה לחברת המשלוחים 🚚\n*צפויה להגיע:* {{eta}}',
      },
      {
        event: 'המשלוח נמסר ללקוח',
        bot: 'ההזמנה נמסרה ✅\nמקווים שתהיה מרוצה, {{name}}! אם משהו לא תקין, אפשר לכתוב לנו כאן ישירות ונטפל.',
      },
    ],
  },
  {
    id: 'pickup',
    icon: '🏬',
    label: 'איסוף עצמי',
    blurb: 'כשההזמנה מוכנה במחסן או בחנות, הלקוח מקבל הודעה עם הכתובת והשעות, ותזכורת אם לא הגיע לאסוף.',
    steps: [
      {
        event: 'לקוח בחר איסוף עצמי והשלים הזמנה',
        bot: 'שלום {{name}}, תודה שקנית ב{{store}}! 🙏\nהזמנה מספר *{{order}}* התקבלה, ונעדכן אותך כשהיא מוכנה לאיסוף.\n*מה הזמנת:* {{items}}',
      },
      {
        event: 'ההזמנה הוכנה ונקלטה במחסן האיסופים',
        bot: 'היי {{name}}! ההזמנה שלך מספר *{{order}}* מוכנה לאיסוף 📦\n*כתובת:* {{pickupAddress}}\n*שעות איסוף:* {{hours}}',
      },
      {
        event: 'עברו 3 ימים והלקוח עוד לא אסף',
        bot: 'תזכורת קטנה, {{name}} 🙂\nהזמנה *{{order}}* עדיין מחכה לך באיסוף עצמי.\nהזמנה שלא נאספת בתוך 10 ימי עסקים חוזרת למחסן הלוגיסטי.',
      },
      {
        event: 'ההזמנה נאספה',
        bot: 'תודה שאספת, {{name}}! ✅\nנשמח לראות אותך שוב ב{{store}}.',
      },
    ],
  },
  {
    id: 'changed',
    icon: '📅',
    label: 'שינוי מועד / עיכוב',
    blurb: 'כשמשהו משתנה, הלקוח לא צריך להתקשר ולברר. הוא מקבל הודעה ברגע שהמערכת מעדכנת את המועד.',
    steps: [
      {
        event: 'מועד האספקה נדחה במערכת',
        bot: 'שלום {{name}}, עדכון לגבי הזמנה *{{order}}* 🙏\nמועד האספקה השתנה ל-*{{newDate}}*.\nמצטערים על אי הנוחות, ונחזור אליך עם הודעה כשההזמנה תצא לדרך.',
      },
      {
        event: 'המועד הוקדם',
        bot: 'חדשות טובות, {{name}}! 🎉\nהזמנה *{{order}}* מוכנה מוקדם מהצפוי, והמועד החדש הוא *{{eta}}*.',
      },
    ],
  },
];

/* ───────────── live order bot ───────────── */

// Sample orders the visitor can look up. In production this comes from the store's own system.
export const ORDERS = {
  10482: {
    customer: 'דנה',
    status: 'בייצור 🛠️',
    items: 'ספה תלת-מושבית + שולחן קפה',
    detail: 'ההזמנה נמצאת בייצור וצפויה להיות מוכנה עד *10/12*. ברגע שתצא למשלוח נעדכן אותך כאן.',
  },
  10477: {
    customer: 'יוסי',
    status: 'יצאה למשלוח 🚚',
    items: 'שידה לבנה, 2 כיסאות אוכל',
    detail: 'ההזמנה נארזה ונמסרה לחברת המשלוחים. *צפויה להגיע מחר, 04/12, בין 10:00 ל-16:00.* השליח יתקשר לפני ההגעה.',
  },
  10469: {
    customer: 'מאיה',
    status: 'מוכנה לאיסוף 📦',
    items: 'מראת גוף',
    detail: 'ההזמנה מוכנה לאיסוף עצמי ב{{pickupAddress}}.\n*שעות איסוף:* {{hours}}.',
  },
  10455: {
    customer: 'אבי',
    status: 'נמסרה ✅',
    items: 'מדף קיר, שולחן כתיבה',
    detail: 'ההזמנה נמסרה בתאריך *27/11*. אם יש בעיה בפריט, אפשר להחזיר או להחליף בתוך 14 יום, ואשמח לפתוח לך פנייה.',
  },
};

const FAQ = [
  {
    match: /משלוח|הגעה|מגיע|זמן אספקה|כמה זמן/,
    text: '🚚 *זמני משלוח*\nמשלוח רגיל עד 5 ימי עסקים. מוצרים בסטטוס "איסוף מיידי" אפשר לאסוף כבר באותו יום. אחרי שההזמנה יוצאת תקבלו ממני הודעה עם מועד הגעה משוער.',
  },
  {
    match: /החזר|להחזיר|החלפ|לבטל|ביטול/,
    text: '↩️ *החזרות והחלפות*\nאפשר להחזיר או להחליף תוך 14 יום. מוצרים שיוצרו בהתאמה אישית לפי מידות אינם ניתנים להחזרה, ויש עליהם אחריות על פגמים.',
  },
  {
    match: /תשלום|תשלומים|לשלם|אשראי|ריבית/,
    text: '💳 *תשלומים*\nאפשר לפרוס עד 9 תשלומים ללא ריבית והצמדה, וגם לשלם בהעברה בנקאית.',
  },
  {
    match: /איסוף|אולם|תצוגה|כתובת|שעות|פתוח/,
    text: '🏬 *איסוף עצמי ואולם תצוגה*\nאפשר לאסוף ולבקר בתצוגה ב{{pickupAddress}}.\n*שעות:* {{hours}}.',
  },
  {
    match: /ספה|ספות|שולחן|כיסא|כסא|מראה|מיטה|מוצר|קטלוג|מחיר|כמה עולה/,
    text: 'בטח 😀 את כל המוצרים, המחירים והמידות אפשר לראות באתר, בקטגוריה המתאימה.\nיש מוצר מסוים שחיפשת? כתבו לי את השם ואבדוק.',
  },
  {
    match: /קופון|הנחה|מבצע/,
    text: '🎁 מי שמשאיר מייל באתר מקבל קופון של 5% על הקנייה הראשונה (אין כפל מבצעים). מבצעים עדכניים מופיעים בעמוד הבית.',
  },
];

const HANDOFF =
  'תודה על השאלה 🙏\nלא מצאתי לה תשובה מדויקת במידע שהחנות הגדירה לי, אז העברתי את השיחה לנציג.\nהוא יחזור אליכם כאן בוואטסאפ בשעות הפעילות.';

export const GREETING =
  'היי 👋 אני העוזר הדיגיטלי של {{store}}.\nאפשר לשאול אותי על משלוחים, החזרות ותשלומים, או לכתוב מספר הזמנה ואבדוק לכם איפה היא עומדת.';

export const CHIPS = [
  { label: '📦 איפה ההזמנה שלי? 10477', text: '10477' },
  { label: '🛠️ מה עם הזמנה 10482?', text: '10482' },
  { label: '🏬 הזמנה 10469', text: '10469' },
  { label: 'כמה זמן לוקח משלוח?', text: 'כמה זמן לוקח משלוח?' },
  { label: 'איך מחזירים מוצר?', text: 'איך מחזירים מוצר?' },
  { label: 'אפשר לשלם בתשלומים?', text: 'אפשר לשלם בתשלומים?' },
];

// Returns { text, source } where source tells the page which "brain" answered (shown as a small caption).
export function botReply(input) {
  const text = String(input || '').trim();
  const num = text.match(/\d{4,}/);
  if (num) {
    const order = ORDERS[num[0]];
    if (!order) {
      return {
        text: `חיפשתי את הזמנה *${num[0]}* ולא מצאתי אותה 🤔\nאפשר לבדוק שוב את המספר (הוא מופיע בהודעת האישור שקיבלתם)? בדוגמה הזו נסו: 10482, 10477, 10469 או 10455.`,
        source: '🔗 נבדק מול המערכת של החנות',
      };
    }
    return {
      text: `מצאתי 🔎\nהזמנה *${num[0]}* על שם ${order.customer}\n*סטטוס:* ${order.status}\n*מה בהזמנה:* ${order.items}\n\n${order.detail}`,
      source: '🔗 נשלף עכשיו מהמערכת הארגונית של החנות',
    };
  }
  const hit = FAQ.find((f) => f.match.test(text));
  if (hit) return { text: hit.text, source: '🧠 נענה לפי המידע שהחנות הגדירה' };
  return { text: HANDOFF, source: '🙋 הועבר לנציג בתיבה המשותפת', handoff: true };
}
