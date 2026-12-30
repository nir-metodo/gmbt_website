'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import LegalPage from './LegalPage';

// The terms of payment in both languages. The website (gmbt_website/src/components/Legal) and the app
// (gmbt_frontend/src/components/Website/Agreements_N_Terms) each have this file - change both together.
const CONTENT = {
    he: {
        title: 'תנאי תשלום',
        subscriptionHeading: 'תשלום עבור מסלול מנוי:',
        subscription: (
            <>
                הארגון המשתמש בגמבוט כמערכת לניהול וואטסאפ מתחייב לשלם עבור השימוש במערכת בהתאם למסלול המנוי שבחר בעת ההרשמה.
                התשלום יגבה באופן קבוע <strong>חודשי</strong> או <strong>שנתי</strong>, בהתאם לבחירת המשתמש.
                המשתמש יכול לשנות את המסלול בכל עת, בהתאם לזמינות ולתעריפים החלים.
                כל שינוי במסלול יתבצע על פי התנאים המעודכנים, והמשתמש יקבל עדכון בנוגע לתשלום או להטבות תחת המסלול החדש.
            </>
        ),
        addOnsHeading: <>תשלום עבור שירותים נוספים (<span className="lg-nobreak">Add-ons</span>):</>,
        addOns: (
            <>
                המשתמש מסכים כי יחויב בתשלום אוטומטי עבור שירותים או שימושים נוספים מחוץ למסלול הנבחר,
                במידה והוא עבר את המגבלה הכלולה במסלול שבחר. לדוגמה, אם החבילה כוללת <strong>1000 שיחות</strong>,
                כל שימוש נוסף מעבר לכך יחויב בתוספת תשלום בהתאם לתעריף הנוכחי המוצג במערכת.
                המשתמש אחראי לעקוב ולוודא אם הוא עדיין במסגרת המסלול שבחר, ואם עבר את המגבלה, הוא יחויב אוטומטית על השירותים הנוספים.
                המשתמש יכול לבחור להוסיף שירותים נוספים כגון שיחות נוספות, העברת נתונים ושירותים ייחודיים נוספים,
                אשר יחויבו על פי התעריפים הקיימים.
            </>
        ),
        addOnsListLabel: 'התוספים הנפוצים ביותר:',
        addOnsList: ['שיחות נוספות', 'תשובות Gambot AI', 'משתמשים נוספים'],
        metaHeading: 'תשלום למטא עבור הודעות:',
        meta1: 'המשתמש מאשר שהוא מודע לכך שעבור הודעות / שיחות המבוצעות מסוג חשבון וואטסאפ זה, מטא / פייסבוק גובות תשלום נוסף. התשלום מבוצע ישירות לחשבון של מטא / פייסבוק דרך אמצעי התשלום המוגדר באיזור הניהול העסקי של המשתמש במטא / פייסבוק ובמטבע שנבחר. המשתמש מאשר שהוא מבין שאין לגמבוט קשר לתשלום אך על מנת שהדברים יעבדו כשורה בגמבוט חייב להיות אמצעי תשלום תקין באיזור הניהול העסקי של מטא / פייסבוק של הארגון אותו משייכים לגמבוט.',
        metaLinkPrefix: 'למידע נוסף על תעריפי ההודעות של מטא ופרטים נוספים אודות השירותים המוצעים, ניתן לעיין בהסבר של מטא',
        metaLinkText: 'WhatsApp Business API Pricing - Meta',
        clearingHeading: 'שירותי סליקה של צד שלישי:',
        clearing: (
            <>
                התשלומים מנוהלים דרך ספק סליקה חיצוני אשר אחראי על שמירת פרטי כרטיסי האשראי.
                <strong> אנו לא שומרים את פרטי כרטיסי האשראי</strong>. כל פרטי האשראי המתקבלים בעת ההרשמה או עדכון פרטי תשלום נשמרים רק אצל ספק הסליקה.
                אנו מעבירים את פרטי התשלום לספק לצורך עיבוד התשלומים החודשיים, כולל הצטרפות מנויים חדשים, עדכונים וביטולים.
                ספק הסליקה אחראי על כל היבטי החיוב החודשי, כולל טיפול בשגיאות חיוב ובעיות הקשורות לכרטיסי אשראי.
            </>
        ),
        invoicesHeading: 'חשבוניות:',
        invoices: 'חשבונית עבור כל חיוב תישלח אוטומטית אחת לחודש למייל שהוזן בעת ההרשמה או למייל המעודכן באזור הניהול. המשתמש מסכים לקבל את החשבונית באופן אלקטרוני ומוודא שכתובת המייל שלו נכונה ומעודכנת. בחשבונית זו יצויין מספר תיק ברשויות המסים בישראל של ניר סגס מפתח ובעל התוכנה',
        invoicesSelfService: 'כל החשבוניות זמינות בכל עת בתוך המערכת, בהגדרות ← תשלומים, ושם ניתן לצפות בהן, להוריד אותן או לשלוח אותן למייל לבחירה. מי שמעוניין בחשבונית (או בעותק נוסף שלה) מפיק אותה בעצמו משם. גמבוט אינה אחראית לספק חשבוניות, או להשיב לפניות ולבקשות לשליחת חשבוניות במייל (בדוא"ל, בוואטסאפ, בטלפון או בפנייה לתמיכה).',
        vatHeading: 'מע"מ:',
        vat: 'המחירים המוצגים באתר אינם כוללים מע"מ. המע"מ יתווסף למחיר בהתאם לשיעור המע"מ הנכון ביום החיוב בישראל.',
        upfrontHeading: 'תמיכה טכנית ובנקי שעות - תשלום מראש (קדימה):',
        supportUpfrontLabel: 'תמיכה טכנית:',
        supportUpfront: (
            <>
                תמיכה טכנית היא שירות חודשי שהתשלום עבורו הוא <strong>לחודש קדימה</strong>: החיוב מכסה את החודש הבא ולא את החודש שחלף, והסעיף בחשבונית מצוין תמיד &quot;לחודש קדימה&quot;.
                תמיכה שבוטלה תמשיך לפעול עד תום החודש ששולם, ולא יינתן החזר כספי בגין חודש ששולם ולא נוצל, בהתאם לפרק אי-ההחזר.
            </>
        ),
        hoursBankLabel: 'בנק שעות:',
        hoursBank: (
            <>
                בנק שעות (שעות עבודה, פיתוח או הטמעה) נרכש <strong>מראש</strong>: התשלום נגבה <strong>קדימה</strong> עבור השעות שנרכשו, ולא לאחר ביצוע העבודה.
                התשלום עבור בנק שעות אינו ניתן להחזר, ושעות שלא נוצלו אינן מוחזרות בכסף, בהתאם לפרק אי-ההחזר ובכפוף למוסכם בכתב בין הצדדים.
            </>
        ),
        annualHeading: 'מנוי שנתי וחידוש אוטומטי:',
        annualRenewLabel: 'חידוש אוטומטי:',
        annualRenew: (
            <>
                מנוי שנתי <strong>מתחדש באופן אוטומטי</strong> בתום כל שנה, לשנה נוספת, במחיר המנוי השנתי התקף במועד החידוש (לפי המסלול שבו נמצא החשבון באותו מועד), בחיוב אמצעי התשלום השמור בחשבון.
                המחירים אינם כוללים מע&quot;מ, והמע&quot;מ יתווסף כאמור לעיל.
                החידוש האוטומטי מאושר על ידי המשתמש בעת בחירת המנוי השנתי, בסימון התיבה &quot;חידוש אוטומטי של המנוי השנתי&quot; (בעת הוספת אמצעי התשלום, או בעת המעבר למנוי שנתי בהגדרות המסלול, שבהן מוצג אותו תנאי). האישור נרשם במערכת, כולל מועדו.
            </>
        ),
        annualStopLabel: 'איך מפסיקים חידוש אוטומטי:',
        annualStop: (
            <>
                מנוי שנתי שאינו מעוניין שהמנוי יתחדש ימצא בהגדרות ← הגדרת מסלול את התיבה &quot;חידוש אוטומטי של המנוי השנתי&quot;.
                עליו <strong>להסיר בעצמו ובאופן אקטיבי את הסימון</strong> בתיבה זו ולאשר את הבקשה בחלון שיקפוץ.
                הסרת הסימון ואישור החלון (או ביטול המנוי באזור האישי, כמפורט בפרק הביטול) הם הדרך היחידה להפסיק את החידוש; בקשה שתישלח בכל דרך אחרת (דוא&quot;ל, וואטסאפ, טלפון, פנייה לתמיכה וכדומה) אינה נחשבת להפסקת החידוש ולא תביא להפסקת החיוב.
            </>
        ),
        annualAfterStopLabel: 'מה קורה כשהחידוש מופסק:',
        annualAfterStop: (
            <>
                עם הפסקת החידוש המנוי השנתי ימשיך לפעול עד תום השנה ששולמה, ובתומה המנוי יסתיים ולא יבוצע חיוב נוסף, בהתאם לפרק הביטול (לרבות אי-ההחזר בגין חודשים ששולמו ולא נוצלו).
                בחלון האישור תוצג למשתמש גם האפשרות, <strong>במקום שהמנוי יתבטל בסוף השנה, לעבור למסלול החודשי</strong>: אם המנוי השנתי כבר שולם, המעבר ייכנס לתוקף במועד החידוש והחיוב יהיה חודשי מאותו מועד; אם טרם שולם, המעבר מיידי.
                עד תום השנה ששולמה ניתן לחזור ולסמן את התיבה ולהמשיך בחידוש האוטומטי.
            </>
        ),
        cancelHeading: 'ביטול מנוי ותנאי ביטול:',
        cancelHowLabel: 'איך מבטלים מנוי:',
        cancelHow: (
            <>
                ניתן לבטל את המנוי בכל עת, <strong>אך ורק דרך האזור האישי</strong> במערכת: הגדרות ← הגדרת מסלול ← &quot;ביטול המנוי&quot;.
                <br />
                בקשת ביטול שתישלח בכל דרך אחרת (דוא&quot;ל, וואטסאפ, טלפון, פנייה לתמיכה וכדומה) אינה נחשבת לביטול מנוי ולא תביא להפסקת החיוב.
            </>
        ),
        monthlyLabel: 'מנוי חודשי:',
        monthly: 'ביטול מנוי חודשי ייכנס לתוקף בתום תקופת החיוב הנוכחית. לאחר הביטול באזור האישי, המשתמש ימשיך ליהנות מהשירות עד תום החודש המשולם, ולאחר מכן החשבון יבוטל ולא יבוצע חיוב נוסף.',
        monthlyExample: 'לדוגמה: אם ביטלת ב-15 לחודש והחיוב הבא אמור להיות ב-1 לחודש הבא, תמשיך להשתמש במערכת עד ה-1 לחודש הבא וזה החיוב האחרון.',
        yearlyLabel: 'מנוי שנתי:',
        yearly: (
            <>
                ביטול מנוי שנתי ייכנס לתוקף בתום תקופת השנה המשולמת.
                <strong> לא יינתן החזר כספי</strong> עבור החודשים שטרם נוצלו במסגרת התקופה השנתית.
                המשתמש ימשיך ליהנות מהשירות עד תום התקופה ששולמה, ולאחר מכן החשבון יבוטל.
            </>
        ),
        yearlyExample: 'לדוגמה: אם שילמת לשנה ב-1.1.2025 וביטלת ב-1.6.2025, תמשיך להשתמש במערכת עד 1.1.2026 ללא חיובים נוספים.',
        afterCancelLabel: 'לאחר הביטול:',
        afterCancel: 'בתום תקופת המנוי המשולמת החשבון מנותק: לא יישלחו עוד הודעות מהחשבון (בוטים, אוטומציות, קמפיינים ותשובות AI), ה-API וה-MCP יפסיקו לעבוד, והגישה לחשבון תיחסם. נתוני החשבון יישמרו למשך 30 יום נוספים. לאחר 30 יום, כל המידע והנתונים הקשורים לחשבון עלולים להימחק ולא יהיו נגישים יותר. מומלץ לגבות את הנתונים החשובים לפני סיום המנוי.',
        refundHeading: 'אי-החזר כספי:',
        refundGeneral: (
            <>
                כל תשלום שחויב בגמבוט - דמי מנוי חודשיים או שנתיים, תוספים ושימוש מעבר למכסה, וכן מספר טלפון או SIM - הוא סופי <strong>ואינו ניתן להחזר</strong>.
                לא יינתן החזר, מלא או חלקי, בגין תקופה ששולמה ולא נוצלה (במלואה או בחלקה), שימוש חלקי או אי-שימוש בשירות, ביטול מנוי באמצע תקופה או שינוי מסלול.
                ביטול מנוי מפסיק חיובים עתידיים בלבד, כמפורט לעיל.
            </>
        ),
        refundTrialLabel: 'מעבר מתקופת ניסיון לתשלום:',
        refundTrial: (
            <>
                תקופת הניסיון ניתנת ללא עלות וללא כרטיס אשראי. משתמש שהזין אמצעי תשלום במהלך תקופת הניסיון או לאחריה מאשר כי אמצעי התשלום יחויב <strong>אוטומטית</strong> במועד החיוב הראשון המוצג במערכת
                (בדרך כלל בתום תקופת הניסיון, למחרת התחלת מסלול בתשלום, או באותו רגע שבו מכסת הניסיון נוצלה ואמצעי התשלום כבר שמור - מעבר אוטומטי למסלול בתשלום).
                מי שאינו מעוניין להמשיך חייב לבטל את המנוי באזור האישי <strong>לפני מועד החיוב הראשון</strong>.
                <strong> חיוב שבוצע, לרבות החיוב הראשון לאחר תקופת הניסיון, אינו ניתן להחזר</strong> - גם אם המשתמש לא השתמש בשירות לאחר תקופת הניסיון או שכח לבטל.
            </>
        ),
        refundExceptionsLabel: 'חריגים:',
        refundExceptions: 'האמור לעיל כפוף להוראות דין שאינן ניתנות להתנאה. חיוב שבוצע בטעות או בכפילות על ידי גמבוט יתוקן. מעבר לכך, זיכוי או החזר יינתנו רק במקרים חריגים, לפי שיקול דעתה הבלעדי של גמבוט, ומתן אחד מהם אינו יוצר זכות במקרה אחר.',
        nonPaymentHeading: 'היעדר תשלום:',
        nonPayment: 'היה וחלפו 3 נסיונות תשלום כושלים - ניסיון אחד בכל חודש , ייחסם החשבון ונתוני הארגון ייאבדו ומאותו רגע אנו רואים בחשבון זה בטל ומבוטל זאת כנ"ל לגבי הסים במידה ונרכש מאיתנו. היה ומבסגרת ה-3 חודשים חיובים כושלים שלאחר מכן צלחו , יחוייב החשבון במעמד החיוב המצליח כמספר הפעמים שכשלו כולל החודש הנוכחי על מנת ליישר קו ולסגור את החשבון הפתוח',
    },
    en: {
        title: 'Terms of Payment',
        subscriptionHeading: 'Subscription Plan Payment:',
        subscription: (
            <>
                Organizations using Gambot as their WhatsApp management platform agree to pay for use of the system according to the subscription plan chosen at sign-up.
                Payment is charged on a recurring <strong>monthly</strong> or <strong>annual</strong> basis, based on the user&apos;s selection.
                You may change your plan at any time, subject to availability and the applicable rates.
                Any plan change takes effect under the updated terms, and you will be notified regarding the payment or benefits under the new plan.
            </>
        ),
        addOnsHeading: <>Payment for Additional Services (<span className="lg-nobreak">Add-ons</span>):</>,
        addOns: (
            <>
                You agree to be automatically charged for services or usage beyond your selected plan whenever you exceed the limit included in that plan.
                For example, if the basic package includes <strong>1,000 conversations</strong>, any usage beyond that is charged at an additional fee according to the current rate shown in the system.
                You are responsible for monitoring whether you are still within your chosen plan; if you exceed the limit, you will be charged automatically for the additional services.
                You may also choose to add extra services such as additional conversations, data transfer, and other specialized services, which are charged at the prevailing rates.
            </>
        ),
        addOnsListLabel: 'The most common add-ons:',
        addOnsList: ['Additional conversations', 'Gambot AI responses', 'Additional users'],
        metaHeading: 'Payment to Meta for Messages:',
        meta1: 'You acknowledge that for messages / conversations sent from this type of WhatsApp account, Meta / Facebook charge an additional fee. This payment is made directly to your Meta / Facebook account via the payment method configured in your Meta / Facebook Business Manager, in the selected currency. You understand that Gambot is not involved in this payment; however, for everything to work correctly in Gambot, a valid payment method must be in place in the Meta / Facebook Business Manager of the organization linked to Gambot.',
        metaLinkPrefix: "For more information about Meta's messaging rates and further details about the services offered, see Meta's explanation:",
        metaLinkText: 'WhatsApp Business API Pricing - Meta',
        clearingHeading: 'Third-Party Payment Processing:',
        clearing: (
            <>
                Payments are handled through an external payment processor that is responsible for storing credit card details.
                <strong> We do not store credit card details</strong>. All credit card information provided at sign-up or when updating payment details is stored only with the payment processor.
                We transmit the payment details to the processor for the purpose of processing monthly payments, including new subscriptions, updates, and cancellations.
                The payment processor is responsible for all aspects of monthly billing, including handling billing errors and credit card-related issues.
            </>
        ),
        invoicesHeading: 'Invoices:',
        invoices: 'An invoice for each charge is sent automatically once a month to the email entered at sign-up or to the email updated in the management area. You agree to receive the invoice electronically and confirm that your email address is correct and up to date. This invoice will list the Israeli Tax Authority file number of Nir Segas, the developer and owner of the software.',
        invoicesSelfService: 'All invoices are available at any time inside the system, under Settings → Payments, where you can view them, download them or send them to an e-mail address of your choice. Anyone who needs an invoice (or an additional copy of it) can produce it there on their own. Gambot is not responsible for supplying invoices, or for responding to inquiries and requests to send invoices by e-mail (by e-mail, WhatsApp, phone or a message to support).',
        vatHeading: 'VAT:',
        vat: 'Prices shown on the website do not include VAT. VAT will be added to the price according to the VAT rate in effect in Israel on the day of the charge.',
        upfrontHeading: 'Technical Support & Hours Banks - Paid in Advance:',
        supportUpfrontLabel: 'Technical support:',
        supportUpfront: (
            <>
                Technical support is a monthly service paid <strong>one month in advance</strong>: the charge covers the coming month, not the month that has just ended, and the invoice line always says &quot;for the coming month&quot;.
                Support that is cancelled continues until the end of the paid month, and no refund is given for a month that was paid and not used, as set out in the No Refunds section.
            </>
        ),
        hoursBankLabel: 'Hours bank:',
        hoursBank: (
            <>
                An hours bank (hours of work, development or implementation) is purchased <strong>in advance</strong>: payment is charged <strong>up front</strong> for the hours purchased, not after the work is done.
                Payment for an hours bank is non-refundable, and unused hours are not refunded in money, as set out in the No Refunds section and subject to anything agreed in writing between the parties.
            </>
        ),
        annualHeading: 'Annual Subscription & Automatic Renewal:',
        annualRenewLabel: 'Automatic renewal:',
        annualRenew: (
            <>
                An annual subscription <strong>renews automatically</strong> at the end of every year, for another year, at the annual subscription price in effect on the renewal date (according to the plan the account is on at that time), charged to the payment method saved on the account.
                Prices do not include VAT, which is added as stated above.
                You approve the automatic renewal when you choose the annual subscription, by ticking the &quot;Automatic renewal of the annual subscription&quot; box (when adding the payment method, or when switching to an annual subscription in the plan settings, where the same condition is shown). The approval is recorded in the system, including its date.
            </>
        ),
        annualStopLabel: 'How to stop the automatic renewal:',
        annualStop: (
            <>
                A subscriber on an annual subscription who does not want it to renew will find the &quot;Automatic renewal of the annual subscription&quot; box in Settings &rarr; Plan Settings.
                You must <strong>actively untick the box yourself</strong> and confirm the request in the window that opens.
                Unticking the box and confirming the window (or cancelling the subscription in the personal area, as described in the cancellation section) is the only way to stop the renewal; a request sent in any other way (e-mail, WhatsApp, phone, a message to support, etc.) does not stop the renewal and will not stop billing.
            </>
        ),
        annualAfterStopLabel: 'What happens when the renewal is stopped:',
        annualAfterStop: (
            <>
                When the renewal is stopped, the annual subscription continues until the end of the paid year, and at its end the subscription ends and no further charge is made, as described in the cancellation section (including the no-refund rule for months that were paid and not used).
                The confirmation window also offers you the option, <strong>instead of the subscription being cancelled at the end of the year, to switch to the monthly plan</strong>: if the annual subscription has already been paid, the switch takes effect on the renewal date and billing is monthly from then on; if it has not been paid yet, the switch is immediate.
                Until the end of the paid year you can tick the box again and continue with the automatic renewal.
            </>
        ),
        cancelHeading: 'Subscription Cancellation & Cancellation Terms:',
        cancelHowLabel: 'How to cancel a subscription:',
        cancelHow: (
            <>
                You may cancel your subscription at any time, <strong>only through the personal area</strong> of the system: Settings &rarr; Plan Settings &rarr; &quot;Cancel subscription&quot;.
                <br />
                A cancellation request sent in any other way (e-mail, WhatsApp, phone, a message to support, etc.) is not a subscription cancellation and will not stop billing.
            </>
        ),
        monthlyLabel: 'Monthly subscription:',
        monthly: 'Cancellation of a monthly subscription takes effect at the end of the current billing period. After you cancel in the personal area, you will continue to enjoy the service until the end of the paid month, after which the account will be cancelled and no further charge will be made.',
        monthlyExample: 'Example: if you cancel on the 15th of the month and the next charge is due on the 1st of the following month, you will keep using the system until the 1st of the following month, and that will be the final charge.',
        yearlyLabel: 'Annual subscription:',
        yearly: (
            <>
                Cancellation of an annual subscription takes effect at the end of the paid year.
                <strong> No refund will be given</strong> for months not yet used within the annual period.
                You will continue to enjoy the service until the end of the paid period, after which the account will be cancelled.
            </>
        ),
        yearlyExample: 'Example: if you paid for a year on 1/1/2025 and cancelled on 1/6/2025, you will keep using the system until 1/1/2026 with no additional charges.',
        afterCancelLabel: 'After cancellation:',
        afterCancel: 'At the end of the paid subscription period the account is disconnected: no more messages are sent from it (bots, automations, campaigns and AI replies), API and MCP access stops, and access to the account is blocked. The account data will be retained for an additional 30 days. After 30 days, all information and data related to the account may be deleted and will no longer be accessible. We recommend backing up important data before your subscription ends.',
        refundHeading: 'No Refunds:',
        refundGeneral: (
            <>
                Every amount charged by Gambot - monthly or annual subscription fees, add-ons and usage above the plan quota, and a phone number or SIM - is final and <strong>non-refundable</strong>.
                No refund, in whole or in part, is given for a paid period that was not used (in full or in part), for partial use or no use of the service, for cancelling a subscription in the middle of a period, or for changing plans.
                Cancelling a subscription stops future charges only, as described above.
            </>
        ),
        refundTrialLabel: 'From trial to paid:',
        refundTrial: (
            <>
                The free trial requires no credit card. A user who enters a payment method during the trial or after it agrees that the payment method will be charged <strong>automatically</strong> on the first charge date shown in the system
                (usually at the end of the trial period, the day after starting a paid plan, or at the very moment the trial quota is used up while a payment method is already saved - an automatic move to a paid plan).
                Anyone who does not want to continue must cancel the subscription in the personal area <strong>before the first charge date</strong>.
                <strong> A charge that was made, including the first charge after the trial, is non-refundable</strong> - even if the user did not use the service after the trial or forgot to cancel.
            </>
        ),
        refundExceptionsLabel: 'Exceptions:',
        refundExceptions: "The above is subject to provisions of law that cannot be waived. A charge made by mistake or twice by Gambot will be corrected. Beyond that, a credit or refund is given only in exceptional cases, at Gambot's sole discretion, and granting one does not create a right in any other case.",
        nonPaymentHeading: 'Non-Payment:',
        nonPayment: 'If 3 payment attempts fail - one attempt per month - the account will be blocked and the organization\'s data will be lost, and from that point we consider the account null and void; the same applies to a SIM, if one was purchased from us. If, within those 3 months of failed charges, a later charge succeeds, the account will be charged at the moment of the successful charge for the number of times it failed, including the current month, in order to settle the balance and close the open account.',
    },
};

