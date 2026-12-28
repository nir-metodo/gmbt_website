# CONTENT_OVERLAP_MAP — מפת חפיפות תוכן וכוונות חיפוש בדפים האנגליים הקיימים

**סטטוס:** ניתוח קריאה בלבד על הייצוא הסטטי (`out/`, baseline 2026-12-28) — נוסף בעקבות הנחיית הבעלים (סעיף 6). **שום דף לא נמחק, אוחד, הופנה או שונה.** ההחלטות כאן הן *המלצות מותנות בנתוני Search Console* (`GSC_INDEXING_CHECKLIST.md`, X-3) ובאישור הבעלים.

---

## 1. שיטה ומגבלותיה

- **מה נמדד:** טקסט `<main>` בלבד (ללא `script`/`style`/`svg`), shingles של 5 מילים. לכל זוג: **containment** (איזה חלק מה-shingles של דף A מופיע גם ב-B), Jaccard, וכותרות H1–H3 משותפות.
- **פרשנות:** containment ≥ 0.50 = כמעט כפילות · 0.25–0.50 = שימוש חוזר בתבנית · < 0.15 = ייחודי.
- **מגבלה חשובה:** דמיון טקסטואלי ≠ חפיפת כוונת חיפוש. שני דפים שונים לגמרי בטקסט עלולים להתחרות על אותה שאילתה (קניבליזציה), ושני דפים דומים בטקסט עשויים לשרת כוונות שונות. **כוונה מוכרעת רק ע"י שאילתה × דף ב-GSC** (X-3). כאן מוסקת כוונה מ-Title/H1/תוכן — היפותזה.
- **כותרות "Next steps / Related / Frequently asked questions" משותפות** ברוב דפי המסגרת — זו תבנית רכיב ולא כפילות תוכן.
- **אשכולות שנבדקו:** A (Business API / Business / Cloud API), B (בוטים ואוטומציה), C (קמפיינים / דיוור / שיווק) + חיתוך B×C. **לא נבדקו:** אשכול CRM/Inbox (`/whatsapp-shared-inbox/`, `/whatsapp-business-system/`, `/crm-for-business/`, `/whatsapp-lead-management/`) ודפי הנתונים של Meta — להשלמה לפני כל החלטה.

---

## 2. אשכול A — WhatsApp Business API / Business / Cloud API

