import LegalPage from './LegalPage';
import { POLICY_LAST_UPDATED } from './PrivacyPolicyContent';

// Public "Data deletion instructions" page. Meta requires a public URL with deletion instructions for apps that use
// Facebook / Instagram login or Messenger / Instagram permissions; it is also referenced from the privacy policy.
// Both languages are shown on the same page on purpose (Meta / Google reviewers read English, the customers read Hebrew).

const DataDeletion = () => (
  <LegalPage lang="en" doc="deletion" title="Data Deletion Instructions" subtitle="הוראות למחיקת מידע" updated={POLICY_LAST_UPDATED.en} toc={false}>
    {/* ---------- English ---------- */}
    <div dir="ltr" lang="en">
      <span className="lg-lang-badge">English</span>

      <section className="TermOfUse-section">
        <p className="TermOfUse-paragraph">
          Gambot is a platform that businesses use to manage conversations with their customers on WhatsApp, Facebook Messenger, Instagram, email and phone. This page explains how to delete your data, whether you are a Gambot customer (a business) or a person who contacted a business that uses Gambot. See also our <a href="/privacy/en/">Privacy Policy</a>.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">1. I connected Facebook / Instagram / Google / Microsoft to Gambot</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            In Gambot, open <strong>Connections</strong> and disconnect the Facebook Page / Instagram account / Gmail / Outlook connection. The stored access tokens are deleted and syncing stops immediately.
          </li>
          <li className="TermOfUse-list-item">
            Facebook / Instagram: also remove Gambot in Facebook under <strong>Settings → Business Integrations</strong> (or Instagram → Settings → Apps and websites).
          </li>
          <li className="TermOfUse-list-item">
            Google: revoke access at <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">myaccount.google.com/permissions</a>. Microsoft: <a href="https://account.microsoft.com/privacy/app-access" target="_blank" rel="noopener noreferrer">account.microsoft.com/privacy/app-access</a>.
          </li>
          <li className="TermOfUse-list-item">
            Disconnecting does not erase conversations and messages that were already stored in your Gambot account. To delete them, follow step 3.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">2. I contacted a business that uses Gambot (Messenger, Instagram, WhatsApp, email or phone)</h2>
        <p className="TermOfUse-paragraph">
          The business is the controller of your data and Gambot processes it on the business's behalf. Please contact the business first. You can also send the request to us (step 3) and we will delete the data or forward the request to the business.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">3. Request deletion from Gambot</h2>
        <p className="TermOfUse-paragraph">
          Email <a href="mailto:info@gambot.co.il?subject=Data%20Deletion%20Request">info@gambot.co.il</a> with the subject <strong>"Data Deletion Request"</strong> and include:
        </p>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">Your name and how you are connected to Gambot (customer account, or a person who contacted a business).</li>
          <li className="TermOfUse-list-item">For a customer account: the organization name and the account email.</li>
          <li className="TermOfUse-list-item">For a person who contacted a business: the phone number, email, or the Facebook / Instagram name or username you used, and the name of the business (if known).</li>
          <li className="TermOfUse-list-item">What to delete: all data, or specific conversations, recordings or emails.</li>
        </ul>
        <p className="TermOfUse-paragraph">
          We may ask you to verify your identity. We handle requests within 30 days and confirm by email when the deletion is complete.
        </p>
        <p className="TermOfUse-paragraph">
          Gambot customers (businesses): one request for a bulk deletion of the account data is available at no additional charge during the entire period of the engagement with Gambot. Additional requests are handled as set out in the <a href="/TermOfUse/">Terms of Use</a>. Nothing on this page limits any right you have under applicable law.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">What is deleted and what is kept</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">Deleted: contact details, conversations and messages, media, call recordings and transcripts, synced emails, meeting recordings and summaries, and access tokens.</li>
          <li className="TermOfUse-list-item">Kept only if the law requires it: billing records (7 years under Israeli tax law) and information needed for legal defense.</li>
          <li className="TermOfUse-list-item">Deleted data may remain in the point-in-time recovery backup for up to 7 days.</li>
        </ul>
      </section>
    </div>

    <hr />

    {/* ---------- Hebrew ---------- */}
    <div dir="rtl" lang="he">
      <span className="lg-lang-badge">עברית</span>
      <h2 className="lg-block-title">הוראות למחיקת מידע</h2>
      <p className="lg-block-date">תאריך עדכון אחרון: {POLICY_LAST_UPDATED.he}</p>

      <section className="TermOfUse-section">
        <p className="TermOfUse-paragraph">
          גמבוט היא פלטפורמה שעסקים משתמשים בה לניהול שיחות עם הלקוחות שלהם בוואטסאפ, Facebook Messenger, אינסטגרם, דוא"ל וטלפון. בדף זה מוסבר כיצד למחוק מידע, בין אם אתה לקוח של גמבוט (עסק) ובין אם אתה אדם שפנה לעסק המשתמש בגמבוט. ראו גם את <a href="/privacy/">מדיניות הפרטיות</a>.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">1. חיברתי Facebook / Instagram / Google / Microsoft לגמבוט</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            בגמבוט פתחו <strong>חיבורים</strong> ונתקו את החיבור של עמוד הפייסבוק / חשבון האינסטגרם / Gmail / Outlook. האסימונים השמורים נמחקים והסנכרון נעצר מיד.
          </li>
          <li className="TermOfUse-list-item">
            Facebook / Instagram: הסירו את גמבוט גם בפייסבוק תחת <strong>הגדרות ← אינטגרציות עסקיות</strong> (או באינסטגרם ← הגדרות ← אפליקציות ואתרים).
          </li>
          <li className="TermOfUse-list-item">
            Google: ביטול גישה ב-<a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">myaccount.google.com/permissions</a>. Microsoft: <a href="https://account.microsoft.com/privacy/app-access" target="_blank" rel="noopener noreferrer">account.microsoft.com/privacy/app-access</a>.
          </li>
          <li className="TermOfUse-list-item">
            ניתוק החיבור אינו מוחק שיחות והודעות שכבר נשמרו בחשבון הגמבוט שלכם. למחיקתן יש לפעול לפי סעיף 3.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">2. פניתי לעסק שמשתמש בגמבוט (מסנג'ר, אינסטגרם, וואטסאפ, דוא"ל או טלפון)</h2>
        <p className="TermOfUse-paragraph">
          העסק הוא בעל המאגר של המידע שלך וגמבוט מעבדת אותו מטעמו. אנא פנה תחילה לעסק. ניתן גם לשלוח את הבקשה אלינו (סעיף 3) ואנו נמחק את המידע או נעביר את הבקשה לעסק.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">3. בקשת מחיקה מגמבוט</h2>
        <p className="TermOfUse-paragraph">
          שלחו מייל ל-<a href="mailto:info@gambot.co.il?subject=Data%20Deletion%20Request">info@gambot.co.il</a> עם הנושא <strong>"Data Deletion Request"</strong> וצרפו:
        </p>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">שמכם והקשר שלכם לגמבוט (חשבון לקוח, או אדם שפנה לעסק).</li>
          <li className="TermOfUse-list-item">בחשבון לקוח: שם הארגון ואימייל החשבון.</li>
          <li className="TermOfUse-list-item">למי שפנה לעסק: מספר הטלפון, האימייל, או שם / שם המשתמש בפייסבוק או באינסטגרם שבהם השתמשתם, ושם העסק (אם ידוע).</li>
          <li className="TermOfUse-list-item">מה למחוק: את כל המידע, או שיחות, הקלטות או מיילים מסוימים.</li>
        </ul>
        <p className="TermOfUse-paragraph">
          ייתכן שנבקש לאמת את זהותכם. אנו מטפלים בבקשות תוך 30 יום ונאשר במייל כשהמחיקה הושלמה.
        </p>
        <p className="TermOfUse-paragraph">
          לקוחות גמבוט (עסקים): ניתן להגיש בקשה אחת למחיקה מרוכזת של נתוני החשבון, ללא עלות נוספת, במהלך כל תקופת ההתקשרות עם גמבוט. בקשות נוספות יטופלו כמפורט ב<a href="/TermOfUse/">תנאי השימוש</a>. אין בדף זה כדי לגרוע מכל זכות העומדת לכם על פי דין.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">מה נמחק ומה נשמר</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">נמחק: פרטי קשר, שיחות והודעות, מדיה, הקלטות ותמלולי שיחות, מיילים שסונכרנו, הקלטות וסיכומי פגישות, ואסימוני גישה.</li>
          <li className="TermOfUse-list-item">נשמר רק אם הדין מחייב: רישומי חיוב (7 שנים לפי חוק המס הישראלי) ומידע הדרוש להגנה משפטית.</li>
          <li className="TermOfUse-list-item">מידע שנמחק עשוי להישאר בגיבוי השחזור לנקודת זמן עד 7 ימים.</li>
        </ul>
      </section>
    </div>
  </LegalPage>
);

export default DataDeletion;
