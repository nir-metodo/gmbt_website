# INTERNATIONAL_SEO_ARCHITECTURE — ארכיטקטורה מומלצת ל-SEO בינלאומי

**סטטוס:** הצעה לאישור (Phase 0). לא מומש דבר. הנימוקים נשענים על הממצאים ב-`GLOBAL_EXPANSION_AUDIT.md` (מזהי G-xx) ועל המיפוי ב-`GLOBAL_URL_INVENTORY.md`.

**עדכון סבב 2 (2026-12-28) — מה השתנה בארכיטקטורה אחרי אישור האסטרטגיה העקרוני:**
1. **המבנה ההיברידי אושר**: `/en/` לדלת הכניסה ולתוכן חדש; כתובות האנגלית הקיימות נשארות במקומן ולא יועתקו/יועברו תחת `/en/`.
2. **שלבים:** מה שסומן "Phase 2" לתשתית `/en/` (§4.3, §4.4, §4.7, §4.8) הוא כעת **Phase 1** (Waves A–B ב-`GLOBAL_IMPLEMENTATION_ROADMAP.md`). Stage 2a = Phase 1; Stage 2b (hreflang הדדי בדפי עברית) = Phase 2.
3. **בחירת Nav/Footer לפי נתיב** נעשית ב-`SiteChrome.js` (היחיד שמייבא את `Navbar.js`/`Footer.js`) ולא ב-`ClientLayout.js`; רכיבים חדשים `NavbarEn`/`FooterEn` — ה-HTML העברי נשאר זהה בית-לבית.
4. **`GLOBAL_EN_SSR_SEGMENTS`** (8 סגמנטי MCP/API) **לא משתנה**; מתווספים 23 סגמנטים של דפי ה-alias האנגליים + `en` (§4.4).
5. **מדיניות CTA:** `?lang=en&market=intl&cta=<מזהה>` (ללא `utm_*` פנימי) רק בדפי `/en/**` החדשים ובקומפוננטות `NavbarEn`/`FooterEn`; **בדפי EN קיימים אין שינוי ב-CTA** (שומר על חוויית מפתח ישראלי — D-22).
6. **Sitemap:** `public/sitemap-en.xml` נפרד + שורת `Sitemap:` ב-`robots.txt`; `sitemap.xml` (האינדקס הקיים) לא משתנה — כך דוח הכיסוי של GSC לדפי האנגלית הוא נפרד וניתן למדידה (`GSC_INDEXING_CHECKLIST.md`).
7. **מיצוב כפול** (פלטפורמה all-in-one / תשתית לסוכני AI) מופיע בניווט ובדף הבית (§4.8); מפת הכוונות (§4.2) הורחבה.
8. **רכיבים משותפים** (Header, Footer, Routing, Language selection, SEO metadata, Pricing, אשף) מנוהלים ב-`ISRAEL_REGRESSION_CHECKLIST.md` §10: change-set נפרד לכל אחד עם בדיקות ו-rollback.

---

## 1. עקרונות מחייבים ומה הם גוזרים

| כלל מה-brief | המשמעות לארכיטקטורה |
|---|---|
| Additive / Backward Compatible / Non-Destructive | שום כתובת קיימת לא זזה; דפים חדשים בלבד + תוספות |
| אין למחוק דפים / לשנות URL | כל 287 הכתובות (כולל 12 דפי השירות וחמש הכתובות שפורסמו ב-28.12) ממשיכות להחזיר את אותו סטטוס, canonical ו-Title |
| אין Redirect גורף של דפים ישראליים; אין להזיז את האתר הישראלי | `gambot.co.il` נשאר הדומיין; אין הפניה לפי IP / `Accept-Language` |
| אין לשנות Titles/Meta/H1 עבריים גורפות | דפי עברית נשארים בייט-זהים בגוף וב-head, פרט לתוספות מאושרות (§4.5) |
| לא משנים הרשמה ישראלית / מחירון ישראל | `/en/pricing/` משתמש בקומפוננטה הקיימת; שום מחיר חדש; קבצי ההרשמה לא משוכתבים |
| לא לשבור Muse / סוכני AI / חוזי API / שמות כלי MCP | כתובות `/whatsapp-mcp/**` ו-`/muse-whatsapp/en/` נשארות; שינויים באשכול MCP רק בקישורים ובמטא-דאטה |
| אין לשכפל נתוני מחיר ידנית | מקור יחיד לתצוגה (§4.9) |
| בלי טענות ללא ביסוס; בלי תוכן מוסתר שמטרתו לכוון מודלים | ראו `GLOBAL_CONTENT_PLAN.md` §8 |

---

## 2. מצב קיים (תמצית)

