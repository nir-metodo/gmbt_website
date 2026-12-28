# GLOBAL_IMPLEMENTATION_ROADMAP — תוכנית שלבים (גרסה 2: Launch-first), קבצים, בדיקות קבלה והחזרה לאחור

**סטטוס:** הצעה לאישור. Phase 0 הושלם (ביקורת ותכנון, קריאה בלבד). **אין מימוש, אין build, אין commit ואין deploy** — כל שלב מתחיל רק באישור הבעלים, וכל פרסום מבוצע על ידו. הערכות המאמץ הן הערכות גסות (ימי עבודה מהנדס) לתכנון בלבד.

**מה השתנה בגרסה 2 (הנחיות הבעלים 2026-12-28):** (1) סדר עדיפויות חדש — **Phase 1 = "ליבת השקה"** שמייצרת הרשמות בינלאומיות מהר (דף בית אנגלי, מחירון בינלאומי, ניווט/Footer אנגליים, Coexistence, WATI-alternative, Muse, חיזוק MCP תוספתי, מסע הרשמה, GEO, הפצה, אנליטיקס); השוואות נוספות, בלוג וכלים עוברים ל-Phase 2. (2) מיצוב כפול (פלטפורמה all-in-one + תשתית לסוכני AI). (3) שמירה על מנוע הצמיחה הישראלי: רכיבים משותפים מקבלים **change-sets נפרדים** עם בדיקות ו-rollback משלהם, ואין שינוי גורף בטקסטי MCP. (4) מדידת חשיפה אמיתית (סולם C/P/I/G), מסע הרשמה מלא ו-GEO מבוסס-משפך. פרטי מימוש ל-Phase 1: `PHASE1_IMPLEMENTATION_PLAN.md`.

---

## 1. כללי ביצוע

1. כל change-set: diff מוצג → בדיקות מקומיות (lint + בדיקות ממוקדות + סקריפטי regression) → דו"ח שחרור (`ISRAEL_REGRESSION_CHECKLIST.md` §8) → **אישור בעלים** → הוא בונה ומפרסם.
2. תוספתי בלבד. כל נגיעה בדף/קובץ ישראלי או ברכיב משותף מופיעה ב-R-x (§6) ומחכה לאישור נפרד.
3. **רכיב משותף (Navbar/Footer, Routing, Language selection, SEO metadata, Pricing, אשף ההרשמה) = change-set נפרד**, לא מצורף לדפים חדשים (`ISRAEL_REGRESSION_CHECKLIST.md` §10).
4. אין שינוי ב-API, בשמות כלי MCP, בהרשאות, ב-Auth או ב-Onboarding קיימים. **אין שינוי גורף בטקסטי דפי MCP / תיאורי כלים / מנגנון הרשמת סוכני ה-AI**; מידע בינלאומי נוסף **בהדרגה ובתוספת עובדתית בלבד**.
5. אין פרסום חיצוני (Registry, ספריות, IndexNow, מאמרים) ללא אישור לכל פעולה.
6. אין "הצלחה" שאינה מדודה מול baseline; "קיים" ≠ "חשוף" (סולם C/P/I/G — `GSC_INDEXING_CHECKLIST.md`).
7. אין מחיקה/איחוד/הפניה של דף קיים לפני נתוני ביצועים (`CONTENT_OVERLAP_MAP.md` §6).

---

## 2. סדר עדיפויות — מיפוי הנחיות הבעלים ל-Phase 1

