'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import LegalPage from './LegalPage';

/*
 * Terms of use of the self-serve one-time broadcast service (gambot.co.il/one-time-broadcast).
 * Keep TERMS_VERSION in sync with OneTimeBroadcastService.TermsVersion in the backend (stored on every order as evidence of what was accepted).
 * The Hebrew text (SECTIONS_HE) is the binding one; SECTIONS_EN is its translation - the same sections in the same order, so a clause that
 * changes in one changes in the other (and the version above moves for both).
 */
export const TERMS_VERSION = '2026-10-12';

const SECTIONS_HE = [
  {
    title: '1. מהות השירות — כלי טכנולוגי בלבד',
    items: [
      'שירות הדיוור החד פעמי של גמבוט (״השירות״) הוא כלי טכנולוגי בלבד, המאפשר ללקוח להעלות רשימת נמענים, לנסח הודעה ולתזמן את שליחתה באמצעות תשתית WhatsApp Business Platform של חברת Meta.',
      'גמבוט אינה יוזמת שליחת הודעות, אינה בוחרת נמענים, אינה כותבת, בודקת, מאשרת או מפקחת על התוכן, ואינה צד לקשר בין הלקוח לבין הנמענים. כל הודעה נשלחת אך ורק לפי הנתונים, ההוראות והתוכן שמסר הלקוח, ובשמו ועבורו.',
      'השליחה מתבצעת ממספר ה-WhatsApp של גמבוט ולא מהמספר העסקי של הלקוח. תשובות הנמענים אינן מועברות ללקוח אלא אם הוגדר אחרת, והלקוח אחראי להוסיף בהודעה כפתור אתר או טלפון שבאמצעותו הנמענים יוכלו לפנות אליו.',
    ],
  },
  {
    title: '2. הצהרות והתחייבויות הלקוח',
    intro: 'בעצם סימון תיבת האישור ביצוע ההזמנה, הלקוח מצהיר, מתחייב ומאשר כי:',
    items: [
      'לכל אחד ואחד מהנמענים ברשימה ניתנה הסכמה מפורשת, מראש, ובכתב (לרבות בדרך אלקטרונית) לקבל ממנו הודעות שיווקיות, כאמור בסעיף 30א לחוק התקשורת (בזק ושידורים), התשמ״ב-1982 (״חוק הספאם״), וההסכמה הזו מתועדת ברשותו ותוצג על ידו לפי כל דרישה. אם חלה על רשימה או חלק ממנה חריגת ״לקוח קיים״ לפי החוק, הלקוח מצהיר כי כל תנאיה מתקיימים.',
      'רשימת הנמענים נאספה וממשיכה להישמר ולהיות מעובדת כדין, בהתאם לחוק הגנת הפרטיות ולכל דין אחר החל עליו או על הנמענים, לרבות דיני הגנת המידע, הדיוור הישיר והספאם של כל מדינה שאליה נשלחות ההודעות (ובכלל זה GDPR באיחוד האירופי, TCPA בארצות הברית ודומיהם).',
      'תוכן ההודעה, הכותרת, הכפתורים, הקישורים והמדיה (תמונה, וידאו, מסמך) חוקיים, נכונים, אינם מטעים, אינם פוגעים בזכויות צד שלישי (לרבות זכויות יוצרים, סימני מסחר ופרטיות), ובבעלותו או ברישיונו של הלקוח.',
      'ההודעה והשימוש בשירות עומדים במדיניות WhatsApp Business Messaging Policy, ב-WhatsApp Business Terms וב-Meta Commerce Policy כפי שיעודכנו מעת לעת, ואינם כוללים תוכן אסור (לרבות הימורים, מוצרים או שירותים אסורים או מוגבלים, הונאה, תוכן פוגעני או מיני).',
      'כל בקשת הסרה (לרבות מענה ״הסר״ להודעה) תכובד מיידית, והלקוח לא ישלח הודעות נוספות למי שביקש להיות מוסר, בין בשירות זה ובין בכל ערוץ אחר. גמבוט רשאית לשמור רשימת הסרה ולמנוע שליחה למי שהסיר עצמו.',
      'הנתונים שמסר (מספרי טלפון, שדות אישיים ופרטי ההזמנה) נכונים ומדויקים, והוא מוסמך להתקשר בהסכם זה, ובמקרה של תאגיד — מוסמך לחייבו.',
    ],
  },
  {
    title: '3. אחריות הלקוח הבלעדית',
    items: [
      'הלקוח נושא באחריות המלאה, הבלעדית והמוחלטת לרשימת הנמענים, להסכמות הנמענים, לתוכן ההודעות, לעצם השליחה, לעיתויה ולכל תוצאה שלה, ולעמידה בכל דין, הסכם ומדיניות החלים עליהם.',
      'ידוע ללקוח כי שליחת דברי פרסומת בניגוד לסעיף 30א לחוק התקשורת מהווה עבירה, וכי היא עלולה להקים עילת תביעה אזרחית לרבות פיצוי ללא הוכחת נזק ותביעה ייצוגית, וכי כל חבות כזו, אם תקום, תחול עליו בלבד.',
      'ראש ההודעה כולל את הציון ״נשלח על ידי גמבוט עבור [שם העסק]״ (קבוע, ללא אפשרות הסרה; שם העסק ניתן לעריכה), ופוטר ההודעה כולל את ההוראה ״להסרה השב הסר״; מי שעונה כך מוסר אוטומטית מרשימת הדיוור. הלקוח אחראי לכך שההודעה עצמה כוללת את כל הגילויים וההוראות הנדרשים בדין, לרבות ציון שמדובר בפרסומת ודרך ברורה להסרה מהרשימה, ככל שהדין מחייב זאת.',
      'גמבוט אינה נותנת ייעוץ משפטי, ואין לראות בתבניות המוכנות, בהמלצות, בהנחיות או בבדיקות האוטומטיות בשירות ייעוץ או הבטחה לחוקיות התוכן או השליחה. השימוש בתבנית מוכנה הוא באחריות הלקוח, והוא מחויב לבדוק ולהתאים אותה לעסקו.',
    ],
  },
  {
    title: '4. ויתור על טענות ושיפוי',
    items: [
      'הלקוח מוותר ויתור סופי, מלא ובלתי חוזר על כל טענה, דרישה ותביעה, מכל מין וסוג, כלפי גמבוט, בעליה, מנהליה, עובדיה, שלוחיה וספקיה (לרבות Meta וספקי התשתית) (״הפטורים״), בכל הקשור לשימוש בשירות, לשליחת ההודעות או לאי-שליחתן ולתוצאותיהן.',
      'הלקוח מתחייב לשפות ולפצות את הפטורים, מיד עם דרישה ראשונה, בגין כל נזק, הפסד, הוצאה, קנס, עיצום, פיצוי, חיוב או תשלום (לרבות הוצאות משפט ושכר טרחת עורך דין סביר) שייגרמו להם עקב תביעה, דרישה או הליך של נמען, רשות או צד שלישי כלשהו, הקשורים בהודעות שנשלחו בשירות או בהפרת הצהרה, התחייבות או תנאי כלשהו בהסכם זה.',
      'אם תוגש נגד גמבוט תביעה או דרישה בקשר להודעות שנשלחו עבור הלקוח, גמבוט רשאית להודיע על כך ללקוח, והלקוח יבוא במקומה כמתדיין או יישא בעלות הגנתה, לפי בחירתה, ויעמיד לרשותה את כל המידע וההסכמות הנדרשים להגנה.',
      'הלקוח מסכים כי גמבוט תהיה רשאית למסור לרשות מוסמכת, לנמען או לבית משפט, לפי צו או דרישה דין, את פרטי הלקוח, ההזמנה, הרשימה וההצהרות שמסר.',
    ],
  },
  {
    title: '5. הגבלת אחריות גמבוט',
    items: [
      'השירות ניתן כמות שהוא (AS IS) וכפי שהוא זמין (AS AVAILABLE), ללא אחריות מכל סוג, מפורשת או משתמעת. גמבוט אינה מתחייבת לשליחה, למסירה, לקריאה או למענה של הודעה כלשהי, לרמת תגובה, או לתוצאה עסקית כלשהי.',
      'גמבוט אינה אחראית לעיכוב, כשל או אי-מסירה, לרבות בשל מספר שאינו פעיל או אינו מחזיק WhatsApp, חסימת הנמען, מגבלות קצב או איכות של Meta, דחיית תבנית או סיווגה מחדש על ידי Meta, שינוי מדיניות, מחיר או תנאים של Meta, חסימה או הגבלה של מספר השליחה, תקלות תקשורת, ספקי צד שלישי או כוח עליון.',
      'בכל מקרה, אחריותה הכוללת של גמבוט כלפי הלקוח, ככל שתיקבע, מכל עילה שהיא, לא תעלה על הסכום ששילם הלקוח בפועל בגין ההזמנה הספציפית שבגינה נוצרה העילה, וגמבוט לא תישא בכל נזק עקיף, תוצאתי, מיוחד, אובדן רווח, פגיעה במוניטין, או אובדן לקוחות.',
      'אין באמור כדי לגרוע מאחריות שלא ניתן להתנות עליה לפי דין.',
    ],
  },
  {
    title: '6. זכות סירוב, עצירה וביטול',
    items: [
      'גמבוט רשאית, לפי שיקול דעתה הבלעדי ובכל שלב, לסרב לקבל הזמנה, לעצור שליחה, לבטל הזמנה, למחוק תבנית או לחסום לקוח, אם יש לה חשש סביר שהשירות משמש בניגוד לדין, להסכם זה או למדיניות Meta, אם התקבלו תלונות מנמענים, אם איכות המספר נפגעת, או אם Meta או כל רשות דרשו זאת.',
      'ביטול או עצירה בשל הפרה או חשש סביר להפרה מצד הלקוח — לא יזכו אותו בהחזר כספי או בפיצוי. ביטול מצד גמבוט שאינו נובע מהלקוח (למשל דחייה סופית של תבנית שלא ניתן לתקן) יזכה בהחזר עבור החלק שלא בוצע, כפיצוי בלעדי.',
      'דחיית תבנית על ידי Meta לא תחשב כהפרה של גמבוט. גמבוט תפעל לסייע בתיקון הנוסח וניסיון חוזר, לפי שיקול דעתה, ללא עלות נוספת.',
    ],
  },
  {
    title: '7. תשלום, מחירים ותזמון',
    items: [
      'המחיר מחושב לפי כמות הנמענים התקפים ויעדיהם ומוצג לפני מע״מ ואחריו. התשלום מראש, באמצעות סליקה מאובטחת, וחשבונית מס/קבלה נשלחת בנפרד.',
      'אין החזר בגין נמענים שההודעה לא נמסרה אליהם מסיבות שאינן בשליטת גמבוט, לרבות מספרים שאינם פעילים, חסומים או שאינם משתמשי WhatsApp, וחיובי Meta הנגזרים מכך.',
      'מועד השליחה הוא לפחות 25 שעות לאחר ההזמנה, לשם אישור התבנית על ידי Meta. מועד השליחה בפועל עשוי להשתנות עקב מגבלות תשתית.',
      'לאחר תשלום ותזמון לא ניתן לשנות את רשימת הנמענים; ניתן לערוך את הנוסח עד לשליחתו בכפוף לאישור Meta.',
    ],
  },
  {
    title: '8. מידע ופרטיות',
    items: [
      'ביחס לרשימת הנמענים, הלקוח הוא ״בעל המאגר״ ו״השולט במידע״, וגמבוט פועלת כמעבדת מידע מטעמו לצורך ביצוע השירות בלבד. הלקוח אחראי לקיום חובות ההודעה, הגילוי והאבטחה כלפי הנמענים.',
      'הרשימה והנתונים נשמרים לצורך ביצוע השירות, תיעוד, אכיפת הסרות והגנה מפני תביעות, ויימחקו בתום תקופה סבירה מביצוע ההזמנה, למעט מידע שהדין או הגנה משפטית מחייבים לשמור.',
      'הלקוח מסכים כי גמבוט תתעד ותשמור ראיות לאישור הצהרותיו, לרבות מועד האישור, כתובת IP, פרטי הדפדפן, גרסת תנאים אלה והפרטים שמסר, וכי רישומים אלה יהוו ראיה קבילה בינו לבין גמבוט.',
      'פרטים נוספים במדיניות הפרטיות של גמבוט באתר.',
    ],
  },
  {
    title: '9. כללי',
    items: [
      'תנאים אלה חלים על שירות הדיוור החד פעמי, ובכל סתירה בינם לבין תנאי השימוש הכלליים של גמבוט לעניין שירות זה — יגברו תנאים אלה. השאר נשאר בתוקף.',
      'גמבוט רשאית לעדכן תנאים אלה מעת לעת; הגרסה שהייתה בתוקף במועד אישור ההזמנה היא שחלה על אותה הזמנה.',
      'הוראה שתימצא בלתי אכיפה, כולה או חלקה, לא תפגע בתוקפן של יתר ההוראות, והיא תוחלף בהוראה אכיפה הקרובה ביותר לכוונת הצדדים.',
      'על הסכם זה יחולו דיני מדינת ישראל בלבד, ולבתי המשפט המוסמכים בתל אביב-יפו תהיה סמכות שיפוט ייחודית וקנויה.',
      'יצירת קשר: info@gambot.co.il',
    ],
  },
];