- שפה: `<html lang="he" dir="rtl">` סטטי בכל הדפים; בחירת השפה ב-client (`LangSync`, `ClientLayout.js`) לפי `?lang=` > `localStorage.gambot_lang` > רשימת נתיבים > ניחוש גיאוגרפי (3 ספקי IP).
- 72 דפי אנגלית אינדקסביליים עם SSR באנגלית (35 alias / ייעודיים / משפטי EN / מחירון Meta + 37 MCP/API/מפתחים), אך עם `lang="he"`, ובדפי ה-alias גם nav/footer בעברית. נמדד (אחרי הפרסום של 28.12): **29** דפים עם תוכן אנגלי ו-nav עברי ב-HTML; **23** מהם ניתנים לתיקון דרך מנגנון הסגמנט הראשון (22 מ-`EN_PAGES` + `one-time-whatsapp-broadcast`), ושישה לא (סגמנט ראשון משותף לדפי עברית): `/privacy/en/`, `/PriceList/MetaPricing/` ו-4 שפורסמו ב-28.12 (`/muse-whatsapp/en/` ושלושה דפי משפט EN) — חמישה מהם בהחלטה D-23. `/whatsapp-marketing-reports/` ללא nav.
- סולם חשיפה (T0, 2026-12-28): 287 דפים בקוד (C) / 274 חיים (P) / 251 אינדקסביליים (I) / G: **180 מאונדקסים לפי Google מתוך 269 ידועים; 173 מתוך 246 הנמדדים הוצגו ≥פעם ב-6 חודשים (כל המדינות); לפי שוק יעד — לא נמדד** — `GSC_INDEXING_CHECKLIST.md` §6.
- `/en/` ו-`/en/:path*` מופנים 301 (`firebase.json:45-49`).
- hreflang לא עקבי ולא תמיד הדדי; x-default: בלוג→עברית, פתרונות→אנגלית.

---

## 3. אפשרויות שנבחנו

| אפשרות | יתרונות | חסרונות | פסק |
|---|---|---|---|
| **A. מראה מלא תחת `/en/`** — להעביר את כל האנגלית הקיימת ל-`/en/...` ולהפנות 301 מהכתובות הישנות | עץ אחיד, hreflang פשוט | שובר כתובות קיימות (כולל אשכול MCP שמוזכר ב-Muse/Registry/llms.txt); אובדן איתותים; בניגוד ל-"אין לשנות URL" | **נפסל** |
| **B. להשאיר כמו שהוא** — אנגלית ב-JS + alias ברמת שורש, ולהוסיף דפים בשורש | אפס סיכון | אין בית/מחירון באנגלית; אין מרחב אחיד ל-hreflang, ל-sitemap, ל-nav ולמדידה; כתובות בשורש יתנגשו עם slugs עבריים/אנגליים קיימים | נפסל |
| **C. תת-דומיין `en.gambot.co.il`** | הפרדה מלאה | פיצול סמכות דומיין, אתר Firebase נוסף, הגדרות DNS/SSL, קשיי מדידה, ה-brief אוסר "להזיז" אך אין כאן הזזה — הרבה תפעול ללא יתרון על תיקיה | נפסל לעכשיו |
| **D. דומיין gTLD נפרד (`.com`/`.ai`)** | מתגבר על האיתות הגיאוגרפי של `.co.il` | בעלות לא אומתה (`gambot.com`/`.ai` מצביעים לשרתים של צד שלישי); פיצול מותג/SEO; החלטה עסקית | **מחוץ להיקף**; להחליט אחרי 90 יום נתונים (D-10) |
| **E. היברידי (מומלץ)** — `/en/` כדלת כניסה ולתוכן חדש; כל כתובות האנגלית הקיימות נשמרות ומקושרות; hreflang הדדי | תוספתי לחלוטין; אין שינוי ב-URL קיים; מרחב ברור לגוגל/LLM/GSC/GA4; נפתח להרחבה לשפות נוספות | שני "סגנונות" URL באנגלית (שורש + `/en/`) — מצריך מפת כוונות (§4.2) ו-nav אחיד שמסתיר את ההבדל | **מומלץ** |

**למה ההיברידי ולא `/en/` מלא:** ה-brief עצמו מורה לשמר כתובות. ה-68 דפי האנגלית הקיימים הם נכס (אשכול MCP שמצוטט ברישומים וב-Muse). לחץ הצורך ב-`/en/` הוא ב"דלת הכניסה" (בית, מחירון, אודות, צור קשר, אמון) ובתוכן **חדש** — ושם `/en/` נקי וחסר סיכון.

---

## 4. ההמלצה בפירוט

### 4.1 מה נשאר / מה משתפר / מה חדש