| # | עדיפות (הבעלים) | Wave | Change-set | הערה |
|---|---|---|---|---|
| 1 | English Homepage | B | CS-B3 | `/en/` — מיצוב כפול (§3 ב-`GLOBAL_CONTENT_PLAN.md`) |
| 2 | International Pricing | B | CS-B5 | `/en/pricing/` USD בלבד; קטלוג יחיד + parity guard; ללא נגיעה ב-`PriceListPage.js` |
| 3 | תיקון Nav & Footer בעמודי האנגלית | A/B | CS-A3, B1, B2, B4 | G-03: ניווט עברי ב-HTML של 23 דפי EN; קישורים לסלאגים עבריים; Footer ישראלי |
| 4 | English Coexistence page | C | CS-C1 | עובדות מאומתות מול Meta (V-4) |
| 5 | WATI Alternative | C | CS-C2 | גיליון עובדות + בדיקה משפטית; ראו הערת WATI MCP |
| 6 | Muse Marketing Page | C | CS-C3 | פרסום ה-WT ע"י הבעלים + QA; קנוני `/muse-whatsapp/en/` |
| 7 | חיזוק דפי MCP קיימים | C | CS-C4 | **תוספת בלבד** בשלושה דפי רכזת + `llms.txt` (מקטע International) — ללא החלפת טקסט קיים |
| 8 | International Signup Journey | D | CS-D1, D2 + V-1..V-9 | `INTERNATIONAL_SIGNUP_JOURNEY.md` |
| 9 | GEO Testing | A/D | CS-A4 + T0 | מדד משפך S0–S5, 6 שווקים (`MCP_GEO_DISTRIBUTION_PLAN.md` §7) |
| 10 | MCP Distribution | D (בעלים) | O-1..O-7 | מטריצת 16 ערוצים (§6 שם) |
| 11 | International Analytics | B/D | CS-D3 | אירועים + attribution; ללא PII |
| — | **Phase 2 (אחרי T+30):** השוואות נוספות (360dialog, respond.io, Interakt, AiSensy), בלוג, כלים, Integrations hub, `/en/security/`, MetaPricing EN, JSON-LD גלובלי (R-2), hreflang הדדי בעברית (2b), ניקוי טענות בדפים קיימים (R-10), אחדת Pricing, ניקוי ₪ בכותרות, `og:image`, hygiene sitemap | | | |

---

## 3. תמונת מצב של השלבים

| שלב | מטרה | תוצר ראשי | מאמץ (הערכה גסה) | שער |
|---|---|---|---|---|
| **0** | ביקורת ותכנון | המסמכים בתיקייה זו + `baseline/` | הושלם | הגשה לאישור |
| **1 — ליבת השקה** | הרשמות בינלאומיות מהר, בלי לפגוע בישראל | Waves A–D (§4) | A: S-M (3-4 ימים) · B: L (6-8) · C: M-L (5-7) · D: M (4-6) + זמני אישור/E2E | תנאי קדם P-0..P-5 (§5); D-2, D-3 (שאריות), D-9, D-14, D-19, D-20, D-21 |
| **2 — הרחבה** | תוכן נוסף ושיפור דפים קיימים לפי נתונים | השוואות נוספות, בלוג, כלים, integrations, security, ניקוי טענות/כותרות, hreflang הדדי, JSON-LD, איחוד מחירים | L (מתמשך) | נתוני T+30 מ-GSC/GA4/GEO; אימות עובדות + משפטי (D-5) |
| **3 — אופטימיזציה (90 יום)** | מדידה והחלטות | דשבורד ישראל/בינלאומי, החלטות gTLD (D-10), שפות נוספות (D-11), קטלוג מחירים מאוחד | S-M | נתוני 90 יום |

---

## 4. Phase 1 — Waves וה-change-sets

**כל change-set נשלח (קומיט/פריסה) בנפרד**; "משותף" = נוגע ברכיב משותף (`ISRAEL_REGRESSION_CHECKLIST.md` §10).

### Wave A — רשת ביטחון ויסודות (אין דפים חדשים)

| ID | תוכן | קבצים (עיקריים) | משותף? | R |
|---|---|---|---|---|
| CS-A1 | חבילת regression: `compare-baseline`, `check-redirects`, `check-sitemaps`, `audit-hreflang`, `check-pricing-parity`, `check-events`, `check-claims`, **`check-chrome`**, **`check-israel-wizard`**; baseline v2 עם `htmlLang`, `htmlDir`, `navSha`, `footerSha` | `scripts/regression/*`, `scripts/audit-hreflang.js`, `docs/.../baseline/` | לא (כלים בלבד) | — |
| CS-A2 | החלפת כלל `/en/:path*` ברשימה מפורשת שנוצרת בסקריפט (~570 כניסות, שתי הווריאציות; חריגים מתועדים) — **תנאי לכל דף `/en/`** | `firebase.json`, `scripts/generate-legacy-en-redirects.js` | **Routing** | R-4 |
| CS-A3 | `scripts/set-html-lang.js` (postbuild): `lang`/`dir` נכונים ל-`/en/**` ול-23 דפי ה-alias. (CS-A3b אופציונלי, אחרי בדיקת AI: 38 דפי אשכול ה-MCP) | `scripts/set-html-lang.js`, `package.json` (`postbuild`) | **SEO metadata** | R-5 |
| CS-A4 | כלי GEO: `geo/questions.json` (48), פרוטוקול, `score_geo.js` (RRR, S0–S5), גיליון `exposure_ladder`; **הרצת T0 לפני פרסום Wave B (בעלים)** | `docs/.../geo/`, `baseline/tools/` | לא (מסמכים/כלים) | — |
| CS-A5 | **(מותנה ב-D-24)** היגיינת sitemap: סלאש סופי ל-13 כתובות מדריכים ב-`sitemap-guides.xml` (ול-9 מהן גם ב-`video-sitemap.xml`); תיקון slug בלוג 38 ב-`video-sitemap.xml` (404 חי) — 23 שורות, 14 כתובות ייחודיות. sitemap בלבד, בלי נגיעה בדפים | `public/sitemap-guides.xml`, `public/video-sitemap.xml` | **SEO metadata** (sitemap) | R-8 |

