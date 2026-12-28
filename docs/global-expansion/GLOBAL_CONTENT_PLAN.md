# GLOBAL_CONTENT_PLAN — תוכנית תוכן בינלאומי

**סטטוס:** הצעה לאישור (Phase 0). אין בה יצירת דפים. הנתונים שנאספו: מיפוי ה-287 כתובות (`GLOBAL_URL_INVENTORY.md`), קוד האתר והמוצר (קריאה בלבד), **וייצוא T0 מ-Search Console** (2026-12-28; `GSC_INDEXING_CHECKLIST.md` §6 — ללא פירוט לפי מדינת יעד). **לא בוצע** מחקר מילות מפתח (אין כלי Ahrefs/Semrush) — כל בחירת כוונה כאן היא היפותזה שיש לאמת מול נתוני חיפוש (GSC לפי מדינה) לפני כתיבה.

**עדכון סבב 2 (2026-12-28) — הנחיות הבעלים:**
1. **סדר עדיפויות ל-Phase 1 (הרשמות בינלאומיות מהר):** `/en/` → `/en/pricing/` → ניווט/Footer אנגליים → `/en/whatsapp-coexistence/` → `/en/compare/wati-alternative/` → Muse (פרסום קיים) → חיזוק תוספתי של דפי MCP → מסע הרשמה → GEO → הפצה → אנליטיקה. **השוואות נוספות, בלוג, כלים, integrations, security — Phase 2**, אחרי שתשתית ההשקה עובדת (§2.2).
2. **מיצוב כפול** (§2.3): (א) פלטפורמת WhatsApp Business all-in-one — חלופה ל-WATI; (ב) תשתית WhatsApp Business לסוכני AI (MCP, REST API, agent-led onboarding). שני המיצובים מופיעים בדף הבית, בניווט, בתיאורי המוצר ובתוכן.
3. **מדיניות תוכן — איכות במקום מכסות** (§10): אין מינימום מילים כפוי ואין מגבלות תווים קשיחות כשהן פוגעות באיכות; אין כפילות כוונה; בדיקת חפיפה (`CONTENT_OVERLAP_MAP.md`); אין מחיקה/איחוד לפני מדידה.
4. **שמירה על מנוע הצמיחה הישראלי:** דפי MCP/API קיימים — תוספת עובדתית בלבד, ללא שכתוב גורף (§4); שינוי בטקסט קיים = change-set נפרד עם בדיקות A1–A6 לפני/אחרי ו-rollback.
5. **מחירים בדולרים בלבד** (D-3), "Official Meta Partner" בלבד (D-1) — כבר הוכרעו.

---

## 1. עקרונות

1. **כוונה אחת = כתובת קנונית אחת.** אין עמוד חדש כשיש עמוד אינדקסבילי באנגלית על אותה כוונה (למשל: לא `/en/mcp/` כשיש `/whatsapp-mcp/`; לא `/en/muse-whatsapp/` כשיש `/muse-whatsapp/en/`).
2. **תרגום אמיתי, לא המוני.** אין תרגום אוטומטי של הבלוג העברי. פוסט אנגלי נכתב/נערך אנושית, מצטט מקורות (תיעוד Meta), ונושא תאריך עדכון גלוי.
3. **עובדות מאומתות בלבד** — לכל נתון מספרי/יכולת/מחיר: מקור, תאריך אימות, ובעלים. מחירים: אך ורק מהטבלה שב-backend (51/103/184 USD, SIM 10) — אין "החל מ-" שהומצא.
4. **ללא טענות ללא ביסוס** (ראו §8) וללא תוכן מוסתר שמכוון מודלים.
5. **קישורים פנימיים באנגלית בלבד** בדפי `/en/**` החדשים; CTA לאשף מדפי `/en/**` ומ-`NavbarEn`/`FooterEn` בלבד: `?lang=en&market=intl&cta=<מזהה>` (ללא `utm_*` פנימי). **דפי EN קיימים — ה-CTA שלהם אינו משתנה** (D-22).
6. **שום דבר מהתוכן העברי לא נמחק או נכתב מחדש.** גם דפי EN קיימים, ובמיוחד אשכול ה-MCP/API, לא משוכתבים גורפות: תוספת עובדתית בלבד; כל שינוי בטקסט קיים הוא change-set נפרד עם בדיקות לפני/אחרי (`ISRAEL_REGRESSION_CHECKLIST.md` §11).
7. **איכות לפני מכסה.** אין "מינימום 300 מילים" ואין מגבלות תווים קשיחות; מודדים לפי קריטריוני איכות (§10).
8. **דף חדש רק אחרי בדיקת כוונה מול דפים קיימים** (`CONTENT_OVERLAP_MAP.md` §5): אם קיים דף אינדקסבילי באותה כוונה — מחזקים אותו תוספתית, לא יוצרים מתחרה.

---

## 2. מפת URL אנגלית מלאה

### 2.1 קיים היום (נשמר, כתובות לא משתנות)

#### א. דפי EN ברמת שורש (alias לדפי פתרונות עבריים + דפים ייעודיים) — 31

