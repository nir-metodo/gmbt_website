# גילוי ע"י סוכני AI ושוק בינלאומי: דוח 2026-12-31

שום דבר לא נבנה, פורסם או נרשם ב-git. כל השינויים בתיקיות העבודה בלבד.

## נמצא ותוקן

| # | ממצא | תיקון | איפה |
|---|---|---|---|
| P0 | מחירי "$286149" בהרשמה באנגלית: ההמרה מש"ח לדולר קראה את "1,000 ₪149" כאלף שקלים | כמות שאחריה ₪ ומספר לא מומרת | `src/contexts/LanguageContext.js` |
| P0 | הרשמה מחו"ל נחסמת: מספר עסק חייב 9 ספרות | בעברית ללא שינוי. בשאר השפות 4-20 תווים עם 4 ספרות לפחות (השרת דורש רק ספרות) | `BasicInfo.js` באתר ובאפליקציה |
| P0 | שדות טלפון בהרשמה מחו"ל נפתחים על ישראל | לפי אזור הדפדפן, אחרת ארה"ב. בעברית נשאר ישראל | `PhoneInputWithModal.js` ומשתמשיו |
| P1 | בדפי MCP/API באנגלית התפריט והפוטר מקשרים לדפים בעברית | קישורים לדף האנגלי כשיש כזה (חתימה והצעות מחיר: אין) | `Navbar.js`, `Footer.js` |
| P1 | ה-HTML של `/whatsapp-mcp/**` ו-`/whatsapp-api*` מסומן `lang="he"` | `postbuild` מסמן `en` | `scripts/set-html-lang.js` |
| P1 | `llms*.txt` מפנה ל-`gambot.co.il/en/...` למרות שה-canonical הוא `gambot.app` | עודכן | `public/llms*.txt` |
| P2 | אין OpenAPI | `openapi.json` נוצר אוטומטית מהתיעוד (148 נתיבים, 188 פעולות, עבר validate) | `scripts/generate-api-reference.js` |
| P3 | `tools/list` = 257 כלים, כ-109 אלף טוקנים | קבוצות כלים בבחירה (`core` = כ-20 אלף). ברירת מחדל ללא שינוי. 83/83 בדיקות | `gmbt_mcp/src/toolsets.ts` |

## מדיניות דומיינים (החלטה: לא משנים canonical עכשיו)

| קבוצה | canonical |
|---|---|
| דפים בעברית | `gambot.co.il` |
| `/en/`, `/es/`, `/pt/`, `/ar/` | `gambot.app` (קיים, עם hreflang) |
| `/whatsapp-mcp/**`, `/whatsapp-api*`, `/developers/`, בלוג ודפי alias באנגלית | `gambot.co.il` (קיים) |

הסיבה: הדפים בקבוצה השלישית כבר מאונדקסים ומקושרים מרישומים חיצוניים. מעבר ל-`gambot.app` כדאי רק כצעד נפרד, עם 301 מלא ומדידה ב-Search Console. זו החלטה של ניר.

## מה כבר טוב (לא נגענו)

- OAuth של השרת המתארח: 401 עם `resource_metadata`, ‏PKCE ו-DCR.
- `/mcp/onboarding` ללא חשבון, עם הוראות מלאות לסוכן.
- `robots.txt` פתוח לסורקי AI, ‏`llms.txt` מפורט, ‏`api-reference.json`.
- קודי שגיאה מובנים, annotations לכל הכלים, מדידת funnel לפי מקור.

## מצב רישומים (נבדק 2026-12-31)

| ערוץ | מצב | פעולה |
|---|---|---|
| Official MCP Registry | **1.9.1**, בלי `remotes` | `mcp-publisher publish` |
| npm | 1.23.0 (בקוד ובשרת: 1.24.0) | `npm publish` |
| GitHub | homepage עדיין `/developers/`, חסרים topics | פקודת `gh repo edit` ב-`gmbt_mcp/docs/REGISTRIES.md` |
| mcp.so | מופיע | לבדוק תיאור |
| Glama, PulseMCP, Smithery, Skills.sh | לא ניתן לאמת אוטומטית | בדיקה ידנית |
| OpenAI Apps, Claude Connectors, Cursor Directory, Gemini extensions | לא הוגשו / לא נבדקו | הגשה עם אישור |

## מתחרים

- **Meta** השיקה בספטמבר 2026 שרת MCP משלה (`mcp.facebook.com/whatsapp_business_tools`), בעיקר להקמה ([TechCrunch](https://techcrunch.com/2026/09/15/meta-now-lets-ai-agents-handle-the-boring-parts-of-whatsapp-business-setup/), [תיעוד](https://developers.facebook.com/documentation/mcp/whatsapp-business-tools-mcp)).
- לכן לא לטעון "ה-MCP הרשמי של WhatsApp". הניסוח המדויק: MCP על ה-API הרשמי.
- הבידול: התפעול שאחרי ההקמה (שליחה, webhooks, תיבה משותפת, CRM, קמפיינים, בוטים), ויצירת חשבון בקריאה אחת.
- WATI, respond.io ו-Callbell מופיעים בהשוואות; Gambot לא הופיעה בחיפוש הכללי. רוב ההשוואות נכתבו ע"י ספקים.

## בדיקות

- MCP: ‏83/83.
- אתר: `check-israel-wizard` ‏31/31, ‏pricing-parity, ‏events, ‏chrome, ‏claims, ‏geo, ‏facts, ‏llms, ‏hreflang עוברים.
- 6 בדיקות נכשלו גם לפני השינויים (אומת מול HEAD): `scope`, `redirects`, `sitemaps`, `en-pages`, `legacy-en`, ו-`llms` (זו תוקנה). רובן עדיין מצפות ל-`gambot.co.il` בדפים שעברו ל-`gambot.app`.
- לא הורצו: `next build`, בדיקות Tier 2, ובדיקה בדפדפן של ההרשמה.

## חסר כדי להיות מההמלצות המובילות

1. פרסום הגרסה העדכנית ברישומים (הפער הגדול ביותר).
2. אזכורים חיצוניים אמיתיים: מדריכים, דוגמאות ב-GitHub, ספריות.
3. דף "Gambot מול ה-MCP של Meta", מבוסס על בדיקה בפועל.
4. הרצת `gmbt_mcp/docs/AI_DISCOVERY_TESTS.md` בעוזרים אמיתיים.
5. לעדכן את בדיקות הרגרסיה לשני הדומיינים.
6. מדידה: חסרים מקור לפי OAuth client, חיבור MCP ראשון והכנסה לפי מדינה.
7. בדיקה מקצה לקצה של הרשמה מחו"ל עם מספר אמיתי.
