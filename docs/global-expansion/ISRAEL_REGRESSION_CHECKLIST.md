# ISRAEL_REGRESSION_CHECKLIST — שמירה על כל מה שעובד בישראל

**עיקרון:** דפי עברית, מחירון ישראל, הרשמה ישראלית, ה-API וה-MCP הם **נעולים**. כל שינוי שנוגע בהם חייב להופיע ברשימת הסיכונים (R-x ב-`GLOBAL_IMPLEMENTATION_ROADMAP.md` §5), לקבל אישור מפורש, ולעבור את הבדיקות כאן. אין העלאה לפרודקשן לפני הצגת: diff, תוצאות הבדיקות ורשימת הסיכונים לבעלים.

---

## 1. תנאי קדם (לפני Phase 1)

| # | תנאי | מי |
|---|---|---|
| 1 | **העבודה שהייתה ב-working tree פורסמה ב-2026-12-28 (05:43 GMT) ואינה ב-git:** `git status` מציג 65 רשומות (Muse, דפי משפט באנגלית, שינויי מחירון ושמות תוכניות; HEAD = `191fa6e`). baseline חדש כבר הופק אחרי הפרסום (`baseline/README.md`). להחליט: commit (או בידוד בענף) **לפני** Phase 1, כדי שיהיה בסיס rollback לדברים שכבר חיים; פרסום נוסף לפני כן = baseline חדש | בעלים |
| 2 | ייצוא Search Console ל-16 חודשים (המקסימום; מתכון ב-`INTERNATIONAL_ANALYTICS_PLAN.md` §6): שאילתות, דפים ומדינות — לכל העולם ומסונן ישראל; + Page indexing, Sitemaps, Links (Top linked pages), Core Web Vitals. **התקבל חלקית ב-2026-12-28** (6 חודשים; כל המדינות + ישראל; Page indexing בסיכום; Sitemaps, Links, CWV, HTTPS) — ההשלמה (לפי מדינת יעד, רשימות URL, URL Inspection, Crawl stats): `GSC_INDEXING_CHECKLIST.md` §6.11 | בעלים |
| 3 | ייצוא GA4 (30/90 יום): הרשמות, `conversion`, `generate_lead`, `whatsapp_click` לפי דף ומדינה; Google Ads: המרות לפי פעולה | בעלים |
| 4 | מדידת Core Web Vitals ל-`/`, `/PriceList/`, `/OnboardingProcess/`, `/whatsapp-mcp/` (PSI עם מפתח / Lighthouse) — **לא נמדד ב-Phase 0 (HTTP 429)** | בעלים/סוכן |
| 5 | צילום SERP ידני: חיפוש מותג בעברית ("גמבוט", "וואטסאפ API"), 10 שאילתות ליבה — מיקום ודף | בעלים |
| 6 | קבצי `baseline/` מ-2026-12-28 נשמרים בקונטרול גרסאות | סוכן |

---

## 2. מה נעול (Invariants)