const SECTIONS_EN = [
  {
    title: '1. The Nature of the Service — a Technology Tool Only',
    items: [
      `Gambot's One-Time Broadcast service (the "Service") is a technology tool only, which allows the Customer to upload a list of recipients, write a message and schedule its sending through the WhatsApp Business Platform infrastructure of Meta.`,
      `Gambot does not initiate the sending of messages, does not choose recipients, does not write, review, approve or supervise the content, and is not a party to the relationship between the Customer and the recipients. Every message is sent solely according to the data, instructions and content provided by the Customer, in the Customer's name and on its behalf.`,
      `Messages are sent from Gambot's WhatsApp number and not from the Customer's business number. Recipients' replies are not forwarded to the Customer unless configured otherwise, and the Customer is responsible for adding to the message a website or phone button through which recipients can contact it.`,
    ],
  },
  {
    title: "2. The Customer's Declarations and Undertakings",
    intro: 'By ticking the confirmation box and placing the order, the Customer declares, undertakes and confirms that:',
    items: [
      `Every single recipient on the list has given explicit, prior, written consent (including by electronic means) to receive marketing messages from the Customer, as stated in Section 30A of the Communications Law (Telecommunications and Broadcasting), 5742-1982 (the "Spam Law"), and this consent is documented in the Customer's possession and will be presented by it upon any demand. If the "existing customer" exception under the law applies to the list or to part of it, the Customer declares that all of its conditions are met.`,
      `The recipient list was collected, and continues to be kept and processed, lawfully, in accordance with the Protection of Privacy Law and any other law applicable to the Customer or to the recipients, including the data-protection, direct-marketing and anti-spam laws of every country to which the messages are sent (including the GDPR in the European Union, the TCPA in the United States, and similar laws).`,
      `The content of the message, the title, the buttons, the links and the media (image, video, document) are lawful, accurate, not misleading, do not infringe third-party rights (including copyright, trademark and privacy rights), and are owned by or licensed to the Customer.`,
      `The message and the use of the Service comply with the WhatsApp Business Messaging Policy, the WhatsApp Business Terms and the Meta Commerce Policy, as updated from time to time, and do not include prohibited content (including gambling, prohibited or restricted products or services, fraud, and offensive or sexual content).`,
      `Every removal request (including a reply of "הסר" - Hebrew for "Remove" - to the message) will be honored immediately, and the Customer will not send further messages to anyone who asked to be removed, whether through this Service or through any other channel. Gambot may keep a removal list and prevent sending to anyone who removed themselves.`,
      `The data the Customer provided (phone numbers, personal fields and order details) is correct and accurate, and the Customer is authorized to enter into this agreement and, in the case of a corporation, to bind it.`,
    ],
  },
  {
    title: "3. The Customer's Sole Responsibility",
    items: [
      `The Customer bears full, sole and absolute responsibility for the recipient list, the recipients' consents, the content of the messages, the very act of sending, its timing and every result of it, and for compliance with every law, agreement and policy that applies to them.`,
      `The Customer is aware that sending advertising material in violation of Section 30A of the Communications Law is an offense, that it may give rise to a civil cause of action, including compensation without proof of damage and a class action, and that any such liability, if it arises, will fall on the Customer alone.`,
      `The header of the message includes the notation "נשלח על ידי גמבוט עבור [שם העסק]" ("Sent by Gambot on behalf of [business name]") (fixed, cannot be removed; the business name can be edited), and the footer of the message includes the instruction "להסרה השב הסר" ("To be removed, reply הסר"); anyone who replies in this way is removed automatically from the mailing list. The Customer is responsible for ensuring that the message itself includes all the disclosures and instructions required by law, including a statement that it is an advertisement and a clear way to be removed from the list, to the extent the law requires this.`,
      `Gambot does not give legal advice, and the ready-made templates, recommendations, guidelines or automated checks in the Service are not to be regarded as advice or as a guarantee of the legality of the content or of the sending. Use of a ready-made template is the Customer's responsibility, and the Customer must review it and adapt it to its business.`,
    ],
  },
  {
    title: '4. Waiver of Claims and Indemnification',
    items: [
      `The Customer waives, finally, fully and irrevocably, any claim, demand and lawsuit of any kind against Gambot, its owner, managers, employees, agents and suppliers (including Meta and the infrastructure providers) (the "Released Parties"), in connection with the use of the Service, the sending of the messages or the failure to send them, and their results.`,
      `The Customer undertakes to indemnify and compensate the Released Parties, immediately upon first demand, for any damage, loss, expense, fine, sanction, compensation, charge or payment (including legal costs and reasonable attorney's fees) caused to them as a result of a claim, demand or proceeding by a recipient, an authority or any third party, relating to messages sent through the Service or to the breach of any declaration, undertaking or term of this agreement.`,
      `If a claim or demand is brought against Gambot in connection with messages sent for the Customer, Gambot may notify the Customer, and the Customer will step into its place as the litigant or bear the cost of its defense, at Gambot's choice, and will make available to it all the information and consents required for the defense.`,
      `The Customer agrees that Gambot may disclose to a competent authority, a recipient or a court, pursuant to an order or a legal requirement, the Customer's details, the order, the list and the declarations it provided.`,
    ],
  },
  {
    title: "5. Limitation of Gambot's Liability",
    items: [
      `The Service is provided "AS IS" and "AS AVAILABLE", without warranty of any kind, express or implied. Gambot does not guarantee the sending, delivery, reading or answering of any message, any response rate, or any business result.`,
      `Gambot is not responsible for delay, failure or non-delivery, including due to a number that is inactive or does not hold WhatsApp, blocking by the recipient, Meta's rate or quality limits, rejection or reclassification of a template by Meta, a change in Meta's policy, prices or terms, blocking or restriction of the sending number, communication faults, third-party providers or force majeure.`,
      `In any event, Gambot's total liability toward the Customer, if determined, on any cause of action, will not exceed the amount the Customer actually paid for the specific order giving rise to the cause of action, and Gambot will not bear any indirect, consequential or special damage, loss of profit, damage to reputation, or loss of customers.`,
      `Nothing in the foregoing derogates from liability that cannot be excluded by law.`,
    ],
  },
  {
    title: '6. Right to Refuse, Stop and Cancel',
    items: [
      `Gambot may, at its sole discretion and at any stage, refuse to accept an order, stop a sending, cancel an order, delete a template or block a customer, if it has a reasonable concern that the Service is being used contrary to the law, to this agreement or to Meta's policy, if complaints were received from recipients, if the quality of the number is harmed, or if Meta or any authority demanded it.`,
      `Cancellation or stoppage due to a breach, or a reasonable concern of a breach, by the Customer will not entitle it to a refund or compensation. A cancellation by Gambot that does not stem from the Customer (for example, a final rejection of a template that cannot be corrected) will entitle the Customer to a refund for the part that was not performed, as the exclusive remedy.`,
      `Rejection of a template by Meta will not be considered a breach by Gambot. Gambot will act, at its discretion, to help correct the wording and try again, at no additional charge.`,
    ],
  },
  {
    title: '7. Payment, Prices and Scheduling',
    items: [
      `The price is calculated according to the number of valid recipients and their destinations, and is shown before you pay: in shekels plus VAT for customers in Israel, in US dollars without VAT for customers abroad. Payment is made in advance, through secure payment processing, and a tax invoice/receipt is sent separately.`,
      `There is no refund for recipients to whom the message was not delivered for reasons beyond Gambot's control, including numbers that are inactive, blocked or not WhatsApp users, and the Meta charges derived from this.`,
      `The sending time is at least 25 hours after the order, in order for Meta to approve the template. The actual sending time may vary due to infrastructure limits.`,
      `After payment and scheduling, the recipient list cannot be changed; the wording can be edited until it is sent, subject to Meta's approval.`,
    ],
  },
  {
    title: '8. Information and Privacy',
    items: [
      `With respect to the recipient list, the Customer is the "database owner" and the "controller", and Gambot acts as a data processor on its behalf solely for the purpose of performing the Service. The Customer is responsible for meeting the notification, disclosure and security obligations toward the recipients.`,
      `The list and the data are kept for the purpose of performing the Service, documentation, enforcing removals and defense against claims, and will be deleted at the end of a reasonable period after the order is performed, except for information that the law or a legal defense requires to be kept.`,
      `The Customer agrees that Gambot will record and keep evidence of the confirmation of its declarations, including the time of confirmation, IP address, browser details, the version of these terms and the details it provided, and that these records will constitute admissible evidence between the Customer and Gambot.`,
      `Further details are in Gambot's Privacy Policy on the website.`,
    ],
  },
  {
    title: '9. General',
    items: [
      `These terms apply to the One-Time Broadcast service, and in any conflict between them and Gambot's general Terms of Use with respect to this Service, these terms prevail. The rest remains in effect.`,
      `Gambot may update these terms from time to time; the version that was in effect at the time the order was confirmed is the one that applies to that order.`,
      `A provision found to be unenforceable, in whole or in part, will not affect the validity of the other provisions, and will be replaced by an enforceable provision that is closest to the intention of the parties.`,
      `This agreement is governed by the laws of the State of Israel only, and the competent courts in Tel Aviv-Yafo will have exclusive and vested jurisdiction.`,
      `Contact: info@gambot.co.il`,
    ],
  },
];

