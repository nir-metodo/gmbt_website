# baseline/ — צילום מצב לפני כל שינוי בינלאומי (2026-12-28)

קבצים אלה הם נקודת ההשוואה של `ISRAEL_REGRESSION_CHECKLIST.md`. הם נוצרו בקריאה בלבד מהייצוא הסטטי האחרון (`gmbt_website/out/`, build של 07:30 שעון ישראל) ומסריקה חיה של https://gambot.co.il.

**עודכן ב-2026-12-28 אחרי הפרסום של הבעלים (05:43 GMT, `Last-Modified` בכל הדפים).** ה-baseline הראשון (01:00) נוצר *לפני* הפרסום; לפי הכלל שנקבע כאן — פרסום לפני Phase 1 מחייב baseline חדש — הוא הופק מחדש עם אותם סקריפטים, והמקור הישן נשמר ב-`archive/pre-deploy-2026-12-28-0100/` (כולל `inventory_out.json` ו-`live_crawl.json` של אז). **ה-`out/` הנוכחי זהה לאתר החי:** ב-274 כתובות שנסרקו — title, description, canonical ו-robots זהים (`tools/verify_live_matches_out.js`). מה שהפרסום שינה לעומת ה-baseline הישן: חמש כתובות חדשות (`/muse-whatsapp/`, `/muse-whatsapp/en/`, `/TermOfUse/en/`, `/TermOfPayments/en/`, `/one-time-broadcast-terms/en/`); hreflang ב-4 דפי משפט; טקסט ראשי ב-5 דפים (`/data-deletion/`, `/privacy/en/`, `/whatsapp-mcp/`, `/whatsapp-mcp/muse/`, `/קמפיין-בוט-וואטסאפ/`); קישורים פנימיים ב-39 דפים (בעיקר אשכול MCP/API). **אף דף ליבה עברי לא השתנה** (title, description, canonical, robots, hreflang, JSON-LD, טקסט — זהים). **חשוב:** ה-working tree שפורסם **אינו ב-git** (HEAD = `191fa6e`, 2026-12-23) — ה-baseline שבתיקייה הזו הוא התיעוד היחיד של מה שחי כרגע, עד שהבעלים יעשה commit (P-0).

| קובץ | תוכן | שימוש |
|---|---|---|
| `pages-baseline-2026-12-28.json` | 287 דפים: title, description, H1, canonical, robots, hreflang, ogLocale, סוגי JSON-LD ו-hash שלהם, מספר מילים, `mainTextSha` (hash של טקסט `<main>` מנורמל), `headSha` (hash של ה-`<head>` בלי hashes של build) | דפי עברית חייבים להישאר זהים (פרט לתוספות מאושרות R-x) |
| `firebase-redirects-baseline-2026-12-28.json` | 77 ה-redirects ב-`firebase.json` (source, destination, type) | כל `/en/<R>` הישן חייב להמשיך להניב אותה הפניה (למעט היעדים החדשים המאושרים) |
| `sitemap-urls-baseline-2026-12-28.json` | 253 הכתובות הייחודיות ב-5 ה-sitemaps החיים (לפי sitemap; כתובת שמופיעה גם ב-`video-sitemap.xml` נספרת תחת ה-sitemap הראשון שבו נמצאה) — תואם ל-253 ש-GSC מדווח ל-`sitemap.xml` | אף כתובת לא נעלמת (הוספות מותרות; תיקון G-15 מחייב אישור — החלטה D-24 ב-`PHASE1_IMPLEMENTATION_PLAN.md`; ראיות ב-`GSC_INDEXING_CHECKLIST.md` §6.9–6.10) |
| `analytics-events-baseline-2026-12-28.json` | 18 שמות אירוע וקובצי הקריאה שלהם | אף אירוע/אתר קריאה קיים לא נעלם (הוספות מותרות) |
| `gsc/` | **ייצוא T0 מ-Search Console (2026-12-28)** כפי שהתקבל מהבעלים: Performance (כל המדינות + ישראל), Page indexing, More sample links (xlsx) + 4 צילומי מסך (Sitemaps, Links, Core Web Vitals, HTTPS). אין בהם PII | קלט ל-`tools/gsc_*.js`; ניתוח ב-`GSC_INDEXING_CHECKLIST.md` §6 |
| `archive/pre-deploy-2026-12-28-0100/` | ה-baseline, האינוונטר והסריקה החיה **לפני** הפרסום של 05:43 GMT | השוואה היסטורית (מה השתנה בפרסום) — לא להשוות אליו שינויי Phase 1 |
| `tools/` | הסקריפטים ששימשו להפקת הנתונים (כולל `gsc_dump.js`, `gsc_lib.js`, `gsc_pages_norm.js`, `gsc_summary.js`, `verify_live_matches_out.js`) | שחזור |

## baseline גרסה 2 (מתוכנן — CS-A1, לא קיים עדיין)