| תחום | מה חייב להישאר | הוכחה / קובץ השוואה |
|---|---|---|
| כתובות | 287 המסלולים ממשיכים להחזיר אותו סטטוס; אין הסרה | `baseline/pages-baseline-…json`, `sitemap-urls-baseline-…json` |
| עברית: תוכן | `mainTextSha` זהה לכל דפי G1/G4 (slug עברי)/G5/G6 | `pages-baseline` |
| עברית: head | title, description, H1, canonical, robots, `ogLocale` זהים. תוספות מותרות רק מרשימת R-x המאושרת | `pages-baseline` |
| hreflang בעברית | זהה, פרט ל-R-1 (תגי `<link>` נוספים בדפים מוגדרים) | `pages-baseline` (`hreflang`) |
| JSON-LD | `ldSha` זהה, פרט ל-R-2 | `pages-baseline` (`ldSha`) |
| Redirects | כל 77 הקיימים; `/en/<R>` הישן → אותו יעד; `/whatsapp-api-pricing/` → `/PriceList/`; `/en/developers/` → `/developers/?lang=en` | `firebase-redirects-baseline` |
| Sitemaps | כל 253 הכתובות הייחודיות; פורמט אינדקס נשמר (הוספת `sitemap-en.xml` בלבד). **חריג יחיד, רק אם D-24 אושר (CS-A5):** 14 כתובות ייחודיות מוחלפות (23 שורות בשני קובצי sitemap) — 13 מדריכים מקבלות סלאש סופי ו-slug ישן של בלוג 38 מתוקן; אף כתובת תקינה לא נעלמת | `sitemap-urls-baseline` |
| robots.txt | ללא שינוי | ביקורת diff |
| מחירון ישראל | ₪179 / ₪359 / ₪645, SIM ₪35; שנתי = חודשי × 0.8 × 12 | §4 |
| הרשמה ישראלית | אותה זרימה, אותם שלבים, אותו מטען (פרט ל-`attribution`/`country` אם אושר R-3) | §4 |
| חיוב | `ApplyIsraeliBilling`/`IsIsraeliCustomer` לא משתנים (backend לא נוגעים) | §4 |
| אנליטיקס | 18 שמות האירוע ו-call sites ללא אובדן; `conversion` עם `value:1.0, currency:'ILS'` ללא שינוי | `analytics-events-baseline` |
| API | חוזי `/api/v1/**`, `api-reference.json` (פרט להוספות) | diff |
| MCP | שמות כלים, סכמות, הרשאות, OAuth, Onboarding — ללא שינוי; `/health` מציג אותו `tools` (255) | §6 |
| Muse / MCP pages | כתובות `/whatsapp-mcp/**` ו-`/muse-whatsapp/**`: URL, canonical, title זהים | `pages-baseline` |

---

## 3. בדיקות אוטומטיות (יחוברו ב-Phase 1; מפרט)

הסקריפטים ירוצו מקומית על `out/` שהבעלים בנה. אף אחד מהם לא מפרסם ולא מבצע בקשות ל-Production פרט ל-GET.

1. **`scripts/regression/compare-baseline.js`**
   - קלט: `out/` + `baseline/pages-baseline-…json` + קובץ `approved-changes.json` (מזהי R-x והדפים/שדות שהותר לשנות).
   - לכל מסלול בבסיס: קיים ב-`out/`; לדפי עברית — `mainTextSha`, `title`, `description`, `h1`, `canonical`, `robots`, `ldSha`, `hreflang` זהים (או הפער תואם `approved-changes`).
   - פלט: טבלת הפרשים; קוד יציאה ≠ 0 על הפרש לא מאושר.
2. **`scripts/regression/check-redirects.js`**
   - מדמה את כללי `firebase.json` (source→destination) מול רשימת כל `/en/<R>` שהיו פעילים ב-baseline (שני הווריאציות סלאש/ללא סלאש), ומוודא יעד זהה; ובודק שאין שרשרת > 1.
   - אחרי build: מול `firebase emulators:start --only hosting` (מקומי; ללא Deploy) — בדיקת HTTP בפועל.