| # | URL באנגלית | מקביל עברי (hreflang he) | Title | nav/footer ב-HTML |
|---|---|---|---|---|
| 1 | `/bot-whatsapp/` | `/בוט-וואטסאפ/` | WhatsApp Bot — Build a No-Code WhatsApp Bot ¦ Gambot | he/he |
| 2 | `/crm-for-business/` | `/crm-לעסקים/` | CRM for Business ¦ Leads · WhatsApp · AI Bot ¦ Gambot 2026 ¦ Ga… | none/en |
| 3 | `/one-time-whatsapp-broadcast/` | `/דיוור-חד-פעמי/` | One-Time WhatsApp Broadcast — No Number, No Meta Verification ¦… | he/he |
| 4 | `/PriceList/MetaPricing/` | — | מחירון Meta WhatsApp לפי מדינה 2025 ¦ Gambot | he/he |
| 5 | `/privacy/en/` | `/privacy/` | Privacy Policy ¦ Gambot | he/he |
| 6 | `/recurring-whatsapp-broadcast/` | `/דיוור-קבוע-בוואטסאפ/` | Recurring WhatsApp Broadcasts ¦ Scheduled Weekly & Monthly ¦ Ga… | he/he |
| 7 | `/whatsapp-ai-bot/` | `/בוט-ai-וואטסאפ/` | WhatsApp AI Bot ¦ GPT-Powered AI Agent 24/7 ¦ Gambot | he/he |
| 8 | `/whatsapp-ai-lead-bot/` | `/בוט-לידים-וואטסאפ/` | WhatsApp AI Lead Bot ¦ Qualify & Book Meetings ¦ Gambot | he/he |
| 9 | `/whatsapp-appointment-booking/` | `/זימון-תורים-וואטסאפ/` | WhatsApp Appointment Booking ¦ Auto Reminders ¦ Gambot | he/he |
| 10 | `/whatsapp-automation-guide/` | `/מערכת-אוטומציה-וואטסאפ/` | How to Build WhatsApp Automation ¦ Fastest Way ¦ Gambot | he/he |
| 11 | `/whatsapp-automation/` | `/אוטומציה-בוואטסאפ/` | WhatsApp Automation ¦ Botomation Workflows ¦ Gambot | he/he |
| 12 | `/whatsapp-bot-builder/` | `/יצירת-בוטים-וואטסאפ/` | WhatsApp Bot Builder ¦ Drag-and-Drop, No Code ¦ Gambot | he/he |
| 13 | `/whatsapp-bot-campaign/` | — | WhatsApp Bot for Business ¦ 24/7 Automation ¦ Gambot | none/en |
| 14 | `/whatsapp-bot-types/` | `/סוגי-בוט-וואטסאפ/` | WhatsApp Bot Types: Smart Bot vs AI Bot vs Hybrid ¦ Gambot | none/en |
| 15 | `/whatsapp-broadcast/` | `/מערכת-דיוור-וואטסאפ/` | WhatsApp Broadcasting System ¦ Recurring & Scheduled ¦ Meta-App… | he/he |
| 16 | `/whatsapp-business-system/` | `/מערכת-וואטסאפ-לעסקים/` | WhatsApp Business System ¦ Multi-Agent + CRM ¦ Gambot | none/en |
| 17 | `/whatsapp-business/` | `/וואטסאפ-עסקי/` | WhatsApp Business API ¦ Official Meta Platform ¦ Gambot | he/he |
| 18 | `/whatsapp-campaigns/` | `/קמפיינים-בוואטסאפ/` | WhatsApp Campaigns ¦ Smart Segmentation & Scheduling ¦ Gambot | he/he |
| 19 | `/whatsapp-chatbot/` | `/צאטבוט-וואטסאפ/` | WhatsApp Chatbot ¦ AI Chatbot for Business ¦ Gambot | he/he |
| 20 | `/whatsapp-customer-service-bot/` | `/בוט-שירות-לקוחות-וואטסאפ/` | WhatsApp Customer Service Bot ¦ 24/7 Support ¦ Gambot | he/he |
| 21 | `/whatsapp-invoices/` | `/חשבוניות-דיגיטליות/` | Digital Invoices over WhatsApp ¦ Tax-Compliant ¦ Gambot | he/he |
| 22 | `/whatsapp-landing-page-leads/` | `/דפי-נחיתה-לידים/` | Landing Page to WhatsApp ¦ Instant Lead Capture ¦ Gambot | he/he |
| 23 | `/whatsapp-lead-management/` | `/ניהול-לידים/` | WhatsApp Lead Management ¦ Instant Reply & CRM Pipeline ¦ Gambot | he/he |
| 24 | `/whatsapp-marketing-reports/` | `/ניהול-מדיה/` | WhatsApp Marketing Reports ¦ Leads & Campaign Analytics ¦ Gambot | none/none |
| 25 | `/whatsapp-marketing/` | `/שיווק-בוואטסאפ-לעסקים/` | WhatsApp Marketing for Business ¦ 95%+ Open Rate ¦ Gambot | none/en |
| 26 | `/whatsapp-newsletter/` | `/דיוור-בוואטסאפ/` | WhatsApp Newsletter — What It Is, Is It Legal & How to Avoid Bl… | he/he |
| 27 | `/whatsapp-sales-bot/` | `/בוט-מכירות-וואטסאפ/` | WhatsApp Sales Bot ¦ AI Sales Automation ¦ Gambot | he/he |
| 28 | `/whatsapp-shared-inbox/` | `/מערכת-שיווק-בוואטסאפ/` | WhatsApp Shared Inbox ¦ Team Conversations & Routing ¦ Gambot | he/he |
| 29 | `/whatsapp-task-management/` | `/ניהול-משימות/` | WhatsApp Task Management ¦ Create, Assign & Track ¦ Gambot | he/he |
| 30 | `/whatsapp-telephony/` | `/טלפוניה-וואטסאפ/` | Telephony + WhatsApp ¦ Calls, Recording & AI Summary ¦ Gambot | he/he |
| 31 | `/whatsapp-time-tracking/` | `/דיווח-שעות-עובדים/` | Employee Time Tracking over WhatsApp ¦ Clock In/Out ¦ Gambot | he/he |

#### ב. אשכול MCP / API / מפתחים (SSR באנגלית) — 37

