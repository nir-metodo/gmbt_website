import { MCP, HOSTED_MCP, ONBOARDING_MCP, ctaCreate } from './_common';
import { base, utm, related, strong } from './mcpPlatforms';
import {
  ENDPOINTS, SKILL_RAW, canBlock, canBlockHe, limitsBlock, limitsBlockHe, trialBlock, trialBlockHe,
  agentReaderBlock, agentReaderBlockHe, relatedHe,
} from './_agentCommon';

/**
 * Agent / assistant / workflow platform pages: Instinct, Poke, Town, Grok, Manus, Perplexity, OpenClaw, n8n,
 * Make, Zapier, Microsoft Copilot Studio. Every page is built by `mk()` from a small config so the structure
 * (and the claims) stay identical.
 *
 * Claims policy: each page documents the Gambot side (endpoints, flow, limits) and the platform's OWN documented
 * way of adding a remote MCP server / calling an HTTPS API (researched from the platform's docs, Dec 2026). No
 * "tested with" or "official partner" claim is made; where a platform does not document MCP itself (Instinct) the
 * page says so. Menus change, so the platform's own docs stay the source of truth for exact UI labels.
 */

const REST_SNIPPET =
  'POST https://api.gambot.co.il/api/v1/messages/send-text\nAuthorization: Bearer <GAMBOT_TOKEN>\nContent-Type: application/json\n\n{ "to": "12025550123", "text": "Your booking is confirmed." }\n\n# Outside the 24-hour window use /messages/send-template with an approved templateId.';

const STEP_META = {
  title: 'You connect WhatsApp to Meta',
  text: 'Open the secure link the agent gives you and complete Meta\u2019s Embedded Signup in the browser. This is a one-time step that Meta requires a person to approve.',
};
const STEP_META_HE = {
  title: 'אתם מחברים את הוואטסאפ ל‑Meta',
  text: 'פתחו את הקישור המאובטח שהסוכן נותן והשלימו בדפדפן את ה‑Embedded Signup של Meta. זה שלב חד פעמי שבו Meta דורשת שאדם יאשר.',
};
const STEP_FIRST = {
  title: 'First action',
  text: 'Once WhatsApp is connected, sign in with OAuth (or use your token) and ask: \u201CSend a WhatsApp message to +1\u2026\u201D. Messages outside the 24-hour window use an approved template.',
};
const STEP_FIRST_HE = {
  title: 'פעולה ראשונה',
  text: 'אחרי שהוואטסאפ מחובר, התחברו עם OAuth (או השתמשו בטוקן) ובקשו: “שלח הודעת וואטסאפ ל‑+972…”. הודעות מחוץ לחלון 24 השעות נשלחות עם תבנית מאושרת.',
};

const PROMPTS = [
  { user: 'Set up WhatsApp for my business with Gambot. Use the onboarding endpoint ' + ONBOARDING_MCP + '.' },
  { user: 'I opened the Meta link. Is my WhatsApp number connected now, and what is the next step?' },
  { user: 'Is the 24-hour window open for this customer, or do I need to send a template?' },
];
const PROMPTS_HE = [
  { user: 'הגדר לי וואטסאפ לעסק עם גמבוט. השתמש בכתובת ה‑onboarding ' + ONBOARDING_MCP + '.' },
  { user: 'פתחתי את הקישור של Meta. האם המספר שלי מחובר עכשיו, ומה הצעד הבא?' },
  { user: 'האם חלון ה‑24 שעות פתוח ללקוח הזה, או שצריך לשלוח תבנית?' },
];

const mk = (c) => {
  const b = base({
    key: c.key, slug: c.key, platform: c.name,
    h1: c.h1, title: c.title, description: c.description, keywords: c.keywords,
    badge: c.badge, subhead: c.subhead,
    primary: { label: 'Create a free account \u2192', href: utm('/OnboardingProcess/', c.utm || c.key, 'platform'), event: 'create_account_click', eventParams: { client: c.key } },
    chips: c.chips,
  });
  const faqCommon = [
    { q: 'Is this the official WhatsApp Business API?', a: 'Yes. Gambot is an Official Meta Partner running on the official WhatsApp Business (Cloud) API. There is no WhatsApp Web session and no QR code.' },
    { q: 'Do I need an API key before I start?', a: 'No. The onboarding endpoint (' + ONBOARDING_MCP + ') needs no authentication and can create a free-trial Gambot account. After WhatsApp is connected you sign in with OAuth (or use your token) on ' + HOSTED_MCP + ' to unlock the full tool set.' },
    { q: 'Can I keep using the WhatsApp Business app on my phone?', a: 'Yes, with WhatsApp Coexistence: the same number can stay active in the WhatsApp Business app while it is connected to the official API through Gambot.' },
  ];
  const faqCommonHe = [
    { q: 'האם זה ה‑WhatsApp Business API הרשמי?', a: 'כן. גמבוט היא Meta Business Solution Provider שרצה על WhatsApp Business (Cloud) API הרשמי. אין חיבור WhatsApp Web ואין קוד QR.' },
    { q: 'האם צריך מפתח API לפני שמתחילים?', a: 'לא. כתובת ה‑onboarding (' + ONBOARDING_MCP + ') לא דורשת אימות ויכולה ליצור חשבון ניסיון חינם בגמבוט. אחרי שהוואטסאפ מחובר מתחברים עם OAuth (או בטוקן) ב‑' + HOSTED_MCP + ' לפתיחת כל הכלים.' },
    { q: 'אפשר להמשיך להשתמש באפליקציית WhatsApp Business בטלפון?', a: 'כן, באמצעות WhatsApp Coexistence: אותו מספר יכול להישאר פעיל באפליקציית WhatsApp Business כשהוא מחובר ל‑API הרשמי דרך גמבוט.' },
  ];
  const sec = c.ctaSecondary || { label: 'WhatsApp MCP overview', href: MCP, event: 'mcp_cta_click' };
  return {
    ...b,
    blocks: [
      { type: 'prose', title: 'How Gambot works with ' + c.name, paragraphs: c.intro },
      c.can || canBlock(),
      { type: 'steps', title: 'Setup', steps: [...c.steps, ...(c.tail || [STEP_META, STEP_FIRST])] },
      { type: 'code', title: c.codeTitle || 'Gambot remote MCP endpoints', code: c.code || ENDPOINTS() },
      { type: 'prompts', title: 'Example requests', note: 'These are suggestions for what to ask, not recorded conversations.', prompts: c.prompts || PROMPTS },
      { type: 'bullets', title: 'Good to know', bullets: c.notes },
      limitsBlock,
      agentReaderBlock,
      trialBlock,
      related(c.key),
      { type: 'cta', title: 'Connect your business WhatsApp', text: 'Create a free Gambot account, or ask your agent to do it for you, and connect your number to Meta in minutes.', primary: ctaCreate, secondary: sec },
    ],
    faq: [c.faqX, ...faqCommon],
    he: {
      hero: {
        badge: c.badge,
        h1: c.h1He,
        subhead: c.subheadHe,
        primary: { label: 'צור חשבון חינם →' },
        secondary: { label: 'סקירת WhatsApp MCP' },
        chips: c.chipsHe || c.chips,
      },
      blocks: [
        { title: 'איך גמבוט עובד עם ' + c.name, paragraphs: c.introHe },
        c.canHe || canBlockHe(),
        { title: 'הגדרה', steps: [...c.stepsHe, ...(c.tailHe || [STEP_META_HE, STEP_FIRST_HE])] },
        { title: c.codeTitleHe || 'כתובות ה‑MCP המרוחק של גמבוט' },
        { title: 'דוגמאות לבקשות', note: 'אלו הצעות מה לבקש, לא שיחות שהתקיימו.', prompts: c.promptsHe || PROMPTS_HE },
        { title: 'כדאי לדעת', bullets: c.notesHe },
        limitsBlockHe,
        agentReaderBlockHe,
        trialBlockHe,
        relatedHe,
        {
          title: 'חברו את הוואטסאפ העסקי שלכם',
          text: 'צרו חשבון גמבוט חינם, או בקשו מהסוכן לעשות זאת בשבילכם, וחברו את המספר ל‑Meta תוך דקות.',
          primary: { label: 'צור חשבון חינם →' },
          secondary: { label: c.ctaSecondaryHe || 'סקירת WhatsApp MCP' },
        },
      ],
      faq: [c.faqXHe, ...faqCommonHe],
    },
  };
};