| URL | מילים | Title (מקוצר) | כוונה מוסקת | חפיפת טקסט מרבית | חפיפת כוונה | פעולה מוצעת |
|---|---|---|---|---|---|---|
| `/whatsapp-business/` | ~350–390 | "WhatsApp Business API ¦ Official Meta Platform" · H1 "WhatsApp Business API — The Platform That Changes the Game" | פלטפורמה לצוותים: ניהול שיחות, קמפיינים, בוטים, "green badge" (דף שיווקי שמקורו בעברית) | 0.01 | **גבוהה ב-Title/H1**: מכוון ל-"WhatsApp Business API" — בדיוק כמו `/whatsapp-business-api/` | לא למחוק. **אחרי T0:** להבחין — למקם את הדף כ"פלטפורמה" (קטגוריה א — חלופה ל-WATI) ולשמור את `/whatsapp-business-api/` כדף ה-API למפתחים/סוכנים (קטגוריה ב). שינוי Title/H1 בלבד, URL זהה |
| `/whatsapp-business-api/` | ~850–930 | "WhatsApp Business API — the official API, explained for developers and AI agents" | הסבר מה זה, איך שונה מאפליקציית Business ומ-WhatsApp Web, התחלה מהירה | 0.22 (עם `/whatsapp-cloud-api/`) | נמוכה מול Cloud API; ראו שורה קודמת | **הקנוני** לכוונת "WhatsApp Business API" לקהל מפתחים/סוכנים. חיזוק תוספתי בלבד (מחירים, Coexistence) |
| `/whatsapp-cloud-api/` | ~790–900 | "WhatsApp Cloud API — what Meta hosts, what you still build…" | אבני בניין של Cloud API; מתי לבנות לבד ומתי פלטפורמה | 0.23 (עם `/whatsapp-business-api/`; 3 כותרות משותפות = תבנית) | נמוכה: כוונה שונה (Cloud API כמוצר של Meta) | לשמור כמות שהוא |
| `/whatsapp-api-vs-meta-cloud-api/` | ~1,110 | "Gambot vs Building on Meta Cloud API Directly" | build-vs-buy | 0.03 | נמוכה | לשמור; בסיס לגל ההשוואות |
| `/whatsapp-api-for-developers/` | ~560 | "WhatsApp Business API for Developers" | כניסה למפתחים | 0.05 | בינונית מול `/developers/` ו-`/whatsapp-business-api/` ("api for developers") | לשמור; לא לאחד לפני GSC |
| `/whatsapp-api-for-ai-agents/` | ~790 | "WhatsApp Business API for AI Agents" | סוכני AI | 0.03 | נמוכה | לשמור — ליבת קטגוריה ב |
| `/whatsapp-mcp-vs-whatsapp-web/` | ~680 | "WhatsApp MCP: Business API vs WhatsApp Web Automation" | השוואת גישות | 0.04 | נמוכה | לשמור |
| `/whatsapp-business-system/` | ~430 | "WhatsApp Business System ¦ Multi-Agent + CRM" | inbox משותף + CRM | 0.00 | לבדוק מול `/whatsapp-shared-inbox/` (לא נבדק) | לשמור; להשלים בדיקה |

**מסקנה לאשכול A:** אין כפילות טקסט. הסיכון היחיד הוא **חפיפת Title/H1 בין `/whatsapp-business/` ל-`/whatsapp-business-api/`**; היא מתיישבת בטבעיות עם המיצוב הכפול (סעיף 5).

---

## 3. אשכול B — בוטים ואוטומציה (12 דפים)

| URL | מילים | כוונה מוסקת | חפיפת טקסט מרבית (עם מי) | כותרות משותפות | סיכון | פעולה מוצעת |
|---|---|---|---|---|---|---|
| `/whatsapp-chatbot/` | ~425 | "WhatsApp chatbot" | 0.25–0.26 (`/whatsapp-customer-service-bot/`) | 9 | כוונה כמעט זהה לבוט שירות לקוחות | להבחין H2/דוגמאות אחרי GSC; לא לאחד |
| `/whatsapp-customer-service-bot/` | ~415 | בוט שירות לקוחות | כנ"ל | 9 | כנ"ל | כנ"ל |
| `/bot-whatsapp/` | ~430 | "WhatsApp bot" no-code | 0.26 (`/whatsapp-automation/`) | 8 | כוונה סמוכה ל-automation | כנ"ל |
| `/whatsapp-automation/` | ~420 | אוטומציה/Botomation | 0.26 (`/bot-whatsapp/`) | 8 | כנ"ל | כנ"ל |
| `/whatsapp-bot-builder/` | ~830 | "bot builder" | 0.22 (`/whatsapp-automation-guide/`) | 9 | בינוני | לשמור |
| `/whatsapp-automation-guide/` | ~755 | מדריך אוטומציה | 0.24 (`/whatsapp-bot-builder/`) | 9 | בינוני | לשמור |
| `/whatsapp-ai-bot/` | ~630 | בוט AI | 0.17–0.19 (`/whatsapp-ai-lead-bot/`) | 9 | נמוך-בינוני | לשמור |
| `/whatsapp-ai-lead-bot/` | ~565 | בוט AI לידים/פגישות | 0.19–0.25 (`/whatsapp-sales-bot/`) | 7 | בינוני | לשמור |
| `/whatsapp-sales-bot/` | ~420 | בוט מכירות | 0.25 (`/whatsapp-ai-lead-bot/`) | 7 | בינוני | לשמור |
| `/whatsapp-bot-types/` | ~465 | סוגי בוטים | 0.01 | 1 | נמוך | לשמור |
| `/whatsapp-bot-campaign/` | ~475 | **תוכן: "WhatsApp bot for business ¦ 24/7"** | 0.01 | 1 | **שם ה-URL מטעה** (נשמע כמו דף קמפיין, התוכן הוא דף בוט) | לא לשנות URL; להקפיד בקישורים/עוגנים |
| `/whatsapp-api/automation/` | ~380 | API לאוטומציה (מפתחים) | 0.00 | 0 | נמוך | לשמור |

