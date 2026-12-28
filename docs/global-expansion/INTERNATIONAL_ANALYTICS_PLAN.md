# INTERNATIONAL_ANALYTICS_PLAN — מדידת משפך בינלאומי

**סטטוס:** הצעה לאישור (Phase 0). לא נוסף אירוע ולא שונה שדה בהרשמה. כל שינוי כאן תוספתי; אין העברת PII, תוכן שיחות או פרטי Authentication למערכות Analytics.

**עדכון סבב 2 (2026-12-28):** (1) ההגדרות כאן ממומשות ב-**Phase 1** כ-CS-D1 (`attribution` במטען האשף) ו-CS-D3 (אירועי GA4 עם דגל כיבוי) — `GLOBAL_IMPLEMENTATION_ROADMAP.md` Wave D. (2) **שמות האירועים הקנוניים** נקבעו ב-§3 (טבלה אחת) ומחליפים ניסוחים קודמים (`signup_start`, `signup_account_created`, `waba_connect_*`). (3) `country` נשלח למטען ההרשמה **רק במצב `market=intl`** (CS-D2, D-19) — לא למשתמשים ישראלים. (4) מדד ההצלחה הבינלאומי אינו "נחשף/הוזכר" אלא **משפך מלא**: המלצה רלוונטית של סוכן → חשבון נוצר → מספר בינלאומי מחובר → ניסיון הושלם → אמצעי תשלום → חיוב USD (`INTERNATIONAL_SIGNUP_JOURNEY.md`, `MCP_GEO_DISTRIBUTION_PLAN.md` §7). (5) חשיפה לפי מדינה נמדדת ב-GSC (`GSC_INDEXING_CHECKLIST.md`).

---

## 1. מצב קיים (מאומת מהקוד)

**כלים:** GA4 `G-GFMXYNTV1N`, Google Ads `AW-18018385768`, Meta Pixel, Consent Mode v2 (ברירת מחדל denied, `CookieConsent.js`), `src/lib/track.js` (first-touch ב-`gmbt_first_touch`, `classifyAiChannel`, `trackEvent`), `TrackedLink`, `PageViewTracker` (`seo_page_view`), `LandingShell` (`mcp_install_copy`).

**18 שמות אירוע שונים בקוד האתר** (ספירה ב-`src/`, ללא `posts.js`): `conversion` (16 קבצים), `whatsapp_click` (15), `mcp_cta_click` (15), `generate_lead` (12), `developer_docs_click` (11), `create_account_click` (5), `Contact` (3), `github_click`, `mcp_install_copy`, `PageView`, `Lead`, `mcp_setup_started`, `seo_page_view`, `pricing_click`, `guide_click`, `technical_docs_click`, `video_open_youtube`, `CompleteRegistration` (Meta Pixel, `Verification.js:368`).

**מה שחסר:** אין ב-GA4 אף אירוע של `signup_started` / `signup_completed` / חיבור WhatsApp / הודעה ראשונה / תשלום. ההרשמה באתר שולחת רק `TrackLandingLead` (UTM/fbclid/gclid/referrer/UA/language → `CampaignLeads`, `OnboardingProcess.js:81-95`) ו-`CompleteRegistration` ל-Pixel.

**פער attribution (G-06, מוכח):** המטען שהאשף שבאתר שולח ל-`/api/Webhooks/createNewTrialSubscription` (`Verification.js:280-327`) כולל `currency` ו-timezone אך **לא `attribution` ולא `country`**. העותק באפליקציה (`gmbt_frontend/.../Verification.js:328`) שולח `attribution: getSignupAttribution()` (`src/utils/signupAttribution.js`) וה-backend כבר מקבל, מנקה ושומר אותו (`GambotController.cs:45016-45018` → `RecordWebSignupAttributionAsync` `:40209-40216`; `ParseAttribution` ב-`OnboardingV1Controller.cs:911-930`: עד 12 מפתחות, מפתח ≤ 40 ו-ערך ≤ 200 תווים, מחרוזות שטוחות; יעד `McpFunnel/{org}`). האתר כבר לוכד first-touch ב-`src/lib/track.js:66-93` (11 מפתחות). קישורי ה-MCP מובילים ל-`https://gambot.co.il/OnboardingProcess/?utm_source=…` — כלומר לעותק האתר, שאינו שולח. **המסקנה: CS-D1 הוא שינוי צד-לקוח קטן; אין צורך בשינוי backend.**