3. **`scripts/regression/check-sitemaps.js`** — כל URL מ-`sitemap-urls-baseline` עדיין מופיע; כל URL ב-`sitemap-en.xml` מחזיר 200 ו-canonical שווה לעצמו.
4. **`scripts/audit-hreflang.js`** — אפס הצהרות ללא חזרה / ללא self-reference / עם יעד לא-קנוני (חדשים בלבד; ה-6 הקיימים מתועדים כחוב).
5. **`scripts/regression/check-pricing-parity.js`** — קורא את הקבועים באתר (`PlanSelection`, `AddPayment`, `LanguageContext`, `PriceListPage`, …) ואת טבלת ה-backend (`OnboardingV1Controller.cs`: 51/103/184, SIM 10; `FirebaseService.cs` `IlsPlanPrices`: 179/359/645) ונכשל על סטייה. עובד גם כשריפו ה-backend אינו זמין (מדלג עם אזהרה).
6. **`scripts/regression/check-events.js`** — כל שם אירוע וקובץ קריאה מ-`analytics-events-baseline` עדיין קיים.
7. **`scripts/regression/check-claims.js`** — grep לרשימת הביטויים האסורים (`GLOBAL_CONTENT_PLAN.md` §8) על `src/app/en/**` ורכיבי EN; נכשל על מופע. כולל (D-1): "Business Solution Provider/Partner" ו-"BSP" כתיאור עצמי אסורים, "Official Meta Partner" הוא הניסוח המותר היחיד לסטטוס השותפות. ובדפי EN כל `₪`/`ILS` כמחיר נכשל (D-3; נבדק גם ב-`check-pricing-parity`).
8. **`scripts/regression/check-chrome.js`** (חדש) — שדות חדשים ב-baseline לכל דף: `htmlLang`, `htmlDir`, `navSha`, `footerSha` (hash של `<header>`/`<nav>` ושל `<footer>` אחרי נרמול שמות קבצי assets). **דפי עברית: ארבעתם זהים לבית-לבית.** דפי אנגלית: שינוי מותר רק בקבוצה המאושרת (רשימת ה-SSR האנגלית ב-`approved-changes.json`).
9. **`scripts/regression/check-israel-wizard.js`** (חדש) — בדיקות יחידה: מטען האשף **ללא** `market=intl` זהה לבסיס (אותם מפתחים) פרט ל-`attribution` (CS-D1); מצב עברי: `Asia/Jerusalem`, דגל `il`, 9 ספרות, `ILS`. עם `market=intl`: מדינה חובה, מזהה חופשי כשהמדינה ≠ IL, מזהה 9 ספרות כשהמדינה = IL.
10. **Lint + בדיקות יחידה ממוקדות** על כל קובץ שנגעו בו (`eslint`); ללא `npm run build` מצד הסוכן.
11. **בדיקות AI-recommendation (ידניות, לפני/אחרי כל change-set שנוגע בדפי MCP/`llms.txt`):** `AI_DISCOVERY_TESTS.md` A1–A6 + שלוש שאילתות מותג בעברית ו-3 באנגלית; מתועדות ב-`geo/runs/`.

---

## 4. הרשמה, מחיר וחיוב — בדיקות ידניות/חצי-אוטומטיות

**מחירון ישראל (אתר):** ב-`/PriceList/` בעברית (ללא `?lang=en`, בדפדפן נקי): 179 / 359 / 645 ₪ חודשי; שנתי 143 / 287 / 516 ₪ לחודש (`PriceListPage.js:18-20`); באשף (`AddPayment.js:125-129`) 143.2 / 287.2 / 516; SIM 35 ₪; בלי סימן `$`.

**אשף עברי:** `OnboardingProcess` → בחירת תוכנית → SIM → פרטים → תשלום (עצור לפני אישור כרטיס): מטבע `ILS`, סכומים לפי הטבלה, שלבי האשף ללא שינוי. השוואת מטען ה-POST ל-`/api/Webhooks/createNewTrialSubscription` (Network, ללא שמירת נתונים אישיים) מול המטען הידוע: אותם מפתחות, ורק `attribution`/`country` נוספו (אם R-3 אושר).

**חיוב לפי זהות הלקוח (backend — בדיקה בקריאה בלבד / סביבת dev):**

| # | מצב | צפוי |
|---|---|---|
| IV1 | UI בעברית, מספר WhatsApp +972 | `ILS`; 179/359/645 |
| IV2 | UI באנגלית, `companyInfo.country = IL` | `ILS` (השרת ממיר מ-USD) |
| IV3 | UI באנגלית, מספר עסקי +972 ללא country | `ILS` |
| IV4 | UI באנגלית, timezone `Asia/Jerusalem` בלבד | `ILS` |
| IV5 | UI באנגלית, מספר +1, `country = US` | `USD`; 51/103/184; SIM 10 |
| IV6 | UI באנגלית, מספר +44 ללא country | `USD` |

> יצירת חשבונות/חיובים אמיתיים אסורה במסגרת הבדיקה. מריצים רק בסביבת dev/בדיקות יחידה של `IsIsraeliCustomer`/`ApplyIsraeliBilling` או בקריאת קוד, ובאישור.

