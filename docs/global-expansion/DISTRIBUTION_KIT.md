# DISTRIBUTION_KIT — חומרי הפצה בינלאומיים (CS-D4)

**סטטוס (2026-12-28):** חומר מוכן להעתקה. **שום רישום, פוסט, הגשה, פרסום חבילה או שינוי חי לא בוצע** — כל פעולה כאן היא פעולת בעלים שדורשת התחברות שלך (D-12). הקובץ הזה אינו תכנון: כל בלוק ```` ```text ```` הוא טקסט באנגלית להדבקה כמו שהוא, ו-`node scripts/regression/check-facts.js` סורק אותו (אין טענות אסורות, אין ₪, אין סכומי דולר שאינם במחירון, כל קישור לאתר מצביע על דף חי).

**סדר מומלץ:** §4 (MCP Registry → GitHub → Glama/mcp.so → ספריות נוספות) → §6 (LinkedIn) → §5.1 (AlternativeTo). Product Hunt, G2/Capterra וה-Connectors של Claude/ChatGPT — רק אחרי התנאים המוקדמים שבסעיפיהם.

---

## 1. לפני כל הדבקה (בדיקות קריאה בלבד)

```bash
curl -s https://mcp.gambot.co.il/health
npm view gambot-mcp version
curl -s "https://registry.modelcontextprotocol.io/v0/servers?search=gambot"
node scripts/regression/run-all.js
```

- `/health` חייב להחזיר `"ok":true`; ב-2026-12-28: `version 1.23.0`. גרסת ה-npm זהה.
- אם המחירון, תנאי הניסיון או שמות הדפים השתנו — מעדכנים קודם את האתר/הקטלוג ואז את הקיט (הבדיקה תיכשל אם הטקסטים כבר לא תואמים).
- כל קישור לאתר בטקסטים משתמש בדומיין הקנוני `gambot.co.il` (בלי `www`), ו-`check-facts` בודק שכל קישור כזה מצביע על דף חי.

## 2. גיליון עובדות קנוני (חייב להופיע זהה בכל ערוץ)

| עובדה | ניסוח קנוני | מקור אמת (נבדק 2026-12-28) |
|---|---|---|
| מה זה | WhatsApp Business platform and API for businesses and AI agents (REST API and MCP server) | הכרעת בעלים D-2; `/en/` |
| סטטוס שותפות | Official Meta Partner | הכרעת בעלים D-1 (אין "BSP" / "Business Solution Provider") |
| API רשמי | Runs on the official WhatsApp Business Platform. Not WhatsApp Web or QR-code automation. | `/en/`, `/whatsapp-mcp-vs-whatsapp-web/` |
| כתובות | MCP: `https://mcp.gambot.co.il/mcp` · REST: `https://api.gambot.co.il/api/v1` · npm: `gambot-mcp` | `/health`, `npm view` |
| מחירים | Growth $51, Pro $103 and Business $184 per month, in US dollars. 20% off when billed annually. | `src/lib/pricing/usdPlans.js` (מקור: טבלת ה-backend) |
| API בכל תוכנית | The REST API, webhooks and MCP server are included from the first plan. | `src/lib/enSite/content.js` |
| ניסיון | 30-day free trial, no credit card, when you connect a number you already own or use WhatsApp Coexistence. A new number bought from Gambot is prepaid, with no trial. | `src/lib/enSite/content.js` |
| עמלות Meta | WhatsApp message fees are charged by Meta, directly to the Meta payment method you add in your own Meta Business account. They are separate from your Gambot plan. | `src/lib/enSite/content.js` |
| Coexistence | Use the WhatsApp Business app and the API on the same number where Meta offers it. With your approval, up to 6 months of one-to-one chats and your contacts sync. | `/en/whatsapp-coexistence/` (מאומת מול Meta) |
| סוכן יוצר חשבון | An AI agent can create a free-trial account on its own. Only a person completes the Meta connection step, in a browser. | `/en/` |
| תמיכה | info@gambot.co.il | `/en/contact/` |