### Wave B — דלת כניסה באנגלית

| ID | תוכן | קבצים (עיקריים) | משותף? | R |
|---|---|---|---|---|
| CS-B1 | הרחבת `GLOBAL_EN_SSR_SEGMENTS` (נתונים): 23 slugs של דפי EN שה-HTML שלהם עם ניווט עברי + `en` ⇒ Nav/Footer/טופס ליד באנגלית ב-HTML | `src/lib/globalEnPaths.js` | **Language selection** | R-12 |
| CS-B2 | רכיבים חדשים `NavbarEn`/`FooterEn` (קישורים ליעדי אנגלית קיימים ול-`/en/`; CTA עם `lang=en&market=intl&cta=<placement>_<page>` (ללא `utm_*` בקישורים פנימיים); ניסוח "Official Meta Partner"; ללא טלפון/WhatsApp ישראלי — D-9) + בחירה לפי נתיב ב-`SiteChrome.js`. **8 סגמנטי ה-MCP/API הקיימים לא משתנים** | `src/components/Navbar/NavbarEn.js`, `Footer/FooterEn.js` (חדשים), `ClientLayout/SiteChrome.js` | **Header/Footer** | R-7 |
| CS-B3 | `/en/` — דף בית: מיצוב כפול (פלטפורמה + תשתית לסוכני AI), ניווט לדפים קיימים, self-hreflang, JSON-LD ברמת דף | `src/app/en/page.js`, `src/components/EnglishHome/*` | לא (חדש) | R-16 |
| CS-B4 | `LangSync`: early-return ב-`/en/` (השפה לא נגזרת מ-localStorage/גיאו); מתג שפה בצד האנגלי מנווט לדף המקביל (EN_PAGES) | `ClientLayout.js` | **Language selection** | R-6 |
| CS-B5 | `/en/pricing/` — מחירון USD בלבד מקטלוג יחיד; parity מול backend/`LanguageContext`/÷3.5; **בלי נגיעה ב-`PriceListPage.js`/`LanguageContext.js`** | `src/app/en/pricing/*`, `src/lib/pricing/usdPlans.js` | לא (חדש) | — |
| CS-B6 | `/en/about/`, `/en/contact/`; `public/sitemap-en.xml` + שורת `Sitemap:` ב-`robots.txt` | `src/app/en/{about,contact}/*`, `public/sitemap-en.xml`, `public/robots.txt` | SEO metadata (תוספת) | R-8 |

### Wave C — תוכן המרה

| ID | תוכן | קבצים | משותף? | R |
|---|---|---|---|---|
| CS-C1 | `/en/whatsapp-coexistence/` — עובדות מאומתות ותאריך אימות (V-4) | `src/app/en/whatsapp-coexistence/*` | לא | — |
| CS-C2 | `/en/compare/wati-alternative/` — גיליון עובדות + "Last verified" + בדיקה משפטית | `src/app/en/compare/*`, `src/lib/comparisons/*` | לא | — |
| CS-C3 | עמודי Muse (`/muse-whatsapp/`, `/muse-whatsapp/en/`) — **פורסמו ע"י הבעלים ב-2026-12-28**; נשאר QA (UTM, hreflang זוגי, sitemap, קישורים פנימיים נכנסים: 3 ו-1, תיקון קישורי EN, קישור מ-`/whatsapp-mcp/muse/`) | חי (לא ב-git — P-0) | קישורים/QA בלבד | R-14 |
| CS-C4 | תוספת עובדתית בסוף `/whatsapp-mcp/`, `/whatsapp-api-for-ai-agents/`, `/whatsapp-business-api/` (זמינות בינלאומית, מחיר USD, קישור `/en/`) + מקטע International ב-`llms.txt` (שורות נוספות בלבד) | `Landing/data/officialApi.js`, `WhatsAppMcpContent.js`, `public/llms*.txt` | **משפיע על המלצות AI** — בדיקות A1–A6 לפני/אחרי | R-13 |