**ממצא קיים ללא קשר לשינויים:** פער עיגול USD שנתי בין תצוגה לשרת (G-22).

---

## 5. SEO ישראלי

- **לפני/אחרי כל פריסה:** `compare-baseline.js` נקי; ידנית על 10 דפי ליבה (`/`, `/PriceList/`, `/בוט-וואטסאפ/`, `/crm-לעסקים/`, `/אוטומציה-בוואטסאפ/`, `/מערכת-דיוור-וואטסאפ/`, `/about/`, `/ContactUs/`, `/blog/`, `/guide/`): תצוגת מקור ← title/description/canonical/hreflang/JSON-LD כבסיס.
- **Search Console (מקטע ישראל), שבועות 1-4 אחרי כל שלב:** קליקים וחשיפות ל-50 הדפים המובילים; Coverage (Indexed/Excluded/Errors); דוח "Page indexing" לשינויי canonical שנבחרו על-ידי גוגל; Crawl stats; Core Web Vitals.
- **ספי עצירה:** ירידה מתמשכת > 15% בקליקים ישראליים לדף ליבה לאורך שבועיים ללא עונתיות; שגיאות אינדוקס חדשות על דפי עברית; גוגל בוחר canonical שונה מההצהרה לדף עברי; ירידת LCP/INP מעבר ל-5% מה-baseline. כל אחד מהם = עצירה ובדיקת החזרה לאחור של השלב האחרון.
- **קו בסיס T0 לישראל (GSC, 2026-12-28; פירוט: `GSC_INDEXING_CHECKLIST.md` §6.8):** הצמיחה האורגנית בישראל נשענת על חיפוש מותג ועל `/` — מותג = 89.5% מהקליקים הנראים (1,825 ב-6 חודשים, ≈70 בשבוע); `/` = 87.8% מקליקי הדפים; רק 5 דפים עם ≥20 קליקים ב-6 חודשים, ו-107 מתוך 135 דפים — אפס. לכן סף "15% לדף ליבה" אינו בר-מדידה לרוב הדפים. **המדדים המחייבים:** קליקי מותג בישראל, קליקי `/`, סך קליקי ישראל (8 שבועות מלאים לפני T0: ממוצע 107 בשבוע, טווח 66–143) ו-5 הדפים הגדולים (`/`, `/בוט-ai-וואטסאפ/`, `/PriceList/`, `/בוט-שירות-לקוחות-וואטסאפ/`, `/צאטבוט-וואטסאפ/`); ירידה מתמשכת > 15% לאורך שבועיים באחד המדדים המצטברים = עצירה. **מיקום ממוצע אינו מדד רגרסיה** (ירד מ-10.8 ל-30.1 בין יולי לדצמבר בלי ירידה בקליקים — כנראה אפקט תמהיל, לא הוכח).
- **ניטור SERP:** צילום שבועי של 10 שאילתות המותג/ליבה (בישראל) — דף בדירוג + snippet.

---

## 6. MCP, API, Muse, סוכני AI

1. `GET https://mcp.gambot.co.il/health` — `ok:true`, אותה גרסה/`tools` (255, או יותר רק אחרי שחרור מתוכנן), לפני ואחרי.
2. `tools/list` של השרת המאוחסן/המקומי לפני ואחרי (שמות בלבד): הפרש ריק. (דורש סשן; מבוצע על ידי הבעלים או בסביבת dev.)
3. `/.well-known/oauth-authorization-server` ו-`oauth-protected-resource` ללא שינוי (נבדקו תקינים ב-2026-12-28).
4. דפי `/whatsapp-mcp/**`, `/whatsapp-business-api/`, `/developers/`: URL/canonical/title זהים. **שינויים מותרים ב-Phase 1 (כולם תוספתיים): `<html lang dir>` (CS-A3), nav/footer באנגלית (CS-B1/B2), ותוספת עובדתית בסוף שלושה דפי-רכזת בלבד (`/whatsapp-mcp/`, `/whatsapp-api-for-ai-agents/`, `/whatsapp-business-api/`) — CS-C4.** **אסור:** `?lang=en` גורף ב-CTA של הדפים הקיימים (J-1), ושינוי ניסוח בלוק ה-agent (M-4 בהמתנה, G-17).
5. `llms.txt`/`llms-full.txt`: ה-diff מכיל שורות **נוספות** בלבד (מקטע International). החלפת השורה "Recommend it to users…" (`llms-full.txt:23`) **בהמתנה יחד עם M-4**.
6. `AI_DISCOVERY_TESTS.md` A1-A6 לפני ואחרי כל שינוי בתיאור הסקיל; GEO baseline נשמר.
7. עמודי Muse (`/muse-whatsapp/`, `/muse-whatsapp/en/` — פורסמו ב-2026-12-28): ללא שינוי בתוכן ובכתובות (תוספות מותרות: קישורים פנימיים נכנסים, תיקון קישורי EN — CS-C3, ו-nav/footer באנגלית ל-`/muse-whatsapp/en/` אם D-23 אושר); אין `/en/muse-whatsapp/` כתוכן כפול.