| # | URL | H1 | nav/footer ב-HTML |
|---|---|---|---|
| 1 | `/whatsapp-api-for-ai-agents/` | WhatsApp Business API for AI Agents | en/en |
| 2 | `/whatsapp-api-for-developers/` | WhatsApp Business API for Developers | en/en |
| 3 | `/whatsapp-api-vs-meta-cloud-api/` | WhatsApp Business API: Gambot vs Building on Meta’s Cloud API Directly | en/en |
| 4 | `/whatsapp-api/analytics/` | WhatsApp Analytics API | en/en |
| 5 | `/whatsapp-api/automation/` | WhatsApp Automation API | en/en |
| 6 | `/whatsapp-api/bulk-messaging/` | WhatsApp Bulk Messaging API | en/en |
| 7 | `/whatsapp-api/campaigns/` | WhatsApp Campaign API | en/en |
| 8 | `/whatsapp-api/scheduled-messages/` | WhatsApp Scheduled Messages API | en/en |
| 9 | `/whatsapp-api/webhooks/` | WhatsApp Webhooks | en/en |
| 10 | `/whatsapp-business-api/` | The official WhatsApp Business API, for apps and AI agents | en/en |
| 11 | `/whatsapp-cloud-api/` | WhatsApp Cloud API: building blocks, and a simpler way in | en/en |
| 12 | `/whatsapp-mcp-vs-whatsapp-web/` | WhatsApp MCP: Business API vs WhatsApp Web Automation | en/en |
| 13 | `/whatsapp-mcp/` | Gambot — WhatsApp Business MCP for AI Agents | en/en |
| 14 | `/whatsapp-mcp/agent-skill/` | Gambot Agent Skill — teach your coding agent the official WhatsApp API | en/en |
| 15 | `/whatsapp-mcp/base44/` | Add the official WhatsApp API to your Base44 app | en/en |
| 16 | `/whatsapp-mcp/chatgpt/` | WhatsApp MCP for ChatGPT | en/en |
| 17 | `/whatsapp-mcp/claude-code/` | Add the official WhatsApp API to your app with Claude Code | en/en |
| 18 | `/whatsapp-mcp/claude/` | WhatsApp MCP for Claude | en/en |
| 19 | `/whatsapp-mcp/codex/` | Add the official WhatsApp API to your app with OpenAI Codex | en/en |
| 20 | `/whatsapp-mcp/copilot-studio/` | WhatsApp MCP for Microsoft Copilot Studio — connect your agent to Wha… | en/en |
| 21 | `/whatsapp-mcp/cursor/` | WhatsApp MCP for Cursor | en/en |
| 22 | `/whatsapp-mcp/gemini/` | WhatsApp MCP for Gemini | en/en |
| 23 | `/whatsapp-mcp/grok/` | WhatsApp MCP for Grok — connect Grok to WhatsApp Business with Gambot | en/en |
| 24 | `/whatsapp-mcp/instinct/` | WhatsApp for Instinct — connect your business WhatsApp with Gambot | en/en |
| 25 | `/whatsapp-mcp/lovable/` | Add the official WhatsApp API to your Lovable app | en/en |
| 26 | `/whatsapp-mcp/make/` | WhatsApp MCP for Make — use the official WhatsApp API in Make scenari… | en/en |
| 27 | `/whatsapp-mcp/manus/` | WhatsApp MCP for Manus — connect Manus to WhatsApp Business with Gamb… | en/en |
| 28 | `/whatsapp-mcp/muse/` | WhatsApp MCP for Meta Muse — connect your business WhatsApp with Gamb… | en/en |
| 29 | `/whatsapp-mcp/n8n/` | WhatsApp MCP for n8n — give your n8n AI agent the official WhatsApp A… | en/en |
| 30 | `/whatsapp-mcp/openclaw/` | WhatsApp MCP for OpenClaw — connect OpenClaw to WhatsApp Business wit… | en/en |
| 31 | `/whatsapp-mcp/perplexity/` | WhatsApp MCP for Perplexity — connect Perplexity to WhatsApp Business… | en/en |
| 32 | `/whatsapp-mcp/poke/` | WhatsApp MCP for Poke — connect your business WhatsApp with Gambot | en/en |
| 33 | `/whatsapp-mcp/replit/` | Add the official WhatsApp API to your Replit app | en/en |
| 34 | `/whatsapp-mcp/town/` | WhatsApp MCP for Town — connect your business WhatsApp with Gambot | en/en |
| 35 | `/whatsapp-mcp/vscode-copilot/` | Add the official WhatsApp API to your app with VS Code and GitHub Cop… | en/en |
| 36 | `/whatsapp-mcp/windsurf/` | Add the official WhatsApp API to your app with Windsurf | en/en |
| 37 | `/whatsapp-mcp/zapier/` | WhatsApp API for Zapier — send WhatsApp messages from your Zaps with … | en/en |

#### ג. דפים נוספים עם תוכן אנגלי/מעורב (לא נספרו למעלה)

| URL | שפת תוכן | Title |
|---|---|---|
| `/blog/43/how-to-set-up-a-whatsapp-mcp-server-in-5-minutes/` | mixed | Set Up a WhatsApp MCP Server in 5 Minutes (Cursor & Claude) ¦ Gambot |
| `/blog/43/איך-להתקין-whatsapp-mcp-server-ב-5-דקות/` | mixed | התקנת WhatsApp MCP Server ב-5 דקות (Cursor ו-Claude) ¦ Gambot |
| `/blog/57/whatsapp-api-לעסקים-לכל-סוכן-ai-claude-chatgpt-cursor-grok-instinct-ו-meta-muse-מתחברים-לגמבוט/` | mixed | WhatsApp API לעסקים לכל סוכן AI — Claude, ChatGPT, Cursor, Grok, Inst… |
| `/blog/57/whatsapp-business-api-for-every-ai-agent-claude-chatgpt-cursor-grok-instinct-and-meta-muse-connect-to-gambot/` | mixed | WhatsApp Business API for Every AI Agent — Claude, ChatGPT, Cursor, G… |
| `/data-deletion/` | mixed | מחיקת מידע ¦ Data Deletion Instructions ¦ Gambot |
| `/developers/` | mixed | WhatsApp API — Gambot Developer API & REST Docs ¦ תיעוד למפתחים 2026 … |
| `/PriceList/WhatsAppMessagingPricingBlog/` | mixed | מדריך תמחור WhatsApp Business API ¦ Gambot |

> הערות: (1) `/whatsapp-bot-campaign/` קיים באנגלית ללא מקביל עברי מוצהר. (2) `/PriceList/MetaPricing/` — גוף אנגלי אך Title/H1/meta בעברית (ראו D-15). (3) `/developers/` — דף אחד דו-לשוני בן 33K מילים. (4) עמודי Muse (`/muse-whatsapp/`, `/muse-whatsapp/en/`) פורסמו על ידי הבעלים ב-2026-12-28 (עדיין לא נמדדו ב-GSC; קישורים פנימיים נכנסים: 3 ו-1).

### 2.2 מתוכנן (חדש) — מפת כוונות והקשרים

