// Explains plan-feature lines that need a definition (conversations, broadcast, AI credits, API/MCP credits).
// Matching is done on the translated feature text so it works for both Hebrew and English plan copy.

const BLOG = {
    ai: {
        en: '/blog/44/gambot-tokens-credits-how-to-calculate-and-estimate-your-ai-usage/',
        he: '/blog/44/טוקני-גמבוט-קרדיטים-איך-מחשבים-ומעריכים-כמה-ai-תצרכו/',
    },
    api: {
        en: '/blog/46/api-mcp-credits-how-gambot-counts-interface-usage-and-what-it-costs/',
        he: '/blog/46/קרדיטים-api-ו-mcp-איך-נספרת-צריכת-הממשק-בגמבוט-וכמה-זה-עולה/',
    },
};

const TEXT = {
    conversations: {
        en: '1 conversation = all messaging with a single person within a 24-hour window. From the moment someone reaches out, the entire exchange with them during those 24 hours counts as a single conversation. Please note: Meta’s WhatsApp message fees are paid separately, directly to Meta, in addition to the subscription.',
        he: 'שיחה 1 נחשבת התקשרות עם אדם אחד למשך 24 שעות. כלומר, מהרגע שמישהו פונה — כל ההתכתבות איתו במסגרת אותן 24 שעות נחשבת שיחה אחת. שימו לב: עלויות ההודעות של Meta משולמות בנפרד, ישירות ל-Meta, במקביל למנוי.',
    },
    broadcast: {
        en: 'Broadcast messages = bulk mailing to many recipients. E.g. you upload an Excel and send one message to 100 people, then two weeks later to another 200 — that counts as 300 broadcast messages. The quota applies to each channel separately (WhatsApp and/or Email) — e.g. up to 5,000 on each channel. Please note: Meta’s WhatsApp message fees are paid separately, directly to Meta, in addition to the subscription.',
        he: 'הודעות דיוור = שליחה בתפוצה רחבה לנמענים רבים. לדוגמה: העליתם אקסל ושלחתם הודעה אחת ל-100 איש, וכעבור שבועיים עוד 200 — זה נחשב 300 הודעות דיוור. המכסה חלה על כל ערוץ בנפרד (וואטסאפ ו/או מייל) — למשל עד 5,000 בכל ערוץ. שימו לב: עלויות ההודעות של Meta משולמות בנפרד, ישירות ל-Meta, במקביל למנוי.',
    },
    aiResponses: {
        en: 'AI responses = replies your AI bot generates to customers. Each reply consumes credits by the model used and the amount of context/knowledge involved — heavier replies cost more.',
        he: 'תגובות AI = התשובות שהבוט מייצר ללקוחות. כל תשובה צורכת קרדיטים לפי המודל שנבחר וכמות ההקשר/הידע בשימוש — תשובות "כבדות" עולות יותר.',
    },
    generalTokens: {
        en: 'General AI tokens power advanced AI actions beyond replies — proactive messages, AI reports, data analysis and smart summaries. Each action consumes tokens by its size.',
        he: 'טוקנים כלליים AI מפעילים פעולות AI מתקדמות מעבר לתשובות — הודעות פרואקטיביות, בניית דוחות, ניתוח נתונים וסיכומים חכמים. כל פעולה צורכת טוקנים לפי גודלה.',
    },
    credits: {
        en: 'AI credits are one unified pool for ALL AI usage — bot replies plus proactive messages, reports, analysis and summaries. Each action draws credits by the model used and its size; heavier/premium usage costs more. Extra: ₪39 per 500 credits, dropping in volume tiers (₪25 / ₪15 / ₪10 per 500 as usage grows).',
        he: 'קרדיטים AI הם מאגר אחד מאוחד לכל שימושי ה‑AI — תשובות הבוט וגם הודעות פרואקטיביות, דוחות, ניתוח וסיכומים. כל פעולה צורכת קרדיטים לפי המודל והגודל; שימוש כבד/מודל יקר עולה יותר. תוספת: ₪39 לכל 500 קרדיטים.',
    },
    apiMcp: {
        en: 'API/MCP credits are a separate pool for external-interface usage: an outgoing message = 1 credit, API broadcast = 1 credit per recipient, 4 incoming messages forwarded to you = 1 credit (so are 4 messages sent from the WhatsApp Business app that are forwarded to you); status updates and management calls are free. The quota of your billing cycle (charge day to charge day) is included in your plan; overage is billed by plan - a whole credit as a whole credit, a quarter as a quarter: ₪0.08 / ₪0.04 / ₪0.02 per credit (Growth / Pro / Business). Please note: Meta’s WhatsApp message fees are paid separately, directly to Meta, in addition to the subscription.',
        he: 'קרדיטים API/MCP הם מאגר נפרד לשימוש בממשק החיצוני: הודעה יוצאת = קרדיט אחד, דיוור דרך ה‑API = קרדיט לנמען, 4 הודעות נכנסות שהועברו אליכם = קרדיט אחד (וכך גם 4 הודעות שנשלחו מאפליקציית WhatsApp Business והועברו אליכם); עדכוני סטטוס וקריאות ניהול חינם. המכסה של מחזור החיוב (מיום החיוב ליום החיוב הבא) כלולה בחבילה; חריגה מחויבת לפי החבילה — קרדיט שלם כקרדיט שלם ורבע כרבע: ₪0.08 / ₪0.04 / ₪0.02 לקרדיט (Growth / Pro / Business). שימו לב: עלויות ההודעות של Meta משולמות בנפרד, ישירות ל-Meta, במקביל למנוי.',
    },
    channels: {
        en: 'Connect several sources to the same chats inbox: WhatsApp, Facebook Messenger and Instagram DMs. Gambot can also auto-reply to comments on your Facebook / Instagram posts. Available from the Pro plan and up. AI replies on these channels are deducted from your monthly AI credits. Please note: Meta’s WhatsApp message fees are paid separately, directly to Meta, in addition to the subscription.',
        he: 'אפשר לחבר כמה מקורות לאותם צ׳אטים: וואטסאפ, Facebook Messenger והודעות Instagram. גמבוט יכול גם לענות אוטומטית לתגובות בפוסטים בפייסבוק ובאינסטגרם. זמין מחבילת Pro ומעלה. מענה ה‑AI בערוצים אלה יורד מקרדיטי ה‑AI החודשיים. שימו לב: עלויות ההודעות של Meta משולמות בנפרד, ישירות ל-Meta, במקביל למנוי.',
    },
    // Condensed version of the "Paprika" section (#paprika) in blog post 44 — keep the numbers in sync with the article.
    meetingAgent: {
        en: 'Paprika — the AI agent that joins your Zoom / Teams / Google Meet meetings, transcribes and summarizes them. Available from the Pro plan and up. Usage: about 9.4 AI credits per meeting minute — joining bot, transcription and summary (≈ 280 credits for a half-hour meeting) — deducted from your monthly AI credits. By default only the transcript and summary are kept — no recording and no storage used; if you choose to keep a video recording it takes about 150–175 MB per hour of your storage quota.',
        he: 'Paprika — סוכן ה‑AI שמצטרף לפגישות Zoom / Teams / Google Meet, מתמלל ומסכם. זמין מחבילת Pro ומעלה. צריכה: כ‑9.4 קרדיטי AI לדקת פגישה — הבוט המצטרף, התמלול והסיכום (≈ 280 קרדיטים לפגישה של חצי שעה), מתוך קרדיטי ה‑AI החודשיים. כברירת מחדל נשמרים רק תמלול וסיכום — בלי הקלטה ובלי צריכת אחסון; אם בוחרים לשמור הקלטת וידאו היא תופסת כ‑150–175 MB לשעה ממכסת האחסון.',
    },
};