### Wave D — מסע הרשמה, מדידה והפצה

| ID | תוכן | קבצים | משותף? | R |
|---|---|---|---|---|
| CS-D1 | שליחת `attribution` ב-payload האשף (השרת כבר מקבל ומנקה) | `OnBoard/Verification.js` | **אשף** | R-3a |
| CS-D2 | מצב `market=intl` (opt-in): מדינה חובה, מזהה חברה גמיש כשהמדינה ≠ IL, אזור זמן מהדפדפן, דגל טלפון לפי מדינה, USD מפורש, שליחת `country`; אזהרת סתירה (מספר +972/אזור זמן ישראלי מול מדינה אחרת). **בלי הפרמטר — זהה להיום** | `BasicInfo.js`, `SimSelection.js`, `PlanSelection.js`, `Verification.js`, נקודת קריאה אחת ב-`LanguageContext.js` | **אשף** | R-3b, R-15 |
| CS-D3 | אירועי GA4 ללא PII (שמות קנוניים — `INTERNATIONAL_ANALYTICS_PLAN.md` §3): `marketing_page_view` (`/en/**`), `cta_click`, `signup_started`, `signup_step`, `signup_completed`, `whatsapp_connection_started`, `whatsapp_connection_result`; כיבוי `NEXT_PUBLIC_INTL_ANALYTICS=0` | `src/lib/track.js`, `OnBoard/*`, `complete-waba/*`, `EnglishHome/*` | **אשף** | R-3c |
| CS-D4 | פעולות הפצה (בעלים): O-1 (Official Registry), O-2 (GitHub About), O-3 (Glama), O-5 (בדיקת Smithery/PulseMCP), + גיליון עובדות אחיד | חיצוני | — | — |

**החלטת סדר:** A → B (B1+B2+B4 לפני B3) → C → D1/D3 → D2. Wave D1/D3 יכולים לעלות מוקדם (זולים, ממדדים את ה-baseline), D2 רק אחרי E2E (T-3, T-4) ואישור D-19.

---

## 5. תנאי קדם (P-0 … P-5)

| ID | תנאי | מי | חוסם |
|---|---|---|---|
| P-0 | **ה-working tree פורסם ב-2026-12-28 (05:43 GMT) ואינו ב-git** (65 רשומות; HEAD `191fa6e`; Muse, דפי משפט EN, תוכניות/מחירון, `Footer.js`): לבצע commit (או בידוד בענף) לפני Phase 1 כדי שיהיה בסיס rollback; baseline חדש כבר הופק אחרי הפרסום. ההחלטה "לפרסם או לא" התייתרה — נשאר הסיכון בלבד | בעלים | כל Wave B |
| P-1 | ייצוא GSC (X-1..X-4, 16 חודשים) + GA4 + Ads — baseline T0. **התקבל חלקית ב-2026-12-28** (`GSC_INDEXING_CHECKLIST.md` §6.1); ההשלמה — §6.11 | בעלים | מדידת הצלחה; החלטות Phase 2 |
| P-2 | הרצת GEO T0 (48 שאלות × מערכות × 3) לפני פרסום Wave B | בעלים + אני | קביעת baseline |
| P-3 | החלטות: D-2 (טענות), שאריות D-3 (מס/VAT; אין USD לתוספים), D-9 (ערוץ מכירות בינלאומי), D-14 (נוסח Coexistence), **D-19** (J-3 ב-Phase 1?), **D-20** (נוסח מספר כלים), **D-21** (R-2 מתי) | בעלים | תוכן וקידום |
| P-4 | אימותים חיצוניים V-1..V-3 (Tranzila: כרטיסים זרים/USD; רו"ח: מע"מ וחשבונית) | בעלים | **קידום פעיל** (קמפיינים, רישומים) — לא בניית/פרסום הדפים |
| P-5 | אישור חשבונות/מספרים/כרטיסי בדיקה ל-E2E (`INTERNATIONAL_SIGNUP_JOURNEY.md` §7) | בעלים | CS-D2 |