const CONTENT = {
  he: {
    title: 'תנאי שימוש — שירות דיוור חד פעמי',
    subtitle: `גרסה ${TERMS_VERSION} · חלים על כל הזמנה שמבוצעת בעמוד הדיוור החד פעמי באתר gambot.co.il.`,
    notice: null,
    briefTitle: 'בקצרה',
    brief:
      'גמבוט היא כלי טכנולוגי בלבד. אתם בוחרים את הנמענים, מנסחים את ההודעה ושולחים אותה בשמכם. אתם מצהירים שלכל הנמענים ניתנה הסכמה מפורשת לקבל ממכם הודעות שיווקיות, ואתם נושאים בכל האחריות לרשימה, לתוכן ולשליחה, מוותרים על כל טענה כלפי גמבוט ומתחייבים לשפות אותה. הפרטים המלאים בהמשך.',
    sections: SECTIONS_HE,
  },
  en: {
    title: 'Terms of Use — One-Time Broadcast Service',
    subtitle: `Version ${TERMS_VERSION} · Applies to every order placed on the One-Time Broadcast page of gambot.co.il.`,
    notice: 'This is an English translation of the Hebrew terms of the One-Time Broadcast service. It is provided for convenience. If the two versions differ in any way, the Hebrew version prevails.',
    briefTitle: 'In Short',
    brief:
      'Gambot is a technology tool only. You choose the recipients, write the message and send it in your own name. You declare that every recipient has given explicit consent to receive marketing messages from you, and you bear all responsibility for the list, the content and the sending, waive any claim against Gambot and undertake to indemnify it. The full details follow.',
    sections: SECTIONS_EN,
  },
};

