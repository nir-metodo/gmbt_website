import { MCP_FAQ_EN } from './mcpHub';
import { FROM_PRICE } from './enSite/content';
import { USD_PLANS } from './pricing/usdPlans';

/**
 * Centralized SEO metadata for all public pages.
 * Each key maps to a page route.
 */
export const PAGE_META = {
  home: {
    title: 'גמבוט | WhatsApp API ישראל – בוט לוואטסאפ, דיוור ואוטומציה',
    absoluteTitle: true, // brand already leads the title: skip the "%s | Gambot" template
    description: 'WhatsApp API ישראל מגמבוט, שותף Meta רשמי: WhatsApp Business API לעסקים ולסוכני AI — בוט לוואטסאפ, דיוור, אוטומציות וריבוי נציגים, וחיבור ב-MCP, REST API ו-Webhooks.',
    keywords: 'WhatsApp API ישראל, WhatsApp Business API, WhatsApp Cloud API, בוט לוואטסאפ, דיוור בוואטסאפ, אוטומציה בוואטסאפ, WhatsApp MCP, WhatsApp API for AI agents, גמבוט, Gambot',
    canonical: 'https://gambot.co.il/',
    og: { title: 'גמבוט | WhatsApp API ישראל – בוט לוואטסאפ, דיוור ואוטומציה', description: 'שותף Meta רשמי. WhatsApp Business API לעסקים ולסוכני AI: בוטים, דיוור, אוטומציות, ריבוי נציגים, MCP ו-REST API.' },
  },
  whatsappFlowsHe: {
    title: 'WhatsApp Flows בעברית: טפסים בתוך וואטסאפ | גמבוט',
    description: 'WhatsApp Flows לעסקים: טופס ליד, קביעת תור וסקר בתוך השיחה בוואטסאפ, שליחה מבוט, מאוטומציה או מה-API הרשמי.',
    keywords: 'WhatsApp Flows, טפסים בוואטסאפ, טופס לידים בוואטסאפ, קביעת תור בוואטסאפ',
    canonical: 'https://gambot.co.il/וואטסאפ-flows/',
  },
  aiAgentHe: {
    title: 'חיבור סוכן AI לוואטסאפ ב-API וב-MCP | גמבוט',
    description: 'איך מחברים את Claude, ChatGPT, Cursor או קוד משלכם לוואטסאפ: WhatsApp MCP Server ו-REST API על ה-WhatsApp Business API הרשמי, עם דוגמאות והוראות התקנה.',
    keywords: 'חיבור סוכן AI לוואטסאפ, WhatsApp MCP Server, WhatsApp API for AI Agents, שליחת וואטסאפ מ-Claude, WhatsApp API למפתחים',
    canonical: 'https://gambot.co.il/חיבור-סוכן-ai-לוואטסאפ/',
  },
  whatsappBot: {
    title: 'בוט וואטסאפ לעסק | בוט תפריטים ובוט AI ללא קוד | גמבוט',
    description: 'בוט וואטסאפ לעסק: בוט תפריטים, בוט AI וסוכן חכם — בונים בוט לוואטסאפ ללא קוד, עם ריבוי נציגים, CRM ושירות לקוחות 24/7. שותף Meta רשמי. ניסיון חינם חודש.',
    keywords: 'בוט וואטסאפ, בוט וואטסאפ לעסק, בוט לוואטסאפ, בוט לוואטסאפ לעסק, בוט לעסק בוואטסאפ, בוט תפריטים בוואטסאפ, בוט וואטסאפ ישראל, WhatsApp bot, אוטומציה וואטסאפ, workflow designer, בוט ללא קוד, Gambot',
    canonical: 'https://gambot.co.il/בוט-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/בוט-וואטסאפ/', en: 'https://gambot.app/bot-whatsapp/', 'x-default': 'https://gambot.app/bot-whatsapp/' },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Gambot - בוט וואטסאפ לעסק',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
      description: 'פלטפורמה ישראלית לבניית בוט לוואטסאפ ללא קוד עם Workflow Designer מתקדם',
    },
  },
  quotations: {
    title: 'הצעות מחיר בוואטסאפ | שליחה, מעקב וסגירה דיגיטלית | גמבוט',
    description: 'שלחו הצעות מחיר דיגיטליות ישירות בוואטסאפ, עקבו אחרי צפייה ואישור וסגרו עסקאות מהר יותר — הכול במערכת אחת עם CRM וריבוי נציגים.',
    keywords: 'הצעות מחיר בוואטסאפ, הצעת מחיר דיגיטלית, וואטסאפ CRM, גמבוט',
    canonical: 'https://gambot.co.il/הצעות-מחיר/',
  },
  digitalSignature: {
    title: 'חתימה דיגיטלית בוואטסאפ | חוזים ומסמכים לחתימה | גמבוט',
    description: 'שלחו מסמכים וחוזים לחתימה דיגיטלית ישירות בוואטסאפ — הלקוח חותם מהנייד תוך שניות, והמסמך החתום נשמר ב-CRM. מאובטח ומהיר.',
    keywords: 'חתימה דיגיטלית בוואטסאפ, חתימה על חוזה בוואטסאפ, מסמכים לחתימה, גמבוט',
    canonical: 'https://gambot.co.il/חתימה-דיגיטלית/',
  },
  whatsappBotGuide: {
    title: 'בוט לוואטסאפ לעסק — המדריך המלא 2026: סוגים, מחירים ומה השתנה ב-Meta',
    description: 'מדריך לבוט לוואטסאפ לעסק: בוט תפריטים או בוט AI, כמה זה עולה בישראל, מה השתנה בחיוב של Meta באוקטובר 2026 ומה לבדוק לפני שבוחרים ספק.',
    keywords: 'בוט לוואטסאפ לעסק, בוט לעסק בוואטסאפ, כמה עולה בוט וואטסאפ, בוט תפריטים, בוט AI לוואטסאפ, מדריך בוט וואטסאפ',
    canonical: 'https://gambot.co.il/מדריך-בוט-לוואטסאפ-לעסק/',
  },
  whatsappBusiness: {
    title: 'וואטסאפ עסקי: איך מתחברים ל-WhatsApp Business API | גמבוט',
    description: 'וואטסאפ עסקי לעסק שלך - WhatsApp Business API רשמי. ניהול לקוחות, קמפיינים, בוטים ואוטומציה. שותף מטא רשמי בישראל.',
    keywords: 'וואטסאפ עסקי, WhatsApp Business, WhatsApp Business API ישראל, מערכת וואטסאפ עסקי, WhatsApp CRM',
    canonical: 'https://gambot.co.il/וואטסאפ-עסקי/',
    hreflang: { he: 'https://gambot.co.il/וואטסאפ-עסקי/', en: 'https://gambot.app/whatsapp-business/', 'x-default': 'https://gambot.app/whatsapp-business/' },
  },
  whatsappMarketing: {
    title: 'שיווק בוואטסאפ | קמפיינים שיווקיים | גמבוט ישראל 2026',
    description: 'שיווק בוואטסאפ עם אחוזי פתיחה של 95%! שלחו קמפיינים ממוקדים, דיוור המוני וסגמנטציה חכמה. ניסיון חינם.',
    keywords: 'שיווק בוואטסאפ, קמפיינים וואטסאפ, דיוור בוואטסאפ, WhatsApp marketing ישראל, שיווק דיגיטלי',
    canonical: 'https://gambot.co.il/שיווק-בוואטסאפ/',
  },
  whatsappAutomation: {
    title: 'אוטומציה בוואטסאפ | Botomation - מערכת אוטומציה חכמה | גמבוט',
    description: 'אוטומציה בוואטסאפ מתקדמת ללא קוד. בנו תהליכים עסקיים אוטומטיים, אינטגרציות עם CRM, API ו-Google Sheets. 24/7.',
    keywords: 'אוטומציה בוואטסאפ, WhatsApp automation, botomation, אוטומציה עסקית, workflow וואטסאפ, ישראל',
    canonical: 'https://gambot.co.il/אוטומציה-בוואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/אוטומציה-בוואטסאפ/', en: 'https://gambot.app/whatsapp-automation/', 'x-default': 'https://gambot.app/whatsapp-automation/' },
  },
  whatsappChatbot: {
    title: 'צ׳אטבוט וואטסאפ | AI Chatbot לעסקים | גמבוט ישראל 2026',
    description: 'צ׳אטבוט לוואטסאפ מבוסס AI - מענה אוטומטי 24/7, ניהול לידים, שירות לקוחות חכם ואינטגרציות. ללא קוד. ניסיון חינם.',
    keywords: 'צאטבוט וואטסאפ, chatbot WhatsApp, בוט שיחה, AI chatbot ישראל, מענה אוטומטי וואטסאפ',
    canonical: 'https://gambot.co.il/צאטבוט-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/צאטבוט-וואטסאפ/', en: 'https://gambot.app/whatsapp-chatbot/', 'x-default': 'https://gambot.app/whatsapp-chatbot/' },
  },
  oneTimeBroadcast: {
    title: 'דיוור חד־פעמי בוואטסאפ — בלי מספר, בלי אימות מול Meta | החל מ־₪59',
    description: 'צריכים לשלוח הודעת וואטסאפ אחת לרשימה — למשל הזמנה לקבוצת וואטסאפ? מעלים אקסל, כותבים הודעה, משלמים ומתזמנים. בלי מספר ייעודי, בלי אימות עסק מול Meta ובלי מנוי. החל מ־₪59 לפני מע״מ.',
    keywords: 'דיוור חד פעמי, דיוור חד פעמי בוואטסאפ, שליחת הודעה חד פעמית בוואטסאפ, הזמנה לקבוצת וואטסאפ, דיוור וואטסאפ בלי מספר, דיוור וואטסאפ בלי אימות מטא, שליחת וואטסאפ לרשימה, one-time WhatsApp broadcast',
    canonical: 'https://gambot.co.il/%D7%93%D7%99%D7%95%D7%95%D7%A8-%D7%97%D7%93-%D7%A4%D7%A2%D7%9E%D7%99/',
    hreflang: {
      he: 'https://gambot.co.il/%D7%93%D7%99%D7%95%D7%95%D7%A8-%D7%97%D7%93-%D7%A4%D7%A2%D7%9E%D7%99/',
      en: 'https://gambot.app/one-time-whatsapp-broadcast/',
      'x-default': 'https://gambot.app/one-time-whatsapp-broadcast/',
    },
  },
  whatsappNewsletter: {
    // PRIMARY page for the generic/informational "דיוור בוואטסאפ" (what it is, legality, newsletter, vs email/SMS).
    // The product query "מערכת דיוור" belongs to /מערכת-דיוור-וואטסאפ/ and "קמפיינים" to /קמפיינים-בוואטסאפ/.
    title: 'דיוור בוואטסאפ — מה זה, איך עושים את זה חוקית ובלי חסימות | גמבוט',
    description: 'מדריך לדיוור בוואטסאפ: מה זה דיוור והודעות המוניות, איך שולחים ניוזלטר חוקי עם תבניות מאושרות Meta, הסכמה והסרה (opt-out), ומה ההבדל מאימייל ו-SMS. שותף Meta רשמי.',
    keywords: 'דיוור בוואטסאפ, מה זה דיוור בוואטסאפ, דיוור המוני בוואטסאפ, ניוזלטר וואטסאפ, הודעות המוניות בוואטסאפ, דיוור וואטסאפ חוקי, WhatsApp newsletter, bulk messaging',
    canonical: 'https://gambot.co.il/דיוור-בוואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/דיוור-בוואטסאפ/', en: 'https://gambot.app/whatsapp-newsletter/', 'x-default': 'https://gambot.app/whatsapp-newsletter/' },
  },
  whatsappCampaigns: {
    title: 'קמפיינים בוואטסאפ | ניהול קמפיינים שיווקיים | גמבוט 2026',
    description: 'קמפיינים בוואטסאפ עם סגמנטציה חכמה, תזמון אוטומטי ודוחות ביצועים. הגדילו מכירות עם אחוזי המרה גבוהים.',
    keywords: 'קמפיינים בוואטסאפ, WhatsApp campaigns, שיווק וואטסאפ, קמפיין SMS וואטסאפ, שליחת הודעות המוניות',
    canonical: 'https://gambot.co.il/קמפיינים-בוואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/קמפיינים-בוואטסאפ/', en: 'https://gambot.app/whatsapp-campaigns/', 'x-default': 'https://gambot.app/whatsapp-campaigns/' },
  },
  whatsappAiBot: {
    title: 'בוט AI לוואטסאפ | Gambot AI Agent | שיחות חכמות 24/7 | ישראל 2026',
    description: 'בוט AI לוואטסאפ מבוסס GPT-4 — מנהל שיחות טבעיות, שולח תמונות, סורק את האתר שלכם, מתאם פגישות ביומן ומשיג מטרות. הגדרה תוך 5 דקות, ללא קוד.',
    keywords: 'בוט AI לוואטסאפ, בוט AI וואטסאפ, chatbot AI וואטסאפ, gambot AI, סוכן AI וואטסאפ, GPT וואטסאפ, בוט חכם לעסקים',
    canonical: 'https://gambot.co.il/בוט-ai-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/בוט-ai-וואטסאפ/', en: 'https://gambot.app/whatsapp-ai-bot/', 'x-default': 'https://gambot.app/whatsapp-ai-bot/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot AI Agent — בוט AI לוואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/בוט-ai-וואטסאפ/',
          offers: { '@type': 'Offer', price: '287', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'בוט AI לוואטסאפ מבוסס GPT-4 שמנהל שיחות טבעיות, סורק אתרים, מתאם פגישות ומשיג מטרות עסקיות אוטומטית.',
          featureList: 'שיחות AI טבעיות, סריקת אתר אוטומטית, קביעת פגישות, שליחת מדיה, זיכרון שיחה, העברה לנציג',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'מה זה בוט AI לוואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'בוט AI לוואטסאפ הוא סוכן וירטואלי מבוסס בינה מלאכותית (GPT-4) שמנהל שיחות טבעיות עם לקוחות בוואטסאפ, 24/7, ללא התערבות אנושית.' } },
            { '@type': 'Question', name: 'כמה עולה בוט AI לוואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'Gambot AI כלול בחבילת Pro החל מ-359 ₪ לחודש. ניתן להתחיל ניסיון חינם של חודש ללא כרטיס אשראי.' } },
            { '@type': 'Question', name: 'כמה זמן לוקח להגדיר בוט AI לוואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'הגדרה בסיסית אורכת 5 דקות — מחברים את הוואטסאפ, לוחצים סרוק אתר וה-AI מוכן. הגדרות מתקדמות לוקחות כשעה.' } },
            { '@type': 'Question', name: 'האם בוט AI יכול לקבוע פגישות?', acceptedAnswer: { '@type': 'Answer', text: 'כן, Gambot AI קובע פגישות ישירות ב-Google Calendar ו-Outlook, ושולח סיכום AI עם פרטי הלקוח לאחר כל שיחה.' } },
          ],
        },
      ],
    },
  },
  aiLeadBot: {
    title: 'בוט לידים וואטסאפ | בוט AI לקביעת פגישות + סיכום AI | גמבוט 2026',
    description: 'בוט לידים AI לוואטסאפ — מנהל שיחת מכירה, קובע פגישה ביומן ושולח סיכום AI עם פרטי הלקוח. אוטומטי לחלוטין, 24/7.',
    keywords: 'בוט לידים וואטסאפ, AI lead bot, ניהול לידים, קביעת פגישות אוטומטית, סיכום AI, WhatsApp CRM',
    canonical: 'https://gambot.co.il/בוט-לידים-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/בוט-לידים-וואטסאפ/', en: 'https://gambot.app/whatsapp-ai-lead-bot/', 'x-default': 'https://gambot.app/whatsapp-ai-lead-bot/' },
  },
  whatsappAppointment: {
    title: 'זימון תורים וואטסאפ | הזמנות אוטומטיות | גמבוט ישראל 2026',
    description: 'זימון תורים אוטומטי בוואטסאפ - לוח שנה חכם, אישורים ותזכורות אוטומטיות. מושלם לקליניקות, ספרים ועסקי שירות.',
    keywords: 'זימון תורים וואטסאפ, הזמנות אוטומטיות, WhatsApp appointment, לוח שנה חכם, תזכורות אוטומטיות',
    canonical: 'https://gambot.co.il/זימון-תורים-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/זימון-תורים-וואטסאפ/', en: 'https://gambot.app/whatsapp-appointment-booking/', 'x-default': 'https://gambot.app/whatsapp-appointment-booking/' },
  },
  customerServiceBot: {
    title: 'בוט שירות לקוחות וואטסאפ | שירות 24/7 אוטומטי | גמבוט 2026',
    description: 'בוט שירות לקוחות לוואטסאפ - מענה מיידי 24/7, ניתוב שיחות חכם והעברה לנציג אנושי בעת הצורך. שפרו CSAT.',
    keywords: 'בוט שירות לקוחות וואטסאפ, customer service bot, WhatsApp support, שירות לקוחות אוטומטי',
    canonical: 'https://gambot.co.il/בוט-שירות-לקוחות-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/בוט-שירות-לקוחות-וואטסאפ/', en: 'https://gambot.app/whatsapp-customer-service-bot/', 'x-default': 'https://gambot.app/whatsapp-customer-service-bot/' },
  },
  salesBot: {
    title: 'בוט מכירות וואטסאפ | AI Sales Bot | גמבוט ישראל 2026',
    description: 'בוט מכירות AI לוואטסאפ - ניהול תהליך מכירה מלא, הצגת מוצרים, קבלת הזמנות ועיבוד תשלומים אוטומטית.',
    keywords: 'בוט מכירות וואטסאפ, sales bot WhatsApp, AI מכירות, e-commerce וואטסאפ, הזמנות אוטומטיות',
    canonical: 'https://gambot.co.il/בוט-מכירות-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/בוט-מכירות-וואטסאפ/', en: 'https://gambot.app/whatsapp-sales-bot/', 'x-default': 'https://gambot.app/whatsapp-sales-bot/' },
  },
  mediaManagement: {
    title: 'דוחות שיווק וואטסאפ | ניתוח לידים וקמפיינים אוטומטי | גמבוט 2026',
    description: 'דוחות שיווק שבועיים/חודשיים אוטומטיים לוואטסאפ. ניתוח לידים, ביצועי קמפיינים, ROI ונציגים — הכל בדוח אחד. ניסיון חינם.',
    keywords: 'דוחות שיווק וואטסאפ, WhatsApp marketing reports, ניתוח לידים, דוח לידים, ROI וואטסאפ, marketing analytics WhatsApp',
    canonical: 'https://gambot.co.il/ניהול-מדיה/',
    hreflang: { he: 'https://gambot.co.il/ניהול-מדיה/', en: 'https://gambot.app/whatsapp-marketing-reports/', 'x-default': 'https://gambot.app/whatsapp-marketing-reports/' },
  },
  marketingSystem: {
    title: 'ריבוי נציגים בוואטסאפ | מערכת התכתבות משותפת | גמבוט',
    description: 'מערכת התכתבות מרכזית לוואטסאפ — תיבת דואר משותפת, הקצאה לנציגים, תיוגים ומעקב. כל השיחות במקום אחד. ניסיון חינם.',
    keywords: 'מערכת התכתבות וואטסאפ, WhatsApp inbox, ניהול שיחות וואטסאפ, shared inbox, WhatsApp helpdesk, תיבת דואר נכנס וואטסאפ',
    canonical: 'https://gambot.co.il/מערכת-שיווק-בוואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/מערכת-שיווק-בוואטסאפ/', en: 'https://gambot.app/whatsapp-shared-inbox/', 'x-default': 'https://gambot.app/whatsapp-shared-inbox/' },
  },
  leadsManagement: {
    title: 'מערכת ניהול לידים | וואטסאפ אוטומטי לכל ליד | גמבוט 2026',
    description: 'מערכת ניהול לידים עם וואטסאפ אוטומטי — כל ליד מקבל תגובה תוך שניות. חיבור מפייסבוק, דפי נחיתה, CTWA ו-API. קנבן פייפליין, משימות, הצעות מחיר ודוחות. ניסיון חינם 30 יום.',
    keywords: 'מערכת ניהול לידים, ניהול לידים, ניהול לידים ישראל, lead management, לידים וואטסאפ, CRM לידים, ניהול לידים אוטומטי, פייפליין לידים, ניהול לידים מדף נחיתה, ניהול לידים פייסבוק',
    canonical: 'https://gambot.co.il/ניהול-לידים/',
    hreflang: { he: 'https://gambot.co.il/ניהול-לידים/', en: 'https://gambot.app/whatsapp-lead-management/', 'x-default': 'https://gambot.app/whatsapp-lead-management/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://gambot.co.il/#leads-software',
          name: 'Gambot — מערכת ניהול לידים',
          applicationCategory: 'BusinessApplication',
          applicationSubCategory: 'CRM',
          operatingSystem: 'Web, iOS, Android',
          url: 'https://gambot.co.il/ניהול-לידים/',
          inLanguage: 'he',
          description: 'מערכת ניהול לידים עם תגובה אוטומטית בוואטסאפ — לידים מכל מקור, קנבן ויזואלי, AI לסיווג לידים ודוחות המרה.',
          featureList: 'תגובה אוטומטית בוואטסאפ, קנבן פייפליין, ניהול משימות, הצעות מחיר, דוחות המרה, בוט AI לניהול לידים',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          author: { '@id': 'https://gambot.co.il/#organization' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'מה זה מערכת ניהול לידים?', acceptedAnswer: { '@type': 'Answer', text: 'מערכת ניהול לידים היא כלי שמרכז את כל הלידים הנכנסים ממקורות שונים (פייסבוק, דפי נחיתה, וואטסאפ), שולח תגובה אוטומטית, ומנהל את תהליך המכירה ב-CRM עד לסגירת עסקה.' } },
            { '@type': 'Question', name: 'כמה עולה מערכת ניהול לידים?', acceptedAnswer: { '@type': 'Answer', text: 'גמבוט מתחיל מ-₪179 לחודש עם ניסיון חינם 30 יום ללא כרטיס אשראי.' } },
            { '@type': 'Question', name: 'האם גמבוט שולח וואטסאפ אוטומטי לכל ליד?', acceptedAnswer: { '@type': 'Answer', text: 'כן. ברגע שליד נכנס מכל מקור (פייסבוק, דף נחיתה, CTWA), גמבוט שולח הודעת וואטסאפ אישית תוך שניות.' } },
          ],
        },
      ],
    },
  },
  landingPages: {
    title: 'דפי נחיתה לוואטסאפ | כל ליד → הודעה אוטומטית | גמבוט 2026',
    description: 'חברו כל דף נחיתה לגמבוט — כל שליחת טופס שולחת הודעת וואטסאפ אישית תוך שניות ונכנסת ל-CRM. עובד עם Wix, Webflow, WordPress ועוד. ניסיון חינם 30 יום.',
    keywords: 'דפי נחיתה לידים, דף נחיתה וואטסאפ, ניהול לידים מדפי נחיתה, landing page webhook, לידים מדף נחיתה, Wix לידים וואטסאפ, Webflow לידים, וואטסאפ אוטומטי מדף נחיתה',
    canonical: 'https://gambot.co.il/דפי-נחיתה-לידים/',
    hreflang: { he: 'https://gambot.co.il/דפי-נחיתה-לידים/', en: 'https://gambot.app/whatsapp-landing-page-leads/', 'x-default': 'https://gambot.app/whatsapp-landing-page-leads/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://gambot.co.il/#landing-pages-software',
          name: 'Gambot — חיבור דפי נחיתה לוואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          url: 'https://gambot.co.il/דפי-נחיתה-לידים/',
          inLanguage: 'he',
          description: 'חיבור דפי נחיתה (Wix, Webflow, WordPress) לגמבוט — כל ליד נכנס ל-CRM ומקבל תגובה אוטומטית בוואטסאפ תוך שניות.',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          author: { '@id': 'https://gambot.co.il/#organization' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'איך מחברים דף נחיתה לוואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'מוסיפים Webhook URL אחד בהגדרות הטופס בדף הנחיתה (Wix, Webflow, WordPress וכד\'). כל שליחה נכנסת לגמבוט ושולחת הודעת וואטסאפ אוטומטית תוך שניות.' } },
            { '@type': 'Question', name: 'האם עובד עם Wix?', acceptedAnswer: { '@type': 'Answer', text: 'כן. מחברים דרך Wix Automations → Webhook עם ה-URL של גמבוט. הגדרה של 5 דקות.' } },
            { '@type': 'Question', name: 'כמה זמן לוקח להגדיר?', acceptedAnswer: { '@type': 'Answer', text: 'חיבור בסיסי לוקח 5-10 דקות. אפשר לחבר כמה דפי נחיתה שרוצים, כל אחד עם Webhook ייעודי.' } },
          ],
        },
      ],
    },
  },
  crmHe: {
    title: 'CRM לעסקים | ניהול לידים · לקוחות · וואטסאפ | גמבוט 2026',
    description: 'מערכת CRM חכמה לעסקים — לידים מפייסבוק CTWA ודפי נחיתה, קנבן ויזואלי, ניהול לקוחות, התכתבות בוואטסאפ, משימות, הצעות מחיר עם חתימה דיגיטלית ודוחות. ניסיון חינם 30 יום.',
    keywords: 'CRM לעסקים, מערכת CRM ישראל, ניהול לידים, ניהול לקוחות, WhatsApp CRM, CRM וואטסאפ, גמבוט CRM, CRM קטן ובינוני, מערכת ניהול לקוחות, CRM עברית',
    canonical: 'https://gambot.co.il/crm-לעסקים/',
    hreflang: { he: 'https://gambot.co.il/crm-לעסקים/', en: 'https://gambot.app/crm-for-business/', 'x-default': 'https://gambot.app/crm-for-business/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://gambot.co.il/#crm-software',
          name: 'Gambot CRM',
          alternateName: 'גמבוט CRM',
          applicationCategory: 'BusinessApplication',
          applicationSubCategory: 'CRM',
          operatingSystem: 'Web, iOS, Android',
          url: 'https://gambot.co.il/crm-לעסקים/',
          inLanguage: 'he',
          description: 'מערכת CRM לניהול לקוחות ולידים עם ממשק וואטסאפ מובנה, קנבן ויזואלי, אוטומציות, חשבוניות ובוט AI.',
          featureList: 'ניהול לידים, קנבן ויזואלי, שדות דינמיים, CRM וואטסאפ, אוטומציות, משימות, הצעות מחיר, דוחות, בוט AI',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31', description: 'החל מ-₪179 לחודש. ניסיון חינם 30 יום ללא כרטיס אשראי.' },
          author: { '@id': 'https://gambot.co.il/#organization' },
          publisher: { '@id': 'https://gambot.co.il/#organization' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'מה זה CRM?', acceptedAnswer: { '@type': 'Answer', text: 'CRM (Customer Relationship Management) הוא מערכת לניהול לקוחות ולידים. גמבוט מציעה CRM מובנה עם ממשק וואטסאפ, קנבן ויזואלי, אוטומציות ובוט AI — הכל במקום אחד.' } },
            { '@type': 'Question', name: 'כמה עולה מערכת CRM?', acceptedAnswer: { '@type': 'Answer', text: 'גמבוט CRM מתחיל מ-₪179 לחודש עם ניסיון חינם 30 יום ללא כרטיס אשראי. אין עלויות הטמעה ואין חוזה מחייב.' } },
            { '@type': 'Question', name: 'האם גמבוט מתחבר לפייסבוק לידים?', acceptedAnswer: { '@type': 'Answer', text: 'כן, גמבוט מתחבר לפייסבוק CTWA (Click-to-WhatsApp), טפסי לידים בפייסבוק ודפי נחיתה. כל ליד נכנס אוטומטית ל-CRM ומקבל הודעת וואטסאפ אוטומטית.' } },
            { '@type': 'Question', name: 'מה ההבדל בין גמבוט CRM לבין CRM רגיל?', acceptedAnswer: { '@type': 'Answer', text: 'גמבוט CRM בנוי סביב וואטסאפ — כל שיחה, ליד ולקוח מנוהלים מתוך ממשק הוואטסאפ. זה מאפשר תקשורת מהירה, אוטומציות ובוט AI ישירות מה-CRM, ללא כלים נוספים.' } },
          ],
        },
      ],
    },
  },
  crmEn: {
    title: 'CRM for Business | Leads · WhatsApp · AI Bot | Gambot 2026',
    description: 'Smart CRM for businesses — leads from Facebook CTWA & landing pages, visual kanban, WhatsApp messaging, task management, digital-signature quotes, and advanced reports. 30-day free trial.',
    keywords: 'CRM for business, WhatsApp CRM, CRM Israel, lead management, customer management, Gambot CRM, small business CRM, CRM software',
    canonical: 'https://gambot.app/crm-for-business/',
    hreflang: { he: 'https://gambot.co.il/crm-לעסקים/', en: 'https://gambot.app/crm-for-business/', 'x-default': 'https://gambot.app/crm-for-business/' },
  },
  pricing: {
    title: 'כמה עולה WhatsApp API? מחירים ותוכניות בשקלים | גמבוט',
    description: 'מחירי WhatsApp API ישראל - תוכניות גמישות החל מ-₪179/חודש. כולל הגדרה, תמיכה ו-API מטא רשמי. נסו בחינם.',
    keywords: 'מחיר WhatsApp API ישראל, תמחור וואטסאפ עסקי, WhatsApp Business pricing, עלות API וואטסאפ',
    canonical: 'https://gambot.co.il/PriceList/',
  },
  blog: {
    title: 'בלוג וואטסאפ עסקי | מדריכים וטיפים | גמבוט ישראל',
    description: 'מדריכים, טיפים ועדכונים על WhatsApp Business API - כיצד להגדיל מכירות, לשפר שירות לקוחות ולנצל אוטומציה.',
    keywords: 'בלוג וואטסאפ, WhatsApp blog, מדריך WhatsApp API, טיפים וואטסאפ עסקי',
    canonical: 'https://gambot.co.il/blog/',
  },
  contact: {
    title: 'צור קשר | גמבוט - WhatsApp API ישראל',
    description: 'צור קשר עם גמבוט - שותף מטא רשמי. קבלו הדגמה חינמית, ייעוץ מקצועי ותמיכה בעברית. נשמח לעזור!',
    keywords: 'צור קשר גמבוט, WhatsApp API ייעוץ, הדגמה חינמית, תמיכה וואטסאפ',
    canonical: 'https://gambot.co.il/ContactUs/',
  },
  guide: {
    title: 'מדריך למשתמש | גמבוט - WhatsApp API',
    description: 'מדריכים מפורטים לשימוש בגמבוט - פתיחת חשבון, יצירת תבניות, ניהול קמפיינים, בוטים ואוטומציה. בעברית.',
    keywords: 'מדריך גמבוט, how to WhatsApp API, מדריך וואטסאפ עסקי, tutorials',
    canonical: 'https://gambot.co.il/guide/',
  },
  developers: {
    title: 'WhatsApp API — Gambot Developer API & REST Docs | תיעוד למפתחים 2026',
    description: 'Official Gambot WhatsApp Business API (REST) — send WhatsApp messages & templates, manage contacts, leads, cases, tasks, campaigns, forms, documents & e-signatures. Simple bearer-token auth, curl examples, and an MCP server for AI assistants (Claude, ChatGPT, Gemini). תיעוד ה-API הרשמי של גמבוט.',
    keywords: 'WhatsApp API, WhatsApp Business API, WhatsApp REST API, send WhatsApp message API, WhatsApp API Israel, WhatsApp API documentation, WhatsApp template API, WhatsApp API developer, Gambot API, גמבוט API, מדריך למפתח, REST API WhatsApp, שליחת הודעות API, WhatsApp MCP server, WhatsApp API for AI, WhatsApp API integration',
    canonical: 'https://gambot.co.il/developers/',
    hreflang: { he: 'https://gambot.co.il/developers/', en: 'https://gambot.co.il/developers/', 'x-default': 'https://gambot.co.il/developers/' },
    og: {
      locale: 'en_US',
      title: 'Gambot WhatsApp API — REST Developer Docs & MCP Server',
      description: 'Send WhatsApp messages, templates, campaigns, and manage CRM via a simple REST API. Bearer-token auth, curl examples, and an MCP server for AI assistants.',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebAPI',
          '@id': 'https://gambot.co.il/developers/#webapi',
          name: 'Gambot WhatsApp Business API',
          description: 'Official REST API to send WhatsApp messages and templates, and to manage contacts, leads, cases, tasks, campaigns, web forms, document templates and e-signatures on the Gambot WhatsApp Business API platform.',
          url: 'https://gambot.co.il/developers/',
          documentation: 'https://gambot.co.il/developers/',
          inLanguage: ['en', 'he'],
          termsOfService: 'https://gambot.co.il/TermOfUse/',
          provider: { '@id': 'https://gambot.co.il/#organization' },
          offers: { '@type': 'Offer', price: String(USD_PLANS[0].monthly), priceCurrency: 'USD', priceValidUntil: '2026-12-31' },
        },
        {
          '@type': 'APIReference',
          '@id': 'https://gambot.co.il/developers/#apireference',
          name: 'Gambot WhatsApp API Reference',
          headline: 'Gambot WhatsApp Business API — REST reference & developer guide',
          description: 'Complete REST API reference: authentication with a Gambot bearer token, endpoints for messages, WhatsApp templates, contacts, leads, cases, tasks, campaigns, forms, documents and e-signatures, with curl examples. Includes a Model Context Protocol (MCP) server so AI assistants like Claude, ChatGPT and Gemini can call Gambot directly.',
          url: 'https://gambot.co.il/developers/',
          inLanguage: 'en',
          programmingModel: 'REST',
          assemblyVersion: 'v1',
          about: { '@type': 'Thing', name: 'WhatsApp Business API' },
          author: { '@id': 'https://gambot.co.il/#organization' },
          publisher: { '@id': 'https://gambot.co.il/#organization' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'Does Gambot have a WhatsApp API?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Gambot provides an official REST WhatsApp Business API. You can send WhatsApp messages and templates, and manage contacts, leads, cases, tasks, campaigns, web forms, documents and e-signatures programmatically. See the docs at https://gambot.co.il/developers/.' } },
            { '@type': 'Question', name: 'How do I send a WhatsApp message via API?', acceptedAnswer: { '@type': 'Answer', text: 'Authenticate with your Gambot token (Authorization: Bearer gmbt_…) and POST to the /api/v1/messages endpoint with the recipient and message. Full curl examples are in the Gambot developer guide at https://gambot.co.il/developers/.' } },
            { '@type': 'Question', name: 'Is there a WhatsApp Business API for developers in Israel?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — Gambot is an Official Meta Partner in Israel offering a developer-friendly REST WhatsApp API, with Hebrew and English documentation, bearer-token authentication and ready-made curl examples.' } },
            { '@type': 'Question', name: 'Can AI assistants like Claude, ChatGPT or Gemini connect to WhatsApp through Gambot?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Gambot ships a Model Context Protocol (MCP) server that exposes the WhatsApp API as tools, so AI assistants such as Claude, ChatGPT and Gemini can send WhatsApp messages, create templates and manage CRM data directly. Details are in the developer docs.' } },
            { '@type': 'Question', name: 'How do I authenticate with the Gambot API?', acceptedAnswer: { '@type': 'Answer', text: 'Use your organization Gambot token as a bearer token (Authorization: Bearer gmbt_…), an X-Api-Key header, or an api_key query parameter. The organization is resolved automatically from the token — no extra organization parameter is needed.' } },
          ],
        },
      ],
    },
  },
  multiNumber: {
    title: 'ניהול כמה מספרי וואטסאפ | גמבוט - שליטה בכל המספרים ממקום אחד',
    description: 'חברו מספר מספרי וואטסאפ לחשבון אחד. נהלו צ\'אטים, קמפיינים, בוטים, לידים ודוחות ממקום אחד — עם פילטור לפי מספר ושליטה מלאה.',
    keywords: 'ניהול כמה מספרי וואטסאפ, מספרים מרובים וואטסאפ, WhatsApp multi number, ניהול מספרים במקביל, Gambot',
    canonical: 'https://gambot.co.il/multi-number-whatsapp/',
    og: { title: 'ניהול כמה מספרי וואטסאפ | גמבוט', description: 'כל המספרים. מקום אחד. שליטה מלאה — צ\'אטים, קמפיינים, בוטים ודוחות.' },
  },
  taskManagement: {
    title: 'ניהול משימות בוואטסאפ | צרו, שייכו ועקבו אחר משימות | גמבוט 2026',
    description: 'ניהול משימות בוואטסאפ — צרו משימות מתוך שיחות, שייכו לנציגים, הגדירו דדליינים ותזכורות. משולב עם CRM, לידים ופניות. ניסיון חינם.',
    keywords: 'ניהול משימות בוואטסאפ, משימות וואטסאפ, task management WhatsApp, ניהול משימות לעסקים, משימות CRM, ניהול צוות וואטסאפ',
    canonical: 'https://gambot.co.il/ניהול-משימות/',
    hreflang: { he: 'https://gambot.co.il/ניהול-משימות/', en: 'https://gambot.app/whatsapp-task-management/', 'x-default': 'https://gambot.app/whatsapp-task-management/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot — ניהול משימות בוואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/ניהול-משימות/',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'ניהול משימות ישירות מוואטסאפ — יצירה, שיוך לנציגים, דדליינים, תזכורות ואינטגרציה עם CRM.',
          featureList: 'יצירת משימות מהשיחה, שיוך לנציגים, תזכורות, סטטוסים דינמיים, חיבור ל-CRM, דוחות ביצועים',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'איך יוצרים משימה מתוך שיחת וואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'בממשק השיחה לוחצים "צור משימה" — המשימה נוצרת ומשויכת אוטומטית לאיש הקשר ולנציג.' } },
            { '@type': 'Question', name: 'האם יש תזכורות אוטומטיות למשימות?', acceptedAnswer: { '@type': 'Answer', text: 'כן! המערכת שולחת תזכורות בוואטסאפ או בממשק לפני תאריך היעד של כל משימה.' } },
            { '@type': 'Question', name: 'האם ניתן ליצור משימות אוטומטיות?', acceptedAnswer: { '@type': 'Answer', text: 'כן! ניתן להגדיר אוטומציה שיוצרת משימה אוטומטית בעקבות אירוע — ליד חדש, הודעה מלקוח ועוד.' } },
          ],
        },
      ],
    },
  },
  digitalInvoices: {
    title: 'חשבוניות דיגיטליות בוואטסאפ | מאושר רשות המסים | גמבוט 2026',
    description: 'חשבוניות דיגיטליות מאושרות רשות המסים — הפקת חשבוניות מס, קבלות וחשבוניות עסקה ישירות מגמבוט. שליחה בוואטסאפ, חיבור ל-CRM והצעות מחיר.',
    keywords: 'חשבוניות דיגיטליות, חשבוניות בוואטסאפ, מאושר רשות המסים, חשבונית מס דיגיטלית, חשבונית אונליין, הפקת חשבוניות, חשבוניות לעסקים',
    canonical: 'https://gambot.co.il/חשבוניות-דיגיטליות/',
    hreflang: { he: 'https://gambot.co.il/חשבוניות-דיגיטליות/', en: 'https://gambot.app/whatsapp-invoices/', 'x-default': 'https://gambot.app/whatsapp-invoices/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot — חשבוניות דיגיטליות מאושרות רשות המסים',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/חשבוניות-דיגיטליות/',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'מערכת חשבוניות דיגיטליות מאושרת רשות המסים — הפקה ושליחה בוואטסאפ, מחוברת ל-CRM, הצעות מחיר ומעקב תשלומים.',
          featureList: 'חשבוניות מאושרות רשות המסים, שליחה בוואטסאפ, המרת הצעות מחיר, מעקב תשלומים, דוחות כספיים, מספור אוטומטי',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'האם החשבוניות מאושרות רשות המסים?', acceptedAnswer: { '@type': 'Answer', text: 'כן! המערכת מאושרת לפי דרישות רשות המסים בישראל, כולל מספור רציף, חתימה דיגיטלית ודיווח.' } },
            { '@type': 'Question', name: 'האם ניתן לשלוח חשבונית בוואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'כן! החשבונית נשלחת כ-PDF ישירות לוואטסאפ של הלקוח בלחיצה אחת.' } },
            { '@type': 'Question', name: 'האם ניתן להמיר הצעת מחיר לחשבונית?', acceptedAnswer: { '@type': 'Answer', text: 'כן! ברגע שהלקוח מאשר הצעת מחיר, ניתן להפיק חשבונית בלחיצה אחת עם כל הפרטים.' } },
          ],
        },
      ],
    },
  },
  employeeTimeTracking: {
    title: 'דיווח שעות עובדים בוואטסאפ | כניסה/יציאה בהודעה | גמבוט 2026',
    description: 'דיווח שעות עובדים בוואטסאפ — כניסה/יציאה בהודעה, הפסקות, שעות נוספות, דוחות חודשיים וחיבור למערכת שכר. ללא אפליקציה נוספת.',
    keywords: 'דיווח שעות עובדים, דיווח שעות בוואטסאפ, שעון נוכחות וואטסאפ, מעקב שעות עובדים, דיווח נוכחות, שעות נוספות, דיווח שעות לעסקים',
    canonical: 'https://gambot.co.il/דיווח-שעות-עובדים/',
    hreflang: { he: 'https://gambot.co.il/דיווח-שעות-עובדים/', en: 'https://gambot.app/whatsapp-time-tracking/', 'x-default': 'https://gambot.app/whatsapp-time-tracking/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot — דיווח שעות עובדים בוואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/דיווח-שעות-עובדים/',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'דיווח שעות עובדים בוואטסאפ — כניסה/יציאה בהודעה, חישוב שעות נוספות, דוחות חודשיים וייצוא לשכר.',
          featureList: 'כניסה/יציאה בוואטסאפ, הפסקות, שעות נוספות, דוחות חודשיים, תזכורות דיווח, ייצוא לשכר',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'איך העובד מדווח שעות?', acceptedAnswer: { '@type': 'Answer', text: 'העובד שולח הודעה בוואטסאפ — "כניסה", "יציאה", "הפסקה" — והמערכת רושמת אוטומטית עם שעה מדויקת ומיקום.' } },
            { '@type': 'Question', name: 'האם המערכת מחשבת שעות נוספות?', acceptedAnswer: { '@type': 'Answer', text: 'כן — חישוב אוטומטי של שעות נוספות (125%, 150%) לפי חוק שעות עבודה ומנוחה בישראל.' } },
            { '@type': 'Question', name: 'האם ניתן לייצא דוח שעות לאקסל?', acceptedAnswer: { '@type': 'Answer', text: 'כן! בסוף כל חודש מופק דוח שעות מפורט לכל עובד — ניתן להוריד כ-Excel או PDF, או לחבר ישירות למערכת שכר.' } },
          ],
        },
      ],
    },
  },
  telephonyWhatsApp: {
    title: 'טלפוניה + וואטסאפ | שיחות, הקלטות וסיכום AI | גמבוט 2026',
    description: 'טלפוניה משולבת וואטסאפ — שיחות מהדפדפן, הקלטות, סיכום AI. שיחה לא נענתה? הודעת וואטסאפ אוטומטית. הכל מחובר ל-CRM.',
    keywords: 'טלפוניה וואטסאפ, טלפוניה + וואטסאפ, מערכת טלפון וואטסאפ, שיחות מהדפדפן, הקלטת שיחות, סיכום AI שיחה, VoIP וואטסאפ, טלפוניה לעסקים',
    canonical: 'https://gambot.co.il/טלפוניה-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/טלפוניה-וואטסאפ/', en: 'https://gambot.app/whatsapp-telephony/', 'x-default': 'https://gambot.app/whatsapp-telephony/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot — טלפוניה + וואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/טלפוניה-וואטסאפ/',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'מערכת טלפוניה משולבת וואטסאפ — שיחות מהדפדפן, הקלטות, סיכום AI, שיחה לא נענתה → הודעת וואטסאפ אוטומטית.',
          featureList: 'שיחות מהדפדפן, הקלטת שיחות, סיכום AI, שיחה לא נענתה → וואטסאפ, ניתוב שיחות, שיוך CRM',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'מה קורה כשלקוח מתקשר ולא עונים?', acceptedAnswer: { '@type': 'Answer', text: 'המערכת שולחת אוטומטית הודעת וואטסאפ ללקוח עם הצעה לעזרה, כך שאף ליד לא הולך לאיבוד.' } },
            { '@type': 'Question', name: 'האם כל השיחות מוקלטות?', acceptedAnswer: { '@type': 'Answer', text: 'כן! כל שיחה מוקלטת אוטומטית ונשמרת בענן, משויכת לאיש הקשר ב-CRM.' } },
            { '@type': 'Question', name: 'מה זה סיכום AI לשיחה?', acceptedAnswer: { '@type': 'Answer', text: 'לאחר כל שיחה, AI מנתח את ההקלטה ומייצר סיכום: נושא השיחה, מה סוכם, מה הצעד הבא — נשמר אוטומטית ב-CRM.' } },
          ],
        },
      ],
    },
  },
  about: {
    title: 'About Gambot | WhatsApp Business API Platform Israel | Nir Segas, Founder & CEO',
    description: 'Gambot (גמבוט) — Israel\'s leading WhatsApp Business API platform. Founded by Nir Segas. Official Meta Business Solution Provider. AI chatbots, automation, campaigns, CRM & WhatsApp marketing.',
    keywords: 'Gambot, gambot, about Gambot, Gambot WhatsApp, Gambot Israel, Nir Segas, ניר סגס, גמבוט, Gambot founder, Gambot CEO, WhatsApp API Israel, WhatsApp Business API platform',
    canonical: 'https://gambot.co.il/about/',
    hreflang: { he: 'https://gambot.co.il/about/', 'x-default': 'https://gambot.co.il/about/' },
    og: {
      title: 'About Gambot — Israel\'s #1 WhatsApp Business API Platform',
      description: 'Gambot — Founded by Nir Segas. Official Meta Partner. Leading WhatsApp API platform in Israel with AI bots, automation & CRM.',
    },
  },
  whatsappBroadcast: {
    // PRIMARY page for the product query "מערכת דיוור (בוואטסאפ/לוואטסאפ)". "קמפיינים בוואטסאפ" belongs to
    // /קמפיינים-בוואטסאפ/ and the generic/informational "דיוור בוואטסאפ" to /דיוור-בוואטסאפ/ — don't compete with them.
    title: 'מערכת דיוור בוואטסאפ | דיוור קבוע, חוזר ומתוזמן מהמספר העסקי | גמבוט 2026',
    description: 'מערכת דיוור לוואטסאפ מהמובילות בישראל — דיוור מאותו מספר עסקי, מאושר מטא. יוצרים תבניות, מדוורים לאקסל או אנשי קשר, מתזמנים דיוור קבוע (כל רביעי, כל 5 בחודש) וברכות חג עם AI. ניסיון חינם.',
    keywords: 'מערכת דיוור בוואטסאפ, מערכת דיוור לוואטסאפ, מערכת דיוור וואטסאפ, תוכנת דיוור וואטסאפ, דיוור מתוזמן וואטסאפ, דיוור קבוע בוואטסאפ, מערכת שיווק וואטסאפ, WhatsApp broadcast, WhatsApp broadcasting system, מורשה מטא, תבניות וואטסאפ, גמבוט',
    canonical: 'https://gambot.co.il/מערכת-דיוור-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/מערכת-דיוור-וואטסאפ/', en: 'https://gambot.app/whatsapp-broadcast/', 'x-default': 'https://gambot.app/whatsapp-broadcast/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot — מערכת דיוור בוואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/מערכת-דיוור-וואטסאפ/',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'מערכת דיוור ושיווק בוואטסאפ מאותו מספר עסקי, מאושר מטא — יצירת תבניות, דיוור לאקסל/אנשי קשר, תזמון וברכות חג עם AI.',
          featureList: 'דיוור מאותו מספר, מורשה מטא, יצירת תבניות, דיוור לאקסל, תזמון קמפיינים, ברכות חג AI, דוחות פתיחה',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'האם דיוור בוואטסאפ חוקי?', acceptedAnswer: { '@type': 'Answer', text: 'כן, כל עוד מדוורים ללקוחות שהסכימו לקבל הודעות (opt-in) ומאפשרים הסרה. גמבוט הוא ערוץ רשמי של Meta.' } },
            { '@type': 'Question', name: 'מדוורים מאיזה מספר?', acceptedAnswer: { '@type': 'Answer', text: 'מאותו מספר הוואטסאפ העסקי שלכם שהלקוחות כבר מכירים — לא ממספר זר.' } },
            { '@type': 'Question', name: 'אפשר לתזמן דיוור קבוע?', acceptedAnswer: { '@type': 'Answer', text: 'כן, אפשר להגדיר דיוור חוזר — למשל כל יום רביעי או כל 5 בחודש — והמערכת שולחת אוטומטית.' } },
          ],
        },
      ],
    },
  },
  // Guide/landing for "דיוור קבוע / חוזר / מתוזמן בוואטסאפ" (content: SOLUTIONS.whatsappRecurringBroadcast).
  // FAQPage JSON-LD is emitted by LandingPageContent from the visible FAQ; this adds HowTo + Breadcrumb.
  recurringBroadcast: {
    title: 'דיוור קבוע בוואטסאפ — דיוור חוזר ומתוזמן כל שבוע או כל חודש | גמבוט',
    description: 'איך מגדירים דיוור קבוע בוואטסאפ: דיוור חוזר כל יום רביעי או כל 5 בחודש, עם דילוג אוטומטי על שבתות וחגים, תנאי סיום ודוח אחרי כל שליחה. דוגמאות: קצבייה, רואה חשבון, חדר כושר. חודש ניסיון חינם.',
    keywords: 'דיוור קבוע בוואטסאפ, דיוור חוזר בוואטסאפ, דיוור מתוזמן בוואטסאפ, תזמון הודעות וואטסאפ, שליחת הודעות וואטסאפ אוטומטית כל שבוע, תזכורת חודשית בוואטסאפ ללקוחות, דיוור וואטסאפ כל חודש, recurring WhatsApp broadcast, scheduled WhatsApp broadcast',
    canonical: 'https://gambot.co.il/דיוור-קבוע-בוואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/דיוור-קבוע-בוואטסאפ/', en: 'https://gambot.app/recurring-whatsapp-broadcast/', 'x-default': 'https://gambot.app/recurring-whatsapp-broadcast/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'HowTo',
          name: 'איך מגדירים דיוור קבוע (חוזר) בוואטסאפ',
          inLanguage: 'he',
          step: [
            { '@type': 'HowToStep', position: 1, name: 'יוצרים תבנית מאושרת', text: 'בונים תבנית וואטסאפ במערכת ושולחים לאישור Meta — פעם אחת בלבד.' },
            { '@type': 'HowToStep', position: 2, name: 'בוחרים קהל', text: 'מעלים אקסל או בוחרים אנשי קשר ורשימות — רק למי שהסכים לקבל הודעות.' },
            { '@type': 'HowToStep', position: 3, name: 'מגדירים תזמון חוזר', text: 'בוחרים טריגר "מתוזמן" ואז חזרה שבועית, חודשית או לפי מרווח, שעה ותנאי סיום, ואם צריך טיפול בשבתות וחגים.' },
            { '@type': 'HowToStep', position: 4, name: 'מתבוננים ומשפרים', text: 'מקבלים דוח אחרי כל שליחה ומעדכנים את התבנית — התזמון ממשיך לרוץ.' },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Gambot', item: 'https://gambot.co.il/' },
            { '@type': 'ListItem', position: 2, name: 'מערכת דיוור בוואטסאפ', item: 'https://gambot.co.il/מערכת-דיוור-וואטסאפ/' },
            { '@type': 'ListItem', position: 3, name: 'דיוור קבוע בוואטסאפ', item: 'https://gambot.co.il/דיוור-קבוע-בוואטסאפ/' },
          ],
        },
      ],
    },
  },
  whatsappAutomationPro: {
    title: 'איך מייצרים אוטומציה בוואטסאפ | הדרך המהירה ביותר | גמבוט',
    description: 'מדריך: איך מייצרים אוטומציה בוואטסאפ בדרך המהירה ביותר — אישור הזמנה, תזכורות, פולואפים ובקשות ביקורת. אינטגרציית Webhook ו-HTTP Request ותזמון תהליכים. חודש ניסיון חינם.',
    keywords: 'איך מייצרים אוטומציה בוואטסאפ, איך ליצור אוטומציה בוואטסאפ, אוטומציה בוואטסאפ, מערכת אוטומציה בוואטסאפ, WhatsApp automation, botomation, אוטומציה עסקית, webhook וואטסאפ, HTTP request וואטסאפ, אישור הזמנה אוטומטי, תזכורות וואטסאפ, גמבוט',
    canonical: 'https://gambot.co.il/מערכת-אוטומציה-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/מערכת-אוטומציה-וואטסאפ/', en: 'https://gambot.app/whatsapp-automation-guide/', 'x-default': 'https://gambot.app/whatsapp-automation-guide/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot — מערכת אוטומציה בוואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/מערכת-אוטומציה-וואטסאפ/',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'מערכת אוטומציה בוואטסאפ לתהליכים כמו אישור הזמנה, תזכורות, פולואפים ובקשות ביקורת — עם אינטגרציית Webhook ו-HTTP Request ותזמון.',
          featureList: 'אישור הזמנה אוטומטי, תזכורות, פולואפים, בקשות ביקורת גוגל, Webhook, HTTP Request, תזמון תהליכים, שליחה ממקור חיצוני',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'איך מייצרים אוטומציה בוואטסאפ וכמה מהר?', acceptedAnswer: { '@type': 'Answer', text: 'בונים את הזרימה חזותית ומחברים מקור חיצוני בכמה דקות ע"י העתקת כתובת Webhook. אפשר להתחיל עוד היום עם חודש ניסיון חינם.' } },
            { '@type': 'Question', name: 'מה זה אוטומציה בוואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'תהליך שמופעל אוטומטית לפי טריגר — הזמנה, ליד, הודעה או אירוע חיצוני — ומבצע פעולות בוואטסאפ ללא מגע יד.' } },
            { '@type': 'Question', name: 'איך מתחברים למערכת חיצונית?', acceptedAnswer: { '@type': 'Answer', text: 'דרך Webhook (קבלת מידע פנימה) ו-HTTP Request (שליחת מידע החוצה) למערכות שלכם כמו CRM, חנות או ERP.' } },
            { '@type': 'Question', name: 'אפשר לתזמן תהליכים?', acceptedAnswer: { '@type': 'Answer', text: 'כן, אפשר לתזמן תהליכים לשעה/תאריך, להגדיר השהיות בין שלבים ולהריץ פולואפים אחרי זמן מוגדר.' } },
          ],
        },
      ],
    },
  },
  whatsappBotBuilder: {
    title: 'איך ליצור בוט תפריטים בוואטסאפ ברבע שעה | ללא קוד | גמבוט',
    description: 'מדריך: איך ליצור בוט תפריטים בוואטסאפ ברבע שעה, ללא קוד — בגרירה ושחרור. כולל פתיחת חשבון ואימות מטא (כחצי שעה מקצה לקצה). בוט על הטלפון (Coexistence), תזכורות ודוחות. חודש ניסיון חינם.',
    keywords: 'איך ליצור בוט בוואטסאפ, איך ליצור בוט תפריטים בוואטסאפ, איך לבנות בוט וואטסאפ, בוט תפריטים בוואטסאפ, יצירת בוטים בוואטסאפ, בניית בוט וואטסאפ, בוט וואטסאפ, כלי יצירת בוטים, תכנון בוטים, drag and drop bot, בוט AI וואטסאפ, coexistence וואטסאפ, WhatsApp bot builder, גמבוט',
    canonical: 'https://gambot.co.il/יצירת-בוטים-וואטסאפ/',
    hreflang: { he: 'https://gambot.co.il/יצירת-בוטים-וואטסאפ/', en: 'https://gambot.app/whatsapp-bot-builder/', 'x-default': 'https://gambot.app/whatsapp-bot-builder/' },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Gambot — כלי יצירת בוטים בוואטסאפ',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'he',
          url: 'https://gambot.co.il/יצירת-בוטים-וואטסאפ/',
          offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
          description: 'כלי יצירת בוטים בוואטסאפ בגרירה ושחרור — בוט תפריטים ו-AI, Coexistence, תזכורות, דוחות מתקדמים ועבודה משותפת אדם-בוט.',
          featureList: 'תכנון גרור ושחרר, Coexistence, בוט תפריטים, בוט AI, תזכורות, דוחות מתקדמים, עבודה משותפת אדם-בוט',
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'כמה זמן לוקח ליצור בוט תפריטים בוואטסאפ?', acceptedAnswer: { '@type': 'Answer', text: 'בניית בוט תפריטים בסיסי לוקחת כרבע שעה בבונה החזותי. כולל פתיחת חשבון ואימות מטא — כחצי שעה מקצה לקצה. אפשר להתחיל עם חודש ניסיון חינם.' } },
            { '@type': 'Question', name: 'צריך ידע בתכנות לבנות בוט?', acceptedAnswer: { '@type': 'Answer', text: 'לא, תכנון הבוטים בגרירה ושחרור — גוררים בלוקים, מחברים זרימות ומגדירים תנאים חזותית, בלי קוד.' } },
            { '@type': 'Question', name: 'מה זה Coexistence?', acceptedAnswer: { '@type': 'Answer', text: 'מצב שבו הבוט פועל על אותו מספר שבו אתם ממשיכים להשתמש בוואטסאפ ביזנס הרגיל — הבוט והשימוש הידני חיים יחד.' } },
            { '@type': 'Question', name: 'מה ההבדל בין בוט תפריטים לבוט AI?', acceptedAnswer: { '@type': 'Answer', text: 'בוט תפריטים מנתב לפי כפתורים ובחירות; בוט AI מנהל שיחה טבעית ומבין כוונות. אפשר לשלב את שניהם.' } },
          ],
        },
      ],
    },
  },
  whatsappMcp: {
    title: 'WhatsApp Business MCP Server for AI Agents | Gambot',
    description: 'WhatsApp Business MCP server for AI agents. Connect Claude, ChatGPT & Cursor to the official WhatsApp Business API — not WhatsApp Web. Start: npx -y gambot-mcp',
    keywords: 'WhatsApp MCP, WhatsApp MCP server, WhatsApp Business MCP, WhatsApp Business MCP server, WhatsApp API MCP, WhatsApp MCP for AI agents, WhatsApp MCP for Claude, WhatsApp MCP for ChatGPT, WhatsApp MCP for Cursor, WhatsApp API for AI agents, official WhatsApp Business API MCP, Gambot MCP',
    canonical: 'https://gambot.app/whatsapp-mcp/',
    hreflang: { en: 'https://gambot.app/whatsapp-mcp/', 'x-default': 'https://gambot.app/whatsapp-mcp/' },
    og: {
      locale: 'en_US',
      title: 'Gambot — WhatsApp Business MCP for AI Agents',
      description: 'Connect Claude, ChatGPT, Cursor and other AI agents to the official WhatsApp Business API. Not WhatsApp Web. Install with: npx -y gambot-mcp',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://gambot.app/whatsapp-mcp/#software',
          name: 'Gambot — WhatsApp Business MCP for AI Agents',
          alternateName: ['Gambot WhatsApp MCP Server', 'WhatsApp Business MCP Server', 'gambot-mcp'],
          sameAs: ['https://github.com/gambot-ai/gambot-mcp', 'https://www.npmjs.com/package/gambot-mcp'],
          installUrl: 'https://www.npmjs.com/package/gambot-mcp',
          applicationCategory: 'DeveloperApplication',
          applicationSubCategory: 'MCP Server',
          operatingSystem: 'Windows, macOS, Linux (Node.js 18+)',
          url: 'https://gambot.app/whatsapp-mcp/',
          downloadUrl: 'https://www.npmjs.com/package/gambot-mcp',
          softwareVersion: '1.0.0',
          inLanguage: 'en',
          description: 'A WhatsApp Business MCP server that connects AI agents — Claude, ChatGPT, Cursor, Gemini and other MCP clients — to the official WhatsApp Business API (not WhatsApp Web). Send WhatsApp messages and templates, run campaigns, and manage contacts, leads, cases, tasks, quotes, invoices, forms, e-signatures and users. Install: npx -y gambot-mcp.',
          featureList: 'Send WhatsApp messages, Send WhatsApp templates, Run & schedule campaigns, Manage contacts & leads, CRM (cases, tasks), Quotes & invoices, Web forms & e-signatures, Onboarding & payments',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: `Open-source MCP server (MIT). Self-serve: the AI agent can create a free-trial Gambot account; paid plans from ${FROM_PRICE}/month.` },
          author: { '@id': 'https://gambot.co.il/#organization' },
          publisher: { '@id': 'https://gambot.co.il/#organization' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: MCP_FAQ_EN.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Gambot', item: 'https://gambot.co.il/' },
            { '@type': 'ListItem', position: 2, name: 'Developers', item: 'https://gambot.co.il/developers/' },
            { '@type': 'ListItem', position: 3, name: 'WhatsApp MCP Server', item: 'https://gambot.app/whatsapp-mcp/' },
          ],
        },
      ],
    },
  },
};