| קטגוריה | מדיניות |
|---|---|
| דפי עברית (G1, G4, G5, G6, G7) | **ללא שינוי** בגוף, ב-Title/Meta/H1/Canonical. תוספות מאושרות בלבד (§4.5) |
| אנגלית קיימת (G2 + G3 + `/privacy/en/` + `/PriceList/MetaPricing/`) | כתובות נשמרות ואינן מועתקות ל-`/en/`. **Phase 1:** `lang`/`dir` נכונים ו-nav+footer SSR באנגלית ל-23 דפי ה-alias (CS-A3, B1, B2). **Phase 2 (שינוי-שינוי, עם A1–A6 לפני/אחרי):** קישורים פנימיים ליעדי אנגלית, ניקוי כותרות/טענות, hreflang. **CTA בדפים הקיימים — ללא שינוי** (D-22) |
| אשכול MCP/API (38 דפים) | ללא שינוי גורף. תוספת עובדתית בלבד בסוף 3 דפי רכזת + מקטע International ב-`llms.txt` (CS-C4); `lang`/`dir` לאשכול (CS-A3b) רק אחרי בדיקת AI |
| חדש תחת `/en/` — **Phase 1** | `/en/` (בית, מיצוב כפול), `/en/pricing/`, `/en/about/`, `/en/contact/`, `/en/whatsapp-coexistence/`, `/en/compare/wati-alternative/` |
| חדש תחת `/en/` — **Phase 2** | `/en/security/`, `/en/integrations/`, השוואות נוספות (`/en/compare/<competitor>/`), `/en/tools/<tool>/`, `/en/blog/<slug>/` (תרגומים אמיתיים בלבד), מקביל אנגלי ל-MetaPricing (D-15) |
| לא יוצרים | `/en/muse-whatsapp/` (קיים `/muse-whatsapp/en/`), `/en/mcp/` (קיים `/whatsapp-mcp/`), עמוד feature שכבר קיים באנגלית בשורש, עותק או "מראה" של דף קיים תחת `/en/` |

### 4.2 מפת כוונות (Intent Ownership) — URL קנוני אחד לכל כוונה

כלל: כוונת חיפוש אחת → כתובת קנונית אחת אינדקסבילית. דפים נוספים באותה כוונה חייבים להיות שונים בעליל או noindex/canonical (באישור).

| כוונה | כתובת קנונית | הערה |
|---|---|---|
| פלטפורמת WhatsApp Business API (מפתחים) | `/whatsapp-business-api/` (קיים) | `/whatsapp-business/` (קיים, alias של `/וואטסאפ-עסקי/`) מכוון לבעלי עסקים אך ה-Title/H1 שלו מכוונים ל-"WhatsApp Business API" — **חפיפת כוונה בכותרת בלבד, אין כפילות טקסט** (`CONTENT_OVERLAP_MAP.md`). לא לגעת; בדיקה אחרי נתוני GSC (16 חודשים) |
| **קטגוריה (א):** פלטפורמת WhatsApp Business all-in-one — חלופה ל-WATI | `/en/` (דלת כניסה) + `/en/compare/wati-alternative/` (חדש) | `/en/` מציג את הפלטפורמה כולה; דף ההשוואה עונה על כוונת "WATI alternative" |
| **קטגוריה (ב):** תשתית WhatsApp Business לסוכני AI (MCP, REST API, agent-led onboarding) | `/whatsapp-mcp/` + `/whatsapp-api-for-ai-agents/` + תת-דפים (קיימים) | `/en/` ינווט לכאן בבלוק ייעודי; **לא מועתק ולא משוכתב** |
| מחירי Gambot | `/en/pricing/` (חדש) | `/PriceList/` נשאר לעברית; `/whatsapp-api-pricing/` נשאר מוסתר (301) |
| עמלות Meta לפי מדינה | `/PriceList/MetaPricing/` (קיים; Title עברי) + מקביל אנגלי חדש (החלטה D-15) | לא משנים את הקיים (סיכון לדירוג ישראלי) |
| Coexistence | `/en/whatsapp-coexistence/` (חדש, אין עמוד אינדקסבילי באנגלית) | מבוסס על `/guide/whatsapp-coexistence` העברי ועל תיעוד Meta |
| השוואות | `/en/compare/<name>/` | עובדות מאומתות בלבד |
| בלוג | פוסטים אנגליים אמיתיים בלבד תחת `/en/blog/` | 54 כתובות הבלוג ה"אנגליות" הקיימות נשארות כפי שהן; לא נוגעים עד שיש נתוני GSC (G-09) |

### 4.3 `firebase.json` — מה משתנה ואיך בודקים

**המצב:** `firebase.json:45-49` — `/en`, `/en/` → `/`; `/en/developers(/)` → `/developers/?lang=en`; `/en/:path*` → `/:path*`. Redirects מוערכים לפני קבצים סטטיים.

**השינוי המוצע — Phase 1, בשני change-sets נפרדים (סדר פריסה מחייב):**

- **CS-A2 (Wave A) — "ללא שינוי התנהגות":** החלפת `/en/:path*` ברשימה מפורשת שנוצרת בסקריפט (סעיף 3 למטה), כשהכללים `/en` ו-`/en/` → `/` נשארים כפי שהם. ניתן לפרוס ולאמת בפרודקשן לפני שקיים אפילו דף `/en/` אחד (`check-redirects` מול ה-baseline: אפס הבדלים).
- **CS-B3 (Wave B) — פתיחת `/en/`:** באותה פריסה שמוסיפה את דף `/en/`: הסרת `/en/` → `/` והוספת `/en` → `/en/` (301); הסרת הכניסות הישנות של הדפים החדשים (`/en/about/` ו-`/en/contact/` אם קיימת להן כניסה בגלל מסלול עברי קיים באותו שם) כך שהדף החדש לא ייחסם. **שינוי התנהגות מכוון בדיוק ברשימת הדפים החדשים** — היא נרשמת בקובץ אחד (`scripts/new-en-pages.json`) ש-`check-redirects` מצפה לו.