// Hebrew for a Hebrew site, English for every other language. `lang` pins the language (the forced-English address
// /one-time-broadcast-terms/en/); without it the page follows the language of the site.
const OneTimeBroadcastTerms = ({ lang }) => {
  const { currentLanguage } = useLanguage();
  const language = (lang || currentLanguage) === 'he' ? 'he' : 'en';
  const c = CONTENT[language];
  return (
    <LegalPage lang={language} doc="broadcast" title={c.title} subtitle={c.subtitle}>
      {c.notice && (
        <div className="TermOfUse-subsection">
          <p className="TermOfUse-paragraph">{c.notice}</p>
        </div>
      )}

      <div className="TermOfUse-subsection">
        <h3 className="TermOfUse-small-header">{c.briefTitle}</h3>
        <p className="TermOfUse-paragraph">{c.brief}</p>
      </div>

      {c.sections.map((s) => (
        <section key={s.title} className="TermOfUse-section">
          <h2 className="TermOfUse-subheader">{s.title}</h2>
          {s.intro && <p className="TermOfUse-paragraph">{s.intro}</p>}
          <ul className="TermOfUse-list">
            {s.items.map((t) => <li key={t} className="TermOfUse-list-item">{t}</li>)}
          </ul>
        </section>
      ))}
    </LegalPage>
  );
};

export default OneTimeBroadcastTerms;
