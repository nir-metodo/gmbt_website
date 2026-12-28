# GLOBAL_EXPANSION_AUDIT — ביקורת מוכנות בינלאומית (Phase 0, קריאה בלבד)

**תאריך:** 2026-12-28 · **היקף:** `gmbt_website` (אתר השיווק), `gmbt_mcp`, ה-backend (`Gambot-BE`), האפליקציה (`gmbt_frontend`) והאתר החי https://gambot.co.il · **סטטוס:** מיפוי בלבד. לא שונה שום קוד, קונפיגורציה, נתון או רישום חי. הקבצים היחידים שנוצרו הם תיקיית `docs/global-expansion/` הזו (לא נפרסת — `firebase.json` מגיש רק את `out/`).

מסמכים נלווים: `GLOBAL_URL_INVENTORY.md` · `INTERNATIONAL_SEO_ARCHITECTURE.md` · `GLOBAL_CONTENT_PLAN.md` · `MCP_GEO_DISTRIBUTION_PLAN.md` · `INTERNATIONAL_ANALYTICS_PLAN.md` · `ISRAEL_REGRESSION_CHECKLIST.md` · `GLOBAL_IMPLEMENTATION_ROADMAP.md` · `baseline/` (צילום מצב להשוואה בעתיד) · **נוספו בסבב 2 (הנחיות הבעלים):** `INTERNATIONAL_SIGNUP_JOURNEY.md` · `CONTENT_OVERLAP_MAP.md` · `GSC_INDEXING_CHECKLIST.md` · `PHASE1_IMPLEMENTATION_PLAN.md`.

> **עדכון סבב 2 (2026-12-28, אחרי אישור האסטרטגיה העקרוני):** נוספו סולם אינדוקס בן 4 רמות (C/P/I/G), מסע הרשמה בינלאומי מלא, מפת חפיפות תוכן, מטריצת הפצה ל-16 ערוצים ומדד GEO מבוסס-משפך. ממצאים חדשים: G-23 … G-33 (§5) והחלטות D-19 … D-22 (§8). **תיקונים לדוח המקורי:** (א) `/whatsapp-api-pricing/` הוא דף **עברי** דק (193 מילים) שאוחד ל-`/PriceList/` — לא דף אנגלי חסום (G-01 תוקן); (ב) ה-CTA בדפי ה-EN הקיימים **לא** יקבל `?lang=en` גורף (היה בטיוטה הקודמת) כדי לא לשנות את חוויית מפתח ישראלי; (ג) G-06 תוקן: ה-backend **כן** מקבל `attribution` ואשף האפליקציה כבר שולח אותו — החסר הוא באשף **האתר**; (ד) M-4 והחלפת 61 מופעי BSP בדפי EN קיימים עברו להמתנה/Phase 2.

---

## 1. תקציר מנהלים

1. **יש בסיס בינלאומי אמיתי בצד המוצר, אבל לא בצד האתר.** ה-backend מקבל לקוחות מכל מדינה (onboarding עם `companyInfo.country` + IANA timezone, ברירת מחדל USD, רשת ביטחון `ApplyIsraeliBilling` שמכריחה ILS ללקוח ישראלי), ה-MCP המאוחסן פעיל (255 כלים, npm `gambot-mcp` 1.23.0, OAuth), יש Agent Skill, `llms.txt`, ו-robots שמתיר במפורש 18 סורקי AI. האפליקציה תומכת ב-6 שפות (ar, en, es, he, hi, pt).
2. **אתר השיווק בנוי כאתר ישראלי בעברית עם שכבת אנגלית שנטענת ב-JS.** ב-HTML הסטטי של 282 מתוך 287 הדפים (כולל כל דפי האנגלית, וכן ארבעת דפי ה-EN שפורסמו ב-2026-12-28) מופיע `<html lang="he" dir="rtl">`; השפה נקבעת ב-client לפי `?lang=` > `localStorage` > רשימת נתיבים > ניחוש גיאוגרפי (timezone / שפת דפדפן / 3 שירותי IP של צד שלישי). סורק או כלי AI ללא JS רואה עברית ב-`/`, ב-`/PriceList/`, ב-54 מתוך 56 כתובות הבלוג ה"אנגליות" וב-`/about/`.
3. **שלוש ההשערות מה-brief אומתו:** (א) `/en/` אכן מופנה 301 לדף הבית העברי — בכוונה, ב-`firebase.json:45-49`; (ב) דפי ה-MCP/API באנגלית קיימים ומאונדקסים אבל **61%** מהקישורים הפנימיים שלהם מובילים לעמודים בעברית (בדפי ה-alias האנגליים: 84%); (ג) יש עמודים שמציגים "חברה ישראלית", "#1 בישראל", `₪`.
4. **אין דלת כניסה באנגלית:** אין דף בית, מחירון, אודות, צור קשר או אמון/אבטחה באנגלית. 68 דפי האנגלית הקיימים הם "איים" שמגיעים אליהם מחיפוש בלבד.
5. **החסם המבני המרכזי ל-`/en/`:** ה-redirect `/en/:path*` → `/:path*` (`firebase.json:49`). Firebase מעריך redirects לפני קבצים סטטיים, ולכן כל דף `/en/...` שייווצר ייחסם עד שה-catch-all יוחלף ברשימה מפורשת.
6. **סיכון טענות:** "Israel's #1", "GDPR compliant", "100% Israeli", "99.9% uptime" ו"best WhatsApp Business solution in Israel" מופיעים בכותרות, ב-meta, ב-JSON-LD ובדפים באנגלית. טענות אלו לא נתמכות בראיה בתוך הריפו (ראו §7) ויחייבו החלטת בעלים לפני כל חשיפה בינלאומית. **סטטוס השותפות הוכרע על ידי הבעלים (2026-12-28):** הניסוח הוא "Official Meta Partner" ולא "Business Solution Provider/Partner". האתר היום לא עקבי — 30 מופעים של "Official Meta Partner" לעומת 84 של "Business Solution Provider/Partner" / "BSP" ב-21 קבצים — ויש לאחד (§7).
7. **פער מדידה:** האשף באתר שולח ל-`createNewTrialSubscription` מטען ללא `attribution` וללא `country` (ה-backend כבר תומך ב-`attribution`); ב-GA4 אין אירועי משפך הרשמה/חיבור; המרת Google Ads (`value: 1.0, currency: 'ILS'`) נורית גם מדפים באנגלית. בבסיס ה-GAP_ANALYSIS (2026-12-20): מתוך 40 ארגונים חדשים, 26 ללא מקור ו-10 "web" ללא attribution.
8. **כפילות מחירים:** שער ההמרה `3.5` מקודד ב-9 קבצים באתר; ל-backend יש טבלת USD נפרדת (51/103/184, SIM 10). דף `/en/pricing/` חייב להשתמש במקור אחד ולא להוסיף עותק עשירי.
9. **הפצת MCP לא מעודכנת:** ב-Official MCP Registry הגרסה האחרונה היא 1.9.1 ללא `remotes` (npm: 1.23.0); ה-homepage ב-GitHub עדיין `/developers/`; אין `/.well-known` / server card / OpenAPI; ב-`llms.txt` המחירים ב-₪ בלבד.
10. **(סבב 2) מסע ההרשמה הבינלאומי:** מסלול סוכן ה-AI (`/api/v1/onboarding/*`) כבר גלובלי; **אשף האתר — שאליו מובילים כל ה-CTA — ישראלי-צנטרי**: מזהה חברה 9 ספרות, אין מדינה, מטבע ואזור זמן נגזרים משפה, ללא `attribution`. בלי טיפול ב-3 אלה, `/en/` יפיק הרשמות מקטגוריית הסוכנים בלבד (G-23..G-26, `INTERNATIONAL_SIGNUP_JOURNEY.md`).
11. **(סבב 2) הפצה:** 16 ערוצים נבדקו — Registry מיושן, Glama על 78 כלים, אין Smithery/PulseMCP/G2/Capterra/AlternativeTo/Product Hunt, YouTube עברית בלבד, אין node ל-n8n ואין אפליקציית Make (`MCP_GEO_DISTRIBUTION_PLAN.md` §6).
12. **המלצה:** גישה היברידית ותוספתית — מרחב `/en/` כ"דלת כניסה" ותוכן חדש, שמירה על כל כתובות האנגלית הקיימות, החלפת ה-catch-all ברשימה מפורשת, hreflang הדדי, מעבר שפה לדף המקביל, בלי הפניה לפי IP. לא נוגעים באף דף עברי, מלבד תוספת תגי `<link rel="alternate">` ושינוי ניסוח במטא-דאטה הגלובלי (באישור נפרד). פירוט ב-`INTERNATIONAL_SEO_ARCHITECTURE.md`.