**לא מפרסמים עד אימות (אימות נדרש):**
- **מספר כלים.** D-20 פתוח: `/health` מדווח 255, והאתר עדיין אומר 133 (`src/lib/apiDocsData.js` ×5, `WhatsAppMcpContent.js` ×2, `museContent.js` ×1, ופוסטים בבלוג). לא מפרסמים מספר בשום ערוץ לפני שהבעלים מחליט על ניסוח אחד ומעדכן את כל המקורות יחד.
- "Live in 24–48h" (README של `gmbt_mcp`), מספרי מכסת ניסיון, אפליקציות מובייל בחנויות, דירוגים, ביקורות, לקוחות, עובדים, שנת הקמה, מע"מ/מיסים, אבטחה, GDPR, ISO, זמינות (uptime), "הטוב ביותר"/"הראשון"/"היחיד", ומחירי מתחרים מעבר למה שבעמודי ההשוואה המגודרים.
- Interakt: עמוד התמחור שלהם לא אמין לפרסום (מחירים מעורבים ₪/$, נוסח "Price for Indian destination numbers", טקסט placeholder). ברישומים אפשר לציין אותו כשם חלופה בלבד, בלי נתונים.

## 3. בלוקי טקסט קנוניים (A–E) — משמשים בכל הרישומים

**A. One-liner (עד 100 תווים — 93):**

```text
WhatsApp Business (Cloud) API for AI agents: messages, templates, webhooks, CRM — MCP + REST.
```

**B. תיאור קצר (184 תווים):**

```text
Gambot is an Official Meta Partner. Send WhatsApp messages and templates, run campaigns and manage contacts and bots from Claude, ChatGPT, Cursor or your own code, through MCP or REST.
```

**C. תיאור ל-registry / README (הניסוח שאושר בתוכנית §2.2):**

```text
Gambot is an Official Meta Partner. The official WhatsApp Business (Cloud) API for AI agents through Gambot. MCP + REST API. Not WhatsApp Web / QR automation. Local `npx -y gambot-mcp` or hosted `https://mcp.gambot.co.il/mcp` (OAuth).
```

**D. תיאור מלא (ספריות שמאפשרות 500–1,000 תווים):**

```text
Gambot connects AI agents and developers to the official WhatsApp Business Platform. The MCP server and the REST API let an assistant such as Claude, ChatGPT or Cursor send WhatsApp messages and approved templates, run campaigns, manage contacts and leads, and work with the bots and shared inbox of a Gambot account. Gambot is an Official Meta Partner. It is not WhatsApp Web or QR-code automation, so templates, opt-outs and quality ratings work the way Meta designed them.

An AI agent can create a free-trial account on its own through the onboarding endpoint. Only a person completes the Meta connection step, in a browser. Use the hosted server at https://mcp.gambot.co.il/mcp (OAuth or a token) or run it locally with npx -y gambot-mcp.

Plans are in US dollars: Growth $51, Pro $103 and Business $184 per month. The REST API, webhooks and MCP server are included from the first plan. 30-day free trial, no credit card, when you connect a number you already own or use WhatsApp Coexistence. WhatsApp message fees are charged by Meta, separately from the Gambot plan.
```

**E. תגיות / topics:** `whatsapp`, `whatsapp-api`, `whatsapp-business-api`, `whatsapp-cloud-api`, `official-whatsapp-api`, `whatsapp-mcp`, `whatsapp-templates`, `whatsapp-webhooks`, `mcp`, `mcp-server`, `model-context-protocol`, `ai-agents`, `agent-skills`, `claude`, `chatgpt`, `cursor`, `crm`.

**שדות קבועים:** Name: `Gambot — WhatsApp Business API for AI agents` · Homepage: `https://gambot.co.il/whatsapp-mcp/` · English site: `https://gambot.co.il/en/` · Repository: `https://github.com/gambot-ai/gambot-mcp` · Support: `info@gambot.co.il` · License: MIT (מה-repo).

## 4. רישומי MCP וקוד (פעולות בעלים O-1 … O-7)

בכל הרישומים האלה **לא מוסיפים UTM**: המסווג של האתר (`src/lib/track.js`) מזהה את GitHub, npm, Smithery, Glama, PulseMCP, mcp.so, ה-Official Registry ו-Cursor Directory לפי ה-referrer ומסמן `ai_channel`.

