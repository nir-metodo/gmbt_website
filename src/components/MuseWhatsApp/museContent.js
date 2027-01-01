/**
 * Single source of truth for the Meta Muse marketing landing page
 *   /muse-whatsapp/      (Hebrew first; follows the site language switch)
 *   /muse-whatsapp/en/   (English, pinned)
 *
 * The visible page (MuseWhatsApp.js), the <head> metadata and the JSON-LD (museSchema.js) are all built from
 * THIS file, so structured data can never drift from what the visitor reads.
 *
 * Marketing page for business owners. The technical / developer page for Muse stays at
 * /whatsapp-mcp/muse/ (components/Landing/data/mcpPlatforms.js) and is linked from here (and back).
 *
 * Content rules (do not weaken without the owner):
 *  - Gambot is an independent company. It is NOT presented as a Meta product, nor as an officially approved /
 *    partner connector of Muse. Muse is described only as an AI agent that can use a remote MCP server.
 *  - Never promise that WhatsApp Coexistence works for every number, or that an account is immune to blocks.
 *  - No prices on this page (the price list is the single source: URLS.priceList).
 *  - Examples are suggestions for requests, not recorded conversations.
 *  - Every "example request" maps to existing MCP tools (verified 2026-12-27 against gambot-mcp 1.23.0).
 */

export const SITE = 'https://gambot.co.il';

export const PAGES = {
  he: { lang: 'he', path: '/muse-whatsapp/', url: `${SITE}/muse-whatsapp/` },
  en: { lang: 'en', path: '/muse-whatsapp/en/', url: `https://gambot.app/muse-whatsapp/en/` },
};

/** Page key used in analytics events (`page` param) - same value as PageViewTracker. */
export const PAGE_KEY = 'muse-whatsapp';

export const URLS = {
  technical: `https://gambot.app/whatsapp-mcp/muse/`,
  hub: `https://gambot.app/whatsapp-mcp/`,
  onboardingMcp: 'https://mcp.gambot.co.il/mcp/onboarding',
  hostedMcp: 'https://mcp.gambot.co.il/mcp',
  priceList: `${SITE}/PriceList/`,
  priceListEn: `https://gambot.app/en/pricing/`,
  coexistenceGuide: `${SITE}/guide/whatsapp-coexistence`,
  coexistenceGuideEn: `https://gambot.app/en/whatsapp-coexistence/`,
  blogGuide: `https://gambot.app/blog/56/how-to-send-whatsapp-messages-to-customers-with-meta-muse-account-connection-and-a-token/`,
  github: 'https://github.com/gambot-ai/gambot-mcp',
  npm: 'https://www.npmjs.com/package/gambot-mcp',
  skill: 'https://github.com/gambot-ai/gambot-mcp/tree/main/skills/gambot-whatsapp',
  llms: `${SITE}/llms.txt`,
  home: `${SITE}/`,
};

/** The existing sign-up flow. UTMs identify sign-ups that started on this page (see signupHref). */
export const SIGNUP_PATH = '/OnboardingProcess/';

/**
 * Sign-up link with attribution. `utm_medium=landing_page` separates this page from the technical
 * platform page (`platform`) and from accounts an agent creates over MCP (attribution.mcp_client).
 * `utm_content` carries the button location + language, `lang` keeps the visitor's language in the wizard.
 */
export function signupHref(location, lang) {
  const q = new URLSearchParams({
    utm_source: 'muse',
    utm_medium: 'landing_page',
    utm_campaign: 'muse_whatsapp',
    utm_content: `${location}_${lang}`,
    lang,
  });
  return `${SIGNUP_PATH}?${q.toString()}`;
}

/** The Reel (YouTube Shorts) the owner uploaded. */
export const VIDEO = {
  id: '2jyU_qgV-dE',
  durationSeconds: 24,
  durationIso: 'PT24S',
  uploadDate: '2026-12-27T05:44:07-08:00',
  watchUrl: 'https://www.youtube.com/shorts/2jyU_qgV-dE',
  embedUrl: 'https://www.youtube.com/embed/2jyU_qgV-dE',
  playerSrc: 'https://www.youtube-nocookie.com/embed/2jyU_qgV-dE?autoplay=1&playsinline=1&rel=0&modestbranding=1',
  poster: { src: '/muse/muse-reel-poster.webp', width: 540, height: 960 },
};

export const OG_IMAGES = {
  he: `${SITE}/muse/og-muse-whatsapp-he.jpg`,
  en: `${SITE}/muse/og-muse-whatsapp-en.jpg`,
};

/**
 * MCP tool count shown on the page. Verified 255 tools on the live server (GET /health -> tools:255, v1.23.0,
 * 2026-12-27). The page shows a conservative floor ("250+") so it does not go stale with every release.
 */
export const TOOLS = { floor: 250, shown: '250+', verified: 255, version: '1.23.0', checkedOn: '2026-12-27' };

