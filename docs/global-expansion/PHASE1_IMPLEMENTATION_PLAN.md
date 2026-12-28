# PHASE1_IMPLEMENTATION_PLAN — תוכנית מימוש מפורטת ל-Phase 1 ("ליבת השקה")

**סטטוס:** תוכנית לאישור. **לא מומש דבר** — לא שונה קוד באף ריפו, לא בוצע build, commit או deploy. כל ההפקה והפרסום נעשים על ידי הבעלים לאחר אישור. מסמך זה מפרט את Phase 1 בלבד; מסמכי המקור: `GLOBAL_IMPLEMENTATION_ROADMAP.md` (מזהי change-set, סיכונים R-x, בדיקות A1–A30), `ISRAEL_REGRESSION_CHECKLIST.md`, `INTERNATIONAL_SIGNUP_JOURNEY.md`, `GSC_INDEXING_CHECKLIST.md`, `MCP_GEO_DISTRIBUTION_PLAN.md`.

**היעד:** להתחיל לייצר הרשמות בינלאומיות מהר — דרך שני מסלולים במקביל: (א) בעלי עסקים באתר (`/en/` → אשף), (ב) סוכני AI (MCP/REST, כבר גלובלי) — תוך שמירה מרבית על מנוע הצמיחה הישראלי: אף דף עברי, מחיר ישראלי, מנגנון הרשמת סוכנים או תיאור כלי MCP לא משתנים.

---

## 1. תמצית