/**
 * @returns {{ text: string, href: string | null, linkLabel: string | null } | null}
 */
export function getFeatureInfo(feature, lang) {
    const l = lang === 'en' ? 'en' : 'he';
    if (/Facebook Messenger|Facebook \/ Instagram/i.test(feature)) return { text: TEXT.channels[l], href: null, linkLabel: null };
    if (/Zoom/i.test(feature)) {
        return { text: TEXT.meetingAgent[l], href: `${BLOG.ai[l]}#paprika`, linkLabel: l === 'en' ? 'Learn more — Paprika in the credits guide →' : 'להרחבה — Paprika במדריך הטוקנים ←' };
    }
    const isConversations = /שיחות[\s\S]*בחודש/.test(feature) || /conversations\s*(per month|\/\s*month)/i.test(feature);
    const isBroadcast = /הודעות דיוור/.test(feature) || /broadcast messages/i.test(feature);
    const isAiResponses = /תגובות\s*AI/i.test(feature) || /AI responses/i.test(feature);
    const isGeneralTokens = /טוקנים\s*כלליים/i.test(feature) || /general (ai )?tokens/i.test(feature);
    // API/MCP credits are a SEPARATE pool from the AI credits — must be detected before isCredits
    // (which also matches "קרדיט") so it gets its own, correct explanation.
    const isApiMcp = /API\s*\/\s*MCP/i.test(feature) || /קרדיטים\s*API/.test(feature);
    const isCredits = /קרדיט/i.test(feature) || /\bcredits?\b/i.test(feature);

    if (isConversations) return { text: TEXT.conversations[l], href: null, linkLabel: null };
    if (isBroadcast) return { text: TEXT.broadcast[l], href: null, linkLabel: null };
    if (isApiMcp) {
        return { text: TEXT.apiMcp[l], href: BLOG.api[l], linkLabel: l === 'en' ? 'Learn more →' : 'להרחבה — מדריך קרדיטי API/MCP ←' };
    }
    if (isCredits || isAiResponses || isGeneralTokens) {
        const text = isCredits ? TEXT.credits[l] : (isAiResponses ? TEXT.aiResponses[l] : TEXT.generalTokens[l]);
        return { text, href: BLOG.ai[l], linkLabel: l === 'en' ? 'Learn more →' : 'להרחבה — מדריך הטוקנים ←' };
    }
    return null;
}