| # | ערוץ | פעולה | טקסט | אימות אחרי | החזרה |
|---|---|---|---|---|---|
| O-1 | Official MCP Registry (`io.github.gambot-ai/gambot-mcp`) | ב-`gmbt_mcp`: `mcp-publisher login github` (כמשתמש `gambot-ai`) ואז `mcp-publisher publish`. ה-`server.json` בגרסה 1.23.0 כבר כולל `remotes` ואת ה-package; אין צורך בשינוי טקסט. אם הרישום דוחה `remotes` תחת `io.github.*` — namespace מאומת-DNS (`il.co.gambot/...`), בלי ליצור כפילות לפני בדיקה | קיים ב-`server.json` | `curl "https://registry.modelcontextprotocol.io/v0/servers?search=gambot"` מחזיר 1.23.0 עם `remotes` | פרסום הגרסה הקודמת |
| O-2 | GitHub About (`gambot-ai/gambot-mcp`) | הפקודה למטה (דורש admin) | ראו הפקודה | הדף ב-GitHub מציג תיאור, homepage ו-topics | `gh repo edit` עם הערכים הקודמים |
| O-3 | Glama | claim כבעלים והרצת סריקה מחדש (ציון ישן: 78 כלים) | D | הדף מציג את מספר הכלים והציון העדכניים | — |
| O-4 | mcp.so (`mcp.so/servers/gambot`) | **עדכון** התיאור הקיים, לא רישום חדש | B + D | הדף מציג את התיאור החדש | הטקסט הקודם |
| O-5 | Smithery, PulseMCP, Cursor Directory, MCPServers.org, GetMCPIndex, Skills.sh, Gemini CLI gallery | **קודם חיפוש `gambot`**; אם קיים — עדכון, אחרת הגשה. Smithery: פריסה מה-repo (`smithery.yaml` קיים). PulseMCP: בדיקה אחרי O-1 (הוא נשען על ה-Official Registry), אחרת הגשה ב-`https://www.pulsemcp.com/submit` | A + C (+ D בשדה ארוך) + E | חיפוש `gambot` מחזיר רשומה אחת | הסרה/עדכון בטופס הספרייה |
| O-6 | Claude connectors / ChatGPT apps | §4.2 | §4.2 | הופעה בספרייה | משיכת ההגשה |
| O-7 | `npm publish` | רק אם ה-README/`package.json` השתנו (§4.3) | §4.3 | `npm view gambot-mcp version` | `npm deprecate` לגרסה, פרסום תיקון |

```bash
gh repo edit gambot-ai/gambot-mcp \
  --description "Gambot: WhatsApp Business API for AI agents. Official Meta Partner. MCP server + REST API + Agent Skill. Not WhatsApp Web automation." \
  --homepage "https://gambot.co.il/whatsapp-mcp/" \
  --add-topic official-whatsapp-api --add-topic whatsapp-cloud-api --add-topic whatsapp-webhooks \
  --add-topic whatsapp-templates --add-topic ai-agents --add-topic agent-skills \
  --add-topic claude-code --add-topic codex --add-topic gemini-cli --add-topic windsurf
```

### 4.2 Connectors של Claude ו-ChatGPT (O-6) — דורש בדיקת מדיניות עדכנית

התהליך אצל כל ספק משתנה: **לבדוק את התיעוד העדכני שלהם לפני הגשה**. מה שנדרש מהצד שלנו קיים חוץ מאיקון: שרת מאוחסן `https://mcp.gambot.co.il/mcp` עם OAuth, מדיניות פרטיות `https://gambot.co.il/privacy/en/`, תנאי שימוש `https://gambot.co.il/TermOfUse/en/`, תמיכה `info@gambot.co.il`. **חסר:** איקון ריבועי (PNG, 512×512 לפחות) — `assets/icon.png` לא קיים ב-`gmbt_mcp`.

```text
Name: Gambot
Tagline: Send WhatsApp messages and templates and manage contacts, campaigns and bots through the official WhatsApp Business API.
Description: Gambot is an Official Meta Partner. Connect your Gambot account to send WhatsApp messages and approved templates, run campaigns, manage contacts and leads, and work with bots and the shared inbox. It uses the official WhatsApp Business Platform, not WhatsApp Web or QR-code automation. A new user can create a free-trial account from the assistant; connecting the WhatsApp number to Meta is done by a person, in a browser.
Example prompts:
- Message everyone tagged VIP with the promo_launch template.
- Summarize today's customer-service conversations.
- Which of my WhatsApp templates are approved? Create a template for appointment reminders and submit it to Meta.
- Is the 24-hour window open for this customer, or do I need to send a template?
```

### 4.3 החלפת ניסוח ה-BSP בקוד `gmbt_mcp` (M-5) — **לא בוצע**, החלטת בעלים