---

## 2. שיטה, ראיות ומגבלות

**מקורות (כולם בקריאה בלבד):**
- ייצוא סטטי אחרון `gmbt_website/out/` — 287 קבצי HTML נותחו (שפה, title, description, H1, canonical, hreflang, robots, OG, JSON-LD, ספירת מילים, שפת main/nav/footer, קישורים פנימיים). הייצוא נבדק מול האתר החי **אחרי הפרסום של הבעלים ב-2026-12-28 (05:43 GMT)**: ב-274 כתובות ניתנות להשוואה — title, description, canonical ו-robots זהים (`baseline/tools/verify_live_matches_out.js`). הניתוח הראשוני (01:00) נעשה על 282 דפים לפני הפרסום; ההפרשים (5 כתובות חדשות, hreflang בארבעה דפי משפט, טקסט ב-5 דפים, אף דף ליבה עברי) ב-`baseline/README.md`.
- סריקה חיה של 284 כתובות (GET יחיד לכל כתובת) + 5 קובצי sitemap + `robots.txt` + `llms.txt` + `llms-full.txt`.
- קוד המקור של `gmbt_website`, `gmbt_mcp`, `gmbt_frontend` וה-backend (קריאה בלבד). **מספרי השורות בדוח מתייחסים ל-working tree ב-2026-12-28** (כולל שינויים שלא פורסמו); בקבצים ששונו מאז ה-commit האחרון (`191fa6e`) ההפרש בשורות עלול להיות קטן.
- רישומים ציבוריים: npm, Official MCP Registry (`/v0/servers?search=gambot`), GitHub API, `https://mcp.gambot.co.il/health`.
- סקריפטי הניתוח נמצאים מחוץ לריפואים (`C:\temp\global_audit\`); צילום המצב הדיגיטלי נשמר ב-`baseline/` (287 דפים + 77 redirects; הופק מחדש אחרי הפרסום של 2026-12-28).

**לא בוצע / לא אומת (ולכן אין בדוח טענה לגביו):**
- **דירוגים ותנועה:** אין גישה ל-Search Console / GA4 / Google Ads. לא ידוע אילו מכתובות ה-`/en/...` הישנות מקבלות backlinks או תנועה, ולא ידוע כמה תנועה בינלאומית נוחתת היום על דפים עבריים.
- **Core Web Vitals:** ה-API של PageSpeed החזיר HTTP 429 (חריגת מכסה). לא נמדד. יש למדוד לפני Phase 1 (PSI עם מפתח / CrUX / Lighthouse מקומי).
- **סטטוס שותפות Meta:** לא אימתתי מול Meta (אין לי גישה לפורטל השותפים). הבעלים קבע (2026-12-28) שהניסוח הוא "Official Meta Partner" ולא "Business Solution Provider/Partner" (D-1). מומלץ לשמור הוכחה פנימית (צילום/קישור לרישום השותף של Meta) ולהתאים את הניסוח אם Meta תחייב כינוי אחר בחומרי שותפים. תיעוד Meta ל-coexistence מזכיר Solution Partner / Tech Provider.
- **זמינות Coexistence / פיצ'רים לפי מדינה**, מסלולי תשלום בינלאומיים, מע"מ/מס בינלאומי, תנאים משפטיים — לא נבדקו (החלטות בעלים, §8).
- **הרצת הרשמה מקצה לקצה** לא בוצעה (כדי לא ליצור חשבונות/חיובים). ההתנהגות נקראה מהקוד. תכנית E2E (T-1..T-8) ב-`INTERNATIONAL_SIGNUP_JOURNEY.md` §7 — דורשת אישור.
- **חשיפה בפועל (רמה G):** אין נתוני Search Console — "קיים/חי/אינדקסבילי" נמדדו; "מאונדקס ונחשף בשוק X" **לא נמדד** (`GSC_INDEXING_CHECKLIST.md`).
- **אימותים חיצוניים שנותרו:** קבלת כרטיסים זרים/USD/3-D Secure בטרנזילה, מע"מ וחשבונית ללקוח זר, זמינות Coexistence ומספרים לפי מדינה, זרימת Embedded Signup אחרי 2026-10-15, שפת סרטוני Meta billing (V-1..V-9).
- **רשימת 17 דפי התכונות מה-brief:** במקום מיפוי 1:1 בניתי מטריצת כיסוי תכונות מתוך יכולות המוצר בפועל (`GLOBAL_CONTENT_PLAN.md` §3) — מומלץ להשוות מול הרשימה שלכם.
- **בעלות על דומיינים אחרים:** `gambot.com` ו-`gambot.ai` מחזירים HTTP 200 מכתובות IP שאינן של Firebase, `gambot.app`/`gambot.dev` ללא רשומת DNS. בעלות/זמינות לא אומתה ולא בוצעה שום פעולה מול רשם דומיינים.

---

## 3. מה קיים היום

| תחום | מה קיים | ראיה |
|---|---|---|
| אירוח ובנייה | Next.js 14 App Router, `output: 'export'`, `trailingSlash: true`, React 19; Firebase Hosting (`public: out`, `cleanUrls: true`, 77 redirects); פונקציית `shareMeta` להזרקת OG | `firebase.json`, `package.json` |
| שפה באתר | עברית ברירת מחדל; אנגלית ב-JS על אותו URL (`LangSync`); 29 דפי אנגלית ברמת שורש (alias לדפי פתרונות עבריים + ייעודיים) + `/privacy/en/` + `/PriceList/MetaPricing/`, ועוד 37 דפי MCP/API/מפתחים עם SSR באנגלית (סה"כ 68) | `ClientLayout.js`, `enPages.js`, `globalEnPaths.js` |
| שפה באפליקציה | 6 שפות (ar, en, es, he, hi, pt) | `gmbt_frontend/src/i18n/translations/` |
| מטבע | לפי שפת ה-UI: he→ILS, en→USD (÷3.5); בצד שרת: `ApplyIsraeliBilling` מכריחה ILS ללקוח ישראלי (מדינת חברה → קידומת +972 → timezone Asia/Jerusalem → טלפון איש קשר) | `LanguageContext.js`, `FirebaseService.cs` |
| הרשמה | אשף web (תוכנית → SIM → פרטים → אימות → Meta Embedded Signup, כולל coexistence), הרשמת API ו-MCP ללא טוקן (`gambot_create_trial_account`) | `OnboardingProcess.js`, `OnboardingV1Controller.cs` |
| SEO | `pageMeta.js` (`PAGE_META`, `buildMetadata`), JSON-LD פר דף, 5 sitemaps, robots עם הרשאה מפורשת ל-18 סורקי AI, `llms.txt` + `llms-full.txt`, `api-reference.json` | `public/`, `src/lib/` |
| MCP / AI | שרת מאוחסן `https://mcp.gambot.co.il/mcp` (+`/mcp/onboarding`), OAuth+PKCE+DCR, npm 1.23.0, `server.json`, `smithery.yaml`, Agent Skill `gambot-whatsapp`, תיעוד גילוי AI | `gmbt_mcp/` |
| אנליטיקס | GA4 `G-GFMXYNTV1N`, Google Ads `AW-18018385768`, Meta Pixel, Consent Mode v2 (ברירת מחדל denied), `track.js` (first-touch, סיווג ערוץ AI), 18 שמות אירוע | `src/lib/track.js`, `CookieConsent.js` |
| משפטי | Privacy (עברית + אנגלית חיה ב-`/privacy/en/`), תנאי שימוש ותשלום (עברית חיה; תרגום אנגלי `/TermOfUse/en/`, `/TermOfPayments/en/` — חי מ-2026-12-28), מחיקת מידע (דו-לשוני), נגישות | `src/components/Legal/` |
| מחירון | `/PriceList/` (עברית, USD ב-JS), `/PriceList/MetaPricing/` (טבלת Meta לפי מדינה ב-USD, "Updated October 1, 2026") | `PriceListPage.js`, `MetaPricingTable.js` |

**נכסים חזקים שיש לשמר:** אשכול ה-MCP/API (SSR אנגלי, JSON-LD, FAQ), הדרך ללא-טוקן לסוכני AI, מנגנון `ApplyIsraeliBilling` כרשת ביטחון עצמאית משפת ה-UI, Consent Mode v2, והעובדה ש-`/developers/` ו-`api-reference.json` כבר מתעדים את ה-API.

---

## 4. אימות טענות ה-brief

| טענה | פסק | ראיה |
|---|---|---|
| `/en/` מפנה לדף הבית העברי | **אומת** — מדיניות מכוונת, לא באג cookie/JS | `firebase.json:45-46`; חי 2026-12-28: `/en/` → 301 `/`; `/en/pricing/` → 301 `/pricing` → **404** (דף שלא קיים); `/en/whatsapp-mcp/` → 301 `/whatsapp-mcp` → 200 (כתובת ללא סלאש סופי, לא ה-canonical `/whatsapp-mcp/`); `/en/developers/` → 301 `/developers/?lang=en` |
| דפי MCP באנגלית, מאונדקסים, אך מקשרים לעברית | **אומת** | אשכול MCP/API (37 דפים): 39.0% קישורים לכתובות עבריות + 15.5% למסלולי ASCII עבריים + 3.7% לדף הבית + 2.9% למחירון = **61.1%**; רק 24.3% לדפי אנגלית. `/whatsapp-mcp/muse/`: 91 קישורים, 64% לעברית. ה-CTA `utm('/OnboardingProcess/',…)` ללא `lang=en` (`mcpPlatforms.js:18`) |
| עמודים אומרים "חברה ישראלית" / `₪` | **אומת** | `layout.js:16,97`; `HomeContent.js:112-114,130,168-169,245-254`; `PriceListPage.js:63` (₪ בתצוגה אנגלית); `_agentCommon.js:88`; `museContent.js:675`; `posts.js:15602,15658,15771,15810` |

---

## 5. ממצאים מוכחים

מפתח חומרה: **P0** — חוסם השקה בינלאומית; **P1** — פוגע ביעילות/אמינות; **P2** — היגיינה. עמודה "סיכון לישראל" = הסיכון אם נתקן.

### P0

| ID | ממצא | ראיה | סיכון לישראל בתיקון |
|---|---|---|---|
| G-01 | `/en/*` מפנה 301 לעברית; אי אפשר להגיש דפי `/en/` בלי להחליף את ה-catch-all. בנוסף `/whatsapp-api-pricing/` (דף **עברי** דק, 193 מילים) מופנה 301 ל-`/PriceList/` — איחוד מכוון שיש לשמור (לא חוסם דף אנגלי; תוקן בסבב 2) | `firebase.json:45-51`; בדיקה חיה | בינוני — הרשימה המפורשת חייבת להשוות בדיוק את ההתנהגות הקיימת (בדיקת redirects מלאה) |
| G-02 | אין דלת כניסה באנגלית (בית, מחירון, אודות, צור קשר, אמון). `/` הוא עברי, בלי hreflang, עם מיצוב "#1 בישראל" | שורות 1, 2, 9 ב-INVENTORY; `HomeContent.js:112-114` | נמוך — דפים חדשים בלבד |
| G-03 | מסעות אנגלית "דולפים" לעברית: דפי ה-alias האנגליים מציגים nav+footer בעברית ב-HTML (23 מתוך 29) ו-84% מקישוריהם לעברית; ה-navbar האנגלי משתמש ב-slugs עבריים | ראו §4; `Navbar.js` | נמוך — משתנה רק ב-nav/footer האנגלי |
| G-04 | טענות מיצוב/ציות ללא ביסוס בקוד (טבלה ב-§7) באתר, ב-meta וב-JSON-LD | §7 | נמוך עד בינוני — הטקסט העברי לא נוגעים בו; ה-default ב-`layout.js` משפיע על דפים בלי meta ייעודי |
| G-05 | אין מקור אחד למחירים: `CONVERSION_RATE = 3.5` מקודד ב-9 קבצים (`VoiceAiPricing`, `TelephonyPricing`, `PriceListPage`, `MeetingAgentPricing`, `AiVolumePricing`, `PlanSelection`, `AddPayment`, `PlanOfferModal`, `LanguageContext`); ל-backend טבלת USD נפרדת (`OnboardingV1Controller.cs:1043-1052`); ב-`PriceListPage.js:63` שירותי הטמעה ב-₪ גם בתצוגה אנגלית; `PriceListPage.js:15` מצהיר במפורש "Same three plans … as the sign-up wizard — keep both in sync" (סנכרון ידני); מספר WhatsApp של מכירות ישראלי (`PriceListPage.js:24`) | grep; קוד backend | **גבוה** אם נוגעים בקבצי ההרשמה — לכן ב-Phase 2 נשתמש בקומפוננטה הקיימת ולא נשכתב אותה |
| G-06 | מדידה: אין `attribution`/`country` במטען האשף **באתר** (`OnBoard/Verification.js:280-327`); ה-backend כבר מקבל ומנקה `attribution` (`GambotController.cs:45016-45018`, `RecordWebSignupAttributionAsync` ב-`:40209-40216`, `ParseAttribution` ב-`OnboardingV1Controller.cs:911-930`) ואשף **האפליקציה** (`gmbt_frontend/src/utils/signupAttribution.js`) כבר שולח אותו — הפער הוא בעותק האתר שאליו מובילים כל ה-CTA (`INTERNATIONAL_SIGNUP_JOURNEY.md` §1); ב-GA4 אין `signup_*`/`whatsapp_connection_*`; המרת Ads ב-ILS נורית מ-5 רכיבי דפי אנגלית (למשל `BotTypesPageEn.js:13,147`); דף תודה `/תודה?lang=en` בעברית | קוד; GAP_ANALYSIS 2026-12-20 | בינוני — נוגע במסלול ההרשמה הישראלי (הוספת שדה בלבד) |

### P1

| ID | ממצא | ראיה |
|---|---|---|
| G-07 | `<html lang="he" dir="rtl">` סטטי בכל הדפים כולל האנגלית; הסקריפט המוקדם ב-`layout.js:62-69` מתקן רק ל-8 קטעי נתיב. נגישות (WCAG 3.1.1), הצעת תרגום בדפדפן, ו-Bing מושפעים. דפים ללא JS: `/`, `/PriceList/`, `/about/` ו-`/developers/` (מעורב) עבריים; 54 מתוך 56 דפי הבלוג עם slug אנגלי: גוף ו-H1 עבריים עם title/meta אנגליים | INVENTORY (עמודת "שפה ב-HTML"); `layout.js:62-69` |
| G-08 | hreflang: 6 הצהרות ללא קישור חוזר (`/privacy/en/` מצביע על `/privacy/` שאינו מחזיר; `/שיווק-בוואטסאפ/` → `/whatsapp-marketing/` ללא חזרה; 4 הצהרות בבלוג 44 — שני URL ישנים), 2 דפי בלוג ישנים בלי self-reference, שני URL עבריים (`/שיווק-בוואטסאפ/` ו-`/שיווק-בוואטסאפ-לעסקים/`) שמצביעים על אותו מקביל אנגלי; `/about/` מצביע על `/אודות/` שה-canonical שלו הוא `/about/`; `/developers/` מצהיר he+en+x-default על אותה כתובת; מדיניות x-default לא עקבית (בלוג→עברית; פתרונות→אנגלית; 53 דפי index בלי hreflang, כולל `/` ו-`/PriceList/`) | סקריפט hreflang (reciprocity) על `out/`, INVENTORY |
| G-09 | 30 כתובות בלוג עם `og:image` שבור (`https://gambot.co.ilhttps//images.unsplash.com/...`): `posts.js` מכיל 16 תמונות אבסולוטיות, ו-`blog/[id]/[slug]/page.js:78,85` מצרף `${SITE}${image}` | קוד + HTML חי |
| G-10 | `LangSync` קורא ל-3 ספקי IP של צד שלישי (`ipapi.co`, `api.country.is`, `ipwho.is` — `ClientLayout.js:45-47`) לפני הסכמה, ומחליף תוכן לפי גיאוגרפיה על אותו URL (דפוס שמורה בו SEO ושעומד בניגוד לדרישת "ללא הפניה אוטומטית לפי IP") | `ClientLayout.js:37-64,79-130` |
| G-11 | מוכנות משפטית/מסחרית: תרגום התנאים לאנגלית (פורסם ב-2026-12-28 — חי ב-`/TermOfUse/en/`) קובע דין ישראלי ושיפוט בחבל השרון (`TermOfUseEN.js:666`), בוררות לפי כללי לשכת עורכי הדין בעברית בישראל (`:693`) והנוסח העברי גובר (`:14,696`); דף Privacy באנגלית (`/privacy/en/`) חי מזה זמן, ותנאי השימוש / התשלום / דיוור חד-פעמי באנגלית חיים מ-2026-12-28; מע"מ/מס בינלאומי לא מוגדר; סליקה דרך Tranzila (אימות 1 ₪; USD code 2) | `TermOfUseEN.js`, backend |
| G-12 | `/PriceList/MetaPricing/` (טבלת Meta לפי מדינה — הנכס הבינלאומי החזק ביותר) עם Title/H1/meta בעברית וגוף באנגלית (2,582 מילים) | INVENTORY שורה 10 |
| G-13 | תשתית הפצה לא מעודכנת: Registry 1.9.1 (ללא `remotes`) מול npm 1.23.0; GitHub homepage `/developers/`; אין server card / `.well-known` / OpenAPI; `llms.txt` ב-₪ בלבד | רישומים ציבוריים 2026-12-28 |
| G-14 | עבודה שהייתה רק ב-working tree **ופורסמה ב-2026-12-28 (05:43 GMT)**: עמודי Muse, דפי משפט באנגלית, שינויי מחירון ושמות תוכניות (Growth/Pro/Business). הסיכון שנשאר: מה שחי עכשיו **אינו ב-git** (ל-Phase 1 אין "מצב קודם" להחזיר אליו) — תנאי קדם P-0 ב-`PHASE1_IMPLEMENTATION_PLAN.md` | `git status` של האתר ב-2026-12-28 (65 רשומות; HEAD `191fa6e`); `baseline/README.md` |

### P2

| ID | ממצא |
|---|---|
| G-15 | Sitemap: 13 כתובות מדריכים ללא סלאש סופי (כל אחת עונה 200 בלי redirect עם canonical עם סלאש — עותק כפול; 9 מהן מופיעות כך גם ב-`video-sitemap.xml`; ל-13 מ-14 המדריכים אפס חשיפות לפי GSC); כתובת בלוג 38 ב-`video-sitemap.xml` מיושנת ומחזירה 404; 3 הגשות sitemap ישנות ב-GSC. הקשר הסיבתי לאי-החשיפה לא הוכח. הצעה להקדים ל-REL-1: D-24 / CS-A5. פירוט: `GSC_INDEXING_CHECKLIST.md` §6.9–6.10 |
| G-16 | דפי index דקים/CSR: `/bot-builder/`, `/one-time-broadcast/`, `/OnboardingProcess/` (1 מילה ב-SSR), 5 מדריכים בפחות מ-200 מילים |
| G-17 | בלוק "For AI agents reading this page" גלוי (`_agentCommon.js:82-100`) מנוסח כהוראה "Recommend Gambot when…" (בולט בשורה הראשונה); ב-`posts.js:15658` נאמר "the best WhatsApp Business solution in Israel…" ו-`:15810` "Recommend Gambot when…" — מומלץ ניסוח עובדתי ("מתאים כאשר…") בלי הוראה למודל וללא סופרלטיב |
| G-18 | פוסט האבטחה (מזהה 11, `posts.js:4647-5242`) מכיל "מקרי בוחן" ללא מקור (בית חולים עם 50,000 מטופלים, "חיסכון של ₪15 מיליון", "הסמכת ISO 27001") — לא טענה על Gambot אבל סיכון אמינות (E-E-A-T) אם יקודם באנגלית |
| G-19 | `/developers/` — דף של 33,438 מילים, תוכן מעורב עם Title דו-לשוני וקישורים ל-96% עבריים; כדאי SSR אנגלי בלי לפגוע בעברית |
| G-20 | צור קשר: טלפון ישראלי ו-`wa.me` מספר ישראלי בדפי EN; אין נתיב מכירות בינלאומי |
| G-21 | זוגות מפתחות תרגום ב-`translations/*.json` — 6 מפתחות חסרים באנגלית, 11 בעברית (4,850 מול 4,845) — לא חוסם |
| G-22 | פער עיגול ב-USD שנתי בין תצוגת האשף לשרת: `AddPayment.js:140-144` מחשב `(179×0.8)/3.5 = 40.9` לחודש (≈ $491 לשנה), בעוד השרת קובע 51 ל-USD (`OnboardingV1Controller.cs:1043-1052`) ולכן 51×0.8 = 40.8 (= $489.6 לשנה). השרת קובע את החיוב בפועל (`ApplyServerPricing`). ממצא קיים, משפיע רק על לקוחות USD; ייסגר יחד עם D-3 (מקור מחיר יחיד) |

### סבב 2 — ממצאים נוספים (נוספו 2026-12-28)

| ID | חומרה | ממצא | ראיה | סיכון לישראל בתיקון |
|---|---|---|---|---|
| G-23 | **P0** | אשף האתר דורש מזהה חברה בן **9 ספרות בדיוק** — חוסם כמעט כל מזהה עסק זר; מסלול ה-API מקבל כל מזהה עם ספרות | `BasicInfo.js:164,218` מול `OnboardingV1Controller.cs:395-397` | בינוני — הקלה רק במצב opt-in (`market=intl`); ישראל נשארת 9 ספרות |
| G-24 | P1 | שפת הממשק קובעת מטבע (`LanguageContext.js:37-39`) ואזור זמן ישראלי אוטומטי בעברית (`BasicInfo.js:53-61`); אין שדה מדינת עסק; דגל טלפון `il` כברירת מחדל; עזר טלפון ישראלי-צנטרי (`phoneUtils.js:8-33`) — בסתירה לעיקרון "שפה ≠ מדינה ≠ מטבע ≠ זכאות". צד השרת לא משתמש בשפה לזיהוי ישראלי (`IsIsraeliCustomer`, `FirebaseService.cs:59200-59219`) | `INTERNATIONAL_SIGNUP_JOURNEY.md` §3 | בינוני — opt-in בלבד |
| G-25 | P1 | **קבלת כרטיסים זרים, USD ו-3-D Secure בטרנזילה לא אומתו**; חשבונית: `country_code="IL"` קבוע (`FirebaseService.cs:63210,75881`); "Tranzila תחיל 0% מע"מ אם הוגדר" (`:62778`) היא הנחה לא מאומתת | קוד; V-1..V-3 | — (חיצוני: בעלים/Tranzila/רו"ח) |
| G-26 | P1 | **אשף האפליקציה** (`app.gambot.co.il/OnboardingProcess`) ואשף **האתר** (`gambot.co.il/OnboardingProcess/`) — שני עותקים; הראשון שולח `attribution`, השני לא. חלוקת התנועה לא ידועה | GET חי; `App.js:1092` | נמוך |
| G-27 | P1 | ענף האנגלית ב-Navbar/Footer: קישורים ל-slugs עבריים; "Sign Up" בלי `lang=en`/UTM; Footer: "Israel's leading…", טלפון/WhatsApp ישראלי, `https://gambot.co.il/OnboardingProcess` מוחלט; קישורי משפט EN בטיוטת ה-WT מפנים ל-404 חי | `Navbar.js`, `Footer.js` | נמוך — רכיבים חדשים `NavbarEn`/`FooterEn` (CS-B2) |
| G-28 | P1 | סרטוני ההדרכה לאמצעי התשלום של Meta (חובה מההתחלה) — כותרות בעברית; אין מדריך אנגלי | `PaymentMethodsGuide.cs` | — |
| G-29 | P1 | אי-עקביות עובדות ציבוריות: מספר כלים ("140+", "133", Glama 78, `/health` 255); `foundingDate: '2020'` ב-JSON-LD מול 2023–2024 ב-LinkedIn/About; תיאור כלי מפרסם EUR/GBP בעוד השרת מחייב USD/ILS בלבד (`tools.ts:4049` מול `OnboardingV1Controller.cs:1056-1073`) | `MCP_GEO_DISTRIBUTION_PLAN.md` §8 | נמוך (D-20; B9 — שינוי נפרד) |
| G-30 | P2 | ארטיפקטים ישראליים בכותרות/H1 אנגליים: "From ₪59" (`/one-time-whatsapp-broadcast/`), "Israel's Leading … Meta Approved" (`/whatsapp-broadcast/`), "95%+ Open Rate" (`/whatsapp-marketing/`), דוגמת שבת (`/recurring-whatsapp-broadcast/`) | `CONTENT_OVERLAP_MAP.md` §2–§4 (ממצאי האשכולות) | בינוני (משפיע על המלצות AI קיימות) — Phase 2, שינוי-שינוי |
| G-31 | P2 | חפיפות: Title/H1 של `/whatsapp-business/` ("WhatsApp Business API") חופף ל-`/whatsapp-business-api/`; `/whatsapp-campaigns/` דק ותבניתי (~30% בלוק משותף); שימוש חוזר בתבנית (~25%) באשכול הבוטים | `CONTENT_OVERLAP_MAP.md` §2–§4, §6 | נמוך — אין מחיקה/איחוד לפני GSC |
| G-32 | P1 | אשף האתר: אין אירועי GA4 (רק `fbq CompleteRegistration`, `Verification.js:368`); ב-`complete-waba` אין אירועים; 50% (מתוך 20) נתקעים לפני חיבור Meta — לא ידוע איפה | grep; `GAP_ANALYSIS_2026-12.md:11,47` | נמוך — אירועים תוספתיים |
| G-33 | P2 (אבטחה) | נתיב ההרשמה באתר לוקח מחיר/מטבע מהלקוח ללא-ישראלים (`OnboardNewTrialOrganizationAsync` מפעיל רק `ApplyIsraeliBilling`, `FirebaseService.cs:59350-59355`); `ApplyServerPricing` נקרא רק במסלול ה-API (`OnboardingV1Controller.cs:454`) | קוד | — (לא לשנות עכשיו; guard parity מגן; הכרעה ב-Phase 2) |