**מסקנה לאשכול B:** שימוש חוזר בתבנית (~25%) ו-7–9 כותרות משותפות בין דפי "בוט/צ'אטבוט/שירות/אוטומציה"; כוונות סמוכות מאוד ב-3 זוגות (`chatbot`↔`customer-service-bot`, `bot-whatsapp`↔`automation`, `ai-lead-bot`↔`sales-bot`). **פעולה:** הבחנה בתוכן (H2 וגוף ייחודיים), לא איחוד — אחרי נתוני GSC.

---

## 4. אשכול C — קמפיינים / דיוור / שיווק, וחיתוך B×C

| URL | מילים | כוונה מוסקת | חפיפת טקסט מרבית | הערות | פעולה מוצעת |
|---|---|---|---|---|---|
| `/whatsapp-campaigns/` | ~325 | קמפיינים (פלטפורמה) | **0.30–0.32** עם newsletter / broadcast / reports **ועם 8 דפי בוטים** (כל אחד ~0.29–0.31) | **דף דק ותבניתי:** כ-30% מהטקסט הוא בלוק משותף; הטקסט הייחודי ≈ 230 מילים. **עובר סף 300 מילים ובכל זאת דק** — ולכן ספירת מילים אינה מדד איכות | חיזוק ב-Phase 2 (תוכן ייחודי: סגמנטציה, תזמון, דוחות); ללא מחיקה |
| `/whatsapp-broadcast/` | ~850 | מערכת דיוור | 0.14 (`/recurring-…`) | H1 כולל **"Israel's Leading … Meta Approved"** — טענת-על ללא ביסוס + ישראל-ספציפי | ניקוי טענה — כשינוי נפרד לאחר T0 (G-04) |
| `/one-time-whatsapp-broadcast/` | ~1,620 | דיוור חד-פעמי | 0.01 | Title כולל **"From ₪59"** — מחיר ישראלי בכותרת אנגלית | ניקוי Title — כשינוי נפרד; אין מחיר $ בלי אישור בעלים |
| `/recurring-whatsapp-broadcast/` | ~1,710 | דיוור מחזורי/מתוזמן | 0.07 | תוכן ישראלי (דוגמת שבת) — שימושי לישראל, פחות לבינלאומי | נשאר; בדף חדש `/en/` — לא להפנות אליו כדוגמה ראשית |
| `/whatsapp-newsletter/` | ~405 | "WhatsApp newsletter — is it legal" | 0.26 (`/whatsapp-campaigns/`) | כוונת "חוקי?" ייחודית | לשמור |
| `/whatsapp-marketing/` | ~485 | שיווק | 0.00 | Title כולל **"95%+ Open Rate"** — נתון ללא מקור | נתון דורש מקור או הסרה (שינוי נפרד) |
| `/whatsapp-marketing-reports/` | ~480 | דוחות שיווק | 0.21 (`/whatsapp-broadcast/`) | — | לשמור |
| `/whatsapp-api/campaigns/` | ~450 | Campaign API | 0.12 (`/bulk-messaging/`) | 2 כותרות משותפות | לשמור |
| `/whatsapp-api/bulk-messaging/` | ~435 | Bulk API | 0.12 | — | לשמור |
| `/whatsapp-api/scheduled-messages/` | ~410 | Scheduled API | 0.09 | — | לשמור |