ההחלטה D-1 ("Official Meta Partner") חלה על האתר. ב-repo של `gmbt_mcp` עדיין יש את הניסוח הישן, ובחלקו הוא נטען לתיאורי הכלים וההוראות שהשרת המאוחסן מחזיר לסוכנים. הוא לא שונה כי: (1) התוכנית שאושרה קובעת שב-Phase 1 לא נוגעים בתיאורי הכלים; (2) שינוי נכנס לתוקף רק עם `npm publish` ופריסה מחדש של השרת המאוחסן; (3) הוא משפיע על ההמלצות הקיימות של סוכני AI, ולכן נדרש `AI_DISCOVERY_TESTS` A1–A6 לפני ואחרי.

| קובץ (שורות) | מ- | ל- |
|---|---|---|
| `package.json:4` | `(Meta Business Solution Provider)` | `(Official Meta Partner)` |
| `README.md:7` | `(an official, Meta‑approved WhatsApp Business Solution Provider)` | `(an Official Meta Partner)` |
| `README.md:17` | `an authorized **Meta Business Solution Provider (BSP)**` | `an **Official Meta Partner**` |
| `src/server.ts:24, 491, 509`, `src/tools.ts:160`, `src/http.ts:152` | `via a Meta Business Solution Provider` / `OFFICIAL Meta Business Solution Provider (BSP)` / `(Meta BSP)` | `as an Official Meta Partner` / `OFFICIAL Meta Partner` / `(Official Meta Partner)` |
| `skills/gambot-whatsapp/SKILL.md:3, 15` | `a Meta Business Solution Provider` | `an Official Meta Partner` |
| `docs/REGISTRIES.md:27` | `via a Meta Business Solution Provider` | `as an Official Meta Partner` |

## 5. אתרי השוואה, ביקורות והשקה

### 5.1 AlternativeTo (P2)

רישום עובדתי עם קישור; **בלי טקסט משווה** ובלי מחירי מתחרים. מציינים כחלופה את WATI, respond.io, AiSensy, 360dialog ו-Interakt (שמות בלבד). קישור הרישום: `https://gambot.co.il/en/?utm_source=alternativeto&utm_medium=listing&utm_campaign=intl_launch`

```text
Name: Gambot
Tagline: WhatsApp Business platform for teams and AI agents
Description: Gambot is a WhatsApp Business platform built on the official WhatsApp Business API. Teams use it for a shared inbox, broadcasts and campaigns, no-code bots, AI agents and lead management. Developers and AI agents use the same WhatsApp numbers through a REST API and an MCP server. Gambot is an Official Meta Partner. It does not use WhatsApp Web automation or QR-code sessions.
Features:
- Shared team inbox on your own WhatsApp number
- Broadcasts and campaigns with Meta-approved templates
- No-code bot builder and GPT-powered AI bots
- Lead management and workflow automation
- REST API, webhooks and an MCP server
- WhatsApp Coexistence: keep using the WhatsApp Business app on the same number where Meta offers it
Platform: Web
Pricing: Paid, from $51 per month, with a 30-day free trial when you connect a number you already own or use WhatsApp Coexistence.
```

### 5.2 G2 ו-Capterra (P3 — רק אחרי שיש לקוחות בינלאומיים אמיתיים)

פרופיל ספק ואימות חברה בלבד עכשיו. **ביקורות — רק מלקוחות אמיתיים**; לא יוצרים, לא מנסחים ולא מעדכנים ביקורות בשם לקוח, ולא מציעים תמורה שמותנית בדירוג חיובי. שמות הקטגוריות נבחרים בממשק הספק של כל אתר (**אימות נדרש** — לא נבדקו).

```text
Product description: Gambot is a WhatsApp Business platform built on the official WhatsApp Business API. Teams use it for a shared inbox, broadcasts and campaigns, no-code bots, AI agents and lead management. Developers and AI agents use the same WhatsApp numbers through a REST API and an MCP server. Gambot is an Official Meta Partner.
Pricing: Plans in US dollars from $51 per month. 30-day free trial when you connect a number you already own or use WhatsApp Coexistence.
Website: https://gambot.co.il/en/
Support: info@gambot.co.il
```

תבנית בקשת ביקורת ללקוח אמיתי (נשלחת ידנית, אחרי שימוש בפועל):

```text
Subject: Would you share your experience with Gambot?

Hi [first name],

You have been using Gambot for [period]. If you have a few minutes, an honest review on [G2 / Capterra] helps other teams decide. Good or bad, we want to hear it: [review link]

Thank you,
[name], Gambot
```

