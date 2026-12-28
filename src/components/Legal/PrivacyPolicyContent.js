// Fixed "last updated" date. Update it ONLY when the policy text actually changes (never use new Date() here:
// a policy that always says "updated today" is misleading and is not a valid record of the version in force).
export const POLICY_LAST_UPDATED = { he: '26 בדצמבר 2026', en: 'December 26, 2026' };

// The table is styled by legal.css (.lg-article table); the wrapper only lets a wide table scroll sideways on a phone.
const ProcessorsTable = ({ head, rows }) => (
  <div className="lg-table-scroll">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const GOOGLE_PERMISSIONS_URL = 'https://myaccount.google.com/permissions';
const GOOGLE_API_POLICY_URL = 'https://developers.google.com/terms/api-services-user-data-policy';
const META_TERMS_URL = 'https://developers.facebook.com/terms/';
const DATA_DELETION_URL = 'https://gambot.co.il/data-deletion/';
const TERMS_URL = 'https://gambot.co.il/TermOfUse/';

// Hebrew Content
export const HebrewContent = () => (
  <>
    {/* Introduction */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">מבוא</h2>
      <p className="TermOfUse-paragraph">
        גמבוט ("גמבוט", "אנחנו", "שלנו") מספקת לעסקים פלטפורמה לניהול התקשורת מול הלקוחות שלהם: וואטסאפ, Facebook Messenger, הודעות ותגובות באינסטגרם, דוא"ל, טלפוניה ו-SMS, יחד עם CRM, אוטומציות וכלי בינה מלאכותית. מדיניות פרטיות זו מסבירה איזה מידע אנו אוספים, כיצד אנו משתמשים בו, עם מי אנו משתפים אותו וכיצד ניתן לממש את זכויותיך.
      </p>
      <p className="TermOfUse-paragraph">
        המדיניות חלה על האתר, על מערכת הניהול, על האפליקציה לנייד ועל החיבורים לשירותי צד שלישי (Meta, Google, Microsoft, TikTok ואחרים) שהארגון בוחר לחבר.
      </p>
    </section>

    {/* Roles */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">1. התפקיד שלנו ושל הלקוח</h2>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>מידע על לקוחות הקצה של הארגון</strong> (אנשים שמשוחחים עם העסק בוואטסאפ, במסנג'ר, באינסטגרם, בדוא"ל או בטלפון, ופרטי אנשי הקשר, הלידים וההקלטות שלהם): <strong>הארגון המשתמש בגמבוט ("הלקוח") הוא בעל המאגר (Controller)</strong>. הוא אחראי לבסיס החוקי לעיבוד, ליידוע האנשים, לקבלת הסכמות (לרבות דיוור שיווקי והקלטות) ולמענה לפניותיהם. גמבוט פועלת כמעבד / מחזיק במאגר מטעמו (Processor), ומעבדת את המידע רק לצורך מתן השירות ובהתאם להוראות הלקוח.
        </li>
        <li className="TermOfUse-list-item">
          <strong>אם פנית לעסק כלשהו</strong> והמידע שלך נמצא בגמבוט, פנה תחילה לעסק עצמו. אנו נסייע לעסק לממש את בקשתך, ותוכל גם לפנות אלינו ישירות (ראו סעיף 9).
        </li>
        <li className="TermOfUse-list-item">
          <strong>מידע על משתמשי המערכת (עובדי הלקוח), על המנויים, על מבקרי האתר ועל מי שפונה אלינו:</strong> גמבוט היא בעלת המאגר.
        </li>
      </ul>
    </section>

    {/* 2. Data collected */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">2. מידע שאנו אוספים</h2>

      <p className="TermOfUse-paragraph">
        <strong>א. חשבון ומשתמשים:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">שם, אימייל, טלפון, תפקיד והרשאות, פרטי הארגון, והעדפות שפה.</li>
        <li className="TermOfUse-list-item">
          <strong>כניסה עם Google:</strong> כתובת האימייל, השם ותמונת הפרופיל, למטרות אימות.
        </li>
        <li className="TermOfUse-list-item">מזהי מכשיר ואסימוני התראות (Push) לאפליקציה, ויומני שימוש ושגיאות.</li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>ב. אנשי קשר ושיחות, לפי ערוץ</strong> (הארגון מחבר כל ערוץ במפורש):
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>וואטסאפ (WhatsApp Business Platform של Meta):</strong> מספרי טלפון, שם הפרופיל, תוכן ההודעות (טקסט, הודעות קוליות, תמונות, קבצים, מיקום), סטטוסי מסירה וקריאה, תבניות ופרטי חיבור לחשבון WhatsApp Business.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Facebook Messenger ו-Instagram Direct:</strong> לאחר שהארגון חיבר עמוד פייסבוק / חשבון אינסטגרם עסקי: מזהה המשתמש בפלטפורמה, שם או שם משתמש ותמונת פרופיל (כפי ש-Meta מעבירה), תוכן ההודעות והמדיה, הודעות שנשלחו מתיבת העמוד, וכן <strong>תגובות ציבוריות</strong> לפוסטים של העמוד / החשבון המחובר ותשובות שנשלחו אליהן (לרבות הודעה פרטית בתגובה לתגובה).
        </li>
        <li className="TermOfUse-list-item">
          <strong>דוא"ל:</strong> לאחר שהארגון חיבר Gmail או Outlook / Microsoft 365: הודעות מתיבת הדואר הנכנס ומהפריטים שנשלחו (שולח, נמענים, נושא, תוכן ושמות קבצים מצורפים), כדי להציגן בתיבת הדואר המשותפת, ושליחת מיילים ותשובות.
        </li>
        <li className="TermOfUse-list-item">
          <strong>טלפוניה:</strong> מספרי הטלפון, מועד ומשך השיחה, כיוון השיחה ומי ענה; הודעות קוליות; <strong>הקלטות שיחה</strong> (לפי מדיניות ההקלטה שהארגון הגדיר), תמלולים, סיכומי AI ותיוג דוברים; וכן הקלטות ותמלולים של שיחות עם סוכן ה-AI הקולי.
        </li>
        <li className="TermOfUse-list-item">
          <strong>פגישות וידאו:</strong> כשהארגון מזמין את נציג הפגישות של גמבוט לפגישה ב-Zoom, Google Meet או Teams, הנציג מצטרף כמשתתף (בשם הנציג הנראה לכולם) ומפיק תמלול וסיכום, ובהתאם לבחירת הארגון גם הקלטת שמע או וידאו.
        </li>
        <li className="TermOfUse-list-item">
          <strong>SMS, טפסים, דפי נחיתה, ווידג'ט באתר ו-Lead Ads (Facebook, TikTok):</strong> הפרטים שהגולש או המתעניין מסר (למשל שם, טלפון, אימייל) וההודעות שלו.
        </li>
        <li className="TermOfUse-list-item">
          <strong>הערות, תגיות, משימות ושדות מותאמים</strong> שצוות הארגון מוסיף לאנשי הקשר.
        </li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>ג. חשבונות פרסום ויומן:</strong> לאחר חיבור: נתוני ביצועי מודעות (Meta Ads, Google Ads, בקריאה בלבד), שליחת המרות לא-מקוונות ל-Google Ads, ואירועי יומן (Google Calendar / Outlook).
      </p>

      <p className="TermOfUse-paragraph">
        <strong>ד. האפליקציה לנייד:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">מצלמה וגלריה: שיתוף תמונות וקבצים בשיחות. מיקרופון: שיחות בתוך האפליקציה.</li>
        <li className="TermOfUse-list-item">
          <strong>(Android) מצב הטלפון ויומן השיחות:</strong> האפליקציה קוראת שיחות שהסתיימו (מספר, מועד ומשך) ומדווחת אותן לפעילות איש הקשר בארגון.
        </li>
        <li className="TermOfUse-list-item">
          <strong>מיקום:</strong> נאסף רק בעת דיווח כניסה או יציאה בדיווח שעות מבוסס מיקום, לאימות הימצאות במקום העבודה, ורק לאחר אישורך במכשיר.
        </li>
        <li className="TermOfUse-list-item">יומן המכשיר (ליצירת אירועים) והתראות. ניתן לשלול כל הרשאה בהגדרות המכשיר; חלק מהתכונות לא יעבדו בלעדיה.</li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>ה. תשלום וחיוב:</strong> פרטי חיוב וחשבוניות. נתוני כרטיס האשראי מעובדים אצל ספק סליקה מאושר PCI-DSS ואנו מקבלים אסימון בלבד. איננו שומרים מספרי כרטיס מלאים.
      </p>
      <p className="TermOfUse-paragraph">
        <strong>ו. מידע טכני ואתר:</strong> כתובת IP, סוג דפדפן ומכשיר ויומני שגיאות. עוגיות באתר מתוארות בסעיף 8.
      </p>
    </section>

    {/* 3. Use */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">3. כיצד אנו משתמשים במידע</h2>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">לספק את השירות: לשלוח ולקבל הודעות, להציג שיחות, לנהל אנשי קשר ולידים, להפעיל אוטומציות, תיבת דואר משותפת, טלפוניה ויומן.</li>
        <li className="TermOfUse-list-item">להפעיל כלי בינה מלאכותית שהארגון בחר להפעיל (סעיף 4).</li>
        <li className="TermOfUse-list-item">לאמת משתמשים, למנוע גישה לא מורשית ולאבטח את המערכת.</li>
        <li className="TermOfUse-list-item">לחייב, להפיק חשבוניות ולנהל את המנוי.</li>
        <li className="TermOfUse-list-item">לתמיכה, לשליחת עדכוני שירות והתראות חשובות, ולשיפור השירות באמצעות נתוני שימוש.</li>
        <li className="TermOfUse-list-item">לעמוד בחובות חוקיות ולהגן על זכויותינו.</li>
      </ul>
      <p className="TermOfUse-paragraph">
        <strong>איננו</strong> משתמשים בתוכן ההודעות, בשיחות, בהקלטות ובאנשי הקשר של הלקוח, או בנתונים שהתקבלו מ-Google, Microsoft או Meta, לפרסום, למכירה, לבניית פרופילים שיווקיים או לאימון מודלי בינה מלאכותית או למידת מכונה.
      </p>
    </section>

    {/* 4. AI */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">4. בינה מלאכותית ועיבוד אוטומטי</h2>
      <p className="TermOfUse-paragraph">
        כשהארגון מפעיל את Gambot AI, בוט AI, סוכן קולי, סוכן פגישות או סיכומי AI, אנו שולחים לספקי ה-AI שלנו (OpenAI, Anthropic ו-Google) את המידע הנחוץ לביצוע המשימה: הודעות מהשיחה ופרטי איש הקשר הנחוצים למענה, תוכן בסיס הידע של הארגון, הודעות קוליות לתמלול, תמונות ומסמכים שנשלחו לניתוח, ושמע של שיחה בזמן אמת בסוכן הקולי.
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">גמבוט אינה מאמנת מודלים על המידע, ובהתאם לתנאי ה-API העסקיים של ספקים אלה המידע שנשלח אליהם דרך ה-API אינו משמש לאימון המודלים שלהם.</li>
        <li className="TermOfUse-list-item">תוכן תיבות הדואר של Gmail אינו נשלח לספקי AI.</li>
        <li className="TermOfUse-list-item">תשובות AI עלולות להיות שגויות. הארגון יכול להשהות את ה-AI בכל שיחה ולהשתלט עליה, והוא אחראי לכך שלקוחות הקצה יידעו כשהם משוחחים עם בוט, ככל שהדין או מדיניות הפלטפורמה דורשים.</li>
        <li className="TermOfUse-list-item">איננו מקבלים החלטות אוטומטיות בעלות השפעה משפטית על אדם. ההחלטות העסקיות הן של הארגון.</li>
      </ul>
    </section>

    {/* 5. Meta */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">5. נתוני פלטפורמת Meta (WhatsApp, Facebook, Instagram)</h2>
      <p className="TermOfUse-paragraph">
        גמבוט משתמשת ב-Meta Platform APIs בהתאם ל-<a href={META_TERMS_URL} target="_blank" rel="noopener noreferrer">Meta Platform Terms</a>. הגישה לחשבונות Facebook ו-Instagram נעשית רק לאחר שמנהל הארגון חיבר אותם במפורש ואישר את ההרשאות במסך ההרשאות של Meta, ורק לעמודים ולחשבונות שבחר.
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>pages_show_list, pages_manage_metadata, business_management:</strong> זיהוי העמודים והחשבונות העסקיים שנבחרו, והרשמה לקבלת אירועים (Webhooks).
        </li>
        <li className="TermOfUse-list-item">
          <strong>pages_messaging, instagram_manage_messages:</strong> קבלה ושליחה של הודעות Messenger ו-Instagram Direct בשם העסק, כולל תשובות AI ואוטומציות שהארגון הגדיר.
        </li>
        <li className="TermOfUse-list-item">
          <strong>pages_read_engagement, pages_read_user_content, pages_manage_engagement, instagram_basic, instagram_manage_comments:</strong> קריאת תגובות לפוסטים של העמוד / החשבון המחובר, מענה אליהן (כולל הודעה פרטית בתגובה לתגובה), ושליפת פרטי הפרופיל הבסיסיים של הפונים.
        </li>
        <li className="TermOfUse-list-item">
          <strong>leads_retrieval, ads_read:</strong> אחזור לידים מטפסי Lead Ads והעברתם ל-CRM של הארגון, וקריאת נתוני ביצועי מודעות להצגה בדוחות (קריאה בלבד).
        </li>
      </ul>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">המידע מוצג רק לארגון שחיבר את העמוד או החשבון, ונשמר בחשבון הארגון בלבד.</li>
        <li className="TermOfUse-list-item">איננו מוכרים נתוני Meta, איננו משתמשים בהם לפרסום, לבניית פרופילים או לאימון מודלים, ואיננו מעבירים אותם לצד שלישי מעבר לספקי התשתית ולספקי ה-AI המפורטים בסעיף 7 לצורך מתן השירות.</li>
        <li className="TermOfUse-list-item">
          <strong>ניתוק:</strong> ניתן לנתק את העמוד או החשבון במסך "חיבורים" בגמבוט (האסימונים נמחקים והסנכרון נעצר) ו/או להסיר את גמבוט ב-Facebook תחת "הגדרות ← אינטגרציות עסקיות".
        </li>
        <li className="TermOfUse-list-item">
          <strong>מחיקת מידע:</strong> הוראות מחיקה מלאות בדף <a href={DATA_DELETION_URL}>מחיקת מידע</a>.
        </li>
      </ul>
    </section>

    {/* 6. Google / Microsoft */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">6. נתוני Google ו-Microsoft (דוא"ל, יומן, פרסום)</h2>
      <p className="TermOfUse-paragraph">
        <strong>Google (רק לאחר שהמשתמש חיבר במפורש):</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>Gmail:</strong> (א) קריאה בלבד של הודעות בתיבת הדואר הנכנס ובפריטים שנשלחו (<code>gmail.readonly</code>), כדי להציגן בתיבת הדואר המשותפת של הארגון, לשייך הודעה לאיש קשר או ליד לפי כתובת המייל, לשייך אותה לנציג ולהתריע עליה; (ב) שליחת מיילים בשם המשתמש (<code>gmail.send</code>) כשהוא משיב מתיבת הדואר או שולח דיוור. איננו משנים, מוחקים או מארכבים הודעות ב-Gmail.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Google Calendar:</strong> יצירה, עדכון וקריאה של אירועים (<code>calendar.events</code>), לסנכרון פגישות ותורים.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Google Ads (חיבור נפרד):</strong> קריאת נתוני קמפיינים ושליחת המרות לא-מקוונות (<code>adwords</code>), לפי בחירת הארגון.
        </li>
        <li className="TermOfUse-list-item">
          הודעות Gmail נשמרות בחשבון הארגון בגמבוט בלבד, אינן משותפות עם צדדים שלישיים (פרט לספקי התשתית המאחסנים אותן עבורנו), ואינן משמשות לפרסום או לאימון מודלי למידת מכונה או בינה מלאכותית.
        </li>
        <li className="TermOfUse-list-item">
          <strong>ניתוק וביטול:</strong> ניתן לנתק את החיבור במסך "חיבורים" (הסנכרון נעצר והאסימונים נמחקים) ולבטל את הגישה ב-<a href={GOOGLE_PERMISSIONS_URL} target="_blank" rel="noopener noreferrer">הגדרות החשבון של Google</a>. מיילים שסונכרנו לגמבוט יימחקו מהמערכת לפי בקשה (סעיף 9).
        </li>
      </ul>
      <p className="TermOfUse-paragraph">
        <strong>Microsoft (Outlook / Microsoft 365, רק לאחר שהמשתמש חיבר במפורש):</strong> קריאה, שליחה ועדכון של הודעות דוא"ל (Mail.Read, Mail.ReadWrite, Mail.Send) ואירועי יומן (Calendars.ReadWrite), לצורך תיבת הדואר המשותפת, שליחת מיילים וסנכרון יומן. במצב חיבור מלא נדרשות גם הרשאות לקבצי OneDrive / SharePoint / Excel שהארגון בוחר לעבוד מולם באוטומציות. השימוש בהרשאות אלה מוגבל לתכונות אלה בלבד, והמידע אינו משמש לפרסום או לאימון מודלים.
      </p>
    </section>

    {/* 7. Sharing / sub-processors */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">7. שיתוף מידע וספקי משנה</h2>
      <p className="TermOfUse-paragraph">
        אנו משתפים מידע רק עם ספקים הנחוצים להפעלת השירות, ובהיקף הנדרש. ספקי המשנה העיקריים:
      </p>
      <ProcessorsTable
        head={['ספק', 'מטרה', 'מיקום עיבוד עיקרי']}
        rows={[
          ['Meta (WhatsApp, Messenger, Instagram, Lead Ads)', 'שליחה וקבלה של הודעות, תגובות ולידים בשם העסק', 'ארה"ב ומיקומי Meta'],
          ['Google (Firebase / Firestore, Cloud Storage, Gmail, Calendar, Ads, Gemini)', 'אחסון ותשתית (מסד הנתונים הראשי ממוקם בארה"ב), חיבורי דוא"ל / יומן / פרסום שהמשתמש בחר, ומודל AI', 'ארה"ב'],
          ['Microsoft (Azure, Microsoft Graph)', 'אירוח שרתי השירות; חיבור Outlook / Microsoft 365', 'לפי אזורי Microsoft'],
          ['OpenAI', 'יצירת תשובות AI, תמלול הודעות קוליות, ניתוח תמונות ומסמכים, סוכן קולי בשיחות', 'ארה"ב'],
          ['Anthropic', 'יצירת תשובות וניתוח באמצעות AI', 'ארה"ב'],
          ['Telnyx, Twilio', 'טלפוניה, מספרי טלפון, שיחות, הקלטות ו-SMS', 'ארה"ב ומיקומי הספקים'],
          ['Multisend', 'שליחת SMS בישראל', 'ישראל'],
          ['Recall.ai', 'הצטרפות לפגישות וידאו, הקלטה ותמלול', 'ארה"ב'],
          ['טרנזילה (וספקי סליקה נוספים)', 'סליקת תשלומים', 'ישראל'],
          ['Jina AI', 'קריאת תוכן דפי אינטרנט ציבוריים של העסק לבניית בסיס ידע (רק כתובות שהלקוח הזין)', 'ארה"ב'],
          ['שירותים שהלקוח בוחר לחבר (למשל Shopify, Microsoft Dynamics 365, TikTok, מערכות חשבוניות וגיליונות)', 'סנכרון מידע בין גמבוט לשירות שהלקוח חיבר', 'לפי השירות'],
        ]}
      />
      <p className="TermOfUse-paragraph">
        <strong>בנוסף, אנו עשויים לחשוף מידע</strong> לרשויות כשהדבר נדרש בדין או בצו, וכחלק ממיזוג או רכישה של החברה, בכפוף לחובות סודיות.
      </p>
      <p className="TermOfUse-paragraph">
        <strong>אנחנו לא:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">מוכרים מידע אישי לצדדים שלישיים.</li>
        <li className="TermOfUse-list-item">משתפים מידע למטרות פרסום.</li>
        <li className="TermOfUse-list-item">ניגשים ל-Gmail, ליומן, לחשבון Meta או ל-Microsoft אם הארגון לא חיבר אותם במפורש.</li>
        <li className="TermOfUse-list-item">משתמשים בנתוני Google, Microsoft או Meta לפרסום, או לאימון מודלי למידת מכונה או בינה מלאכותית.</li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>העברת מידע אל מחוץ לישראל:</strong> מסד הנתונים הראשי שלנו מאוחסן בארה"ב (Google Cloud), ומידע מעובד גם אצל ספקי המשנה שלעיל, בישראל ומחוצה לה. אנו מסתמכים על ההתחייבויות החוזיות והאבטחתיות של הספקים ועל מנגנוני העברה מקובלים, בהתאם לחוק הגנת הפרטיות ולתקנות הגנת הפרטיות (העברת מידע אל מאגרי מידע שמחוץ לגבולות המדינה), ובמקרים הרלוונטיים בהתאם ל-GDPR.
      </p>
    </section>

    {/* 8. Cookies */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">8. עוגיות ודיוור שיווקי</h2>
      <p className="TermOfUse-paragraph">
        האתר משתמש בעוגיות (Cookies) ובאחסון מקומי בדפדפן בשלוש קטגוריות:
      </p>
      <ul className="TermOfUse-list">
        <li><strong>חיוניות</strong> — נדרשות לאימות, אבטחה, שמירת העדפות שפה, נגישות והסכמה. פועלות תמיד ואינן דורשות הסכמה.</li>
        <li><strong>סטטיסטיקה (Google Analytics)</strong> — מסייעות לנו להבין כיצד משתמשים באתר ולשפר אותו. נטענות רק לאחר הסכמתך.</li>
        <li><strong>שיווק (Google Ads, Meta Pixel)</strong> — מודדות המרות ומאפשרות הצגת פרסומות רלוונטיות. נטענות רק לאחר הסכמתך.</li>
      </ul>
      <p className="TermOfUse-paragraph">
        בכניסה הראשונה לאתר תוצג לך האפשרות לאשר, לדחות או לבחור קטגוריות. ניתן לשנות או לבטל את ההסכמה בכל עת דרך הקישור &quot;הגדרות עוגיות&quot; בתחתית האתר; ביטול ההסכמה פועל מרגע הלחיצה ומוחק את העוגיות שנוצרו. ניתן גם לחסום עוגיות בהגדרות הדפדפן.
      </p>
      <p className="TermOfUse-paragraph">
        דיוור שיווקי (הודעות וואטסאפ, SMS או דוא&quot;ל) יישלח אך ורק למי שנתן הסכמה מפורשת לכך, בהתאם לסעיף 30א לחוק התקשורת (בזק ושידורים), ובכל הודעה תופיע אפשרות הסרה. ניתן להסיר את עצמך בכל עת על ידי מענה &quot;הסר&quot; להודעה או פנייה ל־info@gambot.co.il. בדיוור שהלקוח שולח באמצעות גמבוט, האחריות לקבלת ההסכמה חלה על הלקוח.
      </p>
    </section>

    {/* Calls recording & employees */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">8א. הקלטות, פגישות ומעקב עובדים</h2>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">הקלטת שיחות מופעלת לפי מדיניות ההקלטה שהארגון הגדיר, ולארגון קיימת אפשרות להשמיע למתקשרים הודעה על כך (ברירת המחדל: "לידיעתך, השיחה מוקלטת לצורכי שירות ואיכות").</li>
        <li className="TermOfUse-list-item">נציג הפגישות מצטרף לפגישות בשם הנציג הנראה לכל המשתתפים. הארגון אחראי ליידע את המשתתפים ולקבל את הסכמתם להקלטה או לתמלול כנדרש בדין.</li>
        <li className="TermOfUse-list-item">דיווח שעות מבוסס מיקום באפליקציה אוסף מיקום רק בעת דיווח, ועל הארגון להודיע על כך לעובדיו ולהסדיר זאת מולם כנדרש בדין.</li>
        <li className="TermOfUse-list-item">הארגון יכול למחוק אנשי קשר ופגישות מתוך המערכת, ולבקש מאיתנו למחוק הקלטות, תמלולים ושיחות (סעיף 9).</li>
      </ul>
    </section>

    {/* 9. Security, retention, deletion */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">9. אבטחה, שמירה ומחיקה</h2>

      <p className="TermOfUse-paragraph">
        <strong>אמצעי אבטחה:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>הצפנה:</strong> כל הנתונים מוצפנים בתנועה (TLS/SSL) ובמנוחה (AES-256).
        </li>
        <li className="TermOfUse-list-item">
          <strong>אימות ובקרת גישה:</strong> Firebase Authentication, הרשאות מבוססות תפקיד, והפרדה בין הארגונים: משתמשים רואים רק נתונים של הארגון שלהם.
        </li>
        <li className="TermOfUse-list-item">
          <strong>תשלומים:</strong> נתוני כרטיס אשראי מעובדים אצל ספק סליקה מאושר PCI-DSS. איננו שומרים מספרי כרטיס מלאים.
        </li>
        <li className="TermOfUse-list-item">
          <strong>ניטור וגיבויים:</strong> רישום פעילות, וגיבויים קבועים עם אפשרות שחזור לנקודת זמן.
        </li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>תקופת שמירה:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>חשבונות פעילים:</strong> המידע נשמר כל עוד החשבון פעיל, או עד שהארגון מוחק אותו.
        </li>
        <li className="TermOfUse-list-item">
          <strong>סגירת חשבון:</strong> לאחר סגירת חשבון המידע נשמר עד 30 יום לצורכי שחזור, ולאחר מכן נמחק לצמיתות, למעט מידע שנדרשים לשמור על פי דין.
        </li>
        <li className="TermOfUse-list-item">
          <strong>גיבויים:</strong> מידע שנמחק עשוי להישאר בגיבוי השחזור לנקודת זמן עד 7 ימים.
        </li>
        <li className="TermOfUse-list-item">
          <strong>רישומי חיוב:</strong> נשמרים 7 שנים כנדרש בחוק המס הישראלי.
        </li>
        <li className="TermOfUse-list-item">
          <strong>ניתוק חיבור (Meta, Google, Microsoft):</strong> האסימונים נמחקים והסנכרון נעצר. שיחות והודעות שכבר נשמרו נשארות בחשבון הארגון עד שיימחקו.
        </li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>בקשת מחיקה:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          ניתן לבקש מחיקה של המידע האישי שלך בכל עת באימייל <a href="mailto:info@gambot.co.il">info@gambot.co.il</a> או דרך הדף <a href={DATA_DELETION_URL}>מחיקת מידע</a>, והבקשה תטופל תוך 30 יום.
        </li>
        <li className="TermOfUse-list-item">
          לקוח של גמבוט (עסק) רשאי להגיש בקשה אחת למחיקה מרוכזת של נתוני החשבון, ללא עלות נוספת, במהלך כל תקופת ההתקשרות עם גמבוט. בקשות נוספות ייבחנו בהתאם להיתכנות הטכנית ולשיקול דעתה של גמבוט, כמפורט ב<a href={TERMS_URL}>תנאי השימוש</a>. אין בכך כדי לגרוע מזכויותיך על פי דין.
        </li>
        <li className="TermOfUse-list-item">
          אם פנית לעסק דרך גמבוט, ייתכן שנפנה אותך או נעביר את הבקשה לעסק, שהוא בעל המאגר.
        </li>
        <li className="TermOfUse-list-item">
          מידע מסוים עשוי להישמר אם נדרש בדין או לצורך הגנה משפטית.
        </li>
      </ul>
    </section>

    {/* Your Rights */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">10. זכויותיך</h2>

      <p className="TermOfUse-paragraph">
        <strong>על פי חוק הגנת הפרטיות הישראלי ועל פי ה-GDPR, ככל שהוא חל, יש לך זכות:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">לעיין במידע האישי שלך ולקבל עותק ממנו</li>
        <li className="TermOfUse-list-item">לתקן מידע לא מדויק</li>
        <li className="TermOfUse-list-item">לבקש מחיקת המידע שלך</li>
        <li className="TermOfUse-list-item">להתנגד לעיבוד, ולבקש הגבלה שלו</li>
        <li className="TermOfUse-list-item">לניידות המידע</li>
        <li className="TermOfUse-list-item">לבטל הסכמה בכל עת, ללא פגיעה בעיבוד שנעשה לפני כן</li>
        <li className="TermOfUse-list-item">להגיש תלונה לרשות להגנת הפרטיות</li>
      </ul>
      <p className="TermOfUse-paragraph">
        לבקשות: <a href="mailto:info@gambot.co.il">info@gambot.co.il</a>. נבקש לאמת את זהותך לפני מסירת מידע או מחיקתו.
      </p>
    </section>

    {/* Children's Privacy */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">11. פרטיות ילדים</h2>
      <p className="TermOfUse-paragraph">
        השירותים שלנו אינם מיועדים לילדים מתחת לגיל 18. אנחנו לא אוספים במודע נתונים מילדים.
      </p>
    </section>

    {/* Changes to Privacy Policy */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">12. שינויים במדיניות</h2>
      <p className="TermOfUse-paragraph">
        אנו עשויים לעדכן את מדיניות הפרטיות מעת לעת. נודיע על כל שינוי מהותי באימייל או דרך הפלטפורמה, ותאריך העדכון האחרון מופיע בראש המסמך.
      </p>
    </section>

    {/* Contact */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">13. צור קשר</h2>

      <p className="TermOfUse-paragraph">
        <strong>לכל שאלה או בקשה הקשורה לפרטיות, צרו קשר בכתובת:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          אימייל: <a href="mailto:info@gambot.co.il">info@gambot.co.il</a>
        </li>
        <li className="TermOfUse-list-item">
          כתובת: נתניה, ישראל
        </li>
        <li className="TermOfUse-list-item">
          אתר: <a href="https://gambot.co.il" target="_blank" rel="noopener noreferrer">https://gambot.co.il</a>
        </li>
      </ul>
    </section>

    {/* Google API Compliance */}
    <section className="TermOfUse-section TermOfUse-callout">
      <h2 className="TermOfUse-subheader">תאימות למדיניות נתוני משתמש של Google API Services</h2>
      <p className="TermOfUse-paragraph">
        <strong>השימוש וההעברה של מידע שהתקבל מ-Google APIs על ידי Gambot עומדים ב<a href={GOOGLE_API_POLICY_URL} target="_blank" rel="noopener noreferrer">מדיניות נתוני משתמש של Google API Services</a>, כולל דרישות השימוש המוגבל.</strong>
      </p>
      <p className="TermOfUse-paragraph">
        באופן ספציפי:
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">אנו מבקשים רק את ההיקפים הנחוצים לתכונות שהמשתמש בוחר להפעיל: אימות, קריאה בלבד של Gmail (<code>gmail.readonly</code>) לתיבת דואר משותפת, שליחת מיילים (<code>gmail.send</code>), סנכרון יומן (<code>calendar.events</code>) וחיבור Google Ads (<code>adwords</code>)</li>
        <li className="TermOfUse-list-item">אנו משתמשים בנתוני Gmail רק כדי לספק או לשפר תכונות הנראות והמוצגות בממשק, אנו לא מעבירים אותם לצדדים שלישיים (פרט לספקי התשתית המאחסנים אותם עבורנו) ולא משתמשים בהם לאימון מודלי למידת מכונה או בינה מלאכותית</li>
        <li className="TermOfUse-list-item">אנו לא משתמשים בנתוני משתמש Google לפרסום</li>
        <li className="TermOfUse-list-item">אנו לא מאפשרים לבני אדם לקרוא נתוני משתמש Google אלא אם נדרש לאבטחה, תאימות או בהסכמה מפורשת של המשתמש</li>
        <li className="TermOfUse-list-item">כל הטיפול בנתונים עומד בדרישות השימוש המוגבל של Google</li>
      </ul>
    </section>
  </>
);

// English Content
export const EnglishContent = () => (
  <>
    {/* Introduction */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">Introduction</h2>
      <p className="TermOfUse-paragraph">
        Gambot ("Gambot", "we", "our") provides businesses with a platform to manage communication with their customers: WhatsApp, Facebook Messenger, Instagram messages and comments, email, telephony and SMS, together with a CRM, automations and AI tools. This Privacy Policy explains what information we collect, how we use it, who we share it with, and how you can exercise your rights.
      </p>
      <p className="TermOfUse-paragraph">
        It applies to our website, the management console, the mobile app, and the connections to third-party services (Meta, Google, Microsoft, TikTok and others) that an organization chooses to connect.
      </p>
    </section>

    {/* Roles */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">1. Our Role and the Customer's Role</h2>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>Information about the organization's end customers</strong> (people who talk to the business on WhatsApp, Messenger, Instagram, email or phone, and their contact details, leads and recordings): <strong>the organization using Gambot (the "Customer") is the data controller</strong>. It is responsible for the legal basis for processing, for informing people, for obtaining consents (including marketing messages and call recording) and for responding to their requests. Gambot acts as the Customer's data processor and processes the information only to provide the service and according to the Customer's instructions.
        </li>
        <li className="TermOfUse-list-item">
          <strong>If you contacted a business</strong> and your data is held in Gambot, please contact that business first. We will help the business fulfil your request, and you may also contact us directly (see Section 9).
        </li>
        <li className="TermOfUse-list-item">
          <strong>Information about platform users (the Customer's staff), subscribers, website visitors and people who contact us:</strong> Gambot is the data controller.
        </li>
      </ul>
    </section>

    {/* 2. Data collected */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">2. Information We Collect</h2>

      <p className="TermOfUse-paragraph">
        <strong>A. Account and users:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">Name, email, phone, role and permissions, organization details, and language preferences.</li>
        <li className="TermOfUse-list-item">
          <strong>Sign in with Google:</strong> your email address, name and profile picture, for authentication.
        </li>
        <li className="TermOfUse-list-item">Device identifiers and push-notification tokens for the app, and usage and error logs.</li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>B. Contacts and conversations, by channel</strong> (each channel is connected explicitly by the organization):
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>WhatsApp (Meta WhatsApp Business Platform):</strong> phone numbers, profile name, message content (text, voice notes, images, files, location), delivery and read statuses, templates, and WhatsApp Business account connection details.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Facebook Messenger and Instagram Direct:</strong> after the organization connects a Facebook Page / Instagram professional account: the platform user ID, name or username and profile picture (as provided by Meta), message and media content, messages sent from the Page inbox, and <strong>public comments</strong> on posts of the connected Page / account and the replies sent to them (including a private message in reply to a comment).
        </li>
        <li className="TermOfUse-list-item">
          <strong>Email:</strong> after the organization connects Gmail or Outlook / Microsoft 365: messages in the Inbox and sent items (sender, recipients, subject, body and attachment names), to show them in the shared mailbox, and sending emails and replies.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Telephony:</strong> phone numbers, time and duration of calls, call direction and who answered; voicemails; <strong>call recordings</strong> (according to the recording policy the organization has set), transcripts, AI summaries and speaker labeling; and recordings and transcripts of calls with the AI voice agent.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Video meetings:</strong> when the organization invites the Gambot meeting agent to a Zoom, Google Meet or Teams meeting, the agent joins as a participant (under an agent name visible to everyone) and produces a transcript and summary and, depending on the organization's choice, an audio or video recording.
        </li>
        <li className="TermOfUse-list-item">
          <strong>SMS, forms, landing pages, the website widget and Lead Ads (Facebook, TikTok):</strong> the details the visitor or prospect submits (for example name, phone, email) and their messages.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Notes, tags, tasks and custom fields</strong> added to contacts by the organization's team.
        </li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>C. Advertising accounts and calendars:</strong> after connection: ad performance data (Meta Ads, Google Ads, read-only), offline conversions sent to Google Ads, and calendar events (Google Calendar / Outlook).
      </p>

      <p className="TermOfUse-paragraph">
        <strong>D. Mobile app:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">Camera and gallery: sharing photos and files in conversations. Microphone: calls inside the app.</li>
        <li className="TermOfUse-list-item">
          <strong>(Android) Phone state and call log:</strong> the app reads finished calls (number, time and duration) and reports them to the contact's activity in the organization.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Location:</strong> collected only when you clock in or out in location-based time reporting, to verify presence at the workplace, and only after you grant permission on the device.
        </li>
        <li className="TermOfUse-list-item">Device calendar (to create events) and notifications. You can deny any permission in the device settings; some features will not work without it.</li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>E. Payment and billing:</strong> billing details and invoices. Card data is processed by a PCI-DSS certified payment provider and we receive a token only. We do not store full card numbers.
      </p>
      <p className="TermOfUse-paragraph">
        <strong>F. Technical and website data:</strong> IP address, browser and device type, and error logs. Website cookies are described in Section 8.
      </p>
    </section>

    {/* 3. Use */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">3. How We Use Information</h2>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">To provide the service: send and receive messages, display conversations, manage contacts and leads, run automations, the shared mailbox, telephony and calendar.</li>
        <li className="TermOfUse-list-item">To run the AI tools the organization chose to enable (Section 4).</li>
        <li className="TermOfUse-list-item">To authenticate users, prevent unauthorized access and secure the system.</li>
        <li className="TermOfUse-list-item">To bill, issue invoices and manage the subscription.</li>
        <li className="TermOfUse-list-item">For support, service updates and important notices, and to improve the service using usage data.</li>
        <li className="TermOfUse-list-item">To comply with legal obligations and protect our rights.</li>
      </ul>
      <p className="TermOfUse-paragraph">
        We do <strong>not</strong> use message content, conversations, recordings and contacts of the Customer, or data received from Google, Microsoft or Meta, for advertising, for sale, for building marketing profiles, or to train artificial-intelligence or machine-learning models.
      </p>
    </section>

    {/* 4. AI */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">4. Artificial Intelligence and Automated Processing</h2>
      <p className="TermOfUse-paragraph">
        When an organization enables Gambot AI, an AI bot, the voice agent, the meeting agent or AI summaries, we send to our AI providers (OpenAI, Anthropic and Google) the information needed for the task: messages from the conversation and the contact details needed to answer, the organization's knowledge-base content, voice notes for transcription, images and documents sent for analysis, and the live audio of a call handled by the voice agent.
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">Gambot does not train models on this information, and under these providers' business API terms, information sent through their API is not used to train their models.</li>
        <li className="TermOfUse-list-item">The content of Gmail mailboxes is not sent to AI providers.</li>
        <li className="TermOfUse-list-item">AI answers may be wrong. The organization can pause the AI in any conversation and take over, and is responsible for letting end customers know when they are talking to a bot, where the law or platform policy requires it.</li>
        <li className="TermOfUse-list-item">We do not make automated decisions with legal effect on a person. Business decisions are the organization's.</li>
      </ul>
    </section>

    {/* 5. Meta */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">5. Meta Platform Data (WhatsApp, Facebook, Instagram)</h2>
      <p className="TermOfUse-paragraph">
        Gambot uses the Meta Platform APIs in accordance with the <a href={META_TERMS_URL} target="_blank" rel="noopener noreferrer">Meta Platform Terms</a>. Access to Facebook and Instagram accounts is made only after an organization administrator explicitly connects them and approves the permissions on Meta's permissions dialog, and only for the Pages and accounts they select.
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>pages_show_list, pages_manage_metadata, business_management:</strong> identify the selected Pages and business assets and subscribe to events (webhooks).
        </li>
        <li className="TermOfUse-list-item">
          <strong>pages_messaging, instagram_manage_messages:</strong> receive and send Messenger and Instagram Direct messages on behalf of the business, including AI replies and automations the organization configured.
        </li>
        <li className="TermOfUse-list-item">
          <strong>pages_read_engagement, pages_read_user_content, pages_manage_engagement, instagram_basic, instagram_manage_comments:</strong> read comments on posts of the connected Page / account, reply to them (including a private message in reply to a comment), and fetch the basic profile details of the people who contact the business.
        </li>
        <li className="TermOfUse-list-item">
          <strong>leads_retrieval, ads_read:</strong> retrieve leads from Lead Ads forms and deliver them to the organization's CRM, and read ad performance data to show in reports (read-only).
        </li>
      </ul>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">The information is shown only to the organization that connected the Page or account and is stored in that organization's account only.</li>
        <li className="TermOfUse-list-item">We do not sell Meta data, use it for advertising, profiling or model training, or transfer it to third parties beyond the infrastructure and AI providers listed in Section 7 to provide the service.</li>
        <li className="TermOfUse-list-item">
          <strong>Disconnecting:</strong> you can disconnect the Page or account in Gambot's "Connections" screen (the tokens are deleted and syncing stops) and/or remove Gambot in Facebook under "Settings → Business Integrations".
        </li>
        <li className="TermOfUse-list-item">
          <strong>Deleting data:</strong> full deletion instructions are on the <a href={DATA_DELETION_URL}>Data Deletion</a> page.
        </li>
      </ul>
    </section>

    {/* 6. Google / Microsoft */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">6. Google and Microsoft Data (Email, Calendar, Advertising)</h2>
      <p className="TermOfUse-paragraph">
        <strong>Google (only after the user explicitly connects):</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>Gmail:</strong> (a) read-only access to messages in the Inbox and sent items (<code>gmail.readonly</code>) to show them in the organization's shared mailbox, link a message to a contact or lead by email address, assign it to a team member and notify them; (b) sending email on behalf of the user (<code>gmail.send</code>) when they reply from the mailbox or send a campaign. We do not modify, delete or archive messages in Gmail.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Google Calendar:</strong> create, update and read events (<code>calendar.events</code>) to sync meetings and appointments.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Google Ads (separate connection):</strong> read campaign data and send offline conversions (<code>adwords</code>), as the organization chooses.
        </li>
        <li className="TermOfUse-list-item">
          Gmail messages are stored only in the organization's workspace in Gambot, are not shared with third parties (other than the infrastructure providers that host them for us), and are not used for advertising or to train machine-learning or artificial-intelligence models.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Disconnecting and revoking:</strong> you can disconnect in the "Connections" screen (syncing stops and the stored tokens are deleted) and revoke access in your <a href={GOOGLE_PERMISSIONS_URL} target="_blank" rel="noopener noreferrer">Google Account settings</a>. Emails synced to Gambot will be deleted from our systems on request (Section 9).
        </li>
      </ul>
      <p className="TermOfUse-paragraph">
        <strong>Microsoft (Outlook / Microsoft 365, only after the user explicitly connects):</strong> read, send and update email messages (Mail.Read, Mail.ReadWrite, Mail.Send) and calendar events (Calendars.ReadWrite) for the shared mailbox, sending emails and calendar sync. In full connection mode, permissions to OneDrive / SharePoint / Excel files that the organization chooses to work with in automations are also requested. Use of these permissions is limited to these features, and the information is not used for advertising or model training.
      </p>
    </section>

    {/* 7. Sharing / sub-processors */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">7. Sharing and Sub-Processors</h2>
      <p className="TermOfUse-paragraph">
        We share information only with providers needed to operate the service, to the extent required. Our main sub-processors:
      </p>
      <ProcessorsTable
        head={['Provider', 'Purpose', 'Main processing location']}
        rows={[
          ['Meta (WhatsApp, Messenger, Instagram, Lead Ads)', 'Sending and receiving messages, comments and leads on behalf of the business', 'US and Meta locations'],
          ['Google (Firebase / Firestore, Cloud Storage, Gmail, Calendar, Ads, Gemini)', 'Storage and infrastructure (our primary database is located in the US), email / calendar / advertising connections the user chose, and an AI model', 'US'],
          ['Microsoft (Azure, Microsoft Graph)', 'Hosting of the service servers; Outlook / Microsoft 365 connection', 'Per Microsoft regions'],
          ['OpenAI', 'AI replies, voice-note transcription, image and document analysis, voice agent on calls', 'US'],
          ['Anthropic', 'AI replies and analysis', 'US'],
          ['Telnyx, Twilio', 'Telephony, phone numbers, calls, recordings and SMS', 'US and provider locations'],
          ['Multisend', 'SMS delivery in Israel', 'Israel'],
          ['Recall.ai', 'Joining video meetings, recording and transcription', 'US'],
          ['Tranzila (and other payment providers)', 'Payment processing', 'Israel'],
          ['Jina AI', 'Reading the content of the business\'s public web pages to build a knowledge base (only URLs the Customer entered)', 'US'],
          ['Services the Customer chooses to connect (for example Shopify, Microsoft Dynamics 365, TikTok, invoicing and spreadsheet systems)', 'Syncing information between Gambot and the service the Customer connected', 'Per the service'],
        ]}
      />
      <p className="TermOfUse-paragraph">
        <strong>In addition, we may disclose information</strong> to authorities where required by law or court order, and as part of a merger or acquisition of the company, subject to confidentiality obligations.
      </p>
      <p className="TermOfUse-paragraph">
        <strong>We do NOT:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">Sell personal information to third parties</li>
        <li className="TermOfUse-list-item">Share information for advertising purposes</li>
        <li className="TermOfUse-list-item">Access Gmail, Calendar, a Meta account or Microsoft unless the organization explicitly connects them</li>
        <li className="TermOfUse-list-item">Use Google, Microsoft or Meta data for advertising, or to train machine-learning or artificial-intelligence models</li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>Transfers outside Israel:</strong> our primary database is stored in the United States (Google Cloud), and information is also processed by the sub-processors above, in Israel and abroad. We rely on the providers' contractual and security commitments and on recognized transfer mechanisms, in accordance with the Israeli Privacy Protection Law and the Privacy Protection (Transfer of Data to Databases Abroad) Regulations, and, where relevant, the GDPR.
      </p>
    </section>

    {/* 8. Cookies */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">8. Cookies and Marketing Messages</h2>
      <p className="TermOfUse-paragraph">
        The website uses cookies and browser local storage in three categories:
      </p>
      <ul className="TermOfUse-list">
        <li><strong>Essential</strong> — required for authentication, security, and for remembering language, accessibility and consent preferences. Always active and do not require consent.</li>
        <li><strong>Analytics (Google Analytics)</strong> — help us understand how the site is used and improve it. Loaded only after you consent.</li>
        <li><strong>Marketing (Google Ads, Meta Pixel)</strong> — measure conversions and enable relevant ads. Loaded only after you consent.</li>
      </ul>
      <p className="TermOfUse-paragraph">
        On your first visit you will be offered to accept, reject or choose categories. You can change or withdraw consent at any time through the "Cookie settings" link at the bottom of the site; withdrawing takes effect immediately and deletes the cookies that were set. You can also block cookies in your browser settings.
      </p>
      <p className="TermOfUse-paragraph">
        Marketing messages (WhatsApp, SMS or email) are sent only to people who gave explicit consent, in accordance with Section 30A of the Israeli Communications Law (Bezeq and Broadcasting), and every message includes an opt-out option. You can unsubscribe at any time by replying "Remove" to the message or by contacting info@gambot.co.il. For messages a Customer sends through Gambot, the Customer is responsible for obtaining consent.
      </p>
    </section>

    {/* Calls recording & employees */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">8A. Recordings, Meetings and Employee Tracking</h2>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">Call recording is enabled according to the recording policy the organization has set, and the organization can play a notice to callers (default: "Please note, this call is recorded for service and quality purposes", in Hebrew).</li>
        <li className="TermOfUse-list-item">The meeting agent joins meetings under an agent name visible to all participants. The organization is responsible for informing participants and obtaining their consent to recording or transcription as required by law.</li>
        <li className="TermOfUse-list-item">Location-based time reporting in the app collects location only when you clock in or out, and the organization must notify its employees and arrange this with them as required by law.</li>
        <li className="TermOfUse-list-item">The organization can delete contacts and meetings from within the platform, and ask us to delete recordings, transcripts and conversations (Section 9).</li>
      </ul>
    </section>

    {/* 9. Security, retention, deletion */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">9. Security, Retention and Deletion</h2>

      <p className="TermOfUse-paragraph">
        <strong>Security measures:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>Encryption:</strong> all data is encrypted in transit (TLS/SSL) and at rest (AES-256).
        </li>
        <li className="TermOfUse-list-item">
          <strong>Authentication and access control:</strong> Firebase Authentication, role-based permissions, and separation between organizations: users see only their own organization's data.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Payments:</strong> card data is processed by a PCI-DSS certified payment provider. We do not store full card numbers.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Monitoring and backups:</strong> activity logging, and regular backups with point-in-time recovery.
        </li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>Retention:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          <strong>Active accounts:</strong> information is kept while the account is active, or until the organization deletes it.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Account closure:</strong> after an account is closed, information is kept for up to 30 days for recovery and then permanently deleted, except information we are required by law to keep.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Backups:</strong> deleted information may remain in the point-in-time recovery backup for up to 7 days.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Billing records:</strong> kept for 7 years as required by Israeli tax law.
        </li>
        <li className="TermOfUse-list-item">
          <strong>Disconnecting a connection (Meta, Google, Microsoft):</strong> the tokens are deleted and syncing stops. Conversations and messages that were already stored remain in the organization's account until deleted.
        </li>
      </ul>

      <p className="TermOfUse-paragraph">
        <strong>Deletion request:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          You can request deletion of your personal information at any time by email to <a href="mailto:info@gambot.co.il">info@gambot.co.il</a> or through the <a href={DATA_DELETION_URL}>Data Deletion</a> page, and the request will be handled within 30 days.
        </li>
        <li className="TermOfUse-list-item">
          A Gambot customer (a business) may submit one request for a bulk deletion of the account data, at no additional charge, during the entire period of the engagement with Gambot. Additional requests will be reviewed according to technical feasibility and Gambot's discretion, as set out in the <a href={TERMS_URL}>Terms of Use</a>. This does not limit your rights under applicable law.
        </li>
        <li className="TermOfUse-list-item">
          If you contacted a business through Gambot, we may refer you or forward the request to the business, which is the data controller.
        </li>
        <li className="TermOfUse-list-item">
          Certain information may be retained if required by law or for legal defense.
        </li>
      </ul>
    </section>

    {/* Your Rights */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">10. Your Rights</h2>

      <p className="TermOfUse-paragraph">
        <strong>Under the Israeli Privacy Protection Law and, where applicable, the GDPR, you have the right to:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">Access your personal information and receive a copy</li>
        <li className="TermOfUse-list-item">Correct inaccurate information</li>
        <li className="TermOfUse-list-item">Request deletion of your information</li>
        <li className="TermOfUse-list-item">Object to processing and request restriction</li>
        <li className="TermOfUse-list-item">Data portability</li>
        <li className="TermOfUse-list-item">Withdraw consent at any time, without affecting processing done before</li>
        <li className="TermOfUse-list-item">Lodge a complaint with the Privacy Protection Authority</li>
      </ul>
      <p className="TermOfUse-paragraph">
        Requests: <a href="mailto:info@gambot.co.il">info@gambot.co.il</a>. We will ask to verify your identity before disclosing or deleting information.
      </p>
    </section>

    {/* Children's Privacy */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">11. Children's Privacy</h2>
      <p className="TermOfUse-paragraph">
        Our services are not intended for children under 18. We do not knowingly collect data from children.
      </p>
    </section>

    {/* Changes to Privacy Policy */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">12. Changes to This Policy</h2>
      <p className="TermOfUse-paragraph">
        We may update this Privacy Policy from time to time. We will notify you of material changes by email or through the platform, and the date of the latest update appears at the top of the document.
      </p>
    </section>

    {/* Contact */}
    <section className="TermOfUse-section">
      <h2 className="TermOfUse-subheader">13. Contact Us</h2>

      <p className="TermOfUse-paragraph">
        <strong>For any question or request related to privacy, contact:</strong>
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">
          Email: <a href="mailto:info@gambot.co.il">info@gambot.co.il</a>
        </li>
        <li className="TermOfUse-list-item">
          Address: Netanya, Israel
        </li>
        <li className="TermOfUse-list-item">
          Website: <a href="https://gambot.co.il" target="_blank" rel="noopener noreferrer">https://gambot.co.il</a>
        </li>
      </ul>
    </section>

    {/* Google API Compliance */}
    <section className="TermOfUse-section TermOfUse-callout">
      <h2 className="TermOfUse-subheader">Google API Services User Data Policy Compliance</h2>
      <p className="TermOfUse-paragraph">
        <strong>Gambot's use and transfer of information received from Google APIs adheres to the <a href={GOOGLE_API_POLICY_URL} target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.</strong>
      </p>
      <p className="TermOfUse-paragraph">
        Specifically:
      </p>
      <ul className="TermOfUse-list">
        <li className="TermOfUse-list-item">We only request the scopes needed for the features the user chooses to enable: authentication, read-only Gmail (<code>gmail.readonly</code>) for the shared mailbox, sending email (<code>gmail.send</code>), calendar sync (<code>calendar.events</code>) and the Google Ads connection (<code>adwords</code>)</li>
        <li className="TermOfUse-list-item">We use Gmail data only to provide or improve features that are visible and prominent in the interface; we do NOT transfer it to third parties (other than the infrastructure providers that host it for us) and do NOT use it to train machine-learning or artificial-intelligence models</li>
        <li className="TermOfUse-list-item">We do NOT use Google user data for advertising</li>
        <li className="TermOfUse-list-item">We do NOT allow humans to read Google user data unless required for security, compliance, or with explicit user consent</li>
        <li className="TermOfUse-list-item">All data handling complies with Google's Limited Use requirements</li>
      </ul>
    </section>
  </>
);