---

## 6. רישום סיכונים — שינויים שנוגעים ברצפה הישראלית ובמנוע ההמלצות

| ID | שינוי | למה זה נוגע בישראל / ב-AI | הגנה | החזרה |
|---|---|---|---|---|
| R-1 | תגי hreflang בדפי עברית (`/`, `/PriceList/`, `/about/`, `/ContactUs/`) — **Phase 2** (Stage 2b) | משפיע על ההצגה בגוגל | אחרי 2-4 שבועות ניטור; head בלבד; `compare-baseline` | הסרת תגים |
| R-2 | JSON-LD/metadata גלובלי ב-`layout.js` ("Israel's leading", `foundingDate: '2020'`, SearchAction לא-קיים) — **Phase 2, החלטה D-21** | הטקסט מופיע בכל דף כולל עברית; `ldSha` של כל 287 הדפים ישתנה | change-set נפרד; `compare-baseline` | revert |
| R-3a | `attribution` בנתיב ההרשמה (CS-D1) | נתיב ההרשמה הישראלי משותף; ה-payload של כולם משתנה בשדה אחד | שדה תוספתי שהשרת כבר מנקה (12 מפתחות), try/catch, בדיקת יחידה, IV1-IV6 | revert קובץ אחד |
| R-3b | מצב `market=intl` (CS-D2) | אשף משותף | opt-in בלבד (`?market=intl`); ללא הפרמטר — זהה; `check-israel-wizard`; E2E T-3/T-4 | revert hunks |
| R-3c | אירועי GA4 (CS-D3) | נתיב משותף | אירועים נוספים; כיבוי בדגל | דגל/revert |
| R-4 | החלפת redirect catch-all (CS-A2) | כל `/en/<slug>` קיים | רשימה שנוצרת מהמסלולים + השוואה מלאה + emulator | revert hunk |
| R-5 | `postbuild` שכותב `lang`/`dir` (CS-A3) | HTML של דפי אנגלית | הרישום קובע; כשל בבנייה על אי-התאמה; `check-chrome`: דפי עברית לא שונו | הסרת שורה |
| R-6 | `LangSync` early-return ב-`/en/` (CS-B4) | רכיב משותף | שורה אחת, נתיב `/en/` בלבד | revert |
| R-7 | בחירת `NavbarEn`/`FooterEn` ב-`SiteChrome.js` (CS-B2) | רכיב משותף לכל האתר | ברירת מחדל = הרכיבים הקיימים; `navSha`/`footerSha` בעברית זהים; 8 סגמנטי MCP/API לא משתנים | revert |
| R-8 | `sitemap-en.xml` + שורת `Sitemap:` (CS-B6) | תקשורת עם גוגל | תוספת בלבד; `check-sitemaps` | revert |
| R-9 | `og:image` בבלוג — **Phase 2** | head של דפי בלוג | רק ערך התמונה | revert |
| R-10 | ניקוי טענות/ניסוח בדפי EN קיימים (61 מופעי BSP, "Israel's Leading", `₪` בכותרות, "95%+") — **Phase 2, שינוי-שינוי** | משפיע על המלצות AI קיימות | A1–A6 לפני/אחרי; GEO; rollback לכל קובץ | revert |
| R-11 | ~~ענף EN ב-`PriceListPage.js`~~ — **בוטל**: `/en/pricing/` עצמאי | — | — | — |
| R-12 | הרחבת `GLOBAL_EN_SSR_SEGMENTS` (CS-B1) | ישראלי עם `gambot_lang=he` שנכנס לדף EN יראה הבהוב LTR→RTL אחרי hydration | נדיר; `LangSync` קיים; בדיקה ידנית | revert הנתונים |
| R-13 | תוספת בדפי רכזת + `llms.txt` (CS-C4) | מזין המלצות AI קיימות | **תוספת בלבד**; A1–A6 + 6 שאילתות מותג לפני/אחרי; GEO T0 | revert קובץ |
| R-14 | פרסום Muse/דפי משפט/Footer מה-WT | ה-WT מערבב עבודות שונות | P-0; פרסום מסודר ע"י הבעלים; baseline v2 | — |
| R-15 | `country` מפורש באשף (CS-D2): `IsIsraeliCustomer` מאמין ל-`companyInfo.country` לפני המספר/אזור הזמן — עסק ישראלי שיבחר מדינה אחרת יחויב ב-USD | הכנסה | אזהרת סתירה (מספר +972/אזור זמן ישראלי); יומן; מצב intl בלבד | revert / דגל |
| R-16 | מסלול `src/app/en/` + `cleanUrls` | התנגשות כתובות | `/en`→`/en/` redirect; בדיקת emulator | revert |

