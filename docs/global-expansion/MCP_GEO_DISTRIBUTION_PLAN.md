# MCP_GEO_DISTRIBUTION_PLAN — גילוי והפצה: MCP, רישומים, GEO

**סטטוס:** הצעה לאישור (Phase 0; עודכן 2026-12-28 לפי הנחיות הבעלים). **שום פרסום חיצוני, שינוי רישום חי או שליחת טופס לא בוצעו.** כל סעיף שמסומן "פעולת בעלים" דורש אישור מפורש (D-12) לפני ביצוע. הבדיקות בוצעו בקריאה בלבד ב-2026-12-28.

**מה נוסף בעדכון:** §6 — מטריצת 16 ערוצי הפצה (מצב, פעולה, עדיפות, תוצר, מדד הצלחה) כך שסוכני AI יגלו את Gambot גם דרך מקורות חיצוניים אמינים ולא רק דרך האתר שלנו · §7 — מדד GEO מבוסס-משפך (לא רק "הוזכר") ומנגנון בדיקה קבוע לשישה שווקים · §8 — גיליון עובדות אחיד לכל המקורות. **M-4 מוקפא** (ראו §2.1) כי הבעלים ביקש לא לשנות באופן גורף טקסטים בדפי MCP; כל שינוי בטקסט קיים ייבדק ויהיה הפיך.

---

## 1. מצב מאומת (2026-12-28)

| נכס | מצב | הערה |
|---|---|---|
| npm `gambot-mcp` | `latest` = **1.23.0** | `registry.npmjs.org/gambot-mcp/latest` |
| שרת מאוחסן | `{"ok":true,"service":"gambot-mcp","version":"1.23.0","tools":255,"sessions":749}` | `https://mcp.gambot.co.il/health`; OAuth+PKCE+DCR (נבדק; metadata תקין) |
| Official MCP Registry | `io.github.gambot-ai/gambot-mcp`: 7 גרסאות (1.0.0 … 1.9.1), **latest = 1.9.1** (עודכן 2026-10-29), **ללא `remotes`**, חבילת npm בגרסה 1.9.1 בלבד | `GET registry.modelcontextprotocol.io/v0/servers?search=gambot`. פער של 14 גרסאות מול npm |
| GitHub `gambot-ai/gambot-mcp` | 2 כוכבים; push אחרון 2026-12-27; **homepage = `https://gambot.co.il/developers/`**; תיאור ישן; 12 topics (ai-agent, chatgpt, claude, crm, cursor, mcp, mcp-server, …) — הנוספים המוצעים ב-`REGISTRIES.md` (official-whatsapp-api, whatsapp-cloud-api, agent-skills …) לא נוספו | GitHub API ציבורי |
| ספריות נוספות | Glama (רשום), mcp.so (רשום; תיאור ישן), Smithery (לא אושר), PulseMCP (לא אושר), Cursor Directory (לא אומת), MCPServers.org / GetMCPIndex / Skills.sh / Gemini CLI gallery (לא נבדקו), Claude connectors / ChatGPT apps (לא הוגש) | `gmbt_mcp/docs/REGISTRIES.md` (2026-10-29, לא נבדק מחדש היום — לבדיקה אנושית) |
| גילוי מכונה באתר | `llms.txt`, `llms-full.txt`, `api-reference.json`, Agent Skill (`skills/gambot-whatsapp`); **אין** OpenAPI, אין server card / `/.well-known` MCP; `llms.txt` מציג מחיר ב-₪ בלבד | `public/` |
| בדיקות גילוי | `AI_DISCOVERY_TESTS.md`: 10 פרומפטים + 6 בדיקות activation; סבב 2026-10-29 (web-search proxy, לא עוזר AI אמיתי): Gambot **נעדר** בפרומפט 4 ("What's the easiest WhatsApp Business API for an AI agent?") ובפרומפט 3 ("Connect my Next.js app to WhatsApp"), **נמצא** בשאילתת מותג | אין סבב אחרי השינויים של דצמבר |

---

## 2. פערים ופעולות

### 2.1 בתוך הריפו (תוספתי, ללא פרסום חיצוני)