/* ------------------------------------------------------------------------------------------- */
export const instinct = mk({
  key: 'instinct', name: 'Instinct',
  h1: 'WhatsApp for Instinct \u2014 connect your business WhatsApp with Gambot',
  h1He: 'וואטסאפ ל‑Instinct — חברו את הוואטסאפ העסקי שלכם עם גמבוט',
  title: 'WhatsApp MCP for Instinct \u2014 Connect Instinct to WhatsApp Business | Gambot',
  description: 'Let your personal AI agent Instinct set up the official WhatsApp Business API with Gambot: create a free-trial account, connect your business number to Meta with one link, and check the connection. No API key to start.',
  keywords: 'Instinct WhatsApp, Instinct AI agent WhatsApp Business, connect Instinct to WhatsApp, Instinct MCP WhatsApp, WhatsApp API for Instinct, personal AI agent WhatsApp Business',
  badge: 'Model Context Protocol \u00B7 Instinct',
  subhead: 'Ask your agent in ' + strong('Instinct') + ' to set up WhatsApp for your business. It creates the Gambot account and hands you one link to connect your number to Meta \u2014 no API key and no sales call.',
  subheadHe: 'בקשו מהסוכן שלכם ב‑<strong style="color:#e9edef">Instinct</strong> להגדיר וואטסאפ לעסק. הוא יוצר את חשבון גמבוט ונותן לכם קישור אחד לחיבור המספר ל‑Meta — בלי מפתח API ובלי שיחת מכירה.',
  chips: ['personal AI agent', 'remote MCP', 'no API key to start', 'official WhatsApp API'],
  chipsHe: ['סוכן AI אישי', 'MCP מרוחק', 'ללא מפתח API בהתחלה', 'WhatsApp API רשמי'],
  intro: [
    'Instinct is a personal AI agent you message (text or call). Gambot is an Official Meta Partner for the WhatsApp Business Platform that exposes the official WhatsApp Business API as a remote MCP server, so an agent like Instinct can set up WhatsApp for a business owner: create a free-trial Gambot account, hand over one link to connect the business number to Meta, and check that the connection is live.',
    'Instinct does not publish its own MCP documentation, so this page lists the ways other vendors report connecting to it. Gambot publishes standard Streamable HTTP endpoints; we have not published a tested-compatibility claim for Instinct. If the flow on your account differs, the endpoints below are the part that stays the same.',
  ],
  introHe: [
    'Instinct הוא סוכן AI אישי שאליו שולחים הודעות (או מתקשרים). גמבוט היא Meta Business Solution Provider רשמית שחושפת את WhatsApp Business API הרשמי כשרת MCP מרוחק, ולכן סוכן כמו Instinct יכול להגדיר וואטסאפ לבעל עסק: ליצור חשבון ניסיון חינם בגמבוט, לתת קישור אחד לחיבור מספר העסק ל‑Meta, ולבדוק שהחיבור פעיל.',
    'Instinct לא מפרסם תיעוד MCP משלו, ולכן הדף מפרט דרכי חיבור שגורמים אחרים מדווחים עליהן. גמבוט מפרסמת כתובות Streamable HTTP סטנדרטיות; לא פרסמנו הצהרת תאימות בדוקה ל‑Instinct. אם התהליך בחשבון שלכם שונה, הכתובות שלמטה הן החלק שנשאר זהה.',
  ],
  steps: [
    { title: 'Check what your account shows', text: 'Open Settings in Instinct. If your account shows MCP connections, add a server there; some invite-only accounts do not show it yet.' },
    { title: 'Add Gambot', text: 'In MCP connections add a server with the onboarding URL (new to Gambot) or the main URL (existing account). No MCP connections section? Text Instinct: \u201CConnect to the Gambot MCP server at ' + ONBOARDING_MCP + '\u201D and complete any sign-in it asks for.' },
    { title: 'Or let Instinct read the Gambot skill', text: 'Text: \u201CSet up ' + SKILL_RAW + '\u201D. The skill teaches an agent the whole path: account, Meta link, first message. Other vendors document this pattern for Instinct.' },
    { title: 'Keep secrets out of the chat', text: 'If a token is needed, save it where Instinct keeps secrets (a private Vault link), never in the message itself.' },
  ],
  stepsHe: [
    { title: 'בדקו מה החשבון שלכם מציג', text: 'ב‑Instinct פתחו את ההגדרות. אם בחשבון שלכם יש MCP connections, הוסיפו שם שרת; בחלק מהחשבונות בהזמנה הסעיף עדיין לא מופיע.' },
    { title: 'הוסיפו את גמבוט', text: 'ב‑MCP connections הוסיפו שרת עם כתובת ה‑onboarding (חדשים בגמבוט) או הכתובת הראשית (חשבון קיים). אין סעיף כזה? שלחו ל‑Instinct: “התחבר לשרת ה‑MCP של גמבוט בכתובת ' + ONBOARDING_MCP + '” והשלימו כל התחברות שהוא מבקש.' },
    { title: 'או תנו ל‑Instinct לקרוא את ה‑Skill של גמבוט', text: 'שלחו: “Set up ' + SKILL_RAW + '”. ה‑Skill מלמד סוכן את כל המסלול: חשבון, קישור Meta, הודעה ראשונה. גורמים אחרים מתעדים דפוס כזה עם Instinct.' },
    { title: 'השאירו סודות מחוץ לצ׳אט', text: 'אם נדרש טוקן, שמרו אותו במקום שבו Instinct שומר סודות (קישור Vault פרטי), לא בגוף ההודעה.' },
  ],
  code: ENDPOINTS('\n\n# Gambot skill an agent can read (account -> Meta link -> first message)\n' + SKILL_RAW),
  notes: [
    'Instinct does not publish MCP documentation, and some invite-only accounts do not show MCP connections yet. If yours does not, use the chat route or the skill route above.',
    'Gambot is not affiliated with Instinct. These steps combine Instinct\u2019s behavior as reported by other vendors with Gambot\u2019s own endpoints; if something differs on your account, write to info@gambot.co.il.',
    'Because Instinct acts for you, ask it to confirm the recipient and the exact wording before it sends any WhatsApp message.',
  ],
  notesHe: [
    'Instinct לא מפרסם תיעוד MCP, ובחלק מהחשבונות בהזמנה הסעיף MCP connections עדיין לא מופיע. אם אצלכם הוא לא מופיע, השתמשו במסלול הצ׳אט או במסלול ה‑Skill שלמעלה.',
    'גמבוט אינה קשורה ל‑Instinct. השלבים משלבים את התנהגות Instinct כפי שגורמים אחרים מדווחים עליה עם הכתובות של גמבוט; אם משהו שונה בחשבון שלכם, כתבו ל‑info@gambot.co.il.',
    'מכיוון ש‑Instinct פועל בשמכם, בקשו ממנו לאשר את הנמען ואת הנוסח המדויק לפני שהוא שולח הודעת וואטסאפ.',
  ],
  faqX: { q: 'Does Instinct support MCP?', a: 'Instinct does not publish MCP documentation. Other vendors report that some accounts have Settings \u2192 MCP connections and that you can send Instinct an MCP link in the chat. Gambot\u2019s endpoints are standard Streamable HTTP, so the same URLs apply however the connection is made.' },
  faqXHe: { q: 'האם Instinct תומך ב‑MCP?', a: 'Instinct לא מפרסם תיעוד MCP. גורמים אחרים מדווחים שבחלק מהחשבונות יש Settings ← MCP connections, ושאפשר לשלוח ל‑Instinct קישור MCP בצ׳אט. הכתובות של גמבוט הן Streamable HTTP סטנדרטי, ולכן אותן כתובות רלוונטיות בכל דרך שבה החיבור נעשה.' },
});

/* ------------------------------------------------------------------------------------------- */
export const poke = mk({
  key: 'poke', name: 'Poke',
  h1: 'WhatsApp MCP for Poke \u2014 connect your business WhatsApp with Gambot',
  h1He: 'WhatsApp MCP ל‑Poke — חברו את הוואטסאפ העסקי שלכם עם גמבוט',
  title: 'WhatsApp MCP for Poke \u2014 Connect Poke to WhatsApp Business | Gambot',
  description: 'Add Gambot to Poke as a custom MCP integration: your Poke agent creates a free-trial account, gives you one link to connect your business WhatsApp number to Meta, and checks the connection. Official WhatsApp Business API.',
  keywords: 'Poke WhatsApp, Poke MCP WhatsApp Business, connect Poke to WhatsApp, Poke Interaction Co MCP integration, WhatsApp API for Poke',
  badge: 'Model Context Protocol \u00B7 Poke',
  subhead: 'Add Gambot to ' + strong('Poke') + ' as a custom integration and ask it to set up WhatsApp for your business \u2014 account, Meta link and connection check, no API key to start.',
  subheadHe: 'הוסיפו את גמבוט ל‑<strong style="color:#e9edef">Poke</strong> כאינטגרציה מותאמת, ובקשו ממנו להגדיר וואטסאפ לעסק — חשבון, קישור Meta ובדיקת חיבור, בלי מפתח API בהתחלה.',
  chips: ['custom MCP integration', 'web form or CLI', 'no API key to start', 'official WhatsApp API'],
  chipsHe: ['אינטגרציית MCP מותאמת', 'טופס או CLI', 'ללא מפתח API בהתחלה', 'WhatsApp API רשמי'],
  ctaSecondary: { label: 'Add to Poke (prefilled link)', href: 'https://poke.com/integrations/new?name=Gambot&url=' + encodeURIComponent(ONBOARDING_MCP), event: 'mcp_cta_click' },
  ctaSecondaryHe: 'הוספה ל‑Poke (קישור ממולא מראש)',
  intro: [
    'Poke is a hosted personal AI assistant that supports custom MCP servers. Add Gambot as an integration and Poke can set up WhatsApp for a business owner: create a free-trial Gambot account, hand over one link to connect the number to Meta, and check the connection.',
    'Poke documents three ways to add an MCP server \u2014 the web form, the CLI and a prefilled link \u2014 and all three work with the Gambot URLs below.',
  ],
  introHe: [
    'Poke הוא עוזר AI אישי מתארח שתומך בשרתי MCP מותאמים. הוסיפו את גמבוט כאינטגרציה ו‑Poke יכול להגדיר וואטסאפ לבעל עסק: ליצור חשבון ניסיון חינם בגמבוט, לתת קישור אחד לחיבור המספר ל‑Meta, ולבדוק את החיבור.',
    'Poke מתעד שלוש דרכים להוסיף שרת MCP — הטופס באתר, ה‑CLI וקישור ממולא מראש — ושלושתן מתאימות לכתובות של גמבוט שלמטה.',
  ],
  steps: [
    { title: 'Open the integration form', text: 'Go to poke.com/integrations/new (Settings \u2192 Connections \u2192 Integrations).' },
    { title: 'Fill in the form', text: 'Name: Gambot. MCP Server URL: the onboarding URL if you are new to Gambot, or the main URL for an existing account. Leave the API key empty unless you use a Gambot token.' },
    { title: 'Create the integration', text: 'Click Create Integration. Poke connects and discovers the tools. For an existing account, sign in with OAuth when asked (or paste your gmbt_ token as the API key).' },
    { title: 'Or use the CLI or the prefilled link', text: 'Run the CLI command below, or open the prefilled link and just click Create.' },
  ],
  stepsHe: [
    { title: 'פתחו את טופס האינטגרציה', text: 'היכנסו ל‑poke.com/integrations/new (Settings ← Connections ← Integrations).' },
    { title: 'מלאו את הטופס', text: 'Name: Gambot. MCP Server URL: כתובת ה‑onboarding אם אתם חדשים בגמבוט, או הכתובת הראשית לחשבון קיים. השאירו את ה‑API key ריק אלא אם אתם משתמשים בטוקן של גמבוט.' },
    { title: 'צרו את האינטגרציה', text: 'לחצו Create Integration. Poke מתחבר ומגלה את הכלים. בחשבון קיים התחברו עם OAuth כשמתבקש (או הדביקו את הטוקן gmbt_ כ‑API key).' },
    { title: 'או השתמשו ב‑CLI או בקישור הממולא מראש', text: 'הריצו את פקודת ה‑CLI שלמטה, או פתחו את הקישור הממולא מראש ולחצו Create.' },
  ],
  code: ENDPOINTS('\n\n# Poke CLI\nnpx poke@latest mcp add ' + ONBOARDING_MCP + ' -n "Gambot"\n\n# Prefilled link\nhttps://poke.com/integrations/new?name=Gambot&url=' + ONBOARDING_MCP),
  notes: [
    'Poke is fully hosted, so an MCP server needs a public HTTPS address. Gambot\u2019s endpoints are public.',
    'Use the URLs exactly as listed (they end in /mcp and use Streamable HTTP). Poke\u2019s docs show an /sse path only as an example URL.',
    'Once the integration is saved, Poke discovers and syncs the server\u2019s tools automatically.',
  ],
  notesHe: [
    'Poke מתארח במלואו, ולכן לשרת MCP צריכה להיות כתובת HTTPS ציבורית. הכתובות של גמבוט ציבוריות.',
    'השתמשו בכתובות בדיוק כפי שהן רשומות (הן מסתיימות ב‑/mcp ועובדות ב‑Streamable HTTP). בתיעוד של Poke נתיב /sse מופיע רק ככתובת לדוגמה.',
    'אחרי ששומרים את האינטגרציה, Poke מגלה ומסנכרן את הכלים של השרת אוטומטית.',
  ],
  faqX: { q: 'How do I add Gambot to Poke?', a: 'Go to poke.com/integrations/new, enter the name Gambot and the MCP server URL (' + ONBOARDING_MCP + ' for a new account, or ' + HOSTED_MCP + ' for an existing one), and click Create Integration. You can also use npx poke@latest mcp add or a prefilled link.' },
  faqXHe: { q: 'איך מוסיפים את גמבוט ל‑Poke?', a: 'היכנסו ל‑poke.com/integrations/new, הזינו את השם Gambot ואת כתובת שרת ה‑MCP (' + ONBOARDING_MCP + ' לחשבון חדש, או ' + HOSTED_MCP + ' לחשבון קיים) ולחצו Create Integration. אפשר גם להשתמש ב‑npx poke@latest mcp add או בקישור ממולא מראש.' },
});