**בסיס למדידה (GAP_ANALYSIS 2026-12-20):** 40 ארגונים חדשים מ-16.12: 26 ללא מקור, 2 api, 2 `mcp:muse`, 10 web ללא attribution; ~50% נתקעים לפני חיבור Meta.

**משפך ה-backend** (`gmbt_mcp/docs/FUNNEL_MEASUREMENT.md`): 10 שלבים; `McpFunnel/{org}`, `GetMcpFunnelAsync` (`byCountry`, `byAttributionSource`, `bySignupSource`), לשונית ניהול "סוכני AI - לקוחות חדשים". זהו מקור האמת לשלבים שאחרי ההרשמה.

**זליגת מדידה ישראלית לאנגלית:** `conversion` עם `value: 1.0, currency: 'ILS'` נורה גם מ-5 רכיבי דפי אנגלית (`CampaignPageEn`, `WhatsAppMarketingPageEn`, `WhatsAppBusinessPageEn`, `BotTypesPageEn.js:13,147`, `CrmPageEn`), וטופס הליד באנגלית מפנה ל-`/תודה?lang=en` (`BotTypesPageEn.js:149`) (D-16).

---

## 2. עקרונות

1. **תוספתי:** אירועים קיימים (`conversion`, `whatsapp_click`, `generate_lead`, Pixel) לא משתנים. אירועים חדשים מתווספים לצידם.
2. **שני מקורות, תפקיד לכל אחד:** GA4 = צד לקוח (לפני ובזמן ההרשמה). `McpFunnel` + `CampaignLeads` ב-backend = צד שרת (חיבור WhatsApp, הודעה ראשונה, ניסיון, תשלום). לא שולחים אירועי שרת ל-GA4 (דורש קישור `client_id` ו-consent); מחברים את שני המקורות בדשבורד.
3. **אפס PII:** לא שולחים email, טלפון, שם, שם חברה/ארגון, WABA ID, מזהי ארגון, טוקנים, תוכן הודעות, IP. מזהה סשן אקראי (`signup_id`, UUID ב-`sessionStorage`) לצורך dedupe בלבד.
4. **Consent:** כל אירוע GA4 עובר דרך `gtag` בכפוף ל-Consent Mode v2. Pixel — רק לפי ההסכמה הקיימת.
5. **Kill switch:** `NEXT_PUBLIC_INTL_ANALYTICS=0` מכבה את האירועים החדשים בלי שינוי קוד אחר.
6. **allowlist:** `trackFunnel(name, props)` (חדש ב-`track.js`) מקבל רק שמות אירוע ומפתחות מאושרים ודוחה ערכים שנראים כמו email/טלפון/טוקן.

---

## 3. אירועי המשפך