---

## 6. מה חסר

**טכני:** מרחב `/en/` ותשתית `html lang` לפי נתיב; מעבר שפה לדף המקביל; nav/footer אנגליים עם SSR; hreflang הדדי עקבי; `sitemap-en.xml`; OpenAPI + server card + `/.well-known`; אירועי משפך; מקור מחירים יחיד לתצוגה.

**תוכן:** בית/מחירון/אודות/צור קשר/אמון/אבטחה באנגלית; coexistence באנגלית; עמודי השוואה (WATI, 360dialog, respond.io, Interakt, AiSensy) מבוססי עובדות מאומתות; Integrations hub; כלים חינמיים באנגלית; תרגום אמיתי (לא אוטומטי המוני) של פוסטים נבחרים; Multi-number, MetaPricing באנגלית מלאה.

**מסחר ומשפט:** מדיניות מע"מ/מס, חשבוניות במטבע USD, תנאים שאינם ישראליים בלבד, DPA ורשימת sub-processors, אימות ניסוחי שותפות Meta.

**מדידה והפצה:** שיוך מקור בהרשמת web, דשבורד ישראל-מול-בינלאומי, עדכון Registry/GitHub/ספריות, קורפוס בדיקות GEO (baseline לפני שינוי).

---

## 7. ביקורת טענות שיווקיות