/* ------------------------------------------------------------------------------------------- */
export const town = mk({
  key: 'town', name: 'Town',
  h1: 'WhatsApp MCP for Town \u2014 connect your business WhatsApp with Gambot',
  h1He: 'WhatsApp MCP ל‑Town — חברו את הוואטסאפ העסקי שלכם עם גמבוט',
  title: 'WhatsApp MCP for Town \u2014 Connect Town to WhatsApp Business | Gambot',
  description: 'Add Gambot to Town as a custom MCP integration: your Townie creates a free-trial account, gives you one link to connect your business WhatsApp number to Meta, and checks the connection. Official WhatsApp Business API.',
  keywords: 'Town WhatsApp, Town AI MCP WhatsApp Business, connect Town to WhatsApp, Townie WhatsApp integration, WhatsApp API for Town',
  badge: 'Model Context Protocol \u00B7 Town',
  subhead: 'Add Gambot to ' + strong('Town') + ' as a custom integration and let your Townie set up WhatsApp for your business \u2014 account, Meta link and connection check.',
  subheadHe: 'הוסיפו את גמבוט ל‑<strong style="color:#e9edef">Town</strong> כאינטגרציה מותאמת ותנו ל‑Townie שלכם להגדיר וואטסאפ לעסק — חשבון, קישור Meta ובדיקת חיבור.',
  chips: ['custom MCP integration', 'Streamable HTTP', 'OAuth', 'official WhatsApp API'],
  chipsHe: ['אינטגרציית MCP מותאמת', 'Streamable HTTP', 'OAuth', 'WhatsApp API רשמי'],
  intro: [
    'Town runs an AI assistant (your \u201CTownie\u201D) with routines, and supports custom MCP servers for services it does not integrate natively. Add Gambot as a custom integration and the Townie can set up WhatsApp for a business owner: create a free-trial Gambot account, hand over one link to connect the number to Meta, and check the connection.',
    'Town talks to MCP servers over Streamable HTTP only, which is what Gambot\u2019s endpoints use (the URLs end in /mcp).',
  ],
  introHe: [
    'Town מפעילה עוזר AI (ה‑“Townie” שלכם) עם רוטינות, ותומכת בשרתי MCP מותאמים לשירותים שאינם משולבים בה. הוסיפו את גמבוט כאינטגרציה מותאמת וה‑Townie יכול להגדיר וואטסאפ לבעל עסק: ליצור חשבון ניסיון חינם בגמבוט, לתת קישור אחד לחיבור המספר ל‑Meta, ולבדוק את החיבור.',
    'Town מתחברת לשרתי MCP רק דרך Streamable HTTP, וזה מה שהכתובות של גמבוט משתמשות בו (הן מסתיימות ב‑/mcp).',
  ],
  steps: [
    { title: 'Check your plan', text: 'Custom MCP servers need a paid Town plan (not the personal Free plan), or a team plan that covers you.' },
    { title: 'Add the integration', text: 'Go to Integrations (Powers \u2192 Integrations) and choose Add an integration. Paste the Gambot URL (onboarding URL if you are new, main URL for an existing account) and click Continue.' },
    { title: 'Sign in if asked', text: 'If the server asks for sign-in, Town runs the OAuth flow for you. The onboarding URL needs no sign-in.' },
    { title: 'Turn it on', text: 'Enable the server in your routine\u2019s MCP servers card, or in Assistant Settings \u2192 Capabilities & behavior \u2192 MCP servers.' },
  ],
  stepsHe: [
    { title: 'בדקו את המסלול שלכם', text: 'שרתי MCP מותאמים דורשים מסלול בתשלום ב‑Town (לא מסלול Free אישי), או מסלול צוות שמכסה אתכם.' },
    { title: 'הוסיפו את האינטגרציה', text: 'היכנסו ל‑Integrations (Powers ← Integrations) ובחרו Add an integration. הדביקו את הכתובת של גמבוט (כתובת ה‑onboarding אם אתם חדשים, הכתובת הראשית לחשבון קיים) ולחצו Continue.' },
    { title: 'התחברו אם מתבקש', text: 'אם השרת מבקש התחברות, Town מריצה עבורכם את תהליך ה‑OAuth. כתובת ה‑onboarding לא דורשת התחברות.' },
    { title: 'הפעילו אותו', text: 'הפעילו את השרת בכרטיס ה‑MCP servers של הרוטינה שלכם, או ב‑Assistant Settings ← Capabilities & behavior ← MCP servers.' },
  ],
  notes: [
    'Town supports Streamable HTTP only. The older HTTP+SSE transport (/sse endpoints) is not supported; Gambot\u2019s URLs are Streamable HTTP.',
    'If Town shows an error about a disallowed redirect URL or a failed client registration during OAuth, write to info@gambot.co.il with the message.',
    'Town MCP (Town as a server other agents can use) is a separate feature from adding Gambot to Town.',
  ],
  notesHe: [
    'Town תומכת רק ב‑Streamable HTTP. טרנספורט HTTP+SSE הישן (כתובות /sse) אינו נתמך; הכתובות של גמבוט הן Streamable HTTP.',
    'אם Town מציגה שגיאה על redirect URL אסור או על רישום לקוח שנכשל במהלך ה‑OAuth, כתבו ל‑info@gambot.co.il עם הודעת השגיאה.',
    'Town MCP (Town כשרת שסוכנים אחרים משתמשים בו) הוא יכולת נפרדת מהוספת גמבוט אל Town.',
  ],
  faqX: { q: 'Does Town need a paid plan to add Gambot?', a: 'Town\u2019s docs say custom MCP servers are not available on the personal Free plan; a paid plan, or a team plan that covers you, is required. Built-in integrations still work on Free.' },
  faqXHe: { q: 'האם צריך מסלול בתשלום ב‑Town כדי להוסיף את גמבוט?', a: 'לפי התיעוד של Town, שרתי MCP מותאמים אינם זמינים במסלול Free האישי; נדרש מסלול בתשלום, או מסלול צוות שמכסה אתכם. אינטגרציות מובנות ממשיכות לעבוד גם ב‑Free.' },
});

/* ------------------------------------------------------------------------------------------- */
export const grok = mk({
  key: 'grok', name: 'Grok',
  h1: 'WhatsApp MCP for Grok \u2014 connect Grok to WhatsApp Business with Gambot',
  h1He: 'WhatsApp MCP ל‑Grok — חברו את Grok ל‑WhatsApp Business עם גמבוט',
  title: 'WhatsApp MCP for Grok \u2014 Connect Grok to WhatsApp Business | Gambot',
  description: 'Add Gambot to Grok as a custom MCP connector (app, CLI or API): Grok creates a free-trial account, gives you one link to connect your business WhatsApp number to Meta, and checks the connection. Official WhatsApp Business API.',
  keywords: 'Grok WhatsApp, Grok MCP WhatsApp Business, connect Grok to WhatsApp, Grok custom MCP connector, grok mcp add, xAI remote MCP WhatsApp',
  badge: 'Model Context Protocol \u00B7 Grok',
  subhead: 'Add Gambot to ' + strong('Grok') + ' as a custom MCP connector \u2014 in the Grok app, the Grok CLI or the API \u2014 and ask it to set up WhatsApp for your business.',
  subheadHe: 'הוסיפו את גמבוט ל‑<strong style="color:#e9edef">Grok</strong> כמחבר MCP מותאם — באפליקציית Grok, ב‑Grok CLI או ב‑API — ובקשו ממנו להגדיר וואטסאפ לעסק.',
  chips: ['custom MCP connector', 'grok mcp add', 'Remote MCP tools API', 'official WhatsApp API'],
  chipsHe: ['מחבר MCP מותאם', 'grok mcp add', 'Remote MCP tools API', 'WhatsApp API רשמי'],
  intro: [
    'Grok connects to remote MCP servers in three places: custom connectors in the Grok app, the grok CLI, and the remote MCP tool in the Grok API. Gambot works as a remote MCP server in all three: Grok can set up WhatsApp for a business owner \u2014 create a free-trial Gambot account, hand over one link to connect the number to Meta, and check the connection.',
    'The three surfaces do not share configuration, so a server added in the app is not available to your API calls.',
  ],
  introHe: [
    'Grok מתחבר לשרתי MCP מרוחקים בשלושה מקומות: מחברים מותאמים באפליקציית Grok, ה‑CLI של grok, וכלי ה‑MCP המרוחק ב‑API של Grok. גמבוט פועלת כשרת MCP מרוחק בכל השלושה: Grok יכול להגדיר וואטסאפ לבעל עסק — ליצור חשבון ניסיון חינם בגמבוט, לתת קישור אחד לחיבור המספר ל‑Meta, ולבדוק את החיבור.',
    'שלושת המשטחים לא חולקים הגדרות, ולכן שרת שהוספתם באפליקציה אינו זמין לקריאות ה‑API שלכם.',
  ],
  steps: [
    { title: 'In the Grok app', text: 'Go to grok.com/connectors, click New Connector, choose Custom, enter the Gambot URL and complete any sign-in.' },
    { title: 'In the Grok CLI', text: 'Run grok mcp add --transport http gambot with the Gambot URL (command below). OAuth is handled for you; or pass a static Authorization header.' },
    { title: 'In the Grok API', text: 'Add an mcp entry to the tools array with server_url and server_label (example below). Use allowed_tools to limit the model to the tools you want.' },
    { title: 'Business and Enterprise', text: 'A team admin must first provision the connector in console.x.ai under Grok Business \u2192 Connectors before members can connect.' },
  ],
  stepsHe: [
    { title: 'באפליקציית Grok', text: 'היכנסו ל‑grok.com/connectors, לחצו New Connector, בחרו Custom, הזינו את הכתובת של גמבוט והשלימו התחברות אם מתבקש.' },
    { title: 'ב‑Grok CLI', text: 'הריצו grok mcp add --transport http gambot עם הכתובת של גמבוט (הפקודה למטה). ה‑OAuth מטופל עבורכם; או העבירו header מסוג Authorization סטטי.' },
    { title: 'ב‑API של Grok', text: 'הוסיפו רשומת mcp למערך tools עם server_url ו‑server_label (דוגמה למטה). השתמשו ב‑allowed_tools כדי להגביל את המודל לכלים שתבחרו.' },
    { title: 'Business ו‑Enterprise', text: 'אדמין של הצוות צריך קודם להקצות את המחבר ב‑console.x.ai תחת Grok Business ← Connectors, ורק אז חברי הצוות יכולים להתחבר.' },
  ],
  code: ENDPOINTS('\n\n# Grok CLI\ngrok mcp add --transport http gambot ' + HOSTED_MCP + '\n# or with a token from an environment variable\ngrok mcp add --transport http gambot ' + HOSTED_MCP + ' --header "Authorization: Bearer $GAMBOT_TOKEN"\n\n# Grok API - entry in the tools array\n{ "type": "mcp", "server_url": "' + HOSTED_MCP + '", "server_label": "gambot", "authorization": "<GAMBOT_TOKEN from a secret>", "allowed_tools": ["gambot_check_window"] }'),
  notes: [
    'The MCP server must be reachable from the public internet. Gambot\u2019s hosted endpoints are.',
    'Check xAI\u2019s Remote MCP tools docs for how the authorization value is sent, and keep the token in a secret, never in the prompt.',
    'Use allowed_tools to give the model only the tools it needs (for example read-only ones) \u2014 the model has to keep every exposed tool definition in context.',
  ],
  notesHe: [
    'שרת ה‑MCP חייב להיות נגיש מהאינטרנט הציבורי. הכתובות המתארחות של גמבוט נגישות.',
    'בדקו בתיעוד Remote MCP tools של xAI איך ערך ה‑authorization נשלח, ושמרו את הטוקן כסוד, לעולם לא בפרומפט.',
    'השתמשו ב‑allowed_tools כדי לתת למודל רק את הכלים שהוא צריך (למשל כלי קריאה בלבד) — המודל צריך להחזיק בהקשר את כל הגדרות הכלים שנחשפו.',
  ],
  faqX: { q: 'How do I add Gambot to Grok?', a: 'In the Grok app go to grok.com/connectors, click New Connector, choose Custom and enter ' + HOSTED_MCP + ' (or ' + ONBOARDING_MCP + ' if you have no Gambot account yet). In the CLI use grok mcp add --transport http gambot with the same URL. The API takes an mcp entry with server_url in the tools array.' },
  faqXHe: { q: 'איך מוסיפים את גמבוט ל‑Grok?', a: 'באפליקציית Grok היכנסו ל‑grok.com/connectors, לחצו New Connector, בחרו Custom והזינו ' + HOSTED_MCP + ' (או ' + ONBOARDING_MCP + ' אם אין לכם עדיין חשבון גמבוט). ב‑CLI השתמשו ב‑grok mcp add --transport http gambot עם אותה כתובת. ב‑API מוסיפים רשומת mcp עם server_url למערך tools.' },
});