**לא בתוכנית (ובלי אישור נפרד לא ייעשה):** איחוד 9 קובצי המחיר ל-catalog אחד, שינוי כל טקסט/Title/H1 עברי, שינוי `ApplyIsraeliBilling`/`IsIsraeliCustomer`/`ApplyServerPricing`, **שינוי תיאורי כלי MCP (כולל B9)**, `?lang=en` גורף ב-CTA של דפים קיימים, מעבר דומיין, שינוי סליקה, מחיקה/איחוד/`noindex` של דף קיים.

---

## 7. בדיקות קבלה (30)

| # | בדיקה | Wave |
|---|---|---|
| A1 | `/en/` מחזיר 200 עם תוכן אנגלי, ללא redirect | B |
| A2 | כל `/en/**` ו-23 דפי ה-alias: `<html lang="en" dir="ltr">` ב-HTML הגולמי | A/B |
| A3 | HTML גולמי (curl, בלי JS): H1 יחיד, תשובה בפסקה הראשונה, nav/footer באנגלית — **ללא מינימום מילים כפוי** (איכות לפי §9 ב-`GLOBAL_CONTENT_PLAN.md`) | B/C |
| A4 | canonical עצמי אבסולוטי + סלאש סופי בכל דף חדש; canonical קיים ללא שינוי | B/C |
| A5 | hreflang: אפס הצהרות ללא חזרה / ללא self / עם יעד לא-קנוני (`audit-hreflang`) | B |
| A6 | `/en/<R>` הישנים עדיין 301 ליעד הנכון; אין שרשרת > 1; `/en/muse-whatsapp/` → `/muse-whatsapp/en/`; `/en` → `/en/` | A |
| A7 | `/whatsapp-api-pricing/` → `/PriceList/` ללא שינוי; `/en/developers/` → `/developers/?lang=en` | A |
| A8 | דפי עברית: `mainTextSha` זהה; head זהה פרט ל-R מאושר (`compare-baseline`) | A-D |
| A9 | כל 287 הכתובות מחזירות אותו סטטוס; אף URL תקין לא הוסר מה-sitemaps (חריג יחיד, רק אם D-24 אושר: 14 כתובות sitemap מוחלפות — 13 מדריכים עם סלאש סופי + slug בלוג 38) | A-D |
| A10 | `/en/pricing/`: USD בלבד, ללא `₪`, מספרים = טבלת השרת (51/103/184, SIM 10) (`check-pricing-parity`) | B |
| A11 | הרשמה עברית: ILS, 179/359/645, מטען זהה + `attribution` בלבד; IV1-IV6 | D |
| A12 | הרשמה בינלאומית מ-`/en/` → אשף באנגלית, USD, `country` ו-`attribution` נשמרים; אירועי GA4 ב-DebugView | D |
| A13 | אפס PII בקריאות analytics | D |
| A14 | Consent: ללא cookies אנליטיים וללא קריאות geo-IP/צד שלישי בדפי `/en/**` לפני הסכמה | B |
| A15 | `sitemap-en.xml` תקין; כל כתובת: 200, index, canonical = עצמה | B |
| A16 | JSON-LD תקין, ללא טענה/דירוג שלא קיימים | B/C |
| A17 | `check-claims`: אפס ביטויים אסורים בדפי EN חדשים; כל עובדה עם מקור ותאריך | B/C |
| A18 | CWV מובייל: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 ב-`/en/` וב-`/en/pricing/`; `/` ו-`/PriceList/` לא גרועים מה-baseline ב->5% | B |
| A19 | MCP: `tools/list` ללא שינוי, `/health` תקין, OAuth ללא שינוי; דפי Muse/MCP: URL/canonical/title זהים | A-D |
| A20 | `robots.txt` — תוספת שורת `Sitemap:` בלבד; `llms*.txt` — שורות נוספות בלבד; GEO T0 נשמר לפני פריסת Wave B | B/C |
| A21 | `check-chrome`: `htmlLang`/`htmlDir`/`navSha`/`footerSha` של דפי עברית זהים לבית-לבית | A-D |
| A22 | 23 דפי ה-alias: ב-HTML הגולמי אפס מילים עבריות ב-nav/footer/טופס ליד; כל קישור nav/footer מחזיר 200 | B |
| A23 | 8 סגמנטי ה-MCP/API הקיימים: nav/footer זהים לבסיס (לא שונו) | B |
| A24 | `check-israel-wizard`: מטען ללא `market=intl` זהה לבסיס (פרט ל-`attribution`); עברית: `Asia/Jerusalem`, `il`, 9 ספרות, ILS | D |
| A25 | `market=intl`: T-3 (DE) ו-T-4 (רגרסיה ישראלית) עוברים ב-E2E (באישור) | D |
| A26 | סולם אינדוקס: כל דף חדש C/P/I ✓ אחרי פרסום; G נבדק ב-URL Inspection + `sitemap-en.xml` הוגש | B-C |
| A27 | GEO: T0 לפני, T+14/T+30 אחרי; RRR לפי שוק; אין ירידה בהמלצות ישראליות/מותג | A-D |
| A28 | AI-recommendation: A1–A6 של `AI_DISCOVERY_TESTS.md` לפני/אחרי CS-C4 ו-CS-A3b | C |
| A29 | CTA בדפי EN קיימים (`href`) זהים לבסיס — אפס `lang=en` חדש | B-C |
| A30 | Muse: `/muse-whatsapp/en/` קנוני יחיד; אין `/en/muse-whatsapp/` כתוכן; UTM תקין; hreflang זוגי | C |