### 5.3 Product Hunt (P3 — תנאי מוקדם: מסלול הרשמה בינלאומי מוכח + 3–5 משתמשים אמיתיים)

לא מבקשים הצבעות ולא מגייסים אותן. הנכסים (תמונות, סרטון) לא הוכנו. קישור: `https://gambot.co.il/en/?utm_source=producthunt&utm_medium=launch&utm_campaign=intl_launch`

```text
Name: Gambot
Tagline: WhatsApp Business API platform for teams and AI agents
Description: Shared inbox, broadcasts, no-code bots and AI agents on the official WhatsApp Business API, with a REST API and an MCP server so Claude, ChatGPT or Cursor can message your customers. Official Meta Partner. Plans in USD.
First comment: Hi, I am [name] from Gambot. We built Gambot on the official WhatsApp Business API: a shared inbox, campaigns, bots and AI agents for teams, and a REST API and MCP server for developers and AI agents. You can keep the WhatsApp Business app on the same number with Coexistence where Meta offers it. Plans start at $51 per month, with a 30-day free trial when you connect a number you already own or use Coexistence. I will answer every question here.
```

## 6. LinkedIn (P2)

**About (עמוד החברה, באנגלית):**

```text
Gambot is a WhatsApp Business platform built on the official WhatsApp Business API. Teams use it for a shared inbox, broadcasts and campaigns, no-code bots, AI agents and lead management. Developers and AI agents use the same WhatsApp numbers through a REST API and an MCP server.

Gambot is an Official Meta Partner. It connects to WhatsApp through Meta's own Business Platform, not through WhatsApp Web automation or QR-code sessions. WhatsApp Coexistence lets a business keep using the WhatsApp Business app on the same number where Meta offers it.

The website, the sign-up flow and the API documentation are available in English. Plans are priced in US dollars.

https://gambot.co.il/en/
```

**פוסט 1 — השקה באנגלית:**

```text
Gambot is now available in English.

The website, the sign-up flow and the API documentation are in English, and plans are priced in US dollars: Growth $51, Pro $103 and Business $184 per month, with 20% off when billed annually.

Gambot is an Official Meta Partner. It runs on the official WhatsApp Business Platform, with a shared team inbox, broadcasts, no-code bots, AI agents, a REST API and an MCP server.

30-day free trial, no credit card, when you connect a number you already own or use WhatsApp Coexistence. A new number bought from Gambot is prepaid, with no trial.

https://gambot.co.il/en/?utm_source=linkedin&utm_medium=social&utm_campaign=intl_launch
```

**פוסט 2 — Coexistence:**

```text
Keep the WhatsApp Business app. Add the API on the same number.

WhatsApp Coexistence lets a business use the number it already runs in the WhatsApp Business app on the official WhatsApp Business Platform too. With your approval, up to 6 months of one-to-one chats and your contacts sync across. Messages sent from the app stay free, and a number used on both has a fixed throughput of 20 messages per second, set by Meta.

We wrote down what syncs, what changes in the app, where Meta has enabled it and the errors Meta documents, with sources and the date we checked them:

https://gambot.co.il/en/whatsapp-coexistence/?utm_source=linkedin&utm_medium=social&utm_campaign=intl_launch
```

**פוסט 3 — MCP:**

```text
Can your AI assistant send WhatsApp messages? With MCP, yes, through the official API.

Gambot's hosted MCP server lets Claude, ChatGPT or Cursor send WhatsApp messages and approved templates, manage contacts and run campaigns on your Gambot account. An agent can create a free-trial account on its own. Only a person completes the Meta connection step, in a browser.

It is the official WhatsApp Business Platform, not WhatsApp Web or QR-code automation. Setup guides for each client:

https://gambot.co.il/whatsapp-mcp/?utm_source=linkedin&utm_medium=social&utm_campaign=intl_launch
```

**פוסט 4 — הבלוג:**

```text
New on the Gambot blog: how Meta classifies WhatsApp message templates, what to do when a WhatsApp Business account is blocked, how the verification badges work, and how Coexistence keeps the Business app in use.

Guides for the WhatsApp Business Platform and AI agents:

https://gambot.co.il/en/blog/?utm_source=linkedin&utm_medium=social&utm_campaign=intl_launch
```

**פוסט 5 — אינטגרציות:**

```text
What does Gambot connect to? Our integrations page lists it, with setup guides for AI agents and automation tools such as n8n and Make.

https://gambot.co.il/en/integrations/?utm_source=linkedin&utm_medium=social&utm_campaign=intl_launch
```