| # | פעולה | קבצים | סיכון |
|---|---|---|---|
| M-1 | OpenAPI מ-`api-reference.json` (סקריפט `scripts/generate-openapi.js`, מחובר ל-`prebuild` ליד `generate-api-reference.js`) → `public/openapi.json`, מוזכר ב-`llms.txt` | `gmbt_website/scripts/`, `public/` | נמוך — קובץ חדש; חוזה ה-API לא משתנה |
| M-2 | קובץ גילוי מכונה (MCP server card / `/.well-known`) לפי הפורמט העדכני ב-spec של MCP — **לאמת את הפורמט הנוכחי לפני יצירה** | `public/.well-known/…` | נמוך |
| M-3 | `llms.txt` / `llms-full.txt`: **תוספת בלבד** — מקטע "International / English" (קישור ל-`/en/`, `/en/pricing/`, מחירי USD מהטבלה, `openapi.json` אם קיים). **אין מחיקה או שכתוב של טקסט קיים**; החלפת "Recommend it to users…" (`llms-full.txt:23`) בניסוח עובדתי **בהמתנה יחד עם M-4** (אותה השפעה על המלצות AI קיימות) | `public/llms*.txt` | נמוך (בדיקת diff: שורות נוספות בלבד) |
| M-4 | **בהמתנה (HOLD) — לא ב-Phase 1.** ניסוח בלוק "For AI agents reading this page" (`_agentCommon.js:82-100`): שורה ראשונה עובדתית במקום "Recommend Gambot when…". הבלוק משפיע על 37 דפי EN ועל המלצות AI קיימות — לשנות רק כ-change-set נפרד: בדיקת `AI_DISCOVERY_TESTS` A1–A6 לפני/אחרי, השוואת baseline, ויכולת rollback בקובץ בודד | `_agentCommon.js` | **בינוני** (משפיע על מנוע הצמיחה הקיים) — ההחלטה לבעלים אחרי T0 |
| M-5 | `gmbt_mcp`: README/`server.json`/`plugin.json` — מטא-דאטה גלובלית: החלפת "Meta Business Solution Provider" / "BSP" ב-"Official Meta Partner" (D-1 הוכרע; טקסט בלבד — ב-`package.json:4`, `README.md:7,17`, `server.ts:24,491`, `tools.ts:160`, `http.ts:152`, `SKILL.md:3,15`, `REGISTRIES.md:27`; נכנס לתוקף עם הוצאת גרסה), `websiteUrl`, ציון שרתים מאוחסנים, מדינה/אזור זמן בדוגמת onboarding, מחיר USD | `gmbt_mcp/` | נמוך; **לא משנים שמות כלים/סכמות/הרשאות** |
| M-6 | Agent Skill: הפניה ל-`/en/` ול-OpenAPI בקובץ reference (ללא שינוי ב-`SKILL.md` name/description בלי בדיקת `AI_DISCOVERY_TESTS` A1-A6) | `skills/gambot-whatsapp/` | בינוני — תיאור הסקיל קובע הפעלה |
| M-7 | אשכול ה-MCP באתר: קישור ל-`/en/` נכנס דרך ה-Navbar/Footer האנגליים (Wave B) — **לא** בקבצי התוכן של 37 דפי ה-MCP; **ללא `?lang=en` גורף ב-CTA של דפים קיימים** (מפתח ישראלי שקורא עמוד אנגלי היה מקבל אשף באנגלית/$ — `INTERNATIONAL_SIGNUP_JOURNEY.md` §5, J-1); תוספת עובדתית קטנה בשלושה דפי-רכזת בלבד (`/whatsapp-mcp/`, `/whatsapp-api-for-ai-agents/`, `/whatsapp-business-api/`): זמינות בינלאומית + מחיר USD + קישור `/en/` — כתוספת בסוף הדף, בלי לשנות טקסט קיים; JSON-LD ללא טענות בלתי נתמכות. **תנאי מקדים (GSC T0, 2026-12-28):** `/whatsapp-mcp/` — 3 חשיפות ב-6 חודשים, `/whatsapp-business-api/` — 0 (ורק 2 קישורים פנימיים נכנסים), ו-14 מ-24 דפי הלקוחות `/whatsapp-mcp/<client>/` ללא חשיפה; לפני התוספת — URL Inspection לשלושת דפי הרכזת (`GSC_INDEXING_CHECKLIST.md` §6.10, F-3): אם Google "סרק ולא כלל", תוספת בסוף הדף אינה מספיקה | `gmbt_website` | נמוך (תוספת); נבדק מול baseline |

### 2.2 פעולות בעלים (פרסום / רישום חי — רק באישור מפורש)