---

## 8. החזרה לאחור (Rollback)

| Change-set | נקודת החזרה | זמן |
|---|---|---|
| CS-A1, CS-A4 | אין השפעה על האתר (כלים/מסמכים) | — |
| CS-A2 | revert של hunk `firebase.json` + פריסה (רשימת baseline זמינה) | דקות (בעלים) |
| CS-A3 / A3b | הסרת שורת `postbuild` + build מחדש | דקות |
| CS-B1 | revert קובץ הנתונים | דקות |
| CS-B2 | revert של `SiteChrome.js` (החזרה לרכיבים הקיימים); הרכיבים החדשים יכולים להישאר | דקות |
| CS-B3, B5, B6, C1, C2 | הסרת התיקייה ב-`src/app/en/**` + הסרה מ-`sitemap-en.xml`; Firebase Hosting rollback | דקות (בעלים) |
| CS-B4 | revert של שורת ה-early-return | דקות |
| CS-C3 | ביטול פרסום (הבעלים) | דקות |
| CS-C4 | revert של קובץ התוספת / `llms.txt`; (בדיקת A1–A6 אחרי) | דקות |
| CS-D1, D2 | revert של hunk; בלי `market=intl` כבוי מעצמו | דקות |
| CS-D3 | `NEXT_PUBLIC_INTL_ANALYTICS=0` מכבה מיידית | דקות |
| CS-D4 | רישומים חיצוניים: חזרה לגרסה קודמת (פעולת בעלים) | שעות |

---

## 9. מדדי הצלחה (ללא יעדים מומצאים — מדידה מול baseline)

| תחום | מדד | מקור |
|---|---|---|
| ישראל (שמירה) | קליקים/חשיפות/הרשמות ישראליות בלי ירידה מובהקת; CWV לא גרועים; המלצות AI בעברית ללא ירידה | GSC, GA4, GEO |
| חשיפה אמיתית | לכל שוק (UK/DE/IN/ZA/AE/SG): מספר דפי EN **חשופים** ושאילתות בלתי-ממותגות; לא רק "קיים באינדקס" | GSC (`exposure_ladder`) |
| המלצה רלוונטית (GEO) | RRR (S3+) לפי שוק/קטגוריה/מערכת מול T0, עם n וטווח | `geo/runs/` |
| משפך בינלאומי | דפדוף `/en/` → `cta_click` → `signup_started` → `signup_completed` (חשבון נוצר) → WhatsApp מחובר (שרת: `McpFunnel`); כיסוי attribution (בסיס GAP_ANALYSIS 2026-12-20: 40 ארגונים — 4 עם attribution מלא [api/MCP], 10 עם `web` בלבד, 26 ללא מקור) → יעד ≥ 95% | GA4, backend (מצטבר) |
| חיבור WhatsApp | שיעור הנתקעים לפני חיבור Meta (בסיס: 50% מתוך 20 — מדגם קטן) לפי מדינה | `FUNNEL_MEASUREMENT.md` |
| אינדוקס | אחוז כתובות `/en/**` מאונדקסות ב-30 יום; אפס שגיאות hreflang | GSC |

