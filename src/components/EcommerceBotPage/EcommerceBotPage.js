'use client';
import { useEffect, useRef, useState } from 'react';
import base from '../InsuranceAgentsPage/InsuranceAgentsPage.module.css';
import x from './EcommerceBotPage.module.css';
import axiosInstance from '@/components/OnBoard/axiosInstance';
import { FaqItem, MiniLeadForm, renderRich } from '../InsuranceAgentsPage/InsuranceAgentsPage';
import { VARS, UPDATE_TABS, GREETING, CHIPS, botReply } from './ecommerceDemo';

const WA_NUMBER = '97233768997';
const WA_MSG = encodeURIComponent('היי, ראיתי את הדף של גמבוט לחנויות אונליין ואשמח לדבר עם הבוט ולראות איך זה יעבוד אצלנו');

function trackWAClick(location = 'button') {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'whatsapp_click', { event_category: 'engagement', event_label: `ecommerce_${location}` });
    window.gtag('event', 'conversion', {
      send_to: 'AW-18018385768/tTojCPDWio0cEOj-6o9D',
      value: 1.0,
      currency: 'ILS',
    });
  }
  // Meta Pixel (dataset "SELF SERVE", initialised in app/layout.js): a WhatsApp click is a contact conversion.
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: `ecommerce_${location}` });
  }
  window.open(`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`, '_blank');
}

/* ───────────── demo 1: order updates the store sends by itself ───────────── */

function UpdatesChat({ tab }) {
  const [shown, setShown] = useState(1);
  const bodyRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [shown]);

  const next = tab.steps[shown];

  return (
    <div className={base.phoneWrap}>
      <div className={base.phone}>
        <div className={base.phoneHeader}>
          <div className={base.avatar}>🛍️</div>
          <div>
            <div className={base.phoneTitle}>החנות שלך</div>
            <div className={base.phoneSub}>חשבון עסקי רשמי</div>
          </div>
          <button type="button" className={base.resetBtn} onClick={() => setShown(1)} title="התחילו מחדש">
            ↻ מההתחלה
          </button>
        </div>

        <div className={base.chatBody} ref={bodyRef}>
          {tab.steps.slice(0, shown).map((s) => (
            <div key={s.event} style={{ display: 'contents' }}>
              <div className={x.sysEvent}>⚙️ במערכת של החנות: {s.event}</div>
              <div className={base.bubbleBot}>{renderRich(s.bot, VARS, 'נתון מההזמנה')}</div>
            </div>
          ))}
          {next && (
            <button type="button" className={x.nextBtn} onClick={() => setShown(shown + 1)}>
              ▶ הצעד הבא במערכת: {next.event}
            </button>
          )}
        </div>

        <div className={base.phoneFooter}>{next ? 'לחצו כדי לראות את העדכון הבא ←' : 'זה הכול. הלקוח עודכן בכל שלב, בלי שיחה אחת'}</div>
      </div>
    </div>
  );
}

/* ───────────── demo 2: live order bot (type an order number) ───────────── */