| נושא | פירוט |
|---|---|
| היקף | 18 change-sets ב-4 Waves: **A** יסודות ורשת ביטחון (4, ועוד CS-A5 מותנה ב-D-24) · **B** דלת כניסה באנגלית (6) · **C** תוכן המרה (4) · **D** מסע הרשמה, מדידה והפצה (4) |
| תוצר ראשי | `/en/` (בית, מיצוב כפול), `/en/pricing/` (USD בלבד), `/en/about/`, `/en/contact/`, `/en/whatsapp-coexistence/`, `/en/compare/wati-alternative/`; ניווט ו-Footer אנגליים; `lang`/`dir` נכונים ב-HTML של דפי האנגלית; Muse (פורסם ע"י הבעלים ב-2026-12-28 — נשארות השלמות QA); תוספת עובדתית לדפי MCP; מסלול הרשמה בינלאומי באשף (opt-in); אירועי משפך ו-`attribution`; מנגנון GEO קבוע; רישומי הפצה |
| מאמץ (הערכה גסה, ימי מהנדס) | A 3–4 · B 6–8 · C 5–7 · D 4–6 — בסך הכול כ-20–25 ימים, בנוסף לזמני אישור, אימותים חיצוניים ו-E2E |
| פריסות | 5 פריסות (REL-1…REL-5, §4) — ההשקה של `/en/` היא **הפריסה השלישית**; כל פריסה מורכבת מ-commit-ים נפרדים וניתנת להחזרה לכל change-set בנפרד; בלי "פריסה גדולה אחת" |
| מה לא משתנה | כל דף עברי; `PriceListPage.js` ומחירון ישראל; `ApplyIsraeliBilling`/`IsIsraeliCustomer`/`ApplyServerPricing`; שמות/תיאורי כלי MCP; הרשמת סוכנים; 8 סגמנטי ה-MCP/API ב-nav; `layout.js` (JSON-LD/metadata גלובליים); CTA בדפי EN קיימים; ה-backend בכלל |
| מה נדרש ממך | אישור התוכנית · החלטה על ה-working tree (P-0) · ייצוא GSC (P-1) · הרצת GEO T0 (P-2) · החלטות D-2, D-3, D-9, D-14, D-19, D-20, D-21, D-22, D-23, D-24 (§3) · אימותים חיצוניים V-1..V-3 לפני **קידום פעיל** · אישור E2E · בנייה ופרסום |

---

## 2. כללי עבודה — מי עושה מה

| שלב | אני | הבעלים |
|---|---|---|
| כתיבה | עריכת קבצים ב-working tree בלבד | — |
| אימות מקומי | `npx eslint` על הקבצים שנגעתי בהם + בדיקות **Tier-1** (מקור בלבד, שניות): `check-redirects`, `check-pricing-parity`, `check-events`, `check-claims`, `check-israel-wizard` | — |
| בנייה | **לא** מריץ `next build` / `npm run build` (הנחיה קבועה) | בונה את האתר |
| בדיקות Tier-2 | מנתח את הדו"ח | מריץ פקודה אחת אחרי הבנייה: `node scripts/regression/run-all.js --out out` (בדיקות על `out/`: `compare-baseline`, `check-chrome`, `check-sitemaps`, `audit-hreflang`) |
| דו"ח שחרור | מכין לפי `ISRAEL_REGRESSION_CHECKLIST.md` §8 (diff, תוצאות, סיכונים) | מאשר |
| commit / push / deploy | **לא עושה** | עושה; מומלץ commit נפרד לכל change-set (מאפשר revert בודד) |

**הערה תפעולית:** לריפו אין מסגרת בדיקות (ב-`package.json` יש רק `eslint`), ולכן כל הבדיקות הן סקריפטי Node ללא תלויות חדשות (`scripts/regression/`). הבנייה מכילה את כל ה-working tree. **מצב ב-2026-12-28 (מעודכן אחרי הפרסום של 07:43 שעון ישראל):** הבעלים בנה ופרסם את ה-working tree הקיים (05:43 GMT; ה-`out/` זהה לאתר החי — נבדק ב-274 כתובות), כולל עמודי Muse, דפי המשפט באנגלית, שמות התוכניות ושינויי האשף/המחירון. **אבל ה-WT אינו ב-git:** `git status` מציג 65 רשומות (קבצים ששונו, 2 שנמחקו, נתיבים חדשים), ו-HEAD לא השתנה מאז 2026-12-23 (`191fa6e`). משמעות: ל-`revert` של Phase 1 אין "מצב קודם" ב-git לדברים שכבר חיים — לכן **P-0 נשאר חוסם** (בגרסה מצומצמת, ראו להלן).

---

## 3. תנאי קדם והחלטות (לפני כל קוד)

| ID | מה | ברירת מחדל מומלצת | חוסם |
|---|---|---|---|
| P-0 | **ה-working tree שכבר פורסם ב-2026-12-28 אינו ב-git** (הפרסום עצמו בוצע; נשאר הסיכון) | לבצע commit של ה-WT הנוכחי (או לבודד בענף) **לפני** CS-A1, כדי שיהיה בסיס rollback אמיתי ל-Phase 1; אחרי ה-commit — baseline v2 (CS-A1). **אם יש פרסום נוסף לפני כן — baseline חדש** (`baseline/README.md`). ה-baseline v1 הופק מחדש אחרי הפרסום ומתאר את מה שחי כרגע. בנוסף: `Footer.js`, שמות התוכניות (`planNames.js`) ושינויי אשף/מחירון חיים עכשיו — Phase 1 נבנה מעליהם | כל Wave B; baseline v2; יכולת rollback |
| P-1 | ייצוא GSC (X-1..X-4) + GA4 + Ads — baseline T0 | **התקבל חלקית (2026-12-28):** Performance (כל המדינות + ישראל; 6 חודשים), Page indexing (סיכום), Sitemaps, Links, CWV, HTTPS. **חסר:** ייצוא לפי מדינת יעד (UK/DE/IN/ZA/AE/SG/US) ל-16 חודשים, רשימות URL לפי סיבת אי-אינדוקס, URL Inspection, Crawl stats, Manual actions, Bing, GA4, Ads — פירוט ב-`GSC_INDEXING_CHECKLIST.md` §6 | מדידה; החלטות Phase 2 |
| P-2 | GEO T0 (48 שאלות) לפני פרסום Wave B | אני מכין את המנגנון (CS-A4); אתה ואני מריצים | REL-3 |
| P-3 | החלטות בעלים (שורות D למטה) | כברירת המחדל | לפי שורה |
| P-4 | אימותים חיצוניים V-1..V-3 (Tranzila: כרטיסים זרים/USD; רו"ח: מע"מ וחשבונית) | בדיקה מול Tranzila ורו"ח | **קידום פעיל** (קמפיינים, רישומים) — לא בנייה/פרסום |
| P-5 | אישור E2E: ארגוני בדיקה, מספרים, כרטיס בדיקה | `INTERNATIONAL_SIGNUP_JOURNEY.md` §7 (T-1..T-4 ב-Phase 1) | CS-D2 |

| ID | החלטה | ברירת מחדל מומלצת | חוסם |
|---|---|---|---|
| D-2 | הסרת "#1", "GDPR compliant", "99.9%", "100% Israeli" | **בדפים חדשים בלבד** ב-Phase 1; עברית ודפי EN קיימים ללא שינוי | תוכן הדפים החדשים |
| D-3 (שאריות) | מס/מע"מ בדף המחירון; פריטי שירות שקיימים רק ב-₪ | בדף: "Prices in USD" ללא הצהרת מס עד V-3; פריטי ₪ לא מוצגים | CS-B5 |
| D-9 | ערוץ מכירות/תמיכה בינלאומי | טופס + כתובת אימייל שתספק; ללא מספר טלפון מקומי בטקסט ב-nav/footer/דפים. **ה-widget הגלובלי (`GambotWhatsAppWidget.js`) נשאר ללא שינוי קוד:** הוא כבר דו-לשוני (`COPY.en`, שפה מ-`useLanguage`), לא מציג מספר בטקסט, ונפתח לשיחת WhatsApp עם מספר Gambot (dogfooding). כדי להסתיר אותו ב-`/en/**` צריך שורה אחת ב-`HIDE_ON` — change-set נפרד, רק אם תבחר כך | CS-B2, B6 |
| D-14 | נוסח Coexistence | רק מדינות שאומתו מול Meta, עם "Last verified"; UAE/Singapore לא מוזכרות עד אימות | CS-C1 |
| D-19 | מצב `market=intl` באשף ב-Phase 1 | כן — אחרי D1/D3, אחרי E2E (T-3, T-4); opt-in בלבד | CS-D2 |
| D-20 | נוסח "מספר כלים" | "250+ tools" (או 255 עם תאריך) בכל המקורות בבת אחת | CS-C4, D4 |
| D-21 | JSON-LD/metadata גלובלי | Phase 2 | — |
| D-22 | CTA: `lang=en&market=intl&cta=<מזהה>` ללא `utm_*` פנימי; דפי EN קיימים ללא שינוי | לאשר | CS-B2, B3 |
| D-23 | (חדש, אחרי הפרסום של 28.12) להרחיב את nav/footer/`lang`/`dir` האנגליים (REL-2) גם ל-5 דפי `…/en/` שחולקים סגמנט ראשון עם העברית: `/muse-whatsapp/en/`, `/TermOfUse/en/`, `/TermOfPayments/en/`, `/one-time-broadcast-terms/en/`, `/privacy/en/` | **כן ל-`/muse-whatsapp/en/`** (דף נחיתה בינלאומי); דפי המשפט — כן רק אם הסקירה המשפטית (D-5) מאשרת שהמעטפת האנגלית אינה משנה את הנוסח; אחרת נשארים | CS-B1, B2 (מוסיף שורה אחת לכלל) |
| D-24 | (חדש, אחרי ייצוא ה-GSC של 28.12) **היגיינת sitemap (G-15) כ-CS-A5 ב-REL-1** במקום Phase 2: `public/sitemap-guides.xml` — סלאש סופי ל-13 כתובות מדריכים (כיום עונות 200 כעותק כפול עם canonical עם סלאש; ל-13 מ-14 המדריכים אפס חשיפות ב-6 חודשים); `public/video-sitemap.xml` — אותו תיקון סלאש ל-9 כתובות מדריכים (שורות 9–177) ותיקון שורה 202 (slug ישן של פוסט 38, 404 חי) ← ה-slug הנוכחי מ-`sitemap-blog.xml`. **רק קובצי sitemap, בלי נגיעה בדפים**; בדיקה: `check-sitemaps` (כל `<loc>` עונה 200 בלי redirect עם canonical עצמי; ההבדל מול baseline = בדיוק 14 כתובות ייחודיות, 23 שורות בשני הקבצים); החזרה: revert הקבצים; סיכון אפסי לדפי עברית. הקשר הסיבתי לאי-החשיפה **לא הוכח** (`GSC_INDEXING_CHECKLIST.md` §6.10 F-5) | **כן, ב-REL-1** — אם לא אושר, נשאר ב-Phase 2 | CS-A5 (חדש) |

---

## 4. תוכנית פריסות (REL) וסדר

כל REL = build אחד + פריסה אחת של הבעלים, מ-commit-ים נקיים של ה-change-sets בלבד. כל REL מסתיים בבדיקת קנרים ישראליים (`ISRAEL_REGRESSION_CHECKLIST.md` §11) ובדו"ח שחרור.

| REL | תוכן | שינוי גלוי למשתמש | שער (חובה לפני העלאה) | החזרה |
|---|---|---|---|---|
| REL-0 | P-0: commit של ה-working tree שכבר חי (בסיס rollback) + baseline v2 | לפי העבודות הקיימות | `compare-baseline` מול v1 (שהופק אחרי הפרסום של 2026-12-28) מסביר כל הבדל | — |
| REL-1 | **יסודות + מדידה לפני תנועה:** CS-A1, A2, A4 (כלים, מסמכי GEO, רשימת redirects מפורשת) + CS-A5 (תיקוני sitemap — **בכפוף ל-D-24**) + CS-D1, D3 (`attribution` + אירועי GA4) | **אין לגולש:** redirects זהים בדיוק; שדה `attribution` נוסף ל-payload ההרשמה באתר (גם הישראלי — השרת כבר מקבל ומנקה); אירועי GA4 חדשים בכפוף ל-consent | `check-redirects`: אפס הבדלים ל-287 מסלולים + emulator; `check-israel-wizard`; IV1–IV6; A6, A7, A9, A11, A13, A24; `check-sitemaps` (Tier-2, אם A5) | revert commit בודד; `NEXT_PUBLIC_INTL_ANALYTICS=0`; Hosting rollback |
| REL-2 | **תיקון Nav/Footer לדפי האנגלית הקיימים:** CS-A3, B1, B2, B4 (`lang`/`dir` נכונים, nav/footer באנגלית ל-23 דפי alias, `LangSync` ל-`en`) | דפי ה-alias האנגליים מקבלים ניווט, Footer ו-`<html lang="en" dir="ltr">` באנגלית; דפי עברית זהים; 8 דפי ה-MCP/API זהים | `check-chrome`, `compare-baseline` (עברית זהה), A2 (דפי alias), A8, A21–A23, A29 | revert `SiteChrome.js` / שורת `postbuild` / קובץ נתונים |
| REL-3 | **השקת `/en/`** — אחרי GEO T0: CS-B3, B5, B6 (`/en/`, `/en/pricing/`, `/en/about/`, `/en/contact/`, `sitemap-en.xml`, שורת `Sitemap:`; פתיחת `/en/` בכללי redirect; הפעלת קישורי nav/footer לדפים החדשים) | חדש: דלת כניסה באנגלית עם מיצוב כפול | A1, A3–A5, A10, A14–A18, A20, A26; GEO T0 נשמר | הסרת `src/app/en/**` + החזרת כלל redirect; Hosting rollback |
| REL-4 | **תוכן המרה:** CS-C1, C2, C3, C4 (Coexistence, WATI, Muse, תוספת MCP + `llms.txt`) | דפים חדשים + תוספת עובדתית בסוף דפי רכזת | A16, A17, A19, A20, A28, A30; A1–A6 לפני/אחרי C4 | revert קובץ/דף בודד |
| REL-5 | **מסע הרשמה בינלאומי:** CS-D2 (מצב `market=intl`) — אחרי E2E ו-D-19 | חדש: אשף בינלאומי (רק עם `?market=intl`) | T-3/T-4, A12, A24, A25 | revert hunks; בלי פרמטר כבוי |
| מקביל | CS-D4 (פעולות הפצה — בעלים) | רישומים חיצוניים | בדיקה ציבורית של הרישום | חזרה לגרסה קודמת ברישום |

**אפשרות להאצה:** REL-1 ו-REL-2 עצמאיים ובעלי שערים שונים; אם כל השערים ירוקים אפשר לפרוס אותם יחד (ה-commit-ים נשארים נפרדים), וההשקה הופכת לפריסה שנייה. לא מאחדים את REL-3 עם הקודמים — ההשקה מחכה ל-GEO T0.

**תלויות בין change-sets:**

| CS | תלוי ב- | הערה |
|---|---|---|
| A1 | P-0 (ל-baseline v2) | הכלי שמאמת את כל השאר |
| A2 | A1 (`check-redirects`) | בלי שינוי התנהגות |
| A3 | A1 | ה-postbuild קורא את הרישומים הקיימים |
| A4 | — | מסמכים/כלים; ההרצה (T0) לפני REL-3 |
| A5 | D-24 | קובצי sitemap בלבד; בלי תלות בשאר ה-change-sets; `check-sitemaps` מ-A1 |
| D1 | D-18 | שדה אחד; **לפני ההשקה** כדי שהרשמות מ-`/en/` יישאו מקור |
| D3 | — | `trackFunnel` + אירועי אשף; דגל כיבוי; **לפני B2** (הרכיבים החדשים קוראים ל-`trackFunnel`) |
| B1 | A1, A3 | נתונים בלבד; פריסה יחד עם B2 |
| B2 | A1, B1, D3, D-9, D-22 | קישורים לפי דגלי live ב-`navEn.data.js` — רק לדפים שקיימים ב-`out/` בעת הפריסה |
| B4 | B2 | לפני B3 (נפרס יחד עם B1/B2) |
| B3 | A2, B1, B2, B4, D1, D3 | כולל hunk ב-`firebase.json` והפעלת דגלי live |
| B5 | D-3, P-0 | קטלוג USD; אין נגיעה ב-`PriceListPage.js` |
| B6 | D-9 | `sitemap-en.xml` + שורת `Sitemap:` |
| C1 | V-4, D-14 | עובדות מאומתות בלבד |
| C2 | גיליון עובדות, בדיקה משפטית (D-5) | **תנאי לפרסום, לא לבנייה** |
| C3 | P-0 | **הפרסום בוצע** (2026-12-28 05:43 GMT); נשארות השלמות QA בלבד |
| C4 | GEO T0, A1–A6 לפני | תוספת בלבד |
| D2 | D1, D3, D-19, P-5 (E2E) | opt-in |
| D4 | D-12 (אישור לכל פעולה חיצונית), D-20 | בעלים |

---

## 5. פירוט ה-change-sets

בכל סעיף: קבצים (חדש / משתנה), מה בדיוק משתנה, בדיקות, סיכון (R-x ב-`GLOBAL_IMPLEMENTATION_ROADMAP.md` §6), החזרה, מאמץ גס. "לא נוגעים" = רשימה מפורשת של קבצים משותפים שנשארים בדיוק כפי שהם.

### Wave A — יסודות ורשת ביטחון

#### CS-A1 — חבילת רגרסיה + baseline v2 (כלים בלבד, ללא שינוי באתר)
- **חדש:** `scripts/regression/run-all.js`, `compare-baseline.js`, `check-redirects.js`, `check-sitemaps.js`, `check-pricing-parity.js`, `check-events.js`, `check-claims.js`, `check-chrome.js`, `check-israel-wizard.js`, `scripts/regression/lib/*.js`, `scripts/audit-hreflang.js`; ב-`docs/global-expansion/baseline/`: `pages-baseline-v2-<תאריך>.json` (עם `htmlLang`, `htmlDir`, `navSha`, `footerSha`, `chromeSha`), `wizard-payload-keys.json`, `backend-pricing-snapshot.json`.
- **משתנה:** אין קובץ קיים (סקריפטי Phase 0 מועתקים ומקבלים פרמטרים).
- **Tier-1 (מקור):** `check-redirects` (מדמה את התאמת Firebase לכל מסלול), `check-pricing-parity` (קטלוג USD מול `backend-pricing-snapshot.json`; אופציונלית `--backend <נתיב>` לקריאת הטבלה ב-`OnboardingV1Controller.cs:1043-1054` כשהריפו המקומי זמין), `check-events`, `check-claims`, `check-israel-wizard`. **Tier-2 (דורש `out/`):** `compare-baseline`, `check-chrome`, `check-sitemaps`, `audit-hreflang`.
- **בדיקה עצמית:** הרצה על `out/` הנוכחי מול baseline v2 — אפס הבדלים.
- סיכון: אין (תיקיית `scripts/` אינה חלק מ-`out/`). החזרה: מחיקת התיקייה. מאמץ: ~1.5 ימים.

#### CS-A2 — רשימת redirects מפורשת במקום `/en/:path*` (Routing — משותף)
- **משתנה:** `firebase.json` — החלפת הכלל `/en/:path*` (שורה 49) ברשימה שנוצרת בסקריפט; כל שאר הכללים נשארים בדיוק כפי שהם, כולל `/en` ו-`/en/` → `/` ו-`/en/developers(/)` → `/developers/?lang=en`.
- **חדש:** `scripts/generate-legacy-en-redirects.js` (קורא את רשימת המסלולים מ-`out/`; מצב `--check` לאימות שהקובץ תואם), `scripts/new-en-pages.json` (מסלולי `/en/**` החדשים — ריק ב-REL-1).
- **התנהגות:** לכל מסלול קיים R: `/en/R` (עם ובלי סלאש סופי) → `/R` 301 (≈570 כניסות). **אפס הבדל ב-REL-1.**
- **בדיקות:** `check-redirects` — לכל 287 המסלולים התוצאה זהה ל-`baseline/firebase-redirects-baseline-2026-12-28.json`; אין שרשרת > 1; emulator: `firebase emulators:start --only hosting` (לאימות תחביר והתאמת כללים — **לא** פריסה).
- **למה זה הכרחי (תיעוד Firebase Hosting, נבדק 2026-12-28):** סדר ההכרעה הוא redirects → קבצים סטטיים → rewrites, והכלל הראשון שמתאים גובר. לכן הכלל `/en/:path*` הנוכחי חוסם כל דף `/en/**` חדש גם אם הקובץ קיים ב-`out/` (G-01). בתיעוד לא נמצאה מגבלה על מספר כללי ה-redirect (ה-emulator ישמש לאימות; כשל פריסה אינו הרסני — הגרסה החיה נשארת).
- סיכון R-4. החזרה: revert hunk + Hosting rollback. מאמץ: ~0.75 יום.

#### CS-A3 — `lang`/`dir` נכונים ב-HTML הגולמי (SEO metadata — משותף)
- **חדש:** `scripts/set-html-lang.js`. **משתנה:** `package.json` — `postbuild`: `node scripts/copy-shells.js && node scripts/set-html-lang.js`.
- **מה עושה:** אחרי הבנייה, בקובצי `out/**/index.html` שהסגמנט הראשון שלהם ברישום האנגלי (`GLOBAL_EN_SSR_SEGMENTS` + `EN_SLUGS` + `en`), מחליף `<html lang="he" dir="rtl"` ב-`lang="en" dir="ltr"`. דפי עברית אינם נוגעים. נכשל בבנייה אם הרישום ו-HTML לא תואמים.
- **בדיקות:** `check-chrome` — דפי עברית: `htmlLang`/`htmlDir` זהים לבסיס; דפי האנגלית: `en`/`ltr` (A2, A21). סיכון R-5. החזרה: הסרת השורה מ-`postbuild`. מאמץ: ~0.5 יום.
- **CS-A3b (אופציונלי, אחרי בדיקת AI):** החלת אותו תיקון על 38 דפי אשכול ה-MCP/API. נעשה רק אחרי A1–A6 לפני/אחרי.

#### CS-A4 — מנגנון GEO קבוע + הרצת T0 (מסמכים/כלים)
- **חדש:** `docs/global-expansion/geo/questions.json` (48 שאלות; 12 משימות-סוכן), `geo/protocol` (הוראות הרצה), `geo/runs/`, `baseline/tools/score_geo.js`, גיליון `exposure_ladder`.
- **מה נמדד:** משפך S0–S5; **RRR** = שיעור ההרצות שבהן הסוכן המליץ על Gambot בהקשר רלוונטי והוביל להרשמה וחיבור (S3+); שווקים UK, DE, IN, ZA, AE, SG; קצב T0 / T+14 / T+30 / T+60 / T+90 ואז חודשי (`MCP_GEO_DISTRIBUTION_PLAN.md` §7).
- **תנאי שער:** T0 מורץ ונשמר **לפני REL-3**. סיכון: אין. מאמץ: ~1 יום + הרצה משותפת.

#### CS-A5 — היגיינת sitemap (SEO metadata — **מותנה ב-D-24**; sitemap בלבד)
- **משתנה:** `public/sitemap-guides.xml` — 13 כתובות `/guide/<slug>` ← `/guide/<slug>/` (`/guide/` עצמה כבר עם סלאש); `public/video-sitemap.xml` — 9 כתובות מדריכים (שורות 9, 30, 51, 72, 93, 114, 135, 156, 177; אותן 9 הכתובות בלי סלאש) ← עם סלאש סופי, ושורה 202: `/blog/38/מדיניות-הספאם-של-מטא-ציון-איכות-חשבון-חסימות-והתאוששות/` ← `/blog/38/מדיניות-הספאם-של-מטא-ציון-איכות-חסימות-ואיך-להישאר-ירוק/` (ה-slug הנוכחי, כפי שב-`sitemap-blog.xml`). בסך הכול 23 שורות `<loc>` בשני קבצים (14 כתובות ייחודיות). **אין שינוי בשום דף, ב-`firebase.json` או ב-`robots.txt`.** (לא מוסיפים `trailingSlash` ל-`firebase.json` — זה שינוי רוחבי שנוגע בכל האתר הישראלי; ה-canonical כבר מאחד.)
- **ראיה (נבדקה חי 2026-12-28 + ייצוא GSC):** 13 כתובות המדריכים ב-sitemap (ו-9 מהן גם ב-`video-sitemap.xml`) עונות 200 בלי redirect ומצהירות canonical עם סלאש; ל-13 מ-14 המדריכים אפס חשיפות ב-6 חודשים; כתובת בלוג 38 ב-`video-sitemap.xml` עונה 404 (GSC מדווח 10 דפים ל-11 רשומות — התאמה, לא הוכחה); ב-GSC 7 כתובות "לא נמצא (404)" ו-6 "דף חלופי עם תג קנוני תקין". פירוט: `GSC_INDEXING_CHECKLIST.md` §6.9–6.10 (F-5).
- **בדיקות:** `check-sitemaps` (Tier-2): כל `<loc>` בכל קובצי ה-sitemap מתאים לקובץ ב-`out/` עם canonical עצמי; ההבדל מול `baseline/sitemap-urls-baseline-2026-12-28.json` = 14 כתובות ייחודיות שהוחלפו (13 הוספת סלאש + 1 תיקון slug; 23 שורות בשני הקבצים), אף כתובת תקינה לא נעלמת, וסך הכתובות הייחודיות 252 (253 פחות כתובת ה-404). אחרי הפריסה (בעלים): הגשה מחדש של `sitemap.xml` ב-GSC והסרת שלוש ההגשות הישנות.
- **סיכון:** אפסי לדפים; היחיד — שגיאת הקלדה ב-`<loc>` (נתפסת ב-`check-sitemaps`). **החזרה:** revert שני הקבצים. **מאמץ:** ~0.25 יום. **אין הבטחה לחשיפה** — הקשר הסיבתי לא הוכח; מדידה ב-T+14 / T+30 דרך URL Inspection של `/guide/create-account/`.

### Wave B — דלת כניסה באנגלית

#### CS-B1 — הרחבת סגמנטי SSR אנגליים (Language selection — משותף)
- **משתנה:** `src/lib/globalEnPaths.js` בלבד (נתונים): מוסיף `EN_ALIAS_SEGMENTS` (23 סגמנטים: `bot-whatsapp`, `one-time-whatsapp-broadcast`, `recurring-whatsapp-broadcast`, `whatsapp-ai-bot`, `whatsapp-ai-lead-bot`, `whatsapp-appointment-booking`, `whatsapp-automation-guide`, `whatsapp-automation`, `whatsapp-bot-builder`, `whatsapp-broadcast`, `whatsapp-business`, `whatsapp-campaigns`, `whatsapp-chatbot`, `whatsapp-customer-service-bot`, `whatsapp-invoices`, `whatsapp-landing-page-leads`, `whatsapp-lead-management`, `whatsapp-newsletter`, `whatsapp-sales-bot`, `whatsapp-shared-inbox`, `whatsapp-task-management`, `whatsapp-telephony`, `whatsapp-time-tracking`) + `en` לרשימת ה-SSR, ומייצא `isEnglishChromePath()`. **8 הסגמנטים הקיימים אינם משתנים.**
- **למה 23 ולא 29:** אחרי הפרסום של 2026-12-28 נמדדו 29 דפים עם תוכן אנגלי ו-nav עברי (היו 25 לפני הפרסום); שישה (`/privacy/en/`, `/PriceList/MetaPricing/` ו-4 שפורסמו ב-28.12: `/TermOfUse/en/`, `/TermOfPayments/en/`, `/one-time-broadcast-terms/en/`, `/muse-whatsapp/en/`) חולקים סגמנט ראשון עם דפי עברית — נשארים כפי שהם ב-Phase 1, אלא אם תאשר את **D-23** (הרחבה לדפי `…/en/`: כלל אחד נוסף ב-`isEnglishChromePath()` — "הסגמנט האחרון הוא `en`" — שמכסה 5 מתוך ה-6; `/PriceList/MetaPricing/` נשאר מחוץ).
- **השפעה:** `ClientLayout.js:145` (`defaultLanguage`) מרנדר SSR באנגלית לדפים אלה; `layout.js` מקבל את הרשימה לסקריפט המוקדם (אותו מנגנון קיים).
- **בדיקות:** A22 (אפס מילים עבריות ב-nav/footer/טופס בדפים), A23 (8 הסגמנטים זהים), A8. סיכון R-12 (הבהוב LTR→RTL למבקר שמסומן אצלו `he` — בדיקה ידנית). החזרה: revert הקובץ. מאמץ: ~0.25 יום.

#### CS-B2 — `NavbarEn` / `FooterEn` ובחירה לפי נתיב (Header/Footer — משותף)
- **חדש:** `src/components/Navbar/NavbarEn.js` (+ CSS), `src/components/Navbar/navEn.data.js` (רשימת פריטים עם דגל "קיים"), `src/components/Footer/FooterEn.js` (+ CSS).
- **משתנה:** `src/components/ClientLayout/SiteChrome.js` — `isEnglishChromePath(pathname) ? <NavbarEn/>…<FooterEn/> : <Navbar/>…<Footer/>` (ברירת מחדל = הרכיבים הקיימים). **לא נוגעים:** `Navbar.js`, `Footer.js` (כולל שינויי ה-WT בהם), ה-hide-list של דפי הקמפיין.
- **תוכן הניווט (מיצוב כפול):** Platform (פיצ'רים אנגליים קיימים) · For AI agents & developers (`/whatsapp-mcp/`, `/whatsapp-api-for-ai-agents/`, `/whatsapp-business-api/`, `/developers/?lang=en`) · Company · Legal (`/privacy/en/`; דפי משפט EN רק אחרי פרסום). קישורים לדפי `/en/**` החדשים נוספים **ב-REL שבו הדף עולה** — כך אין 404.
- **CTA:** `…/OnboardingProcess/?lang=en&market=intl&cta=<placement>_<page>` (D-22). `lang=en` הוא פרמטר קיים של האשף ו-`market=intl` **אינרטי עד REL-5** (CS-D2) — עד אז הלחיצה מתנהגת כמו כניסה אנגלית רגילה לאשף. כל CTA קורא ל-`trackFunnel('cta_click', …)` (קיים מ-REL-1). נוסח "Official Meta Partner" בלבד. ללא מספר טלפון ישראלי בטקסט (D-9); מתג שפה מנווט לדף המקביל לפי `EN_PAGES`.
- **דגלי live (`navEn.data.js`):** ב-REL-2 הלוגו/Home מצביע ל-`/` (הדף האנגלי היחיד הקיים כרגע), ופריטי Pricing/Company מוסתרים; ב-REL-3 הדגלים מופעלים (`/en/`, `/en/pricing/`, `/en/about/`, `/en/contact/`) באותו commit שיוצר את הדפים. `check-chrome` מכשיל בנייה אם קישור "live" לא קיים ב-`out/`.
- **ה-widget הגלובלי (`GambotWhatsAppWidget`):** ללא שינוי — כבר דו-לשוני (`COPY.en`) וה-`HIDE_ON` שלו מכסה רק דפי טפסים/מסמכים. QA ידני אחד: ב-`/en/` הוא מוצג בטקסט אנגלי ושיחת בדיקה באנגלית נענית (D-9).
- **בדיקות:** `check-chrome` (עברית: `navSha`/`footerSha` זהים; 23 הדפים: nav/footer אנגליים; כל קישור nav/footer מחזיר 200 ב-`out/`); `check-claims` על הרכיבים; צילומי מסך EN (ידני). A21–A23. סיכון R-7. החזרה: revert `SiteChrome.js`. מאמץ: ~2 ימים.

#### CS-B4 — `LangSync` ל-`/en/**` (Language selection — משותף)
- **משתנה:** `src/components/ClientLayout/ClientLayout.js` — שורה ראשונה ב-`LangSync`: אם הסגמנט הראשון `en` → `applyLang('en')` והחזרה (ה-URL גובר על `localStorage` והגיאו; בלי קריאות ל-3 ספקי ה-IP).
- **בדיקות ידניות (4 תרחישים):** מבקר ישראלי (timezone), מבקר עם `gambot_lang=he`, `?lang=he` ב-URL, ללא JS. בנוסף A14 (אין קריאות צד-שלישי לפני הסכמה ב-`/en/**`). סיכון R-6. החזרה: revert שורה. מאמץ: ~0.5 יום.

#### CS-B3 — `/en/` דף בית (מיצוב כפול)
- **חדש:** `src/app/en/page.js` (עם `export const metadata`: canonical עצמי `https://gambot.co.il/en/`, `alternates.languages` עצמי + x-default עצמי), `src/components/EnglishHome/*` (hero שני מסלולים: "For teams" ו-"For AI agents & developers", יכולות מרכזיות, איך מתחילים: 30 יום ניסיון, הרשמה בשני מסלולים, תמחור → `/en/pricing/`, FAQ גלוי אמיתי, JSON-LD ברמת דף).
- **חדש (מדידה):** `src/components/EnglishHome/EnPageView.js` — קורא ל-`trackFunnel('marketing_page_view', …)`; מותקן בכל דף `/en/**` חדש (B3, B5, B6, C1, C2). `PageViewTracker` המשותף (שמדווח `seo_page_view` בדפי MCP/מפתחים) **אינו משתנה**.
- **משתנה:** `firebase.json` — הסרת `/en/` → `/` והפיכת `/en` ל-`/en/` (301), עדכון `scripts/new-en-pages.json` והרצת ה-generator; `navEn.data.js` — הפעלת דגלי live. **לא נוגעים:** `layout.js`, `pageMeta.js`.
- **ניסוח:** הצעות ב-`GLOBAL_CONTENT_PLAN.md` §2.3; אין "#1/best/GDPR/99.9/100+"; "Official Meta Partner" בלבד; "30-day free trial" עם קישור למגבלות (`/api/v1/trial-limits`).
- **בדיקות:** A1 (200 וללא redirect), A3 (H1 יחיד ותשובה בפסקה ראשונה ב-HTML גולמי), A4, A5, A16, A17 (`check-claims`), A18 (CWV: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 במובייל); `/` העברי זהה (`compare-baseline`). סיכון R-16. החזרה: מחיקת `src/app/en/**` + החזרת הכלל. מאמץ: ~2 ימים.

#### CS-B5 — `/en/pricing/` (USD בלבד, מקור יחיד)
- **חדש:** `src/app/en/pricing/page.js`, `src/components/EnglishPricing/*`, `src/lib/pricing/usdPlans.js` — **העתקה אחת** של טבלת ה-backend (USD 51/103/184, SIM 10; שנתי = חודשי×0.8×12 + SIM×12) + `check-pricing-parity`.
- **לא נוגעים:** `PriceListPage.js`, `LanguageContext.js`, `PlanSelection.js`, `AddPayment.js`, `PlanOfferModal.js` (תשעת קובצי ₪/÷3.5 — איחוד הוא Phase 3).
- **תוכן:** ללא `₪`; שמות התוכניות לפי המחירון הפעיל (תלוי P-0); הערת "WhatsApp message fees are charged by Meta to your own Meta payment method" — לאמת מול `PaymentMethodsGuide.cs`; ללא הצהרת מס (D-3).
- **בדיקות:** A10, A17, `check-pricing-parity` (נכשל על סטייה מהטבלה או מ-÷3.5). סיכון: נמוך (חדש). החזרה: הסרת התיקייה. מאמץ: ~1.5 ימים.

#### CS-B6 — `/en/about/`, `/en/contact/`, `sitemap-en.xml`
- **חדש:** `src/app/en/about/page.js`, `src/app/en/contact/page.js` (+ רכיבים), `public/sitemap-en.xml`. **משתנה:** `public/robots.txt` — שורת `Sitemap: https://gambot.co.il/sitemap-en.xml` בלבד.
- **לא נוגעים:** `public/sitemap.xml` (האינדקס הקיים) ושאר קובצי ה-sitemap — כדי שדוח הכיסוי של GSC לאנגלית יהיה נפרד.
- **ניסוח:** About — "Founded in Israel, serving businesses worldwide" (באישור D-2), ללא טענות לא-מבוססות; Contact — טופס + אימייל (D-9), ללא טלפון ישראלי בטקסט.
- **בדיקות:** A15 (כל כתובת ב-sitemap: 200, index, canonical עצמי), A20, A26 (סולם C/P/I; הגשה ב-GSC — בעלים), `check-sitemaps`. סיכון R-8. החזרה: הסרת הקובץ והשורה. מאמץ: ~1 יום.

### Wave C — תוכן המרה

#### CS-C1 — `/en/whatsapp-coexistence/`
- **חדש:** `src/app/en/whatsapp-coexistence/page.js`, `src/lib/facts/coexistence.js` (נתוני זמינות עם `verifiedAt` ו-`source` לכל מדינה).
- **תנאי פרסום:** V-4 + D-14 (טבלה ב-`GLOBAL_CONTENT_PLAN.md` §2.4). שוק שלא אומת — לא מוזכר; UAE/Singapore לא מוזכרות עד אימות. כל עובדה עם תאריך אימות גלוי.
- **בדיקות:** A4, A5, A16, A17 (+ בדיקת אימות ידנית מול התיעוד של Meta ביום הפרסום). מאמץ: ~1.5 ימים + אימות.

#### CS-C2 — `/en/compare/wati-alternative/`
- **חדש:** `src/app/en/compare/wati-alternative/page.js`, `src/lib/comparisons/wati.js` (גיליון עובדות: נושא, ערך, URL מקור, תאריך אימות).
- **כללים:** עובדות בלבד; ל-WATI יש MCP רשמי — אין "היחיד עם MCP"; "Last verified" גלוי; בדיקה משפטית (D-5) לפני פרסום. **הדף נבנה גם לפני שהגיליון אושר, אך אינו מפורסם/נכנס ל-sitemap עד אישור.**
- **בדיקות:** A17 (`check-claims`), A4. מאמץ: ~2 ימים + אימות עובדות ובדיקה משפטית.

#### CS-C3 — עמודי Muse: **פורסמו ב-2026-12-28 (פעולת בעלים); נשאר QA והשלמות**
- **מצב נוכחי (נבדק חי + `out/`):** `/muse-whatsapp/` ו-`/muse-whatsapp/en/` עונים 200, `index, follow`, canonical עצמי, hreflang הדדי (he ↔ en, x-default → `/muse-whatsapp/en/`), נמצאים ב-`sitemap-pages.xml` וב-`video-sitemap.xml`. **ידוע:** `<html lang="he" dir="rtl">` ו-nav/footer בעברית גם בדף האנגלי (כמו שאר ה-EN החי; סגמנט ראשון משותף עם העברית — מחוץ ל-23 הסגמנטים של CS-B1; ראו החלטה D-23). עדיין **לא נמדדו ב-GSC** (פורסמו אחרי חלון הייצוא) — URL Inspection בייצוא הבא.
- **מה נשאר (תוספות QA בלבד):** (1) **תיקון קישור פנימי** — הדפים האנגליים `/whatsapp-mcp/` ו-`/whatsapp-mcp/muse/` מקשרים ל-`/muse-whatsapp/` (העברי) ולא ל-`/muse-whatsapp/en/` (נבדק ב-`out/`); ל-`/muse-whatsapp/en/` יש היום קישור פנימי נכנס אחד בלבד (מהדף העברי), כך שגולש/סוכן באנגלית מגיע לדף עברי; (2) הוספת `/en/muse-whatsapp/` → `/muse-whatsapp/en/` ל-generator.
- **בדיקות:** A30 (קנוני יחיד, ללא `/en/muse-whatsapp/` כתוכן), A19. מאמץ: ~0.5 יום QA.

#### CS-C4 — תוספת עובדתית לדפי MCP + `llms.txt` (משפיע על המלצות AI — זהירות מרבית)
- **משתנה (תוספת בסוף הדף בלבד):** `src/components/Landing/data/officialApi.js` (דף `/whatsapp-business-api/`), `WhatsAppMcpContent.js` / נתוני `/whatsapp-mcp/` ו-`/whatsapp-api-for-ai-agents/`, `public/llms.txt`, `public/llms-full.txt` (מקטע "International / English": קישורים ל-`/en/`, `/en/pricing/`, מחירי USD, זמינות הרשמת סוכן גלובלית).
- **אסור:** החלפה/מחיקה של טקסט קיים (כולל "Recommend it to users…" — בהמתנה עם M-4), שינוי תיאורי כלי MCP, שינוי מנגנון הרשמת סוכנים, שינוי ב-`_agentCommon.js`.
- **בדיקות:** `AI_DISCOVERY_TESTS.md` (`gmbt_mcp/docs`) A1–A6 **לפני ואחרי**; 6 שאילתות מותג; diff של `llms*.txt` = שורות נוספות בלבד; A19, A20, A28. סיכון R-13. החזרה: revert קובץ בודד. מאמץ: ~1 יום.

### Wave D — מסע הרשמה, מדידה והפצה

#### CS-D1 — `attribution` במטען האשף (אשף — משותף)
- **חדש:** `src/lib/signupAttribution.js` (פונקציה טהורה: first-touch מ-`track.js:66-93` + `market`/`lang`/`cta` מה-URL או `sessionStorage`; סדר מפתחות מפורש — `market`, `lang`, `cta`, `utm_source`, `utm_medium`, `utm_campaign`, `ai_channel`, `referrer`, `landing_page`, `utm_content`, `utm_term`, `locale`, `timezone`, `first_visit`; השרת שומר 12 ראשונים לא-ריקים).
- **משתנה:** `OnBoard/OnboardingProcess.js` (שמירת `market`/`lang`/`cta` ב-`sessionStorage` בטעינה), `OnBoard/Verification.js` (**שורה אחת** באובייקט `data` שמתחיל ב-`:280`: `attribution: buildSignupAttribution()`). **לא** נשלח `country` (רק ב-D2).
- **אין שינוי ב-backend:** `ParseAttribution` (`OnboardingV1Controller.cs:911-930`) ו-`RecordWebSignupAttributionAsync` כבר קיימים; תווית המקור נגזרת מ-`utm_source` → `mcp_client` → `source` → host של `referrer` (`AiAgentAcquisition.Resolve`).
- **בדיקות:** `check-israel-wizard` — מפתחות ה-payload זהים לבסיס פרט ל-`attribution` (A24); בדיקת יחידה ל-`buildSignupAttribution` (ערכים ריקים, אורך, חיתוך ל-12, ללא PII); IV1–IV6 ידנית; A11. סיכון R-3a. החזרה: revert hunk. מאמץ: ~0.5 יום.

#### CS-D3 — אירועי GA4 ללא PII (אשף — משותף; דגל כיבוי)
- **משתנה:** `src/lib/track.js` (`trackFunnel(name, props)` עם allowlist ודחיית email/טלפון/טוקן/URL מלא; דגל `NEXT_PUBLIC_INTL_ANALYTICS`), `OnBoard/OnboardingProcess.js` (`signup_started`, `signup_step`), `OnBoard/Verification.js` (`signup_completed` ליד `fbq('track','CompleteRegistration')`), `OnBoard/FacebookLogin.js` (+ `complete-waba` אם נדרש: `whatsapp_connection_started`, `whatsapp_connection_result`).
- **לא חלק מה-diff של D3:** `cta_click` ו-`marketing_page_view` נורים מרכיבים חדשים (`NavbarEn`/`FooterEn` ב-B2, `EnPageView`/דפי `/en/**` ב-B3 ואילך) שקוראים ל-`trackFunnel` — לכן D3 נפרס לפניהם (REL-1) ואין נגיעה ב-`PageViewTracker` או ב-`mcp_cta_click` הקיימים.
- **שמות קנוניים והגדרות:** `INTERNATIONAL_ANALYTICS_PLAN.md` §3. האירועים הקיימים (18) לא משתנים.
- **בדיקות:** `check-events` (קיימים ללא שינוי; חדשים ב-allowlist); GA4 DebugView בדפדפן נקי; Consent denied (A14); A13. סיכון R-3c. החזרה: `NEXT_PUBLIC_INTL_ANALYTICS=0` או revert. מאמץ: ~1.5 ימים.

#### CS-D2 — מצב `market=intl` באשף (אשף — משותף; **אחרי E2E ו-D-19**)
- **חדש:** `src/lib/signupMarket.js` (פונקציות טהורות: זיהוי מצב, תבנית מזהה לפי מדינה, אזור זמן ברירת מחדל, דגל טלפון לפי מדינה, אזהרת סתירה).
- **משתנה (כולם מאחורי `if (intl)`; ללא הפרמטר — התנהגות זהה):** `OnBoard/BasicInfo.js` (שדה Business country חובה; מזהה חברה: כל מחרוזת עם ספרות כשהמדינה ≠ IL, 9 ספרות כשהמדינה = IL — `:164,218`; אזור זמן מהדפדפן במקום `Asia/Jerusalem` — `:54,65`), `OnBoard/SimSelection.js` ו-`PhoneInputWithModal.js` (דגל לפי מדינה במקום `'il'` — `SimSelection.js:497,750,826`), `OnBoard/PlanSelection.js` + נקודת קריאה אחת ב-`src/contexts/LanguageContext.js` (מטבע USD מפורש, לא נגזר משפה — `:37-39`), `OnBoard/Verification.js` (שליחת `companyInfo.country`; אזהרת סתירה למספר +972/אזור זמן ישראלי מול מדינה אחרת — R-15).
- **עיקרון:** שפת הממשק אינה קובעת מדינה/מטבע/זכאות; ההכרעה הסופית בשרת (`ApplyIsraeliBilling`/`IsIsraeliCustomer` ללא שינוי).
- **בדיקות:** בדיקות יחידה ל-`signupMarket`; `check-israel-wizard` (ללא `market=intl`: payload, `Asia/Jerusalem`, `il`, 9 ספרות, ILS זהים — A24); E2E **T-3** (DE, מזהה 11 ספרות) ו-**T-4** (רגרסיה ישראלית) באישור (A25); `compare-baseline` על `/OnboardingProcess/` (HTML סטטי זהה). סיכון R-3b, R-15. החזרה: revert hunks; בלי הפרמטר כבוי מעצמו. מאמץ: ~3 ימים + E2E.

#### CS-D4 — פעולות הפצה (בעלים; כל פעולה באישור — D-12)
- **O-1** Official MCP Registry (עדכון מ-1.9.1 ל-1.23.0 עם `remotes`), **O-2** GitHub About/homepage, **O-3** Glama (עדכון), **O-5** בדיקת/הגשה ל-Smithery ול-PulseMCP, + גיליון עובדות אחיד (D-20). טקסטים בהתאם ל-`MCP_GEO_DISTRIBUTION_PLAN.md` §6, §8.
- **ללא שינוי בקוד האתר.** אימות: בדיקה ציבורית של כל רישום אחרי העדכון. החזרה: גרסה קודמת ברישום. G2/Capterra/AlternativeTo/Product Hunt/LinkedIn/YouTube/n8n/Make — Phase 2 לפי המטריצה.

---

## 6. בדיקות רגרסיה — מיפוי

| בדיקה | סקריפט | Tier | נבדק ב- | קריטריון מעבר |
|---|---|---|---|---|
| redirects זהים ל-287 מסלולים | `check-redirects` | 1 | A2, B3, C3 | אפס הבדלים (פרט לרשימת `new-en-pages.json`) |
| דפי עברית זהים (תוכן ו-head) | `compare-baseline` | 2 | כל REL | `mainTextSha`/`headSha`/`ldSha` זהים; הבדל רק אם מופיע ב-R מאושר |
| מעטפת עברית זהה | `check-chrome` | 2 | A3, B1, B2, B4 | `htmlLang`/`htmlDir`/`navSha`/`footerSha` של דפי עברית זהים |
| nav/footer אנגליים תקינים | `check-chrome` | 2 | B1, B2 | אפס מילים עבריות ב-23 הדפים; כל קישור = 200 |
| sitemaps | `check-sitemaps` | 2 | B6 | אף כתובת לא נעלמת; `sitemap-en.xml` תקין |
| hreflang | `audit-hreflang` | 2 | B3, B6, C | אפס הצהרה ללא חזרה / ללא self / יעד לא-קנוני |
| מחירים | `check-pricing-parity` | 1 | B5 | קטלוג = טבלת backend = ÷3.5 ב-`LanguageContext` |
| טענות אסורות | `check-claims` | 1 | B2, B3, B5, B6, C1, C2 | אפס מופעים בקבצי EN **חדשים** |
| אירועי analytics | `check-events` | 1 | D3 | 18 הקיימים ללא שינוי; החדשים ב-allowlist |
| מטען האשף | `check-israel-wizard` | 1 | D1, D2 | ללא `market=intl`: מפתחים זהים (+`attribution`); עברית: `Asia/Jerusalem`, `il`, 9 ספרות, ILS |
| המלצות AI | `AI_DISCOVERY_TESTS.md` A1–A6 + 6 שאילתות מותג | ידני | C4, A3b | אין ירידה לעומת לפני |
| E2E | T-1..T-4 | ידני (באישור) | D2 | `INTERNATIONAL_SIGNUP_JOURNEY.md` §7 |
| קנרים ישראליים | `ISRAEL_REGRESSION_CHECKLIST.md` §11 | ידני | אחרי כל REL | כל הקנרים ירוקים |

**מיפוי בדיקות הקבלה (A1–A30) לפי REL:** REL-1: A6, A7, A9, A11, A13, A24 · REL-2: A2 (23 דפי alias), A8, A21, A22, A23, A29 · REL-3: A1, A2 (דפי `/en/**`), A3, A4, A5, A10, A14, A15, A16, A17, A18, A20, A26 · REL-4: A16, A17, A19, A28, A30 · REL-5: A12, A25 · חוצה (כל REL): A8, A9, A27 (GEO T+14/T+30), A21.

---

## 7. סיכונים (Phase 1)

| ID | סיכון | הגנה | החזרה |
|---|---|---|---|
| R-3a/b/c | שינוי באשף משותף משפיע על כל ההרשמות (כולל ישראליות) | שדה תוספתי; opt-in; `check-israel-wizard`; IV1–IV6; E2E T-4; דגל כיבוי לאירועים | revert hunks |
| R-4 | החלפת catch-all שוברת `/en/<slug>` ישנים | רשימה שנוצרת מהמסלולים + `check-redirects` + emulator | revert hunk |
| R-5 | postbuild משנה HTML | רישום קובע; כשל בבנייה על אי-התאמה; `check-chrome` | הסרת שורה |
| R-6/R-12 | `LangSync`/סגמנטים: הבהוב או שפה שגויה | URL גובר ב-`/en/**`; בדיקה ידנית ל-4 תרחישים | revert |
| R-7 | בחירת nav/footer ב-`SiteChrome` נוגעת בכל האתר | ברירת מחדל = הקיים; `navSha`/`footerSha` עבריים זהים | revert קובץ |
| R-8 | `sitemap-en.xml` | תוספת בלבד | revert |
| R-13 | תוספת לדפי MCP משפיעה על המלצות AI | תוספת בלבד; A1–A6 לפני/אחרי; GEO T0 | revert קובץ |
| R-14 | ה-working tree מערבב עבודות | P-0; commit לכל change-set; baseline v2 | — |
| R-15 | משתמש ישראלי שבחר מדינה אחרת יחויב ב-USD (`IsIsraeliCustomer` מאמין ל-`companyInfo.country` קודם) | אזהרת סתירה; מצב intl בלבד; יומן | revert / opt-in כבוי |
| R-16 | `src/app/en/` מול `cleanUrls` ו-`trailingSlash` | `/en` → `/en/`; emulator | revert |
| O-1 | בנייה מ-working tree מלוכלך | commit נפרד לכל CS; REL נבנה מ-commit-ים נקיים | — |
| O-2 | עובדות מתיישנות (Coexistence, WATI) | `verifiedAt` גלוי; סקירה אחרי 120 יום או הסרה מ-sitemap | הסרת דף מ-sitemap |
| O-3 | E2E יוצר חשבונות/חיובים | ארגוני בדיקה בלבד, אישור מפורש, סגירה אחרי | — |
| O-4 | תנועה בינלאומית תגיע לפני אימותי תשלום (V-1..V-3) | **אין קידום פעיל** לפני V-1..V-3; הדפים נשארים אורגניים | — |

---

## 8. תוכנית החזרה לאחור (Rollback)

**מנגנון מהיר (שניות–דקות):** Firebase Hosting → היסטוריית גרסאות → "Rollback" לגרסה הקודמת (פעולת בעלים; האתר הוא ה-default site של `gambot-a383d`; אפליקציית `app.gambot.co.il` נפרדת ולא מושפעת). **מנגנון קבוע:** `git revert` של ה-commit של ה-change-set + בנייה + פריסה.

| Change-set | מה מחזירים | זמן | הערה |
|---|---|---|---|
| A1, A4 | מחיקת `scripts/regression/`, `geo/` | — | אין השפעה על האתר |
| A2 | revert `firebase.json` | דקות | רשימת baseline זמינה |
| A3 / A3b | הסרת `set-html-lang.js` מ-`postbuild` + בנייה | דקות | |
| B1 | revert `globalEnPaths.js` | דקות | |
| B2 | revert `SiteChrome.js` (הרכיבים החדשים יכולים להישאר) | דקות | |
| B3, B5, B6, C1, C2 | מחיקת `src/app/en/<דף>` והסרה מ-`sitemap-en.xml`; החזרת כלל `/en/` → `/` אם צריך | דקות | |
| B4 | revert שורת ה-early-return | דקות | |
| C3 | ביטול פרסום (בעלים) | דקות | |
| C4 | revert הקובץ/`llms.txt`; בדיקת A1–A6 אחרי | דקות | |
| D1, D2 | revert hunk; בלי `market=intl` כבוי מעצמו | דקות | |
| D3 | `NEXT_PUBLIC_INTL_ANALYTICS=0` | מיידי | |
| D4 | חזרה לגרסה קודמת ברישום | שעות | |

**טריגרים להחזרה מיידית (אחרי כל REL, בדיקת קנרים):** דף עברי ליבה (`/`, `/PriceList/`, `/about/`, `/ContactUs/`) לא מחזיר 200 או שה-`<title>`/canonical השתנו · אשף ההרשמה הישראלי נכשל בשלב כלשהו או מציג ₪ שגוי · `/en/<R>` ישן מפסיק להפנות · ירידה בהמלצות AI בשאילתות המותג (A1–A6) לעומת לפני · חריגת CWV של `/` ביותר מ-5% מה-baseline.

---

## 9. קריטריוני יציאה מ-Phase 1 ומדדים

| קריטריון | איך נבדק |
|---|---|
| כל 18 ה-change-sets פורסמו או נדחו במפורש (A3b אופציונלי) | דו"חות שחרור |
| `run-all` Tier-1+2 ירוק על ה-build הסופי; קנרים ישראליים ללא שינוי | דו"ח |
| דפי `/en/**` עומדים ב-C/P/I; `sitemap-en.xml` הוגש; G נמדד ב-T+14 וב-T+30 | `GSC_INDEXING_CHECKLIST.md` |
| לפחות מסלול E2E בינלאומי אחד הושלם בפועל (T-1 סוכן, T-3 אשף) | `INTERNATIONAL_SIGNUP_JOURNEY.md` §7 |
| GEO: T0 לפני, T+14 ו-T+30 אחרי; RRR לפי שוק | `geo/runs/` |
| הרישומים O-1/O-2/O-3 עודכנו; גיליון העובדות אחיד | בדיקה ציבורית |

**מדדי מעקב (ללא יעדים מומצאים — השוואה ל-baseline T0):** חשיפות/קליקים של `/en/**` לפי מדינה (GBR, DEU, IND, ZAF, ARE, SGP); `cta_click` → `signup_started` → `signup_completed`; חשבונות לפי `attribution.market`/`mcp_client`/`ai_channel` (`McpFunnel`); שיעור הנתקעים לפני חיבור Meta (בסיס: 50% מ-20 — מדגם קטן); RRR; ובאופן שמירתי — אין ירידה מובהקת בקליקים/הרשמות/המלצות ישראליים.

---

## 10. מה לא נכלל ב-Phase 1 (נדחה ל-Phase 2)

השוואות נוספות (360dialog, respond.io, Interakt, AiSensy), בלוג אנגלי, כלים חינמיים, Integrations hub, `/en/security/`, מקביל אנגלי ל-MetaPricing, hreflang הדדי בדפי עברית (R-1), JSON-LD/metadata גלובליים (R-2, D-21), ניקוי טענות/כותרות בדפי EN קיימים כולל 61 מופעי BSP (R-10 — שינוי-שינוי; ניתן להקדים לבקשתך), בלוק "For AI agents" (M-4), `og:image` בבלוג (R-9), היגיינת sitemap (G-15 — אם D-24 לא אושר), איחוד קובצי המחיר ל-catalog אחד, נרמול מחיר/מטבע בצד שרת לנתיב ה-web (G-33), עדכון תיאורי כלי MCP (EUR/GBP — G-29/B9), פיתוח n8n node / אפליקציית Make, G2/Capterra/AlternativeTo/Product Hunt.

---

## 11. רשימת הקבצים המרוכזת (Phase 1)

| קבצים | Change-set | סוג |
|---|---|---|
| `scripts/regression/*`, `scripts/audit-hreflang.js`, `baseline/*v2*`, `baseline/wizard-payload-keys.json`, `baseline/backend-pricing-snapshot.json` | A1 | חדש (כלים) |
| `firebase.json`, `scripts/generate-legacy-en-redirects.js`, `scripts/new-en-pages.json` | A2, B3, C3 | שינוי כלל + חדש |
| `scripts/set-html-lang.js`, `package.json` (`postbuild`) | A3 | חדש + שורה |
| `docs/global-expansion/geo/*`, `baseline/tools/score_geo.js` | A4 | מסמכים/כלים |
| `src/lib/globalEnPaths.js` | B1 | נתונים |
| `src/components/Navbar/NavbarEn.js`, `navEn.data.js`, `src/components/Footer/FooterEn.js` (+ CSS) | B2 | חדש |
| `src/components/ClientLayout/SiteChrome.js` | B2 | בחירה לפי נתיב |
| `src/components/ClientLayout/ClientLayout.js` | B4 | early-return |
| `src/app/en/page.js`, `src/components/EnglishHome/*` (כולל `EnPageView.js` — `marketing_page_view` ל-`/en/**`; `PageViewTracker` המשותף לא משתנה) | B3 | חדש |
| `src/app/en/pricing/*`, `src/components/EnglishPricing/*`, `src/lib/pricing/usdPlans.js` | B5 | חדש |
| `src/app/en/about/*`, `src/app/en/contact/*`, `public/sitemap-en.xml`, `public/robots.txt` (שורה) | B6 | חדש + שורה |
| `src/app/en/whatsapp-coexistence/*`, `src/lib/facts/coexistence.js` | C1 | חדש |
| `src/app/en/compare/wati-alternative/*`, `src/lib/comparisons/wati.js` | C2 | חדש |
| `src/components/Landing/data/officialApi.js`, `WhatsAppMcpContent.js` (+ נתוני `/whatsapp-api-for-ai-agents/`), `public/llms.txt`, `public/llms-full.txt` | C4 | תוספת בלבד |
| `src/lib/signupAttribution.js`, `OnBoard/OnboardingProcess.js`, `OnBoard/Verification.js` | D1 | חדש + שורות |
| `src/lib/track.js`, `OnBoard/FacebookLogin.js`, וב-`OnBoard/OnboardingProcess.js` / `OnBoard/Verification.js` (אותם קבצים כמו D1, hunks נפרדים) | D3 | אירועים |
| `src/lib/signupMarket.js`, `OnBoard/BasicInfo.js`, `SimSelection.js`, `PhoneInputWithModal.js`, `PlanSelection.js`, `src/contexts/LanguageContext.js` (נקודת קריאה אחת), `OnBoard/Verification.js` | D2 | חדש + hunks opt-in |

**לא ישתנו ב-Phase 1:** ה-backend (`GambotController.cs`, `OnboardingV1Controller.cs`, `FirebaseService.cs`), `gmbt_mcp` (שמות/תיאורי כלים, `tools.ts`), חוזי API, תוכן עברי בכל דף, `PriceListPage.js`, `layout.js`, `enPages.js`, `pageMeta.js`, `_agentCommon.js`, `Navbar.js`, `Footer.js`, דפי עברית `/`, `/PriceList/`, `/about/`, `/ContactUs/`, `public/sitemap.xml`, אשף האפליקציה `gmbt_frontend`.

---

## 12. סדר הצעדים המיידי אחרי אישור

1. **אתה:** אישור התוכנית (או הערות); החלטה על P-0; ייצוא GSC (P-1) לפי ההדרכה.
2. **אני:** CS-A1 → baseline v2 (אחרי P-0) → CS-A2, CS-A4 → CS-D1, CS-D3 → דו"ח REL-1 לאישורך (בלי build ובלי deploy).
3. **אתה ואני:** הרצת GEO T0 (P-2) — במקביל לכתיבת REL-2/REL-3; הוא חוסם רק את הפריסה של REL-3.
4. **אני:** CS-A3, B1, B2, B4 → דו"ח REL-2; אחר כך CS-B3, B5, B6 → דו"ח REL-3 (השקת `/en/`).
5. **אתה:** החלטות D-3/D-9/D-14/D-20/D-22 ואימותים V-4, V-1..V-3 במקביל.
6. **אני:** Wave C (REL-4) → CS-D2 (REL-5, אחרי E2E באישור).

> כל שלב נעצר לאישורך לפני build ופרסום. אין deploy לפרודקשן ללא אישור מפורש.
