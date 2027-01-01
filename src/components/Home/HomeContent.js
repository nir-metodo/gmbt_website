'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import LeadForm from '@/components/LeadForm/LeadForm';
import SocialProof from '@/components/SocialProof/SocialProof';
import styles from '@/app/page.module.css';

const DATA = {
  he: {
    badge: '🏆 שותף מטא רשמי לישראל',
    heroTitle: ['פלטפורמת ', 'WhatsApp Business API', ' לעסקים ולסוכני AI'],
    heroDesc: 'WhatsApp API בישראל מגמבוט (Gambot), שותף Meta רשמי: בוט לוואטסאפ, דיוור ותפוצה, אוטומציות וריבוי נציגים לעסקים — ו-MCP, REST API ו-Webhooks לסוכני AI ולמפתחים. ממשק ותמיכה בעברית.',
    heroChannelsLabel: 'כל ערוצי התקשורת שהעסק צריך — במקום אחד, ובוט AI בכל אחד מהם:',
    heroChannels: [
      { icon: '💬', label: 'וואטסאפ' },
      { icon: '📞', label: 'טלפון' },
      { icon: '📘', label: 'Facebook' },
      { icon: '📸', label: 'Instagram' },
      { icon: '✉️', label: 'מייל' },
      { icon: '🌐', label: 'צ׳אט באתר' },
    ],
    ctaPrimary: '🚀 התחילו ניסיון חינם — חודש',
    ctaSecondary: '📞 הזמינו הדגמה',
    stats: [
      { value: '95%', label: 'אחוזי פתיחה להודעות' },
      { value: '24/7', label: 'מענה אוטומטי ללקוחות' },
      { value: '80%', label: 'חיסכון בזמן שירות' },
      { value: 'API + MCP', label: 'לעסקים, למפתחים ולסוכני AI' },
    ],
    solutionsTitle: 'פתרונות WhatsApp',
    solutionsDesc: 'כל הפתרונות בנויים על WhatsApp Business API הרשמי של Meta',
    solutions: [
      { href: '/וואטסאפ-עסקי', icon: '✅', title: "WhatsApp Business API", desc: "חיבור המספר העסקי ל-API הרשמי של Meta" },
      { href: 'https://gambot.app/whatsapp-cloud-api/', icon: '☁️', title: "WhatsApp Cloud API", desc: "העבודה מול ה-Cloud API של Meta דרך גמבוט (עמוד באנגלית)" },
      { href: '/בוט-וואטסאפ', icon: '🤖', title: "בוט לוואטסאפ לעסק", desc: "בוט תפריטים בעורך גרפי, ללא קוד" },
      { href: '/בוט-ai-וואטסאפ', icon: '🧠', title: "בוט AI לוואטסאפ", desc: "בוט שעונה לפי מאגר הידע של העסק ומעביר לנציג" },
      { href: '/דיוור-בוואטסאפ', icon: '📨', title: "דיוור ותפוצה", desc: "הודעות תבנית מאושרות לרשימות תפוצה, עם תזמון וסינון קהל" },
      { href: '/שיווק-בוואטסאפ', icon: '📈', title: "שיווק וקמפיינים", desc: "קמפיינים ממוקדים ומעקב אחרי תוצאות" },
      { href: '/אוטומציה-בוואטסאפ', icon: '⚙️', title: "אוטומציות והודעות אוטומטיות", desc: "תהליכים אוטומטיים עם API, CRM ו-Google Sheets" },
      { href: '/מערכת-שיווק-בוואטסאפ', icon: '👥', title: "ריבוי נציגים", desc: "כמה נציגים על מספר אחד, בתיבת שיחות משותפת" },
      { href: '/guide/whatsapp-coexistence', icon: '🔁', title: "Coexistence", desc: "אותו מספר באפליקציית WhatsApp Business וב-API במקביל" },
      { href: '/זימון-תורים-וואטסאפ', icon: '📅', title: "זימון תורים", desc: "קביעת תורים, אישורים ותזכורות בוואטסאפ" },
      { href: '/בוט-שירות-לקוחות-וואטסאפ', icon: '🎧', title: "שירות לקוחות", desc: "מענה 24/7 וניתוב לנציג המתאים" },
      { href: '/בוט-לידים-וואטסאפ', icon: '🎯', title: "בוט לידים AI", desc: "סינון לידים אוטומטי ושיוך לנציג" },
    ],
    toolsTitle: 'כלים משלימים באותה מערכת',
    toolsDesc: 'CRM, משימות, מסמכים וטלפוניה — לצד השיחות בוואטסאפ',
    tools: [
      { href: '/וואטסאפ-crm', icon: '🗂️', title: "CRM", desc: "אנשי קשר, תגיות והיסטוריית שיחות" },
      { href: '/ניהול-לידים', icon: '📊', title: "ניהול לידים", desc: "מעקב אחרי לידים וסטטוסים" },
      { href: '/ניהול-משימות', icon: '📋', title: "משימות", desc: "שיוך משימות לנציגים ותזכורות" },
      { href: '/הצעות-מחיר', icon: '💰', title: "הצעות מחיר", desc: "יצירה ושליחה של הצעות מחיר בוואטסאפ" },
      { href: '/חשבוניות-דיגיטליות', icon: '🧾', title: "חשבוניות דיגיטליות", desc: "הפקת חשבוניות מס ושליחה ללקוח" },
      { href: '/חתימה-דיגיטלית', icon: '✍️', title: "חתימה דיגיטלית", desc: "חתימה על מסמכים מהנייד" },
      { href: '/טלפוניה-וואטסאפ', icon: '📞', title: "טלפוניה ובוט קולי", desc: "שיחות נכנסות ויוצאות, הקלטות וסיכום AI" },
      { href: '/ניהול-מדיה', icon: '🗄️', title: "ניהול מדיה", desc: "קבצים ומדיה במקום אחד" },
      { href: '/דיווח-שעות-עובדים', icon: '⏱️', title: "דיווח שעות", desc: "כניסה ויציאה של עובדים בוואטסאפ" },
    ],
    tracks: {"title":"שני מסלולים לעבוד עם WhatsApp API","items":[{"icon":"🏢","title":"לעסקים","desc":"מערכת וואטסאפ מוכנה, בלי לכתוב קוד:","points":["בוט תפריטים ובוט AI","דיוור ותפוצה","אוטומציות והודעות אוטומטיות","ריבוי נציגים על מספר אחד"],"links":[["/OnboardingProcess/","פתחו חשבון וחברו מספר"],["/וואטסאפ-עסקי/","איך מתחברים ל-API"],["/PriceList/","מחירים בשקלים"]]},{"icon":"🧑‍💻","title":"לסוכני AI ומפתחים","desc":"חיבור WhatsApp לסוכן או למוצר שלכם, על ה-API הרשמי:","points":["MCP Server: https://mcp.gambot.co.il/mcp","חבילת npm: npx -y gambot-mcp","REST API: https://api.gambot.co.il/api/v1","Webhooks להודעות נכנסות וסטטוסים"],"links":[["/חיבור-סוכן-ai-לוואטסאפ/","הוראות חיבור לסוכן AI"],["/developers/","תיעוד REST API ו-Webhooks"],["https://gambot.app/whatsapp-mcp/","WhatsApp MCP Server (English)"]]}]},
    channelsTitle: '🧩 בוט AI בכל ערוץ — וואטסאפ, טלפון, פייסבוק, אינסטגרם ועוד, באותה תיבה',
    channelsDesc: 'אותו בוט, אותו מאגר ידע, אותו CRM ואותן אוטומציות — בכל ערוצי התקשורת שהעסק צריך, במקום אחד',
    channels: [
      { icon: '💬', title: 'וואטסאפ', desc: 'בוט תפריטים ובוט AI, דיוור, CRM וריבוי נציגים על ה-API הרשמי של Meta.', main: true, href: '/וואטסאפ-עסקי' },
      { icon: '📞', title: 'בוט AI בטלפון', desc: 'בוט שעונה לשיחות נכנסות בקול טבעי בעברית, לפי מאגר הידע של העסק, ומעביר לנציג כשצריך. בנוסף: שיחות יוצאות, הקלטות, סיכום AI ושיוך אוטומטי ללקוח.', href: '/טלפוניה-וואטסאפ' },
      { icon: '📘', title: 'בוט AI ב-Facebook', desc: 'הבוט עונה להודעות ב-Messenger ולתגובות בפוסטים של הדף — עם כפתורים ואוטומציות, בתיבה אחת עם שאר הערוצים. זמין מחבילת Pro.' },
      { icon: '📸', title: 'בוט AI ב-Instagram', desc: 'הבוט עונה להודעות פרטיות ולתגובות בפוסטים באינסטגרם, ומעביר לנציג כשצריך. זמין מחבילת Pro.' },
      { icon: '✉️', title: 'מייל ו-SMS', desc: 'דיוור במייל, הודעות SMS וקודי אימות מאותה מערכת, כשהלקוח לא בוואטסאפ.' },
      { icon: '🌐', title: 'צ׳אט בוט באתר', desc: 'ווידג׳ט עם תפריטים ו-AI שמעביר את השיחה לנציג, והיא ממשיכה בתיבה המשותפת.' },
    ],
    whyTitle: '💡 למה גמבוט?',
    features: [
      { icon: '🎨', title: 'ללא קוד — גרור ושחרר', desc: 'בנו בוטים ואוטומציות מורכבות עם ממשק ויזואלי אינטואיטיבי' },
      { icon: '🤖', title: 'AI מתקדם', desc: 'AI Trigger, Gambot Agent, ניתוח כוונות ותשובות חכמות' },
      { icon: '🔗', title: 'אינטגרציות', desc: 'CRM, Google Sheets, API, Slack, HubSpot ועוד 50+ חיבורים' },
      { icon: '📊', title: 'דוחות Real-Time', desc: 'מעקב אחר ביצועים, המרות והתנהגות לקוחות בזמן אמת' },
      { icon: '🇮🇱', title: 'ישראלי 100%', desc: 'ממשק בעברית, תמיכה טכנית בעברית ועמידה בתנאי Meta' },
      { icon: '🛡️', title: 'אמין ובטוח', desc: 'שותף מטא רשמי | Uptime 99.9% | הצפנה מלאה' },
    ],
    stepsTitle: '⚡ איך מתחילים?',
    steps: [
      { step: '01', title: 'נרשמים', desc: 'פותחים חשבון בחינם — 5 דקות וזה מוכן' },
      { step: '02', title: 'מחברים מספר', desc: 'מחברים את המספר העסקי ומאמתים עם Meta' },
      { step: '03', title: 'בונים בוט', desc: 'גוררים ושוחררים בממשק הוויזואלי — ללא קוד' },
      { step: '04', title: 'מתחילים להרוויח', desc: 'הבוט עובד 24/7 ואתם רואים תוצאות' },
    ],
    faqTitle: '❓ שאלות נפוצות',
    faq: [
      { q: 'מה זה WhatsApp Business API?', a: 'WhatsApp Business API הוא הגרסה העסקית של WhatsApp שמאפשרת שליחת הודעות אוטומטיות, ניהול שיחות עם אלפי לקוחות ובניית בוטים — עם אישור רשמי של Meta.' },
      { q: 'איך מחברים מספר ל-WhatsApp Business API?', a: 'פותחים חשבון בגמבוט ומשלימים בדפדפן את תהליך ההרשמה של Meta (Embedded Signup). אפשר לחבר מספר חדש, או מספר שכבר פעיל באפליקציית WhatsApp Business ולהמשיך להשתמש בה (Coexistence).' },
      { q: 'איך מחברים סוכן AI לוואטסאפ?', a: 'מוסיפים לסוכן את שרת ה-MCP של גמבוט (https://mcp.gambot.co.il/mcp או npx -y gambot-mcp), או קוראים ל-REST API עם טוקן. אדם צריך להשלים פעם אחת את חיבור המספר מול Meta.' },
      { q: 'האם גמבוט שותף רשמי של Meta?', a: 'כן! גמבוט הוא Business Solution Provider (BSP) מורשה של Meta לישראל — מה שמבטיח גישה לכל היכולות ועמידה בתנאי השירות.' },
      { q: 'האם ניתן לנסות בחינם?', a: 'כן! יש ניסיון חינם של חודש שלם ללא כרטיס אשראי. יוצרים חשבון תוך 5 דקות.' },
      { q: 'כמה עולה WhatsApp API?', a: 'התוכניות מתחילות מ-₪179/חודש. המחיר הסופי תלוי בתוכנית. על הודעות תבנית Meta גובה תשלום נפרד לפי קטגוריה ומדינה. הפירוט בעמוד המחירים.' },
      { q: 'כמה זמן לוקח להקים את המערכת?', a: 'יצירת חשבון — 5 דקות. בוט מלא ואוטומציות — יום עד שבוע. אנחנו מלווים לאורך כל הדרך.' },
      { q: 'האם יש תמיכה בעברית?', a: 'כן! כל הממשק בעברית, תמיכה טכנית בעברית ומדריכים מפורטים.' },
      { q: 'האם גמבוט עובד רק עם וואטסאפ?', a: 'וואטסאפ הוא הלב של גמבוט, ובנוסף אפשר להפעיל באותה מערכת בוט AI בטלפון (עונה לשיחות נכנסות ומעביר לנציג), הודעות SMS, הודעות ותגובות ב-Facebook וב-Instagram עם מענה AI ואוטומציות, וצ׳אט בוט באתר. כל הערוצים מגיעים לאותה תיבת שיחות, לאותו CRM ולאותן אוטומציות. חיבור Facebook ו-Instagram זמין מחבילת Pro ומעלה.' },
    ],
    ourFeaturesTitle: '🛠️ הפיצ׳רים שלנו',
    ourFeaturesDesc: 'כל הכלים שצריכים לנהל את הלקוחות, המכירות והשירות — ישירות מוואטסאפ',
    ourFeatures: [
      { icon: '👥', title: 'CRM ניהול אנשי קשר', desc: 'ניהול מלא של לקוחות: תגיות, שדות מותאמים, ציר זמן ותיעוד כל אינטראקציה כולל קבצי מדיה.' },
      { icon: '📋', title: 'ניהול תבניות WhatsApp', desc: 'יצירת תבניות עם משתנים, תמונות, וידאו, מיקומים וכפתורים אינטראקטיביים — בהתאם לתנאי Meta.' },
      { icon: '📝', title: 'WhatsApp Flows', desc: 'טפסים דינמיים ומסכים אינטראקטיביים שזורמים בתוך הוואטסאפ, כולל שליחה ל-API חיצוני.' },
      { icon: '🤖', title: 'בוטים ואוטומציות', desc: 'בנו בוטים שמגיבים אוטומטית לפי טריגרים, שולחים נתונים ל-CRM ומבצעים פעולות דינמיות.' },
      { icon: '🛒', title: 'קטלוג ומכירה בוואטסאפ', desc: 'חנות דיגיטלית בשיחה — קטלוג מוצרים, בחירת פריטים וסל קניות ישירות בוואטסאפ.' },
      { icon: '🧠', title: 'AI מבוסס מאגר ידע', desc: 'מודל בינה מלאכותית שלומד מהתוכן שלכם ומשיב על שאלות לקוחות בצורה מדויקת.' },
      { icon: '💬', title: 'מרכז שיחות רב-נציגים', desc: 'ניהול שיחות עם לקוחות דרך מספר נציגים במקביל, עם סטטוסים, הערות פנימיות וניתוב חכם.' },
      { icon: '📢', title: 'קמפיינים ודיוור', desc: 'שליחת הודעות מותאמות אישית לאלפי לקוחות לפי פילטרים ותזמון אוטומטי.' },
      { icon: '✅', title: 'ניהול משימות', desc: 'משימות עם שיוך לנציג, תאריך יעד, סטטוסים דינמיים ותזכורות אוטומטיות.' },
      { icon: '📊', title: 'לידים והצעות מחיר', desc: 'ניהול לידים מלא, יצירת הצעות מחיר, מעקב אחר סטטוס וסגירת עסקות דרך וואטסאפ.' },
      { icon: '✍️', title: 'חתימה דיגיטלית', desc: 'שלחו מסמכים לחתימה דיגיטלית ישירות דרך וואטסאפ או אימייל — מאובטח וחוקי.' },
      { icon: '📅', title: 'זימון תורים', desc: 'לוח שנה חכם, אישורים ותזכורות אוטומטיות — ישירות דרך שיחת וואטסאפ.' },
      { icon: '📱', title: 'ניהול כמה מספרים במקביל', desc: 'חברו מספר מספרי וואטסאפ, נהלו צ\'אטים, קמפיינים ובוטים ממקום אחד — עם דוחות ופילטור לפי מספר.', isNew: true },
      { icon: '📞', title: 'טלפוניה', desc: 'שיחות טלפון נכנסות ויוצאות מהדפדפן או מהנייד, הקלטת שיחות, סיכום AI ושיוך אוטומטי לאיש קשר.', isNew: true },
      { icon: '🧾', title: 'חשבוניות', desc: 'הפקת חשבוניות, קבלות וחשבוניות מס ישירות מהמערכת — חיבור לרשויות המס ושליחה אוטומטית ללקוח.', isNew: true },
    ],
    integrationsTitle: '🔗 חיבורים ואינטגרציות',
    integrationsDesc: 'גמבוט מתחבר לכל הכלים שאתם כבר משתמשים בהם',
    ctaSectionTitle: '🚀 מוכנים להתחיל?',
    ctaSectionDesc: 'הצטרפו לעסקים ברחבי ישראל שכבר מנהלים את הלקוחות שלהם דרך גמבוט. ניסיון חינם חודש ללא כרטיס אשראי.',
  },
  en: {
    badge: '🏆 Official Meta Partner in Israel',
    heroTitle: ['The ', 'WhatsApp Business API', ' platform for businesses and AI agents'],
    heroDesc: 'Gambot, an official Meta Partner: bots, broadcasting, automations and multiple agents for businesses — and MCP, REST API and Webhooks for AI agents and developers.',
    heroChannelsLabel: 'Every communication channel your business needs — in one place, with an AI bot on each:',
    heroChannels: [
      { icon: '💬', label: 'WhatsApp' },
      { icon: '📞', label: 'Phone' },
      { icon: '📘', label: 'Facebook' },
      { icon: '📸', label: 'Instagram' },
      { icon: '✉️', label: 'Email' },
      { icon: '🌐', label: 'Website chat' },
    ],
    ctaPrimary: '🚀 Start Free Trial — 1 Month',
    ctaSecondary: '📞 Book a Demo',
    stats: [
      { value: '95%', label: 'Message Open Rate' },
      { value: '24/7', label: 'Automated Customer Support' },
      { value: '80%', label: 'Time Saved on Service' },
      { value: 'API + MCP', label: 'For businesses, developers and AI agents' },
    ],
    solutionsTitle: 'WhatsApp solutions',
    solutionsDesc: 'All built on Meta’s official WhatsApp Business API',
    solutions: [
      { href: '/וואטסאפ-עסקי', icon: '✅', title: "WhatsApp Business API", desc: "Connect your business number to Meta’s official API" },
      { href: 'https://gambot.app/whatsapp-cloud-api/', icon: '☁️', title: "WhatsApp Cloud API", desc: "Use Meta’s Cloud API through Gambot" },
      { href: '/בוט-וואטסאפ', icon: '🤖', title: "WhatsApp Bot", desc: "Visual menu-bot builder, no code" },
      { href: '/בוט-ai-וואטסאפ', icon: '🧠', title: "WhatsApp AI Bot", desc: "Answers from your knowledge base and hands off to an agent" },
      { href: '/דיוור-בוואטסאפ', icon: '📨', title: "Broadcasting", desc: "Approved template messages to opted-in audiences" },
      { href: '/שיווק-בוואטסאפ', icon: '📈', title: "Marketing & Campaigns", desc: "Targeted campaigns with results tracking" },
      { href: '/אוטומציה-בוואטסאפ', icon: '⚙️', title: "Automation", desc: "Automated processes with API, CRM and Google Sheets" },
      { href: '/מערכת-שיווק-בוואטסאפ', icon: '👥', title: "Multiple agents", desc: "A shared inbox for your whole team on one number" },
      { href: '/guide/whatsapp-coexistence', icon: '🔁', title: "Coexistence", desc: "One number in the WhatsApp Business app and on the API" },
      { href: '/זימון-תורים-וואטסאפ', icon: '📅', title: "Appointment booking", desc: "Bookings, confirmations and reminders" },
      { href: '/בוט-שירות-לקוחות-וואטסאפ', icon: '🎧', title: "Customer service", desc: "24/7 answers and smart routing" },
      { href: '/בוט-לידים-וואטסאפ', icon: '🎯', title: "AI lead bot", desc: "Automatic lead qualification and assignment" },
    ],
    toolsTitle: 'Complementary tools',
    toolsDesc: 'CRM, tasks, documents and telephony next to your WhatsApp conversations',
    tools: [
      { href: '/וואטסאפ-crm', icon: '🗂️', title: "CRM", desc: "Contacts, tags and conversation history" },
      { href: '/ניהול-לידים', icon: '📊', title: "Lead management", desc: "Track leads and statuses" },
      { href: '/ניהול-משימות', icon: '📋', title: "Tasks", desc: "Assign tasks with reminders" },
      { href: '/הצעות-מחיר', icon: '💰', title: "Price quotes", desc: "Create and send quotes on WhatsApp" },
      { href: '/חשבוניות-דיגיטליות', icon: '🧾', title: "Digital invoices", desc: "Israeli tax invoices sent to the customer" },
      { href: '/חתימה-דיגיטלית', icon: '✍️', title: "Digital signature", desc: "Sign documents from a phone" },
      { href: '/טלפוניה-וואטסאפ', icon: '📞', title: "Telephony & voice bot", desc: "Inbound and outbound calls, recordings, AI summary" },
      { href: '/ניהול-מדיה', icon: '🗄️', title: "Media library", desc: "Files and media in one place" },
      { href: '/דיווח-שעות-עובדים', icon: '⏱️', title: "Time tracking", desc: "Clock in and out on WhatsApp" },
    ],
    tracks: {"title":"Two ways to use the WhatsApp API","items":[{"icon":"🏢","title":"For Businesses","desc":"A ready WhatsApp system, no code:","points":["Menu bots and AI bot","Broadcasting","Automations","Multiple agents on one number"],"links":[["/OnboardingProcess/?lang=en","Sign up and connect a number"],["/וואטסאפ-עסקי/","How the API connection works"],["/PriceList/","Israel pricing"]]},{"icon":"🧑‍💻","title":"For AI Agents & Developers","desc":"Give your agent or product WhatsApp on the official API:","points":["MCP Server: https://mcp.gambot.co.il/mcp","npm: npx -y gambot-mcp","REST API: https://api.gambot.co.il/api/v1","Webhooks for inbound messages and statuses"],"links":[["https://gambot.app/whatsapp-mcp/","MCP setup instructions"],["/developers/?lang=en","REST API & Webhooks docs"]]}]},
    channelsTitle: '🧩 An AI bot on every channel — WhatsApp, phone, Facebook, Instagram and more, in one inbox',
    channelsDesc: 'The same bot, knowledge base, CRM and automations — across every communication channel your business needs, in one place',
    channels: [
      { icon: '💬', title: 'WhatsApp', desc: 'Menu and AI bots, campaigns, CRM and multi-agent inbox on Meta\'s official API.', main: true, href: '/whatsapp-business' },
      { icon: '📞', title: 'AI bot on the phone', desc: 'A bot that answers inbound calls in natural Hebrew voice, based on your business knowledge base, and hands off to an agent when needed. Plus outbound calls, recordings, AI summaries and automatic customer matching.', href: '/whatsapp-telephony' },
      { icon: '📘', title: 'AI bot on Facebook', desc: 'The bot answers Messenger messages and comments on your Page posts — with buttons and automations, in one inbox with all other channels. Available from the Pro plan.' },
      { icon: '📸', title: 'AI bot on Instagram', desc: 'The bot answers direct messages and comments on your Instagram posts, and hands off to an agent when needed. Available from the Pro plan.' },
      { icon: '✉️', title: 'Email & SMS', desc: 'Email campaigns, SMS messages and verification codes from the same system, for customers who are not on WhatsApp.' },
      { icon: '🌐', title: 'Website chatbot', desc: 'A widget with menus and AI that hands the conversation to an agent, and it continues in the shared inbox.' },
    ],
    whyTitle: '💡 Why Gambot?',
    features: [
      { icon: '🎨', title: 'No Code — Drag & Drop', desc: 'Build complex bots and automations with an intuitive visual interface' },
      { icon: '🤖', title: 'Advanced AI', desc: 'AI Trigger, Gambot Agent, intent analysis and smart responses' },
      { icon: '🔗', title: 'Integrations', desc: 'CRM, Google Sheets, API, Slack, HubSpot and 50+ connections' },
      { icon: '📊', title: 'Real-Time Reports', desc: 'Track performance, conversions and customer behavior in real time' },
      { icon: '🇮🇱', title: '100% Israeli', desc: 'Hebrew UI, Hebrew technical support and Meta-compliant' },
      { icon: '🛡️', title: 'Reliable & Secure', desc: 'Official Meta Partner | 99.9% Uptime | Full Encryption' },
    ],
    stepsTitle: '⚡ How to Get Started?',
    steps: [
      { step: '01', title: 'Sign Up', desc: 'Open a free account — ready in 5 minutes' },
      { step: '02', title: 'Connect Number', desc: 'Connect your business number and verify with Meta' },
      { step: '03', title: 'Build a Bot', desc: 'Drag and drop in the visual interface — no code' },
      { step: '04', title: 'Start Winning', desc: 'The bot works 24/7 and you see results' },
    ],
    faqTitle: '❓ Frequently Asked Questions',
    faq: [
      { q: 'What is WhatsApp Business API?', a: 'WhatsApp Business API is the business version of WhatsApp that enables automated messaging, managing conversations with thousands of customers and building bots — with official Meta approval.' },
      { q: 'Is Gambot an official Meta partner?', a: 'Yes! Gambot is an authorized Business Solution Provider (BSP) by Meta in Israel — ensuring access to all capabilities and compliance with terms of service.' },
      { q: 'Can I try for free?', a: 'Yes! There is a full one-month free trial with no credit card required. Create an account in 5 minutes.' },
      { q: 'How much does the service cost?', a: 'Plans start from ₪179/month. Final price depends on features and message volume. Talk to us for a personal quote.' },
      { q: 'How long does setup take?', a: 'Account creation — 5 minutes. Full bot and automations — one day to one week. We guide you every step of the way.' },
      { q: 'Is there Hebrew support?', a: 'Yes! The entire interface is in Hebrew, technical support in Hebrew and detailed guides.' },
      { q: 'Does Gambot work only with WhatsApp?', a: 'WhatsApp is the core of Gambot. On top of it you can run an AI bot on the phone (answers inbound calls and hands off to an agent), SMS, Facebook and Instagram messages and comments with AI replies and automations, and a website chatbot in the same system. Every channel lands in the same inbox, CRM and automations. Facebook and Instagram are available from the Pro plan and up.' },
    ],
    ourFeaturesTitle: '🛠️ Our Features',
    ourFeaturesDesc: 'All the tools needed to manage customers, sales and service — directly from WhatsApp',
    ourFeatures: [
      { icon: '👥', title: 'Contact CRM', desc: 'Full customer management: tags, custom fields, timeline and documentation of every interaction including media files.' },
      { icon: '📋', title: 'WhatsApp Templates', desc: 'Create templates with variables, images, video, locations and interactive buttons — in compliance with Meta terms.' },
      { icon: '📝', title: 'WhatsApp Flows', desc: 'Dynamic forms and interactive screens flowing inside WhatsApp, including sending to external API.' },
      { icon: '🤖', title: 'Bots & Automations', desc: 'Build bots that respond automatically based on triggers, send data to CRM and perform dynamic actions.' },
      { icon: '🛒', title: 'Catalog & WhatsApp Sales', desc: 'Digital store in conversation — product catalog, item selection and shopping cart directly in WhatsApp.' },
      { icon: '🧠', title: 'Knowledge-Based AI', desc: 'AI model that learns from your content and answers customer questions accurately.' },
      { icon: '💬', title: 'Multi-Agent Chat Center', desc: 'Manage customer conversations across multiple agents in parallel, with statuses, internal notes and smart routing.' },
      { icon: '📢', title: 'Campaigns & Broadcasts', desc: 'Send personalized messages to thousands of customers based on filters and automatic scheduling.' },
      { icon: '✅', title: 'Task Management', desc: 'Tasks with agent assignment, due dates, dynamic statuses and automatic reminders.' },
      { icon: '📊', title: 'Leads & Quotes', desc: 'Full lead management, creating price quotes, tracking status and closing deals via WhatsApp.' },
      { icon: '✍️', title: 'Digital Signature', desc: 'Send documents for digital signature directly via WhatsApp or email — secure and legally valid.' },
      { icon: '📅', title: 'Appointment Booking', desc: 'Smart calendar, automatic confirmations and reminders — directly via WhatsApp conversation.' },
      { icon: '📱', title: 'Multi-Number Management', desc: 'Connect multiple WhatsApp numbers, manage chats, campaigns and bots from one place — with reports and per-number filtering.', isNew: true },
      { icon: '📞', title: 'Telephony', desc: 'Inbound and outbound phone calls from browser or mobile, call recording, AI summary and automatic contact association.', isNew: true },
      { icon: '🧾', title: 'Invoices', desc: 'Generate invoices, receipts and tax invoices directly from the system — connected to tax authorities with automatic delivery to customers.', isNew: true },
    ],
    integrationsTitle: '🔗 Connections & Integrations',
    integrationsDesc: 'Gambot connects to all the tools you already use',
    ctaSectionTitle: '🚀 Ready to Start?',
    ctaSectionDesc: 'Join businesses across Israel already managing their customers through Gambot. 1-month free trial, no credit card required.',
  },
};