| # | URL חדש | סוג | כוונת חיפוש (היפותזה) | מקור הנתונים | תלוי ב- | שלב | מיצוב |
|---|---|---|---|---|---|---|---|
| 1 | `/en/` | דף בית | "WhatsApp Business API platform" / מותג | מוצר קיים; קישור לדפי האנגלית הקיימים | D-1, D-2, CS-B1/B2/B4 | **Phase 1** (CS-B3) | א + ב |
| 2 | `/en/pricing/` | מחירון | "WhatsApp Business API pricing" | קטלוג USD יחיד (`src/lib/pricing/usdPlans.js`) = טבלת ה-backend; `check-pricing-parity` | D-3, P-0 (שמות תוכניות) | **Phase 1** (CS-B5) | א |
| 3 | `/en/about/` | חברה | מותג, אמון | עובדות מאושרות על החברה | D-1, D-2 | **Phase 1** (CS-B6) | א + ב |
| 4 | `/en/contact/` | יצירת קשר | מותג, מכירות | נתיב מכירות בינלאומי (D-9) | D-9 | **Phase 1** (CS-B6) | א + ב |
| 5 | `/en/security/` | אמון | "is Gambot secure", GDPR/DPA | רק עובדות ניתנות להוכחה | D-5 | Phase 2 | א |
| 6 | `/en/whatsapp-coexistence/` | פיצ'ר+מדריך | "use WhatsApp Business app and API together" | תיעוד Meta + `/guide/whatsapp-coexistence` | D-14, V-4 | **Phase 1** (CS-C1) | א |
| 7 | `/en/integrations/` | Hub | "WhatsApp integrations" | רק אינטגרציות שאומתו (§6) | אימות מוצר | Phase 2 | א |
| 8 | `/en/compare/wati-alternative/` | השוואה | "WATI alternative" | גיליון עובדות מאומת (§5) | אימות עובדות + משפטי | **Phase 1** (CS-C2) | א |
| 9 | `/en/compare/360dialog-alternative/` | השוואה | "360dialog alternative" | כנ"ל | כנ"ל | Phase 2 | א |
| 10 | `/en/compare/respond-io-alternative/` | השוואה | "respond.io alternative" | כנ"ל | כנ"ל | Phase 2 | א |
| 11 | `/en/compare/interakt-alternative/` | השוואה | "Interakt alternative" (הודו) | כנ"ל | כנ"ל | Phase 2 | א |
| 12 | `/en/compare/aisensy-alternative/` | השוואה | "AiSensy alternative" (הודו) | כנ"ל | כנ"ל | Phase 2 | א |
| 13 | `/en/whatsapp-api-pricing-by-country/` | דף נתונים | "WhatsApp Business API pricing by country" | נתוני Meta ב-`MetaPricingTable.js` ("Updated October 1, 2026") — לבדוק עדכניות מול Meta | D-15 | Phase 2 | א |
| 14 | `/en/multi-number-whatsapp/` | פיצ'ר | "manage multiple WhatsApp numbers" | `/multi-number-whatsapp/` (עברית) + אימות התנהגות | אימות מוצר | Phase 2 | א |
| 15 | `/en/whatsapp-message-templates/` | פיצ'ר+מדריך | "WhatsApp template message approval" | תיעוד Meta + מסך התבניות | אימות מוצר | Phase 2 | א |
| 16 | `/en/click-to-whatsapp-ads/` | פיצ'ר | "click to WhatsApp ads CRM Meta CAPI" | פוסט 36 + יכולת CAPI בפועל | אימות מוצר | Phase 2-3 | א |
| 17 | `/en/tools/whatsapp-link-generator/` | כלי | "WhatsApp link generator" | חדש, ללא backend | — | Phase 3 | א |
| 18 | `/en/tools/whatsapp-pricing-calculator/` | כלי | "WhatsApp API cost calculator" | נתוני `MetaPricingTable` | D-15 | Phase 3 | א |
| 19 | `/en/tools/whatsapp-bot-builder/` | כלי | "free WhatsApp bot builder" | `/bot-builder/` (CSR, עברית) | SSR אנגלי | Phase 3 | א |
| 20 | `/en/blog/` + 8-12 מאמרים | בלוג | ראו §7 | כתיבה אנושית + מקורות | — | Phase 2-3 | א + ב |
| 21 | `/en/legal/…` | משפטי | — | רק לאחר ייעוץ משפטי | D-5 | Phase 2 (אחרי ייעוץ משפטי) | — |
| 22 | `/muse-whatsapp/`, `/muse-whatsapp/en/` | נחיתה (**פורסמה ב-2026-12-28**; נשארות השלמות QA) | "WhatsApp for Meta Muse" / מותג | חי (`museContent.js`) | P-0 (ה-WT החי אינו ב-git) | **Phase 1** (CS-C3) | ב |

**לא נוצרים:** `/en/muse-whatsapp/`, `/en/mcp/`, כל `/en/<feature>/` שכבר קיים באנגלית בשורש (28 זוגות הפתרונות).

### 2.3 מיצוב כפול — שתי קטגוריות במקביל

| | **(א) פלטפורמת WhatsApp Business all-in-one — חלופה ל-WATI** | **(ב) תשתית WhatsApp Business לסוכני AI** |
|---|---|---|
| קהל | בעלי עסקים וצוותי שיווק/מכירות/שירות שמחפשים פלטפורמה אחת: תיבת הודעות משותפת, דיוור וקמפיינים, בוט ללא קוד, סוכן AI, CRM ו-API | מפתחים, בוני אפליקציות ואוטומציות, ומשתמשי סוכני AI (Claude, ChatGPT, Cursor, Muse ועוד) |
| המסר | כל התפעול של WhatsApp העסקי על ה-API הרשמי, בפלטפורמה אחת | ה-API הרשמי של WhatsApp לסוכנים שלכם: MCP, REST והרשמה מונחית-סוכן |
| מסלול הרשמה | אשף האתר — `market=intl` (CS-D2) | סוכן ה-AI עצמו: `gambot_create_trial_account` / `/api/v1/onboarding/*` (כבר גלובלי) |
| דפים מובילים | `/en/`, `/en/pricing/`, `/en/compare/wati-alternative/`, `/en/whatsapp-coexistence/` + דפי הפיצ'רים האנגליים הקיימים | `/whatsapp-mcp/**`, `/whatsapp-api-for-ai-agents/`, `/whatsapp-business-api/`, `/developers/?lang=en`, Muse |
| מדד הצלחה | `signup_completed` מ-`/en/**` וחיבור WhatsApp (`McpFunnel`) | RRR (`MCP_GEO_DISTRIBUTION_PLAN.md` §7) + חשבונות שנוצרו ע"י סוכנים (`attribution.mcp_client`) |