**פירוט:**
1. להסיר את `/en/` → `/` (`/en/` הופך לדף אמיתי), ולהוסיף `/en` → `/en/` (301) לנרמול — **בפריסת CS-B3 בלבד**.
2. להשאיר `/en/developers(/)` → `/developers/?lang=en` כפי שהוא.
3. להחליף את `/en/:path*` ברשימה **מפורשת וסופית** שנוצרת בסקריפט (`scripts/generate-legacy-en-redirects.js`) מרשימת המסלולים הקיימים: לכל מסלול קיים `R` (שאינו דף `/en/` חדש, לפי `scripts/new-en-pages.json`) — `/en/<R>` → `/<R>` 301, בשתי הווריאציות (עם/בלי סלאש סופי), כדי לשמר **בדיוק** את ההתנהגות הנוכחית. חריגים מתוכננים: `/en/muse-whatsapp/` → `/muse-whatsapp/en/` (ולא לעברית); `/en/pricing/` שמוצג כדף אמיתי.
4. הרשימה תהיה בגודל משוער של ~570 שורות (287 מסלולים × 2 וריאציות), בערך 50KB (הערכה). **לאמת:** מגבלת גודל/מספר redirects ב-Firebase Hosting, וההתנהגות של `/en` בלי סלאש.

**חלופה (לאימות באמולטור בלבד):** glob עם extglob לשלילה (`/en/!(pricing|about|…)/**`) או `regex` של RE2 שמונה רשימה סופית. RE2 אינו תומך ב-negative lookahead, ולכן לא ניתן "לשלול" ב-regex רגיל. לא מסתמכים על חלופה זו לפני בדיקה.

**בדיקה (מקומית, ללא Deploy):** לאחר build של הבעלים — `firebase emulators:start --only hosting`, ואז סקריפט שעובר על כל 287 המסלולים הקיימים ומאמת: `/en/<R>` מחזיר 301 לאותו יעד כמו היום (השוואה מול `baseline/firebase-redirects-baseline-2026-12-28.json`), כל דף `/en/` חדש מחזיר 200 ללא redirect, ואין שרשרת redirect ארוכה מ-1.

**חשוב:** הדפים החדשים ב-`/en/` לא יהיו נגישים עד שהחלפת ה-redirect נפרסת באותה גרסה. לכן פריסה אחת מתואמת (בעלים).

### 4.4 שפה: `html lang`/`dir` נכונים ב-HTML הסטטי (G-07)

| אפשרות | תיאור | סיכון | פסק |
|---|---|---|---|
| **L1 — שכתוב postbuild** | סקריפט `scripts/set-html-lang.js` שמחובר ל-`postbuild` (ליד `copy-shells.js`) וקורא את רישומי הנתיבים הקיימים (`EN_PAGES`, `GLOBAL_EN_SSR_SEGMENTS`, `/en/**`) ומחליף את `<html lang="he" dir="rtl"` ב-`lang="en" dir="ltr"` בקובצי `out/**/index.html`. ל-`<html>` כבר יש `suppressHydrationWarning` (`layout.js:62`) | נמוך. בלי הזזת קבצים; ניתן להסרה; נכשל בבנייה אם רישום ו-HTML לא תואמים | **מומלץ (D-6)** |
| L2 — route groups עם root layouts נפרדים | `(he)` ו-`(intl)` עם `<html>` משלהם | גבוה: Next דורש להסיר את `app/layout.js` העליון ולהזיז את כל המסלולים העבריים לקבוצה (הזזת קבצים, התנגשות עם שינויי ה-working tree שפורסמו ב-28.12 ועדיין אינם ב-git — 65 רשומות) | לא עכשיו |

הסקריפט המוקדם ב-`layout.js:64-69` ימשיך לתקן מיד לפני ציור ראשון בדפדפן. **הרחבה (CS-B1, נתונים בלבד ב-`src/lib/globalEnPaths.js`):** הסגמנט `en` + 23 הסגמנטים הראשונים של דפי ה-alias האנגליים (הרשימה נגזרת מהמדידה, לא ידנית; מאומתת ב-`check-chrome`). **8 הסגמנטים הקיימים (`whatsapp-mcp`, `whatsapp-mcp-vs-whatsapp-web`, `whatsapp-api`, `whatsapp-api-for-ai-agents`, `whatsapp-api-for-developers`, `whatsapp-api-vs-meta-cloud-api`, `whatsapp-business-api`, `whatsapp-cloud-api`) אינם משתנים.** הערת המקור בקובץ מציינת שהרשימה צרה בכוונה כדי שה-SEO הישראלי לא ישתנה — לכן ההרחבה היא רק לסגמנטים שתוכנם אנגלי בלבד ושאין להם מקביל עברי באותו סגמנט ראשון. שני חריגים שאי אפשר לטפל בהם במנגנון זה: `/privacy/en/` (ראשון `privacy` משותף ל-`/privacy/` העברי) ו-`/PriceList/MetaPricing/` (ראשון `PriceList` משותף) — נשארים כפי שהם עד Phase 2.