function LiveBot() {
  const initial = [{ from: 'bot', text: GREETING }];
  const [msgs, setMsgs] = useState(initial);
  const [value, setValue] = useState('');
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [msgs.length, typing]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (raw) => {
    const text = String(raw || '').trim();
    if (!text || typing) return;
    setMsgs((m) => [...m, { from: 'user', text }]);
    setValue('');
    setTyping(true);
    timer.current = setTimeout(() => {
      const r = botReply(text);
      setMsgs((m) => [...m, { from: 'bot', text: r.text, source: r.source }]);
      setTyping(false);
    }, 750);
  };

  const reset = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setValue('');
    setMsgs(initial);
  };

  return (
    <div className={base.phoneWrap}>
      <div className={base.phone}>
        <div className={base.phoneHeader}>
          <div className={base.avatar}>🤖</div>
          <div>
            <div className={base.phoneTitle}>החנות שלך</div>
            <div className={base.phoneSub}>עוזר AI · עונה תוך שניות</div>
          </div>
          <button type="button" className={base.resetBtn} onClick={reset} title="התחילו מחדש">
            ↻ מההתחלה
          </button>
        </div>

        <div className={base.chatBody} ref={bodyRef}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: 'contents' }}>
              <div className={m.from === 'bot' ? base.bubbleBot : base.bubbleUser}>{renderRich(m.text, VARS, 'נתון מההזמנה')}</div>
              {m.source && <div className={x.source}>{m.source}</div>}
            </div>
          ))}
          {typing && <div className={x.typing}>•••</div>}
        </div>

        <div className={x.chips}>
          {CHIPS.map((c) => (
            <button key={c.label} type="button" className={x.chip} onClick={() => send(c.text)}>
              {c.label}
            </button>
          ))}
        </div>

        <form
          className={x.inputRow}
          onSubmit={(e) => {
            e.preventDefault();
            send(value);
          }}
        >
          <input
            className={x.input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="כתבו מספר הזמנה, למשל 10482"
            inputMode="text"
            aria-label="הודעה לבוט"
          />
          <button type="submit" className={x.sendBtn} disabled={!value.trim() || typing}>
            שלח
          </button>
        </form>
      </div>
    </div>
  );
}

/* ───────────── content ───────────── */

const PAINS = [
  { icon: '📞', title: '״איפה ההזמנה שלי?״ כל היום', desc: 'רוב פניות השירות בחנות אונליין הן שאלות סטטוס. הצוות עונה לאותה שאלה שוב ושוב, והלקוח מחכה.' },
  { icon: '😬', title: 'לקוח שלא יודע מה קורה', desc: 'הזמנה בייצור, משלוח שמתעכב או איסוף שנשכח. בלי עדכון, הלקוח חושב שהוא נשכח ופונה בכעס.' },
  { icon: '⏰', title: 'מענה רק בשעות הפעילות', desc: 'לקוחות שואלים בערב ובסוף השבוע. עד שמישהו חוזר אליהם, הם כבר עצבניים או קונים במקום אחר.' },
];

const HOW = [
  { icon: '🛒', title: 'לקוח מזמין', desc: 'באתר או בכל ערוץ מכירה, והמערכת של החנות רושמת הזמנה.' },
  { icon: '🔗', title: 'המערכת מדווחת לגמבוט', desc: 'כל שינוי סטטוס (התקבלה, בייצור, יצאה, מוכנה לאיסוף) מגיע לגמבוט כאירוע.' },
  { icon: '💬', title: 'הלקוח מקבל עדכון בוואטסאפ', desc: 'הודעה אישית מהמספר הרשמי של החנות, בתבנית מאושרת, עם שם הלקוח ומספר ההזמנה.' },
  { icon: '🤖', title: 'ואם יש שאלה, הבוט עונה', desc: 'הלקוח כותב בצ׳אט, הבוט שולף את ההזמנה מהמערכת ועונה. רק מה שבאמת דורש אדם מגיע לנציג.' },
];

const BENEFITS = [
  { icon: '📉', title: 'הרבה פחות פניות לשירות לקוחות', desc: 'שאלות הסטטוס נענות לבד, והצוות מתפנה לבעיות אמיתיות ולמכירות.' },
  { icon: '🔔', title: 'הלקוח יודע בכל שלב מה קורה', desc: 'התקבלה, בייצור, יצאה למשלוח, מוכנה לאיסוף ותזכורת על מי שלא אסף. הודעות שנפתחות ונקראות.' },
  { icon: '🌙', title: 'מענה גם בערב ובסוף השבוע', desc: 'הבוט זמין תמיד. מי שכותב מחוץ לשעות הפעילות מקבל תשובה מיד, ושאלה מורכבת מחכה לנציג בתיבה המשותפת.' },
  { icon: '🧠', title: 'מבין שפה חופשית, לא רק תפריט', desc: '״מתי זה מגיע?״, ״הזמנה 10482״, ״אפשר להחזיר?״. הבוט מבין ועונה בעברית טבעית, לפי המידע שהחנות הגדירה.' },
  { icon: '🙋', title: 'העברה חלקה לנציג', desc: 'כשהבוט לא בטוח הוא לא ממציא תשובה. הוא מעביר את השיחה לנציג, עם כל ההקשר, בתיבה המשותפת.' },
  { icon: '✅', title: 'מספר רשמי ותבניות מאושרות', desc: 'ההודעות יוצאות דרך WhatsApp Business API הרשמי, מהמספר של החנות, ובתבניות שמאושרות על ידי Meta.' },
];