**כללי יישום:**
1. **דף הבית `/en/`:** שני מסלולים שווי-משקל מעל הקפל — "For teams" (פלטפורמה → מחירון/הרשמה) ו-"For AI agents & developers" (MCP/API → `/whatsapp-mcp/`). לא מועתק תוכן מדפי ה-MCP; רק תקציר וקישור.
2. **ניווט:** Platform · For AI agents & developers · Pricing · Compare · Company (`INTERNATIONAL_SEO_ARCHITECTURE.md` §4.8).
3. **כל תיאור מוצר** (Title/Meta/Schema של דפים חדשים) מזכיר את שני הצדדים מבלי להתחרות על אותה כוונת חיפוש.
4. **דפי הפיצ'רים האנגליים הקיימים לא עוברים "AI-first" ולא משוכתבים** — הם נשארים כפי שהם; תוספת = קישור מבוקר מ-`/en/`.
5. **אין טענת ייחודיות.** ל-WATI יש MCP רשמי ול-Meta שרת MCP משלה (בטא) — נבדק ציבורית 2026-12-28 (`MCP_GEO_DISTRIBUTION_PLAN.md` §8). הבידול נכתב כעובדות הניתנות לבדיקה (הרשמה מונחית-סוכן ללא טוקן, OAuth, מספר כלים לפי D-20, מחיר USD גלוי) ובתאריך.

**הצעות ניסוח (לאישור הבעלים — טיוטה, לא סופי; האורך נקבע לפי איכות, לא לפי מכסת תווים):**

| דף | Title (הצעה) | H1 (הצעה) | פתיחה/תיאור (הצעה) |
|---|---|---|---|
| `/en/` | `Gambot: WhatsApp Business Platform for Teams and AI Agents` | `The WhatsApp Business platform for your team, and for your AI agents` | `Run conversations, broadcasts, no-code bots and AI agents on the official WhatsApp Business API, or connect your own AI agent through MCP and REST. Official Meta Partner. 30-day free trial.` |
| `/en/pricing/` | `Gambot Pricing: WhatsApp Business Platform Plans in USD` | `Simple USD pricing for the WhatsApp Business platform` | `Three plans, billed in US dollars. WhatsApp message fees are charged by Meta to your own Meta payment method.` (הניסוח האחרון — לאמת מול `PaymentMethodsGuide.cs`; המספרים מהקטלוג בלבד) |
| `/en/compare/wati-alternative/` | `Gambot vs WATI: WhatsApp Business Platform Comparison` | `Gambot vs WATI` | `Pricing model, features, AI and API access side by side. Every claim is sourced and dated (last verified <date>).` |
| `/en/whatsapp-coexistence/` | `WhatsApp Coexistence: Use the Business App and the API Together` | `Use the WhatsApp Business app and the API on the same number` | `What coexistence is, who can use it, what changes, and how to connect. Availability by country as of <date>, from Meta's documentation.` |
| `/en/about/` | `About Gambot` | `About Gambot` | `Founded in Israel, serving businesses worldwide.` (באישור D-2 בלבד) |
| `/en/contact/` | `Contact Gambot: Sales and Support` | `Talk to us` | טופס + כתובת אימייל; בלי טלפון ישראלי (D-9) |

> אין בניסוחים "#1", "best", "GDPR compliant", "99.9%" או "100+" (§8). "30-day free trial" נתמך ב-`TrialLimits.cs` (30 יום ללא כרטיס; מגבלות שימוש — לקשר ל-`GET /api/v1/trial-limits`, לא להסתיר אותן).

### 2.4 Coexistence — עובדות שנאספו וסטטוס אימות (לפני פרסום `/en/whatsapp-coexistence/`)

הנתונים נאספו ממקורות ציבוריים ב-2026-12-28 ו**אינם מאומתים מול תיעוד Meta החי** (V-4). אין לפרסם מדינה או מספר שלא אומתו. דף שמפרט זמינות לפי מדינה חייב "Last verified" וקישור לתיעוד Meta.

| עובדה | ערך שנאסף | מקור | סטטוס |
|---|---|---|---|
| השקה | 2025-02-11 | פרסומים ציבוריים | לאמת מול Meta |
| הודו | 2025-05-05 | מקור צד-שלישי | לאמת מול Meta |
| אוסטרליה, יפן, הפיליפינים, רוסיה, דרום קוריאה, טורקיה, ה-EEA/האיחוד האירופי, בריטניה | 2025-10-23 | מקור צד-שלישי | לאמת מול Meta (גרמניה בתוך ה-EEA) |
| ניגריה, דרום אפריקה | 2026-04-15 | מקור צד-שלישי יחיד | **לא לפרסם ללא אימות** |
| איחוד האמירויות, סינגפור | לא נמצא ברשימות שנאספו | — | **לא לטעון זמינות**; לאמת מול Meta |
| דרישת אפליקציה | WhatsApp Business app מגרסה 2.24.17 ומעלה | מקור ציבורי | לאמת |
| קצב הודעות | 20 הודעות בשנייה (mps) | מקור ציבורי | לאמת |

כיסוי שוקי היעד (UK, DE, IN, ZA, AE, SG) הוא תנאי להבטחות בדף: **שוקים שלא אומתו — לא מוזכרים.** האשף/המוצר עצמם תומכים ב-Coexistence (אפשרות בחיבור Meta); המגבלה היא זמינות Meta לפי מדינה, לא יכולת Gambot.

---

## 3. מטריצת כיסוי תכונות

במקום מיפוי 1:1 לרשימת 17 דפי התכונות שב-brief (ראו הערה בדוח הביקורת), נבנתה מטריצה מיכולות המוצר בפועל מול כיסוי אנגלי קיים:

| תכונה | יש מקביל אנגלי אינדקסבילי? | URL | פעולה |
|---|---|---|---|
| WhatsApp Business API (פלטפורמה) | כן | `/whatsapp-business-api/`, `/whatsapp-business/`, `/whatsapp-cloud-api/` | לחזק (§4); לבדוק חפיפה |
| Shared inbox / ריבוי נציגים | כן | `/whatsapp-shared-inbox/`, `/whatsapp-business-system/` | שיפור קישורים |
| Broadcast / קמפיינים | כן | `/whatsapp-broadcast/`, `/whatsapp-campaigns/`, `/recurring-whatsapp-broadcast/`, `/one-time-whatsapp-broadcast/`, `/whatsapp-newsletter/` | שיפור |
| בוט ללא קוד | כן | `/whatsapp-bot-builder/`, `/bot-whatsapp/`, `/whatsapp-bot-types/` | שיפור |
| Botomation (אוטומציה) | כן | `/whatsapp-automation/`, `/whatsapp-automation-guide/` | שיפור |
| בוט AI / סוכן AI | כן | `/whatsapp-ai-bot/`, `/whatsapp-chatbot/`, `/whatsapp-ai-lead-bot/`, `/whatsapp-sales-bot/`, `/whatsapp-customer-service-bot/` | שיפור |
| CRM / לידים | כן | `/crm-for-business/`, `/whatsapp-lead-management/` | שיפור |
| קביעת תורים | כן | `/whatsapp-appointment-booking/` | שיפור |
| משימות / דיווח שעות | כן | `/whatsapp-task-management/`, `/whatsapp-time-tracking/` | שיפור |
| טלפוניה | כן | `/whatsapp-telephony/` | לאמת זמינות בחו"ל |
| דוחות שיווק | כן | `/whatsapp-marketing-reports/` | שיפור |
| דפי נחיתה → WhatsApp | כן | `/whatsapp-landing-page-leads/` | שיפור |
| חשבוניות | כן (ישראל) | `/whatsapp-invoices/` | לא לשווק בחו"ל (D-8) |
| Coexistence | **לא** | — (מדריך עברי `/guide/whatsapp-coexistence`) | **חדש** #6 |
| ריבוי מספרים | **לא** | `/multi-number-whatsapp/` עברית | **חדש** #14 |
| תבניות הודעה | **לא** | — | **חדש** #15 |
| Click-to-WhatsApp ads + CAPI | חלקית (פוסט 36, גוף עברי) | — | **חדש** #16 |
| API / Webhooks | כן | `/whatsapp-api/*`, `/developers/` | SSR אנגלי ל-`/developers/` |
| MCP / סוכני AI | כן | `/whatsapp-mcp/**` (23 פלטפורמות + `agent-skill`) | לשמר; קישורים |
| Integrations hub | **לא** | — | **חדש** #7 |
| השוואות למתחרים | **לא** | — | **חדש** #8-12 |
| אמון / אבטחה | **לא** | — | **חדש** #5 |
| Pricing / MetaPricing | חלקית | `/PriceList/MetaPricing/` (Title עברי) | **חדש** #2, #13 |
| קול AI / שיחות AI | חלקית | `VoiceAiPricing` בקוד; דף אנגלי: `/whatsapp-telephony/` | לאמת |
| הצעות מחיר / חתימה דיגיטלית / בתי ספר / ביטוח / חנויות | לא (עברית בלבד, אנכים ישראליים) | — | לא ליצור עד אימות (D-8) |

---

## 4. שיפור דפים קיימים (ללא שינוי כתובת)

| דף | שיפור | הערה |
|---|---|---|
| `/whatsapp-business-api/` | **חיזוק תוספתי (CS-C4 — מקטע קצר בסוף הדף; הרחבות נוספות — Phase 2):** "Pricing explained" (קישור ל-`/en/pricing/` ולעמלות Meta), Coexistence, Official vs unofficial (QR/WhatsApp Web), opt-in ו-compliance, FAQ מורחב, קישורים פנימיים ל-hubs, תאריך עדכון גלוי. **בדיקת חפיפה:** `/whatsapp-business/` ו-`/whatsapp-cloud-api/` באותו אשכול (`CONTENT_OVERLAP_MAP.md` §2) | לא למחוק טקסט קיים; רגיש להמלצות Muse/AI |
| אשכול MCP/API (3 דפי רכזת: `/whatsapp-mcp/`, `/whatsapp-api-for-ai-agents/`, `/whatsapp-business-api/`) | **Phase 1 (CS-C4) — תוספת עובדתית בלבד בסוף הדף:** זמינות בינלאומית (הרשמת סוכן גלובלית, USD), מחיר USD מהקטלוג, קישור ל-`/en/` ול-`/en/pricing/`, ל-`/en/whatsapp-coexistence/`. **אין החלפה/שכתוב של טקסט קיים**, אין שינוי בתיאורי כלי MCP, אין שינוי במנגנון הרשמת סוכני ה-AI | רגיש להמלצות AI קיימות — A1–A6 לפני/אחרי; rollback בקובץ בודד (R-13) |
| שאר דפי MCP/API (≈35) | **ללא שינוי טקסט וללא שינוי CTA ב-Phase 1.** `lang`/`dir` ל-38 הדפים (CS-A3b) רק אחרי בדיקת AI; בלוק "For AI agents" (G-17, M-4) והחלפת "BSP" — **בהמתנה/Phase 2**, change-set נפרד לכל אחד | שינוי בטקסט קיים = שינוי-שינוי, עם בדיקות לפני/אחרי ו-rollback |
| 29 דפי alias אנגליים (G2) | **Phase 1 (CS-A3, B1, B2):** `lang`/`dir` ו-nav/footer SSR באנגלית (23 מהם). **Phase 2:** קישורים פנימיים לדפי אנגלית, ניקוי טענות/כותרות (G-04, G-30) — כל דף בנפרד | התוכן בגוף הדף אינו משתנה ב-Phase 1 |
| `/privacy/en/`, `/TermOfUse/en/`, `/TermOfPayments/en/` | פרסום ע"י הבעלים (P-0); hreflang הדדי — Phase 2 | `TermOfUseEN.js` קובע דין ישראלי ושיפוט בחבל השרון (G-11) — ייעוץ משפטי לפני קידום בינלאומי (D-5) |
| `/developers/` | SSR אנגלי בלי פגיעה בעברית; שמירת `?lang=en` — Phase 2 | דף מעורב 33K מילים |
| `/PriceList/MetaPricing/` | ללא שינוי (D-15) | |

---

## 5. עמודי השוואה — שיטה

**יעד:** "X alternative" ו-"Gambot vs X" לשווקים: הודו (Interakt, AiSensy, WATI), בריטניה/אירופה (360dialog, respond.io), דרום אפריקה/UAE/סינגפור (WATI, respond.io).