const INTEGRATIONS = [
  { name: 'Salesforce', img: 'Salesforce.png' },
  { name: 'Monday', img: 'mondaynew.png' },
  { name: 'Power Automate', img: 'PowerAutomate.png' },
  { name: 'Make', img: 'make.jpg' },
  { name: 'Zapier', img: 'zapier.png' },
  { name: 'Office 365', img: 'office-new.jpg' },
  { name: 'Dynamics 365', img: 'Dynamics365.png' },
  { name: 'Azure', img: 'azure.jpg' },
  { name: 'SQL', img: 'sql.jpg' },
  { name: 'OpenAI', img: 'openai-icon.png' },
  { name: 'Google Sheets', img: 'google-sheets-logo.png' },
  { name: 'Google Cloud', img: 'google-cloud-icon.png' },
  { name: 'Shopify', img: 'shopify-logo.png' },
  { name: 'Meta', img: 'Meta.png' },
  { name: 'HubSpot', img: 'HubSpot-Logo.png' },
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://gambot.co.il/#organization',
      name: 'Gambot',
      alternateName: ['גמבוט', 'Gambot WhatsApp', 'Gambot Israel'],
      url: 'https://gambot.co.il',
      logo: { '@type': 'ImageObject', url: 'https://gambot.co.il/apple-touch-icon.png', width: 180, height: 180 },
      sameAs: ['https://www.facebook.com/gambotwhatsapp', 'https://www.linkedin.com/company/gambot-platform'],
      contactPoint: { '@type': 'ContactPoint', telephone: '+97233768997', contactType: 'sales', availableLanguage: ['Hebrew', 'English'] },
      address: { '@type': 'PostalAddress', addressCountry: 'IL', addressLocality: 'Netanya' },
      description: 'Gambot is Israel\'s leading WhatsApp Business API platform. Official Meta Business Solution Provider.',
      foundingDate: '2020',
      areaServed: { '@type': 'Country', name: 'Israel' },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://gambot.co.il/#website',
      url: 'https://gambot.co.il',
      name: 'Gambot',
      description: 'Gambot — WhatsApp Business API platform for businesses and AI agents in Israel',
      inLanguage: ['he', 'en'],
      publisher: { '@id': 'https://gambot.co.il/#organization' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Gambot',
      alternateName: 'גמבוט',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      url: 'https://gambot.co.il',
      offers: { '@type': 'Offer', price: '179', priceCurrency: 'ILS', priceValidUntil: '2026-12-31' },
      description: 'Gambot — WhatsApp Business API platform for businesses and AI agents: bots, broadcasting, automations, multiple agents, MCP server, REST API and Webhooks.',
      featureList: 'WhatsApp Business API, MCP server, REST API, Webhooks, WhatsApp AI Bot, Broadcasting, Automation, Campaigns, CRM, Lead Management, Appointment Scheduling, Digital Invoices, AI phone bot (telephony), SMS, Facebook and Instagram DMs and comments with AI bot, Website chatbot, Shared omnichannel inbox',
    },
  ],
};