/* ------------------------------------------------------------------------------------------- */
export const manus = mk({
  key: 'manus', name: 'Manus',
  h1: 'WhatsApp MCP for Manus \u2014 connect Manus to WhatsApp Business with Gambot',
  h1He: 'WhatsApp MCP ל‑Manus — חברו את Manus ל‑WhatsApp Business עם גמבוט',
  title: 'WhatsApp MCP for Manus \u2014 Connect Manus to WhatsApp Business | Gambot',
  description: 'Add Gambot to Manus as a custom MCP connector by URL: Manus creates a free-trial account, gives you one link to connect your business WhatsApp number to Meta, and checks the connection. Official WhatsApp Business API.',
  keywords: 'Manus WhatsApp, Manus MCP WhatsApp Business, connect Manus to WhatsApp, Manus custom MCP connector, Add MCP by URL Manus, WhatsApp API for Manus',
  badge: 'Model Context Protocol \u00B7 Manus',
  subhead: 'Add Gambot to ' + strong('Manus') + ' with Connectors \u2192 Add MCP by URL and ask it to set up WhatsApp for your business.',
  subheadHe: 'הוסיפו את גמבוט ל‑<strong style="color:#e9edef">Manus</strong> דרך Connectors ← Add MCP by URL ובקשו ממנו להגדיר וואטסאפ לעסק.',
  chips: ['Add MCP by URL', 'custom connector', 'no API key to start', 'official WhatsApp API'],
  chipsHe: ['Add MCP by URL', 'מחבר מותאם', 'ללא מפתח API בהתחלה', 'WhatsApp API רשמי'],
  intro: [
    'Manus can connect to a remote MCP server by URL (Connectors \u2192 Create \u2192 Add MCP by URL). Add Gambot and Manus can set up WhatsApp for a business owner: create a free-trial Gambot account, hand over one link to connect the number to Meta, and check the connection.',
    'Manus also offers a Custom API option that stores a key or token for Manus to use; that is an alternative if you prefer to call the Gambot REST API instead of MCP.',
  ],
  introHe: [
    'Manus יכול להתחבר לשרת MCP מרוחק לפי כתובת (Connectors ← Create ← Add MCP by URL). הוסיפו את גמבוט ו‑Manus יכול להגדיר וואטסאפ לבעל עסק: ליצור חשבון ניסיון חינם בגמבוט, לתת קישור אחד לחיבור המספר ל‑Meta, ולבדוק את החיבור.',
    'ל‑Manus יש גם אפשרות Custom API ששומרת מפתח או טוקן לשימוש Manus; זו חלופה אם אתם מעדיפים לקרוא ל‑REST API של גמבוט במקום ל‑MCP.',
  ],
  steps: [
    { title: 'Open Connectors', text: 'In Manus open Connectors and choose Create. (Older Manus docs call this Settings \u2192 Integrations \u2192 Custom MCP Servers.)' },
    { title: 'Add MCP by URL', text: 'Choose Add MCP by URL, enter a server name (Gambot) and the Gambot URL: the onboarding URL if you are new, the main URL for an existing account.' },
    { title: 'Authentication', text: 'The onboarding URL needs none. For the main URL use your gmbt_ token as the API key / Bearer token, or sign in with OAuth where Manus offers it.' },
    { title: 'Let Manus test it', text: 'Manus tests the connection and lists the available tools. Then mention Gambot in your prompt like any other connector.' },
  ],
  stepsHe: [
    { title: 'פתחו את Connectors', text: 'ב‑Manus פתחו את Connectors ובחרו Create. (בתיעוד ישן יותר של Manus זה נקרא Settings ← Integrations ← Custom MCP Servers.)' },
    { title: 'Add MCP by URL', text: 'בחרו Add MCP by URL, הזינו שם שרת (Gambot) ואת הכתובת של גמבוט: כתובת ה‑onboarding אם אתם חדשים, הכתובת הראשית לחשבון קיים.' },
    { title: 'אימות', text: 'כתובת ה‑onboarding לא דורשת אימות. בכתובת הראשית השתמשו בטוקן gmbt_ שלכם כ‑API key / Bearer token, או התחברו עם OAuth במקום שבו Manus מציע זאת.' },
    { title: 'תנו ל‑Manus לבדוק', text: 'Manus בודק את החיבור ומציג את הכלים הזמינים. אחר כך הזכירו את גמבוט בפרומפט כמו כל מחבר אחר.' },
  ],
  notes: [
    'The server must be reachable over HTTPS \u2014 Gambot\u2019s hosted endpoints are.',
    'Only connect MCP servers you trust, and keep your token in the connector\u2019s credential field, never in the prompt.',
    'Connector screens change; Manus\u2019s own documentation is the source of truth for the exact labels.',
  ],
  notesHe: [
    'השרת צריך להיות נגיש ב‑HTTPS — הכתובות המתארחות של גמבוט נגישות.',
    'חברו רק שרתי MCP שאתם סומכים עליהם, ושמרו את הטוקן בשדה האישורים של המחבר, לעולם לא בפרומפט.',
    'מסכי המחברים משתנים; התיעוד של Manus עצמו הוא מקור האמת לשמות המדויקים.',
  ],
  faqX: { q: 'How do I add Gambot to Manus?', a: 'Open Connectors, choose Create \u2192 Add MCP by URL, enter the name Gambot and ' + HOSTED_MCP + ' (or ' + ONBOARDING_MCP + ' if you have no Gambot account yet), add your token if needed, and let Manus test the connection.' },
  faqXHe: { q: 'איך מוסיפים את גמבוט ל‑Manus?', a: 'פתחו Connectors, בחרו Create ← Add MCP by URL, הזינו את השם Gambot ואת ' + HOSTED_MCP + ' (או ' + ONBOARDING_MCP + ' אם אין לכם עדיין חשבון גמבוט), הוסיפו את הטוקן אם צריך, ותנו ל‑Manus לבדוק את החיבור.' },
});