### 4.5 Canonical, hreflang ו-x-default

**כללים:**
1. canonical עצמי, אבסולוטי, `https`, עם סלאש סופי, בכל דף חדש; canonical בדפים קיימים — ללא שינוי.
2. רישום זוגות יחיד (הרחבת `EN_PAGES` ב-`src/lib/enPages.js` או `INTL_PAIRS` חדש) שממנו נגזרות **שתי** הצהרות ה-hreflang — כך ההדדיות מובטחת בבנייה. סקריפט `scripts/audit-hreflang.js` (חדש) נכשל על כל הצהרה ללא חזרה, ללא self-reference או עם יעד לא-קנוני.
3. מדיניות x-default: זוג עברית↔אנגלית → x-default = האנגלית (כמו זוגות הפתרונות הקיימים); דף אנגלית בלבד → `en` + x-default לעצמו; דף עברית בלבד → **ללא hreflang** (לא מוסיפים).
4. אין hreflang לפי אזור (`en-GB`, `en-IN`) בשלב זה — תוכן זהה, ללא ערך.

**שינויים מוצעים בדפי עברית (כולם הוספת `<link rel="alternate">` בלבד, באישור — R-1):**
| דף | תוספת |
|---|---|
| `/` | `hreflang="he"` (עצמי), `hreflang="en"` → `/en/`, `x-default` → `/en/` |
| `/PriceList/` | `he` עצמי, `en` → `/en/pricing/`, `x-default` → `/en/pricing/` |
| `/about/` | תיקון: `he` בלבד + `en` → `/en/about/` (הסרת ההצהרה שלו כ-en וכ-x-default על עצמו) |
| `/ContactUs/` | `he` + `en` → `/en/contact/` |

**שלבי פריסה מומלצים (להקטנת סיכון):** Stage 2a (**Phase 1**, CS-B3/B6) — `/en/` עולה עם hreflang עצמי בלבד (`en` + x-default עצמי) ובלי שום שינוי בדפי עברית. Stage 2b (**Phase 2**, R-1) — אחרי 2-4 שבועות ללא חריגות ב-GSC (מקטע ישראל), מוסיפים את תגי ה-hreflang ההדדיים בדפי העברית. החזרה: הסרת 2-4 תגי `<link>`.

**תיקוני hreflang בדפים קיימים** (G-08) — כולם בצד האנגלי או ב-`<link>` חסרים, ללא שינוי בגוף: `/privacy/` מחזיר ל-`/privacy/en/`; `/שיווק-בוואטסאפ/` ו-`/שיווק-בוואטסאפ-לעסקים/` — לקבוע את הקנוני; `/developers/` — להצהיר `en` בלבד (+ x-default) או להחליט על דף אנגלי נפרד.

### 4.6 Sitemaps ו-robots

- קובץ חדש `public/sitemap-en.xml` רק עבור `/en/**` (CS-B6). **מוגש כ-sitemap נפרד ב-GSC ומוזכר בשורת `Sitemap:` אחת נוספת ב-`robots.txt`**; `public/sitemap.xml` (האינדקס הקיים) ושאר קובצי ה-sitemap לא משתנים (פרט לתיקוני היגיינה של G-15 — Phase 2, באישור). היתרון: דוח הכיסוי של GSC לדפי האנגלית נפרד ממדידת האתר הישראלי.
- כתובות האנגלית הקיימות נשארות במקומן (`sitemap-pages.xml`, `sitemap-developers.xml`) — לא מכפילים.
- `robots.txt`: תוספת שורת `Sitemap: https://gambot.co.il/sitemap-en.xml` בלבד (אין `Disallow` שחל על `/en/`; אין שינוי בהרשאות 18 סורקי ה-AI).
- עדכון `lastmod` אמיתי בלבד.

### 4.7 מעבר שפה