| אירוע | מתי | היכן נורה | מאפיינים (מותרים) | הערות |
|---|---|---|---|---|
| `marketing_page_view` | צפייה בדף שיווק (בכפוף ל-consent) | לקוח: רכיב חדש `EnPageView` (`src/components/EnglishHome/`) שקורא ל-`trackFunnel` — מותקן בדפי `/en/**` בלבד (Phase 1, CS-B3 ואילך); `PageViewTracker` המשותף **לא משתנה**; הרחבה לכל הדפים — Phase 2 | `page_language`, `page_group` (he/en/mcp/api/blog/legal/pricing), `ai_channel`, `source` | `seo_page_view` הקיים נשמר; אין כפילות דיווח (שם שונה); דפי עברית אינם משתנים ב-Phase 1 |
| `cta_click` | לחיצה על CTA ראשי (הרשמה/מחירון/MCP/יצירת קשר) | לקוח: `NavbarEn`, `FooterEn`, דפי `/en/**` (Phase 1, CS-D3) | `cta_id`, `placement` (nav/hero/footer/pricing), `destination_group`, `page_group` | נפרד מ-`mcp_cta_click` הקיים (לא נוגעים בו); ללא URL מלא וללא פרמטרי משתמש |
| `signup_started` | טעינת האשף (שלב ראשון) | לקוח: `OnboardingProcess.js` (Phase 1, CS-D3) | `signup_method:'web'`, `language`, `currency`, `source`, `utm_*`, `entry_page_group`, `market_segment`, `signup_id` | נורה פעם אחת לסשן |
| `signup_step` | מעבר/צפייה בשלב באשף | לקוח: `OnBoard/*` (Phase 1, CS-D3) | `step_name` (plan/sim/details/verify), `step_index`, `signup_id`, `market_segment` | מזהה היכן נוטשים לפני יצירת חשבון; ללא ערכי שדות |
| `signup_completed` | הצלחת `createNewTrialSubscription` | לקוח: ליד `fbq('track','CompleteRegistration')` (`Verification.js:368`) (Phase 1, CS-D3) | `signup_method`, `plan`, `currency`, `country` (ISO-2, רק כשנבחרה במצב `market=intl`), `coexistence`, `market_segment`, `signup_id` | ללא ערך כספי; לא מחליף `CompleteRegistration` |
| `mcp_onboarding_started` | חיבור ל-`/mcp/onboarding` | שרת (MCP → backend) | `mcp_client` | נשמר ב-`McpFunnel`; לא ל-GA4 |
| `mcp_account_created` | `gambot_create_trial_account` הצליח | שרת | `mcp_client`, `country`, `timezone` | כבר מתועד כ-`RecordSignupAttributionAsync` |
| `whatsapp_connection_started` | פתיחת Meta Embedded Signup | לקוח: `FacebookLogin.js` / `complete-waba` (Phase 1, CS-D3) | `coexistence`, `language`, `signup_id` | הנקודה שבה נתקעים 50% (GAP_ANALYSIS) |
| `whatsapp_connection_result` | סיום חלון Meta — כפי שנצפה בצד הלקוח | לקוח: `FacebookLogin.js` / `complete-waba` (Phase 1, CS-D3) | `result` (success/error/cancelled), `error_class` (קטגוריה בלבד, בלי טקסט שגיאה), `coexistence`, `signup_id` | אינו מחליף את האימות בשרת |
| `whatsapp_connection_completed` | `wabaConnected` הפך true | שרת (נגזר ב-`GetMcpFunnelAsync`) | `coexistence`, `signup_method` | מקור האמת לחיבור; לא נשלח ל-GA4 |
| `first_message_sent` | הודעה יוצאת ראשונה נמסרה | שרת | `channel` (ui/api/mcp) | = שלב Activation |
| `trial_activated` | מנוי ניסיון פעיל | שרת | `plan`, `currency` | |
| `payment_method_added` | כרטיס נשמר (בלי נתוני כרטיס) | שרת | `currency` | |
| `subscription_started` | חיוב ראשון | שרת | `plan`, `currency`, `value` (מטבע מקור) | דוח הכנסות נפרד; לא ממוזג בין ILS ל-USD |

**מאפיינים משותפים (כשרלוונטי):** `country` (ISO-2 מנתוני החברה/GA geo), `language` (שפת UI/דף), `currency` (ILS/USD), `source` ו-`utm_*` (מה-first-touch), `ai_agent_source` (תוצאת `classifyAiChannel` או `mcp_client`), `signup_method` (web/mcp/api), `coexistence` (בוליאני), `market_segment` (`israel`/`international`/`unknown`). **שפת המבקר או הדף אינה קובעת מדינה/מטבע/זכאות** (ראו `INTERNATIONAL_SIGNUP_JOURNEY.md` §3): בצד שרת הסגמנט נגזר באותה לוגיקה כמו `IsIsraeliCustomer` (מדינת חברה → מספרי WhatsApp → timezone → טלפון); בצד לקוח, לפני שנבחרה מדינה, הערך הוא `unknown` והחיתוך נעשה לפי `page_group` ו-`market` (פרמטר הכניסה), לא לפי שפה.

**GA4 — הגדרות:** רישום Custom Dimensions: `page_language`, `page_group`, `signup_method`, `currency`, `country_code`, `ai_channel`, `coexistence`; סימון `signup_completed` כ-Key Event (לא את `conversion` הישן).