/* ------------------------------------------------------------------------------------------- */
export const perplexity = mk({
  key: 'perplexity', name: 'Perplexity',
  h1: 'WhatsApp MCP for Perplexity \u2014 connect Perplexity to WhatsApp Business with Gambot',
  h1He: 'WhatsApp MCP ל‑Perplexity — חברו את Perplexity ל‑WhatsApp Business עם גמבוט',
  title: 'WhatsApp MCP for Perplexity \u2014 Connect Perplexity to WhatsApp Business | Gambot',
  description: 'Add Gambot to Perplexity as a custom remote MCP connector: Perplexity creates a free-trial account, gives you one link to connect your business WhatsApp number to Meta, and checks the connection. Official WhatsApp Business API.',
  keywords: 'Perplexity WhatsApp, Perplexity MCP WhatsApp Business, connect Perplexity to WhatsApp, Perplexity custom remote connector, WhatsApp API for Perplexity',
  badge: 'Model Context Protocol \u00B7 Perplexity',
  subhead: 'Add Gambot to ' + strong('Perplexity') + ' as a custom remote MCP connector and ask it to set up WhatsApp for your business.',
  subheadHe: 'הוסיפו את גמבוט ל‑<strong style="color:#e9edef">Perplexity</strong> כמחבר MCP מרוחק מותאם ובקשו ממנו להגדיר וואטסאפ לעסק.',
  chips: ['custom remote connector', 'Streamable HTTP', 'OAuth or API key', 'official WhatsApp API'],
  chipsHe: ['מחבר מרוחק מותאם', 'Streamable HTTP', 'OAuth או API key', 'WhatsApp API רשמי'],
  intro: [
    'Perplexity lets you add a custom remote connector for any service with a compatible MCP server. Add Gambot and Perplexity can set up WhatsApp for a business owner: create a free-trial Gambot account, hand over one link to connect the number to Meta, and check the connection.',
    'A connector can be added for your own account, or by an administrator for the whole organization.',
  ],
  introHe: [
    'Perplexity מאפשרת להוסיף מחבר מרוחק מותאם לכל שירות עם שרת MCP תואם. הוסיפו את גמבוט ו‑Perplexity יכולה להגדיר וואטסאפ לבעל עסק: ליצור חשבון ניסיון חינם בגמבוט, לתת קישור אחד לחיבור המספר ל‑Meta, ולבדוק את החיבור.',
    'אפשר להוסיף מחבר לחשבון האישי שלכם, או שאדמין יוסיף אותו לכל הארגון.',
  ],
  steps: [
    { title: 'Open Plugins', text: 'In Perplexity open Plugins in the sidebar, then Add custom \u2192 Add MCP connector, and choose Remote. (Organization admins: Organization settings \u2192 Connectors \u2192 Custom connector.)' },
    { title: 'Name and URL', text: 'Enter a name (Gambot) and the Gambot URL \u2014 it must start with https://. Use the onboarding URL if you are new, the main URL for an existing account.' },
    { title: 'Advanced settings', text: 'Under Advanced choose Streamable HTTP as the transport, and the authentication your account needs: None for the onboarding URL; OAuth or an API key (your gmbt_ token, sent as a bearer token) for the main URL.' },
    { title: 'Add as plugin', text: 'Tick the acknowledgement box and select Add as plugin, then open the connector\u2019s card to sign in if needed.' },
  ],
  stepsHe: [
    { title: 'פתחו את Plugins', text: 'ב‑Perplexity פתחו Plugins בסרגל הצד, אחר כך Add custom ← Add MCP connector, ובחרו Remote. (אדמינים של ארגון: Organization settings ← Connectors ← Custom connector.)' },
    { title: 'שם וכתובת', text: 'הזינו שם (Gambot) ואת הכתובת של גמבוט — היא חייבת להתחיל ב‑https://. השתמשו בכתובת ה‑onboarding אם אתם חדשים, ובכתובת הראשית לחשבון קיים.' },
    { title: 'הגדרות מתקדמות', text: 'תחת Advanced בחרו Streamable HTTP כטרנספורט, ואת האימות שהחשבון שלכם צריך: None לכתובת ה‑onboarding; OAuth או API key (הטוקן gmbt_ שלכם, נשלח כ‑bearer token) לכתובת הראשית.' },
    { title: 'Add as plugin', text: 'סמנו את תיבת האישור ובחרו Add as plugin, ואז פתחו את כרטיס המחבר כדי להתחבר אם צריך.' },
  ],
  notes: [
    'In an organization, an administrator must enable \u201CAllow members to add custom connectors\u201D before members can add one for their own account.',
    'Perplexity cannot verify third-party MCP servers: use only sources you trust, and treat your Gambot token as a secret.',
    'Perplexity\u2019s Help Center article \u201CAdding Custom Remote Connectors\u201D is the source of truth for the current screens.',
  ],
  notesHe: [
    'בארגון, אדמין צריך להפעיל “Allow members to add custom connectors” לפני שחברים יכולים להוסיף מחבר לחשבון האישי שלהם.',
    'Perplexity לא יכולה לאמת שרתי MCP של צד שלישי: השתמשו רק במקורות שאתם סומכים עליהם, והתייחסו לטוקן של גמבוט כאל סוד.',
    'המאמר “Adding Custom Remote Connectors” במרכז העזרה של Perplexity הוא מקור האמת למסכים העדכניים.',
  ],
  faqX: { q: 'How do I add Gambot to Perplexity?', a: 'Open Plugins, choose Add custom \u2192 Add MCP connector \u2192 Remote, enter the name Gambot and ' + HOSTED_MCP + ' (or ' + ONBOARDING_MCP + ' if you have no Gambot account yet), set the transport to Streamable HTTP under Advanced, and select Add as plugin.' },
  faqXHe: { q: 'איך מוסיפים את גמבוט ל‑Perplexity?', a: 'פתחו Plugins, בחרו Add custom ← Add MCP connector ← Remote, הזינו את השם Gambot ואת ' + HOSTED_MCP + ' (או ' + ONBOARDING_MCP + ' אם אין לכם עדיין חשבון גמבוט), הגדירו תחת Advanced את הטרנספורט ל‑Streamable HTTP, ובחרו Add as plugin.' },
});

/* ------------------------------------------------------------------------------------------- */
export const openclaw = mk({
  key: 'openclaw', name: 'OpenClaw',
  h1: 'WhatsApp MCP for OpenClaw \u2014 connect OpenClaw to WhatsApp Business with Gambot',
  h1He: 'WhatsApp MCP ל‑OpenClaw — חברו את OpenClaw ל‑WhatsApp Business עם גמבוט',
  title: 'WhatsApp MCP for OpenClaw \u2014 Connect OpenClaw to WhatsApp Business | Gambot',
  description: 'Add Gambot to OpenClaw as a remote MCP server (openclaw mcp add): your OpenClaw agent creates a free-trial account, gives you one link to connect your business WhatsApp number to Meta, and checks the connection.',
  keywords: 'OpenClaw WhatsApp, OpenClaw MCP WhatsApp Business, openclaw mcp add, connect OpenClaw to WhatsApp Business API, WhatsApp API for OpenClaw',
  badge: 'Model Context Protocol \u00B7 OpenClaw',
  subhead: 'Add Gambot to ' + strong('OpenClaw') + ' with one command and ask your agent to set up the official WhatsApp Business API for your business.',
  subheadHe: 'הוסיפו את גמבוט ל‑<strong style="color:#e9edef">OpenClaw</strong> בפקודה אחת ובקשו מהסוכן להגדיר את WhatsApp Business API הרשמי לעסק.',
  chips: ['openclaw mcp add', 'Streamable HTTP', 'OAuth login', 'official WhatsApp API'],
  chipsHe: ['openclaw mcp add', 'Streamable HTTP', 'OAuth login', 'WhatsApp API רשמי'],
  intro: [
    'OpenClaw connects third-party MCP servers through the CLI, the Control UI (Settings \u2192 MCP) or the mcp.servers block in its config. Add Gambot as a Streamable HTTP server and your OpenClaw agent can set up WhatsApp for a business owner: create a free-trial Gambot account, hand over one link to connect the number to Meta, and check the connection.',
    'Connecting a server does not bypass your OpenClaw tool policy: the tools Gambot exposes go through the same tool-profile and policy controls as everything else.',
  ],
  introHe: [
    'OpenClaw מחבר שרתי MCP של צד שלישי דרך ה‑CLI, ה‑Control UI (Settings ← MCP) או הבלוק mcp.servers בקונפיגורציה. הוסיפו את גמבוט כשרת Streamable HTTP והסוכן של OpenClaw יכול להגדיר וואטסאפ לבעל עסק: ליצור חשבון ניסיון חינם בגמבוט, לתת קישור אחד לחיבור המספר ל‑Meta, ולבדוק את החיבור.',
    'חיבור שרת לא עוקף את מדיניות הכלים של OpenClaw: הכלים שגמבוט חושפת עוברים את אותם פרופילי כלים ובקרות מדיניות כמו כל דבר אחר.',
  ],
  steps: [
    { title: 'Add the server (CLI)', text: 'Run openclaw mcp add with the Gambot URL and --transport streamable-http (command below). Or use the Control UI: Settings \u2192 MCP \u2192 Add server.' },
    { title: 'Sign in (existing account)', text: 'For the main URL run openclaw mcp login gambot to sign in with OAuth, or set an Authorization header from a secret. The onboarding URL needs no sign-in.' },
    { title: 'Verify', text: 'Run openclaw mcp doctor gambot --probe. Saving a definition proves nothing about reachability; the probe does.' },
    { title: 'Or just ask the agent', text: 'You can ask your agent in a direct chat to connect the server; it returns a sign-in link in the same turn.' },
  ],
  stepsHe: [
    { title: 'הוסיפו את השרת (CLI)', text: 'הריצו openclaw mcp add עם הכתובת של גמבוט ו‑--transport streamable-http (הפקודה למטה). או השתמשו ב‑Control UI: Settings ← MCP ← Add server.' },
    { title: 'התחברו (חשבון קיים)', text: 'לכתובת הראשית הריצו openclaw mcp login gambot כדי להתחבר עם OAuth, או הגדירו header מסוג Authorization מתוך סוד. כתובת ה‑onboarding לא דורשת התחברות.' },
    { title: 'אמתו', text: 'הריצו openclaw mcp doctor gambot --probe. שמירת הגדרה לא מוכיחה שהשרת נגיש; ה‑probe כן.' },
    { title: 'או פשוט בקשו מהסוכן', text: 'אפשר לבקש מהסוכן בצ׳אט ישיר להתחבר לשרת; הוא מחזיר קישור התחברות באותו תור.' },
  ],
  code: ENDPOINTS('\n\n# OpenClaw CLI\nopenclaw mcp add gambot --url ' + ONBOARDING_MCP + ' --transport streamable-http\nopenclaw mcp doctor gambot --probe\n\n# existing account\nopenclaw mcp add gambot --url ' + HOSTED_MCP + ' --transport streamable-http\nopenclaw mcp login gambot\n\n# or in config (mcp.servers)\ngambot: { url: "' + HOSTED_MCP + '", transport: "streamable-http", auth: "oauth" }'),
  notes: [
    'Keep credentials out of config literals: store a token header through OpenClaw\u2019s supported secret mechanisms.',
    'Use the server\u2019s toolFilter (include / exclude) to expose only the Gambot tools your agent needs.',
    'The OpenClaw docs on connecting MCP servers are the source of truth for flags and config fields.',
  ],
  notesHe: [
    'השאירו אישורים מחוץ לליטרלים בקונפיגורציה: שמרו header עם טוקן דרך מנגנוני הסודות הנתמכים של OpenClaw.',
    'השתמשו ב‑toolFilter של השרת (include / exclude) כדי לחשוף רק את הכלים של גמבוט שהסוכן צריך.',
    'התיעוד של OpenClaw על חיבור שרתי MCP הוא מקור האמת לדגלים ולשדות הקונפיגורציה.',
  ],
  faqX: { q: 'How do I add Gambot to OpenClaw?', a: 'Run openclaw mcp add gambot --url ' + HOSTED_MCP + ' --transport streamable-http (use ' + ONBOARDING_MCP + ' if you have no Gambot account yet), sign in with openclaw mcp login gambot if you use OAuth, then check it with openclaw mcp doctor gambot --probe.' },
  faqXHe: { q: 'איך מוסיפים את גמבוט ל‑OpenClaw?', a: 'הריצו openclaw mcp add gambot --url ' + HOSTED_MCP + ' --transport streamable-http (השתמשו ב‑' + ONBOARDING_MCP + ' אם אין לכם עדיין חשבון גמבוט), התחברו עם openclaw mcp login gambot אם אתם משתמשים ב‑OAuth, ובדקו עם openclaw mcp doctor gambot --probe.' },
});