- בצד האנגלי (דפי `/en/**`, ה-alias והאשכול): קישור `<a hreflang="he" lang="he" href="<מקביל עברי>">עברית</a>` מבוסס רישום הזוגות. אם אין מקביל עברי — לא מציגים מתג (בלי "מבוי סתום").
- בצד העברי: **ללא שינוי** כרגע — המתג הקיים (החלפה בהקשר + `localStorage`) ממשיך. הוספת קישור ישיר לאנגלית בדפי עברית היא שינוי בדף ישראלי ותידון אחרי Stage 2b.
- אין הפניה לפי IP או `Accept-Language`. אופציה לשלב מאוחר: באנר סגיר "View in English" למבקרים לא-ישראלים בדפים עבריים — רק אם הנתונים מראים תנועה בינלאומית על דפים עבריים.
- `LangSync` (CS-B4, רכיב משותף — change-set נפרד): בדפי `/en/**` השפה נקבעת מה-URL בלבד (שורה ראשונה: `if (path.startsWith('/en/')) { applyLang('en'); return; }`) — לא `localStorage` ולא גיאוגרפיה, ולא קריאות לשלושת ספקי ה-IP. אין שינוי בהתנהגות שאר הנתיבים. **עיקרון:** שפת הממשק של המבקר אינה קובעת מדינת עסק, מטבע או זכאות לפיצ'רים (ראו `INTERNATIONAL_SIGNUP_JOURNEY.md` §3).
- **תופעת לוואי ידועה (R-12, דפי ה-alias הקיימים בלבד):** עדיפות `localStorage` על רשימת הנתיבים ב-`LangSync` אינה משתנה, ולכן מבקר שמסומן אצלו `gambot_lang=he` שיגיע לדף alias אנגלי יראה הבהוב LTR→RTL אחרי ה-hydration (ה-HTML הסטטי כבר אנגלי). בדפי `/en/**` אין הבהוב — ה-URL קובע. נבדק ידנית לפני פריסה.
- מתג השפה בצד האנגלי מנווט לדף המקביל לפי `EN_PAGES`; אם אין מקביל — לא מוצג מתג.

### 4.8 ניווט, Footer ו-CTA באנגלית

- **`NavbarEn`/`FooterEn` רכיבים חדשים** (לא ענף בתוך `Navbar.js`/`Footer.js`), נבחרים לפי נתיב ב-`SiteChrome.js` (CS-B2). SSR באנגלית וקישורים **רק** ליעדי אנגלית קיימים/חדשים. ה-Navbar/Footer העבריים ו-`navSha`/`footerSha` שלהם — זהים בית-לבית (`check-chrome`).
- **מבנה הניווט משקף את המיצוב הכפול:**
  - **Platform** (קטגוריה א — all-in-one WhatsApp Business Platform): Features (קיים: broadcast, bot, CRM/inbox לפי דפי EN קיימים), Pricing (`/en/pricing/`), Coexistence (`/en/whatsapp-coexistence/`), Compare → WATI alternative.
  - **For AI agents & developers** (קטגוריה ב — תשתית לסוכני AI): MCP (`/whatsapp-mcp/`), AI agents (`/whatsapp-api-for-ai-agents/`), REST API (`/whatsapp-business-api/`, `/developers/?lang=en`), Muse (`/muse-whatsapp/en/` — מרגע פרסום).
  - **Company:** About, Contact (`/en/about/`, `/en/contact/`), Legal (`/privacy/en/`; `/TermOfUse/en/` ו-`/TermOfPayments/en/` **רק אחרי שפורסמו** — היום 404).
  - מדריכי `/guide/*` בעברית בלבד — לא מקשרים מהאנגלית עד שיהיה מקביל. אין טלפון/WhatsApp ישראלי בצד האנגלי (D-9).
- **מדיניות CTA:** `https://gambot.co.il/OnboardingProcess/?lang=en&market=intl&cta=<placement>_<page>` — **רק** מ-`NavbarEn`/`FooterEn` ומדפי `/en/**` החדשים. **בלי `utm_*` בקישורים פנימיים** (ב-GA4 הם דורסים את מקור הביקור המקורי; מקור הרשמה נשמר ב-first-touch וב-`attribution`; `utm_*` שמורים לקישורים חיצוניים שאנו שולטים בהם). `market=intl` נקרא רק במצב ההרשמה הבינלאומי (CS-D2, אחרי D-19) ובלעדיו אינו משנה כלום; `lang=en` נקרא כבר היום ב-`LangSync`. **CTA בדפי EN קיימים (`_common.js:2`, `mcpPlatforms.js:18`) אינו משתנה** — הוא פונה גם למפתחים ישראלים, ושינויו יהפוך להם את שפת האשף ואת המטבע המוצג (D-22).
- שער חדש בסדר הפריסה: B1+B2+B4 לפני B3, כדי ש-`/en/` לא יעלה עם ניווט עברי/ישראלי.

### 4.9 מחירים — מקור אחד