// Hebrew for a Hebrew site, English for every other language. `lang` pins the language (the forced-English address /TermOfPayments/en/);
// without it the page follows the language of the site.
const TermOfPayments = ({ lang }) => {
    const { currentLanguage } = useLanguage();
    const isHe = (lang || currentLanguage) === 'he';
    const c = isHe ? CONTENT.he : CONTENT.en;

    return (
        <LegalPage lang={isHe ? 'he' : 'en'} doc="payments" title={c.title}>
            <section>
                <h2>{c.subscriptionHeading}</h2>
                <p>{c.subscription}</p>
            </section>

            <section>
                <h2>{c.addOnsHeading}</h2>
                <p>{c.addOns}</p>
                <p>{c.addOnsListLabel}</p>
                <ul>
                    {c.addOnsList.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h2>{c.metaHeading}</h2>
                <p>{c.meta1}</p>
                <p>
                    {c.metaLinkPrefix}{' '}
                    <a href="https://business.whatsapp.com/products/platform-pricing" target="_blank" rel="noopener noreferrer" className="link-meta">
                        {c.metaLinkText}
                    </a>
                </p>
            </section>

            <section>
                <h2>{c.clearingHeading}</h2>
                <p>{c.clearing}</p>
            </section>

            <section>
                <h2>{c.invoicesHeading}</h2>
                <p>{c.invoices}</p>
                <p>{c.invoicesSelfService}</p>
            </section>

            <section>
                <h2>{c.vatHeading}</h2>
                <p>{c.vat}</p>
            </section>

            <section>
                <h2>{c.upfrontHeading}</h2>
                <div className="TermOfUse-subsection">
                    <h3>{c.supportUpfrontLabel}</h3>
                    <p>{c.supportUpfront}</p>
                </div>
                <div className="TermOfUse-subsection">
                    <h3>{c.hoursBankLabel}</h3>
                    <p>{c.hoursBank}</p>
                </div>
            </section>

            <section>
                <h2>{c.annualHeading}</h2>
                <div className="TermOfUse-subsection">
                    <h3>{c.annualRenewLabel}</h3>
                    <p>{c.annualRenew}</p>
                </div>
                <div className="TermOfUse-subsection">
                    <h3>{c.annualStopLabel}</h3>
                    <p>{c.annualStop}</p>
                </div>
                <div className="TermOfUse-subsection">
                    <h3>{c.annualAfterStopLabel}</h3>
                    <p>{c.annualAfterStop}</p>
                </div>
            </section>

            <section>
                <h2>{c.cancelHeading}</h2>
                <div className="TermOfUse-subsection">
                    <h3>{c.cancelHowLabel}</h3>
                    <p>{c.cancelHow}</p>
                </div>
                <div className="TermOfUse-subsection">
                    <h3>{c.monthlyLabel}</h3>
                    <p>{c.monthly}</p>
                    <p><em>{c.monthlyExample}</em></p>
                </div>
                <div className="TermOfUse-subsection">
                    <h3>{c.yearlyLabel}</h3>
                    <p>{c.yearly}</p>
                    <p><em>{c.yearlyExample}</em></p>
                </div>
                <div className="TermOfUse-subsection">
                    <h3>{c.afterCancelLabel}</h3>
                    <p>{c.afterCancel}</p>
                </div>
            </section>

            <section>
                <h2>{c.refundHeading}</h2>
                <p>{c.refundGeneral}</p>
                <div className="TermOfUse-subsection">
                    <h3>{c.refundTrialLabel}</h3>
                    <p>{c.refundTrial}</p>
                </div>
                <div className="TermOfUse-subsection">
                    <h3>{c.refundExceptionsLabel}</h3>
                    <p>{c.refundExceptions}</p>
                </div>
            </section>

            <section>
                <h2>{c.nonPaymentHeading}</h2>
                <p>{c.nonPayment}</p>
            </section>
        </LegalPage>
    );
}

export default TermOfPayments;