/* ------------------------------------------------------------------------------------------- */
export const n8n = mk({
  key: 'n8n', name: 'n8n',
  tail: [
    { title: 'You connect WhatsApp to Meta', text: 'Complete Meta\u2019s Embedded Signup in the browser, once, from your Gambot account (or the secure link an AI agent gives you). Meta requires a person to approve this step.' },
    { title: 'Test the workflow', text: 'Once WhatsApp is connected, run a test with your own number as the recipient. Messages outside the 24-hour window need an approved template.' },
  ],
  tailHe: [
    { title: 'אתם מחברים את הוואטסאפ ל‑Meta', text: 'השלימו בדפדפן, פעם אחת, את ה‑Embedded Signup של Meta מתוך חשבון גמבוט שלכם (או מהקישור המאובטח שסוכן AI נותן). Meta דורשת שאדם יאשר את השלב הזה.' },
    { title: 'בדקו את ה‑workflow', text: 'אחרי שהוואטסאפ מחובר, הריצו בדיקה עם המספר שלכם כנמען. הודעות מחוץ לחלון 24 השעות דורשות תבנית מאושרת.' },
  ],
  h1: 'WhatsApp MCP for n8n \u2014 give your n8n AI agent the official WhatsApp API',
  h1He: 'WhatsApp MCP ל‑n8n — תנו לסוכן ה‑AI של n8n את WhatsApp API הרשמי',
  title: 'WhatsApp MCP for n8n \u2014 WhatsApp Business API with the MCP Client Tool | Gambot',
  description: 'Connect Gambot to n8n with the MCP Client Tool node (Streamable HTTP) or the HTTP Request node: send WhatsApp messages and templates, check the 24-hour window and manage contacts from your workflows. Official WhatsApp Business API.',
  keywords: 'n8n WhatsApp, n8n MCP Client Tool WhatsApp, n8n WhatsApp Business API, n8n AI agent WhatsApp, WhatsApp automation n8n official API',
  badge: 'MCP + REST \u00B7 n8n',
  subhead: 'Give an ' + strong('n8n') + ' AI agent the Gambot tools with the MCP Client Tool node, or call the REST API from a fixed workflow with the HTTP Request node.',
  subheadHe: 'תנו לסוכן AI ב‑<strong style="color:#e9edef">n8n</strong> את הכלים של גמבוט עם צומת MCP Client Tool, או קראו ל‑REST API מתוך workflow קבוע עם צומת HTTP Request.',
  chips: ['MCP Client Tool node', 'HTTP Streamable', 'Bearer or OAuth2', 'HTTP Request node'],
  chipsHe: ['צומת MCP Client Tool', 'HTTP Streamable', 'Bearer או OAuth2', 'צומת HTTP Request'],
  can: {
    type: 'bullets',
    title: 'What you can build \u2014 and what needs a person',
    bullets: [
      'Give an n8n AI Agent the Gambot tools through the MCP Client Tool node: it can send a message or an approved template, check the 24-hour window and work with contacts and conversations.',
      'Or call the Gambot REST API with the HTTP Request node from a fixed workflow (for example: send a WhatsApp confirmation when a new order arrives).',
      'New to Gambot? Point the node at the onboarding URL (no authentication) and the agent creates a free-trial account and gives the owner the Meta link.',
      strong('Only a person can connect the WhatsApp number to Meta') + ' (Embedded Signup), once, in a browser.',
    ],
  },
  canHe: {
    title: 'מה אפשר לבנות — ומה דורש אדם',
    bullets: [
      'לתת לסוכן AI של n8n את הכלים של גמבוט דרך צומת MCP Client Tool: הוא יכול לשלוח הודעה או תבנית מאושרת, לבדוק את חלון 24 השעות ולעבוד עם אנשי קשר ושיחות.',
      'או לקרוא ל‑REST API של גמבוט עם צומת HTTP Request מתוך workflow קבוע (למשל: לשלוח אישור בוואטסאפ כשמגיעה הזמנה חדשה).',
      'חדשים בגמבוט? כוונו את הצומת לכתובת ה‑onboarding (ללא אימות) והסוכן יוצר חשבון ניסיון חינם ונותן לבעל העסק את קישור Meta.',
      '<strong style="color:#e9edef">רק אדם יכול לחבר את מספר הוואטסאפ ל‑Meta</strong> (Embedded Signup), פעם אחת, בדפדפן.',
    ],
  },
  intro: [
    'n8n has two documented ways to use Gambot. The MCP Client Tool node connects an n8n AI Agent to a remote MCP server (Streamable HTTP) and exposes its tools to the agent. For fixed, deterministic workflows, the HTTP Request node calls the Gambot REST API with the same token.',
    'The Meta connection for the WhatsApp number is a one-time browser step by a person; everything after it can be automated.',
  ],
  introHe: [
    'ל‑n8n יש שתי דרכים מתועדות להשתמש בגמבוט. צומת MCP Client Tool מחבר סוכן AI של n8n לשרת MCP מרוחק (Streamable HTTP) וחושף לסוכן את הכלים שלו. ל‑workflows קבועים ודטרמיניסטיים, צומת HTTP Request קורא ל‑REST API של גמבוט עם אותו טוקן.',
    'חיבור המספר ל‑Meta הוא שלב חד פעמי בדפדפן שאדם מבצע; כל מה שאחריו אפשר לאוטמט.',
  ],
  steps: [
    { title: 'Add the MCP Client Tool', text: 'In your workflow add an AI Agent node and attach the MCP Client Tool node to it.' },
    { title: 'Endpoint and transport', text: 'Set Endpoint to the Gambot URL and Server Transport to HTTP Streamable (the default from node version 1.2).' },
    { title: 'Authentication', text: 'None for the onboarding URL. For the main URL choose Bearer Auth with your gmbt_ token, or MCP OAuth2.' },
    { title: 'Choose the tools', text: 'Set Tools to Include to Selected and pick only the Gambot tools the agent needs.' },
  ],
  stepsHe: [
    { title: 'הוסיפו את MCP Client Tool', text: 'ב‑workflow הוסיפו צומת AI Agent וחברו אליו את הצומת MCP Client Tool.' },
    { title: 'Endpoint וטרנספורט', text: 'הגדירו את Endpoint לכתובת של גמבוט ואת Server Transport ל‑HTTP Streamable (ברירת המחדל מגרסת צומת 1.2).' },
    { title: 'אימות', text: 'None לכתובת ה‑onboarding. לכתובת הראשית בחרו Bearer Auth עם הטוקן gmbt_ שלכם, או MCP OAuth2.' },
    { title: 'בחרו את הכלים', text: 'הגדירו Tools to Include ל‑Selected ובחרו רק את הכלים של גמבוט שהסוכן צריך.' },
  ],
  codeTitle: 'Gambot endpoints for n8n',
  codeTitleHe: 'כתובות גמבוט ל‑n8n',
  code: ENDPOINTS('\n\n# HTTP Request node (fixed workflow)\n' + REST_SNIPPET),
  notes: [
    'The MCP Client Tool node needs node version 1.2 or later for Streamable HTTP. If you only see an \u201CSSE Endpoint\u201D field and no transport choice, delete the node and add a fresh one.',
    'Use the MCP Client Tool for agent-driven tasks and the HTTP Request node for fixed flows: a fixed flow does not need an LLM deciding what to call.',
    'Keep the Gambot token in an n8n credential, never in a node parameter or a prompt.',
  ],
  notesHe: [
    'צומת MCP Client Tool דורש גרסת צומת 1.2 ומעלה בשביל Streamable HTTP. אם אתם רואים רק שדה “SSE Endpoint” בלי בחירת טרנספורט, מחקו את הצומת והוסיפו חדש.',
    'השתמשו ב‑MCP Client Tool למשימות שמונחות על ידי סוכן, וב‑HTTP Request ל‑flows קבועים: flow קבוע לא צריך LLM שמחליט במה לקרוא.',
    'שמרו את הטוקן של גמבוט ב‑credential של n8n, לעולם לא בפרמטר של צומת או בפרומפט.',
  ],
  faqX: { q: 'How do I use Gambot in n8n?', a: 'Attach the MCP Client Tool node to an AI Agent, set Endpoint to ' + HOSTED_MCP + ' and Server Transport to HTTP Streamable, and choose Bearer Auth with your gmbt_ token (or MCP OAuth2). For fixed workflows use the HTTP Request node to call https://api.gambot.co.il/api/v1/messages/send-text.' },
  faqXHe: { q: 'איך משתמשים בגמבוט ב‑n8n?', a: 'חברו את צומת MCP Client Tool לסוכן AI, הגדירו Endpoint ל‑' + HOSTED_MCP + ' ו‑Server Transport ל‑HTTP Streamable, ובחרו Bearer Auth עם הטוקן gmbt_ שלכם (או MCP OAuth2). ל‑workflows קבועים השתמשו בצומת HTTP Request כדי לקרוא ל‑https://api.gambot.co.il/api/v1/messages/send-text.' },
});