- **עדכון סבב 2:** `/en/pricing/` הוא **דף חדש ועצמאי** (CS-B5) — **לא** `PriceListPage` עם prop. הסיבה: `PriceListPage.js` משותף לדף העברי; ענף EN בתוכו נוגע במחירון הישראלי (R-11 בוטל). הדף קורא מקטלוג קטן יחיד `src/lib/pricing/usdPlans.js` ומציג **USD בלבד** (הכרעת בעלים D-3), ללא `₪`; פריטי שירות שקיימים רק ב-ILS (הטמעה/הדרכה, `PriceListPage.js:63`) אינם מוצגים עד החלטה.
- אין יצירת מחירים חדשים: הקטלוג מעתיק **רק** את טבלת ה-backend (`OnboardingV1Controller.cs:1043-1054`: USD 51/103/184, SIM 10; שנתי = חודשי×0.8×12 + SIM×12; שמות התוכניות Growth/Pro/Business לפי `src/lib/planNames.js` — קובץ שפורסם ב-28.12 אך אינו ב-git, ולכן תלוי ב-P-0) כדי שהמחיר המוצג = המחיר שהסוכן/האשף יחייבו. כדי לשמור על "אין שכפול" **בלי לשכתב את קבצי ההרשמה** מוסיפים **בדיקת זהות (guard)** — `check-pricing-parity` משווה את הקטלוג לטבלת ה-backend (ולערכי `LanguageContext`/÷3.5) ונכשל על סטייה. איחוד ל-`catalog` אחד של 9 הקבצים נשאר אופציה ל-Phase 3 עם בדיקות "golden" (סיכון גבוה: נוגע ב-`PlanSelection`/`AddPayment`/`PlanOfferModal`).
- אופציה עתידית (דורשת Deploy ל-backend ולכן באישור): endpoint ציבורי לקריאה בלבד שמחזיר את הטבלה, ו-`prebuild` שמייצר ממנו JSON לאתר.
- JSON-LD `Offer` רק עם מחירים זהים לטבלת השרת.

### 4.10 Structured Data

- `layout.js` מזריק Organization+WebSite בכל דף, כולל "Israel's leading … Official Meta Partner" ו-SearchAction ל-`/?s=` (כתובת שאינה קיימת). בדפי `/en/` ובדפי האנגלית הקיימים זה לא מתאים. **פעולה (R-2, ב-Phase 2 בלבד — D-21, בשינוי נפרד באישור):** ניסוח עובדתי ב-JSON-LD הגלובלי בלי הסופרלטיב "Israel's leading" ועם "Official Meta Partner" (D-1 הוכרע) — למשל "Gambot — Official Meta Partner · WhatsApp Business API platform", `areaServed: Worldwide` והסרת SearchAction שאינו קיים. זו שינוי בתוכן מטא-דאטה בלבד בדפים העבריים — מדווח כסיכון נמוך.
- פר דף חדש: `WebPage`/`SoftwareApplication` (עם `offers` תואמי מחירון בלבד), `FAQPage` רק לשאלות גלויות, `BreadcrumbList`. אין `aggregateRating`/`review` ללא נתונים אמיתיים.

### 4.11 ביצועים וקונסנט

- דפי `/en/**` לא מפעילים את שלושת ספקי ה-IP (`ClientLayout.js:45-47`) — השפה נקבעת מה-URL. לבדוק (D-7) אם להמשיך להשתמש בהם בדפים הקיימים ללא הסכמה.
- יעדי CWV: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 במובייל; אין תלות בקריאות צד שלישי לפני ציור.

### 4.12 החזרה לאחור (Rollback)

| שלב | מנגנון |
|---|---|
| דפים חדשים | הסרת התיקיות `src/app/en/**` + החזרת שורות ה-redirect + הסרת `sitemap-en.xml` מהאינדקס |
| `firebase.json` | revert של ה-hunk; Hosting שומר היסטוריית גרסאות לשחזור מהיר (באחריות הבעלים) |
| תגי hreflang בדפי עברית | הסרת 2-4 שורות |
| postbuild lang | הסרת השורה מ-`postbuild` |
| `SiteChrome.js` (בחירת Nav/Footer) | revert של הקובץ — חזרה לרכיבים הקיימים; `NavbarEn`/`FooterEn` יכולים להישאר |
| `globalEnPaths.js` (סגמנטי SSR) | revert קובץ הנתונים |
| `ClientLayout.js` (`LangSync`) | revert של early-return/מתג |
| אירועי אנליטיקס | דגל `NEXT_PUBLIC_INTL_ANALYTICS` (ראו `INTERNATIONAL_ANALYTICS_PLAN.md`) |

---

## 5. טבלת שינויים → קבצים → סוג