export default function HomeContent() {
  const { currentLanguage } = useLanguage();
  const d = DATA[currentLanguage] || DATA.he;
  const isHe = currentLanguage === 'he';

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.badge}>{d.badge}</div>
          <h1 className={styles.heroTitle}>
            {d.heroTitle[0]}<span className={styles.highlight}>{d.heroTitle[1]}</span>{d.heroTitle[2]}
          </h1>
          <p className={styles.heroDesc}>{d.heroDesc}</p>
          <p className={styles.heroChannelsLabel}>{d.heroChannelsLabel}</p>
          <ul className={styles.heroChannels}>
            {d.heroChannels.map((c) => (
              <li key={c.label}><span aria-hidden="true">{c.icon}</span> {c.label}</li>
            ))}
          </ul>
          <div className={styles.heroCta}>
            <a href="https://gambot.co.il/OnboardingProcess" className={styles.btnPrimary} target="_blank" rel="noopener noreferrer">
              {d.ctaPrimary}
            </a>
            <a href="https://wa.me/97233768997?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A0%D7%99%20%D7%9E%D7%AA%D7%A2%D7%A0%D7%99%D7%99%D7%9F%2F%D7%AA%20%D7%91-Gambot%20%F0%9F%9A%80" className={styles.btnSecondary} target="_blank" rel="noopener noreferrer">
              {d.ctaSecondary}
            </a>
          </div>
          <div className={styles.heroStats}>
            {d.stats.map((s, i) => (
              <div key={i} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two tracks: businesses / AI agents and developers */}
      <section className={`${styles.section} ${styles.bgLight}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.tracks.title}</h2>
          <div className={styles.featuresGrid}>
            {d.tracks.items.map((t) => (
              <div key={t.title} className={styles.featureCard}>
                <div className={styles.featureIcon} aria-hidden="true">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0' }}>
                  {t.points.map((p) => <li key={p} style={{ margin: '4px 0' }}><bdi>{p}</bdi></li>)}
                </ul>
                {t.links.map(([href, label], i) => (
                  <p key={href} style={{ margin: '8px 0 0' }}>
                    <Link href={href} className={i === 0 ? styles.btnPrimary : undefined}>{label}</Link>
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.solutionsTitle}</h2>
          <p className={styles.sectionDesc}>{d.solutionsDesc}</p>
          <div className={styles.solutionsGrid}>
            {d.solutions.map((s, i) => (
              <Link key={i} href={s.href} className={styles.solutionCard}>
                <span className={styles.solutionIcon}>{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className={styles.arrow}>{isHe ? '←' : '→'}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Complementary business tools */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.toolsTitle}</h2>
          <p className={styles.sectionDesc}>{d.toolsDesc}</p>
          <div className={styles.solutionsGrid}>
            {d.tools.map((s) => (
              <Link key={s.href} href={s.href} className={styles.solutionCard}>
                <span className={styles.solutionIcon}>{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className={styles.arrow}>{isHe ? '←' : '→'}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Channels — WhatsApp first, everything else in the same inbox */}
      <section className={`${styles.section} ${styles.bgLight}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.channelsTitle}</h2>
          <p className={styles.sectionDesc}>{d.channelsDesc}</p>
          <div className={styles.featuresGrid}>
            {d.channels.map((c, i) => {
              const card = (
                <div className={styles.featureCard} style={c.main ? { border: '2px solid #25D366' } : {}}>
                  <div className={styles.featureIcon}>{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              );
              return c.href ? (
                <Link key={i} href={c.href} style={{ textDecoration: 'none', color: 'inherit' }}>{card}</Link>
              ) : (
                <div key={i}>{card}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.whyTitle}</h2>
          <div className={styles.featuresGrid}>
            {d.features.map((f, i) => (
              <div key={i} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.stepsTitle}</h2>
          <div className={styles.stepsGrid}>
            {d.steps.map((s, i) => (
              <div key={i} className={styles.step}>
                <div className={styles.stepNum}>{s.step}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${styles.section} ${styles.bgLight}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.faqTitle}</h2>
          <div className={styles.faqGrid}>
            {d.faq.map((f, i) => (
              <div key={i} className={styles.faqItem}>
                <h3 className={styles.faqQ}>{f.q}</h3>
                <p className={styles.faqA}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Features */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.ourFeaturesTitle}</h2>
          <p className={styles.sectionDesc}>{d.ourFeaturesDesc}</p>
          <div className={styles.featuresGrid}>
            {d.ourFeatures.map((f, i) => (
              <div key={i} className={styles.featureCard} style={f.isNew ? { border: '2px solid #25D366' } : {}}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3>{f.title} {f.isNew && <span style={{ fontSize: '12px', background: '#25D366', color: '#fff', padding: '2px 8px', borderRadius: '12px', marginInlineStart: '6px', fontWeight: 700 }}>NEW</span>}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className={`${styles.section} ${styles.bgLight}`}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{d.integrationsTitle}</h2>
          <p className={styles.sectionDesc}>{d.integrationsDesc}</p>
          <div className={styles.integrationsGrid}>
            {INTEGRATIONS.map((item, i) => (
              <div key={i} className={styles.integrationCard}>
                <img src={`/integrations/${item.img}`} alt={item.name} loading="lazy" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customers + reviews (renders nothing until real entries are added to src/lib/customers.js) */}
      <SocialProof isHe={isHe} />

      {/* Secure Area — returning customer login widget */}
      <SecureAreaWidget isHe={isHe} />

      {/* Lead Form CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2>{d.ctaSectionTitle}</h2>
          <p>{d.ctaSectionDesc}</p>
          <LeadForm source="homepage" />
        </div>
      </section>
    </>
  );
}

/* ── Secure Area Widget ─────────────────────────────────────────── */
function SecureAreaWidget({ isHe }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = 'https://gambot.azurewebsites.net';
  const APP_URL = 'https://app.gambot.co.il';

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError(isHe ? 'יש להזין אימייל וסיסמה' : 'Please enter email and password'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch(`${API_URL}/api/Webhooks/authenticate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: email.trim(), password: password.trim() }), // same normalisation as the in-app login
      });
      const data = await res.json();
      if (!data?.Success) throw new Error(data?.Message || 'Login failed');
      const user = data.userData;
      const token = data?.userCredential?.Credential?.IdToken;
      const refreshToken = data?.userCredential?.Credential?.RefreshToken;
      const rawLanguage = user?.Language || user?.language || 'hebrew';
      const userLanguage = (rawLanguage.toLowerCase() === 'english' || rawLanguage.toLowerCase() === 'en') ? 'en' : 'he';
      const newUser = {
        fullname: user.UserName || user.userName || email,
        email: user.UserEmail || user.userEmail || email,
        photoURL: data.userCredential?.photoURL || null,
        userId: data.userCredential?.Uid || user.uID,
        organization: user.Organization || user.organization,
        wabaNumber: user.wabaNumber || null,
        timeZone: user?.timeZone || null,
        phoneNumber: user?.PhoneNumber || user?.phoneNumber || null,
        uID: user?.uID || null,
        Email: user?.Email || user?.email || email,
        PhoneNumber: user?.PhoneNumber || user?.phoneNumber || null,
        authToken: token,
        refreshToken: refreshToken || null,
        SecurityRole: user?.SecurityRole || user?.securityRole || 'Admin',
        Permissions: user?.Permissions || user?.permissions || null,
        hasItsOwnSim: user?.hasItsOwnSim || false,
        planName: user?.PlanName || user?.planName || null,
        language: userLanguage,
        Language: userLanguage,
      };
      const encodedUser = btoa(encodeURIComponent(JSON.stringify(newUser)));
      window.location.href = `${APP_URL}/auth?user=${encodedUser}&token=${encodeURIComponent(token || '')}&remember=1`;
    } catch (err) {
      setError(isHe ? 'שם משתמש או סיסמה שגויים' : 'Invalid credentials');
      setLoading(false);
    }
  };

  return (
    <section style={{
      background: 'linear-gradient(135deg, #f0fdf4 0%, #e8f5e9 50%, #f0f9ff 100%)',
      padding: '80px 20px',
      direction: isHe ? 'rtl' : 'ltr',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap', justifyContent: 'center' }}>

        {/* Text side */}
        <div style={{ flex: '1', minWidth: '280px', maxWidth: '440px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'linear-gradient(135deg,#2e6155,#3a7966)', color: '#fff', padding: '6px 14px', borderRadius: '50px', fontSize: '13px', fontWeight: 700, marginBottom: '20px', boxShadow: '0 4px 14px rgba(46,97,85,.25)' }}>
            <span style={{ animation: 'spin 4s linear infinite', display: 'inline-block' }}>✦</span>
            {isHe ? 'אזור מאובטח' : 'Secure Area'}
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#1e293b', margin: '0 0 16px', lineHeight: 1.3 }}>
            {isHe ? 'כבר לקוח גמבוט?' : 'Already a Gambot customer?'}
          </h2>
          <p style={{ fontSize: '17px', color: '#475569', lineHeight: 1.7, margin: '0 0 28px' }}>
            {isHe
              ? 'היכנסו לאיזור האישי שלכם — ניהול שיחות, בוטים, קמפיינים ועוד, הכל במקום אחד.'
              : 'Log in to your personal area — manage conversations, bots, campaigns and more, all in one place.'}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '15px', color: '#374151' }}>
            {[
              { icon: '🔒', text: isHe ? 'חיבור מוצפן SSL' : 'SSL encrypted connection' },
              { icon: '⚡', text: isHe ? 'גישה מיידית לכל הכלים' : 'Instant access to all tools' },
              { icon: '📱', text: isHe ? 'זמין מכל מכשיר' : 'Available from any device' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>{item.icon}</span><span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Login card */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          padding: '36px 32px',
          boxShadow: '0 20px 60px rgba(0,0,0,.08), 0 8px 25px rgba(0,0,0,.05)',
          border: '1px solid rgba(255,255,255,.9)',
          width: '100%',
          maxWidth: '380px',
          direction: 'rtl',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid rgba(46,97,85,.1)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'linear-gradient(135deg,#2e6155,#3a7966)', color: '#fff', padding: '5px 12px', borderRadius: '50px', fontSize: '12px', fontWeight: 600, marginBottom: '14px' }}>
              <span style={{ fontSize: '13px' }}>✦</span>
              {isHe ? 'אזור מאובטח' : 'Secure Area'}
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#1e293b', margin: '0 0 10px' }}>
              {isHe ? 'התחברות' : 'Login'}
            </h3>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#f1f5f9', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', color: '#475569' }}>
              <span>🛡️</span>
              <span>{isHe ? 'SSL חיבור מאובטח' : 'SSL Secure Connection'}</span>
            </div>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', right: '14px', color: '#94a3b8', fontSize: '16px', pointerEvents: 'none' }}>✉</span>
              <input
                type="email"
                placeholder={isHe ? 'כתובת אימייל' : 'Email address'}
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '13px 44px 13px 14px', border: '1.5px solid #e2e8f0', borderRadius: '12px', fontSize: '15px', background: '#f8fafc', boxSizing: 'border-box', outline: 'none', fontFamily: 'inherit', direction: 'ltr', textAlign: 'right' }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', right: '14px', color: '#94a3b8', fontSize: '16px', pointerEvents: 'none' }}>🔒</span>
              <input
                type="password"
                placeholder={isHe ? 'סיסמה' : 'Password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '13px 44px 13px 14px', border: '1.5px solid #e2e8f0', borderRadius: '12px', fontSize: '15px', background: '#f8fafc', boxSizing: 'border-box', outline: 'none', fontFamily: 'inherit', direction: 'ltr', textAlign: 'right' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
              <Link href="/login" style={{ color: '#2e6155', textDecoration: 'none', fontWeight: 500 }}>
                {isHe ? 'שכחת סיסמה?' : 'Forgot password?'}
              </Link>
              <span style={{ color: '#64748b' }}>{isHe ? 'זכור אותי' : 'Remember me'}</span>
            </div>

            {error && (
              <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '10px', padding: '10px 14px', color: '#dc2626', fontSize: '13px', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{ background: loading ? '#94a3b8' : 'linear-gradient(135deg,#2e6155,#3a7966)', color: '#fff', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '16px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'opacity .2s', fontFamily: 'inherit' }}
            >
              {loading ? (
                <span style={{ display: 'inline-block', width: '18px', height: '18px', border: '2px solid rgba(255,255,255,.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }}></span>
              ) : (
                <>{isHe ? '👤 התחבר' : '👤 Login'}</>
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: '#64748b' }}>
            {isHe ? 'אין לך חשבון עדיין?' : "Don't have an account?"}{' '}
            <Link href="/OnboardingProcess/" style={{ color: '#2e6155', fontWeight: 600, textDecoration: 'none' }}>
              {isHe ? 'הירשם עכשיו' : 'Sign up now'}
            </Link>
          </p>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