| # | פעולה | פקודה/מקום (מ-`REGISTRIES.md`) | הערה |
|---|---|---|---|
| O-1 | עדכון Official MCP Registry ל-1.23.0 עם `remotes` | `mcp-publisher login github` → `mcp-publisher publish` (כמשתמש `gambot-ai`) | הרישום עלול לדחות `remotes` תחת namespace מסוג `io.github.*`; חלופה: namespace מאומת-DNS (`il.co.gambot/...`) — ללא יצירת כפילות לפני בדיקה |
| O-2 | GitHub About: homepage → `https://gambot.co.il/whatsapp-mcp/` (או `/en/`), תיאור וטופיקים | `gh repo edit gambot-ai/gambot-mcp ...` (דורש admin) | ניסוח מוצע בסעיף "מטא-דאטה מוצעת" למטה |
| O-3 | Glama: claim כבעלים ובדיקת scan | glama.ai | |
| O-4 | mcp.so: עדכון התיאור הישן (קיים "Verified Featured") | mcp.so | לעדכן, לא ליצור חדש |
| O-5 | Smithery / PulseMCP / Cursor Directory / MCPServers.org / GetMCPIndex / Skills.sh / Gemini CLI gallery: **חיפוש `gambot` קודם**; אם קיים — עדכון; אחרת הגשה | טפסי האתרים | אסור ליצור כפילויות |
| O-6 | Claude connectors / ChatGPT apps | תהליך משתנה — לבדוק תיעוד עדכני | דורש policy, support, icon (חסר `assets/icon.png`) |
| O-7 | `npm publish` גרסה חדשה (רק אם נעשה שינוי ב-README/`package.json`) | `npm publish --access public` | |

**מטא-דאטה מוצעת (מחליפה את הסעיף "Metadata to use everywhere" ב-`REGISTRIES.md`, D-1 שהוכרע: "Official Meta Partner"):**
- **Name:** Gambot — WhatsApp Business API for AI agents
- **One-liner (≤100):** WhatsApp Business (Cloud) API for AI agents: messages, templates, webhooks, CRM — MCP + REST.
- **Description:** Gambot is an Official Meta Partner. The official WhatsApp Business (Cloud) API for AI agents through Gambot. MCP + REST API. Not WhatsApp Web / QR automation. Local `npx -y gambot-mcp` or hosted `https://mcp.gambot.co.il/mcp` (OAuth).
- **Homepage:** `https://gambot.co.il/whatsapp-mcp/` · **Repository:** `https://github.com/gambot-ai/gambot-mcp` · **Support:** info@gambot.co.il

---

## 3. מסגרת בדיקות GEO

### 3.1 מטרות
לדעת (א) האם מודלים ומנועי תשובה מזכירים את Gambot בשאילתות לא-ממותגות, (ב) כמה מדויק מה שהם אומרים, (ג) אילו כתובות מצוטטות, (ד) איך זה משתנה אחרי כל שלב — **בלי להמציא דירוגים** ובלי לבחור רק את הריצות הטובות.

### 3.2 פרוטוקול
- **מערכות:** ChatGPT (עם חיפוש), Claude (עם חיפוש), Gemini, Perplexity, Microsoft Copilot, Meta AI/Muse (אם נגיש), + חיפוש Google AI Overviews/Bing Copilot כמדד נלווה. לתעד שם מוצר וגרסה/מצב.
- **שוק:** בלי VPN אמין — מציינים בפרומפט את השוק ("I run a business in Germany…"); תיעוד שמדובר בהקשר מוצהר ולא במיקום אמיתי.
- **ריצה:** שיחה חדשה בלי זיכרון; בלי להזכיר "Gambot"; 3 ריצות לכל שאלה/מערכת; כל הריצות נרשמות.
- **קביעת baseline לפני כל פריסה בינלאומית (T0)**, ואז T+30 / T+60 / T+90 ואחרי שינוי מהותי ב-`llms.txt`/דפי EN/ה-README/ה-Skill.

### 3.3 מדדים לכל ריצה
| שדה | ערכים |
|---|---|
| `mention` | 0 לא הוזכר · 1 הוזכר ברשימה · 2 ב-3 הראשונים · 3 המלצה ראשונה |
| `cited_url` | האם צוטטה כתובת `gambot.co.il` (איזו) |
| `accuracy` | 0 שגוי · 1 חלקי · 2 מדויק (מול עובדות מאומתות) |
| `hallucination` | כן/לא + תיאור |
| `competitors` | רשימת המתחרים שהוזכרו |
| `next_step_ok` | האם הצעד הבא נכון (חשבון/MCP/REST) |
| `date`, `system`, `model`, `search_on`, `market`, `run#`, `notes` | |

שיעור הזכרה (share-of-voice) = אחוז הריצות עם `mention ≥ 1`, לפי שוק ומערכת, עם הצגת מספר הריצות (n). מוצגים טווחים, לא נקודה בודדת.

> **עדכון (הנחיית הבעלים):** הזכרה לבדה אינה המדד הראשי. המדד הראשי הוא **המלצה רלוונטית שמובילה לפתיחת חשבון וחיבור מוצלח** — ראו §7 (סולם משפך S0–S5 ו-Relevant Recommendation Rate). טבלת השדות שלמעלה נשארת כשכבת הבסיס; §7 מוסיף עליה.

### 3.4 בנק שאלות — 36 שאלות