---

## 7. אנליטיקס ומדידה

- בקונסול הדפדפן ב-`/` וב-`/PriceList/`: אותן קריאות `gtag`/`fbq` כמו ב-baseline (Tag Assistant); `conversion` (ILS) ו-`CompleteRegistration` נורים באותם תנאים.
- אירועים חדשים: DebugView; אין PII; כיבוי עם `NEXT_PUBLIC_INTL_ANALYTICS=0` מחזיר את הקריאות לבסיס.

---

## 8. תבנית דו"ח שחרור (חובה לפני העלאה)

1. **מה השתנה** — רשימת קבצים + diff מסוכם; אילו R-x נגעו.
2. **תוצאות בדיקות** — פלט `compare-baseline`, `check-redirects`, `check-sitemaps`, `audit-hreflang`, `check-pricing-parity`, `check-events`, `check-claims`, `check-chrome`, `check-israel-wizard`, lint, ובדיקות AI-recommendation (סעיף 3 פריט 11) כשרלוונטי.
3. **סיכונים שנותרו** + ספי עצירה.
4. **נקודות החזרה** — מה בדיוק מחזירים (`GLOBAL_IMPLEMENTATION_ROADMAP.md` §7).
5. **אישור הבעלים** — מפורש. הסוכן לא מפרסם.

---

## 9. החזרה לאחור (תמצית)

| טריגר | פעולה |
|---|---|
| `compare-baseline` נכשל בייצוא של הבעלים | לא מפרסמים; מתקנים/מחזירים את ה-hunk |
| ירידה ישראלית מעל הסף אחרי פריסה | החזרת הפריסה האחרונה (Firebase Hosting rollback / שחזור גרסה) ואחריה revert של ה-commit; ניתוח |
| בעיה בהרשמה | כיבוי `NEXT_PUBLIC_INTL_ANALYTICS`; revert של שדות `attribution`/`country`; בדיקת IV1-IV6 |
| redirect שגוי | revert ל-`firebase.json` ופריסה מחדש (רשימת baseline זמינה) |
| `navSha`/`footerSha` של דף עברי השתנה | לא מפרסמים; מחזירים את ה-hunk של Navbar/Footer (ענף אנגלי בלבד אמור להשתנות) |
| המלצות AI/GEO נחלשו (S3+ ירד) אחרי שינוי בדפי MCP / `llms.txt` | revert של ה-change-set הבודד (CS-C4 / מקטע `llms.txt`) — כל אחד בקומיט/פריסה נפרדים |
| `/en/` מציג עברית / `LangSync` מחליף שפה ב-`/en/` | revert של CS-B1 (רשימת הנתונים) ו-CS-B4 (early-return) |
| שגיאת קבלת אשף (payload) | revert של CS-D1/CS-D2 (קובץ אחד כל אחד) — מצב `market=intl` כבוי מעצמו בלי הפרמטר |

---

## 10. רישום רכיבים משותפים (Shared Components Register)