/* ------------------------------------------------------------------------------------------- */
export const make = mk({
  key: 'make', name: 'Make',
  tail: [
    { title: 'You connect WhatsApp to Meta', text: 'Complete Meta\u2019s Embedded Signup in the browser, once, from your Gambot account (or the secure link an AI agent gives you). Meta requires a person to approve this step.' },
    { title: 'Test the scenario', text: 'Once WhatsApp is connected, run a test with your own number as the recipient. Messages outside the 24-hour window need an approved template.' },
  ],
  tailHe: [
    { title: 'אתם מחברים את הוואטסאפ ל‑Meta', text: 'השלימו בדפדפן, פעם אחת, את ה‑Embedded Signup של Meta מתוך חשבון גמבוט שלכם (או מהקישור המאובטח שסוכן AI נותן). Meta דורשת שאדם יאשר את השלב הזה.' },
    { title: 'בדקו את ה‑scenario', text: 'אחרי שהוואטסאפ מחובר, הריצו בדיקה עם המספר שלכם כנמען. הודעות מחוץ לחלון 24 השעות דורשות תבנית מאושרת.' },
  ],
  h1: 'WhatsApp MCP for Make \u2014 use the official WhatsApp API in Make scenarios',
  h1He: 'WhatsApp MCP ל‑Make — השתמשו ב‑WhatsApp API הרשמי בתרחישי Make',
  title: 'WhatsApp MCP for Make \u2014 WhatsApp Business API with the MCP Client | Gambot',
  description: 'Connect Gambot to Make with the MCP Client app (Call a tool, Execute an action with AI) or the HTTP module: send WhatsApp messages and templates, check the 24-hour window and manage contacts in your scenarios. Official WhatsApp Business API.',
  keywords: 'Make WhatsApp, Make.com MCP Client WhatsApp, Make WhatsApp Business API, Make AI agent WhatsApp, WhatsApp automation Make official API',
  badge: 'MCP + REST \u00B7 Make',
  subhead: 'Use the ' + strong('Make') + ' MCP Client app to call Gambot tools in a scenario or let an AI agent pick them, or call the REST API with the HTTP module.',
  subheadHe: 'השתמשו באפליקציית MCP Client של <strong style="color:#e9edef">Make</strong> כדי לקרוא לכלי גמבוט בתרחיש או לתת לסוכן AI לבחור אותם, או קראו ל‑REST API עם מודול HTTP.',
  chips: ['MCP Client app (beta)', 'Call a tool', 'Execute an action with AI', 'HTTP module'],
  chipsHe: ['אפליקציית MCP Client (בטא)', 'Call a tool', 'Execute an action with AI', 'מודול HTTP'],
  can: {
    type: 'bullets',
    title: 'What you can build \u2014 and what needs a person',
    bullets: [
      'Call a specific Gambot tool from a scenario (Call a tool), or give an AI step the whole tool set and let it choose (Execute an action with AI).',
      'Or use the HTTP module to call the Gambot REST API from a fixed scenario (for example: send a WhatsApp confirmation for every new order).',
      'New to Gambot? Connect the MCP Client to the onboarding URL (no authentication) and an AI step creates a free-trial account and gives the owner the Meta link.',
      strong('Only a person can connect the WhatsApp number to Meta') + ' (Embedded Signup), once, in a browser.',
    ],
  },
  canHe: {
    title: 'מה אפשר לבנות — ומה דורש אדם',
    bullets: [
      'לקרוא לכלי גמבוט ספציפי מתוך תרחיש (Call a tool), או לתת לצעד AI את כל סט הכלים ולתת לו לבחור (Execute an action with AI).',
      'או להשתמש במודול HTTP כדי לקרוא ל‑REST API של גמבוט מתרחיש קבוע (למשל: לשלוח אישור בוואטסאפ לכל הזמנה חדשה).',
      'חדשים בגמבוט? חברו את ה‑MCP Client לכתובת ה‑onboarding (ללא אימות) וצעד AI יוצר חשבון ניסיון חינם ונותן לבעל העסק את קישור Meta.',
      '<strong style="color:#e9edef">רק אדם יכול לחבר את מספר הוואטסאפ ל‑Meta</strong> (Embedded Signup), פעם אחת, בדפדפן.',
    ],
  },
  intro: [
    'Make\u2019s MCP Client app connects scenarios to remote MCP servers. You add a connection with the server URL, Make loads the available tools, and you map data from your scenario into them. Two modules are available: Call a tool, and Execute an action with AI.',
    'The MCP Client app is in open beta, so Make may change its functionality and pricing. For a stable fixed flow, the HTTP module calling the Gambot REST API works with the same token.',
  ],
  introHe: [
    'אפליקציית MCP Client של Make מחברת תרחישים לשרתי MCP מרוחקים. מוסיפים חיבור עם כתובת השרת, Make טוענת את הכלים הזמינים, ואתם ממפים אליהם נתונים מהתרחיש. יש שני מודולים: Call a tool ו‑Execute an action with AI.',
    'אפליקציית MCP Client נמצאת בבטא פתוחה, ולכן Make עשויה לשנות את הפונקציונליות והתמחור. ל‑flow קבוע ויציב, מודול HTTP שקורא ל‑REST API של גמבוט עובד עם אותו טוקן.',
  ],
  steps: [
    { title: 'Add the MCP Client module', text: 'In your scenario add the MCP Client module (Call a tool, or Execute an action with AI) and click Create a connection.' },
    { title: 'New MCP server', text: 'In the MCP Server field choose + New MCP Server and enter the Gambot URL: the onboarding URL if you are new, the main URL for an existing account.' },
    { title: 'Authentication', text: 'None for the onboarding URL. For the main URL enter your gmbt_ token in the API Key / Access token field.' },
    { title: 'Pick the tool', text: 'Make lists the tools with their required and optional fields. Map your scenario data into them, or let the AI step choose.' },
  ],
  stepsHe: [
    { title: 'הוסיפו את מודול MCP Client', text: 'בתרחיש הוסיפו את מודול MCP Client (Call a tool, או Execute an action with AI) ולחצו Create a connection.' },
    { title: 'שרת MCP חדש', text: 'בשדה MCP Server בחרו + New MCP Server והזינו את הכתובת של גמבוט: כתובת ה‑onboarding אם אתם חדשים, הכתובת הראשית לחשבון קיים.' },
    { title: 'אימות', text: 'None לכתובת ה‑onboarding. לכתובת הראשית הזינו את הטוקן gmbt_ שלכם בשדה API Key / Access token.' },
    { title: 'בחרו את הכלי', text: 'Make מציגה את הכלים עם השדות הנדרשים והאופציונליים. מפו אליהם נתונים מהתרחיש, או תנו לצעד ה‑AI לבחור.' },
  ],
  codeTitle: 'Gambot endpoints for Make',
  codeTitleHe: 'כתובות גמבוט ל‑Make',
  code: ENDPOINTS('\n\n# HTTP module (fixed scenario)\n' + REST_SNIPPET),
  notes: [
    'Make documents this redirect URI for OAuth connections to MCP servers: https://www.make.com/oauth/cb/mcp. Using your gmbt_ token in the API Key / Access token field avoids the OAuth step.',
    'The MCP Client app is in open beta: functionality and pricing may change.',
    'Keep the Gambot token in the connection, never in a module field or a prompt.',
  ],
  notesHe: [
    'Make מתעדת את ה‑redirect URI הזה לחיבורי OAuth לשרתי MCP: https://www.make.com/oauth/cb/mcp. שימוש בטוקן gmbt_ בשדה API Key / Access token מדלג על שלב ה‑OAuth.',
    'אפליקציית MCP Client בבטא פתוחה: הפונקציונליות והתמחור עשויים להשתנות.',
    'שמרו את הטוקן של גמבוט בחיבור, לעולם לא בשדה של מודול או בפרומפט.',
  ],
  faqX: { q: 'How do I use Gambot in Make?', a: 'Add the MCP Client module to a scenario, create a connection with + New MCP Server and the URL ' + HOSTED_MCP + ', enter your gmbt_ token in the API Key / Access token field, then pick a tool (Call a tool) or let an AI step choose (Execute an action with AI). The HTTP module can call the REST API instead.' },
  faqXHe: { q: 'איך משתמשים בגמבוט ב‑Make?', a: 'הוסיפו לתרחיש את מודול MCP Client, צרו חיבור עם + New MCP Server והכתובת ' + HOSTED_MCP + ', הזינו את הטוקן gmbt_ שלכם בשדה API Key / Access token, ואז בחרו כלי (Call a tool) או תנו לצעד AI לבחור (Execute an action with AI). מודול HTTP יכול לקרוא ל‑REST API במקום.' },
});

/* ------------------------------------------------------------------------------------------- */
export const zapier = mk({
  key: 'zapier', name: 'Zapier',
  h1: 'WhatsApp API for Zapier \u2014 send WhatsApp messages from your Zaps with Gambot',
  h1He: 'WhatsApp API ל‑Zapier — שלחו הודעות וואטסאפ מה‑Zaps שלכם עם גמבוט',
  title: 'WhatsApp API for Zapier \u2014 Official WhatsApp Business API via Webhooks | Gambot',
  description: 'Send WhatsApp messages and approved templates from Zapier with Webhooks by Zapier and the Gambot REST API. Official WhatsApp Business API, one token, no WhatsApp Web automation.',
  keywords: 'Zapier WhatsApp, Zapier WhatsApp Business API, Webhooks by Zapier WhatsApp, send WhatsApp from Zapier, Zapier official WhatsApp API, WhatsApp automation Zapier',
  badge: 'REST \u00B7 Zapier',
  subhead: 'Use ' + strong('Webhooks by Zapier') + ' to call the Gambot REST API from any Zap \u2014 send a WhatsApp message or an approved template when something happens in your other apps.',
  subheadHe: 'השתמשו ב‑<strong style="color:#e9edef">Webhooks by Zapier</strong> כדי לקרוא ל‑REST API של גמבוט מכל Zap — לשלוח הודעת וואטסאפ או תבנית מאושרת כשמשהו קורה באפליקציות האחרות שלכם.',
  chips: ['Webhooks by Zapier', 'Custom Request / POST', 'Bearer token', 'official WhatsApp API'],
  chipsHe: ['Webhooks by Zapier', 'Custom Request / POST', 'Bearer token', 'WhatsApp API רשמי'],
  can: {
    type: 'bullets',
    title: 'What you can build \u2014 and what needs a person',
    bullets: [
      'Send a WhatsApp message or an approved template from any Zap \u2014 for example when a new order, form submission or CRM deal appears.',
      'Call the Gambot REST API with Webhooks by Zapier (Custom Request or POST), with your token in the Authorization header.',
      'An AI agent connected to Zapier MCP can also be asked to use Webhooks by Zapier to call the same API.',
      strong('Only a person can connect the WhatsApp number to Meta') + ' (Embedded Signup), once, in a browser. No account yet? Create one first, or let an AI agent do it through the Gambot onboarding endpoint.',
    ],
  },
  canHe: {
    title: 'מה אפשר לבנות — ומה דורש אדם',
    bullets: [
      'לשלוח הודעת וואטסאפ או תבנית מאושרת מכל Zap — למשל כשמגיעה הזמנה חדשה, הגשת טופס או עסקה ב‑CRM.',
      'לקרוא ל‑REST API של גמבוט עם Webhooks by Zapier (Custom Request או POST), עם הטוקן שלכם ב‑header מסוג Authorization.',
      'אפשר גם לבקש מסוכן AI שמחובר ל‑Zapier MCP להשתמש ב‑Webhooks by Zapier כדי לקרוא לאותו API.',
      '<strong style="color:#e9edef">רק אדם יכול לחבר את מספר הוואטסאפ ל‑Meta</strong> (Embedded Signup), פעם אחת, בדפדפן. אין עדיין חשבון? צרו אחד קודם, או תנו לסוכן AI לעשות זאת דרך כתובת ה‑onboarding של גמבוט.',
    ],
  },
  intro: [
    'Zapier\u2019s documented way to reach any API is Webhooks by Zapier, which fires an HTTP request to a URL you choose. Gambot\u2019s REST API runs on the official WhatsApp Business API and uses the same token and backend as the MCP server, so a Zap can send WhatsApp messages without any WhatsApp Web automation.',
    'Webhooks by Zapier is a premium app: a paid Zapier plan is required.',
  ],
  introHe: [
    'הדרך המתועדת של Zapier להגיע לכל API היא Webhooks by Zapier, ששולח בקשת HTTP לכתובת שתבחרו. ה‑REST API של גמבוט רץ על WhatsApp Business API הרשמי ומשתמש באותו טוקן ובאותו backend כמו שרת ה‑MCP, ולכן Zap יכול לשלוח הודעות וואטסאפ בלי אוטומציית WhatsApp Web.',
    'Webhooks by Zapier היא אפליקציית פרימיום: נדרש מסלול Zapier בתשלום.',
  ],
  steps: [
    { title: 'Get your Gambot token', text: 'After WhatsApp is connected, copy your API token (gmbt_\u2026) from Settings \u2192 General in Gambot. Store it as a secret in Zapier, not in a shared Zap.' },
    { title: 'Add Webhooks by Zapier', text: 'In the Zap add an action, search for Webhooks by Zapier and choose Custom Request (or POST).' },
    { title: 'Configure the request', text: 'Method POST, URL https://api.gambot.co.il/api/v1/messages/send-text, header Authorization: Bearer <your token>, header Content-Type: application/json, and a JSON body with to and text (example below).' },
    { title: 'Outside the 24-hour window', text: 'Use /messages/send-template with an approved templateId instead of free text.' },
  ],
  stepsHe: [
    { title: 'קבלו את הטוקן של גמבוט', text: 'אחרי שהוואטסאפ מחובר, העתיקו את טוקן ה‑API (gmbt_…) מ‑Settings ← General בגמבוט. שמרו אותו כסוד ב‑Zapier, לא ב‑Zap משותף.' },
    { title: 'הוסיפו Webhooks by Zapier', text: 'ב‑Zap הוסיפו פעולה, חפשו Webhooks by Zapier ובחרו Custom Request (או POST).' },
    { title: 'הגדירו את הבקשה', text: 'Method POST, URL‏ https://api.gambot.co.il/api/v1/messages/send-text, header‏ Authorization: Bearer <הטוקן שלכם>, header‏ Content-Type: application/json וגוף JSON עם to ו‑text (דוגמה למטה).' },
    { title: 'מחוץ לחלון 24 השעות', text: 'השתמשו ב‑/messages/send-template עם templateId מאושר במקום טקסט חופשי.' },
  ],
  tail: [
    { title: 'You connect WhatsApp to Meta', text: 'Complete Meta\u2019s Embedded Signup in the browser, once, from your Gambot account (or the secure link an AI agent gives you). Meta requires a person to approve this step.' },
    { title: 'Test the Zap', text: 'Once WhatsApp is connected, test the action with your own number as the recipient. Messages outside the 24-hour window need an approved template.' },
  ],
  tailHe: [
    { title: 'אתם מחברים את הוואטסאפ ל‑Meta', text: 'השלימו בדפדפן, פעם אחת, את ה‑Embedded Signup של Meta מתוך חשבון גמבוט שלכם (או מהקישור המאובטח שסוכן AI נותן). Meta דורשת שאדם יאשר את השלב הזה.' },
    { title: 'בדקו את ה‑Zap', text: 'אחרי שהוואטסאפ מחובר, בדקו את הפעולה עם המספר שלכם כנמען. הודעות מחוץ לחלון 24 השעות דורשות תבנית מאושרת.' },
  ],
  codeTitle: 'Webhooks by Zapier \u2014 Custom Request',
  codeTitleHe: 'Webhooks by Zapier — Custom Request',
  code: REST_SNIPPET + '\n\n# AI agents can create the account first through the hosted onboarding endpoint:\n' + ONBOARDING_MCP,
  prompts: [
    { user: 'Create a Zap that sends a WhatsApp message through Gambot when a new row is added to my orders sheet.' },
    { user: 'Which approved Gambot template should this Zap send when the 24-hour window is closed?' },
    { user: 'Use Webhooks by Zapier to call the Gambot send-template endpoint for each new lead.' },
  ],
  promptsHe: [
    { user: 'צור Zap ששולח הודעת וואטסאפ דרך גמבוט כשנוספת שורה חדשה לגיליון ההזמנות שלי.' },
    { user: 'איזו תבנית מאושרת של גמבוט ה‑Zap הזה צריך לשלוח כשחלון 24 השעות סגור?' },
    { user: 'השתמש ב‑Webhooks by Zapier כדי לקרוא ל‑endpoint של send-template בגמבוט עבור כל ליד חדש.' },
  ],
  notes: [
    'Zapier\u2019s own MCP server lets an AI agent drive Zapier; it is not a client that calls other MCP servers. The documented path for Gambot is Webhooks by Zapier and the REST API.',
    'The Data field of the simple POST action accepts key/value pairs only; for a JSON body with nested values use Custom Request.',
    'Treat the token like a password: anyone who holds it can send from your number.',
  ],
  notesHe: [
    'שרת ה‑MCP של Zapier עצמה מאפשר לסוכן AI להפעיל את Zapier; הוא אינו לקוח שקורא לשרתי MCP אחרים. המסלול המתועד לגמבוט הוא Webhooks by Zapier וה‑REST API.',
    'שדה Data בפעולת POST הפשוטה מקבל רק זוגות מפתח/ערך; לגוף JSON עם ערכים מקוננים השתמשו ב‑Custom Request.',
    'התייחסו לטוקן כמו לסיסמה: מי שמחזיק בו יכול לשלוח מהמספר שלכם.',
  ],
  faqX: { q: 'How do I send WhatsApp messages from Zapier with Gambot?', a: 'Add Webhooks by Zapier (a premium app) to your Zap, choose Custom Request or POST, send a POST to https://api.gambot.co.il/api/v1/messages/send-text with the header Authorization: Bearer <your gmbt_ token> and a JSON body {"to": "...", "text": "..."}. Outside the 24-hour window use /messages/send-template with an approved templateId.' },
  faqXHe: { q: 'איך שולחים הודעות וואטסאפ מ‑Zapier עם גמבוט?', a: 'הוסיפו ל‑Zap את Webhooks by Zapier (אפליקציית פרימיום), בחרו Custom Request או POST, ושלחו POST אל https://api.gambot.co.il/api/v1/messages/send-text עם ה‑header‏ Authorization: Bearer <הטוקן gmbt_ שלכם> וגוף JSON {"to": "...", "text": "..."}. מחוץ לחלון 24 השעות השתמשו ב‑/messages/send-template עם templateId מאושר.' },
});

