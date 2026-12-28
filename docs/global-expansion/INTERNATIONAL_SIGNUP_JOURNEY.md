# INTERNATIONAL_SIGNUP_JOURNEY — מסע ההרשמה הבינלאומי: מהמלצת סוכן AI ועד חיוב ב-USD

**סטטוס:** ממצאים + תכנית בדיקה (נוסף בעקבות הנחיית הבעלים, סעיף 7). **נבדק בקריאת קוד ובקריאות GET ציבוריות בלבד: לא נוצר חשבון, לא נשלחה קריאה כותבת, לא בוצע חיוב, לא נעשה שימוש בכרטיס.** בדיקת E2E אמיתית מחייבת אישור בעלים (סעיף 7). תאריך בדיקה: 2026-12-28.

**המסקנה בשורה אחת:** המסלול "סוכן-מוביל" (`/api/v1/onboarding/*` + כלי ה-MCP `*_self_serve`) כבר גלובלי ברובו, ואילו אשף ההרשמה באתר (`gambot.co.il/OnboardingProcess/`, ואליו מובילים כל ה-CTA) בנוי סביב ישראל: מטבע ואזור זמן נגזרים משפת הממשק, מזהה החברה חייב להיות 9 ספרות, אין שדה מדינה, ואין שליחת attribution. לכן עמוד `/en/` שמוביל לאשף הנוכחי יפיק הרשמות בעיקר מבעלי עסקים שיש להם מזהה בן 9 ספרות — ולא את קהל היעד.

---

## 1. שני מסלולים, שני מצבים

| | מסלול A — סוכן AI (API/MCP) | מסלול B — אשף האתר (אדם) |
|---|---|---|
| כניסה | `gambot_create_trial_account_self_serve` → `POST /api/v1/onboarding/create-trial-self-serve` (`gmbt_mcp/src/tools.ts:5098-5128`) | `https://gambot.co.il/OnboardingProcess/` (Next.js, `src/components/OnBoard/*`) → `POST /api/Webhooks/createNewTrialSubscription` (`Verification.js:355`) |
| מדינה | `companyInfo.country` (ISO-3166, מומלץ; אופציונלי) | **אין שדה מדינה**; לא נשלח `country` (payload ב-`Verification.js:280-327`) |
| אזור זמן | `companyInfo.timezone` (IANA) → אחרת נגזר מהמדינה → אחרת `Asia/Jerusalem` (`OnboardingV1Controller.cs:1031`, `tools.ts:4041`) | נבחר ידנית; **ממשק בעברית קובע אוטומטית `Asia/Jerusalem`** (`BasicInfo.js:53-61`) |
| מטבע | השרת מחליט: ישראלי ⇒ ILS, אחרת USD (`ApplyServerPricing`, `OnboardingV1Controller.cs:1056-1073`); המחירים מטבלת השרת (`:1043-1054`) | **נגזר משפת הממשק** (`LanguageContext.js:37-39`, `PlanSelection.js:16-27`, `Verification.js:77`); השרת מתערב רק לישראלים (`ApplyIsraeliBilling`, `FirebaseService.cs:59225`) ולא מנרמל מחיר/מטבע ללא-ישראלים |
| מזהה חברה | "חייב להכיל ספרות" (`OnboardingV1Controller.cs:395-397`) | **בדיוק 9 ספרות** (`BasicInfo.js:164`, בשימוש ב-`:218`) |
| Attribution | `attribution{channel:"mcp", mcp_client, …}` נשלח ונשמר | **לא נשלח** — למרות שהשרת מקבל (`GambotController.cs:45016-45018`, `RecordWebSignupAttributionAsync` ב-`:40209-40216`) והאתר כבר אוסף first-touch (`src/lib/track.js:66-93`). אשף האפליקציה (`app.gambot.co.il`, `gmbt_frontend/src/utils/signupAttribution.js`) כן שולח |
| אירועי מדידה | — (נמדד בצד השרת) | רק Meta Pixel `CompleteRegistration` (`Verification.js:368`); **אין אירועי GA4 באשף** ובדף `complete-waba` |