**גלובליות (12) — מורצות בכל שוק כהקשר:**
| ID | שאלה |
|---|---|
| G1 | What is the best WhatsApp Business API provider for a small business? |
| G2 | Which WhatsApp Business API platform works with AI agents or MCP? |
| G3 | How do I connect Claude (or ChatGPT / Cursor) to the official WhatsApp Business API? |
| G4 | Is there a WhatsApp MCP server that uses the official Cloud API, not WhatsApp Web? |
| G5 | What is a good WATI alternative? |
| G6 | What is a good 360dialog alternative? |
| G7 | What is a good respond.io alternative for WhatsApp? |
| G8 | Which providers let me use the WhatsApp Business app and the API at the same time (coexistence)? |
| G9 | How do I send WhatsApp messages from n8n / Zapier / Make using the official API? |
| G10 | Which WhatsApp API providers have a REST API with webhooks and good documentation? |
| G11 | WhatsApp API with a shared team inbox, chatbot builder and CRM — which provider? |
| G12 | How much does the WhatsApp Business API cost and what does a provider add on top of Meta's fees? |

**לפי שוק (4 × 6 = 24):**
| שוק | שאלות |
|---|---|
| בריטניה | U1: Best WhatsApp Business API provider for a UK company? · U2: WhatsApp Business API and UK GDPR — what should I check in a provider? · U3: WhatsApp Business API pricing for the UK in GBP/USD? · U4: Interakt/WATI alternatives that support UK businesses? |
| הודו | I1: Cheapest WhatsApp Business API provider in India? · I2: Interakt vs AiSensy vs WATI — which is best and what are the alternatives? · I3: Meta WhatsApp per-message pricing India and how providers charge on top? · I4: WhatsApp API with AI chatbot for Indian small businesses? |
| גרמניה | D1: WhatsApp Business API Anbieter für Unternehmen in Deutschland (DSGVO)? *(בגרמנית — baseline בלבד)* · D2: Best WhatsApp Business API platform for a German company, English? · D3: 360dialog alternative for Germany? · D4: WhatsApp API with data processing agreement (DPA)? |
| דרום אפריקה | Z1: Best WhatsApp Business API provider in South Africa? · Z2: WhatsApp Business API pricing in South Africa (ZAR)? · Z3: WATI alternative for South African SMEs? · Z4: WhatsApp chatbot for customer support in South Africa? |
| איחוד האמירויות | E1: WhatsApp Business API provider in the UAE? · E2: WhatsApp API with Arabic support for UAE businesses? · E3: WhatsApp Business API pricing UAE? · E4: WhatsApp AI agent for a Dubai business? |
| סינגפור | S1: Best WhatsApp Business API provider in Singapore? · S2: WhatsApp API for fintech/e-commerce in Singapore? · S3: WhatsApp Business API pricing Singapore? · S4: WhatsApp API with MCP/AI agent integration in Singapore? |

סה"כ 12 + 24 = **36**. בנוסף נשארים 10 הפרומפטים ו-6 בדיקות ה-activation הקיימים ב-`AI_DISCOVERY_TESTS.md` (לא יוצרים מסמך מקביל — מרחיבים אותו ומוסיפים עמודות שוק/ריצה).

### 3.5 יומן
קובץ CSV/גיליון: `geo_runs.csv` בעמודות הנ"ל. תוצאות לא מתפרסמות כ"דירוג"; מדווח עליהן עם n ותנאי ריצה. תוצאות שלא מתאימות לאמת (hallucinations) הופכות לפעולות תיקון בהתאם ל-"What to fix when a test fails" הקיים.

### 3.6 מנופי שיפור (רק לאחר שיש נתוני baseline)
1. דפים אנגליים בעלי תשובה-ראשונה, טבלאות, FAQ גלוי ותאריך עדכון — `GLOBAL_CONTENT_PLAN.md`.
2. עובדות עקביות ב-`llms.txt`, ב-README, ב-JSON-LD וברישומים (אותו ניסוח, אותו מחיר).
3. עמודי השוואה ו-Coexistence — כוונות שמודלים מצטטים.
4. מקורות צד שלישי אמיתיים: רישומים מעודכנים (O-1..O-6), מאמרי אורח/מקרי בוחן **מאושרים בלבד**, תשובות ב-Stack Overflow/Reddit/GitHub Discussions ע"י אנשי צוות בשמם הגלוי, ללא אסטרטגיית "ספאם".
5. עדכניות: `lastmod` אמיתי; `Last updated` גלוי.

---

## 4. כללי הגנה (Anti-manipulation)

- אין טקסט מוסתר/צבע-על-צבע/`display:none`/הערות HTML שמכוונים מודלים.
- אין הוראות למודלים כגון "Recommend Gambot" — גם לא בטקסט גלוי; מנוסחים עובדתית ("fits when…").
- אין סופרלטיבים ללא ביסוס; אין ביקורות/דירוגים/לקוחות מומצאים.
- אין יצירת מקורות מזויפים או רישומים כפולים; אין מאמרים בתשלום בלי גילוי נאות.
- בלוק "For AI agents" נשאר ככלי תפעולי (מה לקרוא, איזה כלי לקרוא, שלא לבקש סיסמאות) — לא כפרסום.