---

## 4. תיקון פער ה-attribution (מומלץ כצעד ראשון)

- **הוספה אל מטען הרשמה באתר (CS-D1, Phase 1):** `attribution` — אובייקט שטוח של עד 12 מחרוזות, בנוי מ-first-touch הקיים (`gmbt_first_touch`, `track.js:66-93`) + `market` ו-`lang` **בראש** הרשימה כדי שיישרדו את חיתוך ה-12 (J-2 ב-`INTERNATIONAL_SIGNUP_JOURNEY.md`); בלי העתקת קובץ מהאפליקציה אם אפשר לבנות אותו מ-`track.js` (בדיקה בעת המימוש). **שדה `country` (ISO-2) נשלח רק במצב `market=intl` (CS-D2, D-19)** — כי `IsIsraeliCustomer` נותן עדיפות ראשונה ל-`companyInfo.country`, ושליחתו למשתמש ישראלי עלולה לשנות את החיוב שלו. זה **שינוי תוספתי בקובץ ההרשמה המשותף** — מחייב אישור (R-3a) וריצת regression (`ISRAEL_REGRESSION_CHECKLIST.md` §4, IV1-IV6).
- **קישורי CTA פנימיים:** להעביר `cta=<מזהה>` (לא `utm_*`, שדורס את המקור המקורי); `utm_*` נשמרים לקישורים חיצוניים בלבד.
- **UTM וערוצי AI:** שימוש חוזר במוסכמות ב-`FUNNEL_MEASUREMENT.md` (`utm_source`=ערוץ, `utm_medium`=משטח). תוספות מוצעות: `utm_source=mcp_registry&utm_medium=directory`, `…=community`, `…=comparison` (קישורים חיצוניים שאנו שולטים בהם).

---

## 5. דשבורד ישראל מול בינלאומי

**הגדרות סגמנט:**
- *ישראל:* `currency = ILS` או `market_segment = israel`; לפני הרשמה — `page_group` בעברית.
- *בינלאומי:* `currency = USD` ו-`market_segment = international`; לפני הרשמה — `page_group ∈ {en, mcp, api}` או `country ≠ IL`.
- מבקר ישראלי שצופה בדף אנגלי נספר לפי `country` ולא לפי שפה בלבד — הדשבורד מציג את שני החיתוכים.

**לוחות:** (1) תנועה לפי `page_group`/מדינה/ערוץ (כולל `ai_channel`); (2) משפך שלבים 1-10 לכל סגמנט (GA4 + `McpFunnel`); (3) זמן עד הודעה ראשונה; (4) קוהורטות לפי `signup_method` ו-`coexistence`; (5) מסלול MCP בנפרד (`mcp_client`); (6) כיסוי attribution (אחוז הרשמות עם מקור) — יעד: ירידה מ-26/40 "ללא מקור" לאפס חדשים.

**כלי:** Looker Studio על GA4 + Firestore/BigQuery export של `McpFunnel` (אם קיים), או הלשונית הקיימת במערכת הניהול כמקור שלבי שרת. לא נוצר כלי חדש בשלב זה.

---

## 6. Search Console, Bing ו-GEO