const FAQS = [
  {
    q: 'עם איזו מערכת זה עובד?',
    a: 'עם כל מערכת הזמנות, מערכת ארגונית (ERP) או מערכת משלוחים שיכולה לשלוח אירוע (Webhook) או לספק API. אנחנו בודקים איתכם מה המערכת שלכם מאפשרת, ומחברים. בלי חיבור אפשר להתחיל עם בוט שירות כללי בלבד.',
  },
  {
    q: 'ההודעות על הזמנה עוברות אישור של וואטסאפ?',
    a: 'כן. הודעה שהחנות יוזמת נשלחת כתבנית מאושרת על ידי Meta. הודעות עדכון הזמנה הן מסוג שירות (Utility), ואנחנו כותבים אותן איתכם ומגישים לאישור כחלק מההקמה.',
  },
  {
    q: 'מה הבוט יודע לענות על הזמנה?',
    a: 'כל מה שהמערכת של החנות מספקת: סטטוס, מה הוזמן, מועד אספקה צפוי, איסוף עצמי או משלוח, ועדכוני מועד. הלקוח כותב מספר הזמנה או שואל בשפה חופשית, והבוט שולף את הנתונים ועונה.',
  },
  {
    q: 'מי רואה פרטי הזמנה, ואפשר לראות הזמנה של מישהו אחר?',
    a: 'פרטי הזמנה מוצגים רק כשמספר ההזמנה תואם לפונה. את כללי הזיהוי (למשל התאמה למספר הטלפון שבהזמנה) קובעים איתכם בחיבור למערכת.',
  },
  {
    q: 'מה קורה כשהבוט לא יודע?',
    a: 'הוא לא מנחש. הוא מעביר את השיחה לנציג בתיבה המשותפת של גמבוט, והנציג רואה את כל השיחה ויכול להמשיך ממנה. אפשר להגדיר שהבוט יפסיק לענות כשנציג נכנס לשיחה.',
  },
  {
    q: 'את הבוט מגדירים לפי החנות שלנו?',
    a: 'כן. השאלות הנפוצות, מדיניות המשלוחים והחזרות, מחירים, שעות פעילות והטון של הבוט נבנים לפי האתר והנהלים של החנות. אפשר לעדכן אותם בכל רגע בעצמכם.',
  },
  {
    q: 'כמה זה עולה?',
    a: 'הקמה של הבוט ₪4,900, וחיבור למערכת הארגונית ולמערכת המשלוחים החל מ-₪2,200 (לפי היקף החיבור). את מחירי ההודעות והמנוי אפשר לראות במחירון, ואנחנו נחזור אליכם עם הצעה מסודרת לפי הנפח שלכם.',
  },
];