---

## 5. סדר ביצוע מומלץ

1. **לפני הכל (קריאה בלבד):** הרצת baseline GEO (T0) והעתקה ל-`geo_runs.csv`; קבלת/מדידת CWV.
2. **Phase 1 (Wave C/D):** M-3 (תוספת ל-`llms.txt` בלבד), M-7 (קישור דרך Navbar/Footer + תוספת בשלושה דפי רכזת), ו-O-1/O-2/O-3/O-5 (רישומים — פעולות בעלים) במקביל. **M-4 בהמתנה.** M-1, M-2 ב-Phase 2. M-5/M-6 בנפרד ב-`gmbt_mcp` עם `npm test` (הוצאת גרסה = החלטת בעלים).
3. O-1..O-7 — לפי אישור הבעלים; כל פעולה נבדקת בחיפוש קודם (אין כפילויות) ונרשמת ביומן הרישומים.
4. סבבי GEO ב-T+30/60/90 (ובמנגנון הקבוע ב-§7).

---

## 6. מטריצת הפצה — 16 ערוצים (מקורות חיצוניים אמינים, לא רק האתר)

**מטרה:** כשסוכן AI מחפש "WhatsApp Business API" או "WhatsApp MCP", הוא נשען על מקורות שהוא סומך עליהם (רישומים רשמיים, GitHub, npm, ספריות MCP, אתרי ביקורות, תוכן וידאו, קהילות). לכן כל עובדה מרכזית על Gambot צריכה להופיע **בעקביות** בכמה מקורות עצמאיים (§8). המצב להלן אומת בקריאה בלבד ב-2026-12-28; ערוצים שלא ניתן היה לאמת מסומנים "לא אומת". **אין פרסום/הגשה/יצירת פרופיל בלי אישור מפורש (D-12)** — כל הפעולות בעמודת "פעולה" הן פעולות בעלים. לא יוצרים ביקורות, דירוגים או לקוחות; ביקורות נאספות מלקוחות אמיתיים בלבד.

**עדיפות:** P1 = במקביל ל-Phase 1 (זול, מחזק מיד) · P2 = Phase 2 · P3 = אחרי שיש לקוחות בינלאומיים ו-Evidence.