**מסקנה לאשכול C:** (1) החפיפה הגדולה היא בין **`/whatsapp-campaigns/` לבין עשרות דפי תבנית** — בעיית "דף דק", לא כפילות; (2) דפי ה-API למפתחים ייחודיים; (3) שלוש טענות/נתונים בכותרות אנגליות דורשים טיפול (ראו `GLOBAL_CONTENT_PLAN.md` §8): "Israel's Leading", "From ₪59", "95%+ Open Rate".

---

## 5. כוונות חדשות מול קיימות — מניעת חפיפה לפני כתיבה

| דף מתוכנן (Phase 1) | כוונה ייחודית | הדף הקיים הקרוב ביותר | הבחנה |
|---|---|---|---|
| `/en/` | מותג + קטגוריה: פלטפורמת WhatsApp Business (א) ותשתית לסוכני AI (ב) | `/whatsapp-business/`, `/whatsapp-business-api/`, `/whatsapp-mcp/` | דף בית = ניווט וכניסה; לא מתחרה על "what is WhatsApp Business API" (שנשאר ב-`/whatsapp-business-api/`) |
| `/en/pricing/` | "WhatsApp Business API pricing" (תוכניות Gambot ב-USD) | `/PriceList/` (עברית, ₪), `/PriceList/MetaPricing/` (עמלות Meta, Title עברי) | שפה/מטבע שונים; מפנה ל-MetaPricing לעמלות Meta; אין כפילות מחירים |
| `/en/whatsapp-coexistence/` | "use WhatsApp Business app and API together" | מזכירים Coexistence ב-`/whatsapp-bot-builder/` (פסקה), מדריך עברי | דף ייעודי; הדפים הקיימים מקשרים אליו, לא מועתקים |
| `/en/compare/wati-alternative/` | "WATI alternative" | `/whatsapp-api-vs-meta-cloud-api/` (build-vs-buy) | כוונה שונה (מתחרה ספציפי) |
| `/muse-whatsapp/en/` | "WhatsApp for Meta Muse" (שיווקי) | `/whatsapp-mcp/muse/` (טכני) | קנוני אחד לכל כוונה; הקישור ההדדי כבר תוכנן |

---

## 6. כללי החלטה

1. **אין מחיקה, איחוד, הפניה או `noindex` של דף קיים** לפני: (א) 16 חודשי נתוני GSC לדף × מדינה × שאילתה, (ב) מדידת ביצועים אחרי כל שינוי קודם, (ג) אישור מפורש של הבעלים.
2. **מועמד לאיחוד** רק דף שמקיים את כולם: אפס חשיפות בכל השווקים ב-16 חודשים, containment ≥ 0.50 מול דף אחר, ואין לו קישורים נכנסים חיצוניים (X-7). גם אז — `301` לדף החזק, לא מחיקה.
3. **דף חדש** — רק לאחר בדיקת כוונה מול טבלה זו וה-GSC; "כוונה אחת = כתובת קנונית אחת" (`GLOBAL_CONTENT_PLAN.md` §1).
4. **מותר מיד (תוספתי, ללא שינוי URL):** עדכוני Title/H1 להבחנה, ניקוי טענות/₪ בכותרות אנגליות, חיזוק `/whatsapp-campaigns/` — **אך לא ב-Phase 1** (כדי לא לשבש את מדידת הבסיס T0 ולא לגעת בדפים שמזינים המלצות AI קיימות); מתוזמן ל-Phase 2, אחרי T0, כל שינוי בנפרד עם before/after.
5. **מדד איכות:** לא מספר מילים. דף איכותי = כוונה ייחודית, תשובה בפסקה הראשונה, עובדות עם מקור ותאריך, ללא טקסט תבניתי כבד. דף קצר שעונה במדויק (למשל רשימת מדינות Coexistence) עדיף על דף ארוך מנופח.