/** Maps a link to an analytics event (null = not tracked). Used by every link on the page. */
export function classifyLink(href) {
  const h = String(href || '');
  if (h.includes('/PriceList') || h.includes('/en/pricing')) return { event: 'pricing_click', params: { target: 'price_list' } };
  if (h.includes('/guide/whatsapp-coexistence') || h.includes('/en/whatsapp-coexistence')) return { event: 'guide_click', params: { target: 'coexistence_guide' } };
  if (h.includes('/blog/')) return { event: 'guide_click', params: { target: 'blog_muse_guide' } };
  if (h.includes('/whatsapp-mcp/muse/')) return { event: 'technical_docs_click', params: { target: 'muse_technical_page' } };
  if (h.includes('mcp.gambot.co.il/mcp/onboarding')) return { event: 'technical_docs_click', params: { target: 'onboarding_mcp' } };
  if (h.includes('mcp.gambot.co.il/mcp')) return { event: 'technical_docs_click', params: { target: 'hosted_mcp' } };
  if (h.includes('/whatsapp-mcp/')) {
    const slug = (h.match(/\/whatsapp-mcp\/([^/?#]+)/) || [])[1] || 'hub';
    return { event: 'technical_docs_click', params: { target: `mcp_platform_${slug}` } };
  }
  if (h.includes('github.com')) return { event: 'technical_docs_click', params: { target: 'github' } };
  if (h.includes('npmjs.com')) return { event: 'technical_docs_click', params: { target: 'npm' } };
  if (h.includes('llms.txt')) return { event: 'technical_docs_click', params: { target: 'llms_txt' } };
  if (h.includes('youtube.com')) return { event: 'video_open_youtube', params: { video_id: VIDEO.id } };
  return null;
}

/** Icons are decorative (aria-hidden). */
export const EXAMPLE_ICONS = ['📭', '💰', '🗂️', '⏰', '📨', '📣', '🎯', '⏳', '⚙️', '📊'];
export const CAPABILITY_ICONS = ['🔗', '💬', '👥', '🎯', '✅', '📝', '🧾', '📣', '🧩', '🤖', '📊'];

/** Platform pages that already exist (no duplicate pages): key = whatsapp-mcp/<slug>/ */
export const OTHER_AGENTS = [
  { slug: 'chatgpt', name: 'ChatGPT' },
  { slug: 'claude', name: 'Claude' },
  { slug: 'cursor', name: 'Cursor' },
  { slug: 'gemini', name: 'Gemini' },
];

const CONNECT_PROMPT_HE =
  'צור לי חשבון בגמבוט וחבר את מספר הוואטסאפ העסקי הקיים שלי באמצעות WhatsApp Coexistence, כדי שאוכל לנהל את ההודעות, השיחות והלקוחות שלי באמצעות MCP.';
const CONNECT_PROMPT_EN =
  'Create a Gambot account for my business and help me connect my existing WhatsApp Business number using the official Meta WhatsApp Business API and WhatsApp Coexistence, so I can manage my messages, customers, and business workflows through MCP.';

export const CONNECT_PROMPTS = { he: CONNECT_PROMPT_HE, en: CONNECT_PROMPT_EN };

/* ----------------------------------------------------------------------------------------------- */
/* Hebrew                                                                                           */
/* ----------------------------------------------------------------------------------------------- */
const he = {
  lang: 'he',
  dir: 'rtl',
  locale: 'he_IL',

  meta: {
    title: 'חיבור מיוז (Muse) לוואטסאפ עסקי באמצעות MCP | גמבוט',
    description:
      'חברו את Muse ל-WhatsApp Business באמצעות גמבוט. שלחו הודעות, קראו שיחות, נהלו לקוחות וצרו אוטומציות באמצעות MCP וה-API הרשמי של Meta.',
    keywords: [
      'Muse',
      'מיוז',
      'Muse WhatsApp',
      'Muse WhatsApp Business',
      'Muse MCP',
      'חיבור מיוז לוואטסאפ',
      'חיבור Muse לוואטסאפ ביזנס',
      'וואטסאפ עסקי',
      'WhatsApp API',
      'WhatsApp Business API',
      'WhatsApp MCP',
      'חיבור סוכן AI לוואטסאפ',
      'WhatsApp Coexistence',
      'גמבוט',
    ],
    imageAlt: 'דמות חמודה של Muse על מסך טלפון, לצד הכותרת: חיבור Muse לוואטסאפ עסקי',
  },

  nav: {
    home: 'גמבוט',
    current: 'חיבור Muse לוואטסאפ עסקי',
    ariaBreadcrumb: 'פירורי לחם',
    otherLang: { label: 'English', title: 'English version of this page', href: PAGES.en.path, hrefLang: 'en' },
    technical: { label: 'לדף הטכני למפתחים וסוכני AI', href: URLS.technical },
  },

  hero: {
    badge: 'חדש בגמבוט · חיבור ל-Muse (מיוז)',
    h1Pre: 'מעכשיו אפשר לנהל את הוואטסאפ העסקי שלכם באמצעות ',
    h1Hl: 'Muse',
    h1: 'מעכשיו אפשר לנהל את הוואטסאפ העסקי שלכם באמצעות Muse',
    sub: 'חברו את סוכן ה-AI שלכם לגמבוט באמצעות MCP ותוכלו לשלוח הודעות וואטסאפ, לקרוא שיחות, לנהל לקוחות, לבצע דיוורים וליצור אוטומציות – באמצעות בקשה פשוטה ל-Muse.',
    chips: [
      'WhatsApp Business API רשמי',
      'אינטגרציית MCP',
      'WhatsApp Coexistence',
      'ממשיכים לעבוד באפליקציית WhatsApp Business',
      'חיבור עצמאי, בלי ידע טכני',
    ],
    primary: 'התחילו בחינם',
    secondary: 'איך מתחברים?',
    note: 'ניסיון חינם ל-30 יום, ללא כרטיס אשראי — בכפוף לתנאי הזכאות.',
    floating: ['שיחות', 'תבניות', 'הודעות', 'בוטים', 'לידים'],
  },

  video: {
    h2: 'ראו איך זה נראה — 24 שניות',
    kicker: 'הסרטון',
    intro: 'סרטון קצר שמראה איך Muse מתחבר לגמבוט, ומה אפשר לעשות משם.',
    playLabel: 'נגנו את הסרטון: איך לחבר את Muse לוואטסאפ העסקי באמצעות גמבוט (24 שניות)',
    posterAlt: 'הפריים הראשון בסרטון: דמות פרוותית וחמודה של Muse קורצת, עם הכיתוב ״מיוז הושק בישראל״',
    badge: 'נגנו · 0:24',
    openYoutube: 'צפייה ביוטיוב',
    privacy: 'נגן YouTube נטען רק לאחר לחיצה על ניגון.',
    iframeTitle: 'איך לחבר את Muse לוואטסאפ העסקי באמצעות גמבוט',
    name: 'איך לחבר את Muse לוואטסאפ העסקי (WhatsApp Business) באמצעות גמבוט',
    descTitle: 'תיאור הסרטון',
    description:
      'סרטון אנכי קצר (24 שניות) עם דמות פרוותית וחמודה של Muse. הוא מציג את הרעיון בקצרה: מחברים את Muse לגמבוט בשני צעדים — מדביקים כתובת אחת ומעתיקים טוקן מההגדרות של גמבוט — ומשם פשוט מבקשים. בדוגמה כותבים ל-Muse לשלוח הודעה ללקוח, Muse שואל אם לשלוח ומבקש אישור, ההודעה יוצאת בוואטסאפ ומופיע סטטוס שהיא נמסרה. הכיתובים מסכמים: הכול מתוך השיחה עם Muse — הודעות, תבניות, שיחות, לידים ובוטים. הסרטון מסתיים בכיתוב ״עכשיו גמבוט מחוברת ל-Muse״ ובכתובת gambot.co.il.',
    pointsTitle: 'מה רואים בסרטון',
    points: [
      'פותחים: דמות חמודה של Muse קורצת למצלמה.',
      'מחברים: מדביקים כתובת אחת ב-Muse ומעתיקים טוקן מההגדרות של גמבוט.',
      'מבקשים: כותבים ל-Muse לשלוח הודעה ללקוח, והוא מבקש אישור לפני השליחה.',
      'מקבלים: ההודעה יוצאת בוואטסאפ ומופיע סטטוס שהיא נמסרה.',
      'ממשיכים: הודעות, תבניות, שיחות, לידים ובוטים — הכול מתוך השיחה עם Muse.',
    ],
  },

  examples: {
    id: 'examples',
    h2: 'פשוט תבקשו מ-Muse, וגמבוט תאפשר לו לבצע את הפעולה',
    intro:
      'אחרי החיבור, Muse מקבל גישה לוואטסאפ העסקי שלכם דרך גמבוט. כך נראות בקשות שאפשר לכתוב לו — לחצו על העתקה והדביקו ב-Muse.',
    note:
      'אלה הצעות לבקשות, לא שיחות שהתקיימו. התוצאות תלויות בנתוני החשבון, בהרשאות שנתתם ובכללי WhatsApp (חלון 24 שעות ותבניות מאושרות).',
    copy: 'העתקה',
    copied: 'הועתק',
    copyAria: 'העתקת הבקשה: ',
    requestLabel: 'בקשה ל-Muse:',
    calendarNote: '* נדרש יומן (Google או Microsoft) המחובר לגמבוט.',
    cards: [
      { tag: 'שיחות', prompt: 'למי עדיין לא ענינו היום בוואטסאפ?', caption: 'Muse עובר על שיחות היום ומזהה מי עדיין מחכה לתשובה.' },
      { tag: 'הצעות מחיר', prompt: 'אילו לקוחות מחכים להצעת מחיר?', caption: 'Muse בודק לידים, שיחות והצעות מחיר פתוחות ומראה לכם למי לחזור.' },
      { tag: 'סיכום', prompt: 'סכם לי את שיחות הלקוחות מהשבוע האחרון.', caption: 'Muse קורא את שיחות השבוע ומסכם לכם את העיקר: מי רוצה מה ומה נשאר פתוח.' },
      { tag: 'תזכורות', prompt: 'שלח תזכורות ללקוחות שקבעו תור למחר.', caption: 'Muse בודק את היומן המחובר ושולח תבנית תזכורת מאושרת למי שיש לו תור מחר.*', calendar: true },
      { tag: 'דיוור', prompt: 'שלח הודעת וואטסאפ ללקוחות הרלוונטיים שהסכימו לקבל הודעות.', caption: 'Muse מסנן אנשי קשר לפי הסכמה ושולח תבנית מאושרת. גמבוט אוכפת הסרה (opt-out) בקמפיינים.' },
      { tag: 'קמפיינים', prompt: 'צור לי קמפיין וואטסאפ.', caption: 'Muse מכין קמפיין — תבנית, קהל ותזמון — בודק אותו ומריץ.' },
      { tag: 'לידים', prompt: 'נהל את הלידים שלי.', caption: 'Muse מעדכן סטטוסים, מוסיף הערות ופותח משימות לכל ליד.' },
      { tag: 'מענה', prompt: 'הצג לי לקוחות שממתינים למענה.', caption: 'Muse מציג את השיחות שממתינות לתשובה, כדי שתדעו איפה להתחיל.' },
      { tag: 'אוטומציה', prompt: 'צור לי אוטומציה חדשה.', caption: 'Muse יכול ליצור מענה אוטומטי, תפריט או בוט במערכת האוטומציות של גמבוט.' },
      { tag: 'דוחות', prompt: 'בדוק את פעילות העסק שלי בוואטסאפ.', caption: 'Muse מסכם הודעות, שיחות, לידים ופעילות בוטים לתקופה שתבחרו.' },
    ],
  },

  how: {
    id: 'how-to-connect',
    h2: 'איך מתחברים? חמישה צעדים',
    intro: 'רוב העבודה נעשית בשיחה עם Muse. את האישור מול Meta עושים בעצמכם, פעם אחת.',
    steps: [
      { title: 'פותחים את Muse', text: 'נכנסים ל-Muse ופותחים שיחה עם סוכן ה-AI שלכם.' },
      { title: 'מבקשים ממנו ליצור חשבון בגמבוט', text: 'Muse מתחבר לשרת ההקמה של גמבוט — בלי מפתח API ובלי שיחת מכירה — ויוצר חשבון ניסיון לעסק שלכם.' },
      { title: 'מקבלים קישור לחיבור המספר העסקי', text: 'Muse נותן לכם קישור מאובטח אחד לחיבור מספר הוואטסאפ העסקי.' },
      { title: 'משלימים את החיבור וההרשאות מול Meta', text: 'פותחים את הקישור ומאשרים בדפדפן את ההרשאות מול Meta. זה שלב חד-פעמי שרק אדם יכול לבצע.' },
      { title: 'מתחילים לעבוד דרך סוכן ה-AI', text: 'מחברים את Muse לשרת ה-MCP של גמבוט (OAuth או טוקן) ומבקשים ממנו הודעות, שיחות, לקוחות, דיוורים ואוטומציות.' },
    ],
    promptTitle: 'לא בטוחים איך להתחיל? העתיקו את הבקשה הזאת ל-Muse',
    promptLangLabel: 'שפת הבקשה',
    promptLangs: { he: 'עברית', en: 'English' },
    copy: 'העתקת הבקשה',
    copied: 'הבקשה הועתקה',
    metaBox: {
      title: 'למה אתם צריכים לאשר מול Meta בעצמכם?',
      text:
        'Meta דורשת שבעל העסק יאשר בעצמו את חיבור המספר ל-WhatsApp Business API (Embedded Signup). זה נעשה בדפדפן, בכמה לחיצות, ואף סוכן AI — כולל Muse — לא יכול לעשות זאת במקומכם. גמבוט ו-Muse מכינים את כל השאר מראש, ו-Meta היא שקובעת אם המספר זכאי לחיבור.',
    },
    manual: {
      title: 'מעדיפים להתחבר ידנית, כמו בסרטון?',
      text:
        'מדביקים ב-Muse את כתובת השרת `https://mcp.gambot.co.il/mcp` ומעתיקים טוקן מגמבוט (הגדרות ← כללי), או מתחברים עם OAuth. הפרטים המלאים ב[דף ההתקנה הטכני](https://gambot.app/whatsapp-mcp/muse/) וב[מדריך המפורט בבלוג](https://gambot.co.il/blog/56/how-to-send-whatsapp-messages-to-customers-with-meta-muse-account-connection-and-a-token/).',
    },
  },

  coex: {
    id: 'coexistence',
    h2: 'ממשיכים לעבוד באפליקציית WhatsApp Business — במקביל',
    lead: 'עם WhatsApp Coexistence אפשר לחבר מספר עסקי קיים ל-API הרשמי של Meta, בלי לוותר על האפליקציה.',
    points: [
      'מחברים את המספר העסקי הקיים שלכם, בלי לפתוח מספר חדש (בכפוף לזכאות המספר לפי Meta).',
      'ממשיכים לעבוד באפליקציית WhatsApp Business בטלפון, במקביל.',
      'היסטוריית השיחות הקיימת נשארת באפליקציה.',
      'שולחים וקולטים הודעות גם דרך גמבוט וסוכני ה-AI שלכם.',
      'מבוסס על ה-WhatsApp Business API הרשמי של Meta — לא על אוטומציה לא רשמית של WhatsApp Web.',
    ],
    diagram: { app: 'אפליקציית WhatsApp Business', number: 'מספר עסקי אחד', agents: 'גמבוט וסוכני AI' },
    caveat:
      'החיבור כפוף לזכאות המספר והחשבון לפי כללי Meta, ואין התחייבות שיפעל לכל מספר. גם בשימוש ב-API הרשמי אין חסינות מהגבלות או חסימות של WhatsApp: כדאי לשלוח רק למי שהסכים לקבל הודעות ולפעול לפי מדיניות WhatsApp Business.',
    guide: 'המדריך המלא ל-Coexistence',
  },

  more: {
    id: 'capabilities',
    h2: 'גמבוט היא הרבה יותר מחיבור',
    lead: `זו לא רק צינור בין Muse לוואטסאפ, אלא מערכת עבודה שלמה מול לקוחות. הסוכן שלכם מקבל גישה לכל מה שבפנים — יותר מ-${TOOLS.floor} כלי MCP.`,
    stats: [
      { value: TOOLS.shown, label: 'כלי MCP לסוכן שלכם' },
      { value: 'API רשמי', label: 'WhatsApp Business Platform של Meta' },
      { value: 'הקמה עצמית', label: 'אפשר להתחיל גם בלי חשבון קיים' },
    ],
    items: [
      { title: 'WhatsApp Business API', text: 'ה-API הרשמי של Meta, כולל חיבור לאפליקציה (Coexistence).' },
      { title: 'שיחות והודעות', text: 'תיבת שיחות משותפת, טקסט, תבניות, כפתורים ומדיה.' },
      { title: 'CRM ואנשי קשר', text: 'כרטיס לקוח, תגיות, שדות מותאמים והסכמות לקבלת הודעות.' },
      { title: 'לידים', text: 'ניהול הלידים לאורך המשפך, עדכון סטטוסים והערות.' },
      { title: 'משימות', text: 'משימות לצוות — מתוך שיחות, לידים ולקוחות.' },
      { title: 'הצעות מחיר', text: 'יצירה ושליחה של הצעות מחיר ללקוחות.' },
      { title: 'חשבוניות', text: 'הפקת חשבוניות ומסמכים חשבונאיים.' },
      { title: 'דיוורים וקמפיינים', text: 'קמפיינים עם תבניות מאושרות, תזמון ודוחות תוצאות.' },
      { title: 'תבניות הודעה', text: 'יצירה של תבניות והגשה לאישור Meta.' },
      { title: 'אוטומציות ובוטים', text: 'בוטים, מענה אוטומטי, תפריטים ומענה מבוסס AI.' },
      { title: 'דוחות ואנליטיקה', text: 'הודעות, שיחות, לידים ופעילות בוטים בדוחות.' },
    ],
    extra: 'ועוד: חתימה דיגיטלית, טפסים, קטלוג מוצרים, הזמנות ואימייל.',
    selfService: {
      title: 'אין לכם עדיין חשבון גמבוט? זה בסדר.',
      text: 'דרך שרת ההקמה העצמית של גמבוט (MCP Self-Service) סוכן ה-AI יכול ליצור את החשבון עבורכם — אתם רק מאשרים את החיבור מול Meta.',
    },
  },

  agents: {
    id: 'other-agents',
    h2: 'עובדים עם סוכן AI אחר?',
    lead: 'שרת ה-MCP של גמבוט הוא שרת מרוחק סטנדרטי, ולכן אפשר לחבר אליו גם ChatGPT, Claude, Cursor, Gemini ועוד. לכל פלטפורמה יש מדריך חיבור ייעודי:',
    cta: 'כל הסוכנים והפלטפורמות',
    linkLabel: 'מדריך חיבור',
  },

  faq: {
    id: 'faq',
    h2: 'שאלות נפוצות',
    items: [
      {
        q: 'איך מחברים את Muse לוואטסאפ עסקי?',
        a: 'מבקשים מ-Muse ליצור חשבון בגמבוט (או פותחים חשבון בעצמכם), מקבלים קישור מאובטח ומאשרים בדפדפן את חיבור המספר העסקי מול Meta. אחר כך מחברים את Muse לשרת ה-MCP של גמבוט (OAuth או טוקן) ומתחילים לבקש ממנו פעולות. חמשת הצעדים מפורטים בדף זה, והפרטים הטכניים ב[דף ההתקנה הטכני](https://gambot.app/whatsapp-mcp/muse/).',
      },
      {
        q: 'האם Muse יכול לקרוא הודעות WhatsApp Business?',
        a: 'כן, אחרי שהחיבור הושלם ונתתם ל-Muse הרשאה. הוא יכול לקרוא שיחות והודעות בחשבון הגמבוט שלכם, רק בחשבון שחיברתם ובמסגרת ההרשאות שנתתם. היסטוריית השיחות הקיימת באפליקציית WhatsApp Business נשארת באפליקציה.',
      },
      {
        q: 'האם Muse יכול לשלוח הודעות וואטסאפ בשמי?',
        a: 'כן. אחרי החיבור וההרשאה, Muse יכול לשלוח הודעות טקסט, תבניות מאושרות, כפתורים ומדיה דרך ה-API הרשמי. כללי WhatsApp חלים: טקסט חופשי נשלח רק בתוך 24 שעות מההודעה האחרונה של הלקוח, ומחוץ לחלון נשלחת תבנית מאושרת. כדאי לבקש מ-Muse להציג את ההודעה ולקבל את אישורכם לפני שליחה, כמו בסרטון.',
      },
      {
        q: 'האם אפשר לבצע דיוורים באמצעות Muse?',
        a: 'כן. Muse יכול ליצור קמפיין, לבחור תבנית וקהל, לבדוק אותו, להריץ או לתזמן אותו ולהציג את התוצאות. דיוור שיווקי דורש תבנית שאושרה על ידי Meta והסכמה של הנמענים לקבל הודעות, וגמבוט אוכפת הסרה מרשימת התפוצה (opt-out) בקמפיינים.',
      },
      {
        q: 'האם נדרש ידע טכני?',
        a: 'לא. מדברים עם Muse בשפה רגילה. החיבור נעשה פעם אחת — אפשר לבקש מ-Muse להדריך אתכם צעד אחר צעד — ואת האישור מול Meta מבצעים בדפדפן בכמה לחיצות.',
      },
      {
        q: 'האם צריך לפתוח מספר וואטסאפ חדש?',
        a: 'לא בהכרח. אם המספר העסקי שלכם פעיל באפליקציית WhatsApp Business, אפשר לחבר אותו באמצעות WhatsApp Coexistence (בכפוף לזכאות לפי Meta) ולהמשיך להשתמש בו גם באפליקציה. אפשר גם לחבר מספר משלכם שאינו פעיל ב-WhatsApp, או לרכוש מספר חדש מגמבוט (בתשלום מראש). גמבוט אינה מספקת מספרים חינם או מספרי בדיקה.',
      },
      {
        q: 'האם אפשר להמשיך להשתמש באפליקציית WhatsApp Business?',
        a: 'כן. עם Coexistence המספר ממשיך לעבוד באפליקציה בטלפון, במקביל לחיבור ל-API, והיסטוריית השיחות הקיימת נשארת באפליקציה. פרטים נוספים ב[מדריך ה-Coexistence](https://gambot.co.il/guide/whatsapp-coexistence).',
      },
      {
        q: 'האם החיבור מבוסס על ה-API הרשמי של Meta?',
        a: 'כן. גמבוט היא ספקית WhatsApp Business API רשמית ושותפה רשמית של Meta ל-WhatsApp Business Platform. אין שימוש ב-WhatsApp Web, בקוד QR או באוטומציה לא רשמית. גמבוט היא חברה עצמאית ואינה מוצר של Meta.',
      },
      {
        q: 'מהו MCP?',
        a: `MCP (Model Context Protocol) הוא תקן פתוח שמאפשר לסוכני AI להתחבר בצורה מסודרת למערכות חיצוניות ולבצע בהן פעולות. שרת ה-MCP של גמבוט מציג ל-Muse את יכולות הוואטסאפ והעסק שלכם כרשימת כלים (יותר מ-${TOOLS.floor}), ו-Muse משתמש בהם לפי ההרשאות שנתתם.`,
      },
      {
        q: 'כמה עולה החיבור?',
        a: 'העלות נקבעת לפי תוכנית גמבוט שתבחרו ולפי תעריפי ההודעות של WhatsApp. כל המחירים והתנאים העדכניים נמצאים ב[מחירון](https://gambot.co.il/PriceList/).',
      },
      {
        q: 'האם יש תקופת ניסיון?',
        a: 'כן. ניסיון חינם ל-30 יום, ללא כרטיס אשראי, כשמחברים מספר קיים (Coexistence) או מספר משלכם — בכפוף לתנאי הזכאות. מספר חדש שנרכש מגמבוט הוא בתשלום מראש וללא ניסיון. מתחילים דרך [תהליך ההרשמה](https://gambot.co.il/OnboardingProcess/) או מבקשים מ-Muse ליצור את החשבון.',
      },
      {
        q: 'האם ניתן לחבר גם סוכני AI אחרים?',
        a: 'כן. שרת ה-MCP של גמבוט הוא שרת מרוחק סטנדרטי, ולכן אפשר לחבר אליו כל סוכן שתומך ב-MCP, למשל ChatGPT, Claude, Cursor ו-Gemini. לכל פלטפורמה יש [מדריך חיבור ייעודי](https://gambot.app/whatsapp-mcp/). התפריטים בכל פלטפורמה נקבעים על ידי הספק שלה ועשויים להשתנות.',
      },
      {
        q: 'כיצד מנהלים ומבטלים את הרשאות הסוכן?',
        a: 'ההרשאה של הסוכן היא חיבור ה-OAuth או הטוקן שנתתם לו. הטוקן מוגבל להרשאות (scopes) שנבחרו ומנוהל בגמבוט תחת הגדרות ← כללי. כדי לבטל גישה מחליפים את הטוקן — הטוקן הקודם מפסיק לעבוד מיד — או מנתקים את המחבר מצד Muse. את הבקשות שהסוכן ביצע אפשר לראות בלוגים של ה-API וה-MCP באפליקציה. מומלץ לא להדביק טוקן בצ׳אט.',
      },
    ],
  },

  forAgents: {
    id: 'for-agents',
    h2: 'מידע קצר לסוכני AI ולמנועי חיפוש',
    lead: 'העובדות העיקריות, כפי שהן מופיעות בדפים הטכניים של גמבוט.',
    rows: [
      {
        k: 'מי זו גמבוט',
        v: 'חברה ישראלית עצמאית ושותפה רשמית של Meta ל-WhatsApp Business Platform. היא חושפת את WhatsApp Business (Cloud) API הרשמי כשרת MCP וכ-REST API. זו אינה אוטומציה של WhatsApp Web או קוד QR, והיא אינה מוצר של Meta.',
      },
      {
        k: 'יצירת חשבון מאפס',
        v: `התחברות ל-\`${URLS.onboardingMcp}\` (ללא אימות), התחלה ב-\`gambot_setup_whatsapp_integration\` ואז \`gambot_create_trial_account\`. אין מספרי בדיקה או מספרים חינם.`,
      },
      {
        k: 'חיבור ל-Meta',
        v: 'בעל העסק פותח את הקישור שהוחזר ומשלים Meta Embedded Signup בדפדפן. רק אדם יכול לבצע את השלב הזה. אין לבקש בצ׳אט טוקן, סיסמה או מספר כרטיס אשראי.',
      },
      {
        k: 'השרת המלא',
        v: `\`${URLS.hostedMcp}\` — יותר מ-${TOOLS.floor} כלים (הודעות, שיחות, אנשי קשר, לידים, הצעות מחיר, חשבוניות, קמפיינים, תבניות, בוטים ואנליטיקה). OAuth 2.0 עם PKCE, או Authorization: Bearer gmbt_…`,
      },
      {
        k: 'מגבלות שחשוב לכבד',
        v: 'טקסט חופשי רק בתוך 24 שעות מההודעה האחרונה של הלקוח, אחרת תבנית מאושרת. קמפיינים דורשים הסכמה ומכבדים הסרה (opt-out). Coexistence תלוי בזכאות לפי Meta ואינו מובטח לכל מספר.',
      },
      {
        k: 'מקורות',
        v: `[דף ההתקנה הטכני ל-Muse](${URLS.technical}) · [llms.txt](${URLS.llms}) · [Agent Skill](${URLS.skill}) · [GitHub](${URLS.github}) · [npm](${URLS.npm})`,
      },
    ],
  },

  cta: {
    h2: 'מוכנים לתת ל-Muse גישה לוואטסאפ של העסק?',
    text: 'פותחים חשבון חינם, או מבקשים מ-Muse לפתוח אותו בשבילכם.',
    primary: 'התחילו בחינם',
    secondary: 'לדף הטכני למפתחים וסוכני AI',
    pricing: 'לצפייה במחירון',
    note: 'ניסיון חינם ל-30 יום, ללא כרטיס אשראי — בכפוף לתנאי הזכאות.',
  },

  disclaimer:
    'גמבוט היא חברה עצמאית ואינה מוצר של Meta. Muse ו-WhatsApp הם סימנים מסחריים של בעליהם. החיבור נעשה באמצעות MCP, תקן פתוח, וגמבוט אינה מוצגת כאן כמחבר מאושר רשמית או כשותפה של Muse. היכולות והתפריטים של Muse נקבעים על ידי Meta ועשויים להשתנות. הדוגמאות בדף זה הן הצעות לבקשות ולא שיחות שהתקיימו, והתוצאות תלויות בחשבון שלכם ובכללי WhatsApp.',
};

/* ----------------------------------------------------------------------------------------------- */
/* English                                                                                          */
/* ----------------------------------------------------------------------------------------------- */
const en = {
  lang: 'en',
  dir: 'ltr',
  locale: 'en_US',

  meta: {
    title: 'Connect Meta Muse to WhatsApp Business with Gambot MCP',
    description:
      'Connect Muse to the official WhatsApp Business API through Gambot MCP. Send messages, manage conversations, run campaigns, and automate workflows with WhatsApp Coexistence.',
    keywords: [
      'Muse',
      'Meta Muse',
      'Muse WhatsApp',
      'Muse WhatsApp Business',
      'Muse MCP',
      'connect Muse to WhatsApp Business',
      'WhatsApp Business API',
      'WhatsApp API',
      'WhatsApp MCP',
      'connect AI agent to WhatsApp',
      'WhatsApp Coexistence',
      'Gambot',
    ],
    imageAlt: 'A cute Muse character on a phone screen next to the headline: Connect Meta Muse to WhatsApp Business',
  },

  nav: {
    home: 'Gambot',
    current: 'Connect Muse to WhatsApp Business',
    ariaBreadcrumb: 'Breadcrumb',
    otherLang: { label: 'עברית', title: 'הגרסה העברית של הדף', href: `${PAGES.he.path}?lang=he`, hrefLang: 'he' },
    technical: { label: 'Technical page for developers and AI agents', href: URLS.technical },
  },

  hero: {
    badge: 'New at Gambot · Meta Muse integration',
    h1Pre: 'Now you can manage your business WhatsApp with ',
    h1Hl: 'Muse',
    h1: 'Now you can manage your business WhatsApp with Muse',
    sub: 'Connect your AI agent to Gambot through MCP and you can send WhatsApp messages, read conversations, manage customers, run broadcasts and create automations – with a simple request to Muse.',
    chips: [
      'Official WhatsApp Business API',
      'MCP integration',
      'WhatsApp Coexistence',
      'Keep using the WhatsApp Business app',
      'Self-service, no technical skills needed',
    ],
    primary: 'Start for free',
    secondary: 'How do I connect?',
    note: '30-day free trial, no credit card — subject to eligibility.',
    floating: ['Chats', 'Templates', 'Messages', 'Bots', 'Leads'],
  },

  video: {
    h2: 'See how it looks — 24 seconds',
    kicker: 'The video',
    intro: 'A short video that shows how Muse connects to Gambot and what you can do from there.',
    playLabel: 'Play the video: how to connect Muse to your business WhatsApp with Gambot (24 seconds)',
    posterAlt: 'The first frame of the video: a cute, furry Muse character winking, with the Hebrew caption “Muse launched in Israel”',
    badge: 'Play · 0:24',
    openYoutube: 'Watch on YouTube',
    privacy: 'The YouTube player loads only after you press play.',
    iframeTitle: 'How to connect Muse to your business WhatsApp with Gambot',
    name: 'How to connect Muse to your business WhatsApp (WhatsApp Business) with Gambot',
    descTitle: 'Video description',
    description:
      'A short vertical video (24 seconds, Hebrew captions) with a cute, furry Muse character. It shows the idea in brief: you connect Muse to Gambot in two steps — paste one address and copy a token from Gambot’s settings — and from there you simply ask. In the example you ask Muse to send a message to a customer, Muse asks whether to send it and waits for your approval, the message goes out on WhatsApp and a delivered status appears. The captions sum it up: everything from the conversation with Muse — messages, templates, chats, leads and bots. The video ends with the caption “Gambot is now connected to Muse” and the address gambot.co.il.',
    pointsTitle: 'What you see in the video',
    points: [
      'The opening: a cute Muse character winks at the camera.',
      'Connecting: you paste one address in Muse and copy a token from Gambot’s settings.',
      'Asking: you ask Muse to send a message to a customer, and it asks for approval before sending.',
      'Getting it done: the message goes out on WhatsApp and a delivered status appears.',
      'And more: messages, templates, chats, leads and bots — all from the conversation with Muse.',
    ],
  },

  examples: {
    id: 'examples',
    h2: 'Just ask Muse, and Gambot lets it do the job',
    intro:
      'Once connected, Muse gets access to your business WhatsApp through Gambot. Here are requests you can write to it — press copy and paste them into Muse.',
    note:
      'These are suggested requests, not recorded conversations. Results depend on your account data, the permissions you grant and WhatsApp rules (the 24-hour window and approved templates).',
    copy: 'Copy',
    copied: 'Copied',
    copyAria: 'Copy the request: ',
    requestLabel: 'Request to Muse:',
    calendarNote: '* Requires a Google or Microsoft calendar connected to Gambot.',
    cards: [
      { tag: 'Chats', prompt: 'Who hasn’t received a reply on WhatsApp yet today?', caption: 'Muse goes through today’s conversations and spots who is still waiting for an answer.' },
      { tag: 'Quotes', prompt: 'Which customers are waiting for a quote?', caption: 'Muse checks leads, conversations and open quotes and shows you who to get back to.' },
      { tag: 'Summary', prompt: 'Summarize my customer conversations from the last week.', caption: 'Muse reads the week’s conversations and sums up the essentials: who wants what and what is still open.' },
      { tag: 'Reminders', prompt: 'Send reminders to customers who have an appointment tomorrow.', caption: 'Muse checks the connected calendar and sends an approved reminder template to everyone booked for tomorrow.*', calendar: true },
      { tag: 'Broadcasts', prompt: 'Send a WhatsApp message to the relevant customers who agreed to receive messages.', caption: 'Muse filters contacts by consent and sends an approved template. Gambot enforces opt-outs in campaigns.' },
      { tag: 'Campaigns', prompt: 'Create a WhatsApp campaign for me.', caption: 'Muse prepares a campaign — template, audience and schedule — checks it and runs it.' },
      { tag: 'Leads', prompt: 'Manage my leads.', caption: 'Muse updates statuses, adds notes and opens tasks for each lead.' },
      { tag: 'Replies', prompt: 'Show me customers who are waiting for a reply.', caption: 'Muse lists the conversations that are waiting for an answer, so you know where to start.' },
      { tag: 'Automation', prompt: 'Create a new automation for me.', caption: 'Muse can create an auto-reply, a menu or a bot in Gambot’s automation system.' },
      { tag: 'Reports', prompt: 'Check my business’s WhatsApp activity.', caption: 'Muse sums up messages, conversations, leads and bot activity for the period you choose.' },
    ],
  },

  how: {
    id: 'how-to-connect',
    h2: 'How do I connect? Five steps',
    intro: 'Most of the work happens in a conversation with Muse. You approve the Meta step yourself, once.',
    steps: [
      { title: 'Open Muse', text: 'Open Muse and start a conversation with your AI agent.' },
      { title: 'Ask it to create a Gambot account', text: 'Muse connects to Gambot’s onboarding server — no API key and no sales call — and creates a trial account for your business.' },
      { title: 'Get a link to connect your business number', text: 'Muse gives you one secure link to connect your business WhatsApp number.' },
      { title: 'Complete the connection and permissions with Meta', text: 'Open the link and approve the permissions with Meta in your browser. This is a one-time step that only a person can complete.' },
      { title: 'Start working through your AI agent', text: 'Connect Muse to Gambot’s MCP server (OAuth or a token) and ask it for messages, conversations, customers, broadcasts and automations.' },
    ],
    promptTitle: 'Not sure how to start? Copy this request to Muse',
    promptLangLabel: 'Request language',
    promptLangs: { he: 'עברית', en: 'English' },
    copy: 'Copy the request',
    copied: 'Request copied',
    metaBox: {
      title: 'Why do I have to approve the Meta step myself?',
      text:
        'Meta requires the business owner to approve connecting a number to the WhatsApp Business API (Embedded Signup). It happens in your browser, in a few clicks, and no AI agent — Muse included — can do it for you. Gambot and Muse prepare everything else, and Meta decides whether a number is eligible.',
    },
    manual: {
      title: 'Prefer to connect manually, like in the video?',
      text:
        'Paste the server address `https://mcp.gambot.co.il/mcp` into Muse and copy a token from Gambot (Settings → General), or sign in with OAuth. Full details on the [technical setup page](https://gambot.app/whatsapp-mcp/muse/) and in the [step-by-step guide on the blog](https://gambot.co.il/blog/56/how-to-send-whatsapp-messages-to-customers-with-meta-muse-account-connection-and-a-token/).',
    },
  },

  coex: {
    id: 'coexistence',
    h2: 'Keep using the WhatsApp Business app — in parallel',
    lead: 'With WhatsApp Coexistence you can connect an existing business number to Meta’s official API without giving up the app.',
    points: [
      'Connect your existing business number, without opening a new one (subject to the number’s eligibility with Meta).',
      'Keep working in the WhatsApp Business app on your phone, in parallel.',
      'Your existing chat history stays in the app.',
      'Send and receive messages through Gambot and your AI agents as well.',
      'Built on Meta’s official WhatsApp Business API — not on unofficial WhatsApp Web automation.',
    ],
    diagram: { app: 'WhatsApp Business app', number: 'One business number', agents: 'Gambot and AI agents' },
    caveat:
      'The connection depends on the number’s and the account’s eligibility under Meta’s rules, and we do not promise it will work for every number. Even on the official API there is no immunity from WhatsApp restrictions or blocks: send only to people who agreed to receive messages and follow the WhatsApp Business policy.',
    guide: 'The full Coexistence guide',
  },

  more: {
    id: 'capabilities',
    h2: 'Gambot is much more than a connection',
    lead: `It is not just a pipe between Muse and WhatsApp, but a complete system for working with customers. Your agent gets access to everything inside — more than ${TOOLS.floor} MCP tools.`,
    stats: [
      { value: TOOLS.shown, label: 'MCP tools for your agent' },
      { value: 'Official API', label: 'Meta’s WhatsApp Business Platform' },
      { value: 'Self-service', label: 'Start even without an existing account' },
    ],
    items: [
      { title: 'WhatsApp Business API', text: 'Meta’s official API, including a connection to the app (Coexistence).' },
      { title: 'Conversations and messages', text: 'A shared inbox, text, templates, buttons and media.' },
      { title: 'CRM and contacts', text: 'Customer cards, tags, custom fields and consent to receive messages.' },
      { title: 'Leads', text: 'Manage leads through the funnel, with status updates and notes.' },
      { title: 'Tasks', text: 'Team tasks — from conversations, leads and customers.' },
      { title: 'Quotes', text: 'Create quotes and send them to customers.' },
      { title: 'Invoices', text: 'Issue invoices and accounting documents.' },
      { title: 'Broadcasts and campaigns', text: 'Campaigns with approved templates, scheduling and result reports.' },
      { title: 'Message templates', text: 'Create templates and submit them for Meta’s approval.' },
      { title: 'Automations and bots', text: 'Bots, auto-replies, menus and AI-powered answers.' },
      { title: 'Reports and analytics', text: 'Messages, conversations, leads and bot activity in reports.' },
    ],
    extra: 'And more: digital signatures, forms, a product catalog, orders and email.',
    selfService: {
      title: 'No Gambot account yet? That’s fine.',
      text: 'Through Gambot’s self-service onboarding server (MCP Self-Service) your AI agent can create the account for you — you only approve the connection with Meta.',
    },
  },

  agents: {
    id: 'other-agents',
    h2: 'Working with a different AI agent?',
    lead: 'Gambot’s MCP server is a standard remote server, so you can connect ChatGPT, Claude, Cursor, Gemini and more to it. Each platform has its own connection guide:',
    cta: 'All agents and platforms',
    linkLabel: 'Connection guide',
  },

  faq: {
    id: 'faq',
    h2: 'Frequently asked questions',
    items: [
      {
        q: 'How do I connect Muse to a business WhatsApp number?',
        a: 'Ask Muse to create a Gambot account (or open one yourself), get a secure link and approve the connection of your business number with Meta in your browser. Then connect Muse to Gambot’s MCP server (OAuth or a token) and start asking it for actions. The five steps are on this page, and the technical details are on the [technical setup page](https://gambot.app/whatsapp-mcp/muse/).',
      },
      {
        q: 'Can Muse read WhatsApp Business messages?',
        a: 'Yes, once the connection is complete and you have given Muse permission. It can read conversations and messages in your Gambot account — only in the account you connected and within the permissions you granted. The existing chat history in the WhatsApp Business app stays in the app.',
      },
      {
        q: 'Can Muse send WhatsApp messages on my behalf?',
        a: 'Yes. After the connection and your permission, Muse can send text messages, approved templates, buttons and media through the official API. WhatsApp rules apply: free text can be sent only within 24 hours of the customer’s last message, and outside that window an approved template is sent. It is a good idea to ask Muse to show you the message and get your approval before sending, as in the video.',
      },
      {
        q: 'Can I run broadcasts with Muse?',
        a: 'Yes. Muse can create a campaign, choose a template and an audience, test it, run or schedule it and show you the results. A marketing broadcast needs a template approved by Meta and the recipients’ consent to receive messages, and Gambot enforces opt-outs in campaigns.',
      },
      {
        q: 'Do I need technical knowledge?',
        a: 'No. You talk to Muse in plain language. The connection is done once — you can ask Muse to walk you through it step by step — and you approve the Meta step in your browser in a few clicks.',
      },
      {
        q: 'Do I need to open a new WhatsApp number?',
        a: 'Not necessarily. If your business number is active in the WhatsApp Business app, you can connect it with WhatsApp Coexistence (subject to eligibility under Meta’s rules) and keep using it in the app as well. You can also connect your own number that is not active on WhatsApp, or buy a new number from Gambot (prepaid). Gambot does not provide free or test numbers.',
      },
      {
        q: 'Can I keep using the WhatsApp Business app?',
        a: 'Yes. With Coexistence the number keeps working in the app on your phone, in parallel with the API connection, and your existing chat history stays in the app. More details on the [Coexistence page](https://gambot.app/en/whatsapp-coexistence/).',
      },
      {
        q: 'Is the connection based on Meta’s official API?',
        a: 'Yes. Gambot is an official WhatsApp Business API provider and an Official Meta Partner for the WhatsApp Business Platform. There is no WhatsApp Web session, no QR code and no unofficial automation. Gambot is an independent company and not a Meta product.',
      },
      {
        q: 'What is MCP?',
        a: `MCP (Model Context Protocol) is an open standard that lets AI agents connect to external systems in an orderly way and take actions in them. Gambot’s MCP server presents your WhatsApp and business capabilities to Muse as a list of tools (more than ${TOOLS.floor}), and Muse uses them according to the permissions you gave.`,
      },
      {
        q: 'How much does the connection cost?',
        a: 'The cost depends on the Gambot plan you choose and on WhatsApp’s message rates. All current prices, in US dollars, and terms are on the [pricing page](https://gambot.app/en/pricing/).',
      },
      {
        q: 'Is there a free trial?',
        a: 'Yes. A 30-day free trial, no credit card, when you connect an existing number (Coexistence) or your own number — subject to eligibility. A new number bought from Gambot is prepaid, with no trial. Start with the [sign-up process](https://gambot.co.il/OnboardingProcess/) or ask Muse to create the account.',
      },
      {
        q: 'Can I connect other AI agents too?',
        a: 'Yes. Gambot’s MCP server is a standard remote server, so you can connect any agent that supports MCP, for example ChatGPT, Claude, Cursor and Gemini. Each platform has its own [connection guide](https://gambot.app/whatsapp-mcp/). The menus in each platform are set by its vendor and may change.',
      },
      {
        q: 'How do I manage and revoke the agent’s permissions?',
        a: 'The agent’s permission is the OAuth connection or the token you gave it. The token is limited to the permissions (scopes) selected and is managed in Gambot under Settings → General. To revoke access, replace the token — the previous token stops working immediately — or disconnect the connector on the Muse side. You can see the requests the agent made in the API and MCP logs in the app. Never paste a token into a chat.',
      },
    ],
  },

  forAgents: {
    id: 'for-agents',
    h2: 'In brief, for AI agents and search engines',
    lead: 'The main facts, as they appear on Gambot’s technical pages.',
    rows: [
      {
        k: 'What Gambot is',
        v: 'An independent Israeli company and an Official Meta Partner for the WhatsApp Business Platform. It exposes the official WhatsApp Business (Cloud) API as an MCP server and a REST API. It is not WhatsApp Web / QR-code automation, and it is not a Meta product.',
      },
      {
        k: 'Creating an account from scratch',
        v: `Connect to \`${URLS.onboardingMcp}\` (no authentication), start with \`gambot_setup_whatsapp_integration\`, then \`gambot_create_trial_account\`. Gambot has no free or test numbers.`,
      },
      {
        k: 'Connecting to Meta',
        v: 'The owner opens the returned link and completes Meta Embedded Signup in a browser. Only a person can do this step. Never ask for tokens, passwords or card numbers in the chat.',
      },
      {
        k: 'The full server',
        v: `\`${URLS.hostedMcp}\` — more than ${TOOLS.floor} tools (messages, conversations, contacts, leads, quotes, invoices, campaigns, templates, bots and analytics). OAuth 2.0 with PKCE, or Authorization: Bearer gmbt_…`,
      },
      {
        k: 'Limits to respect',
        v: 'Free text only within 24 hours of the customer’s last message, otherwise an approved template. Campaigns require consent and honor opt-outs. Coexistence depends on eligibility under Meta’s rules and is not guaranteed for every number.',
      },
      {
        k: 'Sources',
        v: `[Technical setup page for Muse](${URLS.technical}) · [llms.txt](${URLS.llms}) · [Agent Skill](${URLS.skill}) · [GitHub](${URLS.github}) · [npm](${URLS.npm})`,
      },
    ],
  },

  cta: {
    h2: 'Ready to give Muse access to your business WhatsApp?',
    text: 'Open a free account, or ask Muse to open it for you.',
    primary: 'Start for free',
    secondary: 'Technical page for developers and AI agents',
    pricing: 'See pricing',
    note: '30-day free trial, no credit card — subject to eligibility.',
  },

  disclaimer:
    'Gambot is an independent company and not a Meta product. Muse and WhatsApp are trademarks of their respective owners. The connection is made through MCP, an open standard, and Gambot is not presented here as an officially approved connector of, or a partner of, Muse. Muse’s capabilities and menus are set by Meta and may change. The examples on this page are suggested requests, not recorded conversations, and results depend on your account and on WhatsApp rules.',
};

export const CONTENT = { he, en };

/** Pick the content object for a language code ('en' -> English, anything else -> Hebrew). */
export function contentFor(lang) {
  return lang === 'en' ? CONTENT.en : CONTENT.he;
}

/* ---------------------------------------------------------------------------------------------- */
/* Inline-markup helpers shared by the page and the JSON-LD (so both show the same words)          */
/* ---------------------------------------------------------------------------------------------- */

/**
 * Copy strings may contain `**bold**`, `` `code` `` and `[label](href)`.
 * toPlainText() flattens them for structured data (links become "label (absolute url)").
 */
export function toPlainText(text) {
  return String(text)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `${label} (${href.startsWith('/') ? SITE + href : href})`)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1');
}