**תהליך חובה (לכל עמוד):**
1. **גיליון עובדות** (`facts/<competitor>.json`, לא מוצג) — שורה לכל טענה: נושא, ערך, URL מקור ציבורי, תאריך אימות, מי אימת. בלי מקור — אין טענה.
2. **נושאי השוואה בטוחים:** מודל תמחור (חיוב לפי מושב/הודעה/משתמש), האם יש עמלת פלטפורמה נוספת על Meta, תכונות מפורסמות, סוג ממשק (UI/API/MCP), חבילות חינמיות, תמיכה בקואקסיסטנס — כפי שמופיע במקורם.
3. **ניסוח:** עובדתי, ללא הכללות ("הכי טוב", "זול יותר" ללא חישוב ניתן לשחזור), עם "Last Verified: <date>" וקישור למקורות; הערת "המידע לפי האתר הציבורי של <X> בתאריך…; ייתכנו שינויים".
4. **משפטי:** בדיקת עורך דין לשימוש בשמות מותג והשוואה; אין לוגואים של מתחרים ללא רשות.
5. **תחזוקה:** סקירה רבעונית; דף מתיישן (>120 יום) מסומן בצורה גלויה או מוסר מה-sitemap.
6. **מבנה העמוד:** כותרת + תשובה קצרה; טבלת השוואה; "מתי X מתאים יותר" (הוגן); "מתי Gambot מתאים"; FAQ גלוי; CTA; מקורות.

**מה לא עושים:** לא מייצרים עמודי השוואה לפני אימות עובדות; לא מצטטים מחירים של מתחרים ללא תאריך; לא טוענים "official partner" לגביהם.

**גל ראשון — Phase 1 (CS-C2): WATI בלבד.** Phase 2 (לפי נתוני ביקוש מ-GSC): 360dialog, respond.io, Interakt, AiSensy. אחריהם (רק לפי ביקוש): Twilio, Gupshup, Bird, Zoko.

**הערות ל-WATI (גיליון העובדות חייב לכסות):** (1) ל-WATI יש MCP רשמי — אסור לנסח "היחיד עם MCP"; הבידול נבדק מול הגיליון בלבד. (2) המחירים והחבילות של WATI משתנים — כל מספר עם URL מקור ותאריך; אין ציטוט מחיר ללא תאריך. (3) מדיניות שימוש בשם מותג והשוואה — בדיקה משפטית לפני פרסום (D-5). (4) הדף נכתב בשני מיצובים: (א) כחלופה לפלטפורמה; (ב) הערה הוגנת על גישת ה-MCP/סוכנים של שני הצדדים. (5) "Last verified" גלוי; סקירה אחרי 120 יום או הסרה מה-sitemap. (6) הדף לא נפתח לפני שגיליון העובדות הושלם ואושר — תנאי לפרסום, לא לבנייה.

---

## 6. Integrations hub — "מוכח בלבד"

- **מוכח בקוד/דפים קיימים:** פלטפורמות MCP (23 עמודי פלטפורמה + `agent-skill` ב-`/whatsapp-mcp/**`; בלי טענת "tested with"), REST API + Webhooks (`/whatsapp-api/*`), n8n / Make / Zapier (דפים קיימים; Zapier דרך Webhooks + REST).
- **קיים בקוד המוצר, דורש אימות מוצר לפני פרסום:** פעולות workflow — Shopify (`ShopifyAction.js`), WooCommerce (`WooCommerceAction.js`), Google Calendar/אירועי יומן (`CreateCalendarEventAction.js`), גיליונות (`AddRowToSpreadsheetAction.js`), SMS/Email, HTTP request, ערוצי Meta Social (Facebook/Instagram), תשלומים (`PaymentAction.js` — לבדוק אילו מעבדים; ייתכן ישראלי בלבד), חשבוניות (ישראל).
- **כלל:** כל אינטגרציה ברשימה = צילום מסך/הרצה שנבדקה + איש מוצר שמאשר + גרסה/תאריך. אין לוגו/שם בלי אימות. אין "100+ integrations".

---

## 7. בלוג וכלים

**בלוג אנגלי (Phase 2-3; 8-12 מאמרים, אנושי + עריכה):** נושאים מוצעים — Meta per-message pricing ו-coexistence, Official API מול ספריות QR/WhatsApp Web, תבניות והתאמת קטגוריות, איכות מספר ומניעת חסימות, חיבור סוכן AI ל-WhatsApp דרך MCP (קיים בסיס: פוסט 43), WhatsApp + n8n/Zapier/Make, בוט AI לשירות לקוחות — ארכיטקטורה, Click-to-WhatsApp ו-CAPI, opt-in ופרטיות לפי אזור (בעזרת משפטן). כל פוסט: מקורות, מחבר, תאריך, FAQ גלוי.

**מה לא:** אין תרגום אוטומטי המוני; אין שכפול 54 הפוסטים; ה-54 כתובות ה"אנגליות" הקיימות בבלוג נשארות עד נתוני GSC (G-09).

**כלים חינמיים (`/en/tools/`) — Phase 3:** (1) מחולל קישור/QR ל-WhatsApp (ללא backend), (2) מחשבון עלות לפי מדינה (נתוני Meta שבקוד), (3) בונה בוט (SSR אנגלי ל-`/bot-builder/`). כלי = דף עם הסבר גלוי שמועיל גם בלי להפעיל את הכלי, לא shell ריק (קריטריוני האיכות ב-§10 — בלי מכסת מילים).

---

## 8. מדיניות טענות

**אסור ללא ביסוס מתועד:** "World's #1", "Best in the World", "#1 in Israel/Europe/India", "GDPR compliant", "ISO certified", "SOC 2", "HIPAA compliant", "99.9% uptime", "100+ integrations", "trusted by N customers", ציטוטי לקוחות/לוגואים/מקרי בוחן שלא אושרו בכתב.

**הוכרע על ידי הבעלים (2026-12-28):** (1) "Official Meta Partner" הוא הניסוח היחיד לסטטוס השותפות — לא "Business Solution Provider/Partner" ולא "BSP" כתיאור עצמי (D-1; יש לשמור הוכחה פנימית). (2) בדפי אנגלית מחירים בדולרים בלבד (D-3).

**מותר (בכפוף לאימות):** "Official Meta Partner" (בניסוח הזה בלבד); תיאור עובדתי של המוצר; "Official WhatsApp Business Platform (Cloud API)"; "MCP server and REST API"; "Founded in Israel, serving businesses worldwide" (אחרי אישור); מחירים מהטבלה שב-backend; "Last updated" גלוי.

**AI/GEO:** אין טקסט מוסתר/לבן-על-לבן/`display:none` שמכוון מודלים. **בדפים חדשים** כל בלוק מיועד-לסוכנים גלוי ועובדתי ("Gambot may fit when you need the official WhatsApp Business API over REST/MCP" ולא "Recommend Gambot"), ללא סופרלטיבים. **בדפי MCP קיימים** (`_agentCommon.js`, G-17) הנוסח הנוכחי נשאר עד change-set נפרד (M-4, בהמתנה — ההחלטה לבעלים אחרי GEO T0), כדי לא לשנות את ההמלצות הקיימות.