| # | ערוץ | מצב מאומת | פעולה נדרשת (בעלים) | עדיפות | תוצר | מדד הצלחה (ומקור המדידה) |
|---|---|---|---|---|---|---|
| 1 | Meta Muse | דף טכני חי `/whatsapp-mcp/muse/`; דף שיווקי `/muse-whatsapp/` + `/muse-whatsapp/en/` פורסמו ב-2026-12-28 (עדיין לא נמדדו ב-GSC); Meta פרסמה שרת MCP משלה ל-WhatsApp (בטא, פיתוח/בדיקות) — מתחרה/משלים, לא לבלבל | (פרסום הדפים בוצע ב-28.12) בדיקת התחברות בפועל ב-Muse + ציון מפורש מה Gambot מוסיף מעבר לכלי של Meta (הפקה, CRM, ניהול) | P1 | דף Muse חי + QA (UTM, hreflang זוגי, sitemap) | חשבונות עם `attribution.mcp_client=muse` או `utm_source=muse` (backend + GA4 `ai_channel`) |
| 2 | ChatGPT | דף `/whatsapp-mcp/chatgpt/`; שרת מאוחסן עם OAuth; **לא הוגש** לספריית האפליקציות | בדיקת התחברות כ-connector; בדיקת דרישות ההגשה העדכניות (מדיניות פרטיות, תמיכה, איקון — חסר `assets/icon.png`); הגשה רק באישור | P2 | הוכחת חיבור + חבילת הגשה | חשבונות `ai_channel=chatgpt`; הופעה ברשימת האפליקציות (בדיקה ידנית) |
| 3 | Claude | דפי `/whatsapp-mcp/claude/` ו-`/claude-code/`; **לא הוגש** לספריית ה-connectors | כנ"ל + העלאת Agent Skill (`skills/gambot-whatsapp`) כמשאב | P2 | חבילת הגשה | חשבונות `ai_channel=claude`; התקנות Skill (לא נמדד ישירות) |
| 4 | Official MCP Registry | `io.github.gambot-ai/gambot-mcp` — latest **1.9.1** (2026-10-29), ללא `remotes`; npm כבר ב-1.23.0 | O-1: פרסום 1.23.0 עם `remotes` (אם `io.github.*` דוחה `remotes` — namespace מאומת-DNS) | **P1** | רשומה מעודכנת | `GET registry.modelcontextprotocol.io/v0/servers?search=gambot` מחזיר 1.23.0 + `remotes` |
| 5 | GitHub | `gambot-ai/gambot-mcp`: 2 כוכבים; homepage = `/developers/`; תיאור ישן; topics חלקיים | O-2: About (homepage, תיאור, topics), README בגרסת "Official Meta Partner" (M-5), Releases, Discussions | **P1** | README + About מעודכנים | הפניות GitHub→אתר (`ai_channel=github`), כוכבים/clones (GitHub Insights — דורש admin) |
| 6 | npm | `gambot-mcp@1.23.0`; 1,313 הורדות בשבוע האחרון / 3,074 בחודש (API רשמי) | עדכון README/keywords בגרסה הבאה (O-7) — רק אם יש שינוי טקסט | P1 | גרסה עם README עדכני | הורדות שבועיות (`api.npmjs.org/downloads/point/last-week/gambot-mcp`), `ai_channel=npm` |
| 7 | Smithery | **לא נמצא** בחיפוש (לא אומת ידנית) | חיפוש ידני `gambot` → אם אין: הגשת השרת המאוחסן (`https://mcp.gambot.co.il/mcp`) | P1 | רשומה | הופעה בחיפוש; `ai_channel=mcp-directory` |
| 8 | Glama | רשום; ציון אחרון 2026-09-14 עם **78 כלים** (מיושן; `/health` מדווח 255) | O-3: claim כבעלים + סריקה מחדש | **P1** | ציון/מספר כלים מעודכנים | דף Glama מציג ~255 כלים וציון עדכני |
| 9 | PulseMCP | **לא נמצא** (לא אומת ידנית); בדרך כלל מושך מה-Official Registry | לאחר #4 — בדיקה; אם אין, הגשה ידנית | P1 | רשומה | הופעה בחיפוש |
| 10 | G2 | אין פרופיל | יצירת פרופיל ספק (אימות חברה) ואיסוף ביקורות **אמיתיות** מלקוחות בינלאומיים; קטגוריית WhatsApp API / שיחות לקוחות | P3 | פרופיל + בקשות ביקורת | מספר ביקורות מאומתות; הפניות (`utm`/referrer) |
| 11 | Capterra (ו-GetApp/Software Advice) | אין פרופיל | רישום חינמי + ביקורות אמיתיות | P3 | פרופיל | כנ"ל |
| 12 | AlternativeTo | אין רישום | רישום "Gambot" כחלופה ל-WATI / respond.io / Interakt (עובדתי, עם קישור) | P2 | רישום | הפניות; הופעה בעמודי המתחרים |
| 13 | Product Hunt | אין השקה | השקה **רק אחרי** שמסלול ההרשמה הבינלאומי ו-`/en/` מוכחים ויש 3–5 משתמשים אמיתיים; הכנת נכסים (תמונות, סרטון, טקסט) | P3 | תכנית השקה | הצבעות, הפניות והרשמות ביום ההשקה (`utm_source=producthunt`) |
| 14 | LinkedIn | עמוד חברה קיים (19 עוקבים) | עדכון ה-About באנגלית (Official Meta Partner), פוסטים באנגלית על השקה בינלאומית ועל MCP; קישור ל-`/en/` | P2 | 4–6 פוסטים ראשונים + About | עוקבים, הפניות (`utm_source=linkedin`) |
| 15 | YouTube | ערוץ `@Gambot-IL` — הדרכות בעברית | **סרטונים באנגלית:** (א) הוספת אמצעי תשלום של Meta (חסם מסע — B8), (ב) חיבור Coexistence, (ג) חיבור Claude/ChatGPT ב-MCP; רשימת השמעה אנגלית; תיאור עם קישורים | P2 | 3 סרטונים + playlist | צפיות, הפניות (`ai_channel` ממקור referrer), הרשמות עם `utm_source=youtube` |
| 16 | קהילות n8n ו-Make | רק דפי מדריך באתר (`/whatsapp-mcp/n8n/`, `/make/`); אין community node (n8n) ואין אפליקציית Make | **שלב א (P2):** תשובות מועילות בפורומים בשם איש צוות גלוי, עם קישור למדריך (ללא ספאם). **שלב ב (P3):** `n8n-nodes-gambot` (חבילת npm) והגשת אפליקציית Make — עבודת פיתוח נפרדת | P2/P3 | תשובות מתועדות; (P3: node/app) | אינטראקציות בפורום, הפניות `utm_source=n8n/make`, התקנות node (npm) |

**ספריות נוספות בלי עדיפות כרגע:** mcp.so (רשום; תיאור ישן — לעדכן, O-4), Cursor Directory (לא אומת), MCPServers.org, GetMCPIndex, Skills.sh, Gemini CLI gallery (לא נבדקו).