export default function EcommerceBotPage() {
  const [tabId, setTabId] = useState(UPDATE_TABS[0].id);
  const tab = UPDATE_TABS.find((t) => t.id === tabId);

  // Record paid-campaign visitors (utm_* / fbclid / gclid) into the root "CampaignLeads" collection, like the
  // other landing pages: once per browser session, and only when campaign markers are present.
  useEffect(() => {
    try {
      if (sessionStorage.getItem('gambot_landing_tracked')) return;
      const params = new URLSearchParams(window.location.search);
      const get = (k) => params.get(k) || '';
      if (!['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].some((k) => get(k))) return;
      sessionStorage.setItem('gambot_landing_tracked', '1');
      axiosInstance.post('/api/Webhooks/TrackLandingLead', {
        utm_source: get('utm_source'),
        utm_medium: get('utm_medium'),
        utm_campaign: get('utm_campaign'),
        utm_content: get('utm_content'),
        utm_term: get('utm_term'),
        fbclid: get('fbclid'),
        gclid: get('gclid'),
        landingPage: decodeURIComponent(window.location.pathname),
        fullUrl: window.location.href,
        referrer: document.referrer || '',
        userAgent: navigator.userAgent || '',
        language: navigator.language || '',
      }).catch(() => { });
    } catch { }
  }, []);

  return (
    <div className={base.page} dir="rtl">
      <header className={base.header}>
        <img src="/new_logo.png" alt="Gambot" className={base.logo} />
        <a
          href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
          target="_blank"
          rel="noreferrer"
          className={base.headerWa}
          onClick={(e) => {
            e.preventDefault();
            trackWAClick('header');
          }}
        >
          💬 דברו עם הבוט
        </a>
      </header>

      {/* HERO */}
      <section className={base.hero}>
        <div className={base.container}>
          <div className={base.badge}>🛍️ לחנויות אונליין ולעסקי איקומרס</div>
          <h1 className={base.heroTitle}>
            וואטסאפ לחנויות אונליין: הלקוח מקבל עדכון על ההזמנה,
            <br />
            <span className={base.heroHighlight}>והבוט עונה במקום שירות הלקוחות</span>
          </h1>
          <p className={base.heroDesc}>
            ״הזמנה התקבלה, יצאה למשלוח, מוכנה לאיסוף״ נשלחים אוטומטית בוואטסאפ. ומי שמתקשר לשאול ״איפה ההזמנה שלי?״ כותב לבוט AI שמחובר למערכת של החנות ועונה לפי ההזמנה האמיתית שלו.
          </p>
          <div className={base.heroCtas}>
            <a href="#live" className={base.ctaHero}>
              הקלידו מספר הזמנה וראו
            </a>
            <button type="button" className={base.ctaGhost} onClick={() => trackWAClick('hero')}>
              💬 דברו עם הבוט שלנו בוואטסאפ
            </button>
          </div>
          <p className={base.ctaSub}>הקמה ₪4,900 · חיבור למערכת הארגונית והמשלוחים החל מ-₪2,200</p>
        </div>
      </section>

      {/* PAINS */}
      <section className={base.benefits}>
        <div className={base.container}>
          <h2 className={base.sectionTitle}>כמה זמן שירות הלקוחות שלכם עונה ״איפה ההזמנה?״</h2>
          <p className={base.sectionDesc}>
            בחנות אונליין רוב הפניות חוזרות על עצמן, והתשובה כבר קיימת במערכת. אפשר לתת אותה ללקוח לפני שהוא שואל.
          </p>
          <div className={base.benefitGrid}>
            {PAINS.map((p) => (
              <div key={p.title} className={base.benefitCard}>
                <div className={base.benefitIcon}>{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1 — ORDER UPDATES */}
      <section id="updates" className={base.demoSection} style={{ background: '#f7f9fc' }}>
        <div className={base.container}>
          <div className={base.sectionTag}>1 · עדכוני הזמנה</div>
          <h2 className={base.sectionTitle}>הלקוח לא צריך לשאול, כי הוא כבר יודע</h2>
          <p className={base.sectionDesc}>
            כל שלב בהזמנה במערכת שלכם הופך להודעת וואטסאפ אישית. לחצו על ״הצעד הבא״ וראו מה הלקוח מקבל, מההזמנה ועד שהיא אצלו.
          </p>

          <div className={base.tabs} role="tablist">
            {UPDATE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={t.id === tabId}
                className={`${base.tab} ${t.id === tabId ? base.tabActive : ''}`}
                onClick={() => setTabId(t.id)}
              >
                <span className={base.tabIcon}>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>

          <div className={base.demoGrid}>
            <div className={base.demoLeft}>
              <p className={base.tabBlurb}>{tab.blurb}</p>
              <h3 className={base.miniTitle}>מה שולחים</h3>
              <ul className={x.checkList}>
                <li><strong>אישור הזמנה:</strong> שם הלקוח, מספר הזמנה ומה הוזמן.</li>
                <li><strong>סטטוס:</strong> בייצור, נארזה, יצאה למשלוח, מוכנה לאיסוף.</li>
                <li><strong>תזכורת:</strong> ללקוח שלא אסף הזמנה.</li>
                <li><strong>שינוי מועד:</strong> הוקדם או נדחה, בלי שיחה אחת.</li>
              </ul>
              <p className={base.miniDesc} style={{ marginTop: 14 }}>
                ההודעות יוצאות מהמספר הרשמי של החנות, בתבניות שמאושרות על ידי Meta. הטקסט בכל שלב שלכם, והערכים הצהובים נשלפים מההזמנה.
              </p>
            </div>
            <div className={base.demoRight}>
              <UpdatesChat key={tab.id} tab={tab} />
            </div>
          </div>
        </div>
      </section>

      {/* 2 — LIVE BOT */}
      <section id="live" className={base.generalSection}>
        <div className={base.container}>
          <div className={base.sectionTagAlt}>2 · בוט AI לחנות</div>
          <h2 className={base.sectionTitle}>״איפה ההזמנה שלי?״ נענה לבד, והמספר הוא כבר בצ׳אט</h2>
          <p className={base.sectionDesc}>
            זה הבוט עצמו. הקלידו מספר הזמנה (10482, 10477, 10469 או 10455) או שאלו שאלה, ותראו איך הוא עונה. הנתונים כאן הם דוגמה, ובחנות שלכם הם מגיעים מהמערכת האמיתית.
          </p>

          <div className={base.generalGrid}>
            <div className={base.generalInfo}>
              <h3 className={base.miniTitle}>מה הבוט עושה</h3>
              <ul className={base.bullets}>
                <li><strong>בירור הזמנה מלא:</strong> לקוח כותב מספר הזמנה והבוט עונה אם היא בייצור, במשלוח, מוכנה לאיסוף או נמסרה. עם מה שהוזמן ומועד צפוי.</li>
                <li><strong>שאלות על החנות:</strong> משלוחים, החזרות, תשלומים, שעות, מוצרים ומחירים. מתוך המידע שהחנות הגדירה, בלי להמציא.</li>
                <li><strong>מזהה מתי צריך אדם:</strong> שאלה מורכבת או לקוח כועס עוברים לנציג עם כל השיחה, בתיבה המשותפת.</li>
                <li><strong>אחד לכל העסקים:</strong> בוט שכבר עובד בחנות אונליין אמיתית, ומשוכפל ומותאם לכל חנות אחרת.</li>
              </ul>
              <p className={base.miniDesc}>
                נסו: לחצו על ״איפה ההזמנה שלי? 10477״, ואז על ״איך מחזירים מוצר?״. כתבו שאלה שהבוט לא מכיר וראו איך הוא מעביר לנציג.
              </p>
            </div>
            <div className={base.generalChat}>
              <LiveBot />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={base.how}>
        <div className={base.container}>
          <h2 className={base.sectionTitle}>איך זה מתחבר למערכת שלכם</h2>
          <div className={base.stepsGrid}>
            {HOW.map((s, i) => (
              <div key={s.title} className={base.stepCard}>
                <div className={base.stepNum}>{i + 1}</div>
                <div className={base.stepIcon}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className={base.benefits}>
        <div className={base.container}>
          <h2 className={base.sectionTitle}>מה החנות מרוויחה</h2>
          <div className={base.benefitGrid}>
            {BENEFITS.map((b) => (
              <div key={b.title} className={base.benefitCard}>
                <div className={base.benefitIcon}>{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className={x.pricing}>
        <div className={base.container}>
          <div className={base.sectionTag}>3 · מחיר</div>
          <h2 className={base.sectionTitle}>מחיר ברור, בלי הפתעות</h2>
          <p className={base.sectionDesc}>מתחילים מהבוט, ומוסיפים את החיבור למערכת כשמוכנים. אפשר גם לקחת את שניהם ביחד.</p>

          <div className={x.priceGrid}>
            <div className={x.priceCard}>
              <span className={x.priceTag}>הבוט</span>
              <h3 className={x.priceName}>הקמה</h3>
              <div className={x.priceAmount}><small>₪</small>4,900</div>
              <p className={x.priceNote}>בוט AI מוכן לחנות שלכם</p>
              <ul className={x.priceList}>
                <li>בוט AI לפי האתר, מדיניות המשלוחים וההחזרות, והשאלות הנפוצות של החנות</li>
                <li>חיבור המספר הרשמי של החנות ל-WhatsApp Business API</li>
                <li>העברה לנציג בתיבה משותפת כשצריך אדם</li>
                <li>ניסוח והגשה לאישור של תבניות ההודעות</li>
              </ul>
              <button type="button" className={x.priceCta} onClick={() => trackWAClick('price_setup')}>
                💬 אני רוצה בוט לחנות
              </button>
            </div>

            <div className={`${x.priceCard} ${x.priceCardMain}`}>
              <span className={x.priceTag}>החיבור שחוסך את רוב הפניות</span>
              <h3 className={x.priceName}>חיבור למערכת הארגונית והמשלוחים</h3>
              <div className={x.priceAmount}><small>החל מ-₪</small>2,200</div>
              <p className={x.priceNote}>עדכוני הזמנה אוטומטיים ובירור הזמנה מלא</p>
              <ul className={x.priceList}>
                <li>חיבור למערכת ההזמנות, המערכת הארגונית ומערכת המשלוחים</li>
                <li>עדכוני סטטוס אוטומטיים בוואטסאפ: התקבלה, בייצור, יצאה, מוכנה לאיסוף, שינוי מועד</li>
                <li>הבוט שולף את ההזמנה מהמערכת ועונה ללקוח לפי מספר הזמנה</li>
                <li>בדיקות על הזמנות אמיתיות ועלייה לאוויר</li>
              </ul>
              <button type="button" className={x.priceCta} onClick={() => trackWAClick('price_integration')}>
                💬 אני רוצה גם חיבור למערכת
              </button>
            </div>
          </div>

          <p className={x.priceFoot}>
            עלות הודעות וואטסאפ והמנוי החודשי לפי <a href="/PriceList">המחירון</a>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className={base.faq}>
        <div className={base.container}>
          <h2 className={base.sectionTitle}>שאלות נפוצות</h2>
          <div className={base.faqList}>
            {FAQS.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={base.ctaSection}>
        <div className={base.container}>
          <h2 className={base.ctaTitle}>רוצים לראות את זה על החנות שלכם?</h2>
          <p className={base.ctaDesc}>דברו עכשיו עם הבוט של גמבוט בוואטסאפ, או השאירו פרטים ונחזור אליכם עם דוגמה לחנות שלכם.</p>
          <div className={base.ctaOr} style={{ marginTop: 0, marginBottom: 22 }}>
            <button type="button" className={base.ctaWaBtn} onClick={() => trackWAClick('cta_bottom')}>
              💬 התחילו שיחה עם הבוט בוואטסאפ
            </button>
          </div>
          <MiniLeadForm source="ecommerce-page" buttonText="רוצה לראות דוגמה לחנות שלי" waNumber={WA_NUMBER} />
          <p className={base.privacy}>ייעוץ ללא התחייבות · פרטיכם לא יועברו לצד שלישי</p>
        </div>
      </section>

      <footer className={base.footer}>
        <p>
          © {new Date().getFullYear()} Gambot · שותף Meta רשמי · <a href="/privacy">מדיניות פרטיות</a>
        </p>
      </footer>
    </div>
  );
}