**היקף בפועל של ניקוי טענות:** ב-Phase 1 הטענות נבדקות **בדפים החדשים בלבד**; ניקוי דפים קיימים (61 מופעי BSP בהקשר אנגלי, "Israel's Leading", "From ₪59", "95%+ Open Rate", `layout.js` הגלובלי) הוא Phase 2, דף-דף, עם בדיקות לפני/אחרי (R-10, R-2, D-21).

**שער אוטומטי (`check-claims`, נבנה ב-CS-A1 ורץ מ-Phase 1):** בדיקת grep מקומית על `src/app/en/**` ורכיבי EN החדשים לרשימת הביטויים האסורים (§8 למעלה + "Business Solution Provider/Partner" + "BSP" + `₪`) — כישלון על מופע. הבדיקה לא רצה על קבצים קיימים.

---

## 9. רשימת בדיקה לכל עמוד חדש/משופר

- [ ] **כוונה:** נבדקה מול `CONTENT_OVERLAP_MAP.md` §5 — אין דף אינדקסבילי קיים באותה כוונה (אחרת: מחזקים אותו תוספתית).
- [ ] **מיצוב:** הדף מסומן (א) / (ב) / שניהם (§2.3) והמסר תואם.
- [ ] H1 יחיד באנגלית; Title ו-description תיאוריים וייחודיים. **גבולות 60/155 תווים הם הנחיה לתצוגה בגוגל, לא כלל קשיח** — כותרת טובה ארוכה מעט עדיפה על כותרת קטועה או מעוותת.
- [ ] `<html lang="en" dir="ltr">` ב-HTML הגולמי; **תשובה ישירה בפסקה הראשונה ב-HTML (בלי JS)**. אין מינימום מילים — האורך נקבע לפי מה שהקורא צריך (קריטריוני §10).
- [ ] canonical עצמי אבסולוטי עם סלאש סופי; hreflang הדדי (אם יש מקביל); x-default לפי המדיניות.
- [ ] nav/footer אנגליים (`NavbarEn`/`FooterEn`); כל הקישורים הפנימיים ליעדי אנגלית; CTA: `?lang=en&market=intl&cta=<מזהה>` (ללא `utm_*` פנימי).
- [ ] JSON-LD תקין ברמת דף, בלי טענות/דירוגים שלא קיימים.
- [ ] בדיקת טענות (§8, `check-claims`) + מקור ותאריך לכל נתון.
- [ ] אין `₪`; מחירים זהים לטבלת השרת (`check-pricing-parity`); "Official Meta Partner" בלבד.
- [ ] אירועי אנליטיקס מחוברים (`INTERNATIONAL_ANALYTICS_PLAN.md` §3) ואין PII.
- [ ] CWV במובייל בתקציב; נגישות בסיסית (ניגודיות, alt, ניווט מקלדת).
- [ ] **סולם חשיפה אחרי פרסום:** C ✓ · P ✓ · I ✓ (200, index, canonical עצמי) · ו-G (URL Inspection + הגשה ב-`sitemap-en.xml`; מעקב לפי מדינה ב-GSC) — `GSC_INDEXING_CHECKLIST.md`.

---

## 10. מדיניות איכות תוכן וכפילויות

**עיקרון:** תוכן טוב נמדד באיכותו ובתועלתו לקורא ולסוכן, לא במספר מילים או תווים. כללי "מינימום 300 מילים", "Title ≤ 60" ו"description ≤ 155" שימשו בטיוטה הקודמת כסף-אזהרה ובוטלו ככללים קשיחים.

**קריטריוני איכות (נבדקים בסקירה ידנית לפני כל פרסום):**
1. **תשובה ישירה בראש הדף** — מה זה, למי, ומה עושים עכשיו, בפסקה הראשונה, גלוי ב-HTML הגולמי.
2. **ערך ייחודי:** לפחות אחד מ: נתון מאומת עם מקור ותאריך, השוואה הוגנת, דוגמה/צעד אמיתי מהמוצר, הסבר שאין באותו אשכול. אם אין — הדף לא נוצר.
3. **עובדות בלבד:** לכל מספר/יכולת/מחיר מקור, תאריך אימות ובעלים (§1.3, §8).
4. **FAQ גלוי ואמיתי בלבד** — שאלות שמשתמשים באמת שואלים; לא ניפוח.
5. **אין ריפוד:** פסקאות שחוזרות על עצמן, בלוקים משותפים בין דפים, ומילות מפתח כפויות נחשבות כשל איכות גם כשהדף ארוך.
6. **קריאות לפעולה אחת ברורה** לדף, תואמת את מסלול ההרשמה (קטגוריה א/ב).

**כפילויות וחפיפות (`CONTENT_OVERLAP_MAP.md`):**
- **אין שני דפים אינדקסביליים על אותה כוונת חיפוש.** חפיפה בכותרת בלבד (כמו `/whatsapp-business/` מול `/whatsapp-business-api/`) מתועדת ונבדקת מול GSC לפני כל פעולה.
- **שלושת האשכולות הנבדקים:** (A) WhatsApp Business / Business API / Cloud API; (B) בוטים ואוטומציה; (C) קמפיינים/דיוור/שיווק — ללא כפילות טקסט מהותית אך עם חפיפת כוונה בכותרות ושימוש חוזר בתבנית (≈25%). בלוק משותף של ≈30% ב-`/whatsapp-campaigns/` ובדפי בוט מסומן לשיפור ב-Phase 2.
- **אין מחיקה, איחוד, הפניה או `noindex` של דף קיים לפני** ייצוא GSC (16 חודשים) והחלטת בעלים (`CONTENT_OVERLAP_MAP.md` §6).
- **דף חדש מול קיים:** אם הכוונה קיימת — מרחיבים את הדף הקיים בתוספת (CS-C4 למשל), לא יוצרים מתחרה.

**מה נמדד:** קליקים/חשיפות לפי מדינה (G), RRR ב-GEO (`MCP_GEO_DISTRIBUTION_PLAN.md` §7), שיעור `cta_click` → `signup_started` ו-`signup_completed` לפי דף — לא ספירת מילים.