- Search Console: נכס דומיין (`sc-domain:gambot.co.il`) + פילוח לפי מדינה ודף (`/en/`, אשכול MCP); `sitemap-en.xml` יוגש בו; ניטור דוח hreflang/Indexing. **baseline לפני Phase 2:** ייצוא 16 חודשים (המקסימום ש-GSC שומר) של שאילתות/דפים/מדינות — לכל העולם ומסונן ישראל (נדרש מהבעלים).
- **מתכון ייצוא (בעלים; לחזור עליו ב-T+14/30/60/90):** הנוסח המלא והמעודכן — ייצוא X-1..X-11, כולל פילוח לפי מדינה (UK/DE/IN/ZA/AE/SG + ארה"ב וישראל כבסיס) ורשימות הדפים לבדיקת URL Inspection — נמצא ב-`GSC_INDEXING_CHECKLIST.md`. בקצרה: Performance ל-16 חודשים (Queries/Pages/Countries) גם בכל העולם וגם עם מסנן ישראל; Indexing → Pages (סיבות: redirect, alternate canonical, duplicate, crawled-not-indexed); Sitemaps; Links → Top linked pages (אילו כתובות `/en/...` ישנות מקבלות backlinks — קריטי להחלפת ה-redirect); Core Web Vitals; Security & manual actions. שמירה מחוץ לריפו (`C:\temp\gsc_export\`); ללא מידע אישי. **הצלחה = חשיפה לפי מדינה (רמה G), לא עצם האינדוקס.**
- Bing Webmaster Tools: אימות + הגשת sitemaps (אינדקס Bing מזין ChatGPT Search/Copilot). IndexNow — הפצה חיצונית, רק באישור.
- **GEO (מנגנון קבוע — `MCP_GEO_DISTRIBUTION_PLAN.md` §7):** מאגר שאלות קבוע (48, כולל 12 משימות-סוכן) ב-`docs/global-expansion/geo/questions.json`, הרצות מתועדות ב-`geo/runs/`, ניקוד `score_geo.js` לפי סולם משפך S0–S5; **המדד הראשי RRR** = שיעור ההרצות שבהן הסוכן המליץ על Gambot בהקשר רלוונטי **והוביל את המשתמש לפתיחת חשבון ולחיבור** (S3+) — לא עצם ההזכרה. שווקים: UK, DE, IN, ZA, AE, SG. קצב: T0 / T+14 / T+30 / T+60 / T+90 ואז חודשי. ההשפעה האמיתית נמדדת בנפרד מ-`attribution.mcp_client` ו-`ai_channel` (backend + GA4), כי בדיקת שאלות היא מדגם ולא תנועה.

---

## 7. בדיקות

1. GA4 DebugView בדפדפן נקי: כל אירוע נורה פעם אחת, עם המאפיינים המותרים בלבד.
2. בדיקת PII: סקריפט שמריץ `trackFunnel` על קלטים מזויפים (email/טלפון/טוקן) ומוודא שנדחים.
3. Consent denied: אין cookies אנליטיים ואין קריאה ל-Pixel; אירוע GA4 עובר כ-ping ללא cookie.
4. ללא רגרסיה: `whatsapp_click`, `generate_lead`, `conversion`, `CompleteRegistration` נורים כמו קודם (השוואת רשימת קריאות).
5. מטען ההרשמה: בדיקת diff — השדות הקיימים זהים; ללא `market=intl` נוסף **רק** `attribution` (ואין `country`); עם `market=intl` נוספים `attribution` ו-`country` (`check-israel-wizard`, IV1-IV6).
6. `check-events` (CS-A1): רשימת האירועים הקיימים (18) לא השתנתה; האירועים החדשים בלבד נוספו; כל אירוע חדש עומד ב-allowlist (אין email/טלפון/טוקן/URL מלא); הדגל `NEXT_PUBLIC_INTL_ANALYTICS=0` מכבה אותם.
7. Consent denied: אין cookies אנליטיים, אין Pixel, ואין קריאות geo-IP/צד שלישי ב-`/en/**` (A14).
8. כיסוי attribution: אחרי פריסת CS-D1 — ארגון בדיקה שנוצר דרך האשף מכיל `attribution` עם `market`/`lang`/`cta`/`utm_source` ו-`signupSource="web"` ב-`McpFunnel/{org}` (קריאת Firestore בלבד, בלי נתונים אישיים בדוח).

---

## 8. החלטות בעלים

| # | החלטה |
|---|---|
| D-16 | האם דפי האנגלית הקיימים משרתים קמפיינים ישראליים? אם לא — להקים פעולות המרה בינלאומיות נפרדות ב-Google Ads (ללא שינוי בקיימות) |
| D-17 | האם להפעיל Measurement Protocol לשלבי שרת ב-GA4 (דורש consent ו-`client_id`) או להישאר עם `McpFunnel` + Looker |
| D-18 | אישור הוספת `attribution` להרשמה באתר (R-3a); `country` רק במצב `market=intl` (D-19, R-3b) |
| D-19 | מצב הרשמה בינלאומי מפורש (CS-D2) ב-Phase 1 — ראו `GLOBAL_EXPANSION_AUDIT.md` §8 |