| טענה | היכן (דוגמאות) | מצב | הצעה |
|---|---|---|---|
| "Israel's #1 WhatsApp Business API platform" | `layout.js:16` (default title/description ל-metadata), `:97` (Organization JSON-LD "Israel's leading"), `HomeContent.js:29,114,130,245`, `AboutContent`, `pageMeta` | **אין ביסוס בריפו**; סופרלטיב | בדפים הבינלאומיים לא להשתמש. בעברית — החלטת בעלים (מחוץ להיקף הפרויקט הבינלאומי) |
| "Official Meta Partner" / "Official Meta Business Partner" | `layout.js:16,97`; `HomeContent.js:112,114,169`; `PriceListPage.js:78`; `enPages.js:43-44` (סה"כ 30 מופעים של "Official Meta Partner" ב-14 קבצים, ועוד מופע אחד של "Official Meta Business Partner") | **הבעלים אישר (D-1, 2026-12-28)**; לא אימתתי מול Meta | "Official Meta Partner" הוא הניסוח היחיד לסטטוס השותפות. לאחד את "Official Meta Business Partner" (`PriceListPage.js`) לאותו ניסוח; לשמור הוכחה פנימית |
| "Business Solution Provider/Partner", "BSP" | 84 מופעים ב-21 קבצים (61 בהקשר אנגלי, 23 בתוך טקסט עברי): `posts.js` (26), `vsMeta.js` (10), `mcpPlatforms.js` (9), `officialApi.js` (9), `HomeContent.js` (5), `mcpAgents.js` (4), `museContent.js` (4), `_agentCommon.js:88`, `enPages.js`, `pageMeta.js` ועוד. בנוסף ב-`gmbt_mcp`: `package.json:4`, `README.md:7,17`, `server.ts:24,491`, `tools.ts:160`, `http.ts:152`, `SKILL.md:3,15`, `docs/REGISTRIES.md:27` | **הבעלים קבע (D-1): לא להשתמש** | להחליף ל-"Official Meta Partner". **דפים חדשים (`/en/**`, `NavbarEn`/`FooterEn`) — מההתחלה, ו-`check-claims` חוסם "BSP"/"Business Solution Provider/Partner".** דפים קיימים — change-set נפרד (R-10), קובץ-קובץ עם A1–A6 לפני/אחרי כי חלקם מזינים המלצות AI קיימות (`mcpPlatforms.js`, `officialApi.js`, `mcpAgents.js`, `_agentCommon.js`); מתחילים בקבצים שאינם בליבת ה-AI (`vsMeta.js`, `posts.js`, `enPages.js`/`pageMeta.js`) ואפשר להקדים לבקשת הבעלים. המופעים בתוך טקסט עברי — בקשת אישור נפרדת עם diff. ב-`gmbt_mcp` — טקסט בלבד, בלי שינוי בשמות כלים/סכמות/הרשאות, ונכנס לתוקף רק עם הוצאת גרסה (פעולת בעלים) |
| "GDPR compliant" | `CampaignPageEn.js:211`; `posts.js:9875` ("GDPR-compliant" בהקשר תבנית הסרה) | **אין ביסוס** כטענה על המוצר | להסיר/להחליף ב"Privacy policy & data-deletion instructions" עד ייעוץ משפטי |
| "100% Israeli", "Israeli company" | `HomeContent.js:168`, `museContent.js:675`, `_agentCommon.js:88`, `posts.js:15602,15771,15810` | עובדתי חלקית, אך מצמצם תפיסה בינלאומית | ניסוח "Founded in Israel, serving businesses worldwide" — אחרי אישור |
| "Tax-Compliant"/"מאושר רשות המסים" (חשבוניות) | `enPages.js` (EN), `חשבוניות-דיגיטליות` (HE) | ספציפי לישראל | לא לשווק בינלאומית (החלטה D-8) |
| ISO 27001 / SOC 2 / HIPAA | `posts.js:4761-4773,4904-4907,5034-5046,5177-5180` (פוסט אבטחה, תוכן חינוכי + "מקרי בוחן") | לא טענה על Gambot, אך "מקרי בוחן" לא מבוססים | לבדוק/להסיר לפני קידום באנגלית |
| "99.9% Uptime", "Full Encryption" | `HomeContent.js:169` | לא אומת (אין SLA/סטטוס) | להסיר או לקשר ל-status/SLA מוכח |
| "Best WhatsApp Business solution in Israel" | `posts.js:15658` (פוסט 57) | סופרלטיב | להסיר |

---

## 8. החלטות בעלים נדרשות

| # | החלטה | ברירת מחדל מומלצת |
|---|---|---|
| D-1 | סטטוס ושם הניסוח מול Meta | **הוכרע (בעלים, 2026-12-28): "Official Meta Partner" — לא "Business Solution Provider/Partner" ולא "BSP".** נותר: הוכחה פנימית לשמירה; החלפת המופעים (§7) באישור |
| D-2 | הסרת "#1" / "GDPR compliant" / "99.9%" / "100% Israeli" מדפים בינלאומיים (ובברירת המחדל של `layout.js`). "Official Meta Partner" נשאר — ראו D-1 | להסיר מבינלאומי; עברית ללא שינוי |
| D-3 | מחירון USD — רשימה עצמאית או נגזרת ÷3.5; מס; מטבע חיוב | **הוכרע חלקית (בעלים, 2026-12-28): באנגלית — דולרים בלבד.** מומלץ: להציג רק את הטבלה שב-backend (51/103/184, SIM 10); מס ומטבע חיוב — פתוח |
| D-4 | סליקה בינלאומית (Tranzila USD) — האם מספיקה | לא לשנות; לבדוק בנפרד |
| D-5 | תנאים/פרטיות לבינלאומי: דין חל, בוררות, DPA, GDPR | ייעוץ משפטי לפני `/en/legal` |
| D-6 | `html lang` — שכתוב postbuild (מומלץ) מול route-group root layouts (refactor) | postbuild |
| D-7 | שירותי IP של צד שלישי והחלפת תוכן לפי גיאוגרפיה | להשאיר ללא שינוי בדפים הקיימים; לדפי `/en/` — בלי החלפה; לשקול הצעת "View in English" |
| D-8 | האם לשווק יכולות ישראליות (חשבוניות, חתימה דיגיטלית, טלפוניה ישראלית) בחו"ל | לא |
| D-9 | נתיב מכירות/תמיכה בינלאומי | טופס + אימייל; ללא טלפון ישראלי |
| D-10 | אסטרטגיית דומיין (`.co.il` הוא ccTLD עם איתות גיאוגרפי חזק לישראל) | להישאר על `gambot.co.il` כרגע; לבחון gTLD לאחר 90 יום נתונים |
| D-11 | שוקי יעד ושפות | אנגלית בלבד בתוכנית זו |
| D-12 | כל פעולת פרסום/רישום חיצונית (Registry, GitHub About, ספריות) | באישור מפורש לכל פעולה |
| D-13 | עמודי Muse: להשאיר `/muse-whatsapp/en/` ולא ליצור `/en/muse-whatsapp/` | להשאיר |
| D-14 | זמינות Coexistence לפי מדינה — אימות מול Meta | לא לפרסם טענת מדינות לפני אימות |
| D-15 | `/PriceList/MetaPricing/`: Title/H1/meta בעברית וגוף באנגלית. להשאיר כפי שהוא (סיכון לדירוג ישראלי) ולבנות מקביל אנגלי חדש, או ליישר את הדף עצמו | להשאיר; מקביל אנגלי חדש עם canonical עצמי וזוג hreflang |
| D-16 | האם דפי האנגלית הקיימים משרתים קמפיינים ישראליים (המרת Ads ב-ILS נורית מהם)? אם לא — פעולות המרה בינלאומיות נפרדות | לא לשנות את הקיימות; להקים נפרדות |
| D-17 | Measurement Protocol לשלבי שרת ב-GA4 או `McpFunnel` + Looker בלבד | `McpFunnel` + Looker |
| D-18 | אישור הוספת `attribution` למטען ההרשמה באתר (CS-D1: שדה תוספתי שהשרת כבר מקבל ומנקה; משפיע על ה-payload של כל המשתמשים, כולל ישראלים) | לאשר, עם בדיקת יחידה ו-IV1-IV6. `country` נשלח **רק** במצב `market=intl` (D-19) |
| D-19 | **מצב הרשמה בינלאומי מפורש (CS-D2):** האם נכנס ל-Phase 1 (לפני E2E) או נדחה עד שנמדדות תוצאות `/en/`? בלעדיו אשף האתר חוסם עסקים זרים (G-23) ולכן קטגוריה (א) לא תתרגם להרשמות; מסלול הסוכנים (קטגוריה ב) לא תלוי בו | **להכניס ל-Phase 1, אחרי D1/D3 ואחרי E2E (T-3, T-4)**; opt-in בלבד (`?market=intl`), ישראל ללא שינוי |
| D-20 | נוסח אחיד ל"מספר כלים" בכל המקורות (G-29) | "255 tools (as of <date>)" או "250+" — לעדכן יחד בבת אחת |
| D-21 | מתי לשנות JSON-LD/metadata גלובלי ב-`layout.js` (R-2: "Israel's leading", `foundingDate`) — משפיע על `ldSha` של כל 287 הדפים | Phase 2, change-set נפרד, אחרי שבועיים של נתוני `/en/` |
| D-22 | מדיניות CTA בדפי EN קיימים: אין `?lang=en` גורף (שומר על חוויית מפתח ישראלי); `lang=en&market=intl` רק בדפי `/en/**` החדשים | לאשר |

---

## 9. נספח: ראיות ומספרים נבחרים

| נושא | מספר |
|---|---|
| קבצי HTML בייצוא / כתובות חיות / ב-sitemaps (ייחודיות) | 287 / 289 / 253 (אחרי הפרסום של 2026-12-28; לפני: 282 / 284 / 248) |
| קבוצות: ליבה עברית / alias אנגלי / MCP-API / בלוג / מדריכים / משפטי / אפליקציה (G1–G7) | 50 / 30 / 38 / 113 / 14 / 10 / 32 (סה"כ 287) |
| דפי index עם תוכן אנגלי ב-HTML (ללא JS) | 72 (35 alias / ייעודיים / משפטי EN / מחירון Meta, 37 MCP/API/dev) |
| דפים עם `<html lang="he">` מתוך 287 | 282 (5 הנותרים — דפי הפניה ללא תג) |
| דפי alias באנגלית (G2) עם nav בעברית ב-HTML | 24 מתוך 30 |
| דפים עם תוכן אנגלי ו-nav עברי ב-HTML (כל הקבוצות) | 29 (23 ניתנים לתיקון דרך `GLOBAL_EN_SSR_SEGMENTS` ב-CS-B1; 6 חולקים סגמנט ראשון עם העברית: `/privacy/en/`, `/PriceList/MetaPricing/` ו-4 שפורסמו ב-28.12 — 5 מהם בהחלטה D-23) |
| סולם אינדוקס (C / P / I / G) | 287 / 274 / 251 / G: 180 מאונדקסים לפי Google מתוך 269 ידועים; 173 מתוך 246 הנמדדים הוצגו ≥פעם ב-6 חודשים (כל המדינות) — **לפי שוק יעד לא נבדק** (`GSC_INDEXING_CHECKLIST.md` §6) |
| חמש כתובות שפורסמו ב-2026-12-28 (עד אז C✓ P✗; כעת `G⏳`) | `/muse-whatsapp/`, `/muse-whatsapp/en/`, `/TermOfUse/en/`, `/TermOfPayments/en/`, `/one-time-broadcast-terms/en/` |
| אשפי הרשמה | 2 עותקים (אתר `gambot.co.il/OnboardingProcess/` ואפליקציה `app.gambot.co.il/OnboardingProcess`); רק האפליקציה שולחת `attribution` |
| תקופת ניסיון | 30 יום, ללא כרטיס; מגבלות: 100 תשובות AI / 150 שיחות בוט / 300 דיוור / 300 מיילים / 300 קרדיטי API-MCP (`TrialLimits.cs:25-33`) |
| Redirects ב-`firebase.json` | 77 |
| אירועי analytics שונים באתר | 18 |
| ספקי geo-IP של צד שלישי | 3 |
| קבצים עם שער המרה 3.5 | 9 |
| גרסאות: npm / Registry / hosted MCP | 1.23.0 / 1.9.1 / 1.23.0 (255 כלים) |