ה-baseline הנוכחי (v1) מכסה תוכן, `<head>`, redirects, sitemaps ואירועים. **הוא אינו מכסה את מעטפת האתר (Header/Footer) ואת `lang`/`dir`** — בדיוק הרכיבים המשותפים ש-Phase 1 נוגע בהם (`ISRAEL_REGRESSION_CHECKLIST.md` §10). לכן `CS-A1` מוסיף ל-`make_baseline.js`/`scripts/regression/` שדות ל-**כל** 287 הדפים:

| שדה | משמעות | למה |
|---|---|---|
| `htmlLang`, `htmlDir` | הערכים ב-`<html>` של ה-HTML הגולמי | `CS-A3` משנה אותם **רק** ל-`/en/**` ול-23 דפי alias; בדפי עברית — חייבים להישאר `he`/`rtl` |
| `navSha` | hash של טקסט+קישורי `<nav>` מנורמל | `CS-B2` מוסיף `NavbarEn` — ה-`navSha` של דפי עברית חייב להישאר זהה |
| `footerSha` | כנ"ל ל-`<footer>` | `FooterEn`; ה-`Footer.js` עם קישורי משפט EN כבר חי מאז הפרסום של 2026-12-28 (ולכן נכלל ב-baseline זה) |
| `chromeSha` | `navSha + footerSha` | חתימה מהירה לבדיקת "הרכיב המשותף לא השתנה" |
| `ldSha` (קיים) | hash של JSON-LD | `CS-A3`/R-2: שינוי ב-`layout.js` ישנה אותו בכל 287 הדפים — אסור ב-Phase 1 |

**מתי להפיק baseline v2:** מיד לפני ה-change-set הראשון (CS-A1), מה-build וה-live העדכניים באותו רגע — **ואם הבעלים מפרסם שוב לפני כן, שוב מחדש** (כל פרסום מחייב baseline חדש; שחזור: `tools/` לפי הסדר להלן); המשך השוואה תמיד מול v2 (לא מול v1). הקבצים הנוכחיים (v1 אחרי הפרסום של 2026-12-28) נשארים ככלי להשוואה היסטורית ל"מצב ייצור לפני Phase 1".

**סולם אינדוקס:** `gen_inventory.js` מפיק את עמודת "C / P / I / G" ב-`GLOBAL_URL_INVENTORY.md` (C = קיים בקוד, P = חי בפרודקשן, I = אינדקסבילי, G = נחשף בפועל). **העמודה G מולאה מייצוא T0** (`gsc/`, דרך `tools/gsc_pages_norm.js`): `G✓N` = N חשיפות ב-6 חודשים (כל המדינות), `G✗0` = אינדקסבילי ולא הוצג, `G⏳` = פורסם אחרי חלון הייצוא; "?" רק אם אין קובץ GSC. חשיפה **לפי מדינת יעד** נשארת פתוחה עד ייצוא X-1 (`GSC_INDEXING_CHECKLIST.md`).

## שחזור (סדר הרצה)

הסקריפטים ב-`tools/` נכתבו כסקריפטי Phase 0 ויש בהם נתיבים קבועים (`C:/temp/global_audit/...` ונתיב הריפו). ב-Phase 1 הם מיועדים לעבור שדרוג ל-`scripts/regression/` עם פרמטרים:

1. `inventory_out.js` — מנתח את `out/**/index.html` → `inventory_out.json`.
2. `live_crawl.js` — סריקת קריאה בלבד של האתר החי וה-sitemaps → `live_crawl.json`.
3. `hreflang_audit.js` — בדיקת הדדיות hreflang.
4. `make_baseline.js` — מפיק את `pages-baseline` ואת `firebase-redirects-baseline` (מחייב `inventory_out.json`); `make_sitemap_events_baseline.js` — מפיק את `sitemap-urls-baseline` ו-`analytics-events-baseline` (מחייב `live_crawl.json`).
5. `verify_live_matches_out.js` — מוכיח שה-`out/` זהה לאתר החי (title/description/canonical/robots); אם יש הבדל — אין להשתמש ב-baseline.
6. אם יש ייצוא GSC: `gsc_dump.js <תיקיית gsc/>` ← `gsc_pages_norm.js` (מפיק `_gsc_norm.json`) ← `gsc_summary.js` (המספרים שבסעיף 6 של `GSC_INDEXING_CHECKLIST.md`).
7. `gen_inventory.js` — מפיק את `GLOBAL_URL_INVENTORY.md` (כולל עמודת G אם קיים `_gsc_norm.json`); `gen_en_map.js` — טבלאות מפת ה-URL האנגלית.

## הערות

- `title`/`description`/`h1` מפוענחים מ-HTML entities (`&amp;` → `&`).
- `mainTextSha`: ניתוח טקסט ללא `<script>`/`<style>`; שינוי ב-nav/footer אינו משנה אותו.
- אין בקבצים נתוני לקוחות או PII.