| שינוי | קבצים | סוג | נוגע בדפי ישראל? |
|---|---|---|---|
| החלפת redirect | `firebase.json`, `scripts/generate-legacy-en-redirects.js` (חדש) | תשתית | רק כבדיקת regression של `/en/<R>` |
| דפי `/en/**` | `src/app/en/**` (חדש), רכיבי EN חדשים | חדש | לא |
| `lang`/`dir` | `scripts/set-html-lang.js` (חדש), `package.json` (`postbuild`), `globalEnPaths.js` | תוספתי | לא |
| `LangSync` ל-`/en/` (CS-B4) | `src/components/ClientLayout/ClientLayout.js` | תוספתי (early-return + מתג) | לא — רק נתיבי `/en/` |
| הרחבת סגמנטי SSR אנגליים (CS-B1) | `src/lib/globalEnPaths.js` | נתונים | **כן, בגבול:** `<html lang>` ו-nav של 23 דפי EN (לא עברית) |
| Nav/Footer אנגליים (CS-B2) | `src/components/Navbar/NavbarEn.js`, `Footer/FooterEn.js` (חדשים), `src/components/ClientLayout/SiteChrome.js` (בחירה לפי נתיב) | חדש + ניתוב לפי נתיב | לא — ברירת המחדל = הרכיבים העבריים הקיימים |
| hreflang | Phase 1: `audit-hreflang.js` (בדיקה בלבד) + self-hreflang בדפי `/en/**` החדשים; Phase 2: `src/lib/enPages.js`/`pageMeta.js` | Phase 1 תוספתי בדפים חדשים בלבד; Phase 2 משנה head | Phase 1: לא · Phase 2: **כן** — תגי `<link>` בלבד (R-1) |
| JSON-LD | Phase 1: ברמת דף בדפי `/en/**` החדשים. הגלובלי ב-`src/app/layout.js` — **Phase 2 (R-2, D-21)** | Phase 1 חדש; Phase 2 שינוי ניסוח | Phase 1: לא · Phase 2: **כן** — מטא-דאטה בלבד |
| sitemap | `public/sitemap-en.xml` (חדש), `public/robots.txt` (שורת `Sitemap:`); `sitemap.xml` ללא שינוי | תוספתי | לא |
| מחירים | `src/app/en/pricing/*` + `src/lib/pricing/usdPlans.js` (חדשים) + `check-pricing-parity`; **ללא נגיעה** ב-`PriceListPage.js`/`LanguageContext.js` | חדש | לא |
| אנליטיקס והרשמה | ראו `INTERNATIONAL_ANALYTICS_PLAN.md`: `attribution` (CS-D1), מצב `market=intl` (CS-D2), אירועים (CS-D3) | תוספתי | **כן** — אשף משותף (R-3a/b/c) |

---

## 6. סיכונים ומיתון

| סיכון | מיתון |
|---|---|
| החלפת ה-catch-all שוברת `/en/<slug>` ישנים | רשימה מפורשת שנוצרת מהמסלולים הקיימים + בדיקת השוואה מלאה לפני פריסה |
| hreflang בדפי עברית משנה את החשיפה בישראל | Stage 2a/2b; ניטור GSC לפי מדינה; החזרה בהסרת תגים |
| `/en/` מתחרה בדף הבית העברי על שאילתות מותג | hreflang נכון + תוכן שונה בעליל; ניטור |
| חפיפה בין `/en/pricing/` ל-`/PriceList/MetaPricing/` | מפת כוונות §4.2 + D-15 |
| חריגת מכסת redirects / גודל קונפיג | אימות באמולטור מראש; חלופת glob/regex |
| `.co.il` כאיתות גיאוגרפי לישראל | מוכר; מדידה אחרי 90 יום; D-10 |
| "קיים" נתפס כ"נחשף" — דפי `/en/` לא מופיעים בפועל בשווקי היעד | סולם C/P/I/G + ייצוא GSC לפי מדינה (`GSC_INDEXING_CHECKLIST.md`); הצלחה = חשיפה לפי מדינה, לא עצם האינדוקס |
| תוכן חופף/כפול בכוונת חיפוש | מפת כוונות (§4.2) + `CONTENT_OVERLAP_MAP.md`; בדף חדש — בדיקת כוונה לפני יצירה; אין מחיקה/איחוד לפני נתונים |
| שינוי ברכיב משותף פוגע במנוע הישראלי | change-set נפרד לכל רכיב (`ISRAEL_REGRESSION_CHECKLIST.md` §10), `check-chrome`/`compare-baseline`, rollback לכל אחד |

---

## 7. מה נדרש לאמת לפני מימוש

1. תחביר `source` ב-Firebase Hosting לשלילה (extglob) ומגבלות גודל/ספירה — באמולטור מקומי בלבד.
2. התנהגות `/en` בלי סלאש עם `cleanUrls: true`.
3. ש-`copy-shells.js` אינו מושפע מתיקיית `en/` חדשה.
4. שהסקריפט `set-html-lang.js` אינו מתנגש עם `suppressHydrationWarning` ועם הסקריפט המוקדם.
5. שה-`out/` של הבעלים מכיל את מצב ה-working tree הרצוי לפני Phase 1 (G-14, P-0). **מאומת ב-2026-12-28:** `out/` זהה לאתר החי ב-274 כתובות; ה-WT החי אינו ב-git — נשאר P-0.
6. שבחירת `NavbarEn`/`FooterEn` ב-`SiteChrome.js` לא משנה את ה-HTML של אף דף עברי (`navSha`/`footerSha` זהים) ושאין צרכן נוסף של `Navbar.js`/`Footer.js` (נבדק: `SiteChrome.js` הוא היחיד שמייבא אותם).
7. שמנגנון הסגמנט הראשון ב-`globalEnPaths.js` תומך בסגמנט `en` ללא תופעת לוואי על `/en/developers` (redirect קיים) וללא התנגשות עם `cleanUrls` (R-16).
8. שדפי `/en/**` מחזירים 200 עם `trailingSlash: true` ב-`firebase emulators:start --only hosting` ושקובצי `out/en/**` נוצרים בבנייה.