## 7. YouTube (P2) — שלושה סרטונים באנגלית + playlist

הסקריפטים הסופיים נכתבים אחרי הקלטת המסך (שלבי הממשק לא נבדקו ידנית — **אימות נדרש**). קווי המתאר מתבססים על הדפים שכבר מאומתים באתר. תבנית תיאור: שורה ראשונה = משפט בלוק B, אחריה הקישור עם UTM של הסרטון.

| # | כותרת מוצעת | תוכן (מקור בדפי האתר) | קישור בתיאור |
|---|---|---|---|
| 1 | How to add a Meta payment method for WhatsApp messages | למה Meta מחייבת בנפרד (נוסח "עמלות Meta" למעלה), איפה מוסיפים אמצעי תשלום בחשבון Meta Business שלך, מה זה אומר לתבניות | `https://gambot.co.il/en/pricing/?utm_source=youtube&utm_medium=video&utm_campaign=meta_payment_method` |
| 2 | Connect your WhatsApp Business app number with Coexistence | חמשת השלבים ב-`/en/whatsapp-coexistence/` (בחירת "Connect Existing WhatsApp Business Account (Coexistence)", אישור באפליקציה, פרטי עסק), מה מסתנכרן ומה משתנה | `https://gambot.co.il/en/whatsapp-coexistence/?utm_source=youtube&utm_medium=video&utm_campaign=coexistence_setup` |
| 3 | Connect Claude or ChatGPT to WhatsApp with MCP | מדריכי `/whatsapp-mcp/claude/` ו-`/whatsapp-mcp/chatgpt/`: כתובת השרת, OAuth, יצירת חשבון ניסיון על ידי הסוכן, השלב האנושי מול Meta | `https://gambot.co.il/whatsapp-mcp/?utm_source=youtube&utm_medium=video&utm_campaign=mcp_setup` |

## 8. קהילות n8n ו-Make (P2) — תשובות מועילות בשם איש צוות גלוי

פרסום ידני בלבד, רק כתשובה לשאלה רלוונטית, עם גילוי נאות. בלי ספאם ובלי פוסטים יזומים.

```text
Disclosure: I work on Gambot.

If you want to send WhatsApp messages from n8n through the official WhatsApp Business API (not WhatsApp Web), Gambot has a REST API and an MCP server. You can use the MCP Client Tool node with Streamable HTTP, or the HTTP Request node for fixed workflows. We wrote a step-by-step guide: https://gambot.co.il/whatsapp-mcp/n8n/?utm_source=n8n&utm_medium=community

Free-form messages are only allowed inside the 24-hour window; outside it the API needs an approved template. Happy to answer questions about that.
```

```text
Disclosure: I work on Gambot.

For Make there are two documented ways to use Gambot: the MCP Client app (Call a tool, or Execute an action with AI), which Make currently lists as an open beta, or the HTTP module for fixed scenarios. It runs on the official WhatsApp Business API, not WhatsApp Web. Step-by-step guide: https://gambot.co.il/whatsapp-mcp/make/?utm_source=make&utm_medium=community

Free-form messages are only allowed inside the 24-hour window; outside it the API needs an approved template.
```

## 9. UTM — כללים

- **עם UTM:** LinkedIn, YouTube, Product Hunt, AlternativeTo, G2/Capterra, n8n/Make, מיילים. תבנית: `?utm_source=<ערוץ>&utm_medium=<סוג>&utm_campaign=<שם>`. האתר שומר אותם כ-first-touch (`src/lib/track.js`) והאשף מעביר אותם ב-`attribution`.
- **בלי UTM:** רישומי MCP, GitHub, npm — הזיהוי לפי ה-referrer קיים (`ai_channel`).
- קישורים פנימיים באתר ממשיכים להשתמש ב-`lang=en&market=intl&cta=<מזהה>` (D-22); UTM לא נכנס אליהם.

## 10. החזרה (Rollback) לפי ערוץ

כל ערוץ הוא רישום חיצוני שאפשר לערוך או להסיר: Registry — פרסום הגרסה הקודמת · GitHub — `gh repo edit` עם הערכים הקודמים · ספריות — עריכת הרשומה/הסרה בטופס · LinkedIn/YouTube/קהילות — עריכה או מחיקה של הפוסט · npm — `npm deprecate` ופרסום תיקון. לאתר עצמו אין שינוי בקיט הזה.