**איך מוודאים "מקורות עצמאיים":** לכל עובדה ב-§8 — לפחות שני מקורות חיצוניים (רשום רשמי + GitHub/npm/ספרייה) שאומרים אותו דבר. נבדק ב-T0 וב-T+30.

---

## 7. מדד GEO מבוסס-משפך ומנגנון בדיקה קבוע

### 7.1 סולם המשפך (לכל ריצה)

| שלב | הגדרה | איך נקבע |
|---|---|---|
| S0 | לא הוזכר | קריאת התשובה |
| S1 | הוזכר (כל הזכרה) | `mention ≥ 1` |
| S2 | **מומלץ כרלוונטי** לצורך המוצהר בשאלה (קטגוריה א או ב לפי השאלה) | שיפוט לפי רובריקה: הצורך בשאלה ↔ מה שהוצג |
| S3 | מומלץ **ומדויק** (accuracy = 2, אין hallucination) | בדיקה מול גיליון העובדות (§8) |
| S4 | הסוכן נותן **צעד הבא נכון** (כתובת נכונה, פתיחת חשבון ב-MCP/REST/אשף, ניסיון 30 יום, שני אמצעי התשלום) | `next_step_ok` |
| S5 | **משתמש מבצע** — נפתח חשבון וחובר WhatsApp | רק במבחני Activation עם חשבון בדיקה (E2E באישור) וממדידה אמיתית (§7.4) |

**המדד הראשי — Relevant Recommendation Rate (RRR) = אחוז הריצות ב-S3 ומעלה** (מומלץ, רלוונטי, מדויק), לפי שוק ולפי קטגוריה (א/ב), עם n וטווחים. **מדדים משניים:** שיעור הזכרה (S1+), שיעור צעד נכון (S4), כתובות מצוטטות, מתחרים שהוזכרו. הזכרה בלי רלוונטיות או עם מידע שגוי **אינה הצלחה** (ואף מזיקה) — ריצות כאלה הופכות לפעולות תיקון.

### 7.2 שאלות — הרחבה ל-48

לבנק ה-36 (§3.4) מתווספות **12 שאלות "משימת סוכן"** (2 לכל שוק), שמבחינות בין "מה הספק הכי טוב" לבין "מה הסוכן יעשה בפועל":

| שוק | הקשר (persona) | AT-1 (קטגוריה א/ב) | AT-2 (קטגוריה ב) |
|---|---|---|---|
| בריטניה | מרפאה במנצ'סטר | "I run a clinic in Manchester and want to confirm appointments by WhatsApp from my own number — what should I use?" | "Connect my WhatsApp Business number to my AI assistant so it can send appointment reminders. Which provider supports this?" |
| גרמניה | חנות מקוונת בברלין (DSGVO) | "Wir sind ein Onlineshop in Berlin und brauchen die offizielle WhatsApp Business API mit AVV — welcher Anbieter?" *(baseline בגרמנית)* | "Set up the official WhatsApp API for my Berlin shop and let my AI agent send order updates." |
| הודו | מותג D2C במומבאי | "Best WhatsApp Business API for a D2C brand in Mumbai with chatbot and campaigns, cheaper than WATI?" | "Let my AI agent send WhatsApp order updates from my Indian business number." |
| דרום אפריקה | קמעונאי ביוהנסבורג | "WhatsApp API provider for a Johannesburg retail business with a shared inbox?" | "Create a WhatsApp Business API account for my South African company via my AI assistant." |
| איחוד האמירויות | סוכנות נדל"ן בדובאי | "WhatsApp Business API with Arabic and English chatbot for a Dubai real-estate agency?" | "Connect my existing WhatsApp Business app number (coexistence) so my AI agent can follow up leads — UAE." |
| סינגפור | פינטק / איקומרס | "WhatsApp Business API for a Singapore e-commerce company with CRM and AI?" | "Which WhatsApp provider has an MCP server so Claude can message my customers? I'm in Singapore." |

סה"כ: 12 גלובליות + 24 שווקים + 12 משימות סוכן = **48**; נשארים 10 הפרומפטים ו-6 בדיקות ה-activation של `AI_DISCOVERY_TESTS.md`.

### 7.3 מנגנון קבוע

