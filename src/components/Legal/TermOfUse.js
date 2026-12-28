'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import LegalPage from './LegalPage';
import TermOfUseEN from './TermOfUseEN';
import { TERMS_LAST_UPDATED } from './termsVersion';

// The Hebrew Terms of Use - the binding document. TermOfUseEN.js is its English translation: the same sections in the same order,
// so when a clause changes here it changes there too. TermOfUse (the default export, at the bottom) shows the one that matches the
// language of the site.
const TermOfUseHe = () => {
  return (
    <LegalPage lang="he" doc="terms" title="תנאי שימוש" updated={TERMS_LAST_UPDATED.he}>
      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">הסכם רישיון משתמש קצה:</h2>
        <p className="TermOfUse-paragraph">
           ניר סגס הוא המפתח והבעלים הבלעדי של התוכנה הדיגיטלית "גמבוט" שניתן למצוא בכתובת 
          <a href="https://gambot.co.il" target="_blank" rel="noopener noreferrer" className="TermOfUse-link">
           -  https://gambot.co.il 
          </a>, לרבות כל זכויות הקניין הרוחני הכלולות בה.
        </p>
        <p className="TermOfUse-paragraph">
          תוכנה זו מאפשרת לעסקים לנהל את התקשורת מול לקוחותיהם: חשבון הוואטסאפ הארגוני באמצעות WhatsApp API המוכר ומסופק על ידי Meta, וכן Facebook Messenger, הודעות ותגובות באינסטגרם, דוא"ל, טלפוניה ו-SMS, יחד עם CRM, אוטומציות וכלי בינה מלאכותית.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">השירותים המוצעים:</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">רכישת סים מספר וירטואלי</li>
          <li className="TermOfUse-list-item">ניהול אנשי קשר</li>
          <li className="TermOfUse-list-item">יצירה וניהול טמפלטים בוואטסאפ במטא</li>
          <li className="TermOfUse-list-item">יצירה וניהול קמפיינים לדיוור הודעות בתפוצה מירבית, בכפוף לכמות המאושרת על ידי Meta.</li>
          <li className="TermOfUse-list-item">ניהול הגדרות חשבון WhatsApp API במטא</li>
          <li className="TermOfUse-list-item">ניהול טפסים בוואטסאפ ("WhatsApp flows")</li>
          <li className="TermOfUse-list-item">יצירת קישור לאתר חיצוני ("widget") לחיבור המבקרים באתר שלכם לחשבון גמבוט.</li>
          <li className="TermOfUse-list-item">יצירת אוטומציות וחיבור למערכות חיצוניות באמצעות בקשות HTTP</li>
          <li className="TermOfUse-list-item">ניהול שיחות ותגובות ב-Facebook Messenger ובאינסטגרם, וקבלת לידים מ-Facebook ו-TikTok Lead Ads</li>
          <li className="TermOfUse-list-item">תיבת דואר משותפת וחיבור Gmail / Outlook / יומן</li>
          <li className="TermOfUse-list-item">טלפוניה: מספרי טלפון, מרכזיה, הקלטת שיחות, הודעות קוליות ו-SMS</li>
          <li className="TermOfUse-list-item">בוט ו-Gambot AI, סוכן קולי וסוכן פגישות מבוססי בינה מלאכותית</li>
          <li className="TermOfUse-list-item">ניהול לידים ואנשי קשר (CRM), משימות ודיווח שעות עובדים</li>
          <li className="TermOfUse-list-item">ועוד</li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">תנאים כלליים:</h2>
        <p className="TermOfUse-paragraph">
          החברה שומרת לעצמה את הזכות לבצע שינויים בכל אחד מהשירותים המפורטים.
          הסכם זה מסדיר את תנאי השימוש בגמבוט, והוא בתוקף מרגע השימוש בפלטפורמה.
        </p>
        <p className="TermOfUse-paragraph">
          אם אינך מסכים לכל תנאי ההסכם, עליך להפסיק את השימוש בגמבוט מידית.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">הבהרות נוספות:</h2>
        <p className="TermOfUse-paragraph">
          * 'במטא' הכוונה שזה מבוצע דרכנו ועובר גם למטא ולכן כפוף גם לתנאים ולהסכמות שלהם.
        </p>
        <p className="TermOfUse-paragraph">
          החברה רשאית לבצע כל שינוי שתרצה בקשר לכל אחד מהשירותים המפורטים.
        </p>
        <p className="TermOfUse-paragraph">
          הסכם רישיון שימוש זה הינו בין "המשתמש" / "המנוי" –שזה בעצם החברה / הארגון המשתמש בגמבוט לבין ניר סגס ("גמבוט").
        </p>
        <p className="TermOfUse-paragraph">
          הסכם זה מסדיר את תנאי השימוש בגמבוט. על ידי גישה לפלטפורמה או שימוש בה / בחלקה אתה מקבל ומסכים להיות מחויב על פי הסכם זה, החל מהמועד שבו גישתך או השימוש שלך בפלטפורמה החל ("תאריך תחולה").
        </p>
        <p className="TermOfUse-paragraph">
          היה ואתה לא מסכים או מקבל את כל תנאי ההסכם עלייך להפסיק מיד את הגישה והשימוש בגמבוט.
        </p>
        <p className="TermOfUse-paragraph">
          במקרה ותפר את ההסכם לפי ראות עינינו אנחנו שומרים לעצמנו את הזכות לבטל חשבונך ו/או לחסום את הגישה לחשבונך ללא הודעה ו/או אחריות כלפיך.
        </p>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">אחריות משתמש הקצה:</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            המשתמש מתחייב שהוא עסק / ארגון מכובד הפועל למטרות לגיטימיות ואינו עובר על החוק.
          </li>
          <li className="TermOfUse-list-item">
            על המשתמש להשתמש בצורה הוגנת בשירותים המוצעים מטעמנו בכל האפשרויות, המכשירים כולל Api.
          </li>
          <li className="TermOfUse-list-item">
            המשתמש מתחייב לנהל מערך ניהול ספאם למול לקוחותיו כמו לדוגמא Botomation שהטריגר בו הוא הודעה נכנסת == '0' להוסיף פעולה של עדכון אותו מספר טלפון כספאם בדאטה בייס.
          </li>
          <li className="TermOfUse-list-item">
            מספר שיוגדר כספאם לא ניתן יהיה לשלוח לו הודעות נוספות לרבות כאשר שולחים קמפיין דיוור לכל אנשי הקשר, למשתמשים שמוגדרים כספאם הודעה זו לא תשלח.
          </li>
          <li className="TermOfUse-list-item">
            לציית לכל שינוי מדיניות ו/או תנאי השירות של הכלים ו/או השירותים שניתנים על ידי גמבוט לרבות שינוי מדיניות ו/או תנאי השירות של גורמים צד שלישי כמו וואטסאפ ו/או ספקי מספרים וירטואליים.
          </li>
          <li className="TermOfUse-list-item">
            גמבוט מעניקה לך רישיון מוגבל, ניתן לביטול, לא בלעדי ושאינו ניתן להעברה – לגשת ולהשתמש בפלטפורמה כדי להשתמש בשירותים המוצעים מעת לעת על ידי גמבוט.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">ערוצי תקשורת וחיבור שירותים של צד שלישי:</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            המשתמש מחבר ערוצים וחשבונות (WhatsApp, Facebook, Instagram, Gmail, Outlook, TikTok, ספקי טלפוניה ועוד) באחריותו. הוא מצהיר שהוא הבעלים או המורשה של העמוד, החשבון או תיבת הדואר שחיבר, ושקיבל את הסכמת עובדיו ובעלי התיבות לחיבור.
          </li>
          <li className="TermOfUse-list-item">
            המשתמש מתחייב לציית לתנאים ולמדיניות של הפלטפורמות: Meta Platform Terms, מדיניות WhatsApp Business ו-Commerce, כללי Facebook Messenger ו-Instagram (לרבות חלון ההודעות של 24 שעות, האיסור על פנייה יזומה ללא הסכמה והגבלות התוכן), Google API Services User Data Policy, תנאי Microsoft ו-TikTok ותנאי ספקי הטלפוניה והסלולר.
          </li>
          <li className="TermOfUse-list-item">
            גמבוט אינה אחראית לחסימה, הגבלה, ניתוק, שינוי הרשאות או שינוי מדיניות שמבצעת פלטפורמה של צד שלישי, ולהשלכותיהם על השירות.
          </li>
          <li className="TermOfUse-list-item">
            גמבוט רשאית לנתק חיבור או להשעות ערוץ שמפר את תנאי הפלטפורמה, או שמסכן את חשבונות גמבוט או לקוחות אחרים.
          </li>
          <li className="TermOfUse-list-item">
            נתונים שמתקבלים מ-Google, Microsoft ו-Meta דרך החיבורים ישמשו אך ורק למתן השירות ללקוח, כמפורט במדיניות הפרטיות.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">הקלטת שיחות, פגישות ומעקב עובדים:</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            הקלטה, תמלול וסיכום של שיחות טלפון, שיחות באפליקציה ופגישות וידאו (סוכן הפגישות) מופעלים לפי הגדרות המשתמש ובאחריותו המלאה.
          </li>
          <li className="TermOfUse-list-item">
            המשתמש אחראי לעמוד בכל דין, לרבות חוק האזנת סתר, התשל"ט-1979, חוק הגנת הפרטיות ודיני העבודה: ליידע מתקשרים ומשתתפים, לקבל הסכמה כנדרש, להפעיל הודעת הקלטה בשיחות, ולהודיע לעובדיו על מעקב מיקום, דיווח שיחות והקלטות.
          </li>
          <li className="TermOfUse-list-item">
            סוכן הפגישות מצטרף בשם הנראה לכל המשתתפים. אסור להשתמש בו או בהקלטות לצורך האזנה סמויה או למטרה בלתי חוקית.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">שירותי בינה מלאכותית (AI):</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            הפלטפורמה כוללת תכונות AI המסתייעות בספקי צד שלישי. תוצרי AI עלולים להיות שגויים, חלקיים או לא הולמים, ואינם ייעוץ משפטי, רפואי, פיננסי או מקצועי אחר.
          </li>
          <li className="TermOfUse-list-item">
            המשתמש אחראי להגדיר הוראות ובסיס ידע, לפקח על פעילות ה-AI, ולהשהות אותו או להשתלט על שיחה בכל עת.
          </li>
          <li className="TermOfUse-list-item">
            המשתמש אחראי ליידע את לקוחות הקצה שהם משוחחים עם מערכת אוטומטית או AI כנדרש בדין או במדיניות הפלטפורמה, ולא להציג את ה-AI כאדם.
          </li>
          <li className="TermOfUse-list-item">
            אסור להשתמש ב-AI לקבלת החלטות בעלות השפעה משפטית על אדם ללא מעורבות אנושית, להונאה, להתחזות או ליצירת תוכן אסור.
          </li>
          <li className="TermOfUse-list-item">
            השימוש ב-AI כפוף למכסות, לקרדיטים ולתעריפים. גמבוט אינה אחראית לנזק הנגרם מתוכן שנוצר על ידי AI. גמבוט אינה מאמנת מודלים על תוכן המשתמש (ראו מדיניות הפרטיות).
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">עיבוד מידע אישי - תפקידי הצדדים:</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            לגבי מידע על אנשי קשר, לקוחות קצה ולידים שהמשתמש מזין או מקבל דרך הערוצים ("מידע לקוח"): המשתמש הוא בעל המאגר (Controller) וגמבוט היא מעבד / מחזיק במאגר מטעמו (Processor).
          </li>
          <li className="TermOfUse-list-item">
            המשתמש אחראי לבסיס החוקי לעיבוד, ליידוע הנושאים, לקבלת הסכמות (לרבות דיוור שיווקי לפי סעיף 30א לחוק התקשורת), לעמידה בחובות רישום מאגרים ומינוי ממונה הגנת פרטיות ככל שנדרש, לדיוק המידע ולמענה לבקשות עיון, תיקון ומחיקה.
          </li>
          <li className="TermOfUse-list-item">
            גמבוט תעבד מידע לקוח רק לצורך מתן השירות ובהתאם להוראות המשתמש (לרבות הגדרות המערכת), תשמור עליו בסודיות, תנקוט אמצעי אבטחה סבירים, תסייע במידה סבירה בטיפול בבקשות נושאי מידע, ותודיע למשתמש ללא עיכוב בלתי סביר על אירוע אבטחה חמור הנוגע למידע הלקוח.
          </li>
          <li className="TermOfUse-list-item">
            בתום השירות תמחק גמבוט את מידע הלקוח בתוך 30 יום, למעט מידע שחובה לשמור על פי דין.
          </li>
          <li className="TermOfUse-list-item">
            המשתמש מאשר שימוש בספקי המשנה המפורטים במדיניות הפרטיות והעברת מידע אל מחוץ לישראל לצורך מתן השירות. עדכונים ברשימה יפורסמו במדיניות הפרטיות. לבקשת המשתמש ניתן לדון בחתימה על הסכם עיבוד מידע (DPA) באמצעות info@gambot.co.il.
          </li>
        </ul>
      </section>

      <section className="TermOfUse-section">
  <h2 className="TermOfUse-subheader">מנוי:</h2>
  <ul className="TermOfUse-list">
    <li className="TermOfUse-list-item">
      <strong>מנוי ניסיון</strong> - היה ויש למשתמש אפשרות שמוצעת על ידי גמבוט בעת הצטרפותו למסלול זמני לתקופת ניסיון קצרה שלא ניתנת לחידוש ובו יתכן וחלק מהפונקציונליות לא נתמכת בסוג מנוי זה, והוא כפוף למגבלות היקף השימוש המפורטות בסעיף "תקופת ניסיון ללא עלות" להלן.
    </li>
    <li className="TermOfUse-list-item">
      <strong>מנוי בתשלום</strong> – מחירי המסלול , תיאורי המסלול והפונקציונליות כמו גם כמות המגבלות הנתמכות בכל מסלול ומסלול ניתן למצוא בכתובת 
      <a href="https://www.gambot.co.il/PriceList" target="_blank" rel="noopener noreferrer" className="TermOfUse-link">
      -  https://www.gambot.co.il/PriceList
      </a> ובכפוף לשינויים ללא הודעה מוקדמת.
    </li>
    <li className="TermOfUse-list-item">
      <strong>דמי מנוי</strong> - מידע על כל העמלות, המסים והעלויות החלים שיש לשלם על ידך בעת רכישת תכנית המנוי בתהליך הרכישה ו/או ההצטרפות.
    </li>
    <li className="TermOfUse-list-item">
      <strong>תשלום במועד ההצטרפות</strong> - תספק אמצעי תשלום. את אמצעי התשלום ניתן יהיה לשנות בהמשך.
    </li>
    <li className="TermOfUse-list-item">
      <strong>חידוש אוטומטי</strong> - כל המנויים מתחדשים אוטומטית לפי המסלול שנבחר – חודשי / שנתי.
    </li>
    <li className="TermOfUse-list-item">
      <strong>סיום מנוי</strong> – ניתן לסיים מנוי בתשלום בכל עת במהלך תקופת המנוי, <strong>אך ורק דרך האזור האישי</strong> במערכת: הגדרות ← הגדרת מסלול ← "ביטול המנוי".
      בקשת ביטול שתישלח בכל דרך אחרת (דוא"ל, וואטסאפ, טלפון, פנייה לתמיכה וכדומה) אינה נחשבת לביטול מנוי ולא תביא להפסקת החיוב. לפרטים מלאים על תנאי הביטול (מנוי חודשי לעומת שנתי, מדיניות אי-החזר כספי ועוד), 
      ראה את 
      <a href="/TermOfPayments" target="_blank" rel="noopener noreferrer" className="TermOfUse-link"> תנאי התשלום</a>.
    </li>
  </ul>
</section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">זכויות שיווק ופרסום - שימוש בלוגו ומידע על לקוחות:</h2>
        
        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">הסכמה לשימוש שיווקי</h3>
          <p className="TermOfUse-paragraph">
            <strong>על ידי הצטרפות לשירותי גמבוט, המשתמש/הלקוח מעניק לגמבוט רישיון בלתי מוגבל, עולמי, ללא תמלוגים, בלתי חוזר, וניתן להעברה</strong> לעשות שימוש בשם החברה, הלוגו, סימני המסחר, סימני השירות, שם המותג, ומידע עסקי אודות הלקוח (להלן: <strong>"חומרי השיווק"</strong>) לכל מטרה שיווקית, פרסומית, תדמיתית או מסחרית שתמצא גמבוט לנכון.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>שימוש זה כולל, אך אינו מוגבל ל:</strong>
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">פרסום הלוגו של הלקוח באתר האינטרנט של גמבוט (gambot.co.il) בדף "הלקוחות שלנו", "מי סומך עלינו", "Case Studies" או בכל מקום אחר באתר.</li>
            <li className="TermOfUse-list-item">שימוש בלוגו ובשם הלקוח במצגות עסקיות, מצגות מכירה, דמואים, וכנסים.</li>
            <li className="TermOfUse-list-item">פרסום בחומרי שיווק דיגיטליים ומודפסים: עלונים, ברושורים, מודעות, באנרים, קמפיינים ממומנים ברשתות חברתיות (פייסבוק, לינקדאין, אינסטגרם, טיקטוק וכו').</li>
            <li className="TermOfUse-list-item">פרסום מקרי מבחן (Case Studies) ופרסומי הצלחה המתארים את השימוש של הלקוח בגמבוט, לרבות תוצאות עסקיות, נתונים סטטיסטיים (באופן כללי ללא חשיפת מידע רגיש), וציטוטים.</li>
            <li className="TermOfUse-list-item">פרסום בניוזלטרים, בלוגים, מאמרים, רשתות חברתיות, ערוצי YouTube, פודקאסטים ובכל אמצעי תקשורת דיגיטלי או מסורתי.</li>
            <li className="TermOfUse-list-item">שימוש במצגות למשקיעים, שותפים עסקיים, לקוחות פוטנציאליים ומדיה.</li>
            <li className="TermOfUse-list-item">הצהרה פומבית כי הלקוח הוא "לקוח של גמבוט", "משתמש בגמבוט", "שותף של גמבוט" או ניסוחים דומים.</li>
            <li className="TermOfUse-list-item">שימוש בצילומי מסך, סרטונים, או תמונות של הממשק של הלקוח בגמבוט (ללא חשיפת מידע רגיש או אישי של לקוחות קצה).</li>
            <li className="TermOfUse-list-item">שימוש בחומרי השיווק בכל פורמט, מדיה, פלטפורמה, או ערוץ שיווקי קיים או עתידי.</li>
            <li className="TermOfUse-list-item">מתן אפשרות ללקוחות פוטנציאליים ליצור קשר עם הלקוח לצורך המלצה (Reference), בכפוף לאישור מראש של הלקוח למקרה ספציפי זה.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            <strong>רישיון זה נכנס לתוקף מרגע ההצטרפות לשירות וימשיך להיות תקף גם לאחר סיום השימוש בשירות</strong>, אלא אם הלקוח שלח בקשה מפורשת בכתב לכתובת info@gambot.co.il להסרת חומרי השיווק שלו, ובמקרה כזה גמבוט תסיר את החומרים תוך 30 ימי עסקים מקבלת הבקשה (אך תהיה רשאית לשמור עותקים ארכיוניים פנימיים).
          </p>
          <p className="TermOfUse-paragraph">
            המשתמש מצהיר ומתחייב כי יש לו את מלוא הזכויות והסמכויות להעניק רישיון זה, וכי השימוש בחומרי השיווק על ידי גמבוט לא יפר זכויות צד שלישי כלשהן.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>אחריות המשתמש:</strong> המשתמש מתחייב לשפות ולפצות את גמבוט בגין כל תביעה, דרישה, הליך משפטי, נזק או הוצאה (לרבות שכר טרחת עורך דין) שייגרמו לגמבוט כתוצאה מהשימוש בחומרי השיווק של הלקוח, לרבות טענות להפרת זכויות קניין רוחני, סימני מסחר, או זכויות אחרות.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">תכנים והמלצות</h3>
          <p className="TermOfUse-paragraph">
            הלקוח מסכים כי גמבוט רשאית ליצור, לפרסם ולשתף תכנים המתארים את השימוש של הלקוח בפלטפורמה, לרבות:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">סיפורי הצלחה (Success Stories) המבוססים על הנתונים והשימוש של הלקוח.</li>
            <li className="TermOfUse-list-item">ציטוטים, המלצות (Testimonials), וביקורות מפי נציגי הלקוח (בכפוף לאישור מראש לציטוט ספציפי).</li>
            <li className="TermOfUse-list-item">נתונים סטטיסטיים כלליים ואנונימיים על שיפורים עסקיים שהושגו באמצעות גמבוט.</li>
            <li className="TermOfUse-list-item">קישורים לאתר הלקוח, לדפי המדיה החברתית שלו, ולכל תוכן פומבי הקשור לעסק הלקוח.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            גמבוט תפעל בתום לב ותימנע מפרסום מידע רגיש, סודי, או מזיק למוניטין של הלקוח. עם זאת, גמבוט אינה אחראית לנזקים שייגרמו מפרסום כאמור, והמשתמש מוותר מראש על כל טענה בעניין זה.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">מדיניות אספקת שירות, זמינות וזיכויים:</h2>
        
        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">מדיניות אספקת שירות</h3>
          <p className="TermOfUse-paragraph">
            מדיניות אספקת שירותים היא מיידית מרגע פתיחת חשבון טרייל וכל זמן שחשבון טרייל / לאחר תקופת הטרייל כל זמן שהלקוח משלם הוא יהיה זכאי לשימוש במערכת.
          </p>
          <p className="TermOfUse-paragraph">
            השירות ניתן "כמו שהוא" (AS-IS) ו"כפי שזמין" (AS-AVAILABLE) ללא אחריות מפורשת או משתמעת מכל סוג שהוא. גמבוט שואפת לספק שירות זמין ויציב אך אינה מתחייבת לזמינות מוחלטת ללא הפרעות.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט שומרת לעצמה את הזכות לשנות, להוסיף, להסיר, או להשעות כל תכונה או שירות בכל עת, ללא הודעה מוקדמת וללא אחריות כלפי המשתמש. שינויים כאלה עשויים לכלול: הסרת תכונות, שינוי מחירים, שינוי מגבלות שימוש, שינוי ממשק משתמש, ושינויים טכנולוגיים אחרים.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">אחריות</h3>
          <p className="TermOfUse-paragraph">
            גמבוט אינה אחראית לכל שימוש לא נכון שיעשה משתמש במערכת. במקרים בהם ספקי הענן או צדדים שלישיים שבהם אנו משתמשים נופלים או נתקלים בתקלה, אין לגמבוט אחריות מכיוון שאנו תלויים בצד שלישי למידע ולאירוח הפעילות.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט אינה אחראית לתוכן ההודעות שנשלחות על ידי המשתמש, לדיוק המידע שמוזן על ידי המשתמש, או לכל נזק שנגרם כתוצאה משימוש לא נכון או שימוש לרעה בשירותים. האחריות המלאה לתוכן, לשימוש הנכון, ולעמידה בכל דין חלה על המשתמש בלבד.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט אינה אחראית לתאימות השירות לצרכי המשתמש הספציפיים, ועל המשתמש לוודא כי השירות מתאים למטרותיו לפני ביצוע רכישה. השימוש בשירות הינו באחריות המשתמש הבלעדית.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט אינה מספקת ייעוץ משפטי, עסקי, או מקצועי מכל סוג שהוא. כל החלטה שמקבל המשתמש בהתבסס על השימוש בשירות היא באחריותו הבלעדית, ועליו להיוועץ עם יועצים מקצועיים לפי הצורך.
          </p>
        </div>

        {/* Mirrors gmbt_frontend/src/components/Website/Agreements_N_Terms/TermOfUse.js - change both together. */}
        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">חיבור לפלטפורמות צד שלישי, חסימות והגבלות חשבונות</h3>
          <p className="TermOfUse-paragraph">
            גמבוט מספקת תשתית טכנולוגית המאפשרת חיבור ושימוש בשירותי Meta, WhatsApp ופלטפורמות צד שלישי נוספות. שירותים אלו מנוהלים על ידי ספקי הפלטפורמות וכפופים לתנאיהם, למדיניותם ולמנגנוני האכיפה שלהם.
          </p>
          <p className="TermOfUse-paragraph">
            המשתמש מודע ומסכים כי:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">
              חיבור מספר טלפון חדש או קיים, לרבות חיבור בשיטת Coexistence, מעבר בין ספקים, רישום מספר או שינוי הגדרות בחשבון העסקי, עשויים להיות מלווים בבדיקות, הגבלות, השעיות או חסימות מצד Meta.
            </li>
            <li className="TermOfUse-list-item">
              חסימות והגבלות עשויות להתרחש גם במהלך תהליך החיבור, מיד לאחריו, בטרם נשלחה הודעה ראשונה באמצעות גמבוט, ואף כאשר המשתמש סבור כי פעל בהתאם למדיניות Meta.
            </li>
            <li className="TermOfUse-list-item">
              גמבוט אינה שולטת בהחלטות Meta ואינה מתחייבת לאישור חשבון עסקי, אימות עסק, אישור מספר טלפון, אישור תבניות, הסרת חסימות או המשך זמינותו של חשבון WhatsApp.
            </li>
            <li className="TermOfUse-list-item">
              מעמדה של גמבוט כשותפה טכנולוגית של Meta אינו מקנה למשתמש זכות לטיפול מועדף, לפתיחת קריאות שירות, להסלמת פניות או לשינוי החלטות Meta.
            </li>
            <li className="TermOfUse-list-item">
              גמבוט אינה מתחייבת להגיש בקשות אימות, ערעורים, פניות תמיכה או בקשות להסרת חסימות בשם המשתמש.
            </li>
            <li className="TermOfUse-list-item">
              במידה המרבית המותרת על פי דין, גמבוט לא תישא באחריות לנזק הנובע מחסימה, הגבלה, השעיה או ניתוק שבוצעו על ידי Meta או ספק צד שלישי ושאינם נובעים מהפרת חובה של גמבוט, לרבות אובדן הכנסות, אובדן לקוחות, אובדן מידע, פגיעה במוניטין, השבתת פעילות עסקית, אובדן גישה למספר הטלפון או עלויות מעבר לפתרון חלופי.
            </li>
            <li className="TermOfUse-list-item">
              באחריות המשתמש לבחון את הסיכונים הכרוכים בחיבור חשבונותיו העסקיים, לשמור גיבויים מתאימים ולהחזיק באמצעי תקשורת חלופיים בהתאם לצורכי העסק.
            </li>
          </ul>
          <p className="TermOfUse-paragraph">
            הוראות סעיף זה חלות על כלל המשתמשים, לרבות משתמשים בתקופת ניסיון, משתמשים המתחברים באופן עצמאי ומשתמשים הרוכשים שירותי ליווי והטמעה.
          </p>
          <p className="TermOfUse-paragraph">
            אין באמור כדי לגרוע מאחריות שלא ניתן להגביל או לשלול על פי דין.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">היקף שירותי התמיכה</h3>
          <p className="TermOfUse-paragraph">
            שירותי התמיכה של גמבוט מתייחסים לשימוש במערכת גמבוט ולתקלות טכניות הקשורות לפעילותה, בהתאם למסלול השירות שרכש המשתמש.
          </p>
          <p className="TermOfUse-paragraph">
            שירותי התמיכה אינם כוללים טיפול שוטף בחשבונות Meta של המשתמש, הגשת בקשות לאימות עסקים, טיפול בחסימות, הגשת ערעורים, שחזור חשבונות או ניהול התכתבויות מול ספקי צד שלישי.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית, לפי שיקול דעתה ובהתאם ליכולותיה, לספק הכוונה כללית או להציע שירותי ליווי בתשלום, ללא התחייבות לקבלת מענה או להשגת תוצאה מצד ספקי צד שלישי.
          </p>
          <p className="TermOfUse-paragraph">
            גם רכישת מסלול הכולל תמיכה או שירותי הטמעה אינה מקנה למשתמש זכות להסלמת פניות מול Meta או התחייבות לטיפול בהחלטותיה.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">תקופת ניסיון ללא עלות</h3>
          <p className="TermOfUse-paragraph">
            תקופת ניסיון ללא עלות תהיה חודש (30 יום).
          </p>
          {/* The numbers below mirror Gambot-BE Class/TrialLimits.cs (the single source used by the API, the agents and the notices) - change both together. */}
          <p className="TermOfUse-paragraph">
            תקופת הניסיון ניתנת ללא כרטיס אשראי, ובנוסף למשך הזמן היא מוגבלת בהיקף שימוש כולל לכל תקופת הניסיון (ולא לחודש), כמפורט להלן:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">עד 100 תשובות של בוט ה-AI ללקוחות הקצה של הלקוח.</li>
            <li className="TermOfUse-list-item">עד 150 שיחות בוט חדשות (ריצת בוט = שיחה אחת; אוטומציות רגילות אינן נספרות).</li>
            <li className="TermOfUse-list-item">עד 300 הודעות דיוור (קמפיין) בוואטסאפ.</li>
            <li className="TermOfUse-list-item">עד 300 הודעות דיוור שיווקי במייל.</li>
            <li className="TermOfUse-list-item">
              עד 300 קרדיטי API / MCP (חיבור מערכות חיצוניות וסוכני AI). הקרדיטים נספרים לפי הודעות בלבד: הודעה שנשלחת דרך ה-API או ה-MCP (טקסט, תבנית, או קישור לחתימה / טופס / מסמך שנשלח בוואטסאפ) – קרדיט אחד; הודעה נכנסת שגמבוט מעבירה לכתובת ה-Webhook של הלקוח – רבע קרדיט; הודעה שנשלחה מאפליקציית WhatsApp Business וגמבוט מעבירה לכתובת ה-Webhook של הלקוח (בהתאם לאירועים שהלקוח בחר לקבל) – רבע קרדיט; כל נמען בקמפיין שהופעל דרך ה-API – קרדיט אחד. קריאת נתונים ושינוי הגדרות (לרבות הגדרות AI, בוטים ותבניות) אינם נספרים.
            </li>
          </ul>
          <p className="TermOfUse-paragraph">
            <strong>הגעה למגבלה:</strong> עם ניצול מגבלה, התכונה הרלוונטית נעצרת עד להוספת אמצעי תשלום והתחלת מסלול בתשלום. בפרט, עם ניצול 100 תשובות ה-AI בוט ה-AI מפסיק לענות ללקוחות הקצה של הלקוח (ללא הודעה ללקוחות הקצה), ועם ניצול 150 שיחות הבוט לא תתחיל שיחת בוט חדשה (שיחות פתוחות ממשיכות); קמפיין דיוור ייחתך לכמות שנותרה ולאחר מכן ייחסם; וקריאות API / MCP הצורכות קרדיטים יידחו עד להסדרת אמצעי תשלום. התראות שנשלחות למנהלי החשבון במייל ו/או בוואטסאפ (לדוגמה בחצי ממכסת תשובות ה-AI ובסיומה) ניתנות כשירות נוסף, ואי-קבלתן אינה פוטרת מהמגבלות.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>הסרת המגבלות:</strong> הוספת אמצעי תשלום והתחלת מסלול בתשלום מסירה את כל מגבלות הניסיון בבת אחת, והחיוב הראשון יתבצע למחרת. אם כבר נשמר אמצעי תשלום בחשבון, ניצול מכסת תשובות ה-AI, שיחות הבוט או קרדיטי ה-API / MCP יעביר את החשבון אוטומטית למסלול בתשלום, ואמצעי התשלום יחויב באותו רגע; מועד החיוב הבא יהיה באותו יום בחודש שלאחר מכן. כך גם כשמוסיפים אמצעי תשלום לאחר שהמכסה כבר נוצלה - הוא יחויב מיד והחשבון יופעל. אם חברת האשראי דחתה את החיוב, המגבלה נשארת בתוקף עד להוספת אמצעי תשלום תקין.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>חיוב ראשון ואי-החזר:</strong> משתמש שהזין אמצעי תשלום במהלך תקופת הניסיון יחויב אוטומטית במועד החיוב הראשון המוצג במערכת (בדרך כלל בתום תקופת הניסיון, או כאמור לעיל למחרת התחלת מסלול בתשלום או ברגע ניצול מכסת הניסיון). מי שאינו מעוניין להמשיך חייב לבטל את המנוי באזור האישי לפני אותו מועד. חיוב שבוצע, לרבות החיוב הראשון לאחר תקופת הניסיון, אינו ניתן להחזר - לפרטים ראו את
            <a href="/TermOfPayments" target="_blank" rel="noopener noreferrer" className="TermOfUse-link"> תנאי התשלום</a>.
          </p>
          <p className="TermOfUse-paragraph">
            מספר טלפון או SIM שנרכשו מגמבוט משולמים מראש וללא תקופת ניסיון. גמבוט רשאית לעדכן את מגבלות תקופת הניסיון מעת לעת, בהתאם לסעיף השינויים בתנאי השימוש.
          </p>
          <p className="TermOfUse-paragraph">
            לאחר 21 יום יקבל הלקוח כל יום הודעה שיש להשלים אמצעי תשלום.
          </p>
          <p className="TermOfUse-paragraph">
            היה ועברו 30 יום ולא השלים אמצעי תשלום, תחסם גישתו למערכת.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">מה קורה לאחר תקופת ההתנסות ?</h3>
          <p className="TermOfUse-paragraph">
            לאחר תקופת הניסיון, היה והלקוח לא השלים אמצעי תשלום, גישתו תחסם והוא יאבד את הנתונים.
          </p>
          <p className="TermOfUse-paragraph">
            היה והלקוח השלים את אמצעי התשלום, הוא הופך ללקוח משלם בהתאם לחבילה ולשימוש שנבחרו.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">מדיניות זיכוי בגין תקלות משמעותיות - SLA (Service Level Agreement)</h3>
          <p className="TermOfUse-paragraph">
            <strong>עקרון כללי:</strong> גמבוט שואפת לספק שירות יציב וזמין למשתמשיה. עם זאת, המשתמש מבין ומסכים כי השירות מסופק ללא התחייבות לזמינות של 100%, וכי עשויות להתרחש תקלות, הפרעות, תחזוקות, שדרוגים, ותקלות טכניות שעלולות להשפיע על הזמינות.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>הגדרת "תקלה משמעותית":</strong> תקלה משמעותית מוגדרת כהפסקת שירות רציפה ומוחלטת (Downtime) של <strong>מעל 24 שעות רצופות</strong>, שבה המשתמש אינו מסוגל כלל לגשת למערכת או להשתמש בפונקציות הליבה של השירות (שליחת הודעות, ניהול קמפיינים, ניהול אנשי קשר). תקלה משמעותית אינה כוללת: תקלות חלקיות, האטות במערכת, אי-זמינות של תכונות משניות, תחזוקה מתוכננת, או תקלות שנגרמו מצד שלישי (מטא, ספקי ענן, ספקי אינטרנט).
          </p>
          <p className="TermOfUse-paragraph">
            <strong>זכאות לזיכוי:</strong> במקרה של תקלה משמעותית שעומדת בהגדרה לעיל, וכתוצאה ישירה מתקלה באחריות גמבוט בלבד (ולא מכוח עליון, תקלת צד שלישי, או פעולת המשתמש), המשתמש יהיה זכאי לזיכוי יחסי בהתאם לטבלה הבאה:
          </p>
          
          <table className="TermOfUse-table">
            <thead>
              <tr>
                <th>משך זמן התקלה (שעות רצופות)</th>
                <th>אחוז זיכוי מדמי המנוי החודשי</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>עד 24 שעות</td>
                <td>0% (ללא זיכוי)</td>
              </tr>
              <tr>
                <td>24.01 - 48 שעות</td>
                <td>10%</td>
              </tr>
              <tr>
                <td>48.01 - 72 שעות</td>
                <td>25%</td>
              </tr>
              <tr>
                <td>72.01 - 96 שעות</td>
                <td>50%</td>
              </tr>
              <tr>
                <td>96.01 שעות ומעלה</td>
                <td>100% (זיכוי מלא לחודש התקלה)</td>
              </tr>
            </tbody>
          </table>

          <p className="TermOfUse-paragraph">
            <strong>תהליך קבלת זיכוי:</strong>
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">על המשתמש לדווח על התקלה באופן מיידי לכתובת info@gambot.co.il עם תיאור מפורט של התקלה, זמן התחלת התקלה, וצילומי מסך רלוונטיים.</li>
            <li className="TermOfUse-list-item">גמבוט תבדוק את הדיווח, תאמת את זמן התקלה בלוגים שלה, ותקבע אם התקלה עומדת בקריטריונים לזיכוי.</li>
            <li className="TermOfUse-list-item">החלטת גמבוט בעניין זכאות לזיכוי, גובה הזיכוי, וסיווג התקלה תהיה סופית ובלעדית ולא ניתנת לערעור.</li>
            <li className="TermOfUse-list-item">זיכוי, אם יאושר, יינתן בצורה של זיכוי לחשבון המשתמש או הפחתה מדמי המנוי העתידיים, ולא יינתן החזר כספי ישיר אלא במקרים חריגים לפי שיקול דעת גמבוט.</li>
            <li className="TermOfUse-list-item">בקשה לזיכוי חייבת להתקבל תוך 7 ימי עסקים מתום התקלה. בקשות שיוגשו לאחר מכן לא יטופלו.</li>
          </ul>

          <p className="TermOfUse-paragraph">
            <strong>מקרים שאינם זכאים לזיכוי:</strong>
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">תקלות שנגרמו על ידי צדדים שלישיים: Meta, WhatsApp, ספקי ענן (Azure, AWS, Google Cloud), ספקי סימים וירטואליים, ספקי אינטרנט, ספקי DNS, ספקי CDN, או כל צד שלישי אחר.</li>
            <li className="TermOfUse-list-item">תקלות שנגרמו מכוח עליון: מלחמות, פיגועים, אסונות טבע, מתקפות סייבר חיצוניות, שביתות, מגיפות, הפרעות בחשמל/אינטרנט ארציות, או כל אירוע שאינו בשליטת גמבוט.</li>
            <li className="TermOfUse-list-item">תחזוקה מתוכננת או עדכוני מערכת שעליהם ניתנה הודעה מראש (גם אם ההודעה ניתנה בפרק זמן קצר).</li>
            <li className="TermOfUse-list-item">תקלות שנגרמו כתוצאה משימוש לא נכון של המשתמש, הפרת תנאי השימוש, שימוש לרעה, או התקפה ממקור חיצוני על חשבון המשתמש.</li>
            <li className="TermOfUse-list-item">תקלות חלקיות שבהן חלק מהפונקציות פועלות והמשתמש יכול להמשיך לעבוד באופן חלקי.</li>
            <li className="TermOfUse-list-item">האטות, ביצועים ירודים, או תקלות באיכות השירות שאינן מהוות הפסקת שירות מוחלטת.</li>
            <li className="TermOfUse-list-item">אי-זמינות של תכונות משניות, אפליקציות ניסיוניות (Beta), או פונקציות שסומנו כ"בפיתוח".</li>
            <li className="TermOfUse-list-item">תקלות שהמשתמש לא דיווח עליהן במועד או לא שיתף פעולה בתהליך הבדיקה.</li>
          </ul>

          <p className="TermOfUse-paragraph">
            <strong>תקרת אחריות:</strong> הזיכוי המקסימלי שיכול לקבל משתמש בגין תקלות בכל שנה קלנדרית (ינואר-דצמבר) לא יעלה על סך שווה ל-<strong>3 חודשי מנוי</strong> של המשתמש. כל זיכוי נוסף מעבר לכך יהיה לפי שיקול דעת גמבוט הבלעדי.
          </p>

          <p className="TermOfUse-paragraph">
            <strong>נתונים היסטוריים:</strong> גמבוט מתחייבת לשמור נתונים היסטוריים על זמינות השירות ולספק מידע זה לפי בקשת משתמש (בכפוף לאימות זהות). נתונים אלה ישמשו בסיס לחישוב זיכויים.
          </p>

          <p className="TermOfUse-paragraph">
            <strong>ויתור על תביעות נוספות:</strong> המשתמש מסכים כי הזיכוי לפי מדיניות זו הינו הסעד הבלעדי והמלא שלו בגין תקלות, וכי הוא מוותר על כל תביעה, דרישה, או טענה נוספת כלפי גמבוט בגין תקלות, לרבות תביעות לפיצוי בגין נזקים עקיפים, אובדן רווחים, אובדן מוניטין, או כל נזק אחר.
          </p>
        </div>

      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">שימושים אסורים ומגבלות שימוש:</h2>
        
        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">שימושים אסורים</h3>
          <p className="TermOfUse-paragraph">
            המשתמש מתחייב שלא להשתמש בשירותי גמבוט לכל אחת מהמטרות הבאות:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">פעילות בלתי חוקית: כל שימוש המפר חוק, תקנה, או הסכם, לרבות שליחת תכנים המפרים זכויות יוצרים, סימני מסחר, פטנטים, סודות מסחריים, או זכויות קניין רוחני אחרות.</li>
            <li className="TermOfUse-list-item">ספאם ודיוור זבל: שליחת הודעות לא רצויות, דיוור המוני ללא הסכמה, Phishing, או כל פעילות שיווקית לא חוקית.</li>
            <li className="TermOfUse-list-item">הונאה והטעיה: שימוש בשירות לצורך הונאת צרכנים, מכירת מוצרים מזויפים, הצגת מצג שווא, או כל פעילות מטעה.</li>
            <li className="TermOfUse-list-item">תכנים פוגעניים: שליחת תכנים גזעניים, מעליבים, מאיימים, פורנוגרפיים, אלימים, או המעודדים שנאה, אפליה, או פגיעה בזולת.</li>
            <li className="TermOfUse-list-item">מתקפות סייבר: ניסיון לפרוץ, לפגוע, או לשבש את המערכת, לחלץ מידע באופן לא מורשה, להעלות תוכנות זדוניות, לבצע Reverse Engineering, Decompiling, או Disassembly של הקוד.</li>
            <li className="TermOfUse-list-item">שימוש אוטומטי: שימוש בבוטים, סקריפטים, או כלים אוטומטיים שלא אושרו מפורשות על ידי גמבוט (למעט הבוטומציות המובנות בפלטפורמה).</li>
            <li className="TermOfUse-list-item">העתקת השירות: יצירת שירות מתחרה, העתקת פונקציונליות, "גניבת" רעיונות, או כל ניסיון לשכפל את הפלטפורמה.</li>
            <li className="TermOfUse-list-item">שימוש המפר את תנאי הפלטפורמות: כל שימוש המפר את תנאי השימוש והמדיניות של WhatsApp Business, Facebook Messenger, Instagram, TikTok, Google או Microsoft, מדיניות המסחר של Meta, או הנחיות אחרות של צדדים שלישיים.</li>
            <li className="TermOfUse-list-item">הקלטה או האזנה סמויה, מעקב אחר אדם ללא ידיעתו, או שימוש בבינה מלאכותית להתחזות לאדם, להטעיה או לפעילות בלתי חוקית.</li>
            <li className="TermOfUse-list-item">שימוש לרעה: העמסה מכוונת על השרתים, ניסיון "לשבור" את המערכת, ניצול באגים לטובת עצמו, או כל פעילות המזיקה לשירות או למשתמשים אחרים.</li>
            <li className="TermOfUse-list-item">מכירת גישה: מכירת, השכרת, או העברת הגישה לחשבון למשתמשים אחרים ללא אישור מפורש של גמבוט.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            <strong>הפרת סעיף זה עלולה להוביל לחסימה מיידית של החשבון ללא החזר כספי, ולנקיטת הליכים משפטיים.</strong>
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">מגבלות שימוש וכמויות</h3>
          <p className="TermOfUse-paragraph">
            כל מסלול מנוי כולל מגבלות שימוש ספציפיות (מספר הודעות, מספר אנשי קשר, מספר משתמשי מערכת, נפח אחסון, וכו'). מגבלות אלה מפורטות בדף התמחור באתר ועשויות להשתנות מעת לעת.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית להגביל, להאט, או להשהות את השירות אם המשתמש חורג מהמגבלות, אם השימוש שלו פוגע בביצועי השירות למשתמשים אחרים, או אם המשתמש מבצע "שימוש יתר" (Abuse) שאינו עולה בקנה אחד עם מדיניות השימוש ההוגן.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט שומרת לעצמה את הזכות לשנות את המגבלות בכל עת, לרבות הפחתת מגבלות במסלולים קיימים, בכפוף למתן הודעה של 30 יום מראש (אלא במקרים דחופים של שימוש לרעה).
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">ניטור ואכיפה</h3>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית לנטר את השימוש בשירות, לבדוק תכנים, הודעות, וממשקי API, ולנקוט בפעולות אכיפה (כולל חסימת משתמשים, מחיקת תכנים, הגבלת גישה) במקרה של הפרה של תנאי שימוש אלה.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט אינה מחויבת לנטר תכנים, אך רשאית לעשות זאת לפי שיקול דעתה הבלעדי. גמבוט אינה אחראית לתכנים שמשתמשים מעלים או שולחים דרך הפלטפורמה.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">ביטול חשבון והשעיית שירות:</h2>
        
        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">זכות גמבוט לביטול או השעיה</h3>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית לבטל, להשעות, להגביל, או לחסום את הגישה לחשבון המשתמש בכל אחד מהמקרים הבאים, ללא הודעה מוקדמת וללא החזר כספי:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">הפרת תנאי שימוש אלה או כל הסכם אחר עם גמבוט.</li>
            <li className="TermOfUse-list-item">שימוש לרעה, שימוש לא חוקי, או שימוש המפר את זכויות צדדים שלישיים.</li>
            <li className="TermOfUse-list-item">אי-תשלום במועד של דמי המנוי או חיוב כושל מעל 14 יום.</li>
            <li className="TermOfUse-list-item">חשד סביר להונאה, זהות מזויפת, או פעילות חשודה.</li>
            <li className="TermOfUse-list-item">בקשה או צו מרשות מוסמכת (משטרה, בית משפט, רשות ממשלתית).</li>
            <li className="TermOfUse-list-item">הפרת מדיניות Meta/WhatsApp שגורמת לחסימת מספר הטלפון של המשתמש או לפגיעה במוניטין של גמבוט.</li>
            <li className="TermOfUse-list-item">סיכון לביטחון המערכת, המשתמשים האחרים, או הנתונים.</li>
            <li className="TermOfUse-list-item">כל מקרה אחר שלפי שיקול דעת גמבוט הבלעדי מצדיק ביטול או השעיה.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            במקרה של ביטול חשבון, המשתמש לא יהיה זכאי להחזר כספי עבור התקופה שנותרה למנוי, אלא אם החליטה גמבוט אחרת לפי שיקול דעתה הבלעדי.
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית למחוק את כל הנתונים, ההודעות, האנשי קשר, והקבצים של המשתמש לאחר 30 יום מביטול החשבון, ולא תהיה אחראית לאובדן הנתונים.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">ביטול על ידי המשתמש</h3>
          <p className="TermOfUse-paragraph">
            המשתמש רשאי לבטל את המנוי בכל עת, <strong>אך ורק דרך האזור האישי</strong> במערכת: הגדרות ← הגדרת מסלול ← "ביטול המנוי". בקשה לביטול שתישלח בכל דרך אחרת (דוא"ל, וואטסאפ, טלפון, פנייה לתמיכה וכדומה) אינה נחשבת לביטול מנוי ולא תביא להפסקת החיוב. הביטול ייכנס לתוקף בתום תקופת החיוב השוטפת (סוף החודש או סוף השנה, לפי סוג המנוי), ועד אז ניתן לבטל את הביטול מאותו מקום.
          </p>
          <p className="TermOfUse-paragraph">
            <strong>ניתוק החשבון:</strong> בתום תקופת המנוי, וכן בעת ביטול או השעיה של החשבון על ידי גמבוט, החשבון מנותק. מרגע הניתוק לא יישלחו עוד הודעות מהחשבון (וואטסאפ, SMS ואימייל, לרבות בוטים, אוטומציות, קמפיינים ותשובות AI), ה-API וה-MCP יפסיקו לעבוד, לא יועברו אירועים לכתובת ה-Webhook של המשתמש, והכניסה למערכת (אתר ואפליקציה) תיחסם.
          </p>
          <p className="TermOfUse-paragraph">
            לא יינתן החזר כספי עבור תקופת המנוי שכבר שולמה, גם אם המשתמש מפסיק את השימוש לפני תום התקופה.
          </p>
          <p className="TermOfUse-paragraph">
            לאחר הביטול, המשתמש יהיה אחראי להוריד ולגבות את כל הנתונים שלו לפני מחיקתם. גמבוט אינה מחויבת לשמור נתונים לאחר ביטול המנוי.
          </p>
        </div>

        {/* Mirrors gmbt_frontend/src/components/Website/Agreements_N_Terms/TermOfUse.js - change both together. */}
        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">בקשות למחיקת נתונים</h3>
          <p className="TermOfUse-paragraph">
            כל חשבון עסקי זכאי לבקשה אחת למחיקה מרוכזת של נתוני החשבון ללא עלות נוספת במהלך כל תקופת ההתקשרות עם גמבוט, ללא תלות במספר המשתמשים, המספרים המחוברים או שינויי מסלול המנוי.
          </p>
          <p className="TermOfUse-paragraph">
            השירות אינו כולל מחיקה ידנית שוטפת או פרטנית של הודעות, שיחות, אנשי קשר, קבצים או רשומות לפי דרישה.
          </p>
          <p className="TermOfUse-paragraph">
            בקשות נוספות למחיקה תפעולית ייבחנו בהתאם להיתכנות הטכנית ולשיקול דעתה של גמבוט, ועשויות להיות כרוכות בתשלום נוסף.
          </p>
          <p className="TermOfUse-paragraph">
            מחיקת נתונים ממערכת גמבוט אינה מבטיחה את מחיקתם ממערכות Meta, ממכשירי המשתמש או ממערכות צד שלישי.
          </p>
          <p className="TermOfUse-paragraph">
            אין באמור כדי להגביל זכויות מחיקה או חובות החלות על גמבוט מכוח הוראות הדין.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">שינויים במחירים, בשירות ובתנאי השימוש:</h2>
        
        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">שינויים במחירים</h3>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית לשנות את מחירי המנויים בכל עת. שינויי מחיר ייכנסו לתוקף בתחילת תקופת החיוב הבאה עבור משתמשים קיימים (לאחר תום המנוי השוטף - חודשי או שנתי).
          </p>
          <p className="TermOfUse-paragraph">
            גמבוט תשלח הודעה על שינוי מחיר לפחות 30 יום מראש לכתובת הדוא"ל הרשומה של המשתמש. אם המשתמש אינו מסכים לשינוי המחיר, הוא רשאי לבטל את המנוי לפני תחילת תקופת החיוב החדשה.
          </p>
          <p className="TermOfUse-paragraph">
            המשך השימוש בשירות לאחר כניסת שינוי המחיר לתוקף מהווה הסכמה לתעריף החדש.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">שינויים בשירות</h3>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית לשנות, להוסיף, להסיר, או לשדרג כל תכונה, פונקציה, או אפשרות בשירות בכל עת ללא הודעה מוקדמת. שינויים אלה עשויים לכלול:
          </p>
          <ul className="TermOfUse-list">
            <li className="TermOfUse-list-item">הסרת תכונות קיימות שלא נמצאו שימושיות או שגרמו לעומס על המערכת.</li>
            <li className="TermOfUse-list-item">שינוי ממשק המשתמש, עיצוב, או חוויית המשתמש.</li>
            <li className="TermOfUse-list-item">שינוי מבנה התמחור, המסלולים, או הכללת/הוצאת תכונות ממסלולים מסוימים.</li>
            <li className="TermOfUse-list-item">שינוי טכנולוגיה, ספקי ענן, או תשתית הפלטפורמה.</li>
            <li className="TermOfUse-list-item">שינוי מגבלות שימוש, כמויות, או תנאי שימוש.</li>
          </ul>
          <p className="TermOfUse-paragraph">
            גמבוט תעשה מאמצים סבירים להודיע על שינויים משמעותיים מראש, אך אינה מחויבת לעשות זאת. המשתמש מסכים כי השימוש בשירות כפוף לשינויים אלה.
          </p>
        </div>

        <div className="TermOfUse-subsection">
          <h3 className="TermOfUse-small-header">שינויים בתנאי השימוש</h3>
          <p className="TermOfUse-paragraph">
            גמבוט רשאית לעדכן ולשנות את תנאי השימוש האלה בכל עת. גרסה מעודכנת של תנאי השימוש תפורסם באתר, ותאריך העדכון האחרון יצוין בראש המסמך.
          </p>
          <p className="TermOfUse-paragraph">
            המשך השימוש בשירות לאחר פרסום תנאי שימוש מעודכנים מהווה הסכמה לתנאים החדשים. אם המשתמש אינו מסכים לשינויים, עליו להפסיק את השימוש בשירות ולבטל את המנוי.
          </p>
          <p className="TermOfUse-paragraph">
            באחריות המשתמש לעיין בתנאי השימוש מעת לעת ולהתעדכן בשינויים.
          </p>
        </div>
      </section>

      <section className="TermOfUse-section">
        <h2 className="TermOfUse-subheader">סעיפים משפטיים מורחבים:</h2>
        <ul className="TermOfUse-list">
          <li className="TermOfUse-list-item">
            <strong>שיפוי מלא</strong> – המשתמש מתחייב לשפות, להגן ולפצות את גמבוט, בעליה, מנהליה, עובדיה, נציגיה, שותפיה העסקיים, וכל מי שפועל מטעמה (להלן: <strong>"הצדדים המשופים"</strong>) מפני כל תביעה, דרישה, הליך משפטי, פסק דין, נזק, הפסד, קנס, עונש, עלות, והוצאה (לרבות שכר טרחת עורך דין והוצאות משפט) שייגרמו לצדדים המשופים כתוצאה מ: (א) שימוש המשתמש בשירות; (ב) הפרת תנאי שימוש אלה; (ג) הפרת זכויות צד שלישי; (ד) תכנים שהמשתמש שלח, העלה, או פרסם; (ה) פעילות בלתי חוקית או מזיקה של המשתמש; (ו) כל טענה של צד שלישי כלפי גמבוט בגין פעולות המשתמש.
          </li>
          <li className="TermOfUse-list-item">
            <strong>הגבלת אחריות מוחלטת</strong> – במידה המרבית המותרת בחוק, גמבוט וכל הצדדים המשופים לא יישאו באחריות כלשהי לכל נזק ישיר, עקיף, מקרי, תוצאתי, מיוחד, עונשי, או נזקים לדוגמה, לרבות (אך לא רק): אובדן רווחים, אובדן הכנסות, אובדן מוניטין, אובדן נתונים, אובדן הזדמנות עסקית, עלויות רכישת מוצרים או שירותים חלופיים, הפרעה לעסק, הפרעה למערכות מחשב, נזקי סייבר, נזקים הנובעים מהאקרים או מתקפות זדוניות, נזקים הנובעים מ-Bugs, Glitches, או תקלות טכניות, נזקים הנובעים מצדדים שלישיים, נזקים שנגרמו ללקוחות של המשתמש, ונזקים כלליים מכל סוג שהוא - והכל בין אם גמבוט הוזהרה על האפשרות לנזקים כאלה ובין אם לא.
          </li>
          <li className="TermOfUse-list-item">
            <strong>תקרת אחריות כוללת</strong> – במקרה שבית משפט יקבע שגמבוט אחראית לנזק כלשהו, האחריות המצטברת הכוללת של גמבוט, בכל עילה ותחת כל תיאוריה משפטית (חוזה, נזיקין, רשלנות, אחריות קפידה, או אחרת), לא תעלה על <strong>הסכום ששילם המשתמש לגמבוט במהלך 3 החודשים שקדמו לאירוע שגרם לתביעה, או 1,000 ₪, לפי הנמוך מביניהם</strong>.
          </li>
          <li className="TermOfUse-list-item">
            <strong>זכויות הקניין הרוחני - בעלות מלאה</strong> – כל זכויות הקניין הרוחני בפלטפורמה, בשירות, בקוד המקור, בעיצוב, בלוגואים, בסימני המסחר, במאגרי הנתונים, בתכנים, בדוקומנטציה, במדריכים, בתמונות, בגרפיקה, ובכל חומר אחר הקשור לגמבוט הם רכושה הבלעדי של גמבוט (או של מעניקי הרישיון שלה). המשתמש אינו רוכש כל זכות קניין במערכת, אלא רק רישיון שימוש מוגבל כמפורט בהסכם זה. כל שימוש בחומרים אלה ללא אישור מפורש בכתב מגמבוט אסור בהחלט. המשתמש אינו רשאי: להעתיק, לשכפל, להפיץ, למכור, להשכיר, להעביר, לשנות, ליצור יצירות נגזרות, לבצע Reverse Engineering, לפרק, או לנסות לחלץ קוד מקור מהפלטפורמה.
          </li>
          <li className="TermOfUse-list-item">
            <strong>זכויות בנתוני המשתמש</strong> – המשתמש שומר על הבעלות בנתונים שהוא מעלה לפלטפורמה (אנשי קשר, הודעות, קבצים). עם זאת, על ידי העלאת נתונים אלה, המשתמש מעניק לגמבוט רישיון עולמי, בלתי מוגבל, ללא תמלוגים, בלתי חוזר, וניתן להעברה, לשימוש בנתונים אלה לצורך: מתן השירות, שיפור השירות, אנליזות ונתונים סטטיסטיים, אבטחה ומניעת הונאות, עמידה בדרישות חוק, ושימוש כללי בנתונים אנונימיים ומצטברים (לא מזוהים) למטרות מחקר, פיתוח, ושיווק. על אף האמור, רישיון זה אינו חל על תוכן הודעות, שיחות והקלטות, אנשי קשר, ועל נתונים שהתקבלו מ-Google, Microsoft או Meta: אלה ישמשו אך ורק למתן השירות ללקוח כמפורט במדיניות הפרטיות, ולא לפרסום, לשיווק או לאימון מודלי בינה מלאכותית או למידת מכונה.
          </li>
          <li className="TermOfUse-list-item">
            <strong>גיבוי נתונים</strong> – גמבוט מבצעת גיבויים תקופתיים של הנתונים במערכת לצורך שחזור במקרה של תקלה. עם זאת, גמבוט אינה מתחייבת לשמור גיבויים לצמיתות, ואינה אחראית לאובדן נתונים מכל סיבה שהיא (לרבות תקלות טכניות, מתקפות סייבר, או מחיקה בשגגה). על המשתמש לבצע גיבוי עצמאי ושוטף של הנתונים החשובים לו באמצעות ייצוא לקבצי Excel או כל כלי גיבוי אחר שמספקת גמבוט או באמצעות צד שלישי.
          </li>
          <li className="TermOfUse-list-item">
            <strong>החוק החל וסמכות שיפוט</strong> – הסכם זה כפוף לחוקי מדינת ישראל בלבד, ללא תחולת כללי ברירת הדין הבינלאומיים. הסמכות השיפוטית הבלעדית להכרעה בכל סכסוך הנוגע להסכם זה תהיה לבתי המשפט המוסמכים באזור השרון, ישראל (מחוז המרכז). המשתמש מסכים באופן בלתי חוזר לסמכות שיפוטית זו ומוותר על כל טענה של פורום לא נאות (Forum Non Conveniens).
          </li>
          <li className="TermOfUse-list-item">
            <strong>ציות מלא לחוקים ולתקנות</strong> – המשתמש מצהיר ומתחייב כי הוא, וכל משתמש מטעם ארגונו, יעמדו בכל דין, חוק, תקנה, צו, והנחיה רלוונטיים, לרבות (אך לא רק): חוקי הגנת הפרטיות (GDPR, חוק הגנת הפרטיות הישראלי), חוקי תקשורת שיווקית, חוקי הגנת הצרכן, חוקי זכויות יוצרים וקניין רוחני, חוק איסור לשון הרע, חוקים נגד הונאה, ותקנות ייצוא וסנקציות בינלאומיות. המשתמש מתחייב שלא לבצע כל פעולה שתפר את החוקים של מדינת ישראל, לא לשלוח הודעות למדינות שישראל אוסרת על קשר עמן, ולא להשתמש בשירות למטרות העלולות לפגוע בביטחון הלאומי, בסדר הציבורי, או בשלום הציבור.
          </li>
          <li className="TermOfUse-list-item">
            <strong>כוח עליון (Force Majeure)</strong> – אף אחד מהצדדים לא יישא באחריות להפרה או לעיכוב בביצוע ההתחייבויות על פי הסכם זה אם ההפרה או העיכוב נגרמו על ידי "כוח עליון". כוח עליון מוגדר ככל אירוע או נסיבות שאינם בשליטה סבירה של הצד, לרבות (אך לא רק): מלחמות, פעולות איבה, פיגועים, אסונות טבע, רעידות אדמה, שיטפונות, שריפות, מגיפות, מגפות, נגיפים, הוראות רשות, צווי ממשלה, סגרים, שביתות, הפסקות חשמל ארציות, מתקפות סייבר המכוונות נגד תשתיות לאומיות, מלחמת סייבר, נפילת ספקי אינטרנט מרכזיים, ונפילת שירותי ענן (AWS, Azure, Google Cloud). במקרה של כוח עליון, הצד המושפע יודיע לצד השני בהקדם האפשרי, ויעשה מאמצים סבירים להתגבר על הנסיבות.
          </li>
          <li className="TermOfUse-list-item">
            <strong>סעיף פרידות (Severability)</strong> – אם בית משפט או רשות מוסמכת יקבעו כי סעיף כלשהו בהסכם זה אינו תקף, בלתי חוקי, או בלתי אכיף, הסעיף ייחשב כמופרד מההסכם, ושאר הסעיפים ימשיכו להיות בתוקף מלא. הסעיף הלא תקף יוחלף בסעיף תקף הקרוב ככל האפשר לכוונת הצדדים המקורית.
          </li>
          <li className="TermOfUse-list-item">
            <strong>אי-ויתור (No Waiver)</strong> – אי-אכיפה או עיכוב באכיפה של כל זכות או הוראה בהסכם זה לא יהוו ויתור על אותה זכות או הוראה. ויתור על הפרה מסוימת לא יהווה ויתור על הפרות עתידיות. כל ויתור חייב להיעשות בכתב ובחתימת נציג מורשה של גמבוט.
          </li>
          <li className="TermOfUse-list-item">
            <strong>העברת זכויות</strong> – המשתמש אינו רשאי להעביר, להמחות, או להסב את זכויותיו או חובותיו על פי הסכם זה לצד שלישי ללא אישור מפורש בכתב מגמבוט. גמבוט רשאית להעביר, להמחות, או להסב את זכויותיה וחובותיה לכל צד שלישי (לרבות במסגרת מיזוג, רכישה, מכירת נכסים, או רה-ארגון) ללא צורך באישור המשתמש. בכל מקרה של העברה כאמור, גמבוט תודיע למשתמש באמצעות דוא"ל או הודעה באתר.
          </li>
          <li className="TermOfUse-list-item">
            <strong>הסכם שלם (Entire Agreement)</strong> – הסכם זה, יחד עם מדיניות הפרטיות, תנאי התשלום, ומסמכים נוספים המופנים אליהם במפורש, מהווה את ההסכם השלם והבלעדי בין המשתמש לבין גמבוט בנוגע לשירות, ומבטל כל הסכם, הבנה, מצג, או התחייבות קודמים (בין בעל-פה ובין בכתב). כל שינוי או תיקון להסכם זה יהיה תקף רק אם ייעשה בכתב ויחתם על ידי נציג מורשה של גמבוט.
          </li>
          <li className="TermOfUse-list-item">
            <strong>תקופת התיישנות מקוצרת</strong> – על אף האמור בכל דין, המשתמש מסכים כי כל תביעה או עילת תביעה כנגד גמבוט הנובעת מהסכם זה או מהשימוש בשירות חייבת להיות מוגשת תוך <strong>12 חודשים</strong> ממועד התרחשות האירוע שגרם לעילת התביעה, או תוך 12 חודשים ממועד שבו המשתמש ידע או היה צריך לדעת על האירוע, לפי המוקדם. לאחר תקופה זו, כל תביעה תיחשב כפקועה ולא ניתן יהיה להגישה.
          </li>
          <li className="TermOfUse-list-item">
            <strong>איסור על תובענות ייצוגיות (Class Action Waiver)</strong> – המשתמש מסכים כי כל הליך משפטי יתנהל על בסיס אישי בלבד, ומוותר על הזכות להגיש או להצטרף לתובענה ייצוגית, תובענה קבוצתית, או כל הליך משפטי מאוחד בשם קבוצה או ציבור. כל הליך יתנהל באופן פרטני בין המשתמש הספציפי לבין גמבוט בלבד.
          </li>
          <li className="TermOfUse-list-item">
            <strong>בוררות</strong> – כל מחלוקת הנובעת מהסכם זה או הקשורה אליו תוכרע בבוררות מחייבת על פי תקנון הבוררות של לשכת עורכי הדין בישראל, בפני בורר בודד שייבחר בהסכמת שני הצדדים (ובהעדר הסכמה - ימונה על ידי יושב ראש לשכת עורכי הדין). הבוררות תתקיים בעברית, בישראל, והחלטת הבורר תהיה סופית ומחייבת. סעיף זה אינו מונע מגמבוט לפנות לסעד זמני או צו מניעה בבית משפט במקרים דחופים.
          </li>
          <li className="TermOfUse-list-item">
            <strong>שפה</strong> – הסכם זה נכתב בעברית. במקרה של תרגום לשפות אחרות, הגרסה העברית תגבר בכל מקרה של סתירה או אי-התאמה.
          </li>
          <li className="TermOfUse-list-item">
            <strong>קשר עם גמבוט</strong> – כל הודעה רשמית או משפטית לגמבוט חייבת להישלח לכתובת: info@gambot.co.il, עם העתק לכתובת הדואר הרשום של החברה (אם תסופק). הודעות למשתמש תישלחנה לכתובת הדוא"ל הרשומה בחשבון ותיחשבנה כנמסרות תוך 24 שעות משליחתן.
          </li>
        </ul>
      </section>
      <section className="TermOfUse-privacy-section">
        <h2 className="TermOfUse-privacy-header">תנאי פרטיות</h2>

        <p className="TermOfUse-privacy-paragraph">
          הפירוט המלא על איסוף המידע, השימוש בו, ספקי המשנה, השמירה והמחיקה מופיע ב<a href="https://gambot.co.il/privacy/" className="TermOfUse-link">מדיניות הפרטיות</a>, ובקשות מחיקה ניתן להגיש דרך דף <a href="https://gambot.co.il/data-deletion/" className="TermOfUse-link">מחיקת מידע</a>. במקרה של סתירה בעניין עיבוד מידע אישי, מדיניות הפרטיות והסעיף "עיבוד מידע אישי — תפקידי הצדדים" גוברים.
        </p>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">איסוף ושימוש בנתונים אישיים:</h3>
          <p className="TermOfUse-privacy-paragraph">
            ניר סגס וגמבוט אוספים נתונים אישיים של המשתמשים לצורך מתן השירותים. נתונים אלה עשויים לכלול פרטי קשר, מידע על פעילויות בפלטפורמה, ומידע על השימוש בשירותים (כגון הודעות שנשלחו, מידע על תשלום, ועוד).
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">שימוש בנתונים:</h3>
          <p className="TermOfUse-privacy-paragraph">
            נתונים אלה עשויים לשמש לצורך שיפור השירותים, עדכון המשתמשים על שינויים בשירותים, תמיכה טכנית, אופטימיזציה של השירותים, ותקשורת כללית עם המשתמשים.
            בנוסף, הנתונים עשויים להישמר במערכות של צדדים שלישיים (כגון שירותי ענן), שהאחריות אליהם אינה נמצאת בידיים של גמבוט.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">שמירה על סודיות:</h3>
          <p className="TermOfUse-privacy-paragraph">
            גמבוט מתחייבת לשמור על סודיות הנתונים האישיים של המשתמשים ולנקוט בכל הצעדים הנדרשים כדי להגן עליהם, אולם לא ניתן להבטיח אבטחה מוחלטת של הנתונים.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">שיתוף עם צדדים שלישיים:</h3>
          <p className="TermOfUse-privacy-paragraph">
            במקרים מסוימים, גמבוט עשויה לשתף את הנתונים עם צדדים שלישיים לצורך מתן שירותים (כגון ספקי שירותי ענן, תמיכה טכנית, ספקי סים וירטואלי, ועוד).
            השיתוף יתבצע בהתאם לתנאים אלה ולפי הצורך למתן השירותים, והנתונים לא יימסרו לשימוש צדדים שלישיים לצורכי שיווק.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">שימוש בקובצי Cookies:</h3>
          <p className="TermOfUse-privacy-paragraph">
            גמבוט עשויה להשתמש בקובצי Cookies כדי לשפר את חוויית המשתמש. קובצי ה-Cookies משמשים לאיסוף מידע על האינטראקציה עם הפלטפורמה ושיפור השירות.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">שינויים במדיניות:</h3>
          <p className="TermOfUse-privacy-paragraph">
            גמבוט שומרת לעצמה את הזכות לשנות את תנאי השימוש ומדיניות הפרטיות בכל עת. כל שינוי ייכנס לתוקף ברגע שהמשתמש ימשיך להשתמש בשירותים לאחר פרסום השינויים.
          </p>
        </div>

        <div className="TermOfUse-privacy-subsection">
          <h3 className="TermOfUse-subheader">לקבלת פרטים נוספים:</h3>
          <p className="TermOfUse-privacy-paragraph">
            לקבלת פרטים נוספים אודות השימוש בנתונים, או כדי לממש את זכויותיך בהתאם לחוק הגנת הפרטיות, אנא צור קשר עם גמבוט דרך הדואר האלקטרוני: 
            <a href="mailto:info@gambot.co.il" className="TermOfUse-link"> info@gambot.co.il</a>.
          </p>
        </div>
      </section>
    </LegalPage>
  );
};

// Hebrew for a Hebrew site, English for every other language - the same rule as the privacy policy. The forced-English address
// (/TermOfUse/en/, for crawlers and for links shared with people abroad) renders TermOfUseEN directly.
const TermOfUse = () => {
  const { currentLanguage } = useLanguage();
  return currentLanguage === 'he' ? <TermOfUseHe /> : <TermOfUseEN />;
};

export default TermOfUse;