---

## 10. קבצים שישתנו — ריכוז (Phase 1)

| קובץ | Change-set | סוג | R |
|---|---|---|---|
| `scripts/regression/*`, `scripts/audit-hreflang.js`, `scripts/generate-legacy-en-redirects.js`, `scripts/set-html-lang.js` | A1-A3 | חדשים | — |
| `firebase.json` | A2 | החלפת כלל redirect | R-4 |
| `package.json` (`postbuild`) | A3 | שורה | R-5 |
| `src/lib/globalEnPaths.js` | B1 | נתונים | R-12 |
| `src/components/Navbar/NavbarEn.js`, `src/components/Footer/FooterEn.js` | B2 | חדשים | R-7 |
| `src/components/ClientLayout/SiteChrome.js`, `ClientLayout.js` | B2, B4 | בחירה לפי נתיב + early-return | R-6, R-7 |
| `src/app/en/**`, `src/components/EnglishHome/*`, `src/lib/pricing/usdPlans.js`, `src/lib/comparisons/*` | B3, B5, B6, C1, C2 | חדשים | — |
| `public/sitemap-en.xml` (חדש), `public/robots.txt` (שורה), `public/llms.txt`, `llms-full.txt` (מקטע נוסף) | B6, C4 | תוספת | R-8, R-13 |
| `src/components/Landing/data/officialApi.js`, `WhatsAppMcpContent.js` | C4 | תוספת בסוף 3 דפים | R-13 |
| `src/components/OnBoard/Verification.js` | D1, D2 | שדה תוספתי / מצב intl | R-3a, R-3b |
| `src/components/OnBoard/BasicInfo.js`, `SimSelection.js`, `PlanSelection.js`, `OnboardingProcess.js`, `src/contexts/LanguageContext.js` | D2, D3 | מצב intl (opt-in) / אירועים | R-3b, R-3c |
| `src/lib/track.js`, `src/app/complete-waba/*` | D3 | אירועים | R-3c |
| `docs/global-expansion/**` | A1, A4 | מסמכים/כלים | — |

**לא ישתנו ב-Phase 1:** ה-backend (`GambotController.cs`, `OnboardingV1Controller.cs`, `FirebaseService.cs`), חוזי API, שמות כלי MCP ותיאוריהם, תוכן עברי בכל דף, `PriceListPage.js`, `layout.js` (JSON-LD), `enPages.js`/`pageMeta.js`, `_agentCommon.js`, דפי עברית `/`, `/PriceList/`, `/about/`, `/ContactUs/` (hreflang הדדי = Phase 2).

---

## 11. מיפוי למספור הישן (לנוחות מי שקרא את גרסה 1)

| ישן | חדש |
|---|---|
| Phase 1 משימה 1.1 (regression) | CS-A1 |
| 1.2 אירועי משפך | CS-D3 |
| 1.3 `attribution` + `country` | CS-D1 (`attribution`) + CS-D2 (`country`, opt-in) |
| 1.4 `og:image` | Phase 2 (R-9) |
| 1.5 היגיינת sitemap | Phase 2 (R-8), **אלא אם D-24 אושר — אז CS-A5 ב-REL-1**; ב-Phase 1 בנוסף `sitemap-en.xml` |
| 1.6 אחידות ניסוח / ניקוי טענות (61 מופעים) | **Phase 2, שינוי-שינוי** (R-10); דפים חדשים כותבים "Official Meta Partner" מההתחלה |
| 1.7 hreflang בצד האנגלי | Phase 2 |
| Phase 2: 2.1 `/en/**` | CS-B3, B5, B6 |
| 2.2 redirect | CS-A2 |
| 2.3 `lang`/`dir` | CS-A3 |
| 2.4 nav/footer | CS-B1, B2, B4 |
| 2.5 JSON-LD גלובלי | Phase 2 (R-2, D-21) |
| 2.6 sitemap-en + llms | CS-B6, CS-C4 |
| 2b hreflang הדדי בעברית | Phase 2 (R-1) |
| Phase 3 תוכן | חלקו ב-Wave C (Coexistence, WATI, Muse), השאר Phase 2 |
| Phase 4 הפצה | CS-D4 (חלק) + Phase 2 (OpenAPI, server card, כלים) |