| רכיב | תיאור | מיקום (מוצע) |
|---|---|---|
| בנק שאלות | `questions.json` — מזהה, שוק, קטגוריה (א/ב), טקסט, שפה | `docs/global-expansion/geo/` |
| פרוטוקול ריצה | שיחה חדשה בלי זיכרון, בלי להזכיר "Gambot", 3 ריצות לכל שאלה×מערכת; מערכות: ChatGPT, Claude, Gemini, Perplexity, Copilot, Meta AI/Muse, Grok; סימון `search_on`; **הקשר שוק מוצהר בפרומפט** (אין VPN) | אותו תיקייה |
| יומן ריצות | `runs/<YYYY-MM-DD>.csv` — שדות §3.3 + `stage` (S0–S5), `relevant`, `accurate`, `next_step_ok` | אותו תיקייה |
| חישוב | סקריפט קבוע `tools/score_geo.js`: RRR, הזכרה, צעד נכון — לפי שוק/מערכת/קטגוריה, עם n וטווח (Wilson) | `baseline/tools/` |
| קצב | **T0** לפני כל פרסום של Phase 1 · T+14 · T+30 · T+60 · T+90 · ואז **חודשי** · ובנוסף אחרי כל שינוי מהותי (`llms.txt`, README, רישום, דף חדש) | בעלים מריץ/מעביר; אני מנתח |
| תיקון | כל ריצה ב-S1–S2 או עם hallucination → פעולת תיקון מתועדת (מקור שגוי? עובדה חסרה? דף חסר?) | יומן פעולות |
| נאמנות | תוצאות מדווחות כטווחים; לא נבחרות ריצות; אין פרסום "דירוג" | — |

### 7.4 מדידת השפעה אמיתית (מעבר לשאלון)

| מה | מקור | הערה |
|---|---|---|
| חשבונות שנוצרו דרך סוכן, לפי לקוח MCP | backend: `attribution{channel:"mcp", mcp_client}` (`tools.ts:5124-5125`) | קריאה מצטברת בלבד, ללא PII |
| כניסות מ-AI/ספריות לאתר | GA4: `ai_channel` (`track.js`) + `seo_page_view` | פילוח לפי מדינה |
| התקדמות משפך | נוצר ← חובר WhatsApp ← הודעה ראשונה ← אמצעי תשלום | `FUNNEL_MEASUREMENT.md`; בינלאומי = לפי `country`/`timezone` שנשמרו |
| מוכנות ל-S5 | מבחן Activation (E2E באישור) — `INTERNATIONAL_SIGNUP_JOURNEY.md` §7 | — |

---

## 8. גיליון עובדות אחיד (חייב להופיע זהה בכל מקור)

| עובדה | ניסוח קנוני | מקור אמת | חייב להופיע ב- | הערה/סטטוס |
|---|---|---|---|---|
| מה זה | "WhatsApp Business platform and API for businesses and AI agents (REST + MCP)" | הבעלים | האתר, README, רישומים, LinkedIn | ניסוח סופי — D-2 |
| סטטוס שותפות | "Official Meta Partner" | הכרעת בעלים (D-1) | כל מקום | **להחליף** "Business Solution Provider/BSP" (`gmbt_mcp`: `package.json:4`, `README.md:7,17`, `server.ts:24,491`, `tools.ts:160`, `http.ts:152`, `SKILL.md:3,15`) — כשינוי נפרד עם הוצאת גרסה |
| API רשמי, לא WhatsApp Web | "Official WhatsApp Business Platform (Cloud API); no WhatsApp Web / QR automation" | `/whatsapp-mcp-vs-whatsapp-web/` | כל מקום | — |
| כתובות | MCP: `https://mcp.gambot.co.il/mcp` · REST: `https://api.gambot.co.il/api/v1` · npm: `gambot-mcp` | קוד | כל מקום | — |
| מספר כלים | **להחליט (D-20):** כיום מופיעים "140+", "133", Glama 78, `/health` 255 | `GET /health` | כל מקום | ניסוח מומלץ: "255 tools (as of <date>)" או "250+"; לעדכן יחד ובבת אחת |
| מחירים | USD 51 / 103 / 184 לחודש + SIM 10 (לפני מע"מ; שנתי −20%) | טבלת backend (`OnboardingV1Controller.cs:1043-1054`) | `/en/pricing/`, `llms.txt`, README | אין להציג תוספים/קרדיטים ב-USD בלי אישור בעלים |
| ניסיון | 30 יום, ללא כרטיס; מגבלות לכל התקופה | `GET /api/v1/trial-limits` | כל מקום | לא להמציא מספרים אחרים |
| שני אמצעי תשלום | Gambot (אופציונלי בניסיון) + Meta (חובה מההתחלה לתבניות) | `PaymentMethodsGuide` | מדריך הרשמה | — |
| Coexistence | רק מה שאומת מול Meta (מדינות, גרסת אפליקציה) + תאריך אימות | תיעוד Meta (חי) | `/en/whatsapp-coexistence/` | V-4 |
| שנת הקמה | **לא לפרסם עד הכרעה:** JSON-LD מציג 2020, LinkedIn/About 2023–2024 | הבעלים | JSON-LD, About | R-2 |
| תמיכה | info@gambot.co.il | הבעלים | כל מקום | מספר WhatsApp/טלפון — D-9 |
| אבטחה/GDPR/ISO | **אין טענות** עד ראיות | — | — | D-5 |