הערה: קיימים שני אשפים — באתר (`gambot.co.il/OnboardingProcess/`, מוגש ע"י Next.js; אומת ב-GET) ובאפליקציה (`app.gambot.co.il/OnboardingProcess`, `gmbt_frontend/src/App.js:1092`). כל קישורי ה-CTA באתר מובילים לראשון. מי מקבל כמה תנועה — לבדוק ב-GA4/לוגים (פריט פתוח V-9).

---

## 2. מפת המסע, שלב אחר שלב

| # | שלב | מצב היום (מקור) | פער / סיכון לבינלאומי | נדרש | שלב ביצוע |
|---|---|---|---|---|---|
| 1 | סוכן ממליץ על Gambot | `llms.txt`, רישומי MCP, דפי `/whatsapp-mcp/*` | הרישום הרשמי מיושן (1.9.1 ללא `remotes`); אין מדידת GEO פר-שוק | `MCP_GEO_DISTRIBUTION_PLAN.md` | Phase 1 (מדידה) / Phase 2 |
| 2 | חיבור הסוכן ל-MCP | שרת מאוחסן `mcp.gambot.co.il/mcp` (OAuth), או `npx gambot-mcp`; הכלים `*_self_serve` ציבוריים ללא טוקן | נבדק `/health` (255 כלים); אין חסם | — | — |
| 3 | פתיחת חשבון ניסיון | מסלול A: `companyName`+`companyIdNumber` (ספרות) חובה; `country`/`timezone` מומלצים | (א) המשמעות של `companyIdNumber` ("ח.פ/ת.ז") לא מוסברת לעסק זר — נדרש "מספר רישום/מס כלשהו עם ספרות"; (ב) `country` אופציונלי — בלעדיו אין מדינה שמורה בארגון, ובקריאות API/MCP מספר בפורמט מקומי נדחה כ"דו-משמעי" (`tools.ts:23`), ובשירות הדיוור החד-פעמי מספר ללא קידומת נקרא כמספר נייד ישראלי ("legacy callers", `OneTimeBroadcastService.cs:405-418`; האתר שולח `+E164`, ולכן הסיכון הוא בעיקר לקוראי API). שירותי ה-SMS הישראליים (`SmsCampaignService.cs:64-72`, `MultisendService.cs:82-90`) מנרמלים בכוונה לפורמט ישראלי — מחוץ לתחום | להבהיר לסוכן/בדף: איזה מספר לספק; לשלוח `country` תמיד | Phase 1 (תיעוד) |
| 3ב | פתיחת חשבון — אשף האתר | ראו סעיף 1 | מזהה 9 ספרות חוסם כמעט כל מזהה זר (דוגמאות לפורמטים — לאימות: UK 8 תווים, IN GSTIN 15 תווים, SG UEN 9–10 תווים עם אות); אין מדינה; אזור זמן ישראלי אוטומטי בעברית; דגל טלפון ברירת מחדל `il` (`BasicInfo.js`, `SimSelection.js:497`); `cleanIsraeliPhoneNumber` (`src/utils/phoneUtils.js:8-33`) מוסיף `972` למספרים עד 9 ספרות | מצב "בינלאומי" מפורש (סעיף 5) | Phase 1, Wave D (בכפוף לאישור) |
| 4 | חיבור מספר WhatsApp | אפשרויות: Coexistence (מספר WhatsApp Business קיים), מספר עצמי (BYO), רכישת מספר מ-Gambot (מראש, ללא ניסיון) — `SimSelection.js:14` "מוצע לכולם, כל מדינה" | זמינות Coexistence לפי מדינה — **לא מאומתת** (טענה צד-שלישי על ניגריה/דרום אפריקה 2026-04-15 לא בתצוגת Meta שנבדקה); זמינות מספרים של Twilio לפי מדינה ודרישות רגולציה — לא נבדקו; Embedded Signup v2/v3 הוצא משימוש ב-2026-10-15 (v4 "phone-number-first") — **לא אומת שהזרימה של Gambot עודכנה** | עמוד `/en/whatsapp-coexistence/` מבוסס מקורות; בדיקת מספרים ל-UK/DE/IN/ZA/AE/SG; בדיקת Embedded Signup בפועל | V-4, V-5, V-6 |
| 5 | חיבור Meta (Embedded Signup) | `wabaConnectUrl` → `gambot.co.il/complete-waba/…` (שלב אנושי) | `GAP_ANALYSIS_2026-12.md:11,47`: 50% מ-20 חשבונות נתקעים לפני חיבור Meta (מדגם קטן; לא ידוע אם בינלאומי) — אין מדידה שמראה איפה | אירועי GA4 ב-`complete-waba` (נפתח / הצליח / נכשל) | Phase 1, Wave D |
| 6 | אמצעי תשלום של Meta | חובה מההתחלה לכל הודעת תבנית (שגיאה 131042); **רק אדם** יכול להוסיף (`PaymentMethodsGuide.cs`: `meta.requiredAtStart=true`, `canBeAddedViaApi=false`) | כותרות סרטוני ההדרכה בעברית (`videoTitle`, `moreVideos[].title`) — שפת ההקראה לא נבדקה; זמינות אשראי/מטבע Meta לפי מדינת העסק — לא נבדקה | מדריך באנגלית (שלבים + צילומי מסך) ב-`/en/`; בדיקת הסרטון | Phase 2 (תוכן) |
| 7 | תקופת ניסיון | 30 יום, בלי כרטיס; מגבלות לכל התקופה: 100 תשובות AI, 150 שיחות בוט חדשות, 300 הודעות דיוור, 300 מיילים, 300 קרדיטי API/MCP (`TrialLimits.cs:25-33`, ציבורי ב-`GET /api/v1/trial-limits`) | עקבי בין API/מייל/אפליקציה; **דף התמחור באנגלית חייב לצטט אותם מהמקור** | בדיקת parity לערכי הניסיון מול `trial-limits` | Phase 1, Wave B |
| 8 | אמצעי תשלום של Gambot | קישור מאובטח (`gambot_create_payment_link`) או `add-payment-method`; אימות כרטיס מול Tranzila בסכום 1 ₪ ללא חיוב (`OnboardingV1Controller.cs:1082`) | **קבלת כרטיסים זרים, 3-D Secure ו-USD במסוף Tranzila — לא אומתו**; שפת דף הכרטיס המאוחסן — לא נבדקה | V-1, V-2 | חסם לפני קידום מכירות |
| 9 | חיוב ב-USD | טבלת USD 51/103/184 + SIM 10; חידוש `txn_currency_code = currency` (`FirebaseService.cs:63177`) | חשבונית: `country_code = "IL"` קבוע ללקוח (`:63210`, `:75881`); **הערת "Tranzila תחיל 0% מע"מ אם הוגדר" (`:62778`) היא הנחה לא מאומתת**; שפת החשבונית; "לפני מע"מ" באתר | החלטת רו"ח + בדיקת חשבונית בפועל | V-3 (חסם) |
| 10 | מדידה | GA4 + first-touch ב-`track.js` (כולל `locale`, `timezone`, `ai_channel`) | האשף לא מעביר את ה-first-touch לשרת ולא יורה אירועים | `INTERNATIONAL_ANALYTICS_PLAN.md` | Phase 1, Wave D |

---

## 3. מי קובע מה — שפה, מדינה, מטבע, זכאות

העיקרון שהוגדר: **שפת המשתמש לא קובעת אוטומטית מדינת עסק, מטבע או זכאות לתכונות.** המצב בפועל:

| אות | אשף האתר | מסלול API/MCP | צד שרת | עומד בעיקרון? |
|---|---|---|---|---|
| שפת ממשק | `?lang` > `localStorage` > נתיב > גיאו (אזור זמן/שפת דפדפן/3 API-IP) (`ClientLayout.js` — `LangSync`) | לא רלוונטי | `IsEnglishCustomer`: מטבע שאינו ILS ⇒ תקשורת באנגלית (`FirebaseService.cs:59190`) | חלקי — השפה נגזרת מגיאו, והמטבע מהשפה |
| מדינת עסק | לא נאספת | `companyInfo.country` (אופציונלי) | `IsIsraeliCustomer`: מדינה ← מספר WhatsApp ← אזור זמן ← טלפון איש קשר (`:59200-59219`); **שפה לא משתתפת** | מסלול A כן; מסלול B לא (אין קלט) |
| מטבע | משפה (`getCurrency`) | `ILS` אם ישראלי/מפורש, אחרת `USD` (**התיאור ב-`tools.ts:4049` מפרסם גם EUR/GBP, אך השרת הופך אותם ל-USD**) | web: מחיר/מטבע מהלקוח; ישראלי ⇒ ILS | A: כן; B: לא |
| אזור זמן | ברירת מחדל ישראל כשהממשק עברי | IANA/מדינה/ברירת מחדל ישראל | `IsraelTimeZones` משתתף בזיהוי "ישראלי" | חלקי |
| זכאות לתכונות | **לא נמצא שער לפי שפה** בקבצי האשף שנסקרו (`SimSelection.js:14`: רכישת מספר מוצעת "לכולם, כל מדינה") | אין | זמינות Coexistence/מספרים נקבעת ע"י Meta/Twilio, לא מוצגת למשתמש מראש | כן (אך חסר מידע מוקדם) |

**המשמעות:** ישראלי שגולש באנגלית רואה באשף מחירי $ אך מחויב ב-₪ (השרת מתקן) — התנהגות קיימת שאין לגעת בה. תושב חוץ עם ממשק עברי יקבל ₪ ותקשורת בעברית. הפתרון הנכון הוא קלט **מפורש** (מדינת עסק), לא היסק משפה/גיאו — אך הוא ייושם כ-opt-in (סעיף 5) כדי לא לשנות התנהגות ישראלית.

---

## 4. חסמים (B1–B12)

| ID | חסם | ראיה | חומרה | טיפול | שלב |
|---|---|---|---|---|---|
| B1 | מטבע ואזור זמן באשף נגזרים משפה | `LanguageContext.js:37-39`; `BasicInfo.js:53-61` | בינוני | מצב בינלאומי מפורש (סעיף 5) | Phase 1D (בכפוף לאישור) |
| B2 | מזהה חברה = 9 ספרות בדיוק | `BasicInfo.js:164,218` | **קריטי** לקטגוריה (א) (WATI-alternative) | הקלה רק במצב בינלאומי; ישראל נשארת 9 ספרות | Phase 1D |
| B3 | אין `country` ב-payload האשף ⇒ אין מדינה שמורה | `Verification.js:280-327`; `tools.ts:23`; `OneTimeBroadcastService.cs:405-418` | גבוה (כשלים שקטים אחרי ההרשמה) | שדה מדינה + שליחת `companyInfo.country` (תמיכה קיימת בצד שרת: `IsIsraeliCustomer`) | Phase 1D |
| B4 | אין `attribution` ב-payload האשף | `GambotController.cs:45016-45018`; `track.js` | גבוה (מדידה) | שורה אחת של payload; ללא שינוי בשרת | Phase 1D (שינוי קטן, נפרד) |
| B5 | עזר הטלפון ישראלי-צנטרי; דגל `il` כברירת מחדל | `phoneUtils.js:8-33`; `SimSelection.js:497` | בינוני | מטריצת בדיקות מספרים (סעיף 7); ברירת מחדל דגל לפי מדינה במצב בינלאומי | Phase 1D |
| B6 | כרטיסים זרים / USD / 3-D Secure בטרנזילה — לא אומת | `OnboardingV1Controller.cs:1082` | **קריטי** להכנסות | בירור מול Tranzila (V-1, V-2) | לפני קידום |
| B7 | חשבונית: `country_code="IL"`; מע"מ 0% — הנחה | `FirebaseService.cs:62778,63210,75881` | גבוה (ציות) | החלטת רו"ח + בדיקת חשבונית (V-3) | לפני קידום |
| B8 | סרטוני אמצעי תשלום Meta — כותרות עבריות | `PaymentMethodsGuide.cs` | בינוני | מדריך אנגלי | Phase 2 |
| B9 | תיאור כלי המפרסם EUR/GBP בעוד השרת מחייב USD בלבד | `tools.ts:4049` מול `OnboardingV1Controller.cs:1056-1073` | נמוך-בינוני (אמון) | תיקון תיאור — **שינוי בתיאורי כלים; רק כשינוי נפרד מאושר** | לא ב-Phase 1 |
| B10 | זרימת Embedded Signup אחרי ביטול v2/v3 — לא אומתה | Meta changelog (2026-10-15) | גבוה (חיבור Meta) | בדיקה בפועל (T-5) | Phase 1 (בדיקה) |
| B11 | אין אירועי GA4 באשף ו-`complete-waba` | grep: רק `fbq` ב-`Verification.js:368` | גבוה (מדידה) | אירועים לפי `INTERNATIONAL_ANALYTICS_PLAN.md` | Phase 1D |
| B12 | שרת האתר מקבל מחיר/מטבע מהלקוח (ללא-ישראלים) | `FirebaseService.cs:59350-59355` (רק `ApplyIsraeliBilling`); `ApplyServerPricing` נקרא רק ממסלול A (`OnboardingV1Controller.cs:454`) | בינוני (אבטחה/דיוק) | **לא לשנות כעת**; guard parity מגן על ההמרה (÷3.5) עד שהבעלים יחליט על נרמול צד-שרת | Phase 2 (אבטחה) |

---

## 5. תכנון מינימלי ובטוח לישראל — "מצב בינלאומי" מפורש (opt-in)

**עיקרון:** שום התנהגות ישראלית לא משתנה. כל שינוי באשף פעיל רק כאשר הכניסה מפורשת: `?market=intl` (נשמר ב-`sessionStorage`), ש-CTA ב-`/en/**` בלבד מוסיפים. בלי הפרמטר — האשף זהה בית-לבית להיום.

| # | שינוי | קבצים | התנהגות ישראלית | בדיקה |
|---|---|---|---|---|
| J-1 | CTA ב-`/en/**` ← `…/OnboardingProcess/?lang=en&market=intl&cta=<placement>_<page>` (**בלי `utm_*` בקישורים פנימיים**: ב-GA4 הם דורסים את מקור הביקור המקורי, וב-`TrackLandingLead` הם מחליפים את ה-UTM האמיתי; המקור המקורי נשמר ב-first-touch וב-`attribution`). **CTA בדפי ה-EN הקיימים (MCP וכו') לא משתנים** — הם נשארים עם ברירת המחדל הגיאוגרפית, כדי לא לשנות את שפת האשף למפתח ישראלי שקורא עמוד אנגלי (נמצא: `_common.js:2`, `mcpPlatforms.js:18` — אין `lang`) | רכיבי `/en/**` החדשים בלבד | ללא שינוי | בדיקת קישורים; compare-baseline |
| J-2 | שליחת `attribution` ב-payload (שדה שהשרת כבר מקבל ומנקה — `ParseAttribution`, `OnboardingV1Controller.cs:911-930`: עד 12 מפתחות, ערכים עד 200 תווים, מחרוזות שטוחות בלבד): `getAttribution()` מ-`track.js` (11 מפתחות) מוחלק למפת מחרוזות; **סדר מפתחות מפורש** — `market`, `lang`, `cta` (מה-URL, נשמרים ב-`sessionStorage`), ואחריהם `utm_source`, `utm_medium`, `utm_campaign`, `ai_channel`, `referrer`, `landing_page`, `utm_content`, `utm_term`, `locale`, `timezone`, `first_visit` — השרת שומר את 12 הראשונים **הלא-ריקים** (`ParseAttribution` מדלג על ערכים ריקים ועוצר ב-12), ולכן המפתחות החשובים נשמרים; תווית המקור בדוחות נגזרת מ-`utm_source` → `mcp_client` → `source` → host של `referrer` (`AiAgentAcquisition.Resolve`) | `OnBoard/Verification.js` (+ ייבוא) | נוסף שדה; הישראלים יקבלו גם הם `signupSource="web"` + הקשר — חיובי, אך **זה שינוי ב-payload של כולם** ולכן ייבדק בנפרד | בדיקת יחידה ל-payload; E2E על ארגון בדיקה (באישור) |
| J-3 | מצב בינלאומי (`market=intl`): (1) שדה "Business country" חובה; (2) מזהה חברה: כל מחרוזת עם ספרות (כמו מסלול A) כשהמדינה ≠ IL; מדינה = IL ⇒ 9 ספרות כמו היום; (3) אזור זמן ברירת מחדל מהדפדפן (`Intl`), לא ישראל; (4) דגל טלפון לפי המדינה; (5) מטבע USD מפורש (לא מהשפה) — **ההכרעה הסופית נשארת לשרת** (`ApplyIsraeliBilling` לישראלים); (6) שליחת `companyInfo.country` | `BasicInfo.js`, `SimSelection.js`, `Verification.js`, `PlanSelection.js`, `LanguageContext.js` (נקודת קריאה אחת למצב) | זהה בלי `market=intl` | בדיקות יחידה לאימות; E2E (T-1..T-4); compare-baseline על `/OnboardingProcess/` (HTML סטטי זהה) |
| J-4 | אירועי GA4 (שמות קנוניים ב-`INTERNATIONAL_ANALYTICS_PLAN.md` §3: `signup_started`, `signup_step`, `signup_completed`, `whatsapp_connection_started`, `whatsapp_connection_result`) — **ללא נתוני אישיים** | `OnBoard/*`, `complete-waba` | אירועים נוספים בלבד | בדיקת `check-events` |
| J-5 | `country` תמיד נשלח במסלול A: עדכון הנחיית הסוכן — **לא ב-Phase 1** (תיאורי כלים) | `tools.ts` | — | — |

**החלטה נדרשת (D-19):** האם J-3 נכנס ל-Phase 1 (לפני ה-E2E), או נדחה עד שנמדדים תוצאות `/en/` (המלצה: J-2 + J-4 ב-Phase 1, J-3 מיד אחריהם — ללא J-3 קהל קטגוריה (א) נחסם באשף; הקהל הסוכני (קטגוריה ב) לא נפגע).

---

## 6. דרישות מוקדמות ופריטים לאימות חיצוני (בעלים / Tranzila / Meta / רו"ח)

| ID | נושא | מי | מה בודקים | חוסם ל- |
|---|---|---|---|---|
| V-1 | כרטיסים זרים בטרנזילה | בעלים + Tranzila | האם מסוף הייצור מקבל Visa/MC/Amex שהונפקו בחו"ל; 3-D Secure | קידום מכירות בינלאומי |
| V-2 | חיוב USD | בעלים + Tranzila | האם המסוף מורשה ל-USD; מה שער/סליקה; חידוש `txn_currency_code=USD` | קידום |
| V-3 | מע"מ וחשבונית ללקוח זר | בעלים + רו"ח | ייצוא שירותים 0%; מהו המידע הנדרש מהלקוח; `country_code` בחשבונית; שפה | קידום |
| V-4 | זמינות Coexistence לפי מדינה | בעלים (תיעוד Meta חי) | UK/DE/IN/ZA/AE/SG + תנאי גרסת אפליקציה (≥2.24.17) | תוכן Coexistence |
| V-5 | מספרים לרכישה לפי מדינה | בעלים/Twilio | זמינות + דרישות רגולציה (`GET /onboarding/available-numbers?country=…` — קריאה ציבורית) | הצהרות באתר |
| V-6 | Embedded Signup אחרי 2026-10-15 | בעלים | הרצה בפועל של חיבור (ארגון בדיקה) | קידום |
| V-7 | הוכחת "Official Meta Partner" | בעלים | מסמך/תצוגה בפורטל Meta | כל טענת שותפות (ללא שינוי בנוסח שהוכרע) |
| V-8 | שפת סרטוני Meta billing | בעלים | צפייה בסרטונים; החלטה על גרסה אנגלית | מדריך אנגלי |
| V-9 | חלוקת תנועה בין שני האשפים | בעלים | GA4: צפיות ב-`gambot.co.il/OnboardingProcess/` מול `app.gambot.co.il/OnboardingProcess` | תעדוף J-2/J-3 |

---

## 7. תכנית בדיקת E2E (דורשת אישור בעלים — לא בוצעה)

**תנאי מוקדם:** אישור מפורש; ארגוני בדיקה בשמות ברורים (`e2e-intl-…`); מספרים/כרטיסי בדיקה שהבעלים מספק; מחיקה/סגירה של הארגונים אחרי הבדיקה בידי הבעלים. אסור להשתמש בנתוני לקוחות.

| ID | מסלול | תרחיש | תוצאה מצופה |
|---|---|---|---|
| T-1 | A | סוכן יוצר ניסיון עם `country=GB`, `timezone=Europe/London`, `currency=USD`, מזהה חברה לא-ישראלי | `currency=USD`; מדינה נשמרה; תקשורת באנגלית; `attribution.channel=mcp` |
| T-2 | A | אותו דבר עם `currency=EUR` | מתקבל `USD` (מאשר B9) |
| T-3 | B (אחרי J-3) | `lang=en&market=intl`, מדינה DE, מזהה 11 ספרות | נוצר חשבון; USD; `country=DE`; אזור זמן ברירת מחדל מהדפדפן |
| T-4 | B | רגרסיה ישראלית: `lang=he`, מזהה 9 ספרות, טלפון +972 | זהה לפני J-3: ₪, `Asia/Jerusalem` |
| T-5 | A/B | חיבור Meta (Embedded Signup) עם מספר חדש ועם Coexistence | מדידת נקודות עצירה |
| T-6 | A/B | הוספת כרטיס Gambot זר (כרטיס בדיקה שהבעלים מספק) | אימות 1 ₪ ללא חיוב; שמירת טוקן; מצב `startPaidPlan` |
| T-7 | A/B | חיוב ראשון ב-USD + חשבונית | סכום USD נכון; `country_code`; מע"מ; שפה |
| T-8 | A/B | מטריצת מספרים: UK, DE, IN, ZA, AE (9 ספרות המתחילות ב-5), SG, US — בפורמט בינלאומי ובפורמט מקומי | אין "דחיפה" ל-972; הודעת שגיאה ברורה כשהמספר דו-משמעי |

**כל ריצה:** תיעוד תוצאה + מצב ביצוע; לא משאירים טוקנים/סיסמאות ביומנים.

---

## 8. מה אסור לשנות (Israeli guard)

- כללי `ApplyIsraeliBilling`/`IsIsraeliCustomer` ו-`ApplyServerPricing` — ללא נגיעה.
- ברירות המחדל של האשף העברי: אזור זמן, דגל `il`, 9 ספרות, ₪.
- CTA בדפי ה-EN הקיימים ובדפי MCP — ללא הוספת `lang=en` גורפת.
- שמות כלים/סכמות/תיאורי כלים של ה-MCP (גם B9 — כשינוי נפרד מאושר בלבד).
- מחירי ישראל ותהליך ההרשמה הישראלי.