/**
 * Build Next.js metadata object for a page
 */
export function buildMetadata(pageKey, overrides = {}) {
  const meta = PAGE_META[pageKey] || {};
  const fullTitle = overrides.title || meta.title || PAGE_META.home.title;
  const description = overrides.description || meta.description || PAGE_META.home.description;
  const canonical = overrides.canonical || meta.canonical || 'https://gambot.co.il';
  const keywords = overrides.keywords || meta.keywords || '';
  // The root layout title template appends " | Gambot"; drop a trailing brand from the page title so the
  // rendered <title> doesn't read "… | Gambot | Gambot". OG/Twitter keep the full title.
  const title = meta.absoluteTitle
    ? { absolute: fullTitle }
    : fullTitle.replace(/\s*[|\-–—]\s*(Gambot|גמבוט)\s*$/i, '');

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: meta.hreflang || {},
    },
    openGraph: {
      title: meta.og?.title || fullTitle,
      description: meta.og?.description || description,
      url: canonical,
      siteName: 'Gambot',
      // Hebrew (Israel) is the default; global English pages (MCP / developers) opt in via og.locale.
      locale: meta.og?.locale || 'he_IL',
      type: 'website',
      images: [{ url: 'https://gambot.co.il/og-image.jpg', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['https://gambot.co.il/og-image.jpg'],
    },
    ...overrides,
    // Must come after the overrides spread so the brand-stripped title wins over a raw overrides.title.
    title,
  };
}