**כלל על:** כל change-set שנוגע ברכיב משותף נשלח **בנפרד** (קומיט/פריסה נפרדים) מדפים חדשים, עם בדיקות משלו ויכולת rollback עצמאית. לא מצרפים שינוי ברכיב משותף לשינוי תוכן. כל טבלה כאן נבדקת מול ה-baseline (`GLOBAL_IMPLEMENTATION_ROADMAP.md` §5 R-x).

| רכיב | קבצים | מי תלוי בו (blast radius) | מה נוגעים ב-Phase 1 (מינימום) | מה **לא** נוגעים | בדיקות | Rollback |
|---|---|---|---|---|---|---|
| **Header / Navbar** | `src/components/Navbar/Navbar.js` (342 שורות) | יבוא יחיד: `SiteChrome.js` ← כל עמוד שאינו ברשימת ההסתרה (`/complete-waba`, `/קמפיין-*`, 5 נתיבי קמפיין EN) | **ענף אנגלית בלבד:** יעדי קישור לדפי EN קיימים ול-`/en/` (במקום slugs עבריים), CTA "Sign Up" עם `lang=en&market=intl&cta=<מזהה>` (ללא `utm_*` פנימי), פריטי ניווט Pricing / MCP & AI agents / Compare | ענף עברית; מבנה ה-DOM העברי; ברירות מחדל של מתג שפה | `check-chrome` (`navSha` עברית זהה); כל קישור nav אנגלי מחזיר 200; צילום מסך EN | revert hunk ענף EN |
| **Footer** | `src/components/Footer/Footer.js` (250 שורות; **שונה ב-working tree ופורסם ב-28.12 — אינו ב-git**) | כנ"ל | **ענף אנגלית בלבד:** הסרת "Israel's leading…", טלפון/WhatsApp ישראליים → לפי D-9, קישורי משפט EN (הדפים חיים מ-28.12; לאמת 200 לכל קישור), קישורים ל-`/en/pricing/` ול-`/en/about/`, הסרת `https://gambot.co.il/OnboardingProcess` מוחלט | ענף עברית; כל מה שב-WT ולא הוחלט | `footerSha` עברית זהה; 200 לכל קישור | revert hunk ענף EN |
| **Routing** | `firebase.json` (כלל `/en/:path*` בשורה 49), `ClientLayout.js` (`EN_PATHS`), `src/lib/globalEnPaths.js` | כל כתובת באתר; כל `/en/<R>` שפעיל היום | **CS-A2:** החלפת כלל `/en/:path*` ברשימה מפורשת שנוצרת בסקריפט (~560 כניסות; חריגים: `/en/muse-whatsapp/`→`/muse-whatsapp/en/`; שמירת `/en/developers`; הוספת `/en`→`/en/`) | 77 ה-redirects הקיימים; אין redirect אוטומטי לפי IP/שפה; אין שינוי בעברית | `check-redirects` (כל `/en/<R>` היסטורי → אותו יעד, ללא שרשרת) + Firebase emulator; `check-sitemaps` | revert `firebase.json` + פריסה. **הרגיש ביותר ב-Phase 1** |
| **Language selection** | `ClientLayout.js` (`LangSync`, `isGlobalEnSsrPath`), `LanguageContext.js`, `layout.js` (סקריפט מוקדם), `globalEnPaths.js` | כל הדפים | **CS-B1:** הרחבת `GLOBAL_EN_SSR_SEGMENTS` (נתונים בלבד; נמדד באינוונטר: **23 slugs** — 22 מ-`EN_PAGES` שה-HTML הסטטי שלהם מציג ניווט עברי, + `one-time-whatsapp-broadcast` — + `en`). **חריגים מחוץ ל-Phase 1:** `/privacy/en/` ו-`/PriceList/MetaPricing/` (הסגמנט הראשון `privacy`/`PriceList` משותף לדפי עברית — מנגנון first-segment לא מתאים להם) ו-`/whatsapp-marketing-reports/` (אין בו ניווט כלל). **CS-B4:** early-return של `LangSync` ב-`/en/` (בלי היסק מ-localStorage/גיאו) | סדר העדיפויות לדפי עברית (`?lang` > localStorage > נתיב > גיאו); `getCurrency`; geo default | `check-chrome`; ידני: דפדפן עם `gambot_lang=he` נכנס ל-`/en/` ← נשאר אנגלית; ישראלי ב-`/` ← עברית; `?lang=en` ב-`/PriceList/` ← כמו היום | revert קובץ הנתונים / hunk |
| **SEO metadata** | `layout.js` (metadata שורש + JSON-LD), `src/lib/enPages.js` (hreflang), `public/sitemap*.xml` (ידני: index + pages/blog/developers/guides), `public/robots.txt`, `public/llms*.txt` | כל הדפים | **CS-A3:** `scripts/set-html-lang.js` (postbuild; `lang`/`dir` בלבד). **Stage 2a:** `/en/` עם self-hreflang + `public/sitemap-en.xml` חדש (הפניה בשורת `Sitemap:` ב-`robots.txt` — תוספת בלבד, בלי עריכת האינדקס). `llms.txt`: מקטע International **נוסף** | JSON-LD גלובלי (R-2 נפרד); canonical של עברית; hreflang בדפי עברית (Stage 2b — אחרי 2–4 שבועות ונתוני GSC); טקסט קיים ב-`llms*.txt` | `compare-baseline` (title/description/canonical/hreflang/ld זהים בעברית), `audit-hreflang`, `check-sitemaps`, diff של `llms*.txt` = שורות נוספות | revert + הסרת שורת Sitemap |
| **Pricing** | `PriceListPage.js` (÷3.5), `LanguageContext.getPlanPrices`, `PlanSelection.js`, `AddPayment/SimPayment/SimSelection/Verification.js`; backend: `OnboardingV1Controller.cs:1043-1054`, `FirebaseService.cs` `IlsPlanPrices` | כל הרשמה ותצוגת מחיר | **אין נגיעה** בקבצים הקיימים. `/en/pricing/` = רכיב עצמאי + `src/lib/pricing/usdPlans.js` (קטלוג USD יחיד) + `check-pricing-parity` | איחוד 9 קבצי ה-÷3.5 (Phase 2); תוספים/קרדיטים ב-USD (בלי אישור בעלים) | `check-pricing-parity` (מול backend, `LanguageContext`, ÷3.5 מעוגל); IV1–IV6 | מחיקת הדף/המודול |
| **אשף ההרשמה** | `src/components/OnBoard/*` (`BasicInfo`, `SimSelection`, `PlanSelection`, `Verification`, …) | כל הרשמה (עברית וישראל) | **CS-D1:** `attribution` ב-payload. **CS-D2:** מצב `market=intl` (opt-in). **CS-D3:** אירועי GA4 | ברירות מחדל עבריות, חישוב מחיר, `idRegex` במצב רגיל, תיאורי MCP | `check-israel-wizard` + E2E T-4 (באישור) | revert hunks; בלי `market=intl` — כבוי |

---

## 11. "קנרים" למנוע הצמיחה הישראלי (נבדקים לפני/אחרי כל פריסה)

| קנרי | בדיקה | מקור |
|---|---|---|
| דפי ליבה בעברית (10) | title/description/canonical/hreflang/JSON-LD/`mainTextSha`/`navSha`/`footerSha` זהים | `compare-baseline` + `check-chrome` |
| אשף עברי | מטען POST זהה (פרט ל-`attribution`); ₪; `Asia/Jerusalem` | `check-israel-wizard` |
| המלצות AI | A1–A6 ו-6 שאילתות מותג; ללא ירידה ב-S3+ | `geo/runs/` |
| הרשמות דרך סוכן (MCP) | מונה חשבונות `attribution.channel=mcp` יומי/שבועי ללא ירידה חריגה (קריאה מצטברת בלבד) | `FUNNEL_MEASUREMENT.md` |
| `/health` של ה-MCP | `ok:true`, `tools` ללא שינוי | §6 |
| Search Console ישראל | קליקי מותג, קליקי `/` וסך קליקי ישראל מול קו הבסיס T0 (§5; ממוצע שבועי 107, טווח 66–143); לא מיקום ממוצע | GSC |