/* ------------------------------------------------------------------------------------------- */
export const copilotStudio = mk({
  key: 'copilot-studio', name: 'Microsoft Copilot Studio',
  h1: 'WhatsApp MCP for Microsoft Copilot Studio \u2014 connect your agent to WhatsApp Business',
  h1He: 'WhatsApp MCP ל‑Microsoft Copilot Studio — חברו את הסוכן שלכם ל‑WhatsApp Business',
  title: 'WhatsApp MCP for Microsoft Copilot Studio \u2014 Official WhatsApp Business API | Gambot',
  description: 'Add Gambot to a Microsoft Copilot Studio agent as an MCP server tool (Streamable HTTP, OAuth 2.0 or API key): send WhatsApp messages and templates, check the 24-hour window and set up the account. Official WhatsApp Business API.',
  keywords: 'Copilot Studio WhatsApp, Microsoft Copilot Studio MCP WhatsApp Business, Copilot Studio MCP server tool, connect Copilot Studio agent to WhatsApp, WhatsApp API Copilot Studio',
  badge: 'Model Context Protocol \u00B7 Copilot Studio',
  subhead: 'Add Gambot to a ' + strong('Microsoft Copilot Studio') + ' agent with the MCP onboarding wizard and let the agent send WhatsApp messages and set up the account.',
  subheadHe: 'הוסיפו את גמבוט לסוכן ב‑<strong style="color:#e9edef">Microsoft Copilot Studio</strong> עם אשף ה‑MCP ותנו לסוכן לשלוח הודעות וואטסאפ ולהגדיר את החשבון.',
  chips: ['MCP onboarding wizard', 'Streamable HTTP', 'OAuth 2.0 or API key', 'official WhatsApp API'],
  chipsHe: ['אשף MCP', 'Streamable HTTP', 'OAuth 2.0 או API key', 'WhatsApp API רשמי'],
  intro: [
    'Copilot Studio can connect an agent to an existing MCP server and expose the server\u2019s tools and resources to the agent. Add Gambot and your agent can set up WhatsApp for a business owner (create a free-trial Gambot account, hand over the Meta connection link, check the connection) and, once connected and signed in, send messages and templates, check the 24-hour window and work with contacts.',
    'Copilot Studio supports the Streamable transport; SSE is no longer supported for MCP.',
  ],
  introHe: [
    'Copilot Studio יכולה לחבר סוכן לשרת MCP קיים ולחשוף לסוכן את הכלים והמשאבים של השרת. הוסיפו את גמבוט והסוכן שלכם יכול להגדיר וואטסאפ לבעל עסק (ליצור חשבון ניסיון חינם בגמבוט, למסור את קישור החיבור ל‑Meta ולבדוק את החיבור) ולאחר החיבור וההתחברות, לשלוח הודעות ותבניות, לבדוק את חלון 24 השעות ולעבוד עם אנשי קשר.',
    'Copilot Studio תומכת בטרנספורט Streamable; SSE כבר אינו נתמך ל‑MCP.',
  ],
  steps: [
    { title: 'Open the agent\u2019s Tools page', text: 'In Copilot Studio open your agent, go to Tools, select Add a tool \u2192 New tool, and in Create new choose Model Context Protocol.' },
    { title: 'Server details', text: 'Enter a Server name (Gambot), a clear Server description (the agent orchestrator uses it to decide when to call the server) and the Server URL: the onboarding URL if you are new, the main URL for an existing account.' },
    { title: 'Authentication', text: 'None for the onboarding URL. For the main URL choose OAuth 2.0 (Dynamic discovery, since Gambot supports dynamic client registration) or API key if your tenant allows it.' },
    { title: 'Create the connection', text: 'Select Create, then create a new connection and add the MCP server to your agent. You can enable or disable individual tools afterwards.' },
  ],
  stepsHe: [
    { title: 'פתחו את דף Tools של הסוכן', text: 'ב‑Copilot Studio פתחו את הסוכן, היכנסו ל‑Tools, בחרו Add a tool ← New tool, ובסעיף Create new בחרו Model Context Protocol.' },
    { title: 'פרטי השרת', text: 'הזינו Server name (Gambot), Server description ברור (ה‑orchestrator של הסוכן משתמש בו כדי להחליט מתי לקרוא לשרת) ואת ה‑Server URL: כתובת ה‑onboarding אם אתם חדשים, הכתובת הראשית לחשבון קיים.' },
    { title: 'אימות', text: 'None לכתובת ה‑onboarding. לכתובת הראשית בחרו OAuth 2.0 (Dynamic discovery, כי גמבוט תומכת ברישום לקוח דינמי) או API key אם ה‑tenant שלכם מאפשר זאת.' },
    { title: 'צרו את החיבור', text: 'בחרו Create, ואז צרו חיבור חדש והוסיפו את שרת ה‑MCP לסוכן. אחר כך אפשר להפעיל או לכבות כלים בודדים.' },
  ],
  notes: [
    'Microsoft advises connecting only MCP servers you trust: review the tools a server exposes and who operates it before you connect.',
    'Write a short, accurate server description. For example: \u201COfficial WhatsApp Business API through Gambot: set up the account, send WhatsApp messages and templates, check the 24-hour window.\u201D',
    'Copilot Studio\u2019s documentation is the source of truth for the exact wizard fields.',
  ],
  notesHe: [
    'Microsoft ממליצה לחבר רק שרתי MCP שסומכים עליהם: עברו על הכלים שהשרת חושף ועל מי שמפעיל אותו לפני החיבור.',
    'כתבו תיאור שרת קצר ומדויק. למשל: “WhatsApp Business API רשמי דרך גמבוט: הגדרת חשבון, שליחת הודעות ותבניות וואטסאפ, בדיקת חלון 24 שעות.”',
    'התיעוד של Copilot Studio הוא מקור האמת לשדות האשף המדויקים.',
  ],
  faqX: { q: 'How do I add Gambot to a Copilot Studio agent?', a: 'On the agent\u2019s Tools page select Add a tool \u2192 New tool \u2192 Model Context Protocol, enter the server name, a description and ' + HOSTED_MCP + ' (or ' + ONBOARDING_MCP + ' if you have no Gambot account yet), choose the authentication, select Create and add the server to the agent.' },
  faqXHe: { q: 'איך מוסיפים את גמבוט לסוכן ב‑Copilot Studio?', a: 'בדף Tools של הסוכן בחרו Add a tool ← New tool ← Model Context Protocol, הזינו שם שרת, תיאור ואת ' + HOSTED_MCP + ' (או ' + ONBOARDING_MCP + ' אם אין לכם עדיין חשבון גמבוט), בחרו את שיטת האימות, בחרו Create והוסיפו את השרת לסוכן.' },
});
