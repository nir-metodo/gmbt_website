// Structured, bilingual reference for the Gambot public REST API (api/v1).
// Consumed by the Developer Guide page (/developers). Each endpoint mirrors a real backend route.

export const API_BASE = 'https://api.gambot.co.il/api/v1';
export const API_BASE_FALLBACK = 'https://gambot.azurewebsites.net/api/v1';
// Hosted (online) MCP endpoint — Streamable HTTP. Used by web-based AI tools that can't run a local process
// (ChatGPT, Claude, Gemini, Base44, Lovable, n8n, Make, …). Verified live: Azure Web App "gambot-mcp"
// (Gambot_Resource_Group), Node 22, `node dist/http.js`. Auth: OAuth 2.0 (PKCE + DCR) or Bearer gmbt_ token.
// Discovery: /.well-known/oauth-protected-resource/mcp and /.well-known/oauth-authorization-server. 133 tools.
export const MCP_REMOTE_URL = 'https://mcp.gambot.co.il/mcp';

// -- Intro / auth / conventions ----------------------------------------------------------
export const API_INTRO = {
  baseUrl: {
    he: 'כתובת הבסיס של ה-API',
    en: 'API base URL',
  },
  auth: {
    title: { he: 'אימות', en: 'Authentication' },
    body: {
      he: `כל בקשה מאומתת באמצעות <strong>ה-Gambot Token</strong> של הארגון (מתחיל ב-<code>gmbt_</code>) — אותו טוקן המשמש גם ל-Webhooks. שלחו אותו באחת משלוש דרכים:`,
      en: `Every request is authenticated with your organization's <strong>Gambot Token</strong> (starts with <code>gmbt_</code>) — the same token used for Webhooks. Send it in one of three ways:`,
    },
    methods: {
      he: [
        'כותרת <code>Authorization: Bearer gmbt_...</code> (מומלץ)',
        'כותרת <code>X-Api-Key: gmbt_...</code>',
        'פרמטר Query <code>?api_key=gmbt_...</code> (רק כשאין ברירה, למשל Zapier)',
      ],
      en: [
        'Header <code>Authorization: Bearer gmbt_...</code> (recommended)',
        'Header <code>X-Api-Key: gmbt_...</code>',
        'Query param <code>?api_key=gmbt_...</code> (only when unavoidable, e.g. Zapier)',
      ],
    },
    where: {
      he: 'מצאו את הטוקן בפאנל הניהול תחת <strong>הגדרות → כללי</strong>. ה-API מופעל כברירת מחדל — אין צורך בהגדרה נוספת.',
      en: 'Find your token in the admin panel under <strong>Settings → General</strong>. The API is enabled by default — no extra setup required.',
    },
    security: {
      he: 'שמרו על הטוקן בסוד (כמו סיסמה). דלף? החליפו אותו בלחיצה אחת מההגדרות.',
      en: 'Keep the token secret (like a password). Leaked? Rotate it in one click from Settings.',
    },
  },
  envelope: {
    title: { he: 'מעטפת התגובה', en: 'Response envelope' },
    body: {
      he: 'כל התגובות מוחזרות במעטפת אחידה:',
      en: 'All responses are returned in a consistent envelope:',
    },
    example: `{
  "success": true,
  "message": "?",
  "data": { }
}`,
  },
  errors: {
    title: { he: 'טיפול בשגיאות', en: 'Error Handling' },
    body: {
      he: 'שגיאות מוחזרות במעטפת אחידה. בנוסף ל-<code>error</code> (מחרוזת) וּ-<code>message</code> (טקסט לאדם), כל שגיאה כוללת כעת <code>code</code> קריא-למכונה (UPPER_SNAKE) שיציב לאורך זמן — העדיפו לבדוק אותו על פני ניתוח טקסט. חלק מהשגיאות מוסיפות <code>data</code> עם מצב מובנה (למשל האם ניתן לשלוח טקסט חופשי / תבנית). השדות החדשים נוספים בלבד ואינם שוברים לקוחות קיימים.',
      en: 'Errors use a consistent envelope. In addition to <code>error</code> (a string slug) and <code>message</code> (human text), every error now includes a stable machine-readable <code>code</code> (UPPER_SNAKE) — branch on it instead of parsing prose. Some errors also add a <code>data</code> object with structured state (e.g. whether free-text / a template can be sent). These fields are purely additive and do not break existing clients.',
    },
    example: `{
  "success": false,
  "error": "conversation_closed",
  "code": "CONVERSATION_WINDOW_CLOSED",
  "message": "A free-form WhatsApp message cannot currently be sent.",
  "data": { "canSendFreeText": false, "canSendTemplate": true }
}`,
    columns: { http: 'HTTP', code: 'code', error: 'error', desc: { he: 'מתי', en: 'When' } },
    rows: [
      { code: '401', machineCode: 'AUTHENTICATION_REQUIRED', key: 'missing_api_key / invalid_api_key', he: 'טוקן חסר או שגוי', en: 'Token missing or invalid' },
      { code: '403', machineCode: 'API_DISABLED', key: 'api_disabled', he: 'ה-API מושבת עבור ארגון זה', en: 'API is disabled for this organization' },
      { code: '403', machineCode: 'INSUFFICIENT_PERMISSION', key: 'insufficient_scope', he: 'לטוקן חסרה ההרשאה הנדרשת', en: 'The token lacks the required scope' },
      { code: '400', machineCode: 'VALIDATION_ERROR', key: 'missing_fields', he: 'חסרים שדות חובה', en: 'Required fields are missing' },
      { code: '400', machineCode: 'VALIDATION_ERROR', key: 'missing_examples', he: 'יצירת תבנית: משתנה ({{n}}) בגוף ההודעה או בכתובת כפתור קישור ללא ערך דוגמה (example) — Meta דוחה תבנית כזו תוך שניות. הוסיפו example לכל משתנה', en: 'Creating a template: a variable ({{n}}) in the body or in a URL button has no sample value (example) — Meta rejects such a template within seconds. Add an example for every variable' },
      { code: '400', machineCode: 'INVALID_PHONE_NUMBER', key: 'invalid_phone', he: 'מספר טלפון לא תקין (E.164)', en: 'Invalid phone number (E.164)' },
      { code: '404', machineCode: 'RESOURCE_NOT_FOUND', key: 'not_found', he: 'המשאב לא נמצא', en: 'Resource not found' },
      { code: '409', machineCode: 'CONVERSATION_WINDOW_CLOSED', key: 'conversation_closed', he: 'חלון 24 השעות סגור — שלחו תבנית מאושרת', en: '24-hour window closed — send an approved template' },
      { code: '409', machineCode: 'CONFIRMATION_REQUIRED', key: 'regular_window_confirmation_required', he: 'דיוור טקסט חופשי ידלג על נמענים בחלון סגור — נדרש אישור/תבנית', en: 'A regular broadcast would skip closed-window recipients — confirm or use a template' },
      { code: '409', machineCode: 'SOCIAL_WINDOW_CLOSED', key: 'social_window_closed', he: 'חלון 24 השעות של הודעה ישירה ב-Messenger / Instagram סגור — אין תבניות בהודעות ישירות; הלקוח צריך לכתוב שוב', en: 'The 24-hour window of a Messenger / Instagram direct message is closed — DMs have no templates; the customer has to write again' },
      { code: '409', machineCode: 'ACCOUNT_NOT_CONNECTED', key: 'account_not_connected', he: 'דף הפייסבוק / חשבון האינסטגרם של השיחה כבר לא מחובר — אדם מחבר מחדש באפליקציה', en: 'The Facebook Page / Instagram account of the chat is no longer connected — a person reconnects it in the app' },
      { code: '404', machineCode: 'NO_FACEBOOK_CONNECTION', key: 'no_facebook_connection', he: 'לארגון אין חיבור Facebook Lead Ads — אין נתוני מודעות של Meta; אדם מחבר באפליקציה (חיבורים ← Facebook Lead Ads)', en: 'The organization has no Facebook Lead Ads connection, so there is no Meta Ads data — a person connects it in the app (Connections → Facebook Lead Ads)' },
      { code: '409', machineCode: 'NO_AD_ACCOUNTS / FACEBOOK_REAUTH_REQUIRED / ADS_NOT_AUTHORIZED', key: 'no_ad_accounts / facebook_reauth_required / ads_not_authorized', he: 'לחיבור אין חשבון מודעות, ההרשאה פגה, או שחסרה הרשאת מודעות (ads_read) — אדם עושה "חיבור מחדש" באפליקציה ומסמן את חשבון המודעות', en: 'The connection has no ad account, its access expired, or it lacks the ads permission (ads_read) — a person reconnects in the app and ticks the ad account' },
      { code: '429', machineCode: 'META_RATE_LIMITED', key: 'meta_rate_limited', he: 'Meta מגבילה קריאות לחשבון המודעות — להמתין כמה דקות, לא לנסות בלולאה', en: 'Meta is rate-limiting ad reads for the account — wait a few minutes, do not loop' },
      { code: '502', machineCode: 'TEMPLATE_NOT_FOUND', key: 'send_failed', he: 'התבנית לא נמצאה', en: 'Template not found' },
      { code: '502', machineCode: 'MISSING_TEMPLATE_VARIABLES', key: 'send_failed', he: 'חסרים משתני תבנית או שאינם תואמים', en: 'Template variables missing or mismatched' },
      { code: '502', machineCode: 'TEMPLATE_NOT_APPROVED', key: 'send_failed', he: 'התבנית אינה מאושרת ע"י Meta', en: 'Template not approved by Meta' },
      { code: '502', machineCode: 'SEND_FAILED', key: 'send_failed', he: 'השליחה נכשלה (בעיה בצד WhatsApp)', en: 'Send failed (WhatsApp-side issue)' },
      { code: '402', machineCode: 'PAYMENT_METHOD_REQUIRED', key: 'no_api_payment_method', he: 'אין אמצעי תשלום לחשבון ה-WhatsApp ב-Meta', en: 'No payment method on the Meta WhatsApp account' },
      { code: '402', machineCode: 'ACCOUNT_NOT_ACTIVE', key: 'account_blocked', he: 'הטוקן תקין אבל הארגון חסום, ולכן כל קריאה נדחית. data.accountStatus: trial_expired (תקופת הניסיון הסתיימה בלי אמצעי תשלום) או suspended (חיוב נכשל) — ב-data.paymentUrl הקישור האישי של הארגון להוספת אמצעי תשלום (ב-trial_expired שמירת הכרטיס מתחילה את המסלול בתשלום, החיוב הראשון מחר); cancelled (הארגון בוטל ונותק) — אין קישור, כרטיס לא מחזיר חשבון מבוטל: פנו לתמיכה של Gambot (data.supportWhatsApp / data.supportEmail)', en: 'The token is valid but the organization is blocked, so every call is refused. data.accountStatus: trial_expired (the free trial ended without a payment method) or suspended (a payment failed) — data.paymentUrl is the personal add-payment link of the organization (for trial_expired, saving the card starts the paid plan, first charge tomorrow); cancelled (the organization was cancelled and disconnected) — no link, a card does not bring a cancelled account back: contact Gambot support (data.supportWhatsApp / data.supportEmail)' },
      { code: '402', machineCode: 'TRIAL_API_CREDITS_EXHAUSTED', key: 'api_credits_limit', he: 'מכסת קרדיטי ה-API/MCP של תקופת הניסיון (300 לכל התקופה) נוצלה: שליחת הודעות וקמפיינים נעצרת, קריאת נתונים ושינוי הגדרות ממשיכים. data.paymentUrl = הקישור האישי של הארגון להוספת אמצעי תשלום; שמירת הכרטיס מתחילה את המסלול בתשלום (החיוב הראשון מחר) ומסירה את כל מגבלות הניסיון', en: 'The API/MCP credit allowance of the free trial (300 for the whole trial) is used up: sending messages and campaigns stops, reading data and changing settings keep working. data.paymentUrl is the personal add-payment link of the organization; saving the card starts the paid plan (first charge tomorrow) and lifts every trial limit' },
      { code: '402', machineCode: 'API_CREDITS_LIMIT_REACHED', key: 'api_credits_limit', he: 'מסלול בתשלום: קרדיטי החודש נוצלו וגם תקרת החריגה החודשית — שליחה נעצרת עד החודש הבא. אמצעי תשלום לא מסיר את זה: שדרגו מסלול או פנו לתמיכה (data.supportWhatsApp / data.supportEmail)', en: 'Paid plan: the included credits of the month and the monthly overage limit are used — sending stops until next month. A payment method does not lift it: upgrade the plan or contact support (data.supportWhatsApp / data.supportEmail)' },
      { code: '402', machineCode: 'TRIAL_EMAIL_LIMIT', key: 'trial_email_limit', he: 'מכסת הדיוור במייל של תקופת הניסיון (300) נוצלה ולא נשלח דבר (email/campaigns/{id}/run). data.paymentUrl = הקישור האישי להוספת אמצעי תשלום (מתחיל את המסלול בתשלום, החיוב הראשון מחר)', en: 'The marketing e-mail allowance of the free trial (300) is used up and nothing was sent (email/campaigns/{id}/run). data.paymentUrl is the personal add-payment link (it starts the paid plan, first charge tomorrow)' },
      { code: '409', machineCode: 'BROADCAST_ALLOWANCE_EXCEEDED', key: 'broadcast_allowance_exceeded', he: 'מכסת הדיוור (300 בתקופת ניסיון, או מכסת המסלול) קטנה מהקהל, או שכבר נוצלה ולא נשלח דבר (גם ב-campaigns/{id}/run וב-campaigns/test). צמצמו את הקהל ל-data.broadcastAllowance.available, או שדרגו / רכשו בנק דיוור; בתקופת ניסיון מוחזר גם data.paymentUrl', en: 'The broadcast allowance (300 on the free trial, or the plan allowance) is smaller than the audience, or already used up and nothing was sent (also on campaigns/{id}/run and campaigns/test). Reduce the audience to data.broadcastAllowance.available, or upgrade / buy a broadcast bank; on a free trial data.paymentUrl is returned too' },
    ],
  },
  agents: {
    title: { he: 'בניית סוכני AI עם Gambot', en: 'Building AI Agents with Gambot' },
    body: {
      he: 'ה-API מחזיר מצב עסקי קריא-למכונה כדי שסוכני AI יוכלו להתאושש בבטחה. הנה כיצד להגיב למצבים הנפוצים:',
      en: 'The API returns machine-readable business state so AI agents can recover safely. Here is how to react to the common situations:',
    },
    rows: [
      { code: 'CONVERSATION_WINDOW_CLOSED', he: 'חלון 24 השעות סגור — שלחו תבנית מאושרת (list templates → send-template). data.canSendTemplate=true.', en: 'The 24h window is closed — send an approved template (list templates → send-template). data.canSendTemplate=true.' },
      { code: 'SOCIAL_WINDOW_CLOSED', he: 'הודעה ישירה ב-Messenger / Instagram: חלון 24 השעות נסגר. אל תנסו שוב ואל תחפשו תבנית (אין) — הלקוח צריך לכתוב שוב; איש צוות עדיין יכול לענות מתיבת הצ׳אט של גמבוט עד 7 ימים.', en: 'Messenger / Instagram DM: the 24h window is closed. Do not retry and do not look for a template (there is none) — the customer has to write again; a team member can still answer from the Gambot inbox for up to 7 days.' },
      { code: 'NO_FACEBOOK_CONNECTION / NO_AD_ACCOUNTS / FACEBOOK_REAUTH_REQUIRED / ADS_NOT_AUTHORIZED', he: 'נתוני Meta Ads: אין חיבור, אין חשבון מודעות, או שההרשאה פגה — אי אפשר לתקן מה-API. הסבירו למשתמש שאדם צריך להתחבר / "חיבור מחדש" במסך חיבורים ← Facebook Lead Ads ולסמן את חשבון המודעות. אל תנסו שוב. נתוני ה-CRM ב-GET /ads/roi עדיין עובדים.', en: 'Meta Ads data: no connection, no ad account, or the access expired — the API cannot fix it. Tell the user a person must connect / "reconnect" in Connections → Facebook Lead Ads and tick the ad account. Do not retry. The CRM side, GET /ads/roi, still works.' },
      { code: 'META_RATE_LIMITED', he: 'Meta מגבילה קריאות מודעות — המתינו כמה דקות. התשובות נשמרות במטמון ~2 דקות, אז אל תשאלו את אותה שאלה שוב ושוב.', en: 'Meta is limiting ad reads — wait a few minutes. Answers are cached for ~2 minutes, so do not repeat the same question.' },
      { code: 'MISSING_TEMPLATE_VARIABLES', he: 'שלפו את משתני התבנית (GET /templates/{id}/variables), בקשו מהמשתמש ערכים חסרים, ושלחו שוב עם כולם.', en: 'Fetch the template variables (GET /templates/{id}/variables), ask the user for missing values, and resend with all of them.' },
      { code: 'missing_examples / template REJECTED', he: 'יצירת תבנית: לכל משתנה {{n}} (בגוף ההודעה ובכתובת של כפתור קישור) חובה example, אחרת Meta דוחה אותה תוך שניות (INVALID_FORMAT) והקריאה נכשלת ב-400. אחרי יצירה בדקו GET /templates/{id}: בסטטוס REJECTED קראו reason, rejectionDetail ו-rejectionRecommendation (ההסבר של Meta מה לתקן), תקנו וצרו תבנית חדשה בשם חדש. כל כללי Meta: GET /templates/category-guide ← metaTemplateRules.', en: 'Creating a template: every {{n}} variable (in the body and in a URL button) needs an example, or Meta rejects it within seconds (INVALID_FORMAT) and the call fails with 400. After creating, check GET /templates/{id}: for REJECTED read reason, rejectionDetail and rejectionRecommendation (Meta\'s own explanation of what to fix), correct it and create a new template under a new name. All of Meta\'s rules: GET /templates/category-guide → metaTemplateRules.' },
      { code: 'CONFIRMATION_REQUIRED', he: 'דיוור טקסט חופשי ידלג על נמענים בחלון סגור — הציגו את הכמות (data.closedWindowCount) והעדיפו תבנית, או אשרו במפורש.', en: 'A regular broadcast will skip closed-window recipients — show the count (data.closedWindowCount) and prefer a template, or confirm explicitly.' },
      { code: 'RESOURCE_NOT_FOUND / contact', he: 'אל תנחשו נמען — חפשו איש קשר (GET /contacts) או צרו אחד לפני שליחה.', en: 'Do not guess a recipient — search contacts (GET /contacts) or create one before sending.' },
      { code: 'RATE_LIMITED / messaging limits', he: 'אל תנסו שוב בלולאה — פצלו לימים/בלוקים והמתינו. השתמשו בקמפיינים לדיוור המוני.', en: 'Do not loop retries — split into daily blocks and back off. Use campaigns for bulk sends.' },
      { code: 'scheduled / accepted', he: 'תגובות מציינות אם הפעולה בוצעה, התקבלה או תוזמנה — קִראו את data.status ו-scheduledAt.', en: 'Responses indicate whether the operation completed, was accepted or scheduled — read data.status and scheduledAt.' },
      { code: 'ACCOUNT_NOT_ACTIVE / TRIAL_API_CREDITS_EXHAUSTED / TRIAL_EMAIL_LIMIT (402)', he: 'הארגון חסום או שמכסת הניסיון נוצלה: אל תנסו שוב. הסבירו למשתמש מה עצר (data.accountStatus / data.creditsUsed) ותנו לו את data.paymentUrl — דף הוספת אמצעי תשלום האישי של הארגון (הכרטיס מוקלד שם, אף פעם לא בצ׳אט). אמרו קודם שהוספת כרטיס מתחילה את המסלול בתשלום (החיוב הראשון מחר). ארגון שבוטל (cancelled) — בלי קישור: הפנו לתמיכה של Gambot (data.supportWhatsApp).', en: 'The organization is blocked or the trial allowance is used up: do not retry. Tell the user what stopped (data.accountStatus / data.creditsUsed) and give them data.paymentUrl — the personal add-payment page of the organization (the card is typed there, never in the chat). Say first that adding a card starts the paid plan (first charge tomorrow). A cancelled organization gets no link: send the user to Gambot support (data.supportWhatsApp).' },
    ],
  },
};

// Helper: build a curl snippet with the standard auth header.
const curl = (method, path, body) => {
  let s = `curl -X ${method} "${API_BASE}${path}" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`;
  if (body) {
    s += ` \\\n  -H "Content-Type: application/json" \\\n  -d '${typeof body === 'string' ? body : JSON.stringify(body)}'`;
  }
  return s;
};

// -- API sections (grouped by entity) ----------------------------------------------------
export const API_SECTIONS = [
  {
    id: 'messages',
    title: { he: 'הודעות WhatsApp', en: 'WhatsApp Messages' },
    description: {
      he: 'שליחת הודעות טקסט חופשי ותבניות ללקוחות.',
      en: 'Send free-text messages and templates to customers.',
    },
    endpoints: [
      {
        method: 'POST',
        path: '/messages/send-text',
        scope: 'messages:send',
        summary: {
          he: 'שליחת הודעת טקסט חופשי. מותרת רק בתוך חלון 24 השעות (מאז ההודעה האחרונה של הלקוח); מחוצה לו, שלחו תבנית.',
          en: 'Send a free-text message. Only allowed inside the 24-hour window (since the customer\'s last message); outside it, send a template.',
        },
        params: [
          { name: 'to', in: 'body', type: 'string', required: true, desc: { he: 'הנמען בפורמט בינלאומי (9725...). מקבל גם phoneNumber.', en: 'Recipient in international format (9725...). phoneNumber also accepted.' } },
          { name: 'text', in: 'body', type: 'string', required: true, desc: { he: 'גוף ההודעה.', en: 'Message body.' } },
          { name: 'from', in: 'body', type: 'string', required: false, desc: { he: 'ארגונים מרובי-מספרים: מאיזה מספר לשלוח — מספר תצוגה או phoneNumberId (ראו GET /numbers). ברירת מחדל: המספר הראשי.', en: 'Multi-number orgs: which number to send FROM — a display number or phoneNumberId (see GET /numbers). Defaults to the primary number.' } },
        ],
        request: `{
  "to": "972501234567",
  "text": "שלום! תודה שפנית אלינו"
}`,
        curl: curl('POST', '/messages/send-text', `{ "to": "972501234567", "text": "Hello!" }`),
        response: `{
  "success": true,
  "message": "Message sent",
  "data": { "messageId": "wamid.HBg?" }
}`,
      },
      {
        method: 'POST',
        path: '/messages/send-template',
        scope: 'messages:send',
        summary: {
          he: 'שליחת תבנית מאושרת עם משתנים. יכולה לפתוח שיחה גם מחוץ לחלון 24 השעות. תבנית מסוג AUTHENTICATION (קוד אימות): שלחו את הקוד כמשתנה היחיד — variables: ["123456"] — והוא ממלא את גוף ההודעה ואת כפתור "העתק קוד".',
          en: 'Send an approved template with variables. Can initiate a conversation even outside the 24-hour window. AUTHENTICATION (one-time code) templates: pass the code as the single variable — variables: ["123456"] — it fills the message body and the "Copy code" button.',
        },
        params: [
          { name: 'to', in: 'body', type: 'string', required: true, desc: { he: 'הנמען. מקבל גם phoneNumber.', en: 'Recipient. phoneNumber also accepted.' } },
          { name: 'templateId', in: 'body', type: 'string', required: true, desc: { he: 'מזהה התבנית.', en: 'Template id.' } },
          { name: 'variables', in: 'body', type: 'string[]', required: false, desc: { he: 'משתני ה-Body לפי הסדר (גוף ההודעה בלבד — לא הכפתור). לחלופין templateVariableQuery.', en: 'Body variables in order (message body only — not the button). Or use templateVariableQuery.' } },
          { name: 'buttonVariables', in: 'body', type: 'string[] | object', required: false, desc: { he: 'ערך לכפתור URL דינמי (כתובת שמסתיימת ב-{{1}}). מערך/מחרוזת = הכפתור הדינמי הראשון בתבנית; אובייקט {"1": "ערך"} = כפתור לפי מיקומו בתבנית (מ-1). אפשר להעביר רק את הערך שמחליף את {{1}} (למשל "aB3xK9pQ2mZ7") או את הכתובת המלאה (למשל "https://site.com/he/pay/aB3xK9pQ2mZ7") — שניהם נתמכים, וגם כשיש נתיב קבוע לפני {{1}}. בלי הערך הזה נשלח ערך הדוגמה של התבנית לכל הנמענים.', en: 'Value for a dynamic URL button (a URL ending in {{1}}). An array/string = the template\'s first dynamic button; an object {"1": "value"} = a button by its position in the template (1-based). Pass either just the value that replaces {{1}} (e.g. "aB3xK9pQ2mZ7") or the full URL (e.g. "https://site.com/he/pay/aB3xK9pQ2mZ7") — both work, including when the URL has a fixed path before {{1}}. Without it, the template\'s example value is sent to every recipient.' } },
          { name: 'headerMediaUrl', in: 'body', type: 'string (https URL)', required: false, desc: { he: 'לתבנית שהכותרת שלה היא מסמך / תמונה / סרטון: קישור ציבורי (https) לקובץ של הנמען הזה — למשל חשבונית ה-PDF שלו. סוג הכותרת נלקח מהתבנית עצמה. מי ששולח בלי הפרמטר הזה — כל הנמענים מקבלים את קובץ הדוגמה שצורף לתבנית. וואטסאפ מורידה את הקובץ מהקישור, לכן הוא חייב להיות נגיש מהאינטרנט (קישור חתום זמני מתאים).', en: 'For a template whose header is a DOCUMENT / IMAGE / VIDEO: a public https link to THIS recipient\'s file — e.g. their invoice PDF. The header type is taken from the template itself. Without it every recipient gets the sample file attached to the template. WhatsApp downloads the file from the link, so it must be reachable from the internet (a temporary signed link is fine).' } },
          { name: 'headerFilename', in: 'body', type: 'string', required: false, desc: { he: 'שם הקובץ שהלקוח רואה (למסמכים בלבד), למשל "invoice-1234.pdf". ברירת מחדל: סוף הקישור כשהוא נראה כשם קובץ, אחרת שם שנוצר אוטומטית.', en: 'The file name the customer sees (documents only), e.g. "invoice-1234.pdf". Default: the end of the link when it looks like a file name, otherwise a generated one.' } },
          { name: 'from', in: 'body', type: 'string', required: false, desc: { he: 'ארגונים מרובי-מספרים: מאיזה מספר לשלוח — מספר תצוגה או phoneNumberId (ראו GET /numbers). ברירת מחדל: המספר הראשי.', en: 'Multi-number orgs: which number to send FROM — a display number or phoneNumberId (see GET /numbers). Defaults to the primary number.' } },
        ],
        request: `{
  "to": "972501234567",
  "templateId": "invoice_ready_0626",
  "variables": ["דנה", "הזמנה #1234"],
  "buttonVariables": ["abc123"],
  "headerMediaUrl": "https://files.example.com/invoices/1234.pdf",
  "headerFilename": "invoice-1234.pdf"
}`,
        curl: curl('POST', '/messages/send-template', `{ "to": "972501234567", "templateId": "welcome_0626", "variables": ["Dana"] }`),
        response: `{
  "success": true,
  "message": "Template sent",
  "data": { "messageId": "wamid.HBg?" }
}`,
      },
      {
        method: 'GET',
        path: '/messages/{messageId}/status',
        scope: 'conversations:read',
        summary: {
          he: 'סטטוס שליחה של הודעה לפי מזהה ההודעה (ה-messageId שחוזר מ-send-text / send-template, או לכל נמען מ-campaigns/send). שימושי כשמשתמש אומר "לא רואה שההודעה הגיעה". אם הכשל הוא 131042 מתווסף בלוק paymentIssue שמסביר שאמצעי התשלום ל-API נפרד מזה של המודעות (Ads) — טעות נפוצה. כשההודעה נכשלה מוחזר גם failureInfo: הסבר מובנה על קוד השגיאה של Meta (האם היא קשורה למגבלת שיווק, האם כדאי לנסות שוב, מה לעשות) — ובכשלי שיווק (131049 / 130472 / 131050) גם serviceAlternative עם הצעה לשלוח את החלק העסקי כתבנית שירות (UTILITY) או כטקסט חופשי כשחלון 24 השעות פתוח.',
          en: 'Delivery status of a message by its messageId (the id returned from send-text / send-template, or per-recipient from campaigns/send). Use it when a user says "I don\'t see the message arrived". If the failure is Meta 131042, a paymentIssue block is added explaining that the WhatsApp-API payment method is SEPARATE from the Meta Ads payment method — a common mistake.',
        },
        params: [
          { name: 'messageId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה ההודעה (wamid...) שהתקבל בשליחה.', en: 'The message id (wamid...) returned on send.' } },
          { name: 'phone', in: 'query', type: 'string', required: false, desc: { he: 'מספר הנמען לחיפוש מדויק ומהיר (מומלץ). ללא — נסרוק את הודעות הארגון.', en: 'Recipient phone for a fast, exact lookup (recommended). Without it we scan the org\'s messages.' } },
        ],
        curl: `curl "${API_BASE}/messages/wamid.HBgLOTcyNTA.../status?phone=972501234567" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "messageId": "wamid.HBg...",
    "phone": "972501234567",
    "status": "failed",
    "time": "2026-09-17T14:05:00Z",
    "errorMessage": "(131042) ...",
    "paymentIssue": {
      "code": 131042,
      "reason": "no_api_payment_method",
      "message": "אין אמצעי תשלום פעיל לחשבון ה-WhatsApp Business API ב-Meta.",
      "commonMistake": "טעות נפוצה: לחשוב שאמצעי התשלום של המודעות (Ads) מכסה גם הודעות API — אלו אמצעים נפרדים לגמרי.",
      "fix": "Meta Business Settings ▸ Billing & Payments של חשבון ה-WhatsApp — הוסיפו אמצעי תשלום."
    },
    "failureInfo": {
      "metaCode": 131049,
      "reason": "marketing_limit",
      "marketingRelated": true,
      "retryable": false,
      "templateCategory": "MARKETING",
      "summary": "Meta לא מסרה הודעת שיווק זו כדי לשמור על חוויית המשתמש...",
      "whatToDo": ["..."],
      "serviceAlternative": { "applies": "...", "guide": "GET /api/v1/templates/category-guide", "howTo": "POST /api/v1/templates with category UTILITY", "freeTextInsteadIfWindowOpen": "..." }
    }
  }
}`,
      },
    ],
  },
  {
    id: 'otp',
    title: { he: 'קודי אימות (OTP) ב-SMS', en: 'One-time passcodes (OTP) via SMS' },
    description: {
      he: 'שליחת קוד אימות חד-פעמי ב-SMS ללקוח הקצה שלכם, ואימות הקוד שהוא הזין. הקוד נוצר ונשמר (כ-hash) אצלנו ולעולם לא מוחזר בתגובה. הגנות מובנות: תוקף, שימוש חד-פעמי, עד 5 ניסיונות שגויים לקוד, המתנה של 30 שניות בין שליחות ועד 5 קודים לשעה לכל מספר.',
      en: 'Send a one-time passcode by SMS to your end user and verify what they enter. The code is generated and stored (hashed) by Gambot and is never returned in a response. Built-in protections: expiry, single use, max 5 wrong attempts per code, a 30-second resend cooldown and max 5 codes per hour per number.',
    },
    endpoints: [
      {
        method: 'POST',
        path: '/otp/send',
        scope: 'otp:send',
        summary: {
          he: 'יוצר קוד אקראי ושולח אותו ב-SMS. מחזיר otpId לשימוש באימות — הקוד עצמו לא מוחזר.',
          en: 'Generates a random code and sends it by SMS. Returns an otpId to use when verifying — the code itself is never returned.',
        },
        params: [
          { name: 'to', in: 'body', type: 'string', required: true, desc: { he: 'מספר הנייד של המשתמש (05... או 9725...). מקבל גם phoneNumber / phone.', en: 'The user\'s mobile number (05... or 9725...). phoneNumber / phone also accepted.' } },
          { name: 'lang', in: 'body', type: 'string', required: false, desc: { he: 'שפת הודעת ברירת המחדל: he (ברירת מחדל) או en.', en: 'Language of the default message: he (default) or en.' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'ניסוח מותאם. חייב לכלול את {{code}}.', en: 'Custom text. Must contain {{code}}.' } },
          { name: 'codeLength', in: 'body', type: 'number', required: false, desc: { he: 'אורך הקוד, 4–8 (ברירת מחדל 6).', en: 'Code length, 4–8 (default 6).' } },
          { name: 'expiresInSeconds', in: 'body', type: 'number', required: false, desc: { he: 'תוקף הקוד בשניות, 60–900 (ברירת מחדל 300).', en: 'Code lifetime in seconds, 60–900 (default 300).' } },
          { name: 'purpose', in: 'body', type: 'string', required: false, desc: { he: 'תווית חופשית לתיעוד (למשל login).', en: 'Free-form label for your records (e.g. login).' } },
          { name: 'country', in: 'body', type: 'string', required: false, desc: { he: 'מדינת ברירת מחדל למספרים מקומיים (IL וכו\'). בלי זה נעשה שימוש במדינת הארגון.', en: 'Default country for local numbers (IL, etc.). Falls back to the organization\'s country.' } },
        ],
        request: `{
  "to": "0501234567",
  "lang": "he",
  "expiresInSeconds": 300
}`,
        curl: curl('POST', '/otp/send', `{ "to": "0501234567", "lang": "he" }`),
        response: `{
  "success": true,
  "message": "Code sent.",
  "data": {
    "otpId": "3f9c2a7b1d8e4c6f9a0b5d2e7c1a8f34",
    "to": "972501234567",
    "channel": "sms",
    "expiresAt": "2026-11-24T12:10:00Z",
    "expiresInSeconds": 300,
    "maxAttempts": 5
  }
}`,
      },
      {
        method: 'POST',
        path: '/otp/verify',
        scope: 'otp:verify',
        summary: {
          he: 'בודק את הקוד שהמשתמש הזין. תשובה 200 עם verified: true/false. קוד תקין נצרך ולא ניתן להשתמש בו שוב.',
          en: 'Checks the code the user entered. Responds 200 with verified: true/false. A valid code is consumed and cannot be reused.',
        },
        params: [
          { name: 'code', in: 'body', type: 'string', required: true, desc: { he: 'הקוד שהמשתמש הזין.', en: 'The code the user entered.' } },
          { name: 'otpId', in: 'body', type: 'string', required: false, desc: { he: 'המזהה שהוחזר מ-/otp/send (מומלץ). חובה אחד מ-otpId או to.', en: 'The id returned by /otp/send (recommended). One of otpId or to is required.' } },
          { name: 'to', in: 'body', type: 'string', required: false, desc: { he: 'לחלופין: מספר הנייד — נבדק הקוד האחרון שנשלח אליו שטרם נוצל.', en: 'Alternatively: the mobile number — the latest unused code sent to it is checked.' } },
        ],
        request: `{
  "otpId": "3f9c2a7b1d8e4c6f9a0b5d2e7c1a8f34",
  "code": "482910"
}`,
        curl: curl('POST', '/otp/verify', `{ "otpId": "3f9c2a7b1d8e4c6f9a0b5d2e7c1a8f34", "code": "482910" }`),
        response: `{ "success": true, "data": { "verified": true } }

// Wrong code:
{ "success": true, "data": { "verified": false, "reason": "invalid_code", "attemptsLeft": 4 } }
// reason: invalid_code | expired | too_many_attempts | already_used | not_found`,
      },
    ],
  },
  {
    id: 'conversations',
    title: { he: 'שיחות', en: 'Conversations' },
    description: {
      he: 'הצגת שיחות, קריאת היסטוריית הודעות ומספרי השולח של הארגון.',
      en: 'List conversations, read message history and the org\'s sender numbers.',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/numbers',
        scope: 'conversations:read',
        summary: {
          he: 'מספרי ה-WhatsApp המחוברים לשליחה (מספרי השולח) של הארגון. השתמשו ב-phoneNumberId או במספר התצוגה בתור "from" בשליחות, או כ-fromNumberId בקמפיינים. רלוונטי לארגונים מרובי-מספרים.',
          en: 'The org\'s connected WhatsApp SENDER numbers. Use the phoneNumberId or display number as "from" on sends, or as fromNumberId on campaigns. Relevant for multi-number orgs.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/numbers" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "count": 2,
    "items": [
      { "phoneNumberId": "1299669023229774", "displayNumber": "+972 50-397-1731", "isPrimary": true, "status": "CONNECTED" },
      { "phoneNumberId": "1288077087725822", "displayNumber": "+972 55-968-9759", "isPrimary": false, "status": "CONNECTED" }
    ]
  }
}`,
      },
      {
        method: 'GET',
        path: '/conversations',
        scope: 'conversations:read',
        summary: {
          he: 'הצגת שיחות (אנשי קשר) לפי ההודעה האחרונה.',
          en: 'List conversations (contacts) ordered by most recent message.',
        },
        params: [
          { name: 'pageNumber', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 1.', en: 'Default 1.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50 (מקסימום 200).', en: 'Default 50 (max 200).' } },
          { name: 'search', in: 'query', type: 'string', required: false, desc: { he: 'חיפוש חופשי.', en: 'Free-text search.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/conversations?pageSize=50&search=דנה" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "pageNumber": 1,
    "pageSize": 50,
    "count": 2,
    "items": [ { "phoneNumber": "972501234567", "name": "דנה", "lastMessage": "?" } ]
  }
}`,
      },
      {
        method: 'GET',
        path: '/conversations/{phone}/messages',
        scope: 'conversations:read',
        summary: {
          he: 'היסטוריית ההודעות של שיחה אחת (עימוד לפי מזהה הודעה).',
          en: 'Message history for a single conversation (paginated by message id).',
        },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון של הלקוח.', en: 'Customer phone number.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50 (מקסימום 200).', en: 'Default 50 (max 200).' } },
          { name: 'before', in: 'query', type: 'string', required: false, desc: { he: 'שליפת הודעות לפני messageId זה.', en: 'Fetch messages before this messageId.' } },
          { name: 'after', in: 'query', type: 'string', required: false, desc: { he: 'שליפת הודעות אחרי messageId זה.', en: 'Fetch messages after this messageId.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/conversations/972501234567/messages?pageSize=50" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": { "messages": [ { "id": "?", "text": "?", "direction": "in", "time": "?" } ] }
}`,
      },
      {
        method: 'GET',
        path: '/conversations/{phone}/window',
        scope: 'conversations:read',
        summary: {
          he: 'האם חלון 24 השעות של שירות הלקוחות ב-WhatsApp פתוח עבור איש קשר זה? אם windowOpen=false חובה לשלוח תבנית מאושרת (טקסט חופשי נדחה). מחזיר המלצה ידידותית ל-AI.',
          en: 'Is the 24-hour WhatsApp customer-service window OPEN for this contact? If windowOpen=false you must send an approved template (free text is rejected). Returns an AI-friendly recommendation.',
        },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון של הלקוח.', en: 'Customer phone number.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/conversations/972501234567/window" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "phone": "972501234567",
    "windowOpen": false,
    "canSendFreeText": false,
    "requiresTemplate": true,
    "reason": "The 24-hour customer-service window is CLOSED (the contact has not messaged in the last 24h).",
    "recommendation": "Free text will be rejected. Send an approved template.",
    "defaultTemplateId": null
  }
}`,
      },
      {
        method: 'GET',
        path: '/social/accounts',
        scope: 'conversations:read',
        summary: {
          he: 'דפי הפייסבוק וחשבונות האינסטגרם שמחוברים לארגון להודעות ישירות (Messenger + Instagram DMs). רשימה ריקה = לא מחובר, ורק אדם יכול לחבר באפליקציה (הגדרות ← חיבורים, חבילת פרימיום ומעלה). בלי טוקנים. ב-API זמינות הודעות ישירות בלבד — תגובות לא.',
          en: 'The Facebook Pages and Instagram accounts connected to the organization for direct messages (Messenger + Instagram DMs). An empty list = nothing connected, and only a person can connect it in the app (Settings → Connections, Premium and above). No tokens. Only DMs are available through the API — comments are not.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/social/accounts" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "count": 1,
    "items": [ { "pageId": "100000000000000", "pageName": "My Business", "messenger": true, "instagram": { "userId": "17841400000000000", "username": "my_business" }, "subscribed": true, "needsReauth": false, "autoReplyDm": false, "autoReplyComments": false, "privateReplyToComments": false, "connectedAt": "2026-12-21T09:00:00.0000000Z" } ]
  }
}`,
        notes: { he: 'needsReauth=true — החיבור פג ואדם צריך לחבר מחדש באפליקציה.', en: 'needsReauth=true — the connection expired and a person has to reconnect it in the app.' },
      },
      {
        method: 'GET',
        path: '/social/conversations',
        scope: 'conversations:read',
        summary: {
          he: 'שיחות הודעות ישירות של Messenger ו-Instagram לפי ההודעה האחרונה (מטא-דאטה בלבד). אין להן מספר טלפון: כל שיחה מזוהה ב-chatKey (ms_ig_… = אינסטגרם, ms_fb_… = מסנג׳ר) — בו משתמשים בקריאת ההודעות ובשליחה.',
          en: 'Messenger and Instagram direct-message conversations, most recent message first (metadata only). They have no phone number: each one is identified by a chatKey (ms_ig_… = Instagram, ms_fb_… = Messenger), which you use to read the messages and to send.',
        },
        params: [
          { name: 'platform', in: 'query', type: 'string', required: false, desc: { he: 'instagram או messenger. בלי ערך — שניהם.', en: 'instagram or messenger. Omit for both.' } },
          { name: 'pageNumber', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 1.', en: 'Default 1.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50 (מקסימום 200).', en: 'Default 50 (max 200).' } },
          { name: 'search', in: 'query', type: 'string', required: false, desc: { he: 'חלק משם הלקוח.', en: 'Part of the customer\'s name.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/social/conversations?platform=instagram" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "pageNumber": 1, "pageSize": 50, "count": 1, "total": 1,
    "items": [ { "chatKey": "ms_ig_1234567890123456", "channel": "instagram", "pageId": "100000000000000", "name": "דנה כהן", "lastMessage": "שלום, יש מקום ביום שלישי?", "lastMessageTime": "2026-12-21T09:15:00Z", "lastMessageDirection": "incoming", "unreadCount": 1 } ]
  }
}`,
        notes: { he: 'GET /conversations (וואטסאפ) מציג גם שיחות כאלה עם שדה channel — אבל שם phone הוא chatKey; השתמשו בנקודות הקצה של /social.', en: 'GET /conversations (WhatsApp) also lists such chats with a channel field — but there `phone` is the chatKey; use the /social endpoints.' },
      },
      {
        method: 'GET',
        path: '/social/conversations/{chatKey}/messages',
        scope: 'conversations:read',
        summary: {
          he: 'היסטוריית ההודעות של שיחת Messenger / Instagram אחת, מהחדשה לישנה. בעמוד הראשון (בלי before/after) חוזר גם window: האם עדיין אפשר לענות (הלקוח כתב ב-24 השעות האחרונות). הודעה שהלקוח מחק לא נחשפת (deletedByCustomer). מדיה (תמונה / הקלטה / קובץ) מגיעה כטקסט מציין-מקום בלבד.',
          en: 'The message history of one Messenger / Instagram conversation, newest first. The first page (no before/after) also returns window: whether you can still answer (the customer wrote in the last 24 hours). A message the customer deleted is not exposed (deletedByCustomer). Media (photo / voice note / file) arrives as a placeholder text only.',
        },
        params: [
          { name: 'chatKey', in: 'path', type: 'string', required: true, desc: { he: 'ms_ig_… / ms_fb_… מ-GET /social/conversations או מ-message.chatKey באירוע ה-webhook.', en: 'ms_ig_… / ms_fb_… from GET /social/conversations or from message.chatKey of the webhook event.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50 (מקסימום 200).', en: 'Default 50 (max 200).' } },
          { name: 'before', in: 'query', type: 'string', required: false, desc: { he: 'messageId: הודעות ישנות ממנו.', en: 'messageId: messages older than it.' } },
          { name: 'after', in: 'query', type: 'string', required: false, desc: { he: 'messageId: הודעות חדשות ממנו.', en: 'messageId: messages newer than it.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/social/conversations/ms_ig_1234567890123456/messages?pageSize=20" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "chatKey": "ms_ig_1234567890123456", "channel": "instagram", "name": "דנה כהן",
    "window": { "open": true, "canSendFreeText": true, "lastCustomerMessageAt": "2026-12-21T09:15:00Z", "expiresAt": "2026-12-22T09:15:00Z" },
    "count": 2, "hasMore": false,
    "messages": [
      { "messageId": "mid.$cAAB...", "direction": "incoming", "senderName": "דנה כהן", "text": "שלום, יש מקום ביום שלישי?", "time": "2026-12-21T09:15:00Z" },
      { "messageId": "mid.$cAAC...", "direction": "outgoing", "senderName": "Gambot API", "text": "בטח, ב-10:00?", "time": "2026-12-21T09:16:00Z", "status": "read" }
    ]
  }
}`,
        notes: { he: 'status של הודעה יוצאת: sent ← delivered ← read. זה גם אישור המסירה של הודעה ששלחתם.', en: 'An outgoing message\'s status goes sent → delivered → read. This is also how you confirm delivery of a message you sent.' },
      },
      {
        method: 'POST',
        path: '/social/messages/send-text',
        scope: 'messages:send',
        summary: {
          he: 'מענה בטקסט חופשי להודעה ישירה ב-Messenger / Instagram. אפשר רק לענות למי שכתב לעסק — אי אפשר לפתוח שיחה עם אדם שלא כתב, ואין תבניות בהודעות ישירות. Meta מאפשרת שליחה אוטומטית רק עד 24 שעות מהודעת הלקוח האחרונה; אחרי זה 409 social_window_closed והלקוח צריך לכתוב שוב (איש צוות עדיין יכול לענות מתיבת הצ׳אט של גמבוט עד 7 ימים). נספר כהודעה בקרדיטי ה-API של תקופת הניסיון.',
          en: 'Answer a Messenger / Instagram direct message with free text. You can only answer someone who wrote to the business — there is no way to start a DM with a person who did not, and there are no templates in DMs. Meta allows an automated send only within 24 hours of the customer\'s last message; after that you get 409 social_window_closed and the customer has to write again (a team member can still answer from the Gambot inbox for up to 7 days). Counted as a message in the trial API credits.',
        },
        params: [
          { name: 'chatKey', in: 'body', type: 'string', required: true, desc: { he: 'ms_ig_… / ms_fb_… (גם "to" מתקבל).', en: 'ms_ig_… / ms_fb_… ("to" is accepted too).' } },
          { name: 'text', in: 'body', type: 'string', required: true, desc: { he: 'תוכן ההודעה, עד 1000 תווים (ארוך יותר נדחה, לא נחתך).', en: 'The message, up to 1000 characters (longer is rejected, never cut).' } },
        ],
        request: `{ "chatKey": "ms_ig_1234567890123456", "text": "בטח, ב-10:00?" }`,
        curl: curl('POST', '/social/messages/send-text', `{ "chatKey": "ms_ig_1234567890123456", "text": "בטח, ב-10:00?" }`),
        response: `{
  "success": true,
  "message": "Accepted by Meta for sending - this is NOT a delivery confirmation. Read the chat to see the message's status.",
  "data": { "messageId": "mid.$cAAC...", "chatKey": "ms_ig_1234567890123456", "channel": "instagram", "deliveryConfirmed": false, "checkStatus": "GET /api/v1/social/conversations/ms_ig_1234567890123456/messages (…)" }
}`,
        notes: { he: 'שגיאות: 404 not_found (chatKey לא קיים בארגון), 409 social_window_closed (חלון 24 השעות נסגר), 409 account_not_connected (הדף/החשבון כבר לא מחובר — אדם מחבר מחדש באפליקציה), 400 על טקסט ארוך מדי. ב-409 social_window_closed אין תבנית לשלוח — מחכים שהלקוח יכתוב שוב.', en: 'Errors: 404 not_found (no such chatKey in the organization), 409 social_window_closed (the 24-hour window is closed), 409 account_not_connected (the Page / account is no longer connected — a person reconnects it in the app), 400 for a too-long text. On 409 social_window_closed there is no template to send — wait for the customer to write again.' },
      },
      {
        method: 'GET',
        path: '/media/{mediaId}',
        scope: 'conversations:read',
        summary: {
          he: 'מדיה של שיחות (לא ספריית המדיה — לספרייה ראו /library/files): הורדת קובץ מדיה (תמונה, וידאו, הקלטה, מסמך) של הודעה. אחסון המדיה פרטי — לכן הודעות מה-API מחזירות mediaId ו-mediaUrl שהוא הכתובת הזו, ויש לפנות אליה עם אותו Gambot Token. נגישים רק קבצים של הארגון שלכם.',
          en: 'CHAT MEDIA (not the media library — for the library see /library/files): download a message\'s media file (image, video, audio/voice note, document). Media storage is private, so messages from the API return a mediaId and a mediaUrl that points to this endpoint — call it with the same Gambot Token. Only your organization\'s files are accessible.',
        },
        params: [
          { name: 'mediaId', in: 'path', type: 'string', required: true, desc: { he: 'ה-mediaId שהוחזר בהודעה.', en: 'The mediaId returned on a message.' } },
          { name: 'format', in: 'query', type: 'string', required: false, desc: { he: 'redirect (ברירת מחדל — 302 לקישור חתום ל-15 דקות) · json (מחזיר { url, expiresAt }) · stream (הקובץ עצמו).', en: 'redirect (default — 302 to a signed link valid 15 minutes) · json (returns { url, expiresAt }) · stream (the file bytes).' } },
          { name: 'ttlMinutes', in: 'query', type: 'int', required: false, desc: { he: 'תוקף הקישור החתום בדקות (1–1440, ברירת מחדל 15).', en: 'Validity of the signed link in minutes (1–1440, default 15).' } },
        ],
        request: null,
        curl: `curl -L "${API_BASE}/media/MEDIA_ID?format=stream" -o file \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `// ?format=json
{
  "success": true,
  "data": { "mediaId": "1abc...", "url": "https://storage.googleapis.com/...&X-Goog-Signature=...", "expiresAt": "2026-10-07T14:15:00Z" }
}`,
        notes: {
          he: 'אם הלקוח שלכם שולח את כותרת Authorization גם בהמשך ה-redirect, הקישור החתום יידחה — השתמשו ב-?format=stream, או ב-?format=json והורידו את ה-url ללא כותרת Authorization.',
          en: 'If your HTTP client forwards the Authorization header across the redirect, the signed link is rejected — use ?format=stream, or ?format=json and download the url without an Authorization header.',
        },
      },
      {
        method: 'GET',
        path: '/media/meta/{metaMediaId}',
        scope: 'conversations:read',
        summary: {
          he: 'הורדת מדיה של הודעה נכנסת לפי מזהה המדיה של WhatsApp — המזהה שמגיע ב-media[].metaMediaId של אירוע ה-webhook incoming_message (שם יש גם downloadUrl מוכן). עובד גם אם הקובץ עוד לא נשמר אצלנו — הוא נמשך מ-WhatsApp לפי דרישה (WhatsApp שומרת מדיה כ-30 יום).',
          en: 'Download an inbound message\'s media by its WhatsApp media id — the id delivered in media[].metaMediaId of the incoming_message webhook event (which also carries a ready-made downloadUrl). Works even if the file is not stored yet — it is fetched from WhatsApp on demand (WhatsApp keeps media ~30 days).',
        },
        params: [
          { name: 'metaMediaId', in: 'path', type: 'string', required: true, desc: { he: 'המזהה מה-webhook (media[].metaMediaId).', en: 'The id from the webhook (media[].metaMediaId).' } },
          { name: 'from', in: 'query', type: 'string', required: false, desc: { he: 'מספר השולח (ספרות בלבד) — מומלץ, כדי שהקובץ יישמר ויוגש מההעתק שלנו.', en: 'Sender phone (digits only) — recommended so the file is stored and served from our copy.' } },
          { name: 'format', in: 'query', type: 'string', required: false, desc: { he: 'כמו ב-/media/{mediaId}: redirect (ברירת מחדל) · json · stream.', en: 'Same as /media/{mediaId}: redirect (default) · json · stream.' } },
          { name: 'ttlMinutes', in: 'query', type: 'int', required: false, desc: { he: 'תוקף הקישור החתום בדקות (1–1440, ברירת מחדל 15).', en: 'Validity of the signed link in minutes (1–1440, default 15).' } },
        ],
        request: null,
        curl: `curl -L "${API_BASE}/media/meta/1234567890?from=972501234567&format=stream" -o file \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `// ?format=json
{
  "success": true,
  "data": { "mediaId": "1abc...", "url": "https://storage.googleapis.com/...&X-Goog-Signature=...", "expiresAt": "2026-10-07T14:15:00Z" }
}`,
        notes: {
          he: 'שגיאות: 404 not_found — מזהה שגוי, מדיה של ארגון אחר, או שפג תוקפה ב-WhatsApp ואין לנו עותק. MCP: הכלי gambot_get_media_url.',
          en: 'Errors: 404 not_found — wrong id, another organization\'s media, or it expired at WhatsApp and we hold no copy. MCP: the gambot_get_media_url tool.',
        },
      },
      {
        method: 'POST',
        path: '/library/files',
        scope: 'library:write',
        summary: {
          he: 'ספריית המדיה (קבצים שאתם שומרים בכוונה, לא מדיה של שיחות): העלאת קובץ או טקסט לאחסון אונליין. שלחו text (למשל JSON/Markdown), contentBase64 או url (Gambot מוריד ומאחסן) — או multipart עם part בשם file. מחזיר permanentUrl: קישור קבוע שאינו פג לעולם. עם ttlHours (1–168) מחזיר גם קישור זמני בשדה url + expiresAt.',
          en: 'MEDIA LIBRARY (files you store on purpose — not chat media): upload a file or text for online storage. Send text (e.g. JSON/Markdown), contentBase64 or url (Gambot downloads and re-hosts it) — or multipart with a part named file. Returns permanentUrl: a link that never expires. With ttlHours (1–168) it also returns an expiring link in url + expiresAt.',
        },
        params: [
          { name: 'text', in: 'body', type: 'string', required: false, desc: { he: 'תוכן טקסט לשמירה. השתמשו ב-fileName לקביעת הסוג (config.json, notes.md).', en: 'Text content to store. Use fileName to set the type (config.json, notes.md).' } },
          { name: 'contentBase64', in: 'body', type: 'string', required: false, desc: { he: 'תוכן הקובץ ב-base64 (גם data: URI).', en: 'File content as base64 (a data: URI is accepted).' } },
          { name: 'url', in: 'body', type: 'string', required: false, desc: { he: 'כתובת ציבורית להורדה ואחסון.', en: 'Public URL to download and re-host.' } },
          { name: 'fileName', in: 'body', type: 'string', required: false, desc: { he: 'שם הקובץ כולל סיומת.', en: 'File name including extension.' } },
          { name: 'contentType', in: 'body', type: 'string', required: false, desc: { he: 'סוג MIME (מזוהה לפי הסיומת אם חסר).', en: 'MIME type (guessed from the extension when omitted).' } },
          { name: 'folderId', in: 'body', type: 'string', required: false, desc: { he: 'תיקייה בספרייה (GET /media/folders).', en: 'Library folder (GET /media/folders).' } },
          { name: 'ttlHours', in: 'body', type: 'int', required: false, desc: { he: 'ריק/0 = קישור קבוע בלבד. 1–168 = מחזיר גם קישור זמני שפג אחרי מספר השעות (מקסימום 7 ימים).', en: 'Empty/0 = permanent link only. 1–168 = also return an expiring link that dies after that many hours (max 7 days).' } },
        ],
        request: `{
  "text": "{ \\"openHours\\": \\"9-18\\" }",
  "fileName": "config.json",
  "ttlHours": 24
}`,
        curl: curl('POST', '/library/files', `{ "text": "{ \\"openHours\\": \\"9-18\\" }", "fileName": "config.json", "ttlHours": 24 }`),
        response: `{
  "success": true,
  "message": "File uploaded.",
  "data": {
    "id": "k3J9...", "mediaId": "1T3Jn...", "name": "config.json", "mimeType": "application/json", "fileType": "document", "size": 24,
    "folderId": "", "createdAt": "2026-10-18T10:00:00Z",
    "permanentUrl": "https://gambot.azurewebsites.net/api/media/share?t=...",
    "url": "https://storage.googleapis.com/...&X-Goog-Signature=...", "expiring": true, "expiresAt": "2026-10-19T10:00:00Z"
  }
}`,
        notes: {
          he: 'קישור permanentUrl אינו דורש כותרת Authorization ופועל עד למחיקת הקובץ. קבצים עד 50MB. MCP: gambot_library_upload_file.',
          en: 'permanentUrl needs no Authorization header and works until the file is deleted. Files up to 50MB. MCP: gambot_upload_media.',
        },
      },
      {
        method: 'GET',
        path: '/library/files',
        scope: 'library:read',
        summary: {
          he: 'ספריית המדיה (לא מדיה של שיחות): רשימת הקבצים השמורים (מהחדש לישן). כל פריט כולל permanentUrl (קבוע) ו-url (זהה, או קישור זמני כשנשלח ttlHours).',
          en: 'MEDIA LIBRARY (not chat media): list stored files (newest first). Each item has permanentUrl (permanent) and url (same, or an expiring link when ttlHours is sent).',
        },
        params: [
          { name: 'folderId', in: 'query', type: 'string', required: false, desc: { he: 'סינון לפי תיקייה.', en: 'Filter by folder.' } },
          { name: 'fileType', in: 'query', type: 'string', required: false, desc: { he: 'image | video | audio | document', en: 'image | video | audio | document' } },
          { name: 'q', in: 'query', type: 'string', required: false, desc: { he: 'חיפוש בשם הקובץ.', en: 'Search in the file name.' } },
          { name: 'limit', in: 'query', type: 'int', required: false, desc: { he: '1–100 (ברירת מחדל 50).', en: '1–100 (default 50).' } },
          { name: 'offset', in: 'query', type: 'int', required: false, desc: { he: 'דילוג.', en: 'Skip.' } },
          { name: 'ttlHours', in: 'query', type: 'int', required: false, desc: { he: 'קישורים זמניים ל-1–168 שעות. ללא = קבועים.', en: 'Expiring links for 1–168 hours. Omit = permanent.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/library/files?fileType=image&limit=20" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "items": [ { "id": "k3J9...", "name": "logo.png", "fileType": "image", "permanentUrl": "...", "url": "..." } ], "count": 1, "total": 1, "limit": 20, "offset": 0 } }`,
      },
      {
        method: 'GET',
        path: '/library/files/{id}',
        scope: 'library:read',
        summary: {
          he: 'קובץ אחד מהספרייה עם הקישורים שלו. includeContent=true מחזיר גם את התוכן (content) של קובץ טקסט קטן (עד 512KB) — כך קוראים מידע ששמרתם.',
          en: 'One library file with its links. includeContent=true also returns the content of a small text file (up to 512KB) — this is how you read back information you stored.',
        },
        params: [
          { name: 'id', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקובץ (id).', en: 'File id.' } },
          { name: 'ttlHours', in: 'query', type: 'int', required: false, desc: { he: 'קישור זמני ל-1–168 שעות; ללא = קבוע.', en: 'Expiring link for 1–168 hours; omit = permanent.' } },
          { name: 'includeContent', in: 'query', type: 'boolean', required: false, desc: { he: 'החזר את הטקסט של קובץ טקסט קטן.', en: 'Return the text of a small text file.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/library/files/FILE_ID?includeContent=true" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "k3J9...", "name": "config.json", "mimeType": "application/json", "permanentUrl": "...", "url": "...", "expiring": false, "expiresAt": null, "content": "{ \\"openHours\\": \\"9-18\\" }" } }`,
      },
      {
        method: 'PUT',
        path: '/library/files/{id}',
        scope: 'library:write',
        summary: {
          he: 'החלפת התוכן של קובץ קיים במקום — אותו id ואותו permanentUrl, כך שכל מי שמצביע על הקישור מקבל מיד את התוכן החדש. מתאים לשמירת קובץ הגדרות / מחירון אונליין מעודכן.',
          en: 'Replace the content of an existing file in place — same id and same permanentUrl, so everything pointing to the link serves the new content immediately. Ideal for keeping an online config / price list current.',
        },
        params: [
          { name: 'id', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקובץ.', en: 'File id.' } },
          { name: 'text | contentBase64 | url', in: 'body', type: 'string', required: false, desc: { he: 'התוכן החדש (כמו בהעלאה).', en: 'The new content (as in upload).' } },
          { name: 'fileName', in: 'body', type: 'string', required: false, desc: { he: 'שם תצוגה חדש.', en: 'New display name.' } },
          { name: 'contentType', in: 'body', type: 'string', required: false, desc: { he: 'סוג MIME חדש.', en: 'New MIME type.' } },
        ],
        request: `{ "text": "{ \\"openHours\\": \\"8-20\\" }" }`,
        curl: curl('PUT', '/library/files/FILE_ID', `{ "text": "{ \\"openHours\\": \\"8-20\\" }" }`),
        response: `{ "success": true, "message": "File updated.", "data": { "id": "k3J9...", "permanentUrl": "...", "size": 25 } }`,
      },
      {
        method: 'DELETE',
        path: '/library/files/{id}',
        scope: 'library:write',
        summary: {
          he: 'מחיקת קובץ מהספרייה — הרשומה והקובץ עצמו; הקישור הקבוע וכל קישור זמני מפסיקים לעבוד. לא ניתן לשחזור.',
          en: 'Delete a library file — the record and the stored file; its permanent link and any expiring links stop working. Irreversible.',
        },
        params: [
          { name: 'id', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקובץ.', en: 'File id.' } },
        ],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/library/files/FILE_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "File deleted.", "data": { "id": "k3J9...", "deleted": true, "fileDeleted": true } }`,
      },
      {
        method: 'GET',
        path: '/library/folders',
        scope: 'library:read',
        summary: { he: 'רשימת תיקיות ספריית המדיה.', en: 'List the media library folders.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/library/folders" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "items": [ { "id": "f1...", "name": "Menus", "parentId": "" } ], "count": 1 } }`,
      },
      {
        method: 'POST',
        path: '/library/folders',
        scope: 'library:write',
        summary: { he: 'יצירת תיקייה בספריית המדיה (אפשר בתוך parentId).', en: 'Create a media library folder (optionally inside parentId).' },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם התיקייה.', en: 'Folder name.' } },
          { name: 'parentId', in: 'body', type: 'string', required: false, desc: { he: 'תיקיית אב.', en: 'Parent folder.' } },
        ],
        request: `{ "name": "Menus" }`,
        curl: curl('POST', '/library/folders', `{ "name": "Menus" }`),
        response: `{ "success": true, "message": "Folder created.", "data": { "id": "f1...", "name": "Menus", "parentId": "" } }`,
      },
      {
        method: 'GET',
        path: '/conversations/sla',
        scope: 'conversations:read',
        summary: {
          he: 'שיחות לפי SLA של זמן-תגובה: מי ממתין למענה וכמה זמן. השעון מתחיל בהודעה הנכנסת האחרונה ונעצר בכל מענה (אנושי או בוט). level=open (ברירת מחדל: warn+breach), all, ok, warn, breach.',
          en: 'Conversations by message-response SLA: who is waiting for a reply and for how long. The clock starts at the last inbound message and stops on any reply (human or bot). level=open (default: warn+breach), all, ok, warn, breach.',
        },
        params: [
          { name: 'level', in: 'query', type: 'string', required: false, desc: { he: 'open (ברירת מחדל) | all | ok | warn | breach', en: 'open (default) | all | ok | warn | breach' } },
          { name: 'pageNumber', in: 'query', type: 'number', required: false, desc: { he: 'מספר עמוד.', en: 'Page number.' } },
          { name: 'pageSize', in: 'query', type: 'number', required: false, desc: { he: 'גודל עמוד (עד 200).', en: 'Page size (max 200).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/conversations/sla?level=open" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "level": "open",
    "config": { "warnMinutes": 180, "breachMinutes": 720, "statuses": ["Open","In Process"], "businessHoursEnabled": true },
    "count": 1, "total": 1,
    "items": [
      { "phone": "972501234567", "name": "Dana", "lastMessageTime": "2026-09-15T08:00:00Z",
        "lastConversationStatus": "Open", "waitingMinutes": 240, "level": "warn", "ownerId": "", "ownerName": "" }
    ]
  }
}`,
      },
      {
        method: 'GET',
        path: '/conversations/{phone}/sla',
        scope: 'conversations:read',
        summary: {
          he: 'SLA של זמן-תגובה לשיחה אחת: האם הלקוח ממתין, כמה דקות, והרמה (ok/warn/breach).',
          en: 'Message-response SLA for one conversation: is the customer waiting, for how many minutes, and the level (ok/warn/breach).',
        },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון של הלקוח.', en: 'Customer phone number.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/conversations/972501234567/sla" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "phone": "972501234567", "name": "Dana", "lastMessageDirection": "inbound",
    "lastMessageTime": "2026-09-15T08:00:00Z", "lastConversationStatus": "Open",
    "waiting": true, "waitingMinutes": 240, "level": "warn",
    "config": { "warnMinutes": 180, "breachMinutes": 720, "businessHoursEnabled": true }
  }
}`,
      },
    ],
  },
  {
    id: 'templates',
    title: { he: 'תבניות', en: 'Templates' },
    description: {
      he: 'ניהול תבניות WhatsApp — רשימה, פרטים, משתנים ויצירה. יצירת תבנית תומכת ב-Header של טקסט או מדיה (תמונה/וידאו/מסמך), Body עם משתני {{1}}, Footer וכפתורים (Quick Reply / URL / טלפון). ראו דוגמאות מלאות למטה.',
      en: 'Manage WhatsApp templates — list, details, variables and creation. Template creation supports a text or media (image/video/document) Header, a Body with {{1}} variables, a Footer and Buttons (Quick Reply / URL / Phone). Build them smart: add a URL button so recipients act in one tap, use a media Header for promos, and for MARKETING templates include an unsubscribe Footer — if you omit one, Gambot auto-adds a localized opt-out ("להסרה השב הסר" / "Reply STOP to unsubscribe"). See full examples below.',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/templates',
        scope: 'templates:read',
        summary: { he: 'כל התבניות של הארגון.', en: 'All templates for the organization.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/templates" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": [ { "id": "?", "name": "welcome_0626", "language": "he", "status": "APPROVED" } ]
}`,
      },
      {
        method: 'GET',
        path: '/templates/category-guide',
        scope: 'templates:read',
        summary: {
          he: 'מדריך שירות (UTILITY) מול שיווק (MARKETING): איך Meta מחליטה, למה תבנית שירות זולה ופחות נחסמת (שגיאות 131049 / 130472), דפוסי כתיבה שאושרו כשירות ודוגמאות מוכנות לתבניות שירות. כולל גם metaTemplateRules — כללי הפורמט והמגבלות של Meta (ערך דוגמה לכל משתנה, מגבלות אורך וכמות, ופענוח סיבות דחייה). קראו אותו לפני יצירת תבנית שירות, ובכל כשל שיווק ב-GET /messages/{id}/status.',
          en: 'Service (UTILITY) vs MARKETING guide: how Meta decides, why service templates are cheaper and less likely to be blocked (errors 131049 / 130472), writing patterns that get approved as service, and ready-made service-template examples. It also carries metaTemplateRules — Meta\'s format rules and limits (a sample value for every variable, length and count limits, and what each rejection reason means). Read it before creating a service template and after any marketing failure in GET /messages/{id}/status.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/templates/category-guide" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": { "summary": "...", "observedInPractice": { ... }, "examples": [ { "name": "...", "template": { "category": "UTILITY", "components": [ ... ] } } ] }
}`,
      },
      {
        method: 'GET',
        path: '/templates/{templateId}',
        scope: 'templates:read',
        summary: {
          he: 'תבנית בודדת כולל סטטוס האישור של Meta (APPROVED / PENDING / REJECTED). בתבנית שנדחתה: reason וגם, כש-Meta מסרה, rejectionDetail ו-rejectionRecommendation — ההסבר של Meta מה לתקן.',
          en: 'A single template incl. Meta approval status (APPROVED / PENDING / REJECTED). For a rejected template: reason and, when Meta gave one, rejectionDetail and rejectionRecommendation — Meta\'s own explanation of what to fix.',
        },
        params: [
          { name: 'templateId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התבנית.', en: 'Template id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/templates/welcome_0626" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": { "id": "?", "name": "welcome_0626", "status": "APPROVED", "components": [ ? ] }
}

// REJECTED:
{
  "success": true,
  "data": {
    "id": "?", "name": "pump_schedule_0626", "status": "REJECTED", "reason": "INVALID_FORMAT",
    "rejectionDetail": "The template is missing text samples in the header, the body or the buttons.",
    "rejectionRecommendation": "You need to either remove the variables or add samples. ..."
  }
}`,
      },
      {
        method: 'GET',
        path: '/templates/{templateId}/variables',
        scope: 'templates:read',
        summary: { he: 'המשתנים הדינמיים של התבנית.', en: 'The template\'s dynamic variables.' },
        params: [
          { name: 'templateId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התבנית.', en: 'Template id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/templates/welcome_0626/variables" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": [ { "key": "dynamic_var1", "label": "שם" } ]
}`,
      },
      {
        method: 'POST',
        path: '/templates',
        scope: 'templates:write',
        summary: {
          he: 'יצירת תבנית חדשה (נשלחת ל-Meta לאישור). תומכת ב-Header טקסט/מדיה, Body עם משתנים, Footer וכפתורים. שמות חייבים להיות באנגלית, lowercase_with_underscores. ברירת המחדל לכל תבנית: להגיש קודם כשירות (UTILITY) - אי אפשר לדעת מראש איך Meta תסווג, ואם היא תסווג מחדש התבנית פשוט ממשיכה כשיווק. רק הודעה קידומית בבירור נוצרת מיד כשיווק. ההמלצה חוזרת בתשובה ב-categoryGuidance.recommendation; בדקו את הקטגוריה האמיתית ב-GET /templates/{id}. חשוב: לכל משתנה ({{1}}, {{2}}...) בגוף ההודעה, ובכתובת של כפתור קישור, חובה ערך דוגמה (example) — בלי זה Meta דוחה את התבנית תוך שניות (INVALID_FORMAT, "missing text samples") והקריאה נדחית ב-400 missing_examples. היצירה רק מגישה את התבנית (PENDING): את ההכרעה של Meta בודקים ב-GET /templates/{id} — ובדחייה מופיעים reason, rejectionDetail ו-rejectionRecommendation. שאר כללי הפורמט של Meta: GET /templates/category-guide ← metaTemplateRules.',
          en: 'Create a new template (submitted to Meta for approval). Supports text/media Header, Body with variables, Footer and Buttons. Names must be English, lowercase_with_underscores. Default for every template: submit it as service (UTILITY) first - nobody can know in advance how Meta will classify it, and if Meta re-labels it, it simply continues as marketing. Only a clearly promotional message is created as MARKETING right away. The advice comes back in the response as categoryGuidance.recommendation; check the real category with GET /templates/{id}. Important: every variable ({{1}}, {{2}}...) in the body, and in a URL button\'s url, needs a sample value (example) — without it Meta rejects the template within seconds (INVALID_FORMAT, "missing text samples") and the call is refused with 400 missing_examples. Creating only submits the template (PENDING): check Meta\'s verdict with GET /templates/{id} — a rejection carries reason, rejectionDetail and rejectionRecommendation. The other Meta format rules: GET /templates/category-guide → metaTemplateRules.',
        },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם התבנית (אנגלית, קווים תחתונים).', en: 'Template name (English, underscores).' } },
          { name: 'language', in: 'body', type: 'string', required: true, desc: { he: 'קוד שפה, למשל he / en.', en: 'Language code, e.g. he / en.' } },
          { name: 'category', in: 'body', type: 'string', required: true, desc: { he: 'MARKETING / UTILITY / AUTHENTICATION.', en: 'MARKETING / UTILITY / AUTHENTICATION.' } },
          { name: 'components', in: 'body', type: 'object[]', required: true, desc: { he: 'רכיבי התבנית: HEADER (TEXT או IMAGE/VIDEO/DOCUMENT), BODY, FOOTER, BUTTONS (QUICK_REPLY / URL / PHONE_NUMBER). לדיוור (MARKETING) יש לכלול Footer להסרה — אם לא נכלל, Gambot יוסיף אוטומטית "להסרה השב הסר". לכל משתנה {{n}} חובה example (בגוף: example.body_text, בכתובת כפתור קישור: example). ראו דוגמאות למטה.', en: 'Template components: HEADER (TEXT or IMAGE/VIDEO/DOCUMENT), BODY, FOOTER, BUTTONS (QUICK_REPLY / URL / PHONE_NUMBER). For MARKETING (broadcast), include an unsubscribe Footer — if omitted, Gambot auto-adds "Reply STOP to unsubscribe". Every {{n}} variable needs an example (body: example.body_text, URL button: example). See examples below.' } },
          { name: 'headerMediaUrl', in: 'body', type: 'string', required: false, desc: { he: 'קיצור: כתובת URL ציבורית של מדיה. Gambot מעלה אותה ל-Meta ומזריק את ה-header_handle לרכיב ה-HEADER אוטומטית.', en: 'Shortcut: a public media URL. Gambot uploads it to Meta and injects the header_handle into the HEADER component automatically.' } },
          { name: 'headerFormat', in: 'body', type: 'string', required: false, desc: { he: 'פורמט ל-headerMediaUrl: IMAGE / VIDEO / DOCUMENT (ברירת מחדל IMAGE).', en: 'Format for headerMediaUrl: IMAGE / VIDEO / DOCUMENT (default IMAGE).' } },
          { name: 'gmbtMediaId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה מדיה של Gambot (לתצוגה מקדימה). לרוב מיותר בעת שימוש ב-headerMediaUrl.', en: 'Gambot media id (for preview). Usually unnecessary when using headerMediaUrl.' } },
        ],
        request: `{
  "name": "order_confirmation_0626",
  "language": "he",
  "category": "UTILITY",
  "components": [
    { "type": "HEADER", "format": "TEXT", "text": "הזמנה {{1}}", "example": { "header_text": ["1234"] } },
    { "type": "BODY", "text": "שלום {{1}}, הזמנה {{2}} התקבלה בהצלחה!", "example": { "body_text": [["דנה", "1234"]] } },
    { "type": "FOOTER", "text": "Gambot — שירות לקוחות" },
    { "type": "BUTTONS", "buttons": [
      { "type": "QUICK_REPLY", "text": "פרטי ההזמנה" },
      { "type": "URL", "text": "מעבר לאתר", "url": "https://shop.co.il/orders/{{1}}", "example": ["1234"] },
      { "type": "PHONE_NUMBER", "text": "התקשרו אלינו", "phone_number": "+972500000000" }
    ] }
  ]
}`,
        curl: curl('POST', '/templates', `{ "name": "order_confirmation_0626", "language": "he", "category": "UTILITY", "components": [ { "type": "BODY", "text": "שלום {{1}}, הזמנה {{2}} התקבלה.", "example": { "body_text": [["דנה", "1234"]] } } ] }`),
        response: `{
  "success": true,
  "message": "Template created",
  "data": { "id": "?", "status": "PENDING" },
  "categoryGuidance": {
    "requestedCategory": "UTILITY",
    "metaDecides": true,
    "guide": "GET /api/v1/templates/category-guide",
    "recommendation": "Default for EVERY template: submit it as UTILITY (service) first ...",
    "estimate": { "verdict": "...", "utilityScore": 40, "issues": ["..."], "tips": ["..."] },
    "likelyMetaCategory": "MARKETING",
    "warning": "..."
  },
  "formatWarnings": [ { "code": "...", "blocking": false, "component": "BODY", "message": "..." } ]
}`,
        examples: [
          {
            label: { he: '1) טקסט בלבד (Body + משתנה)', en: '1) Text only (Body + variable)' },
            code: curl('POST', '/templates', `{
  "name": "welcome_new_customer_0626",
  "language": "he",
  "category": "MARKETING",
  "components": [
    { "type": "BODY", "text": "ברוך הבא {{1}}! שמחים שהצטרפת אלינו", "example": { "body_text": [["דנה"]] } }
  ]
}`),
          },
          {
            label: { he: '2) Header טקסט + Footer', en: '2) Text header + Footer' },
            code: curl('POST', '/templates', `{
  "name": "appointment_reminder_0626",
  "language": "he",
  "category": "UTILITY",
  "components": [
    { "type": "HEADER", "format": "TEXT", "text": "תזכורת לתור" },
    { "type": "BODY", "text": "היי {{1}}, יש לך תור ב-{{2}}.", "example": { "body_text": [["דנה", "10:00"]] } },
    { "type": "FOOTER", "text": "ניתן לבטל עד 24 שעות מראש" }
  ]
}`),
          },
          {
            label: { he: '3) Header תמונה — קיצור headerMediaUrl (קריאה בודדת)', en: '3) Image header — headerMediaUrl shortcut (single call)' },
            code: curl('POST', '/templates', `{
  "name": "promo_summer_sale_0626",
  "language": "he",
  "category": "MARKETING",
  "headerMediaUrl": "https://cdn.example.com/summer.jpg",
  "headerFormat": "IMAGE",
  "components": [
    { "type": "BODY", "text": "מבצע קיץ! עד 50% הנחה על {{1}} עכשיו.", "example": { "body_text": [["הכול"]] } },
    { "type": "FOOTER", "text": "בתוקף עד סוף החודש" },
    { "type": "BUTTONS", "buttons": [ { "type": "URL", "text": "למבצע", "url": "https://shop.co.il" } ] }
  ]
}`),
          },
          {
            label: { he: '4) Header תמונה — עם header_handle שהועלה מראש (ראו POST /templates/media)', en: '4) Image header — with a pre-uploaded header_handle (see POST /templates/media)' },
            code: curl('POST', '/templates', `{
  "name": "receipt_document_0626",
  "language": "he",
  "category": "UTILITY",
  "components": [
    { "type": "HEADER", "format": "DOCUMENT", "example": { "header_handle": ["4::aW1hZ2Uv...<handle-from-upload>"] } },
    { "type": "BODY", "text": "מצורפת הקבלה עבור הזמנה {{1}}.", "example": { "body_text": [["1234"]] } }
  ]
}`),
          },
          {
            label: { he: '5) Header וידאו', en: '5) Video header' },
            code: curl('POST', '/templates', `{
  "name": "product_demo_0626",
  "language": "he",
  "category": "MARKETING",
  "headerMediaUrl": "https://cdn.example.com/demo.mp4",
  "headerFormat": "VIDEO",
  "components": [
    { "type": "BODY", "text": "צפו בהדגמה של {{1}}", "example": { "body_text": [["המוצר החדש"]] } }
  ]
}`),
          },
          {
            label: { he: '6) כפתורים — Quick Reply + URL דינמי + טלפון', en: '6) Buttons — Quick Reply + dynamic URL + phone' },
            code: curl('POST', '/templates', `{
  "name": "order_shipped_0626",
  "language": "he",
  "category": "UTILITY",
  "components": [
    { "type": "BODY", "text": "הזמנתך {{1}} נשלחה!", "example": { "body_text": [["1234"]] } },
    { "type": "BUTTONS", "buttons": [
      { "type": "QUICK_REPLY", "text": "קיבלתי, תודה" },
      { "type": "URL", "text": "מעקב משלוח", "url": "https://track.co.il/{{1}}", "example": ["1234"] },
      { "type": "PHONE_NUMBER", "text": "התקשרו אלינו", "phone_number": "+972500000000" }
    ] }
  ]
}`),
          },
          {
            label: { he: '7) MCP — הכלי gambot_create_template (מדיה, כפתורים ו-Footer)', en: '7) MCP — gambot_create_template tool (media + buttons + footer)' },
            code: `// MCP tool call — gambot_create_template
{
  "name": "promo_summer_sale_0626",
  "language": "he",
  "category": "MARKETING",
  "headerMediaUrl": "https://cdn.example.com/summer.jpg",
  "headerFormat": "IMAGE",
  "components": [
    { "type": "BODY", "text": "מבצע קיץ! עד 50% הנחה.", "example": { "body_text": [["הכול"]] } },
    { "type": "FOOTER", "text": "בתוקף עד סוף החודש" },
    { "type": "BUTTONS", "buttons": [ { "type": "QUICK_REPLY", "text": "אני רוצה!" } ] }
  ]
}`,
          },
          {
            label: { he: '8) דיוור חכם — כפתור קישור + Footer הסרה (מתווסף אוטומטית)', en: '8) Smart broadcast — link button + opt-out Footer (auto-added)' },
            code: curl('POST', '/templates', `{
  "name": "newsletter_promo_0626",
  "language": "he",
  "category": "MARKETING",
  "headerMediaUrl": "https://cdn.example.com/newsletter.jpg",
  "headerFormat": "IMAGE",
  "components": [
    { "type": "BODY", "text": "היי {{1}}, יש לנו חדשות! גלו את הקולקציה החדשה שלנו.", "example": { "body_text": [["דנה"]] } },
    { "type": "BUTTONS", "buttons": [ { "type": "URL", "text": "לצפייה בקולקציה", "url": "https://shop.co.il/new" } ] }
  ]
}
// category=MARKETING ואין FOOTER → Gambot יוסיף אוטומטית:
//   { "type": "FOOTER", "text": "להסרה השב הסר" }`),
          },
        ],
      },
      {
        method: 'POST',
        path: '/templates/media',
        scope: 'templates:write',
        summary: {
          he: 'העלאת מדיה (תמונה/וידאו/מסמך) מכתובת URL ציבורית ל-Meta וקבלת header_handle לשימוש חוזר עבור רכיב HEADER של תבנית.',
          en: 'Upload media (image/video/document) from a public URL to Meta and get a reusable header_handle for a template HEADER component.',
        },
        params: [
          { name: 'url', in: 'body', type: 'string', required: true, desc: { he: 'כתובת URL ציבורית של המדיה.', en: 'Public URL of the media.' } },
          { name: 'type', in: 'body', type: 'string', required: false, desc: { he: 'סוג MIME (למשל image/png, video/mp4, application/pdf).', en: 'MIME type (e.g. image/png, video/mp4, application/pdf).' } },
        ],
        request: `{
  "url": "https://cdn.example.com/summer.jpg",
  "type": "image/jpeg"
}`,
        curl: curl('POST', '/templates/media', `{ "url": "https://cdn.example.com/summer.jpg", "type": "image/jpeg" }`),
        response: `{
  "success": true,
  "message": "Media uploaded",
  "data": {
    "headerHandle": "4::aW1hZ2Uv...",
    "gmbtMediaId": "?",
    "mediaId": "?",
    "mediaUrl": "https://cdn.example.com/summer.jpg"
  }
}`,
        examples: [
          {
            label: { he: 'MCP — הכלי gambot_upload_template_media', en: 'MCP — gambot_upload_template_media tool' },
            code: `// MCP tool call — gambot_upload_template_media
{ "url": "https://cdn.example.com/summer.jpg", "type": "image/jpeg" }
// → returns { headerHandle } to place in a HEADER component's example.header_handle`,
          },
        ],
      },
    ],
  },
  {
    id: 'contacts',
    title: { he: 'אנשי קשר', en: 'Contacts' },
    description: {
      he: 'יצירה, שליפה ועדכון של אנשי קשר, כולל שדות בסיס ושדות דינמיים (Custom Fields).',
      en: 'Create, fetch and update contacts, including base and dynamic (custom) fields.',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/contacts/fields',
        scope: 'contacts:read',
        summary: {
          he: 'הגדרות השדות של איש קשר (בסיס + דינמיים). באנשי קשר, הערכים הדינמיים נשמרים כמפתחות ברמה העליונה — שלחו אותם תחת customFields.',
          en: 'Contact field definitions (base + dynamic). For contacts, dynamic values are stored as top-level keys — send them under customFields.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/contacts/fields" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": { "count": 8, "fields": [
    { "Name": "name", "Type": "text", "Label": "שם", "Options": null },
    { "Name": "city", "Type": "select", "Label": "עיר", "Options": ["תל אביב", "חיפה"] }
  ] }
}`,
      },
      {
        method: 'GET',
        path: '/contacts/ctwa',
        scope: 'contacts:read',
        summary: {
          he: 'אנשי קשר שנוצרו ממודעת Click-to-WhatsApp (CTWA) — כל אחד מועשר במידע על המודעה שממנה הגיע.',
          en: 'Contacts created from a Click-to-WhatsApp (CTWA) ad — each enriched with the originating ad info.',
        },
        params: [
          { name: 'adId', in: 'query', type: 'string', required: false, desc: { he: 'רק אנשי קשר מהמודעה הזו (referralSourceId).', en: 'Only contacts from this ad (referralSourceId).' } },
          { name: 'sourceType', in: 'query', type: 'string', required: false, desc: { he: 'מקור ההפניה: ad או post.', en: 'Referral origin: ad or post.' } },
          { name: 'dateFrom', in: 'query', type: 'string', required: false, desc: { he: 'תאריך התחלה yyyy-MM-dd (לפי תאריך יצירת איש הקשר).', en: 'Start date yyyy-MM-dd (on contact creation date).' } },
          { name: 'dateTo', in: 'query', type: 'string', required: false, desc: { he: 'תאריך סיום yyyy-MM-dd (כולל).', en: 'End date yyyy-MM-dd (inclusive).' } },
          { name: 'pageNumber', in: 'query', type: 'integer', required: false, desc: { he: 'מספר עמוד (ברירת מחדל 1).', en: 'Page number (default 1).' } },
          { name: 'pageSize', in: 'query', type: 'integer', required: false, desc: { he: 'גודל עמוד 1–200 (ברירת מחדל 30).', en: 'Page size 1–200 (default 30).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/contacts/ctwa?sourceType=ad&pageSize=20" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": { "pageNumber": 1, "pageSize": 20, "count": 1, "total": 1, "items": [
    {
      "phoneNumber": "972501234567",
      "name": "דנה כהן",
      "email": "",
      "ownerId": "?", "ownerName": "?",
      "createdOn": "2026-09-14 10:22:11",
      "keys": ["Leads", "Referral-ad"],
      "ctwa": {
        "adId": "120200000000000",
        "sourceType": "ad",
        "headline": "מבצע קיץ 50% הנחה",
        "body": "?",
        "sourceUrl": "https://fb.me/?",
        "platform": "facebook",
        "ctwaClid": "ARA?"
      }
    }
  ] }
}`,
      },
      {
        method: 'POST',
        path: '/contacts',
        scope: 'contacts:write',
        summary: { he: 'יצירת איש קשר (מחזיר את הקיים אם הטלפון מוכר). כולל שדות דינמיים תחת customFields.', en: 'Create a contact (returns the existing one if the phone is known). Includes dynamic fields under customFields.' },
        params: [
          { name: 'phoneNumber', in: 'body', type: 'string', required: true, desc: { he: 'מספר הטלפון. מקבל גם to.', en: 'Phone number. to also accepted.' } },
          { name: 'name', in: 'body', type: 'string', required: false, desc: { he: 'שם.', en: 'Name.' } },
          { name: 'email', in: 'body', type: 'string', required: false, desc: { he: 'אימייל.', en: 'Email.' } },
          { name: 'keys', in: 'body', type: 'string[]', required: false, desc: { he: 'תגיות/רשימות (ברירת מחדל Leads).', en: 'Tags/lists (default Leads).' } },
          { name: 'customFields', in: 'body', type: 'object', required: false, desc: { he: 'שדות דינמיים (נכתבים כמפתחות ברמה העליונה). ראו GET /contacts/fields.', en: 'Dynamic fields (written as top-level keys). See GET /contacts/fields.' } },
        ],
        request: `{
  "phoneNumber": "972501234567",
  "name": "דנה כהן",
  "email": "dana@example.com",
  "keys": ["Leads", "VIP"],
  "customFields": { "city": "תל אביב", "birthday": "1990-05-01" }
}`,
        curl: curl('POST', '/contacts', `{ "phoneNumber": "972501234567", "name": "Dana", "customFields": { "city": "תל אביב" } }`),
        response: `{ "success": true, "message": "Contact created", "data": { "id": "?" } }`,
      },
      {
        method: 'GET',
        path: '/contacts/{phone}',
        scope: 'contacts:read',
        summary: { he: 'שליפת איש קשר לפי מספר טלפון.', en: 'Fetch a contact by phone number.' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/contacts/972501234567" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "phoneNumber": "972501234567", "name": "Dana", "consent": true, "isSpam": false } }`,
      },
      {
        method: 'PATCH',
        path: '/contacts/{phone}',
        scope: 'contacts:write',
        summary: { he: 'עדכון איש קשר — רק השדות שנשלחו, כולל שדות דינמיים תחת customFields, וכן consent/isSpam. מקבל גם POST.', en: 'Update a contact — only provided fields, incl. dynamic fields under customFields, plus consent/isSpam. POST also accepted.' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
          { name: 'name', in: 'body', type: 'string', required: false, desc: { he: 'שם.', en: 'Name.' } },
          { name: 'email', in: 'body', type: 'string', required: false, desc: { he: 'אימייל.', en: 'Email.' } },
          { name: 'keys', in: 'body', type: 'string[]', required: false, desc: { he: 'תגיות/רשימות.', en: 'Tags/lists.' } },
          { name: 'consent', in: 'body', type: 'boolean', required: false, desc: { he: 'הסכמה לדיוור: true=הסכמה, false=הסרה (מוחרג מדיוורים).', en: 'Marketing consent: true=opt-in, false=opt-out (excluded from broadcasts).' } },
          { name: 'isSpam', in: 'body', type: 'boolean', required: false, desc: { he: 'סימון כספאם (מוחרג מדיוורים).', en: 'Mark as spam (excluded from broadcasts).' } },
          { name: 'customFields', in: 'body', type: 'object', required: false, desc: { he: 'שדות דינמיים.', en: 'Dynamic fields.' } },
        ],
        request: `{ "name": "Dana Cohen", "customFields": { "city": "חיפה" } }`,
        curl: curl('PATCH', '/contacts/972501234567', `{ "name": "Dana Cohen", "customFields": { "city": "חיפה" } }`),
        response: `{ "success": true, "message": "Contact updated" }`,
      },
      {
        method: 'POST',
        path: '/contacts/{phone}/consent',
        scope: 'contacts:write',
        summary: { he: 'קביעת הסכמה לדיוור. consent=false מסיר את איש הקשר מכל הדיוורים העתידיים (הסרה מרשימת התפוצה).', en: 'Set marketing consent. consent=false opts the contact out of all future broadcasts (unsubscribe).' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
          { name: 'consent', in: 'body', type: 'boolean', required: true, desc: { he: 'true=הסכמה לדיוור, false=הסרה / הוסר מהתפוצה.', en: 'true=opt-in, false=opt-out / unsubscribed.' } },
          { name: 'source', in: 'body', type: 'string', required: false, desc: { he: 'הערת תיעוד חופשית על מקור ההסכמה/ההסרה.', en: 'Free-text audit note on where consent/opt-out came from.' } },
        ],
        request: `{ "consent": false, "source": "phone call" }`,
        curl: curl('POST', '/contacts/972501234567/consent', `{ "consent": false, "source": "phone call" }`),
        response: `{ "success": true, "data": { "phoneNumber": "972501234567", "consent": false, "mailable": false }, "message": "Contact opted out — excluded from future broadcasts." }`,
      },
      {
        method: 'POST',
        path: '/contacts/{phone}/spam',
        scope: 'contacts:write',
        summary: { he: 'סימון/ביטול סימון של איש קשר כספאם. סימון כספאם גם מסיר אותו מהתפוצה (consent=false).', en: 'Mark/unmark a contact as spam. Marking as spam also opts them out (consent=false).' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
          { name: 'isSpam', in: 'body', type: 'boolean', required: true, desc: { he: 'true=סמן כספאם, false=נקה את הסימון.', en: 'true=mark as spam, false=clear the flag.' } },
        ],
        request: `{ "isSpam": true }`,
        curl: curl('POST', '/contacts/972501234567/spam', `{ "isSpam": true }`),
        response: `{ "success": true, "data": { "phoneNumber": "972501234567", "isSpam": true }, "message": "Contact marked as spam and excluded from broadcasts." }`,
      },
      {
        method: 'POST',
        path: '/contacts/{phone}/owner',
        scope: 'contacts:write',
        summary: { he: 'שיוך בעלים לאיש קשר (כמו "הקצה" בצ׳אט). owner="gambot_ai" מחזיר את השיחה ל-Gambot AI (הסוכן יענה להודעה הבאה); "unassigned" = לא מוקצה; או מזהה משתמש מ-GET /users.', en: 'Assign the contact\'s owner (like "Assign" in the chat). owner="gambot_ai" hands the chat back to Gambot AI (the AI agent answers the next message); "unassigned" = no owner; or a user id from GET /users.' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
          { name: 'owner', in: 'body', type: 'string', required: true, desc: { he: '"gambot_ai" | "unassigned" | מזהה משתמש (uID).', en: '"gambot_ai" | "unassigned" | a user id (uID).' } },
        ],
        request: `{ "owner": "gambot_ai" }`,
        curl: curl('POST', '/contacts/972501234567/owner', `{ "owner": "gambot_ai" }`),
        response: `{ "success": true, "data": { "phoneNumber": "972501234567", "ownerId": "4Y1MxCp8x1UkYc1y1dkRkKzQiflK", "ownerName": "Gambot AI" }, "message": "Contact handed to Gambot AI - the AI agent answers its next message." }`,
      },
      {
        method: 'GET',
        path: '/contacts/tags',
        scope: 'contacts:read',
        summary: { he: 'תגיות אנשי הקשר של הארגון (keys) — התוויות שאיש קשר יכול לשאת ושקמפיינים מכוונים אליהן.', en: "The organization's contact tags (keys) — the labels a contact can carry and that campaigns target." },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/contacts/tags" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 3, "tags": ["Leads", "Customers", "VIP"] } }`,
      },
      {
        method: 'GET',
        path: '/contacts/categories',
        scope: 'contacts:read',
        summary: { he: 'קטגוריות השיחה של הארגון. לאיש קשר יש לכל היותר קטגוריה אחת (בניגוד לתגיות).', en: "The org's conversation categories. A contact has at most one category (unlike tags)." },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/contacts/categories" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 2, "categories": ["מכירות", "תמיכה"] } }`,
      },
      {
        method: 'POST',
        path: '/contacts/{phone}/tags',
        scope: 'contacts:write',
        summary: { he: 'הוספה/הסרה של תגיות לאיש קשר אחד — ממוזג עם התגיות הקיימות (ללא החלפה עיוורת). להחלפה מלאה השתמשו ב-PATCH עם keys.', en: 'Add/remove tags on one contact — merges with existing tags (no blind replace). For a full overwrite use PATCH with keys.' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
          { name: 'add', in: 'body', type: 'string[]', required: false, desc: { he: 'תגיות להוספה (נוצרות אוטומטית אם חדשות).', en: 'Tags to add (auto-created if new).' } },
          { name: 'remove', in: 'body', type: 'string[]', required: false, desc: { he: 'תגיות להסרה.', en: 'Tags to remove.' } },
        ],
        request: `{ "add": ["VIP"], "remove": ["Cold"] }`,
        curl: curl('POST', '/contacts/972501234567/tags', `{ "add": ["VIP"], "remove": ["Cold"] }`),
        response: `{ "success": true, "data": { "phoneNumber": "972501234567", "keys": ["Leads", "VIP"] }, "message": "Tags updated." }`,
      },
      {
        method: 'POST',
        path: '/contacts/tags/bulk',
        scope: 'contacts:write',
        summary: { he: 'הוספה/הסרה של תגיות למספר אנשי קשר בבת אחת. בחרו את הקהל לפי phones ו/או fromTag (כל מי שמחזיק כרגע בתגית זו).', en: 'Add/remove tags across many contacts at once. Select the audience by phones and/or fromTag (everyone who currently has that tag).' },
        params: [
          { name: 'phones', in: 'body', type: 'string[]', required: false, desc: { he: 'רשימת מספרי טלפון מפורשת.', en: 'Explicit list of phone numbers.' } },
          { name: 'fromTag', in: 'body', type: 'string', required: false, desc: { he: 'החל על כל איש קשר שמחזיק כרגע בתגית זו.', en: 'Apply to every contact that currently has this tag.' } },
          { name: 'add', in: 'body', type: 'string[]', required: false, desc: { he: 'תגיות להוספה.', en: 'Tags to add.' } },
          { name: 'remove', in: 'body', type: 'string[]', required: false, desc: { he: 'תגיות להסרה.', en: 'Tags to remove.' } },
        ],
        request: `{ "fromTag": "Leads", "add": ["Q1-Campaign"] }`,
        curl: curl('POST', '/contacts/tags/bulk', `{ "fromTag": "Leads", "add": ["Q1-Campaign"] }`),
        response: `{ "success": true, "data": { "requested": 120, "updated": 120, "notFound": [] }, "message": "Tags updated on 120 contact(s)." }`,
      },
      {
        method: 'POST',
        path: '/contacts/{phone}/status',
        scope: 'contacts:write',
        summary: { he: 'קביעת סטטוס השיחה של איש הקשר (Open / In Process / Closed) — אותו שדה שתיבת הצ׳אט מסננת לפיו.', en: 'Set the contact conversation status (Open / In Process / Closed) — the same field the chat inbox filters on.' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
          { name: 'status', in: 'body', type: 'string', required: true, desc: { he: 'Open | In Process | Closed.', en: 'Open | In Process | Closed.' } },
        ],
        request: `{ "status": "Closed" }`,
        curl: curl('POST', '/contacts/972501234567/status', `{ "status": "Closed" }`),
        response: `{ "success": true, "data": { "phoneNumber": "972501234567", "status": "Closed" }, "message": "Conversation status updated." }`,
      },
      {
        method: 'POST',
        path: '/contacts/{phone}/category',
        scope: 'contacts:write',
        summary: { he: 'קביעת קטגוריית השיחה (תווית אחת). מחרוזת ריקה מנקה אותה. ראו GET /contacts/categories.', en: 'Set the conversation category (a single label). Empty string clears it. See GET /contacts/categories.' },
        params: [
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'מספר הטלפון.', en: 'Phone number.' } },
          { name: 'category', in: 'body', type: 'string', required: true, desc: { he: 'תווית הקטגוריה (ריק מנקה).', en: 'Category label (empty clears).' } },
        ],
        request: `{ "category": "מכירות" }`,
        curl: curl('POST', '/contacts/972501234567/category', `{ "category": "מכירות" }`),
        response: `{ "success": true, "data": { "phoneNumber": "972501234567", "category": "מכירות" }, "message": "Conversation category updated." }`,
      },
    ],
  },
  {
    id: 'leads',
    title: { he: 'לידים', en: 'Leads' },
    description: {
      he: 'יצירה, שליפה, הצגה ועדכון של לידים — כולל כל שדות הבסיס והשדות הדינמיים (customFields).',
      en: 'Create, fetch, list and update leads — including all base fields and dynamic fields (customFields).',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/leads/fields',
        scope: 'leads:read',
        summary: {
          he: 'הגדרות השדות של ליד — baseFields + customFields. בלידים, הערכים הדינמיים נשמרים במפת customFields מקוננת.',
          en: 'Lead field definitions — baseFields + customFields. For leads, dynamic values are stored in a nested customFields map.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/leads/fields" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "baseFields": ["title", "contactPhone", "value", "priority", "source", "status", "stageId", "..."],
    "customFields": [ { "key": "budget", "label": "תקציב", "type": "number" }, { "key": "region", "label": "אזור", "type": "select", "options": ["צפון", "דרום"] } ]
  }
}`,
      },
      {
        method: 'GET',
        path: '/leads',
        scope: 'leads:read',
        summary: { he: 'הצגת לידים (עם עימוד וחיפוש).', en: 'List leads (paginated + search).' },
        params: [
          { name: 'pageNumber', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 1.', en: 'Default 1.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50 (מקסימום 200).', en: 'Default 50 (max 200).' } },
          { name: 'search', in: 'query', type: 'string', required: false, desc: { he: 'חיפוש חופשי.', en: 'Free-text search.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/leads?pageSize=50" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "total": 12, "count": 12, "items": [ { "id": "?", "title": "?" } ] } }`,
      },
      {
        method: 'GET',
        path: '/leads/{leadId}',
        scope: 'leads:read',
        summary: { he: 'שליפת ליד בודד לפי מזהה.', en: 'Fetch a single lead by id.' },
        params: [
          { name: 'leadId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הליד.', en: 'Lead id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/leads/LEAD_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "LEAD_ID", "title": "?", "status": "?" } }`,
      },
      {
        method: 'POST',
        path: '/leads',
        scope: 'leads:write',
        summary: { he: 'יצירת ליד CRM (איש קשר נוצר אם חסר, שליחת תבנית אופציונלית). מקבל את כל שדות הבסיס + customFields.', en: 'Create a CRM lead (contact created if missing, optional template send). Accepts all base fields + customFields.' },
        params: [
          { name: 'lead', in: 'body', type: 'object', required: true, desc: { he: 'אובייקט הליד: PhoneNumber (חובה), Name, Email, וכל שדה בסיס (title, value, priority, source, status, stageId, companyName…) + customFields.', en: 'Lead object: PhoneNumber (required), Name, Email, and any base field (title, value, priority, source, status, stageId, companyName…) + customFields.' } },
          { name: 'templateMessageData', in: 'body', type: 'object', required: false, desc: { he: 'תבנית לשליחה מיידית לליד.', en: 'Template to send immediately to the lead.' } },
        ],
        request: `{
  "lead": {
    "PhoneNumber": "972501234567",
    "Name": "דנה כהן",
    "Email": "dana@example.com",
    "title": "פנייה מהאתר",
    "value": "2500",
    "currency": "ILS",
    "priority": "high",
    "source": "website",
    "companyName": "Acme",
    "customFields": { "budget": "5000", "region": "צפון" }
  }
}`,
        curl: curl('POST', '/leads', `{ "lead": { "PhoneNumber": "972501234567", "Name": "Dana", "title": "Website lead", "customFields": { "budget": "5000" } } }`),
        response: `{ "success": true, "message": "Lead created successfully.", "data": { "leadId": "?" } }`,
      },
      {
        method: 'PATCH',
        path: '/leads/{leadId}',
        scope: 'leads:write',
        summary: { he: 'עדכון ליד — כל שדה בסיס + customFields (ממוזג עם הקיים). מקבל גם POST.', en: 'Update a lead — any base field + customFields (merged with existing). POST also accepted.' },
        params: [
          { name: 'leadId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הליד.', en: 'Lead id.' } },
          { name: 'title', in: 'body', type: 'string', required: false, desc: { he: 'כותרת.', en: 'Title.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'סטטוס.', en: 'Status.' } },
          { name: 'stageId', in: 'body', type: 'string', required: false, desc: { he: 'שלב בצינור.', en: 'Pipeline stage.' } },
          { name: 'value', in: 'body', type: 'string', required: false, desc: { he: 'ערך העסקה.', en: 'Deal value.' } },
          { name: 'tags', in: 'body', type: 'string[]', required: false, desc: { he: 'תגיות.', en: 'Tags.' } },
          { name: 'customFields', in: 'body', type: 'object', required: false, desc: { he: 'שדות דינמיים (ממוזגים עם הקיימים).', en: 'Dynamic fields (merged with existing).' } },
        ],
        request: `{ "status": "in_progress", "value": "1500", "customFields": { "region": "דרום" } }`,
        curl: curl('PATCH', '/leads/LEAD_ID', `{ "status": "in_progress", "customFields": { "region": "דרום" } }`),
        response: `{ "success": true, "message": "Lead updated" }`,
      },
    ],
  },
  {
    id: 'cases',
    title: { he: 'פניות', en: 'Cases' },
    description: {
      he: 'יצירה, שליפה, הצגה ועדכון של פניות (Tickets) — כולל שדות בסיס ושדות דינמיים (customFields).',
      en: 'Create, fetch, list and update cases (tickets) — including base and dynamic fields (customFields).',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/cases/fields',
        scope: 'cases:read',
        summary: {
          he: 'הגדרות השדות של פנייה — baseFields + customFields. בפניות, הערכים הדינמיים נשמרים במפת customFields מקוננת.',
          en: 'Case field definitions — baseFields + customFields. For cases, dynamic values are stored in a nested customFields map.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/cases/fields" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "baseFields": ["subject", "description", "contactPhone", "category", "priority", "statusId", "stageId", "..."],
    "customFields": [ { "key": "orderNumber", "label": "מספר הזמנה", "type": "text" } ]
  }
}`,
      },
      {
        method: 'GET',
        path: '/cases',
        scope: 'cases:read',
        summary: { he: 'הצגת פניות (עם עימוד וחיפוש).', en: 'List cases (paginated + search).' },
        params: [
          { name: 'pageNumber', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 1.', en: 'Default 1.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50 (מקסימום 200).', en: 'Default 50 (max 200).' } },
          { name: 'search', in: 'query', type: 'string', required: false, desc: { he: 'חיפוש חופשי.', en: 'Free-text search.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/cases?pageSize=50" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "total": 5, "count": 5, "items": [ { "id": "?", "subject": "?" } ] } }`,
      },
      {
        method: 'GET',
        path: '/cases/{caseId}',
        scope: 'cases:read',
        summary: { he: 'שליפת פנייה בודדת לפי מזהה.', en: 'Fetch a single case by id.' },
        params: [
          { name: 'caseId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הפנייה.', en: 'Case id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/cases/CASE_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "CASE_ID", "subject": "?", "statusId": "?" } }`,
      },
      {
        method: 'GET',
        path: '/cases/sla',
        scope: 'cases:read',
        summary: {
          he: 'פניות לפי SLA לכל שלב: אילו פניות חרגו מיעד הזמן של השלב או בסיכון. status=open (ברירת מחדל: breached+at_risk), all, breached, at_risk, ok, none, resolved. מודע לשעות העבודה כשמוגדר.',
          en: 'Cases by per-stage SLA: which cases breached the stage time target or are at risk. status=open (default: breached+at_risk), all, breached, at_risk, ok, none, resolved. Business-hours-aware when configured.',
        },
        params: [
          { name: 'status', in: 'query', type: 'string', required: false, desc: { he: 'open (ברירת מחדל) | all | breached | at_risk | ok | none | resolved', en: 'open (default) | all | breached | at_risk | ok | none | resolved' } },
          { name: 'pageNumber', in: 'query', type: 'number', required: false, desc: { he: 'מספר עמוד.', en: 'Page number.' } },
          { name: 'pageSize', in: 'query', type: 'number', required: false, desc: { he: 'גודל עמוד (עד 200).', en: 'Page size (max 200).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/cases/sla?status=open" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "status": "open",
    "config": { "businessHoursEnabled": true, "stages": [ { "stageId": "new", "stageName": "New", "hours": 1, "unit": "days", "enabled": true } ] },
    "count": 1, "total": 1,
    "items": [
      { "caseId": "CASE_ID", "subject": "Order issue", "contactPhone": "972501234567", "priority": "high",
        "stageId": "new", "stageName": "New", "stageEnteredAt": "2026-09-13T08:00:00Z", "stageDueAt": "2026-09-14T08:00:00Z",
        "slaHours": 1, "slaUnit": "days", "minutesInStage": 2880, "minutesRemaining": -1440, "breached": true, "status": "breached" }
    ]
  }
}`,
      },
      {
        method: 'POST',
        path: '/cases',
        scope: 'cases:write',
        summary: { he: 'יצירת פנייה חדשה. כולל category ושדות דינמיים תחת customFields.', en: 'Create a new case. Includes category and dynamic fields under customFields.' },
        params: [
          { name: 'subject', in: 'body', type: 'string', required: true, desc: { he: 'נושא הפנייה.', en: 'Case subject.' } },
          { name: 'description', in: 'body', type: 'string', required: false, desc: { he: 'תיאור.', en: 'Description.' } },
          { name: 'contactPhone', in: 'body', type: 'string', required: false, desc: { he: 'קישור לאיש קשר.', en: 'Link to a contact.' } },
          { name: 'priority', in: 'body', type: 'string', required: false, desc: { he: 'עדיפות.', en: 'Priority.' } },
          { name: 'category', in: 'body', type: 'string', required: false, desc: { he: 'קטגוריה.', en: 'Category.' } },
          { name: 'customFields', in: 'body', type: 'object', required: false, desc: { he: 'שדות דינמיים. ראו GET /cases/fields.', en: 'Dynamic fields. See GET /cases/fields.' } },
        ],
        request: `{ "subject": "בעיה בהזמנה", "contactPhone": "972501234567", "priority": "high", "category": "billing", "customFields": { "orderNumber": "1234" } }`,
        curl: curl('POST', '/cases', `{ "subject": "Order issue", "contactPhone": "972501234567", "customFields": { "orderNumber": "1234" } }`),
        response: `{ "success": true, "message": "Case created", "data": { "id": "?" } }`,
      },
      {
        method: 'PATCH',
        path: '/cases/{caseId}',
        scope: 'cases:write',
        summary: { he: 'עדכון פנייה — שדות בסיס + customFields (ממוזג עם הקיים). מקבל גם POST.', en: 'Update a case — base fields + customFields (merged with existing). POST also accepted.' },
        params: [
          { name: 'caseId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הפנייה.', en: 'Case id.' } },
          { name: 'statusId', in: 'body', type: 'string', required: false, desc: { he: 'סטטוס.', en: 'Status.' } },
          { name: 'priority', in: 'body', type: 'string', required: false, desc: { he: 'עדיפות.', en: 'Priority.' } },
          { name: 'category', in: 'body', type: 'string', required: false, desc: { he: 'קטגוריה.', en: 'Category.' } },
          { name: 'customFields', in: 'body', type: 'object', required: false, desc: { he: 'שדות דינמיים (ממוזגים עם הקיימים).', en: 'Dynamic fields (merged with existing).' } },
        ],
        request: `{ "statusId": "closed", "customFields": { "resolution": "refunded" } }`,
        curl: curl('PATCH', '/cases/CASE_ID', `{ "statusId": "closed", "customFields": { "resolution": "refunded" } }`),
        response: `{ "success": true, "message": "Case updated" }`,
      },
    ],
  },
  {
    id: 'tasks',
    title: { he: 'משימות', en: 'Tasks' },
    description: {
      he: 'יצירה, הצגה, שליפה ועדכון של משימות (עם קישור אופציונלי לאיש קשר).',
      en: 'Create, list, fetch and update tasks (optionally linked to a contact).',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/tasks',
        scope: 'tasks:read',
        summary: { he: 'הצגת המשימות של הארגון.', en: 'List the organization\'s tasks.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/tasks" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 3, "items": [ { "id": "?", "title": "?" } ] } }`,
      },
      {
        method: 'GET',
        path: '/tasks/{taskId}',
        scope: 'tasks:read',
        summary: { he: 'שליפת משימה בודדת לפי מזהה.', en: 'Fetch a single task by id.' },
        params: [
          { name: 'taskId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המשימה.', en: 'Task id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/tasks/TASK_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "TASK_ID", "title": "?", "status": "open" } }`,
      },
      {
        method: 'PATCH',
        path: '/tasks/{taskId}',
        scope: 'tasks:write',
        summary: { he: 'עדכון משימה — רק השדות שנשלחו. מקבל גם POST.', en: 'Update a task — only provided fields. POST also accepted.' },
        params: [
          { name: 'taskId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המשימה.', en: 'Task id.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'סטטוס (open/done…).', en: 'Status (open/done…).' } },
          { name: 'priority', in: 'body', type: 'string', required: false, desc: { he: 'עדיפות.', en: 'Priority.' } },
          { name: 'dueDate', in: 'body', type: 'string', required: false, desc: { he: 'תאריך יעד.', en: 'Due date.' } },
        ],
        request: `{ "status": "done" }`,
        curl: curl('PATCH', '/tasks/TASK_ID', `{ "status": "done" }`),
        response: `{ "success": true, "message": "Task updated" }`,
      },
      {
        method: 'POST',
        path: '/tasks',
        scope: 'tasks:write',
        summary: { he: 'יצירת משימה חדשה.', en: 'Create a new task.' },
        params: [
          { name: 'title', in: 'body', type: 'string', required: true, desc: { he: 'כותרת המשימה.', en: 'Task title.' } },
          { name: 'description', in: 'body', type: 'string', required: false, desc: { he: 'תיאור.', en: 'Description.' } },
          { name: 'dueDate', in: 'body', type: 'string', required: false, desc: { he: 'תאריך יעד.', en: 'Due date.' } },
          { name: 'priority', in: 'body', type: 'string', required: false, desc: { he: 'עדיפות (low/medium/high).', en: 'Priority (low/medium/high).' } },
          { name: 'contactPhone', in: 'body', type: 'string', required: false, desc: { he: 'קישור לאיש קשר.', en: 'Link to a contact.' } },
        ],
        request: `{ "title": "להתקשר לדנה", "dueDate": "2026-09-20", "priority": "high", "contactPhone": "972501234567" }`,
        curl: curl('POST', '/tasks', `{ "title": "Call Dana", "priority": "high" }`),
        response: `{ "success": true, "message": "Task created", "data": { "id": "?" } }`,
      },
    ],
  },
  {
    id: 'notes',
    title: { he: 'הערות', en: 'Notes' },
    description: {
      he: 'קריאת ההערות שנכתבו ידנית ומפוזרות ברחבי המערכת — על אנשי קשר (מהצ׳אט/ציר הזמן), לידים ופניות. זהו אותו מקור נתונים כמו "מרכז ההערות" שבמערכת. סננו לפי מקור, טווח תאריכים, כותב או חיפוש חופשי, ושלפו את ההערות של רשומה בודדת.',
      en: 'Read the human-written notes scattered across the app — on contacts (from the chat/timeline), leads and cases (פניות). This is the same data source as the in-app "Notes Hub". Filter by source, date range, author or free-text search, and fetch the notes of a single record.',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/notes',
        scope: 'notes:read',
        summary: {
          he: 'הצגה/חיפוש הערות מכל המקורות (אנשי קשר, לידים, פניות). ברירת מחדל: 30 הימים האחרונים.',
          en: 'List/search notes across all sources (contacts, leads, cases). Defaults to the last 30 days.',
        },
        params: [
          { name: 'source', in: 'query', type: 'string', required: false, desc: { he: 'סינון לפי מקור: contact | lead | case (השמיטו לכולם).', en: 'Filter by source: contact | lead | case (omit for all).' } },
          { name: 'dateFrom', in: 'query', type: 'string', required: false, desc: { he: 'תאריך התחלה yyyy-MM-dd.', en: 'Start date yyyy-MM-dd.' } },
          { name: 'dateTo', in: 'query', type: 'string', required: false, desc: { he: 'תאריך סיום yyyy-MM-dd (כולל).', en: 'End date yyyy-MM-dd (inclusive).' } },
          { name: 'userId', in: 'query', type: 'string', required: false, desc: { he: 'רק הערות שנכתבו על ידי משתמש זה (uID).', en: 'Only notes written by this user (uID).' } },
          { name: 'search', in: 'query', type: 'string', required: false, desc: { he: 'התאמת טקסט חופשי בתוך גוף ההערה.', en: 'Free-text match inside the note body.' } },
          { name: 'pageNumber', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 1.', en: 'Default 1.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 30 (מקסימום 200).', en: 'Default 30 (max 200).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/notes?source=lead&search=budget&pageSize=30" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "pageNumber": 1, "pageSize": 30, "count": 2, "total": 2,
    "items": [
      { "id": "?", "note": "Customer asked for a discount", "entityType": "lead", "entityId": "LEAD_ID", "contactId": "972501234567", "contactName": "Dana", "entityName": "Website lead", "createdOn": "2026-09-14T10:20:00Z", "createdById": "?", "createdByName": "Agent" }
    ]
  }
}`,
      },
      {
        method: 'GET',
        path: '/notes/{entityType}/{entityId}',
        scope: 'notes:read',
        summary: {
          he: 'הערות עבור רשומה בודדת. entityType: contact | lead | case. עבור contact העבירו מספר טלפון כ-entityId.',
          en: 'Notes for a single record. entityType: contact | lead | case. For contact pass a phone number as entityId.',
        },
        params: [
          { name: 'entityType', in: 'path', type: 'string', required: true, desc: { he: 'contact | lead | case.', en: 'contact | lead | case.' } },
          { name: 'entityId', in: 'path', type: 'string', required: true, desc: { he: 'טלפון (עבור contact) או מזהה הליד/הפנייה.', en: 'Phone (for contact) or the lead/case id.' } },
          { name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'מקסימום הערות (ברירת מחדל 50, מקסימום 500).', en: 'Max notes (default 50, max 500).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/notes/lead/LEAD_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "entityType": "lead", "entityId": "LEAD_ID", "count": 1, "items": [ { "id": "?", "note": "Follow up next week", "createdOn": "2026-09-14T10:20:00Z", "createdByName": "Agent" } ] } }`,
      },
    ],
  },
  {
    id: 'customers',
    title: { he: 'לקוחות', en: 'Customers' },
    description: {
      he: 'לקוח = חברה או אדם פרטי שכבר רכש. זו רשומה נפרדת מאיש קשר ומליד: אנשי קשר, לידים, הצעות מחיר, פניות, חשבוניות והזמנות יכולים להצביע על לקוח (<code>customerId</code> + <code>customerEntityName</code>). יצירה, הצגה/חיפוש, שליפה, עדכון ומחיקה של לקוחות, ניהול אנשי הקשר שלהם, המרה של איש קשר או ליד ללקוח ("המר ללקוח"), ותצוגת 360° של הלקוח. מעבר לזה: הערות ומשימות ללקוח, שיוך/הוצאה של רשומה בודדת (ליד, הצעה, פנייה, חשבונית, הזמנה), מסמכים/פגישות/תשלומים של הלקוח, סיכום לפי סטטוס, הגדרות הלקוחות (סטטוסים), ייבוא המוני, וקבצים ותיקיות של הלקוח. <strong>כפילויות:</strong> לקוח קיים עם אותו ח.פ./עוסק (<code>taxId</code>), טלפון או אימייל (נבדק בסדר הזה) לא נוצר שוב — יצירה/עדכון מחזירים 409 עם <code>code=DUPLICATE_CUSTOMER</code> ו-<code>data.customerId</code> של הלקוח הקיים, אלא אם נשלח <code>allowDuplicate: true</code>. ה-API פועל גם כשמודול "לקוחות" כבוי באפליקציה (המתג רק מסתיר את המסכים).',
      en: 'A customer is a company or a private person that already bought. It is a separate record from a contact and from a lead: contacts, leads, quotes, cases, invoices and orders can point at a customer (<code>customerId</code> + <code>customerEntityName</code>). Create, list/search, fetch, update and delete customers, manage their contacts, convert a contact or a lead into a customer ("Convert to customer"), and get a 360° view of a customer. Beyond that: notes and tasks on a customer, linking / unlinking a single record (lead, quote, case, invoice, order), a customer\'s documents / meetings / payments, a summary per status, the customer settings (statuses), bulk import, and a customer\'s files and folders. <strong>Duplicates:</strong> an existing customer with the same tax id (<code>taxId</code>), phone or email (checked in that order) is not created again — create/update return 409 with <code>code=DUPLICATE_CUSTOMER</code> and the existing customer\'s <code>data.customerId</code>, unless you send <code>allowDuplicate: true</code>. The API works even when the "Customers" module is switched off in the app (the switch only hides the screens).',
    },
    endpoints: [
      {
        method: 'GET',
        path: '/customers',
        scope: 'customers:read',
        summary: {
          he: 'הצגה/חיפוש לקוחות (ממוינים לפי שם, עם עימוד). ללא ציר הפעילות — לשליפת הציר השתמשו ב-GET /customers/{customerId}.',
          en: 'List/search customers (sorted by name, paginated). Without the activity timeline — use GET /customers/{customerId} for that.',
        },
        params: [
          { name: 'search', in: 'query', type: 'string', required: false, desc: { he: 'טקסט חופשי: שם או אימייל מכילים אותו; 3 ספרות ומעלה מתאימות גם ל-taxId / טלפון.', en: 'Free text: name or email contains it; 3+ digits also match the taxId / phone.' } },
          { name: 'status', in: 'query', type: 'string', required: false, desc: { he: 'active | inactive (קבוצות "פתוח" / "סגור"), או ה-id / השם של אחד הסטטוסים של הארגון (ראו GET /customers/settings).', en: 'active | inactive (the open / closed groups), or the id / name of one of the organization\'s own statuses (see GET /customers/settings).' } },
          { name: 'type', in: 'query', type: 'string', required: false, desc: { he: 'company | private.', en: 'company | private.' } },
          { name: 'tag', in: 'query', type: 'string', required: false, desc: { he: 'רק לקוחות עם התגית הזו (התאמה מדויקת, בלי הבדל אותיות).', en: 'Only customers that carry this tag (exact match, case-insensitive).' } },
          { name: 'ownerId', in: 'query', type: 'string', required: false, desc: { he: 'רק לקוחות של הבעלים הזה (uID).', en: 'Only customers owned by this user (uID).' } },
          { name: 'city', in: 'query', type: 'string', required: false, desc: { he: 'העיר מכילה את הטקסט.', en: 'City contains this text.' } },
          { name: 'industry', in: 'query', type: 'string', required: false, desc: { he: 'תחום הפעילות מכיל את הטקסט.', en: 'Industry contains this text.' } },
          { name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50 (מקסימום 200).', en: 'Default 50 (max 200).' } },
          { name: 'offset', in: 'query', type: 'int', required: false, desc: { he: 'כמה רשומות לדלג (ברירת מחדל 0).', en: 'How many records to skip (default 0).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/customers?search=acme&status=active&limit=50" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "total": 1, "count": 1, "limit": 50, "offset": 0,
    "items": [
      { "id": "CUSTOMER_ID", "name": "Acme Ltd", "type": "company", "taxId": "514000000", "phone": "035551234", "email": "office@acme.co.il", "status": "active", "contactsCount": 2, "customerSince": "2026-12-14T09:00:00Z", "createdVia": "api", "createdOn": "2026-12-14T09:00:00Z", "modifiedOn": "2026-12-14T09:00:00Z" }
    ]
  }
}`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_list_customers({ search: "acme", status: "active" })` },
        ],
      },
      {
        method: 'GET',
        path: '/customers/{customerId}',
        scope: 'customers:read',
        summary: { he: 'שליפת לקוח בודד כולל ציר הפעילות (activity).', en: 'Fetch a single customer, including its activity timeline.' },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/customers/CUSTOMER_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "id": "CUSTOMER_ID", "name": "Acme Ltd", "type": "company", "taxId": "514000000", "status": "active",
    "primaryContactName": "Dana Levi", "primaryContactPhone": "972501234567", "contactsCount": 1,
    "tags": ["vip"], "customFields": { "region": "center" },
    "activity": [ { "type": "created", "note": "Customer created via the API", "userName": "API", "timestamp": "2026-12-14T09:00:00Z" } ]
  }
}`,
      },
      {
        method: 'POST',
        path: '/customers',
        scope: 'customers:write',
        summary: {
          he: 'יצירת לקוח. נדרש name. אם קיים לקוח עם אותו taxId / טלפון / אימייל — לא נוצר כפול: מוחזר 409 DUPLICATE_CUSTOMER (עם data.customerId), אלא אם allowDuplicate=true.',
          en: 'Create a customer. name is required. If a customer with the same taxId / phone / email exists nothing is duplicated: 409 DUPLICATE_CUSTOMER is returned (with data.customerId) unless allowDuplicate=true.',
        },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם הלקוח (שם החברה או השם המלא).', en: 'Customer name (the company name or the full name).' } },
          { name: 'type', in: 'body', type: 'string', required: false, desc: { he: 'company (ברירת מחדל) | private.', en: 'company (default) | private.' } },
          { name: 'taxId', in: 'body', type: 'string', required: false, desc: { he: 'ח.פ. / עוסק / ת.ז. — מפתח הכפילויות החזק ביותר.', en: 'Company number / VAT id / personal id — the strongest duplicate key.' } },
          { name: 'phone', in: 'body', type: 'string', required: false, desc: { he: 'הטלפון של הלקוח (גם מפתח כפילויות).', en: 'The customer\'s own phone (also a duplicate key).' } },
          { name: 'email', in: 'body', type: 'string', required: false, desc: { he: 'אימייל (גם מפתח כפילויות).', en: 'Email (also a duplicate key).' } },
          { name: 'website', in: 'body', type: 'string', required: false, desc: { he: 'אתר.', en: 'Website.' } },
          { name: 'address', in: 'body', type: 'string', required: false, desc: { he: 'כתובת.', en: 'Address.' } },
          { name: 'city', in: 'body', type: 'string', required: false, desc: { he: 'עיר.', en: 'City.' } },
          { name: 'country', in: 'body', type: 'string', required: false, desc: { he: 'מדינה (טקסט).', en: 'Country (text).' } },
          { name: 'industry', in: 'body', type: 'string', required: false, desc: { he: 'תחום פעילות.', en: 'Industry.' } },
          { name: 'notes', in: 'body', type: 'string', required: false, desc: { he: 'הערות חופשיות על הלקוח (עד 5000 תווים).', en: 'Free-text notes on the customer (max 5000 chars).' } },
          { name: 'ownerId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה משתמש הבעלים (uID).', en: 'Owner user id (uID).' } },
          { name: 'ownerName', in: 'body', type: 'string', required: false, desc: { he: 'שם הבעלים.', en: 'Owner name.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active (ברירת מחדל) | inactive, או ה-id / השם של אחד הסטטוסים של הארגון (GET /customers/settings).', en: 'active (default) | inactive, or the id / name of one of the organization\'s own statuses (GET /customers/settings).' } },
          { name: 'tags', in: 'body', type: 'array', required: false, desc: { he: 'תגיות (מערך מחרוזות או מחרוזת מופרדת בפסיקים).', en: 'Tags (array of strings, or a comma-separated string).' } },
          { name: 'customFields', in: 'body', type: 'object', required: false, desc: { he: 'ערכי שדות מותאמים, לפי מזהה השדה.', en: 'Custom field values keyed by field id.' } },
          { name: 'customerSince', in: 'body', type: 'string', required: false, desc: { he: 'תאריך ISO שבו הפך ללקוח (ברירת מחדל: עכשיו).', en: 'ISO date the person/company became a customer (default: now).' } },
          { name: 'allowDuplicate', in: 'body', type: 'boolean', required: false, desc: { he: 'true = ליצור גם כשקיים לקוח עם אותו taxId / טלפון / אימייל.', en: 'true = create even when a customer with the same taxId / phone / email exists.' } },
        ],
        request: `{ "name": "Acme Ltd", "type": "company", "taxId": "514000000", "phone": "035551234", "email": "office@acme.co.il", "city": "Tel Aviv", "tags": ["vip"] }`,
        curl: curl('POST', '/customers', `{ "name": "Acme Ltd", "type": "company", "taxId": "514000000", "email": "office@acme.co.il" }`),
        response: `{ "success": true, "message": "Customer created.", "data": { "customerId": "CUSTOMER_ID", "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd", "type": "company", "status": "active", "createdVia": "api" } } }`,
        examples: [
          {
            label: { he: 'תגובת כפילות — 409', en: 'Duplicate response — 409' },
            code: `{
  "success": false,
  "error": "duplicate_customer",
  "code": "DUPLICATE_CUSTOMER",
  "message": "A customer with the same taxId already exists (id CUSTOMER_ID). Use that customer, or send allowDuplicate:true to proceed anyway.",
  "data": { "customerId": "CUSTOMER_ID", "duplicateField": "taxId", "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd", "taxId": "514000000" } }
}`,
          },
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_create_customer({\n  name: "Acme Ltd",\n  type: "company",\n  taxId: "514000000",\n  email: "office@acme.co.il"\n})` },
        ],
      },
      {
        method: 'PATCH',
        path: '/customers/{customerId}',
        scope: 'customers:write',
        summary: {
          he: 'עדכון לקוח — רק השדות שנשלחו (מחרוזת ריקה מנקה שדה טקסט; customFields ממוזגים עם הקיימים; tags מחליף את הרשימה). אותם שדות כמו ביצירה. שינוי taxId / טלפון / אימייל לערך של לקוח אחר מחזיר 409 DUPLICATE_CUSTOMER, אלא אם allowDuplicate=true. שינוי סטטוס/שם נרשם בציר הלקוח (ושינוי שם מתעדכן באנשי הקשר והרשומות המקושרים). מקבל גם POST.',
          en: 'Update a customer — only the fields sent (an empty string clears a text field; customFields are merged with the existing ones; tags replaces the list). Same fields as create. Changing taxId / phone / email to another customer\'s value returns 409 DUPLICATE_CUSTOMER unless allowDuplicate=true. A status/name change is recorded in the customer\'s timeline (a rename is propagated to the linked contacts and records). POST also accepted.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active | inactive, או ה-id / השם של אחד הסטטוסים של הארגון.', en: 'active | inactive, or the id / name of one of the organization\'s own statuses.' } },
          { name: 'name', in: 'body', type: 'string', required: false, desc: { he: 'שם הלקוח (לא יכול להיות ריק).', en: 'Customer name (cannot be empty).' } },
          { name: 'allowDuplicate', in: 'body', type: 'boolean', required: false, desc: { he: 'true = לאפשר taxId / טלפון / אימייל שכבר שייכים ללקוח אחר.', en: 'true = allow a taxId / phone / email that another customer already has.' } },
        ],
        request: `{ "status": "inactive", "notes": "Paused until Q2", "customFields": { "region": "north" } }`,
        curl: curl('PATCH', '/customers/CUSTOMER_ID', `{ "status": "inactive" }`),
        response: `{ "success": true, "message": "Customer updated.", "data": { "customerId": "CUSTOMER_ID", "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd", "status": "inactive" } } }`,
      },
      {
        method: 'DELETE',
        path: '/customers/{customerId}',
        scope: 'customers:write',
        summary: {
          he: 'מחיקת לקוח. אנשי הקשר, הלידים, הצעות המחיר, הפניות, החשבוניות וההזמנות שלו לא נמחקים — הם רק מנותקים ממנו.',
          en: 'Delete a customer. Its contacts, leads, quotes, cases, invoices and orders are not deleted — they are only detached from it.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
        ],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/customers/CUSTOMER_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "Customer deleted. Its contacts and records were detached, not deleted.", "data": { "id": "CUSTOMER_ID", "name": "Acme Ltd" } }`,
      },
      {
        method: 'GET',
        path: '/customers/{customerId}/contacts',
        scope: 'customers:read',
        summary: { he: 'אנשי הקשר ששייכים ללקוח.', en: 'The contacts that belong to the customer.' },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/customers/CUSTOMER_ID/contacts" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "customerId": "CUSTOMER_ID", "count": 1, "items": [ { "id": "972501234567", "phoneNumber": "972501234567", "name": "Dana Levi", "email": "dana@acme.co.il" } ] } }`,
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/contacts',
        scope: 'customers:write',
        summary: {
          he: 'שיוך איש קשר קיים ללקוח (איש קשר ששייך ללקוח אחר מועבר) + שיוך הלידים/הצעות/פניות/חשבוניות/הזמנות של איש הקשר שעוד אין להם לקוח.',
          en: 'Put an existing contact under the customer (a contact that belonged to another customer is moved) and attach the contact\'s leads / quotes / cases / invoices / orders that have no customer yet.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'phone', in: 'body', type: 'string', required: true, desc: { he: 'הטלפון של איש הקשר (כל פורמט, עדיף E.164).', en: 'The contact\'s phone (any format, E.164 preferred).' } },
          { name: 'makePrimary', in: 'body', type: 'boolean', required: false, desc: { he: 'true = איש הקשר הראשי של הלקוח (הופך לראשי גם אם אין ללקוח ראשי).', en: 'true = make it the customer\'s primary contact (it becomes primary anyway when there is none).' } },
          { name: 'phoneCountry', in: 'body', type: 'string', required: false, desc: { he: 'ISO-3166 alpha-2 להמרת מספר מקומי (ברירת מחדל: מדינת הארגון).', en: 'ISO-3166 alpha-2 to internationalize a local number (default: the organization\'s country).' } },
        ],
        request: `{ "phone": "972501234567", "makePrimary": true }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/contacts', `{ "phone": "972501234567", "makePrimary": true }`),
        response: `{ "success": true, "message": "Contact linked to the customer.", "data": { "customerId": "CUSTOMER_ID", "contact": { "contactPhone": "972501234567", "contactName": "Dana Levi" } } }`,
      },
      {
        method: 'DELETE',
        path: '/customers/{customerId}/contacts/{phone}',
        scope: 'customers:write',
        summary: {
          he: 'הוצאת איש קשר מהלקוח. איש הקשר והרשומות שלו נשמרים (רק הקישור ללקוח מתנקה); אם איש הקשר לא שייך ללקוח הזה — לא קורה דבר.',
          en: 'Take a contact out of the customer. The contact and its records are kept (only the customer link is cleared); nothing changes when the contact does not belong to this customer.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'phone', in: 'path', type: 'string', required: true, desc: { he: 'הטלפון של איש הקשר (ספרות בלבד, E.164).', en: 'The contact\'s phone (digits only, E.164).' } },
        ],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/customers/CUSTOMER_ID/contacts/972501234567" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "Contact removed from the customer.", "data": { "customerId": "CUSTOMER_ID", "contactPhone": "972501234567" } }`,
      },
      {
        method: 'POST',
        path: '/customers/convert-contact',
        scope: 'customers:write',
        summary: {
          he: '"המר ללקוח" עבור איש קשר קיים: יוצר לקוח מפרטי איש הקשר (חברה/שם, טלפון, אימייל, ח.פ., בעלים, כתובת) ומשייך אליו את איש הקשר. אידמפוטנטי: איש קשר ששייך כבר ללקוח מחזיר אותו; לקוח עם אותו taxId / טלפון / אימייל נעשה בו שימוש חוזר במקום ליצור כפילות. אפשר לשלוח כל שדה לקוח כדי לדרוס את ברירות המחדל (הטלפון של הלקוח עצמו — customerPhone, כי phone הוא של איש הקשר).',
          en: '"Convert to customer" for an existing contact: creates a customer from the contact\'s details (company/name, phone, email, tax id, owner, address) and links the contact to it. Idempotent: a contact that already belongs to a customer returns it; a customer with the same taxId / phone / email is reused instead of duplicated. Send any customer field to override the defaults (the customer\'s own phone is customerPhone, since phone is the contact\'s).',
        },
        params: [
          { name: 'phone', in: 'body', type: 'string', required: true, desc: { he: 'הטלפון של איש הקשר (כל פורמט, עדיף E.164).', en: 'The contact\'s phone (any format, E.164 preferred).' } },
          { name: 'phoneCountry', in: 'body', type: 'string', required: false, desc: { he: 'ISO-3166 alpha-2 להמרת מספר מקומי (ברירת מחדל: מדינת הארגון).', en: 'ISO-3166 alpha-2 to internationalize a local number (default: the organization\'s country).' } },
          { name: 'name', in: 'body', type: 'string', required: false, desc: { he: 'דריסת שם הלקוח (ברירת מחדל: החברה או שם איש הקשר).', en: 'Override the customer name (default: the company or the contact\'s name).' } },
          { name: 'type', in: 'body', type: 'string', required: false, desc: { he: 'company | private (ברירת מחדל: company אם לאיש הקשר יש חברה, אחרת private).', en: 'company | private (default: company when the contact has a company, else private).' } },
          { name: 'taxId', in: 'body', type: 'string', required: false, desc: { he: 'ח.פ. / עוסק / ת.ז.', en: 'Company number / VAT id / personal id.' } },
          { name: 'customerPhone', in: 'body', type: 'string', required: false, desc: { he: 'הטלפון של הלקוח עצמו, אם שונה מזה של איש הקשר.', en: 'The customer\'s own phone, when different from the contact\'s.' } },
        ],
        request: `{ "phone": "972501234567", "type": "company", "name": "Acme Ltd", "taxId": "514000000" }`,
        curl: curl('POST', '/customers/convert-contact', `{ "phone": "972501234567", "name": "Acme Ltd", "taxId": "514000000" }`),
        response: `{ "success": true, "message": "Customer created.", "data": { "customerId": "CUSTOMER_ID", "created": true, "note": null, "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd", "type": "company", "primaryContactPhone": "972501234567", "contactsCount": 1, "createdVia": "convert_contact" } } }`,
        examples: [
          {
            label: { he: 'כשלא נוצר לקוח חדש', en: 'When nothing new is created' },
            code: `// the contact already belongs to a customer
{ "success": true, "message": "The contact already belongs to a customer - nothing was created.", "data": { "customerId": "CUSTOMER_ID", "created": false, "note": "existing_link", "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd" } } }

// a customer with the same taxId / phone / email already existed -> the contact was linked to it
{ "success": true, "message": "Linked to the existing customer that matches by taxId - nothing was created.", "data": { "customerId": "CUSTOMER_ID", "created": false, "note": "duplicate:taxId", "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd" } } }`,
          },
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_convert_contact_to_customer({\n  phone: "972501234567",\n  name: "Acme Ltd",\n  taxId: "514000000"\n})` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/convert-lead',
        scope: 'customers:write',
        summary: {
          he: '"המר ללקוח" עבור ליד קיים (למשל אחרי שהעסקה נסגרה): ממיר את איש הקשר של הליד (או בונה לקוח משדות הליד כשאין רשומת איש קשר) ומשייך אליו את הליד. לקוח עם אותו taxId / טלפון / אימייל נעשה בו שימוש חוזר. אפשר לדרוס שדות לקוח כמו ב-convert-contact.',
          en: '"Convert to customer" for an existing lead (e.g. after the deal is won): converts the lead\'s contact (or builds the customer from the lead\'s own fields when it has no contact record) and links the lead to it. A customer with the same taxId / phone / email is reused. Override customer fields as in convert-contact.',
        },
        params: [
          { name: 'leadId', in: 'body', type: 'string', required: true, desc: { he: 'מזהה הליד.', en: 'Lead id.' } },
          { name: 'name', in: 'body', type: 'string', required: false, desc: { he: 'דריסת שם הלקוח.', en: 'Override the customer name.' } },
          { name: 'type', in: 'body', type: 'string', required: false, desc: { he: 'company | private.', en: 'company | private.' } },
          { name: 'taxId', in: 'body', type: 'string', required: false, desc: { he: 'ח.פ. / עוסק / ת.ז.', en: 'Company number / VAT id / personal id.' } },
          { name: 'customerPhone', in: 'body', type: 'string', required: false, desc: { he: 'הטלפון של הלקוח עצמו, אם שונה מזה של הליד.', en: 'The customer\'s own phone, when different from the lead\'s contact.' } },
        ],
        request: `{ "leadId": "LEAD_ID", "type": "company", "name": "Acme Ltd" }`,
        curl: curl('POST', '/customers/convert-lead', `{ "leadId": "LEAD_ID", "name": "Acme Ltd" }`),
        response: `{ "success": true, "message": "Customer created.", "data": { "customerId": "CUSTOMER_ID", "created": true, "note": null, "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd", "createdVia": "convert_lead" } } }`,
      },
      {
        method: 'GET',
        path: '/customers/{customerId}/overview',
        scope: 'customers:read',
        summary: {
          he: 'תצוגת 360° של הלקוח: הלקוח, אנשי הקשר שלו וכל מה שמקושר אליו — לידים, הצעות מחיר, פניות, חשבוניות, הזמנות ומשימות (עד 200 הרשומות החדשות ביותר מכל סוג, עם שדות המפתח בלבד) + סיכומי KPI.',
          en: '360° view of the customer: the customer, its contacts and everything linked to it — leads, quotes, cases, invoices, orders and tasks (the newest 200 of each, key fields only) — plus KPI totals.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/customers/CUSTOMER_ID/overview" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "customer": { "id": "CUSTOMER_ID", "name": "Acme Ltd", "status": "active" },
    "contacts": [ { "id": "972501234567", "phoneNumber": "972501234567", "name": "Dana Levi" } ],
    "leads": [ { "id": "LEAD_ID", "title": "Website lead", "stageName": "Won", "value": 12000 } ],
    "quotes": [], "cases": [], "invoices": [], "orders": [], "tasks": [],
    "kpis": { "contacts": 1, "leads": 1, "quotes": 0, "cases": 0, "invoices": 0, "orders": 0, "tasks": 0, "quotesWonTotal": 0, "invoicesTotal": 0, "invoicesPaidTotal": 0, "ordersTotal": 0 }
  }
}`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_customer_overview({ customerId: "CUSTOMER_ID" })` },
        ],
      },
      {
        method: 'GET',
        path: '/customers/summary',
        scope: 'customers:read',
        summary: {
          he: 'סיכום מהיר: כמה לקוחות יש בסך הכול וכמה בכל סטטוס, והתגיות הנפוצות ביותר — בלי לעבור על כל הרשימה.',
          en: 'Quick summary: how many customers there are in total and per status, and the most used tags — without paging the whole list.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/customers/summary" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "total": 120, "byStatus": [ { "id": "active", "name": "פעיל", "isInactive": false, "count": 97 }, { "id": "inactive", "name": "לא פעיל", "isInactive": true, "count": 23 } ], "topTags": [ { "tag": "vip", "count": 14 } ] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_customers_summary({})` },
        ],
      },
      {
        method: 'GET',
        path: '/customers/settings',
        scope: 'customers:read',
        summary: {
          he: 'הגדרות הלקוחות של הארגון: הסטטוסים (תמיד כולל active ו-inactive; לארגון יכולים להיות סטטוסים משלו), הגדרות השדות המותאמים (המזהה הוא המפתח ב-customFields) ומתג "צור לקוח אוטומטית כשליד נסגר".',
          en: 'The organization\'s customer settings: the statuses (always including active and inactive; the organization may have its own), the custom field definitions (the id is the key inside customFields) and the "create a customer automatically when a lead is won" switch.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/customers/settings" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "statuses": [
      { "id": "active", "name": "פעיל", "nameEn": "Active", "color": "#22c55e", "isInactive": false, "isDefault": true, "order": 0 },
      { "id": "inactive", "name": "לא פעיל", "nameEn": "Inactive", "color": "#6b7280", "isInactive": true, "isDefault": false, "order": 1 }
    ],
    "customFields": [ { "id": "region", "label": "אזור", "type": "select", "options": ["צפון", "מרכז", "דרום"] } ],
    "autoCreateOnWon": true
  }
}`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_customer_settings({})` },
        ],
      },
      {
        method: 'PATCH',
        path: '/customers/settings',
        scope: 'customers:write',
        summary: {
          he: 'עדכון סטטוסי הלקוחות ו/או מתג "צור לקוח אוטומטית כשליד נסגר" (נדרש לפחות אחד). <strong>statuses מחליף את כל הרשימה</strong>: קראו עם GET, ערכו ושלחו את כולה בחזרה (שמרו את ה-id של סטטוס קיים; בלי id נוצר סטטוס חדש). active ו-inactive תמיד קיימים. סטטוס שיש בו לקוחות לא ניתן להסרה — 409 עם code=STATUS_IN_USE ו-data.statusesInUse. הגדרות שדות מותאמים מנוהלות באפליקציה. מקבל גם PUT ו-POST.',
          en: 'Update the customer statuses and/or the "create a customer automatically when a lead is won" switch (at least one). <strong>statuses replaces the whole list</strong>: read it with GET, edit it and send all of it back (keep the id of an existing status; without an id a new status is created). active and inactive always exist. A status that customers still use cannot be removed — 409 with code=STATUS_IN_USE and data.statusesInUse. Custom field definitions are managed in the app. PUT and POST are also accepted.',
        },
        params: [
          { name: 'statuses', in: 'body', type: 'array', required: false, desc: { he: 'כל רשימת הסטטוסים (עד 30): [{ id?, name, nameEn?, color? (#rrggbb), isInactive?, isDefault? }]. name חובה.', en: 'The complete list of statuses (max 30): [{ id?, name, nameEn?, color? (#rrggbb), isInactive?, isDefault? }]. name is required.' } },
          { name: 'autoCreateOnWon', in: 'body', type: 'boolean', required: false, desc: { he: 'true = ליד שמגיע לשלב "נסגר" הופך ללקוח אוטומטית.', en: 'true = a lead that reaches a "won" stage becomes a customer automatically.' } },
        ],
        request: `{ "statuses": [ { "id": "active", "name": "פעיל" }, { "id": "inactive", "name": "לא פעיל", "isInactive": true }, { "name": "לקוח VIP", "color": "#f59e0b" } ], "autoCreateOnWon": true }`,
        curl: curl('PATCH', '/customers/settings', `{ "autoCreateOnWon": false }`),
        response: `{ "success": true, "message": "Customer settings updated.", "data": { "statuses": [ ... ], "customFields": [ ... ], "autoCreateOnWon": false } }`,
        examples: [
          {
            label: { he: 'סטטוס בשימוש — 409', en: 'Status in use — 409' },
            code: `{ "success": false, "error": "status_in_use", "code": "STATUS_IN_USE", "message": "Some statuses you removed are still used by customers. ...", "data": { "statusesInUse": [ { "id": "st_ab12cd34", "customers": 3 } ] } }`,
          },
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_update_customer_settings({ autoCreateOnWon: false })` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/notes',
        scope: 'customers:write',
        summary: {
          he: 'הוספת הערה לציר הפעילות של הלקוח (כמו תיבת "הערות" בעמוד הלקוח). ההערה מופיעה ב-activity של GET /customers/{customerId}. לעדכון שדה ההערות של הלקוח עצמו השתמשו ב-PATCH /customers/{customerId} עם notes.',
          en: 'Add a note to the customer\'s activity timeline (like the "Notes" box on the customer page). It appears in the activity of GET /customers/{customerId}. To change the customer\'s own notes field use PATCH /customers/{customerId} with notes.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'note', in: 'body', type: 'string', required: true, desc: { he: 'טקסט ההערה (עד 5000 תווים).', en: 'The note text (max 5000 characters).' } },
        ],
        request: `{ "note": "Called the customer, will sign next week" }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/notes', `{ "note": "Called the customer, will sign next week" }`),
        response: `{ "success": true, "message": "Note added to the customer's timeline.", "data": { "customerId": "CUSTOMER_ID", "entry": { "type": "note", "note": "Called the customer, will sign next week", "userName": "API", "timestamp": "2026-12-20T18:00:00Z" } } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_add_customer_note({ customerId: "CUSTOMER_ID", note: "Called the customer" })` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/tasks',
        scope: 'customers:write',
        summary: {
          he: 'יצירת משימה מקושרת ללקוח (מופיעה במשימות הלקוח — tasks ב-overview — וברשימת המשימות של הארגון). נדרשות ההרשאות customers:write ו-tasks:write.',
          en: 'Create a task linked to the customer (it shows in the customer\'s tasks — tasks in the overview — and in the organization\'s task list). Needs the customers:write and tasks:write scopes.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'title', in: 'body', type: 'string', required: true, desc: { he: 'כותרת המשימה.', en: 'Task title.' } },
          { name: 'description', in: 'body', type: 'string', required: false, desc: { he: 'תיאור.', en: 'Description.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'ברירת מחדל open.', en: 'Default open.' } },
          { name: 'priority', in: 'body', type: 'string', required: false, desc: { he: 'low | medium (ברירת מחדל) | high.', en: 'low | medium (default) | high.' } },
          { name: 'taskType', in: 'body', type: 'string', required: false, desc: { he: 'ברירת מחדל general.', en: 'Default general.' } },
          { name: 'dueDate', in: 'body', type: 'string', required: false, desc: { he: 'תאריך/שעה ISO.', en: 'ISO date/time.' } },
          { name: 'assignedToId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה המשתמש שמבצע.', en: 'Assignee user id.' } },
          { name: 'assignedToName', in: 'body', type: 'string', required: false, desc: { he: 'שם המבצע.', en: 'Assignee name.' } },
        ],
        request: `{ "title": "Send the contract", "priority": "high", "dueDate": "2026-12-25T09:00:00Z" }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/tasks', `{ "title": "Send the contract", "priority": "high", "dueDate": "2026-12-25T09:00:00Z" }`),
        response: `{ "success": true, "message": "Task created and linked to the customer.", "data": { "customerId": "CUSTOMER_ID", "taskId": "TASK_ID" } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_create_customer_task({ customerId: "CUSTOMER_ID", title: "Send the contract", dueDate: "2026-12-25T09:00:00Z" })` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/records',
        scope: 'customers:write',
        summary: {
          he: 'שיוך רשומה אחת — ליד / הצעת מחיר / פנייה / חשבונית / הזמנה — ללקוח (רשומה ששייכת ללקוח אחר מועברת). הרשומה חייבת להתקיים. לשיוך כל מה שיש לאיש קשר בבת אחת השתמשו ב-POST /customers/{customerId}/contacts.',
          en: 'Put ONE record — a lead / quote / case / invoice / order — under the customer (a record that belonged to another customer is moved). The record must exist. To attach everything a contact has at once use POST /customers/{customerId}/contacts.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'recordType', in: 'body', type: 'string', required: true, desc: { he: 'lead | quote | case | invoice | order.', en: 'lead | quote | case | invoice | order.' } },
          { name: 'recordId', in: 'body', type: 'string', required: true, desc: { he: 'מזהה הרשומה.', en: 'The record id.' } },
        ],
        request: `{ "recordType": "invoice", "recordId": "INVOICE_ID" }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/records', `{ "recordType": "invoice", "recordId": "INVOICE_ID" }`),
        response: `{ "success": true, "message": "Record linked to the customer.", "data": { "customerId": "CUSTOMER_ID", "customerName": "Acme Ltd", "recordType": "invoice", "recordId": "INVOICE_ID", "previousCustomerId": null } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_link_customer_record({ customerId: "CUSTOMER_ID", recordType: "invoice", recordId: "INVOICE_ID" })` },
        ],
      },
      {
        method: 'DELETE',
        path: '/customers/{customerId}/records/{recordType}/{recordId}',
        scope: 'customers:write',
        summary: {
          he: 'הוצאת רשומה אחת (ליד / הצעת מחיר / פנייה / חשבונית / הזמנה) מהלקוח. הרשומה נשמרת — רק הקישור ללקוח מתנקה; אם היא לא שייכת ללקוח הזה — לא קורה דבר.',
          en: 'Take one record (lead / quote / case / invoice / order) out of the customer. The record is kept — only the customer link is cleared; nothing changes when it does not belong to this customer.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'recordType', in: 'path', type: 'string', required: true, desc: { he: 'lead | quote | case | invoice | order.', en: 'lead | quote | case | invoice | order.' } },
          { name: 'recordId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הרשומה.', en: 'The record id.' } },
        ],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/customers/CUSTOMER_ID/records/invoice/INVOICE_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "Record removed from the customer.", "data": { "customerId": "CUSTOMER_ID", "recordType": "invoice", "recordId": "INVOICE_ID" } }`,
      },
      {
        method: 'GET',
        path: '/customers/{customerId}/linked-items',
        scope: 'customers:read',
        summary: {
          he: 'מה עוד קשור ללקוח מלבד הרשומות שלו: מסמכים לחתימה (documents), מסמכים שנוצרו מתבנית (generated), הגשות טפסי אתר (webForms), טפסי WhatsApp Flow (flows), פגישות (meetings), תשלומים (payments) ורשומות בטבלאות מותאמות (records). כל מקטע עד 100 שורות.',
          en: 'What else is tied to the customer besides its records: e-signature documents (documents), documents generated from a template (generated), web-form submissions (webForms), WhatsApp-flow forms (flows), meetings, payments and custom-table records (records). Each section holds up to 100 rows.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'section', in: 'query', type: 'string', required: false, desc: { he: 'רק מקטע אחד: documents | generated | webForms | flows | meetings | payments | records (ברירת מחדל: כולם).', en: 'Only one section: documents | generated | webForms | flows | meetings | payments | records (default: all).' } },
          { name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'שורות לכל מקטע, 1-100 (ברירת מחדל 25).', en: 'Rows per section, 1-100 (default 25).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/customers/CUSTOMER_ID/linked-items?section=meetings&limit=10" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "customerId": "CUSTOMER_ID", "sections": { "meetings": { "total": 2, "count": 2, "items": [ { "id": "MEETING_ID", "title": "Kick-off", "start": "2026-12-22T10:00:00Z" } ] } }, "errors": [] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_customer_linked_items({ customerId: "CUSTOMER_ID", section: "meetings" })` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/import',
        scope: 'customers:write',
        summary: {
          he: 'ייבוא / עדכון המוני של לקוחות (אותו ייבוא של מסך "ייבוא לקוחות"), עד 200 שורות בבקשה — קובץ גדול יותר מפצלים לקבוצות. שורה מותאמת ללקוח קיים לפי taxId, אחר כך טלפון, אחר כך אימייל. הייבוא לא מפעיל אוטומציות של לקוחות. התשובה כוללת תוצאה לכל שורה.',
          en: 'Bulk create / update customers (the same import as the "Import customers" screen), up to 200 rows per request — split a bigger file into batches. A row matches an existing customer by taxId, then phone, then email. The import does not fire customer automations. The response has a result for every row.',
        },
        params: [
          { name: 'rows', in: 'body', type: 'array', required: true, desc: { he: 'הלקוחות (עד 200). כל שורה: name (חובה), type, taxId, phone, email, website, address, city, country, industry, notes, status (id או שם), ownerName, tags (מערך), customerSince, contactPhone (טלפונים של אנשי קשר קיימים לשיוך, מופרדים בפסיק; איש קשר ששייך ללקוח אחר לא נוגעים בו), customFields { id: ערך }, row (מספר שורה שיוחזר בתוצאה).', en: 'The customers (max 200). Each row: name (required), type, taxId, phone, email, website, address, city, country, industry, notes, status (id or name), ownerName, tags (array), customerSince, contactPhone (phones of EXISTING contacts to link, comma separated; a contact that belongs to another customer is left alone), customFields { id: value }, row (a row number echoed back in the result).' } },
          { name: 'duplicateStrategy', in: 'body', type: 'string', required: false, desc: { he: 'skip (ברירת מחדל — לא נוגעים בלקוח הקיים) | update (תאים לא ריקים דורסים את הלקוח הקיים) | create_new (תמיד יוצר חדש).', en: 'skip (default — the existing customer is left alone) | update (non-empty cells overwrite the existing customer) | create_new (always create).' } },
        ],
        request: `{ "duplicateStrategy": "update", "rows": [ { "name": "Acme Ltd", "taxId": "514000000", "email": "office@acme.co.il", "tags": ["vip"] }, { "name": "Dana Levi", "type": "private", "phone": "0501234567" } ] }`,
        curl: curl('POST', '/customers/import', `{ "duplicateStrategy": "skip", "rows": [ { "name": "Acme Ltd", "taxId": "514000000" } ] }`),
        response: `{ "success": true, "data": { "created": 1, "updated": 1, "skipped": 0, "failed": 0, "contactsLinked": 0, "contactsNotFound": 0, "contactsTaken": 0, "rows": [ { "row": 1, "name": "Acme Ltd", "result": "updated", "customerId": "CUSTOMER_ID", "reason": "duplicate:taxId" }, { "row": 2, "name": "Dana Levi", "result": "created", "customerId": "CUSTOMER_ID_2" } ] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_import_customers({\n  duplicateStrategy: "update",\n  rows: [ { name: "Acme Ltd", taxId: "514000000", tags: ["vip"] } ]\n})` },
        ],
      },
      {
        method: 'GET',
        path: '/customers/{customerId}/media',
        scope: 'customers:read',
        summary: {
          he: 'הקבצים והתיקיות של הלקוח (לשונית "מדיה" בעמוד הלקוח). תמיד מחזיר תיקיות (folders) וקבצים שהועלו ללקוח (customerFiles); כל url הוא קישור קבוע. include=contacts מוסיף את קבצי אנשי הקשר (contactFiles), include=chat את המדיה משיחות ה-WhatsApp שלהם (לקריאה בלבד).',
          en: 'The customer\'s files and folders (the "Media" tab on the customer page). Always returns folders and the files uploaded to the customer (customerFiles); every url is a permanent link. include=contacts adds the files of its contacts (contactFiles), include=chat the media from their WhatsApp conversations (read-only).',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'include', in: 'query', type: 'string', required: false, desc: { he: 'contacts | chat | contacts,chat.', en: 'contacts | chat | contacts,chat.' } },
          { name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'מקסימום שורות לכל רשימה, 1-400 (ברירת מחדל 100); counts מציג את הסכומים האמיתיים.', en: 'Max rows per list, 1-400 (default 100); counts shows the real totals.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/customers/CUSTOMER_ID/media?include=contacts" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "customerId": "CUSTOMER_ID", "counts": { "customerFiles": 1, "contactFiles": 0, "chat": 0 }, "folders": [ { "id": "FOLDER_ID", "name": "Contracts", "color": "#6366f1" } ], "customerFiles": [ { "id": "FILE_ID", "name": "contract.pdf", "url": "https://api.gambot.co.il/api/media/share?t=...", "fileType": "document", "mimeType": "application/pdf", "size": 48213, "folderId": "FOLDER_ID" } ], "contactFiles": [] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_list_customer_files({ customerId: "CUSTOMER_ID", include: "contacts" })` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/media',
        scope: 'customers:write',
        summary: {
          he: 'העלאת קובץ אחד ללקוח (עד 50MB). JSON עם url (קישור ציבורי ש-Gambot מוריד; מומלץ) / contentBase64 / text, או multipart/form-data עם חלק בשם file. כתובות פנימיות/פרטיות נדחות.',
          en: 'Upload ONE file to the customer (max 50MB). JSON with url (a public link Gambot downloads; preferred) / contentBase64 / text, or multipart/form-data with a part named file. Internal / private addresses are rejected.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'url', in: 'body', type: 'string', required: false, desc: { he: 'קישור ציבורי (http/https) לקובץ.', en: 'Public http(s) link to the file.' } },
          { name: 'contentBase64', in: 'body', type: 'string', required: false, desc: { he: 'תוכן הקובץ ב-base64 (גם data: URI).', en: 'The file bytes in base64 (a data: URI is accepted).' } },
          { name: 'text', in: 'body', type: 'string', required: false, desc: { he: 'תוכן טקסט, לקובץ טקסט קטן.', en: 'Text content, for a small text file.' } },
          { name: 'fileName', in: 'body', type: 'string', required: false, desc: { he: 'שם הקובץ כולל סיומת.', en: 'File name including the extension.' } },
          { name: 'contentType', in: 'body', type: 'string', required: false, desc: { he: 'סוג MIME (מזוהה אוטומטית אם לא נשלח).', en: 'MIME type (detected when omitted).' } },
          { name: 'folderId', in: 'body', type: 'string', required: false, desc: { he: 'תיקיה של הלקוח שאליה לשים את הקובץ.', en: 'One of the customer\'s folders to put the file in.' } },
        ],
        request: `{ "url": "https://example.com/contract.pdf", "fileName": "contract.pdf", "folderId": "FOLDER_ID" }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/media', `{ "url": "https://example.com/contract.pdf", "fileName": "contract.pdf" }`),
        response: `{ "success": true, "message": "File uploaded to the customer.", "data": { "customerId": "CUSTOMER_ID", "file": { "id": "FILE_ID", "name": "contract.pdf", "url": "https://api.gambot.co.il/api/media/share?t=...", "fileType": "document", "mimeType": "application/pdf", "size": 48213, "folderId": "FOLDER_ID" } } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_upload_customer_file({ customerId: "CUSTOMER_ID", url: "https://example.com/contract.pdf", fileName: "contract.pdf" })` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/media/folders',
        scope: 'customers:write',
        summary: {
          he: 'יצירת תיקיה לקבצי הלקוח (עד 100 ללקוח; השם ייחודי ללקוח, בלי הבדל אותיות — אחרת 409 FOLDER_EXISTS).',
          en: 'Create a folder for the customer\'s files (max 100 per customer; the name is unique per customer, case-insensitive — otherwise 409 FOLDER_EXISTS).',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם התיקיה (עד 80 תווים).', en: 'Folder name (max 80 characters).' } },
          { name: 'color', in: 'body', type: 'string', required: false, desc: { he: 'צבע hex, למשל #6366f1.', en: 'Hex color, e.g. #6366f1.' } },
        ],
        request: `{ "name": "Contracts", "color": "#6366f1" }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/media/folders', `{ "name": "Contracts" }`),
        response: `{ "success": true, "message": "Folder created.", "data": { "customerId": "CUSTOMER_ID", "folder": { "id": "FOLDER_ID", "name": "Contracts", "color": "#6366f1" } } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_create_customer_folder({ customerId: "CUSTOMER_ID", name: "Contracts" })` },
        ],
      },
      {
        method: 'PATCH',
        path: '/customers/{customerId}/media/folders/{folderId}',
        scope: 'customers:write',
        summary: { he: 'שינוי שם ו/או צבע של תיקיית לקוח. מקבל גם POST.', en: 'Rename and/or recolor a customer folder. POST also accepted.' },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'folderId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התיקיה.', en: 'Folder id.' } },
          { name: 'name', in: 'body', type: 'string', required: false, desc: { he: 'שם חדש.', en: 'New name.' } },
          { name: 'color', in: 'body', type: 'string', required: false, desc: { he: 'צבע hex.', en: 'Hex color.' } },
        ],
        request: `{ "name": "Signed contracts" }`,
        curl: curl('PATCH', '/customers/CUSTOMER_ID/media/folders/FOLDER_ID', `{ "name": "Signed contracts" }`),
        response: `{ "success": true, "message": "Folder updated.", "data": { "customerId": "CUSTOMER_ID", "folder": { "id": "FOLDER_ID", "name": "Signed contracts", "color": "#6366f1" } } }`,
      },
      {
        method: 'DELETE',
        path: '/customers/{customerId}/media/folders/{folderId}',
        scope: 'customers:write',
        summary: {
          he: 'מחיקת תיקיית לקוח. תיקיה שעדיין יש בה קבצים נדחית (409 FOLDER_NOT_EMPTY) אלא אם keepFiles=true — אז הקבצים נשארים אצל הלקוח, בלי תיקיה. בשום מקרה לא נמחק קובץ.',
          en: 'Delete a customer folder. A folder that still holds files is refused (409 FOLDER_NOT_EMPTY) unless keepFiles=true — then the files stay with the customer, without a folder. No file is ever deleted here.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'folderId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התיקיה.', en: 'Folder id.' } },
          { name: 'keepFiles', in: 'query', type: 'boolean', required: false, desc: { he: 'true = למחוק גם תיקיה לא ריקה; הקבצים נשארים בלי תיקיה.', en: 'true = delete a non-empty folder too; its files stay without a folder.' } },
        ],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/customers/CUSTOMER_ID/media/folders/FOLDER_ID?keepFiles=true" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "Folder deleted.", "data": { "customerId": "CUSTOMER_ID", "folderId": "FOLDER_ID" } }`,
        examples: [
          { label: { he: 'תיקיה לא ריקה — 409', en: 'Folder not empty — 409' }, code: `{ "success": false, "error": "folder_not_empty", "code": "FOLDER_NOT_EMPTY", "message": "The folder still holds files. Move them out first, or send keepFiles=true ..." }` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/media/move',
        scope: 'customers:write',
        summary: {
          he: 'הכנסת קבצים לתיקיה — או הוצאתם מהתיקיה (folderId ריק). שום דבר לא מועתק ולא נמחק. עד 200 קבצים בקריאה.',
          en: 'Put files in a folder — or take them out of their folder (empty folderId). Nothing is copied or deleted. Up to 200 files per call.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'folderId', in: 'body', type: 'string', required: true, desc: { he: 'תיקיית היעד; מחרוזת ריקה = להוציא מהתיקיה.', en: 'Target folder; an empty string = take out of the folder.' } },
          { name: 'fileIds', in: 'body', type: 'array', required: false, desc: { he: 'מזהי הקבצים של הלקוח עצמו.', en: 'Ids of the customer\'s own files.' } },
          { name: 'items', in: 'body', type: 'array', required: false, desc: { he: 'קבצים מכל מקור: [{ id, source: customer | contact | chat }].', en: 'Files of any source: [{ id, source: customer | contact | chat }].' } },
        ],
        request: `{ "folderId": "FOLDER_ID", "fileIds": ["FILE_ID_1", "FILE_ID_2"] }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/media/move', `{ "folderId": "FOLDER_ID", "fileIds": ["FILE_ID_1"] }`),
        response: `{ "success": true, "message": "1 file(s) moved.", "data": { "customerId": "CUSTOMER_ID", "folderId": "FOLDER_ID", "moved": 1 } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_move_customer_files({ customerId: "CUSTOMER_ID", folderId: "FOLDER_ID", fileIds: ["FILE_ID_1"] })` },
        ],
      },
      {
        method: 'POST',
        path: '/customers/{customerId}/media/delete',
        scope: 'customers:write',
        summary: {
          he: 'מחיקה <strong>לצמיתות</strong> של קבצים שהועלו ללקוח (גם הקובץ עצמו נמחק מהאחסון; אי אפשר לשחזר). עד 200 בקריאה. קבצי אנשי הקשר ומדיית הצ\'אט לא נוגעים בהם.',
          en: '<strong>Permanently</strong> delete files that were uploaded to the customer (the stored file goes too; cannot be undone). Up to 200 per call. Contact files and chat media are never touched.',
        },
        params: [
          { name: 'customerId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הלקוח.', en: 'Customer id.' } },
          { name: 'fileIds', in: 'body', type: 'array', required: true, desc: { he: 'מזהי הקבצים למחיקה (מתוך customerFiles).', en: 'Ids of the files to delete (from customerFiles).' } },
        ],
        request: `{ "fileIds": ["FILE_ID_1"] }`,
        curl: curl('POST', '/customers/CUSTOMER_ID/media/delete', `{ "fileIds": ["FILE_ID_1"] }`),
        response: `{ "success": true, "message": "1 file(s) deleted.", "data": { "customerId": "CUSTOMER_ID", "requested": 1, "deleted": 1 } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_delete_customer_files({ customerId: "CUSTOMER_ID", fileIds: ["FILE_ID_1"] })` },
        ],
      },
    ],
  },
  {
    id: 'campaigns',
    title: { he: 'קמפיינים', en: 'Campaigns' },
    description: {
      he: 'קמפיינים לדיוור WhatsApp — יצירת כל סוג (הרצה ידנית או מתוזמן חד-פעמי/חוזר), הצגה, שליפה, עדכון, מחיקה, קריאת תוצאות, הרצה, שליחה אד-הוק ללא שמירה, ובדיקה לנמען בודד. קהל: רשימת טלפונים, Excel/CSV, או סינון CRM. משתני תבנית לכל נמען נשלחים כ-<code>variables: { "var1": ?, "var2": ? }</code> לפי סדר ה-placeholders בתבנית ({{1}}=var1). כך סוכן AI יכול לקחת קובץ Excel, למפות עמודה→משתנה, ולשלוח לכולם (MCP: <code>gambot_send_campaign_from_excel</code>).<br/><strong>ציות מובנה:</strong> כל ארגון מגיע עם תהליך הסרה פעיל — נמען שמשיב <code>הסר</code>/<code>הסרה</code>/<code>stop</code>/<code>unsubscribe</code> מסומן <code>consent=false</code> ומוחרג אוטומטית מדיוורים עתידיים. תגובות היצירה/הרצה/שליחה/בדיקה מחזירות זאת תחת <code>optOut</code> (<code>enabled=true</code> כברירת מחדל). אשרו הסכמה לדיוור באמצעות <code>consentConfirmed</code> (ברירת מחדל true), המוחזר תחת <code>consent</code>.<br/><strong>אימייל תוצאות:</strong> קמפיינים שנוצרים דרך ה-API/MCP שולחים אוטומטית סיכום תוצאות הרצה למחרת (<code>sendResultsSummary=true</code>, <code>sendResultsAfterDays=1</code>) עם ניתוח AI של התגובות (<code>aiAnalysisEnabled=true</code>) — ניתן לעקוף או להשבית כל אחד. עבור קמפיינים <strong>חוזרים</strong>, הרצה שנופלת בשבת/חג ישראלי מדולגת כברירת מחדל (<code>holidayHandling="skip"</code>; גם <code>before</code>/<code>after</code>/<code>send</code>).',
      en: 'WhatsApp broadcast campaigns — create any type (manual run or scheduled one-time/recurring), list, get, update, delete, read results, run, ad-hoc send without saving, and single-recipient test. Audience: phone list, Excel/CSV, or CRM filter. Per-recipient template variables are sent as <code>variables: { "var1": ?, "var2": ? }</code> in template placeholder order ({{1}}=var1). This lets an AI agent take an Excel, map column→variable, and blast everyone (MCP: <code>gambot_send_campaign_from_excel</code>).<br/><strong>Built-in compliance:</strong> every org ships with an ACTIVE opt-out flow — a recipient who replies <code>הסר</code>/<code>הסרה</code>/<code>stop</code>/<code>unsubscribe</code> is marked <code>consent=false</code> and auto-excluded from future broadcasts. Create/run/send/test responses echo this under <code>optOut</code> (<code>enabled=true</code> by default). Assert consent-to-mail via <code>consentConfirmed</code> (defaults to true), echoed back under <code>consent</code>.<br/><strong>Results email:</strong> campaigns created via the API/MCP automatically email a run-results summary the next day (<code>sendResultsSummary=true</code>, <code>sendResultsAfterDays=1</code>) with an AI analysis of the replies (<code>aiAnalysisEnabled=true</code>) — override or disable any. For <strong>recurring</strong> campaigns, a run that lands on Shabbat/an Israeli holiday is skipped by default (<code>holidayHandling="skip"</code>; also <code>before</code>/<code>after</code>/<code>send</code>).',
    },
    endpoints: [
      {
        method: 'GET', path: '/campaigns', scope: 'campaigns:read',
        summary: { he: 'הצגת כל הקמפיינים של הארגון.', en: 'List all campaigns for the organization.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/campaigns" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 5, "items": [ { "campaingId": "?", "campaignName": "?", "campaignTrigger": "Manually", "messageType": "Template" } ] } }`,
      },
      {
        method: 'GET', path: '/campaigns/scheduled', scope: 'campaigns:read',
        summary: { he: 'קמפיינים מתוזמנים הממתינים להרצה.', en: 'Scheduled campaigns waiting to run.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/campaigns/scheduled" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 2, "items": [ { "campaignId": "?", "runAt": "2026-07-01T06:00:00Z", "status": "waiting" } ] } }`,
      },
      {
        method: 'GET', path: '/campaigns/{campaignId}', scope: 'campaigns:read',
        summary: { he: 'קמפיין בודד לפי מזהה.', en: 'A single campaign by id.' },
        params: [{ name: 'campaignId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקמפיין.', en: 'Campaign id.' } }],
        request: null,
        curl: `curl "${API_BASE}/campaigns/CAMPAIGN_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "campaingId": "CAMPAIGN_ID", "campaignName": "?", "messageType": "Template", "wabaTemplateId": "?" } }`,
      },
      {
        method: 'GET', path: '/campaigns/{campaignId}/results', scope: 'campaigns:read',
        summary: { he: 'תוצאות/דוח הרצה (נשלחו/נמסרו/נקראו/תגובות/הקלקות).', en: 'Run results/report (sent/delivered/read/replies/clicks).' },
        params: [{ name: 'campaignId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקמפיין.', en: 'Campaign id.' } }],
        request: null,
        curl: `curl "${API_BASE}/campaigns/CAMPAIGN_ID/results" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 1, "results": [ { "CampaignResultsId": "?", "Status": "Sent All", "CampaignResultSummary": { "TotalContactsNumber": "120", "NumberOfSentMessage": "120", "NumberOfReadMessage": "88" } } ] } }`,
      },
      {
        method: 'POST', path: '/campaigns', scope: 'campaigns:write',
        summary: {
          he: 'יצירת קמפיין — ידני או מתוזמן (חד-פעמי/חוזר). קהל: Excel, סינון CRM או רשימה. ראו דוגמאות מלאות למטה.',
          en: 'Create a campaign — manual or scheduled (one-time/recurring). Audience: Excel, CRM filter or a list. See full examples below.',
        },
        params: [
          { name: 'campaignName', in: 'body', type: 'string', required: true, desc: { he: 'שם הקמפיין.', en: 'Campaign name.' } },
          { name: 'messageType', in: 'body', type: 'string', required: true, desc: { he: 'Template (תבנית) או regular (טקסט חופשי).', en: 'Template or regular (free text).' } },
          { name: 'wabaTemplateId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה תבנית (חובה כאשר messageType=Template).', en: 'Template id (required when messageType=Template).' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'טקסט ההודעה (כאשר regular).', en: 'Message text (when regular).' } },
          { name: 'campaignTrigger', in: 'body', type: 'string', required: false, desc: { he: 'Manually (ברירת מחדל) או Scheduled.', en: 'Manually (default) or Scheduled.' } },
          { name: 'scheduleType', in: 'body', type: 'string', required: false, desc: { he: 'once (חד-פעמי) או repeated (חוזר).', en: 'once or repeated.' } },
          { name: 'runAt', in: 'body', type: 'string', required: false, desc: { he: 'תאריך ושעת הרצה, למשל 2026-07-01T09:00:00.', en: 'Run datetime, e.g. 2026-07-01T09:00:00.' } },
          { name: 'timezone', in: 'body', type: 'string', required: false, desc: { he: 'אזור זמן IANA, למשל Asia/Jerusalem.', en: 'IANA timezone, e.g. Asia/Jerusalem.' } },
          { name: 'interval', in: 'body', type: 'string', required: false, desc: { he: 'Second/Minute/Hour/Day/Week/Month/Year (חוזר).', en: 'Second/Minute/Hour/Day/Week/Month/Year (recurring).' } },
          { name: 'intervalNumber', in: 'body', type: 'int', required: false, desc: { he: 'כל N מרווחים.', en: 'Every N intervals.' } },
          { name: 'endCondition', in: 'body', type: 'object', required: false, desc: { he: '{ type: none|until|count, value }.', en: '{ type: none|until|count, value }.' } },
          { name: 'recipientSource', in: 'body', type: 'string', required: false, desc: { he: 'למשל "Excel".', en: 'e.g. "Excel".' } },
          { name: 'ExcelData', in: 'body', type: 'object', required: false, desc: { he: '{ recipients: [{ phone, variables, rowData }], historyFilters?: { logic, filters:[…] } }. historyFilters מסנן שורות לפי היסטוריית שיחות וואטסאפ בזמן ההרצה (שורות שהוסרו מסומנות "Skipped - Filter") — ראו "פילטרים לפי שיחות וואטסאפ" בדוגמאות.', en: '{ recipients: [{ phone, variables, rowData }], historyFilters?: { logic, filters:[…] } }. historyFilters removes rows by WhatsApp conversation history at run time (removed rows are marked "Skipped - Filter") — see the "WhatsApp-history filters" examples.' } },
          { name: 'ContactFilters', in: 'body', type: 'object', required: false, desc: { he: 'פלח CRM: { filters:[…], logic:"AND|OR" }. סוגי פילטר: group (תגית), contactField, relatedRecord, campaign (received/notReceived), ctwa ו-whatsappHistory (היסטוריית שיחות).', en: 'CRM segment: { filters:[…], logic:"AND|OR" }. Filter types: group (tag), contactField, relatedRecord, campaign (received/notReceived), ctwa and whatsappHistory (conversation history).' } },
          { name: 'templateVariableQuery', in: 'body', type: 'object[]', required: false, desc: { he: 'ממפה משתני תבנית לעמודות/שדות.', en: 'Maps template variables to columns/fields.' } },
          { name: 'fromNumberId', in: 'body', type: 'string', required: false, desc: { he: 'שולח לארגונים מרובי-מספרים — phoneNumberId או מספר תצוגה (ראו GET /numbers). ברירת מחדל: המספר הראשי.', en: 'Sender for multi-number orgs — a phoneNumberId or display number (see GET /numbers). Defaults to the primary number.' } },
          { name: 'sendResultsSummary', in: 'body', type: 'bool', required: false, desc: { he: 'שליחת סיכום תוצאות הרצה במייל אחרי כל הרצה. ברירת מחדל דרך ה-API/MCP: true. שלחו false להשבתה.', en: 'Email a run-results summary after each run. Default via API/MCP: true. Send false to disable.' } },
          { name: 'sendResultsAfterDays', in: 'body', type: 'int', required: false, desc: { he: 'כמה ימים אחרי ההרצה לשלוח את הסיכום במייל. ברירת מחדל: 1 (למחרת). טווח 1–60.', en: 'How many days after the run to email the summary. Default: 1 (next day). Range 1–60.' } },
          { name: 'resultsEmailTo', in: 'body', type: 'string', required: false, desc: { he: 'נמען הסיכום. ברירת מחדל: אימייל הארגון.', en: 'Summary recipient. Defaults to the org email.' } },
          { name: 'aiAnalysisEnabled', in: 'body', type: 'bool', required: false, desc: { he: 'ניתוח AI של התגובות (מענים, אוטומטי מול מתעניין, ROI) בתוך הסיכום. ברירת מחדל: true.', en: 'AI analysis of replies (responses, automatic vs. interested, ROI) inside the summary. Default: true.' } },
          { name: 'holidayHandling', in: 'body', type: 'string', required: false, desc: { he: 'לקמפיינים חוזרים — כאשר הרצה נופלת בשבת/חג ישראלי: skip (ברירת מחדל דרך ה-API/MCP) | before | after | send.', en: 'For recurring campaigns — when a run lands on Shabbat/Israeli holiday: skip (API/MCP default) | before | after | send.' } },
        ],
        request: `{
  "campaignName": "promo_summer_0626",
  "campaignTrigger": "Manually",
  "messageType": "Template",
  "wabaTemplateId": "promo_summer_sale_0626",
  "recipientSource": "Excel",
  "ExcelData": {
    "recipients": [
      { "phone": "972501234567", "variables": { "var1": "דנה" } },
      { "phone": "972507654321", "variables": { "var1": "יוסי" } }
    ]
  }
}`,
        curl: curl('POST', '/campaigns', `{ "campaignName": "promo_0626", "messageType": "Template", "wabaTemplateId": "promo_summer_sale_0626", "recipientSource": "Excel", "ExcelData": { "recipients": [ { "phone": "972501234567", "variables": { "var1": "דנה" } } ] } }`),
        response: `{
  "success": true,
  "message": "Create Campaign successfully",
  "data": {
    "campaignId": "?",
    "scheduling": {
      "isScheduled": true,
      "isRecurring": true,
      "holidayHandling": "skip",
      "holidayHandlingOptions": ["skip", "before", "after", "send"],
      "note": "For a scheduled/recurring campaign, occurrences on Shabbat/Israeli holiday are handled by holidayHandling. Ask the user (skip / before / after / send) and PATCH the campaign accordingly."
    }
  }
}`,
        examples: [
          {
            label: { he: '1) ידני + קהל מסינון CRM', en: '1) Manual + audience from a CRM filter' },
            code: curl('POST', '/campaigns', `{
  "campaignName": "vip_reactivation_0626",
  "campaignTrigger": "Manually",
  "messageType": "Template",
  "wabaTemplateId": "welcome_new_customer_0626",
  "ContactFilters": {
    "logic": "AND",
    "filters": [
      { "filterType": "group", "operator": "equals", "value": "VIP" }
    ]
  }
}`),
          },
          {
            label: { he: '2) מתוזמן חד-פעמי (once)', en: '2) Scheduled one-time (once)' },
            code: curl('POST', '/campaigns', `{
  "campaignName": "holiday_greeting_0626",
  "campaignTrigger": "Scheduled",
  "scheduleType": "once",
  "runAt": "2026-09-20T09:00:00",
  "timezone": "Asia/Jerusalem",
  "messageType": "Template",
  "wabaTemplateId": "appointment_reminder_0626",
  "recipientSource": "Excel",
  "ExcelData": { "recipients": [ { "phone": "972501234567" } ] }
}`),
          },
          {
            label: { he: '3) מתוזמן חוזר (repeated) — שבועי עד תאריך', en: '3) Scheduled recurring (repeated) — weekly until a date' },
            code: curl('POST', '/campaigns', `{
  "campaignName": "weekly_newsletter_0626",
  "campaignTrigger": "Scheduled",
  "scheduleType": "repeated",
  "interval": "Week",
  "intervalNumber": 1,
  "runAt": "2026-07-06T08:00:00",
  "timezone": "Asia/Jerusalem",
  "endCondition": { "type": "until", "value": "2026-12-31T00:00:00" },
  "messageType": "regular",
  "message": "עדכון שבועי מאיתנו",
  "recipientSource": "Excel",
  "ExcelData": { "recipients": [ { "phone": "972501234567" } ] }
}`),
          },
          {
            label: { he: '4) חוזר לפי מספר הרצות (count)', en: '4) Recurring by number of runs (count)' },
            code: curl('POST', '/campaigns', `{
  "campaignName": "daily_tip_0626",
  "campaignTrigger": "Scheduled",
  "scheduleType": "repeated",
  "interval": "Day",
  "intervalNumber": 1,
  "runAt": "2026-07-01T07:00:00",
  "timezone": "Asia/Jerusalem",
  "endCondition": { "type": "count", "value": "7" },
  "messageType": "regular",
  "message": "הטיפ היומי שלכם",
  "ContactFilters": { "logic": "AND", "filters": [ { "filterType": "group", "operator": "equals", "value": "Leads" } ] }
}`),
          },
          {
            label: { he: '5) פילטרים לפי שיחות וואטסאפ — קהל "שותק" 30 ימים (תגית VIP)', en: '5) WhatsApp-history filters — "silent" audience for 30 days (VIP tag)' },
            code: curl('POST', '/campaigns', `{
  "campaignName": "winback_vip_0626",
  "campaignTrigger": "Manually",
  "messageType": "Template",
  "wabaTemplateId": "winback_vip_0626",
  "ContactFilters": {
    "logic": "AND",
    "filters": [
      { "filterType": "group", "operator": "equals", "groupValue": ["VIP"] },
      { "filterType": "whatsappHistory", "operator": "no_message_in_last", "value": "30", "historyUnit": "days" }
    ]
  }
}`),
          },
          {
            label: { he: '6) פילטר קמפיין — מי שלא קיבל את קמפיין קודם (notReceived)', en: '6) Campaign filter — contacts who did NOT receive a previous campaign (notReceived)' },
            code: curl('POST', '/campaigns', `{
  "campaignName": "promo_followup_0626",
  "campaignTrigger": "Manually",
  "messageType": "Template",
  "wabaTemplateId": "promo_followup_0626",
  "ContactFilters": {
    "logic": "AND",
    "filters": [
      { "filterType": "group", "operator": "equals", "groupValue": ["לקוחות חדשים"] },
      { "filterType": "campaign", "operator": "notReceived", "campaignValue": "PREVIOUS_CAMPAIGN_ID" }
    ]
  }
}`),
          },
          {
            label: { he: '7) אקסל + היסטוריית שיחות — רק מי שמעולם לא שלחנו לו הודעה', en: '7) Excel + conversation history — only people we never messaged' },
            code: curl('POST', '/campaigns', `{
  "campaignName": "excel_new_people_0626",
  "campaignTrigger": "Manually",
  "messageType": "Template",
  "wabaTemplateId": "welcome_new_lead_0626",
  "recipientSource": "Excel",
  "ExcelData": {
    "recipients": [
      { "phone": "972501234567", "variables": { "var1": "דנה" } },
      { "phone": "972507654321", "variables": { "var1": "יוסי" } }
    ],
    "historyFilters": {
      "logic": "AND",
      "filters": [ { "filterType": "whatsappHistory", "operator": "never_messaged" } ]
    }
  }
}`),
          },
        ],
      },
      {
        method: 'PATCH', path: '/campaigns/{campaignId}', scope: 'campaigns:write',
        summary: { he: 'עדכון קמפיין (שלחו את אובייקט הקמפיין המלא). מקבל גם POST.', en: 'Update a campaign (send the full campaign object). POST also accepted.' },
        params: [{ name: 'campaignId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקמפיין.', en: 'Campaign id.' } }],
        request: `{ "campaignName": "promo_summer_0626_v2", "messageType": "Template", "wabaTemplateId": "promo_summer_sale_0626" }`,
        curl: curl('PATCH', '/campaigns/CAMPAIGN_ID', `{ "campaignName": "promo_summer_0626_v2" }`),
        response: `{ "success": true, "message": "Update Campaign successfully" }`,
      },
      {
        method: 'DELETE', path: '/campaigns/{campaignId}', scope: 'campaigns:write',
        summary: { he: 'מחיקת קמפיין.', en: 'Delete a campaign.' },
        params: [{ name: 'campaignId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקמפיין.', en: 'Campaign id.' } }],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/campaigns/CAMPAIGN_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "Campaign deleted" }`,
      },
      {
        method: 'POST', path: '/campaigns/{campaignId}/run', scope: 'campaigns:run',
        summary: { he: 'הרצת קמפיין קיים (שמור) עכשיו — מזהה את הנמענים ומבצע.', en: 'Run an existing (saved) campaign now — resolves recipients and executes.' },
        params: [{ name: 'campaignId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקמפיין.', en: 'Campaign id.' } }],
        request: null,
        curl: curl('POST', '/campaigns/CAMPAIGN_ID/run', null),
        response: `{
  "success": true,
  "message": "Campaign run started.",
  "data": { "campaignResultsId": "?", "campaignId": "?", "status": "In Process", "summary": { "TotalContactsNumber": "120" } }
}`,
      },
      {
        method: 'POST', path: '/campaigns/send', scope: 'campaigns:run',
        summary: {
          he: 'הרצת קמפיין אד-הוק ללא שמירה. ספקו קהל (רשימת טלפונים / excel / סינון) והודעה (תבנית או טקסט).',
          en: 'Run an ad-hoc campaign without saving. Provide an audience (phone list / excel / filter) and a message (template or text).',
        },
        params: [
          { name: 'messageType', in: 'body', type: 'string', required: true, desc: { he: 'Template או regular.', en: 'Template or regular.' } },
          { name: 'templateId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה תבנית (כאשר Template).', en: 'Template id (when Template).' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'טקסט (כאשר regular).', en: 'Text (when regular).' } },
          { name: 'recipientPhoneNumbers', in: 'body', type: 'string[]', required: false, desc: { he: 'רשימת טלפונים מפורשת.', en: 'Explicit phone list.' } },
          { name: 'excelRecipients', in: 'body', type: 'object[]', required: false, desc: { he: '[{ phone, variables, rowData }].', en: '[{ phone, variables, rowData }].' } },
          { name: 'keys', in: 'body', type: 'string[]', required: false, desc: { he: 'קהל לפי תגיות/רשימות: שליחה לכל איש קשר המתויג באחת מאלה (למשל ["לקוחות חדשים"]). הדרך הפשוטה ל"שליחה לתגית X". מקבל גם tags.', en: 'Audience by tags/lists: send to every contact tagged with ANY of these (e.g. ["לקוחות חדשים"]). The simple way to do "send to tag X". "tags" also accepted.' } },
          { name: 'filters', in: 'body', type: 'object', required: false, desc: { he: 'פלח CRM מתקדם — מתורגם למספרי טלפון. { logic, filters:[...] }. פריט תגית: { filterType:"group", operator:"equals", groupValue:["VIP"] }.', en: 'Advanced CRM segment — resolved to phone numbers. { logic, filters:[...] }. Tag item: { filterType:"group", operator:"equals", groupValue:["VIP"] }.' } },
          { name: 'historyFilters', in: 'body', type: 'object', required: false, desc: { he: 'סינון הקהל לפי היסטוריית שיחות וואטסאפ, אחרי שהקהל נקבע (keys / recipientPhoneNumbers / excelRecipients / filters). { logic:"AND|OR", filters:[ { filterType:"whatsappHistory", operator, value?, historyUnit? } , { filterType:"campaign", operator:"received|notReceived", campaignValue } ] }. אופרטורים: never_messaged (מעולם לא החלפנו הודעה) | never_replied (מעולם לא כתב/ה לנו) | no_message_in_last / no_inbound_in_last / no_outbound_in_last (אין הודעה / אין הודעה נכנסת / אין הודעה יוצאת בטווח — כולל מי שמעולם לא יצרנו איתו קשר) | inbound_in_last / outbound_in_last (יש הודעה נכנסת / יוצאת בטווח) | last_message_inbound (הוא/היא דיבר/ה אחרון) | last_message_outbound (אנחנו דיברנו אחרונים ולא ענו לנו). לאופרטורים *_in_last: value = מספר, historyUnit = "hours" או "days" (ברירת מחדל days). התגובה כוללת historyFilter { applied, before, kept, removed }; אם כולם הוסרו — שגיאת empty_audience. אותם פריטים עובדים גם בתוך filters (פלח CRM).', en: 'Narrow the audience by WhatsApp conversation history AFTER it is resolved (keys / recipientPhoneNumbers / excelRecipients / filters). { logic:"AND|OR", filters:[ { filterType:"whatsappHistory", operator, value?, historyUnit? } , { filterType:"campaign", operator:"received|notReceived", campaignValue } ] }. Operators: never_messaged (we never exchanged a message) | never_replied (they never wrote to us) | no_message_in_last / no_inbound_in_last / no_outbound_in_last (no message / no inbound / no outbound within the range — also matches people never contacted) | inbound_in_last / outbound_in_last (inbound / outbound message within the range) | last_message_inbound (they spoke last) | last_message_outbound (we spoke last and they did not answer). For the *_in_last operators: value = a number, historyUnit = "hours" or "days" (default days). The response includes historyFilter { applied, before, kept, removed }; if everyone is removed the call fails with empty_audience. The same items also work inside filters (CRM segment).' } },
          { name: 'consentConfirmed', in: 'body', type: 'bool', required: false, desc: { he: 'אישור הסכמה לדיוור לקהל זה. ברירת מחדל true. נמענים תמיד יכולים להסיר עצמם (ראו optOut בתגובה).', en: 'Assert consent to mail this audience. Defaults to true. Recipients can always opt out (see optOut in the response).' } },
          { name: 'dryRun', in: 'body', type: 'bool', required: false, desc: { he: 'תצוגה מקדימה בלבד — לא שולח. מחזיר את גודל הקהל, ולדיוור regular כמה נמענים עם חלון 24 שעות סגור (לא יקבלו אותו) בתוספת המלצה.', en: 'Preview only — does not send. Returns the audience size, and for a regular broadcast how many recipients have a CLOSED 24h window (won\'t receive it) plus a recommendation.' } },
          { name: 'confirmRegular', in: 'body', type: 'bool', required: false, desc: { he: 'נדרש כדי לשלוח בפועל דיוור "regular" (טקסט חופשי) דרך ה-MCP. בלעדיו השליחה נחסמת ומחזירה regular_window_confirmation_required עם מספר החלונות הסגורים — הציגו זאת למשתמש והמליצו על תבנית, ואז שלחו שוב עם confirmRegular=true. מתעלמים ממנו כאשר messageType=Template.', en: 'Required to actually SEND a "regular" free-text broadcast via MCP. Without it the send is blocked and returns regular_window_confirmation_required with the closed-window count — surface it to the user and recommend a template, then re-send with confirmRegular=true. Ignored for messageType=Template.' } },
          { name: 'confirmOverLimit', in: 'body', type: 'bool', required: false, desc: { he: 'נדרש כדי לשלוח בפועל דרך ה-MCP כשהקהל חורג ממגבלת הדיוור היומית של המספר. בלעדיו השליחה נחסמת ומחזירה messaging_limit_exceeded עם data.messagingLimit (tier, dailyLimit, guidance, suggestedBlocks) — הציגו למשתמש את המגבלה ואת שתי האפשרויות: בלוקים ידניים (חזרה עם confirmOverLimit=true בכל יום) או בלוקים מתוזמנים אוטומטית (קמפיין Scheduled לכל תאריך ב-suggestedBlocks).', en: 'Required to actually SEND via MCP when the audience exceeds the number\'s daily messaging limit. Without it the send is blocked and returns messaging_limit_exceeded with data.messagingLimit (tier, dailyLimit, guidance, suggestedBlocks) — surface the limit and the two options to the user: manual blocks (re-call with confirmOverLimit=true each day) or automatically scheduled blocks (a Scheduled campaign per date in suggestedBlocks).' } },
          { name: 'fromNumberId', in: 'body', type: 'string', required: false, desc: { he: 'שולח — phoneNumberId או מספר תצוגה (ראו GET /numbers). ברירת מחדל: המספר הראשי.', en: 'Sender — a phoneNumberId or display number (see GET /numbers). Defaults to the primary number.' } },
        ],
        request: `{
  "messageType": "Template",
  "templateId": "promo_summer_sale_0626",
  "consentConfirmed": true,
  "excelRecipients": [
    { "phone": "972501234567", "variables": { "var1": "דנה" } },
    { "phone": "972507654321", "variables": { "var1": "יוסי" } }
  ]
}`,
        curl: curl('POST', '/campaigns/send', `{ "messageType": "Template", "templateId": "promo_summer_sale_0626", "recipientPhoneNumbers": ["972501234567","972507654321"] }`),
        response: `{
  "success": true,
  "message": "Campaign send started.",
  "data": {
    "result": { "campaignResultsId": "?", "status": "In Process", "source": "mcp" },
    "consent": { "confirmed": true, "source": "api" },
    "messagingLimit": {
      "tier": "TIER_2K",
      "dailyLimit": 2000,
      "dailyLimitLabel": "2,000 business-initiated conversations / 24h",
      "qualityRating": "GREEN",
      "audienceCount": 2,
      "withinLimit": true
    },
    "broadcastAllowance": {
      "enforced": true,
      "isTrial": true,
      "planName": "trial",
      "limit": 300,
      "used": 40,
      "remainingIncluded": 260,
      "bankBalance": 0,
      "available": 260,
      "audienceCount": 2,
      "withinAllowance": true
    },
    "optOut": {
      "enabled": true,
      "keywords": ["הסר", "הסרה", "stop", "unsubscribe"],
      "confirmationMessage": "הוסרת בהצלחה מרשימת התפוצה\\nלא תקבל/י עוד הודעות שיווקיות",
      "howItWorks": "Any recipient who replies with an opt-out keyword is marked consent=false and is automatically excluded from all future broadcasts."
    }
  }
}`,
        examples: [
          {
            label: { he: 'שליחה לתגית (הדרך הפשוטה)', en: 'Send to a tag (the simple way)' },
            code: curl('POST', '/campaigns/send', `{
  "messageType": "Template",
  "templateId": "promo_summer_sale_0626",
  "keys": ["לקוחות חדשים"]
}`),
          },
          {
            label: { he: 'אד-הוק לפי סינון CRM', en: 'Ad-hoc by CRM filter' },
            code: curl('POST', '/campaigns/send', `{
  "messageType": "regular",
  "message": "מבצע חדש רק עבורכם!",
  "filters": { "logic": "OR", "filters": [ { "filterType": "group", "operator": "equals", "groupValue": ["VIP"] } ] }
}`),
          },
          {
            label: { he: 'היסטוריה: תגית + מעולם לא שלחנו להם (never_messaged)', en: 'History: a tag + people we never messaged (never_messaged)' },
            code: curl('POST', '/campaigns/send', `{
  "messageType": "Template",
  "templateId": "intro_offer_0626",
  "keys": ["לידים מהאתר"],
  "historyFilters": { "logic": "AND", "filters": [ { "filterType": "whatsappHistory", "operator": "never_messaged" } ] }
}`),
          },
          {
            label: { he: 'היסטוריה: לא כתבו לנו 48 שעות (no_inbound_in_last)', en: 'History: have not written to us in 48 hours (no_inbound_in_last)' },
            code: curl('POST', '/campaigns/send', `{
  "messageType": "Template",
  "templateId": "gentle_reminder_0626",
  "recipientPhoneNumbers": ["972501234567", "972507654321"],
  "historyFilters": { "logic": "AND", "filters": [ { "filterType": "whatsappHistory", "operator": "no_inbound_in_last", "value": "48", "historyUnit": "hours" } ] }
}`),
          },
          {
            label: { he: 'היסטוריה: לא ענו להודעה האחרונה שלנו (last_message_outbound) — בפלח CRM', en: 'History: did not answer our last message (last_message_outbound) — inside a CRM segment' },
            code: curl('POST', '/campaigns/send', `{
  "messageType": "Template",
  "templateId": "followup_no_answer_0626",
  "filters": {
    "logic": "AND",
    "filters": [
      { "filterType": "group", "operator": "equals", "groupValue": ["הצעת מחיר"] },
      { "filterType": "whatsappHistory", "operator": "last_message_outbound" }
    ]
  }
}`),
          },
          {
            label: { he: 'היסטוריה: כתבו לנו ב-7 הימים האחרונים (inbound_in_last) — תצוגה מקדימה (dryRun)', en: 'History: wrote to us in the last 7 days (inbound_in_last) — preview (dryRun)' },
            code: curl('POST', '/campaigns/send', `{
  "messageType": "Template",
  "templateId": "active_customers_update_0626",
  "keys": ["לקוחות"],
  "dryRun": true,
  "historyFilters": { "logic": "AND", "filters": [ { "filterType": "whatsappHistory", "operator": "inbound_in_last", "value": "7", "historyUnit": "days" } ] }
}`),
          },
          {
            label: { he: 'קמפיין קודם: מי שלא קיבל את קמפיין X (notReceived)', en: 'Previous campaign: contacts who did not receive campaign X (notReceived)' },
            code: curl('POST', '/campaigns/send', `{
  "messageType": "Template",
  "templateId": "promo_summer_sale_0626",
  "keys": ["לקוחות"],
  "historyFilters": { "logic": "AND", "filters": [ { "filterType": "campaign", "operator": "notReceived", "campaignValue": "PREVIOUS_CAMPAIGN_ID" } ] }
}`),
          },
        ],
      },
      {
        method: 'POST', path: '/campaigns/test', scope: 'campaigns:run',
        summary: {
          he: 'בדיקת קמפיין — שליחה לנמען בודד (תבנית או טקסט). מצוין לפני דיוור מלא.',
          en: 'Test a campaign — send to a single recipient (template or text). Great before a full broadcast.',
        },
        params: [
          { name: 'to', in: 'body', type: 'string', required: true, desc: { he: 'טלפון נמען הבדיקה.', en: 'Test recipient phone.' } },
          { name: 'messageType', in: 'body', type: 'string', required: false, desc: { he: 'ברירת מחדל Template אם templateId מוגדר.', en: 'Defaults to Template if templateId is set.' } },
          { name: 'templateId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה תבנית.', en: 'Template id.' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'טקסט (כאשר regular).', en: 'Text (when regular).' } },
          { name: 'variables', in: 'body', type: 'object', required: false, desc: { he: 'משתני תבנית, למשל { "var1": "דנה" }.', en: 'Template variables, e.g. { "var1": "Dana" }.' } },
          { name: 'fromNumberId', in: 'body', type: 'string', required: false, desc: { he: 'שולח — phoneNumberId או מספר תצוגה (ראו GET /numbers). ברירת מחדל: המספר הראשי.', en: 'Sender — a phoneNumberId or display number (see GET /numbers). Defaults to the primary number.' } },
        ],
        request: `{
  "to": "972501234567",
  "messageType": "Template",
  "templateId": "promo_summer_sale_0626",
  "variables": { "var1": "דנה" }
}`,
        curl: curl('POST', '/campaigns/test', `{ "to": "972501234567", "templateId": "promo_summer_sale_0626", "variables": { "var1": "דנה" } }`),
        response: `{ "success": true, "message": "Test send started.", "data": { "campaignResultsId": "?", "status": "In Process" } }`,
      },
    ],
  },
  {
    id: 'quotes',
    title: { he: 'הצעות מחיר', en: 'Quotes' },
    description: { he: 'יצירה, הצגה, שליפה ועדכון של הצעות מחיר.', en: 'Create, list, fetch and update price quotes.' },
    endpoints: [
      {
        method: 'GET', path: '/quotes', scope: 'quotes:read',
        summary: { he: 'הצגת הצעות מחיר (עם עימוד וסינון סטטוס).', en: 'List quotes (paginated + status filter).' },
        params: [
          { name: 'pageNumber', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 1.', en: 'Default 1.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50.', en: 'Default 50.' } },
          { name: 'search', in: 'query', type: 'string', required: false, desc: { he: 'חיפוש.', en: 'Search.' } },
          { name: 'status', in: 'query', type: 'string', required: false, desc: { he: 'draft/sent/accepted…', en: 'draft/sent/accepted…' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/quotes?pageSize=50" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "total": 8, "items": [ { "id": "?", "quoteNumber": "Q-001", "total": 1500 } ] } }`,
      },
      {
        method: 'GET', path: '/quotes/{quoteId}', scope: 'quotes:read',
        summary: { he: 'שליפת הצעת מחיר בודדת.', en: 'Fetch a single quote.' },
        params: [{ name: 'quoteId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הצעת המחיר.', en: 'Quote id.' } }],
        request: null,
        curl: `curl "${API_BASE}/quotes/QUOTE_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "QUOTE_ID", "items": [ ? ], "total": 1500 } }`,
      },
      {
        method: 'POST', path: '/quotes', scope: 'quotes:write',
        summary: { he: 'יצירת הצעת מחיר. הגוף = שדות ההצעה (או תחת quoteData).', en: 'Create a quote. Body = quote fields (or under quoteData).' },
        params: [
          { name: 'title', in: 'body', type: 'string', required: false, desc: { he: 'כותרת.', en: 'Title.' } },
          { name: 'contactPhone', in: 'body', type: 'string', required: false, desc: { he: 'טלפון הלקוח.', en: 'Customer phone.' } },
          { name: 'items', in: 'body', type: 'object[]', required: false, desc: { he: 'שורות פריטים.', en: 'Line items.' } },
          { name: 'total', in: 'body', type: 'number', required: false, desc: { he: 'סה"כ.', en: 'Total.' } },
          { name: 'currency', in: 'body', type: 'string', required: false, desc: { he: 'מטבע.', en: 'Currency.' } },
        ],
        request: `{
  "title": "הצעת מחיר לייעוץ",
  "contactPhone": "972501234567",
  "currency": "ILS",
  "items": [ { "name": "ייעוץ", "quantity": 2, "price": 750 } ],
  "total": 1500
}`,
        curl: curl('POST', '/quotes', `{ "title": "Consulting", "total": 1500 }`),
        response: `{ "success": true, "message": "Quote created", "data": { "id": "?" } }`,
      },
      {
        method: 'PATCH', path: '/quotes/{quoteId}', scope: 'quotes:write',
        summary: { he: 'עדכון שדות הצעת מחיר (חלקי). מקבל גם POST.', en: 'Update quote fields (partial). POST also accepted.' },
        params: [
          { name: 'quoteId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הצעת המחיר.', en: 'Quote id.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'סטטוס.', en: 'Status.' } },
        ],
        request: `{ "status": "sent" }`,
        curl: curl('PATCH', '/quotes/QUOTE_ID', `{ "status": "sent" }`),
        response: `{ "success": true, "message": "Quote updated" }`,
      },
      {
        method: 'GET', path: '/quotes/settings', scope: 'quotes:read',
        summary: {
          he: 'כל הגדרות הצעות המחיר של הארגון (הגדרות &gt; הצעות מחיר): <strong>מסמך</strong> (לוגו, שם החברה, ח.פ, פרטי קשר, מספור, מע"מ/מטבע/תנאים/הערות ברירת מחדל, סעיפים כולל איש מכירות, עמודות) ו<strong>אוטומציה</strong> עם <strong>הערך האפקטיבי</strong> (ברירות המחדל כבר מחושבות — גם ארגון שלא פתח את המסך): <code>automation.markQuoteSentOnSend</code> (שליחת טיוטה מעבירה את ההצעה לשלב "נשלחה") ו-<code>automation.moveLeadWhenQuoteSent</code> (הליד עובר לשלב "נשלחה הצעת מחיר"). <strong>שניהם ברירת מחדל בכל הארגונים.</strong> מחזיר גם את שלבי ההצעה (quoteStages) ואת שלבי הליד האפשריים (leadStages). מבצעים, קובצי PDF מצורפים ופריטי קטלוג מנוהלים באפליקציה / בקטלוג בלבד.',
          en: 'All the quote settings of the organization (Settings &gt; Quotes): the <strong>document</strong> (logo, company name, tax id, contact details, numbering, default VAT / currency / terms / notes, sections including the salesperson, columns) and the <strong>automation</strong> with its <strong>effective value</strong> (defaults already applied - also for an organization that never opened the screen): <code>automation.markQuoteSentOnSend</code> (sending a draft moves the quote to the "sent" stage) and <code>automation.moveLeadWhenQuoteSent</code> (the lead moves to the "quote sent" lead stage). <strong>Both are the default in every organization.</strong> Also returns the quote stages (quoteStages) and the lead stages you can point a move at (leadStages). Promotions, attached PDFs and catalog items are managed in the app / the catalog only.',
        },
        params: [
          { name: 'includeLogo', in: 'query', type: 'boolean', required: false, desc: { he: 'true = להחזיר גם את תמונת הלוגו עצמה (data URL, עד ~500KB). ברירת מחדל false: רק האם יש לוגו וכתובתו.', en: 'true = also return the logo image itself (a data URL, up to ~500 KB). Default false: only whether a logo is set and its URL.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/quotes/settings" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "saved": true,
    "settings": {
      "logoSet": true, "logoKind": "dataUrl", "primaryColor": "#2e6155",
      "companyName": "חברה בע\\"מ", "taxId": "515000000", "companyAddress": "", "companyPhone": "", "companyEmail": "",
      "quotePrefix": "Q-", "nextQuoteNumber": 42, "nextQuoteNumberPreview": "Q-042",
      "defaultTax": 18, "defaultCurrency": "ILS", "defaultTerms": "...", "defaultNotes": "", "footerText": "",
      "sections": { "notes": { "enabled": true, "showByDefault": true }, "salesperson": { "enabled": true, "showByDefault": true }, "...": "..." },
      "autoMarkSentOnSend": true, "autoMoveLeadOnPaid": true
    },
    "automation": {
      "markQuoteSentOnSend": true,
      "moveLeadWhenQuoteSent": { "enabled": true, "leadStageId": "quote_sent", "leadStageName": "נשלחה הצעת מחיר", "source": "default", "appliedByServer": true },
      "moveLeadWhenSentForSignature": { "enabled": false, "leadStageId": "", "leadStageName": "" },
      "moveLeadWhenCustomerApproves": { "enabled": false, "leadStageId": "", "leadStageName": "" }
    },
    "quoteStages": [ { "id": "sent", "label": "נשלחה", "color": "#2563eb", "visible": true, "moveLead": { "enabled": true, "leadStageId": "quote_sent", "leadStageName": "נשלחה הצעת מחיר", "source": "default" } }, "..." ],
    "leadStages": [ { "pipelineId": "default", "id": "quote_sent", "name": "נשלחה הצעת מחיר", "isWon": false, "isLost": false }, "..." ]
  }
}`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_quote_settings({})` },
        ],
      },
      {
        method: 'PATCH', path: '/quotes/settings', scope: 'quotes:write',
        summary: {
          he: 'עדכון <strong>חלקי</strong> של הגדרות הצעות המחיר: רק מה ששלחתם משתנה (מבצעים, PDF מצורפים וקטלוג שנשמרים באותו מסמך לא נוגעים). בדיקת תקינות קפדנית — שדה לא מוכר, מזהה שלב ליד לא קיים, צבע שגוי או לוגו גדול מדי נדחים עם 400 ושום דבר לא נשמר. הלוגו: כתובת https ציבורית של תמונת PNG / JPEG / GIF / WEBP (עד 400KB) או מחרוזת ריקה להסרה. אוטומציה: <code>autoMarkSentOnSend</code> ו-<code>stageMoveLead</code> (למשל <code>{ "sent": { "enabled": true, "stageId": "quote_sent" } }</code>) — <strong>ברירת המחדל בכל הארגון כבר דלוקה</strong>, שולחים רק כדי לשנות או לכבות. ליד שכבר "נסגר" / "לא רלוונטי" או כבר בשלב היעד לא יועבר. מקבל גם PUT ו-POST.',
          en: '<strong>Partial</strong> update of the quote settings: only what you send changes (promotions, attached PDFs and the catalog stored in the same document are not touched). Strict validation - an unknown field, a lead stage id that does not exist, a bad color or an oversized logo is rejected with 400 and nothing is saved. Logo: a public https URL of a PNG / JPEG / GIF / WEBP image (max 400 KB) or an empty string to remove it. Automation: <code>autoMarkSentOnSend</code> and <code>stageMoveLead</code> (for example <code>{ "sent": { "enabled": true, "stageId": "quote_sent" } }</code>) - <strong>the default is already ON in every organization</strong>; send them only to change or switch them off. A lead that is already won / lost or already in the target stage is not moved. PUT and POST are also accepted.',
        },
        params: [
          { name: 'logo', in: 'body', type: 'string', required: false, desc: { he: 'כתובת https של תמונה ציבורית (PNG/JPEG/GIF/WEBP, עד 400KB), או "" להסרה.', en: 'https URL of a public image (PNG/JPEG/GIF/WEBP, max 400 KB), or "" to remove.' } },
          { name: 'companyName', in: 'body', type: 'string', required: false, desc: { he: 'שם החברה על ההצעה (למשל "חברה בע"מ").', en: 'Company name printed on the quote.' } },
          { name: 'taxId', in: 'body', type: 'string', required: false, desc: { he: 'ח.פ / עוסק מורשה.', en: 'Company tax / VAT id.' } },
          { name: 'companyAddress / companyPhone / companyEmail', in: 'body', type: 'string', required: false, desc: { he: 'פרטי החברה בכותרת ההצעה.', en: 'Company details in the quote header.' } },
          { name: 'primaryColor', in: 'body', type: 'string', required: false, desc: { he: 'צבע ראשי #rrggbb.', en: 'Accent color #rrggbb.' } },
          { name: 'sections', in: 'body', type: 'object', required: false, desc: { he: 'מה מוצג בהצעה: notes / terms / shipping / bankDetails / signatureLine / salesperson (איש מכירות). לכל אחד { enabled?, showByDefault? } — enabled = הסעיף קיים בעורך, showByDefault = דלוק בהצעה חדשה.', en: 'What a quote shows: notes / terms / shipping / bankDetails / signatureLine / salesperson. Each { enabled?, showByDefault? } - enabled = the section exists in the editor, showByDefault = on for a new quote.' } },
          { name: 'autoMarkSentOnSend', in: 'body', type: 'boolean', required: false, desc: { he: 'הצעה בטיוטה שנשלחה עוברת לשלב "נשלחה". ברירת מחדל true בכל הארגונים.', en: 'A sent draft quote moves to the "sent" stage. Default true in every organization.' } },
          { name: 'stageMoveLead', in: 'body', type: 'object', required: false, desc: { he: 'לפי מזהה שלב הצעה (sent, accepted, awaiting_payment, paid, rejected, expired…): { enabled, stageId } — כשההצעה מגיעה לשלב, הליד המשויך עובר לשלב הליד stageId. ברירת מחדל ל-sent: שלב "נשלחה הצעת מחיר" (quote_sent).', en: 'By quote stage id (sent, accepted, awaiting_payment, paid, rejected, expired…): { enabled, stageId } - when a quote reaches the stage its linked lead moves to the lead stage stageId. Default for sent: the "quote sent" lead stage (quote_sent).' } },
          { name: 'quotePrefix / nextQuoteNumber', in: 'body', type: 'string / int', required: false, desc: { he: 'מספור: קידומת כולל מפריד ("Q-") ומונה ההצעה הבאה.', en: 'Numbering: the prefix including its separator ("Q-") and the next quote counter.' } },
          { name: 'defaultTax / defaultCurrency / defaultTerms / defaultNotes / footerText', in: 'body', type: 'mixed', required: false, desc: { he: 'ברירות מחדל להצעה חדשה.', en: 'Defaults of a new quote.' } },
          { name: 'autoMoveLeadOnSignature / autoMoveLeadOnApproved / autoMoveLeadOnPaid (+ StageId)', in: 'body', type: 'boolean / string', required: false, desc: { he: 'העברת ליד בשליחה לחתימה / באישור לקוח / בתשלום (שולם: ברירת מחדל דלוק → "הצטרף").', en: 'Lead move when sent for signature / approved by the customer / paid (paid: default ON -> the won stage).' } },
        ],
        request: `{
  "companyName": "חברה בע\\"מ",
  "taxId": "515000000",
  "logo": "https://example.com/logo.png",
  "sections": { "salesperson": { "enabled": true, "showByDefault": true } },
  "autoMarkSentOnSend": true,
  "stageMoveLead": { "sent": { "enabled": true, "stageId": "quote_sent" } }
}`,
        curl: curl('PATCH', '/quotes/settings', `{ "sections": { "salesperson": { "enabled": true, "showByDefault": true } } }`),
        response: `{ "success": true, "message": "Quote settings updated", "data": { "changed": [ "sections" ], "warnings": [], "settings": { "saved": true, "settings": { ... }, "automation": { ... }, "quoteStages": [ ... ], "leadStages": [ ... ] } } }`,
        examples: [
          {
            label: { he: 'שלב ליד שלא קיים — 400', en: 'Unknown lead stage - 400' },
            code: `{ "success": false, "error": "invalid_field", "message": "'nope' is not a lead stage of this organization. Valid ids: new, quote_sent, won, lost (GET quotes/settings → leadStages).", "data": { "field": "moveLead(sent).stageId" } }`,
          },
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_update_quote_settings({ sections: { salesperson: { enabled: true, showByDefault: true } }, stageMoveLead: { sent: { enabled: true, stageId: "quote_sent" } } })` },
        ],
      },
    ],
  },
  {
    id: 'invoices',
    title: { he: 'חשבוניות', en: 'Invoices' },
    description: { he: 'יצירה, הצגה, שליפה, עדכון והפקה (issue) של חשבוניות, והגדרות החשבוניות של הארגון (מסמך, מספור, אוטומציה).', en: 'Create, list, fetch, update and issue invoices, and the organization\'s invoice settings (document, numbering, automation).' },
    endpoints: [
      {
        method: 'GET', path: '/invoices', scope: 'invoices:read',
        summary: { he: 'הצגת חשבוניות (עם עימוד וסינון סטטוס/סוג).', en: 'List invoices (paginated + status/type filters).' },
        params: [
          { name: 'pageNumber', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 1.', en: 'Default 1.' } },
          { name: 'pageSize', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 50.', en: 'Default 50.' } },
          { name: 'status', in: 'query', type: 'string', required: false, desc: { he: 'draft/issued…', en: 'draft/issued…' } },
          { name: 'type', in: 'query', type: 'string', required: false, desc: { he: 'tax_invoice/receipt…', en: 'tax_invoice/receipt…' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/invoices?pageSize=50" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "total": 20, "items": [ { "id": "?", "documentNumber": "?", "total": 1755 } ] } }`,
      },
      {
        method: 'GET', path: '/invoices/{invoiceId}', scope: 'invoices:read',
        summary: { he: 'שליפת חשבונית בודדת.', en: 'Fetch a single invoice.' },
        params: [{ name: 'invoiceId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה החשבונית.', en: 'Invoice id.' } }],
        request: null,
        curl: `curl "${API_BASE}/invoices/INVOICE_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "INVOICE_ID", "status": "draft", "total": 1755 } }`,
      },
      {
        method: 'POST', path: '/invoices', scope: 'invoices:write',
        summary: { he: 'יצירת טיוטת חשבונית. הגוף = שדות החשבונית (או תחת invoiceData).', en: 'Create an invoice draft. Body = invoice fields (or under invoiceData).' },
        params: [
          { name: 'type', in: 'body', type: 'string', required: false, desc: { he: 'tax_invoice / receipt / combined…', en: 'tax_invoice / receipt / combined…' } },
          { name: 'contactPhone', in: 'body', type: 'string', required: false, desc: { he: 'טלפון הלקוח.', en: 'Customer phone.' } },
          { name: 'items', in: 'body', type: 'object[]', required: false, desc: { he: 'שורות פריטים.', en: 'Line items.' } },
          { name: 'total', in: 'body', type: 'number', required: false, desc: { he: 'סה"כ.', en: 'Total.' } },
        ],
        request: `{
  "type": "tax_invoice",
  "contactPhone": "972501234567",
  "items": [ { "name": "שירות", "quantity": 1, "price": 1500 } ],
  "vatRate": 17,
  "total": 1755
}`,
        curl: curl('POST', '/invoices', `{ "type": "tax_invoice", "total": 1755 }`),
        response: `{ "success": true, "message": "Invoice created", "data": { "id": "?" } }`,
      },
      {
        method: 'PATCH', path: '/invoices/{invoiceId}', scope: 'invoices:write',
        summary: { he: 'עדכון חשבונית (חסום לאחר הפקה/נעילה). מקבל גם POST.', en: 'Update an invoice (blocked once issued/locked). POST also accepted.' },
        params: [{ name: 'invoiceId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה החשבונית.', en: 'Invoice id.' } }],
        request: `{ "notes": "תודה!" }`,
        curl: curl('PATCH', '/invoices/INVOICE_ID', `{ "notes": "Thanks!" }`),
        response: `{ "success": true, "message": "Invoice updated" }`,
      },
      {
        method: 'POST', path: '/invoices/{invoiceId}/issue', scope: 'invoices:write',
        summary: { he: 'הפקת חשבונית — נועלת אותה ומקצה את מספר המסמך הרשמי.', en: 'Issue an invoice — locks it and assigns the official document number.' },
        params: [{ name: 'invoiceId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה החשבונית.', en: 'Invoice id.' } }],
        request: null,
        curl: curl('POST', '/invoices/INVOICE_ID/issue', null),
        response: `{ "success": true, "message": "Invoice issued", "data": { "documentNumber": "2026-0001" } }`,
      },
      {
        method: 'GET', path: '/invoices/settings', scope: 'invoices:read',
        summary: {
          he: 'כל הגדרות החשבוניות של הארגון (הגדרות &gt; חשבוניות): <strong>מסמך</strong> (שם עסק, ח.פ, כתובת, לוגו, צבע, תבנית, חתימה, כותרת תחתונה, פרטי בנק, מע"מ, תנאים והערות ברירת מחדל), <strong>מספור</strong> לכל סוג מסמך (מה יהיה המספר הבא), <strong>עותקים פנימיים</strong>, רואה חשבון ודוח חודשי — יחד עם <strong>מוכנות</strong> (<code>readiness</code>: האם אפשר להפיק, חיבור לרשות המסים, אזהרות) ו<strong>האוטומציה האפקטיבית</strong> (<code>automation</code>: מה קורה בהפקה, אילו מקורות מפיקים מסמכים אוטומטית, מה פועל ומה רק נשמר). שדות הקריאה הישנים נשמרו. סף מספר ההקצאה קבוע בחוק ומחושב ע"י המערכת.',
          en: 'All the invoice settings of the organization (Settings &gt; Invoices): the <strong>document</strong> (business name, tax id, address, logo, color, template, signature, footer, bank details, VAT, default terms / notes), <strong>numbering</strong> per document type (what the next number will be), <strong>internal copies</strong>, accountant and monthly report - together with <strong>readiness</strong> (<code>readiness</code>: can it issue, Tax Authority connection, warnings) and the <strong>effective automation</strong> (<code>automation</code>: what happens on issue, which sources issue documents automatically, what is active and what is only stored). The older read fields are kept. The allocation-number threshold is fixed by law and computed by the system.',
        },
        params: [
          { name: 'includeImages', in: 'query', type: 'boolean', required: false, desc: { he: 'true = להחזיר גם את הלוגו והחתימה עצמם (data URL, עשויים להיות גדולים). ברירת מחדל false.', en: 'true = also return the logo and the signature images themselves (data URLs, can be large). Default false.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/invoices/settings" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "saved": true,
    "businessDetailsConfigured": true, "companyName": "חברה בע\\"מ", "taxId": "515000000", "vatRate": 18,
    "allocationThreshold": 5000, "taxAuthorityConnected": true,
    "nextDocumentNumbers": { "tax_invoice": "INV-00057", "receipt": "REC-00008", "...": "..." },
    "settings": { "template": "classic", "primaryColor": "#2e6155", "logoSet": true, "signatureSet": false, "showSignature": true, "orgContactEmail": "boss@acme.co", "docCopyEmails": [], "monthlyReportEnabled": false, "...": "..." },
    "numbering": { "docTypes": [ { "docType": "tax_invoice", "prefix": "INV", "digits": 5, "next": 57, "nextNumber": "INV-00057", "source": "saved" }, "..." ] },
    "readiness": { "canIssueDocuments": true, "canIssueAllocationRequiredDocuments": true, "blocking": [], "recommended": [], "warnings": [] },
    "automation": { "internalCopies": { "enabled": true, "recipients": [ "boss@acme.co" ] }, "autoIssueSources": { "fromQuoteStage": { "stages": [ { "quoteStageId": "paid", "docType": "combined", "enabled": true, "source": "default" } ] }, "...": "..." }, "monthlyReport": { "...": "..." }, "crmLinks": [ "..." ] }
  }
}`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_invoice_settings({})` },
        ],
      },
      {
        method: 'PATCH', path: '/invoices/settings', scope: 'invoices:write',
        summary: {
          he: 'עדכון <strong>חלקי</strong> של הגדרות החשבוניות: רק מה ששלחתם משתנה, כל שאר השדות במסמך נשארים. בדיקת תקינות קפדנית — שדה לא מוכר, מייל/צבע/תבנית שגויים או לוגו גדול מדי נדחים עם 400 ושום דבר לא נשמר. לוגו וחתימה: כתובת https ציבורית של תמונה (PNG / JPEG / GIF / WEBP, עד 400KB) או data URL, או מחרוזת ריקה להסרה. מספור: <code>counters</code> לפי סוג מסמך ({ prefix?, digits?, next? }); <strong>הורדת המספר הבא</strong> (שימוש חוזר במספרים) נדחית אלא אם נשלח <code>confirmLowerNumbering: true</code>. לא ניתן לשנות: החיבור לרשות המסים, סף מספר ההקצאה (קבוע בחוק) והקטלוג. מקבל גם PUT ו-POST.',
          en: '<strong>Partial</strong> update of the invoice settings: only what you send changes, every other field of the document stays. Strict validation - an unknown field, a bad e-mail / color / template or an oversized logo is rejected with 400 and nothing is saved. Logo and signature: a public https image URL (PNG / JPEG / GIF / WEBP, max 400 KB) or a data URL, or an empty string to remove. Numbering: <code>counters</code> per document type ({ prefix?, digits?, next? }); <strong>lowering the next number</strong> (re-using numbers) is rejected unless <code>confirmLowerNumbering: true</code> is sent. Not editable: the Tax Authority connection, the allocation threshold (fixed by law) and the catalog. PUT and POST are also accepted.',
        },
        params: [
          { name: 'companyName / taxId / companyAddress / companyPhone / companyEmail', in: 'body', type: 'string', required: false, desc: { he: 'פרטי העסק המודפסים על המסמך.', en: 'Business details printed on the document.' } },
          { name: 'logo / signature', in: 'body', type: 'string', required: false, desc: { he: 'כתובת https של תמונה ציבורית או data URL (עד 400KB), או "" להסרה.', en: 'Public https image URL or a data URL (max 400 KB), or "" to remove.' } },
          { name: 'template / primaryColor / slogan / signatureName / showSignature / footerText', in: 'body', type: 'mixed', required: false, desc: { he: 'עיצוב המסמך. template: classic | modern | minimal.', en: 'Document design. template: classic | modern | minimal.' } },
          { name: 'bankName / bankBranch / bankAccount / bankAccountHolder', in: 'body', type: 'string', required: false, desc: { he: 'פרטי בנק להעברה.', en: 'Bank transfer details.' } },
          { name: 'vatRate / defaultTerms / defaultNotes', in: 'body', type: 'number / string', required: false, desc: { he: 'מע"מ (0-100) ותנאים/הערות ברירת מחדל.', en: 'VAT (0-100) and default terms / notes.' } },
          { name: 'counters', in: 'body', type: 'object', required: false, desc: { he: 'מספור לפי סוג מסמך: { "tax_invoice": { "prefix": "INV", "digits": 5, "next": 120 } }. קידומת 1-6 תווים A-Z/0-9, ספרות 1-8.', en: 'Numbering per document type: { "tax_invoice": { "prefix": "INV", "digits": 5, "next": 120 } }. Prefix 1-6 chars A-Z/0-9, digits 1-8.' } },
          { name: 'confirmLowerNumbering', in: 'body', type: 'boolean', required: false, desc: { he: 'נדרש כדי להוריד מספר הבא של מסמך (שימוש חוזר במספרים).', en: 'Required to lower a next document number (re-using numbers).' } },
          { name: 'orgContactName / orgContactEmail / docCopyEmails', in: 'body', type: 'string / string[]', required: false, desc: { he: 'נמענים שמקבלים עותק פנימי של כל מסמך (הלקוח לא רואה אותם).', en: 'Recipients of an internal copy of every document (the customer never sees them).' } },
          { name: 'accountantName / accountantEmail', in: 'body', type: 'string', required: false, desc: { he: 'רואה החשבון (מקבל את הדוח החודשי).', en: 'The accountant (receives the monthly report).' } },
          { name: 'monthlyReportEnabled / monthlyReportDocTypes / monthlyReportExtraEmails', in: 'body', type: 'boolean / string[]', required: false, desc: { he: 'הדוח החודשי האוטומטי (נשלח ב-26 לחודש).', en: 'The automatic monthly report (sent on the 26th).' } },
        ],
        request: `{
  "companyName": "חברה בע\\"מ",
  "taxId": "515000000",
  "logo": "https://example.com/logo.png",
  "template": "modern",
  "counters": { "credit_invoice": { "prefix": "CRI", "digits": 5, "next": 1 } },
  "docCopyEmails": [ "books@example.com" ]
}`,
        curl: curl('PATCH', '/invoices/settings', `{ "template": "modern", "docCopyEmails": ["books@example.com"] }`),
        response: `{ "success": true, "message": "Invoice settings updated", "data": { "changed": [ "docCopyEmails", "template" ], "warnings": [], "settings": { "saved": true, "settings": { ... }, "numbering": { ... }, "readiness": { ... }, "automation": { ... } } } }`,
        examples: [
          {
            label: { he: 'הורדת מספר ללא אישור — 400', en: 'Lowering a number without confirmation - 400' },
            code: `{ "success": false, "error": "invalid_field", "message": "Lowering the next tax_invoice number from 57 to 10 would re-use numbers that were already issued - Israeli tax documents must be numbered sequentially without repeats. If you are sure ..., send confirmLowerNumbering=true as well.", "data": { "field": "counters.tax_invoice.next" } }`,
          },
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_update_invoice_settings({ template: "modern", docCopyEmails: ["books@example.com"], counters: { credit_invoice: { prefix: "CRI", digits: 5, next: 1 } } })` },
        ],
      },
    ],
  },
  {
    id: 'orders',
    title: { he: 'הזמנות', en: 'Orders' },
    description: { he: 'יצירה, הצגה, שליפה ועדכון של הזמנות חנות.', en: 'Create, list, fetch and update store orders.' },
    endpoints: [
      {
        method: 'GET', path: '/orders', scope: 'orders:read',
        summary: { he: 'הצגת הזמנות (סינון לפי סטטוס/חנות/טווח תאריכים).', en: 'List orders (filter by status/store/date range).' },
        params: [
          { name: 'status', in: 'query', type: 'string', required: false, desc: { he: 'סטטוס.', en: 'Status.' } },
          { name: 'storeId', in: 'query', type: 'string', required: false, desc: { he: 'מזהה החנות.', en: 'Store id.' } },
          { name: 'dateFrom', in: 'query', type: 'string', required: false, desc: { he: 'מתאריך.', en: 'From date.' } },
          { name: 'dateTo', in: 'query', type: 'string', required: false, desc: { he: 'עד תאריך.', en: 'To date.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/orders?status=new" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 4, "items": [ { "id": "?", "orderNumber": "1001", "total": 299 } ] } }`,
      },
      {
        method: 'GET', path: '/orders/{orderId}', scope: 'orders:read',
        summary: { he: 'שליפת הזמנה בודדת.', en: 'Fetch a single order.' },
        params: [{ name: 'orderId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה ההזמנה.', en: 'Order id.' } }],
        request: null,
        curl: `curl "${API_BASE}/orders/ORDER_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "ORDER_ID", "status": "new", "items": [ ? ] } }`,
      },
      {
        method: 'POST', path: '/orders', scope: 'orders:write',
        summary: { he: 'יצירת הזמנה. הגוף = שדות ההזמנה.', en: 'Create an order. Body = order fields.' },
        params: [
          { name: 'customerName', in: 'body', type: 'string', required: false, desc: { he: 'שם הלקוח.', en: 'Customer name.' } },
          { name: 'customerPhone', in: 'body', type: 'string', required: false, desc: { he: 'טלפון הלקוח.', en: 'Customer phone.' } },
          { name: 'items', in: 'body', type: 'object[]', required: false, desc: { he: 'פריטים.', en: 'Items.' } },
          { name: 'total', in: 'body', type: 'number', required: false, desc: { he: 'סה"כ.', en: 'Total.' } },
        ],
        request: `{
  "customerName": "דנה",
  "customerPhone": "972501234567",
  "items": [ { "name": "חולצה", "quantity": 2, "price": 99 } ],
  "total": 198,
  "status": "new"
}`,
        curl: curl('POST', '/orders', `{ "customerPhone": "972501234567", "total": 198 }`),
        response: `{ "success": true, "message": "Order created", "data": { "orderId": "?" } }`,
      },
      {
        method: 'PATCH', path: '/orders/{orderId}', scope: 'orders:write',
        summary: { he: 'עדכון הזמנה (merge). מקבל גם POST.', en: 'Update an order (merge). POST also accepted.' },
        params: [{ name: 'orderId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה ההזמנה.', en: 'Order id.' } }],
        request: `{ "status": "shipped", "trackingNumber": "IL123" }`,
        curl: curl('PATCH', '/orders/ORDER_ID', `{ "status": "shipped" }`),
        response: `{ "success": true, "message": "Order updated" }`,
      },
    ],
  },
  {
    id: 'signatures',
    title: { he: 'חתימה אלקטרונית', en: 'E-Signature' },
    description: { he: 'מסמכי חתימה ותוצאות החתימה שלהם, שליפת קישורי חתימה, ויצירת בקשת חתימה מתבנית מסמך עם שליחה אוטומטית בוואטסאפ.', en: 'Signature documents and their signing results, fetching signing links, and creating a signature request from a document template with automatic WhatsApp delivery.' },
    endpoints: [
      {
        method: 'GET', path: '/signatures', scope: 'signatures:read',
        summary: { he: 'הצגת מסמכי חתימה (החדשים ראשונים).', en: 'List signature documents (newest first).' },
        params: [{ name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 100.', en: 'Default 100.' } }],
        request: null,
        curl: `curl "${API_BASE}/signatures?limit=100" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 12, "items": [ { "id": "?", "documentName": "?", "status": "?" } ] } }`,
      },
      {
        method: 'GET', path: '/signatures/{documentId}', scope: 'signatures:read',
        summary: { he: 'מסמך חתימה בודד כולל תוצאות החתימה (Signatures).', en: 'A single signature document incl. signing results (Signatures).' },
        params: [{ name: 'documentId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המסמך.', en: 'Document id.' } }],
        request: null,
        curl: `curl "${API_BASE}/signatures/DOC_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "DOC_ID", "Signatures": [ { "signerName": "?", "signedAt": "?" } ] } }`,
      },
      {
        method: 'GET', path: '/signatures/{documentId}/link', scope: 'signatures:read',
        summary: { he: 'קישור/י החתימה להפצה לחותמים (קישור אחד לכל חותם).', en: 'The signing link(s) to distribute to signers (one link per signer).' },
        params: [{ name: 'documentId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה מסמך החתימה.', en: 'Signature document id.' } }],
        request: null,
        curl: `curl "${API_BASE}/signatures/DOC_ID/link" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "documentId": "DOC_ID", "fillOnly": false, "url": "https://gambot.co.il/ORG/esignature/DOC_ID/sign/TOKEN?lang=he", "signers": [ { "name": "דנה", "role": "signer1", "url": "https://gambot.co.il/ORG/esignature/DOC_ID/sign/TOKEN?lang=he" } ] } }`,
        notes: { he: 'קישורי החתימה קיימים לאחר שבקשת החתימה נשלחה. אם למסמך אין עדיין טוקן — מוחזרת שגיאת no_link.', en: 'Signing links exist once the signature request has been sent. If the document has no token yet, a no_link error is returned.' },
      },
      {
        method: 'POST', path: '/signatures', scope: 'signatures:write',
        summary: { he: 'יצירת בקשת חתימה דיגיטלית מתבנית מסמך ושליחת קישור חתימה אישי לכל חותם בוואטסאפ.', en: 'Create a digital signature request from a document template and send each signer their personal signing link over WhatsApp.' },
        params: [
          { name: 'templateId', in: 'body', type: 'string', required: true, desc: { he: 'מזהה תבנית מסמך (GET /documents).', en: 'Document template id (GET /documents).' } },
          { name: 'signers', in: 'body', type: 'array', required: false, desc: { he: 'חותמים: [{ name, phone, email, role }]. לחלופין contactPhone/contactName/contactEmail לחותם יחיד.', en: 'Signers: [{ name, phone, email, role }]. Or contactPhone/contactName/contactEmail for one signer.' } },
          { name: 'leadId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה ליד — מילוי מראש.', en: 'Lead id — pre-fill.' } },
          { name: 'variables', in: 'body', type: 'object', required: false, desc: { he: 'ערכים ידניים למשתני התבנית.', en: 'Manual template variable values.' } },
          { name: 'expiresInDays', in: 'body', type: 'int', required: false, desc: { he: 'תוקף בימים (ברירת מחדל 30).', en: 'Validity in days (default 30).' } },
          { name: 'sequential', in: 'body', type: 'bool', required: false, desc: { he: 'חתימה לפי סדר.', en: 'Sign in order.' } },
          { name: 'send', in: 'body', type: 'bool', required: false, desc: { he: 'ברירת מחדל true. false = יצירה בלבד והחזרת הקישורים.', en: 'Default true. false = create only and return the links.' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'טקסט מותאם (הקישור יתווסף אחריו).', en: 'Custom text (the link is appended).' } },
        ],
        request: `{ "templateId": "TEMPLATE_ID", "signers": [ { "name": "דנה כהן", "phone": "+972501234567" } ] }`,
        curl: curl('POST', '/signatures', { templateId: 'TEMPLATE_ID', signers: [{ name: 'דנה כהן', phone: '+972501234567' }] }),
        response: `{ "success": true, "data": { "documentId": "DOC_ID", "signers": [ { "name": "דנה כהן", "role": "signer1", "url": "https://gambot.co.il/ORG/esignature/DOC_ID/sign/TOKEN?lang=he", "delivery": { "channel": "whatsapp", "sent": true, "messageId": "wamid..." } } ] } }`,
        notes: { he: 'הודעת טקסט חופשי דורשת חלון שיחה פתוח של 24 שעות. אם סגור — delivery.sent=false עם requiresTemplate=true והקישור מוחזר לשליחה בתבנית מאושרת. נספרת כקרדיט API אחד על כל קישור שנשלח. מעקב: GET /signatures/{documentId}.', en: 'Free-text needs an open 24-hour window. If closed, delivery.sent=false with requiresTemplate=true and the url is returned for an approved template. One API credit per delivered link. Track with GET /signatures/{documentId}.' },
      },
      {
        method: 'POST', path: '/signatures/{documentId}/send', scope: 'signatures:write',
        summary: { he: 'שליחה (או שליחה חוזרת) של קישור החתימה של מסמך קיים בוואטסאפ.', en: 'Send (or re-send) the signing link of an existing signature document over WhatsApp.' },
        params: [
          { name: 'documentId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה מסמך החתימה.', en: 'Signature document id.' } },
          { name: 'signerRole', in: 'body', type: 'string', required: false, desc: { he: 'חותם ספציפי (ברירת מחדל: כל מי שטרם חתם).', en: 'A specific signer (default: everyone who has not signed).' } },
          { name: 'phone', in: 'body', type: 'string', required: false, desc: { he: 'שליחה למספר אחר.', en: 'Send to a different number.' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'טקסט מותאם.', en: 'Custom text.' } },
        ],
        request: `{ "signerRole": "signer1" }`,
        curl: curl('POST', '/signatures/DOC_ID/send', { signerRole: 'signer1' }),
        response: `{ "success": true, "data": { "documentId": "DOC_ID", "signers": [ { "name": "דנה כהן", "role": "signer1", "url": "https://gambot.co.il/ORG/esignature/DOC_ID/sign/TOKEN?lang=he", "delivery": { "channel": "whatsapp", "sent": true } } ] } }`,
      },
    ],
  },
  {
    id: 'forms',
    title: { he: 'טפסים', en: 'Web Forms' },
    description: { he: 'הגדרות טפסים, הגשות (תוצאות) והקישור הציבורי להפצה. יצירת טפסים מתבצעת בממשק Gambot.', en: 'Form definitions, submissions (results) and the public link to distribute. Form creation is done in the Gambot UI.' },
    endpoints: [
      {
        method: 'GET', path: '/forms', scope: 'forms:read',
        summary: { he: 'הצגת טפסי ווב.', en: 'List web forms.' },
        params: [{ name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 200.', en: 'Default 200.' } }],
        request: null,
        curl: `curl "${API_BASE}/forms" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 3, "items": [ { "id": "?", "title": "טופס יצירת קשר" } ] } }`,
      },
      {
        method: 'GET', path: '/forms/{formId}', scope: 'forms:read',
        summary: { he: 'הגדרת טופס בודד.', en: 'A single form definition.' },
        params: [{ name: 'formId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הטופס.', en: 'Form id.' } }],
        request: null,
        curl: `curl "${API_BASE}/forms/FORM_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "FORM_ID", "title": "?", "fields": [ ? ] } }`,
      },
      {
        method: 'GET', path: '/forms/{formId}/link', scope: 'forms:read',
        summary: { he: 'הקישור הציבורי הקבוע של הטופס — להפצה ללקוחות (WhatsApp/אימייל/SMS/QR).', en: 'The stable public link for the form — to distribute to customers (WhatsApp/email/SMS/QR).' },
        params: [{ name: 'formId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הטופס.', en: 'Form id.' } }],
        request: null,
        curl: `curl "${API_BASE}/forms/FORM_ID/link" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "formId": "FORM_ID", "slug": "יצירת-קשר", "url": "https://gambot.co.il/forms/ORG/יצירת-קשר" } }`,
        notes: { he: 'קישור קבוע לשימוש חוזר — כל הגשה נכנסת להגשות של הטופס.', en: 'A stable, reusable link — every submission lands in the form\'s submissions.' },
      },
      {
        method: 'POST', path: '/forms/{formId}/send', scope: 'forms:write',
        summary: { he: 'שליחת הקישור הציבורי של טופס ווב לנמען בוואטסאפ.', en: 'Send the public link of a web form to a recipient over WhatsApp.' },
        params: [
          { name: 'formId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הטופס.', en: 'Form id.' } },
          { name: 'to', in: 'body', type: 'string', required: true, desc: { he: 'טלפון הנמען (E.164).', en: 'Recipient phone (E.164).' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'טקסט מותאם (הקישור יתווסף אחריו).', en: 'Custom text (the link is appended).' } },
          { name: 'from', in: 'body', type: 'string', required: false, desc: { he: 'מספר שולח (בארגון מרובה מספרים).', en: 'Sender number (multi-number orgs).' } },
        ],
        request: `{ "to": "+972501234567" }`,
        curl: curl('POST', '/forms/FORM_ID/send', { to: '+972501234567' }),
        response: `{ "success": true, "data": { "formId": "FORM_ID", "url": "https://gambot.co.il/forms/ORG/slug", "delivery": { "channel": "whatsapp", "sent": true, "messageId": "wamid..." } } }`,
        notes: { he: 'נדרש חלון שיחה פתוח של 24 שעות; אחרת delivery.sent=false והקישור מוחזר. קרדיט API אחד לכל קישור שנשלח.', en: 'Needs an open 24-hour window; otherwise delivery.sent=false and the url is returned. One API credit per delivered link.' },
      },
      {
        method: 'GET', path: '/forms/{formId}/submissions', scope: 'forms:read',
        summary: { he: 'הגשות (תוצאות) של טופס.', en: 'Submissions (results) for a form.' },
        params: [
          { name: 'formId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הטופס.', en: 'Form id.' } },
          { name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 500.', en: 'Default 500.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/forms/FORM_ID/submissions" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 40, "items": [ { "id": "?", "data": { ? } } ] } }`,
      },
    ],
  },
  {
    id: 'documents',
    title: { he: 'תבניות מסמכים', en: 'Document Templates' },
    description: { he: 'תבניות מסמכים, הגשות מילוי (תוצאות), ויצירת קישור מילוי להפצה ללקוח.', en: 'Document templates, fill submissions (results), and generating a distributable fill link for a customer.' },
    endpoints: [
      {
        method: 'GET', path: '/documents', scope: 'documents:read',
        summary: { he: 'הצגת תבניות מסמכים.', en: 'List document templates.' },
        params: [{ name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 200.', en: 'Default 200.' } }],
        request: null,
        curl: `curl "${API_BASE}/documents" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 5, "items": [ { "id": "?", "name": "חוזה" } ] } }`,
      },
      {
        method: 'GET', path: '/documents/{templateId}', scope: 'documents:read',
        summary: { he: 'תבנית מסמך בודדת.', en: 'A single document template.' },
        params: [{ name: 'templateId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התבנית.', en: 'Template id.' } }],
        request: null,
        curl: `curl "${API_BASE}/documents/TEMPLATE_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "TEMPLATE_ID", "name": "?" } }`,
      },
      {
        method: 'GET', path: '/documents/{templateId}/submissions', scope: 'documents:read',
        summary: { he: 'הגשות מילוי שנוצרו מהתבנית (fill-only).', en: 'Fill submissions generated from the template (fill-only).' },
        params: [
          { name: 'templateId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התבנית.', en: 'Template id.' } },
          { name: 'limit', in: 'query', type: 'int', required: false, desc: { he: 'ברירת מחדל 500.', en: 'Default 500.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/documents/TEMPLATE_ID/submissions" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 7, "items": [ { "id": "?", "Signatures": [ ? ] } ] } }`,
      },
      {
        method: 'POST', path: '/documents/{templateId}/link', scope: 'documents:read',
        summary: { he: 'יצירת קישור מילוי להפצה ללקוח מתבנית מסמך.', en: 'Generate a distributable fill link for a customer from a document template.' },
        params: [
          { name: 'templateId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התבנית.', en: 'Template id.' } },
          { name: 'contactPhone', in: 'body', type: 'string', required: false, desc: { he: 'טלפון איש הקשר — למילוי מראש של משתני התבנית.', en: 'Contact phone — to pre-fill template variables.' } },
          { name: 'leadId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה ליד — למילוי מראש של המשתנים.', en: 'Lead id — to pre-fill variables.' } },
          { name: 'documentName', in: 'body', type: 'string', required: false, desc: { he: 'שם למסמך שנוצר (ברירת מחדל: שם התבנית).', en: 'Name for the created document (default: template name).' } },
          { name: 'language', in: 'body', type: 'string', required: false, desc: { he: 'שפה (he/en/…). ברירת מחדל he.', en: 'Language (he/en/…). Default he.' } },
          { name: 'expiresInDays', in: 'body', type: 'int', required: false, desc: { he: 'תוקף הקישור בימים (ברירת מחדל 30).', en: 'Link validity in days (default 30).' } },
          { name: 'variables', in: 'body', type: 'object', required: false, desc: { he: 'ערכים ידניים למשתני התבנית: { "key": "value" }.', en: 'Manual values for template variables: { "key": "value" }.' } },
        ],
        request: `{
  "contactPhone": "+972501234567",
  "documentName": "חוזה שירות - דנה כהן",
  "language": "he",
  "variables": { "amount": "1,200 ₪", "startDate": "01/07/2026" }
}`,
        curl: curl('POST', '/documents/TEMPLATE_ID/link', { contactPhone: '+972501234567', documentName: 'חוזה שירות', variables: { amount: '1,200 ₪' } }),
        response: `{ "success": true, "message": "Distributable fill link created from the template.", "data": { "url": "https://gambot.co.il/ORG/form/NEW_DOC_ID/TOKEN?lang=he", "documentId": "NEW_DOC_ID", "templateId": "TEMPLATE_ID" } }`,
        notes: { he: 'לתבנית מסמך אין קישור סטטי יחיד — כל לקוח ממלא עותק משלו, ולכן קריאה זו יוצרת מופע מילוי חדש ומחזירה את כתובת ה-/form/ שלו. זהו POST כי הוא יוצר מסמך.', en: 'A document template has no single static link — each customer fills their own copy, so this call creates a new fill instance and returns its /form/ URL. It is a POST because it creates a document.' },
      },
      {
        method: 'POST', path: '/documents/{templateId}/send', scope: 'documents:write',
        summary: { he: 'יצירת קישור מילוי אישי מתבנית מסמך ושליחתו בוואטסאפ ללקוח.', en: 'Create a personal fill link from a document template and send it to the customer over WhatsApp.' },
        params: [
          { name: 'templateId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה התבנית.', en: 'Template id.' } },
          { name: 'contactPhone', in: 'body', type: 'string', required: true, desc: { he: 'טלפון הנמען (E.164).', en: 'Recipient phone (E.164).' } },
          { name: 'leadId', in: 'body', type: 'string', required: false, desc: { he: 'מזהה ליד — מילוי מראש.', en: 'Lead id — pre-fill.' } },
          { name: 'variables', in: 'body', type: 'object', required: false, desc: { he: 'ערכים ידניים למשתני התבנית.', en: 'Manual template variable values.' } },
          { name: 'message', in: 'body', type: 'string', required: false, desc: { he: 'טקסט מותאם (הקישור יתווסף אחריו).', en: 'Custom text (the link is appended).' } },
          { name: 'from', in: 'body', type: 'string', required: false, desc: { he: 'מספר שולח (בארגון מרובה מספרים).', en: 'Sender number (multi-number orgs).' } },
        ],
        request: `{ "contactPhone": "+972501234567", "variables": { "amount": "1,200 ₪" } }`,
        curl: curl('POST', '/documents/TEMPLATE_ID/send', { contactPhone: '+972501234567' }),
        response: `{ "success": true, "data": { "url": "https://gambot.co.il/ORG/form/DOC_ID/TOKEN?lang=he", "documentId": "DOC_ID", "delivery": { "channel": "whatsapp", "sent": true, "messageId": "wamid..." } } }`,
        notes: { he: 'הודעת טקסט חופשי דורשת חלון שיחה פתוח של 24 שעות. אם החלון סגור — delivery.sent=false עם requiresTemplate=true, והקישור (url) עדיין מוחזר לשליחה בתבנית מאושרת. נספרת כקרדיט API אחד על כל קישור שנשלח.', en: 'Free-text needs an open 24-hour conversation window. If closed, delivery.sent=false with requiresTemplate=true and the url is still returned so you can send it in an approved template. Counts as one API credit per delivered link.' },
      },
    ],
  },
  {
    id: 'users',
    title: { he: 'משתמשים', en: 'Users' },
    description: { he: 'ניהול משתמשי הארגון (חברי צוות) — הוספה, הצגה, שליפה, עדכון והשבתה.', en: 'Manage organization users (team members) — add, list, fetch, update and disable.' },
    endpoints: [
      {
        method: 'GET', path: '/users', scope: 'users:read',
        summary: { he: 'הצגת משתמשי הארגון (ללא בוטים מערכתיים).', en: 'List organization users (excluding system bots).' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/users" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 4, "items": [ { "uID": "?", "FullName": "?", "SecurityRole": "Admin" } ] } }`,
      },
      {
        method: 'GET', path: '/users/{userId}', scope: 'users:read',
        summary: { he: 'שליפת משתמש בודד.', en: 'Fetch a single user.' },
        params: [{ name: 'userId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המשתמש.', en: 'User id.' } }],
        request: null,
        curl: `curl "${API_BASE}/users/USER_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "uID": "USER_ID", "FullName": "?", "Status": "active" } }`,
      },
      {
        method: 'POST', path: '/users', scope: 'users:write',
        summary: { he: 'יצירה/הזמנה של משתמש — מקים את החשבון ושולח אימייל + WhatsApp.', en: 'Create/invite a user — provisions the account and sends email + WhatsApp.' },
        params: [
          { name: 'email', in: 'body', type: 'string', required: true, desc: { he: 'כתובת אימייל.', en: 'Email address.' } },
          { name: 'fullName', in: 'body', type: 'string', required: false, desc: { he: 'שם מלא (או firstName+lastName).', en: 'Full name (or firstName+lastName).' } },
          { name: 'phoneNumber', in: 'body', type: 'string', required: false, desc: { he: 'טלפון.', en: 'Phone.' } },
          { name: 'securityRole', in: 'body', type: 'string', required: false, desc: { he: 'Admin/StoreManager/StoreAgent/Chat/Basic/Custom.', en: 'Admin/StoreManager/StoreAgent/Chat/Basic/Custom.' } },
          { name: 'language', in: 'body', type: 'string', required: false, desc: { he: 'שפה.', en: 'Language.' } },
        ],
        request: `{
  "email": "agent@example.com",
  "fullName": "ישראל ישראלי",
  "phoneNumber": "972501234567",
  "securityRole": "StoreAgent"
}`,
        curl: curl('POST', '/users', `{ "email": "agent@example.com", "fullName": "Agent" }`),
        response: `{ "success": true, "message": "User created", "data": { "email": "agent@example.com" } }`,
      },
      {
        method: 'PATCH', path: '/users/{userId}', scope: 'users:write',
        summary: { he: 'עדכון משתמש — רק השדות שנשלחו. מקבל גם POST.', en: 'Update a user — only provided fields. POST also accepted.' },
        params: [
          { name: 'userId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המשתמש.', en: 'User id.' } },
          { name: 'securityRole', in: 'body', type: 'string', required: false, desc: { he: 'תפקיד אבטחה.', en: 'Security role.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active/inactive.', en: 'active/inactive.' } },
        ],
        request: `{ "securityRole": "StoreManager" }`,
        curl: curl('PATCH', '/users/USER_ID', `{ "securityRole": "StoreManager" }`),
        response: `{ "success": true, "message": "User updated" }`,
      },
      {
        method: 'POST', path: '/users/{userId}/disable', scope: 'users:write',
        summary: { he: 'השבתת משתמש (status=inactive).', en: 'Disable a user (status=inactive).' },
        params: [{ name: 'userId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המשתמש.', en: 'User id.' } }],
        request: null,
        curl: curl('POST', '/users/USER_ID/disable', null),
        response: `{ "success": true, "message": "User inactive" }`,
      },
      {
        method: 'POST', path: '/users/{userId}/enable', scope: 'users:write',
        summary: { he: 'הפעלת משתמש (status=active).', en: 'Enable a user (status=active).' },
        params: [{ name: 'userId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המשתמש.', en: 'User id.' } }],
        request: null,
        curl: curl('POST', '/users/USER_ID/enable', null),
        response: `{ "success": true, "message": "User active" }`,
      },
      {
        method: 'DELETE', path: '/users/{userId}', scope: 'users:write',
        summary: { he: 'מחיקת משתמש לצמיתות (אימות + פרופיל).', en: 'Permanently delete a user (auth + profile).' },
        params: [{ name: 'userId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה המשתמש.', en: 'User id.' } }],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/users/USER_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "User deleted" }`,
      },
    ],
  },
  {
    id: 'bots',
    title: { he: 'בוטים ואוטומציות', en: 'Bots & Automations' },
    description: {
      he: 'יצירה וניהול של בוטים ואוטומציות צ׳אט ל-WhatsApp ("botomations") — בדיוק כמו בונה הבוטים שבמערכת (הם נשמרים לאותו runtime ומתנהגים זהה). שתי דרכים ליצור בוט: <strong>בונים ברמה גבוהה</strong> (keyword-reply, template-button-reply, menu) שמרכיבים עבורכם את סכימת הצעדים הנכונה, או <strong>POST של אובייקט הבוט המלא</strong> (name, status, steps[]) לשליטה מלאה. בוט הוא רשימת Steps — צעד 1 הוא הטריגר, השאר הם פעולות. Placeholders כמו <code>{{Step_1_PhoneNumber}}</code> ו-<code>{{Step_1_Message}}</code> נושאים את מספר הטלפון וטקסט ההודעה של איש הקשר המפעיל אל צעדים מאוחרים יותר.',
      en: 'Create and manage WhatsApp bots & chat automations ("botomations") — exactly like the in-app Bot Builder (they save to the same runtime and behave identically). Two ways to create a bot: <strong>high-level builders</strong> (keyword-reply, template-button-reply, menu) that assemble the correct step schema for you, or <strong>POST the full bot object</strong> (name, status, steps[]) for full control. A bot is a list of Steps — step 1 is the trigger, the rest are actions. Placeholders like <code>{{Step_1_PhoneNumber}}</code> and <code>{{Step_1_Message}}</code> carry the triggering contact\'s phone number and message text into later steps.',
    },
    endpoints: [
      {
        method: 'GET', path: '/bots', scope: 'bots:read',
        summary: { he: 'הצגת בוטים/אוטומציות (עם סיכום לכל בוט). ?botsOnly=true מחזיר רק בוטים ויזואליים.', en: 'List bots/automations (with a summary per bot). ?botsOnly=true returns only visual bots.' },
        params: [
          { name: 'botsOnly', in: 'query', type: 'bool', required: false, desc: { he: 'רק בוטים ויזואליים (isBot). ברירת מחדל false.', en: 'Only visual bots (isBot). Default false.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/bots?botsOnly=false" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 1, "items": [ { "id": "abc123", "name": "Greeting bot", "status": "active", "isBot": false, "isPrimaryFlow": false, "stepCount": 2, "trigger": "IncomingMessage" } ] } }`,
      },
      {
        method: 'GET', path: '/bots/{botId}', scope: 'bots:read',
        summary: { he: 'בוט בודד עם הגדרת הצעדים המלאה שלו.', en: 'A single bot with its full step definition.' },
        params: [
          { name: 'botId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הבוט.', en: 'Bot id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/bots/BOT_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "id": "abc123", "name": "Greeting bot", "status": "active", "steps": [ { "StepId": "Step_1", "type": "trigger", "action": "IncomingMessage", "config": { "messageType": "regular" } } ] } }`,
      },
      {
        method: 'POST', path: '/bots/keyword-reply', scope: 'bots:write',
        summary: { he: 'בונה ברמה גבוהה: מענה אוטומטי להודעה נכנסת — לפי מילת מפתח אחת או יותר, או לכל הודעה.', en: 'High-level builder: auto-reply to an incoming message — by one or more keywords, or to any message.' },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם הבוט.', en: 'Bot name.' } },
          { name: 'keywords', in: 'body', type: 'string[]', required: false, desc: { he: 'מילות מפתח שמפעילות את הבוט (מותאמות ב-OR). חובה אלא אם anyMessage=true.', en: 'Keywords that trigger the bot (OR-matched). Required unless anyMessage=true.' } },
          { name: 'matchType', in: 'body', type: 'string', required: false, desc: { he: 'equals|contains (ברירת מחדל equals).', en: 'equals|contains (default equals).' } },
          { name: 'anyMessage', in: 'body', type: 'bool', required: false, desc: { he: 'מענה לכל הודעה נכנסת, תוך התעלמות ממילות מפתח.', en: 'Reply to ANY incoming message, ignoring keywords.' } },
          { name: 'replyTemplateName', in: 'body', type: 'string', required: false, desc: { he: 'שם התבנית למענה. או replyText.', en: 'Template name to reply with. Or replyText.' } },
          { name: 'replyText', in: 'body', type: 'string', required: false, desc: { he: 'מענה טקסט חופשי (עובד בתוך חלון 24 השעות).', en: 'Free-text reply (works inside the 24h window).' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active|inactive (ברירת מחדל active).', en: 'active|inactive (default active).' } },
        ],
        request: `{
  "name": "Greeting bot",
  "keywords": ["hi", "hello"],
  "matchType": "equals",
  "replyText": "Hi! How can we help?",
  "status": "active"
}`,
        curl: curl('POST', '/bots/keyword-reply', `{ "name": "Greeting bot", "keywords": ["hi","hello"], "replyText": "Hi! How can we help?" }`),
        response: `{ "success": true, "message": "Bot created.", "data": { "botId": "abc123", "name": "Greeting bot", "status": "active" } }`,
        notes: { he: 'ספקו replyTemplateName או replyText. מחוץ לחלון 24 השעות חובה להשיב בתבנית מאושרת.', en: 'Provide replyTemplateName or replyText. Outside the 24h window you must reply with an approved template.' },
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_create_keyword_autoreply({\n  name: "Greeting bot",\n  keywords: ["hi", "hello"],\n  replyText: "Hi! How can we help?"\n})` },
        ],
      },
      {
        method: 'POST', path: '/bots/template-button-reply', scope: 'bots:write',
        summary: { he: 'בונה ברמה גבוהה: מענה אוטומטי כשאיש קשר לוחץ על כפתור בתבנית ששלחתם. כל כפתור מנתב למענה משלו.', en: 'High-level builder: auto-reply when a contact taps a button on a template you sent. Each button routes to its own reply.' },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם הבוט.', en: 'Bot name.' } },
          { name: 'templateName', in: 'body', type: 'string', required: true, desc: { he: 'התבנית שכפתוריה מפעילים את הבוט.', en: 'Template whose buttons trigger the bot.' } },
          { name: 'buttons', in: 'body', type: 'object[]', required: true, desc: { he: '[{ button (הכותרת שלו), replyTemplateName?, replyText? }]. כפתור ללא מענה מזוהה אך לא שולח דבר.', en: '[{ button (its title), replyTemplateName?, replyText? }]. A button with no reply is matched but sends nothing.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active|inactive (ברירת מחדל active).', en: 'active|inactive (default active).' } },
        ],
        request: `{
  "name": "Support router",
  "templateName": "welcome_gambot_0926",
  "buttons": [
    { "button": "Sales", "replyText": "A sales rep will contact you shortly." },
    { "button": "Support", "replyTemplateName": "support_hours" }
  ]
}`,
        curl: curl('POST', '/bots/template-button-reply', `{ "name": "Support router", "templateName": "welcome_gambot_0926", "buttons": [ { "button": "Sales", "replyText": "A sales rep will contact you shortly." } ] }`),
        response: `{ "success": true, "message": "Bot created.", "data": { "botId": "def456", "name": "Support router", "status": "active" } }`,
      },
      {
        method: 'POST', path: '/bots/menu', scope: 'bots:write',
        summary: { he: 'בונה ברמה גבוהה: בוט תפריט — תבנית פתיחה עם כפתורים שכל אחד מנתב למענה. אותו מבנה שבונה הבוטים פורס בתור "הבוט הראשי".', en: 'High-level builder: a menu bot — an opening template with buttons that each route to a reply. Same shape the Bot Builder deploys as the "main bot".' },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם הבוט.', en: 'Bot name.' } },
          { name: 'openingTemplateName', in: 'body', type: 'string', required: true, desc: { he: 'תבנית הפתיחה עם הכפתורים.', en: 'Opening template with the buttons.' } },
          { name: 'options', in: 'body', type: 'object[]', required: true, desc: { he: '[{ button, replyTemplateName?, replyText? }] — אפשרות אחת לכל כפתור.', en: '[{ button, replyTemplateName?, replyText? }] — one option per button.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active|inactive (ברירת מחדל active).', en: 'active|inactive (default active).' } },
        ],
        request: `{
  "name": "Main menu",
  "openingTemplateName": "welcome_gambot_0926",
  "options": [
    { "button": "Prices", "replyTemplateName": "price_list" },
    { "button": "Book", "replyText": "Great! Reply with your preferred date." }
  ]
}`,
        curl: curl('POST', '/bots/menu', `{ "name": "Main menu", "openingTemplateName": "welcome_gambot_0926", "options": [ { "button": "Prices", "replyTemplateName": "price_list" } ] }`),
        response: `{ "success": true, "message": "Bot created.", "data": { "botId": "ghi789", "name": "Main menu", "status": "active" } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_create_menu_bot({\n  name: "Main menu",\n  openingTemplateName: "welcome_gambot_0926",\n  options: [\n    { button: "Prices", replyTemplateName: "price_list" },\n    { button: "Book", replyText: "Great! Reply with your preferred date." }\n  ]\n})` },
        ],
      },
      {
        method: 'POST', path: '/bots', scope: 'bots:write',
        summary: { he: 'יצירת בוט מאובייקט botomation מלא (שליטה מלאה). העדיפו את הבונים ברמה גבוהה אלא אם דרושים צעדים מותאמים.', en: 'Create a bot from a full botomation object (full control). Prefer the high-level builders unless you need custom steps.' },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם הבוט.', en: 'Bot name.' } },
          { name: 'steps', in: 'body', type: 'object[]', required: true, desc: { he: 'רשימת הצעדים. צעד 1 = טריגר. כל צעד: { StepId, type: "trigger|action", action: "IncomingMessage|SendMessage|switchCase|…", config }.', en: 'Steps list. Step 1 = trigger. Each step: { StepId, type: "trigger|action", action: "IncomingMessage|SendMessage|switchCase|…", config }.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active|inactive (ברירת מחדל active).', en: 'active|inactive (default active).' } },
          { name: 'isBot', in: 'body', type: 'bool', required: false, desc: { he: 'קבעו true לבוט ויזואלי.', en: 'Set true for a visual bot.' } },
        ],
        request: `{
  "name": "Custom flow",
  "status": "active",
  "steps": [
    { "StepId": "Step_1", "type": "trigger", "action": "IncomingMessage",
      "config": { "messageType": "regular", "triggerMode": "conditions",
        "conditionGroups": [ { "logicOperator": "AND", "conditions": [ { "operator": "equals", "value": "start", "field": "message" } ] } ] } },
    { "StepId": "Step_2", "type": "action", "action": "SendMessage",
      "config": { "messageType": "regular", "phoneNumber": "{{Step_1_PhoneNumber}}", "messageContent": "Welcome!" } }
  ]
}`,
        curl: curl('POST', '/bots', `{ "name": "Custom flow", "status": "active", "steps": [ { "StepId": "Step_1", "type": "trigger", "action": "IncomingMessage", "config": { "messageType": "regular" } }, { "StepId": "Step_2", "type": "action", "action": "SendMessage", "config": { "messageType": "regular", "phoneNumber": "{{Step_1_PhoneNumber}}", "messageContent": "Welcome!" } } ] }`),
        response: `{ "success": true, "message": "Bot created.", "data": { "botId": "jkl012", "name": "Custom flow", "status": "active" } }`,
        notes: { he: 'name ו-steps[] הם חובה. ניתן לעטוף את האובייקט תחת "bot" או "botomationData". צעדים ללא StepId מושלמים אוטומטית.', en: 'name and steps[] are required. You may wrap the object under "bot" or "botomationData". Steps missing a StepId are auto-filled.' },
      },
      {
        method: 'POST', path: '/bots/{botId}/status', scope: 'bots:write',
        summary: { he: 'הפעלה או השבתה של בוט.', en: 'Activate or deactivate a bot.' },
        params: [
          { name: 'botId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הבוט.', en: 'Bot id.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active|inactive. לחלופין active:true|false.', en: 'active|inactive. Or active:true|false.' } },
        ],
        request: `{ "status": "inactive" }`,
        curl: curl('POST', '/bots/BOT_ID/status', `{ "status": "inactive" }`),
        response: `{ "success": true, "message": "Bot updated.", "data": { "botId": "abc123", "status": "inactive" } }`,
      },
      {
        method: 'PATCH', path: '/bots/{botId}', scope: 'bots:write',
        summary: { he: 'עדכון בוט (שלחו את אובייקט הבוט המלא). POST לאותה כתובת מתקבל גם כן.', en: 'Update a bot (send the full bot object). POST to the same path is also accepted.' },
        params: [
          { name: 'botId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הבוט.', en: 'Bot id.' } },
        ],
        request: `{ "name": "Greeting bot (v2)", "status": "active", "steps": [ /* full steps[] */ ] }`,
        curl: `curl -X PATCH "${API_BASE}/bots/BOT_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d '{ "name": "Greeting bot (v2)", "status": "active", "steps": [] }'`,
        response: `{ "success": true, "message": "Bot updated.", "data": { "botId": "abc123" } }`,
      },
      {
        method: 'DELETE', path: '/bots/{botId}', scope: 'bots:write',
        summary: { he: 'מחיקת בוט.', en: 'Delete a bot.' },
        params: [
          { name: 'botId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הבוט.', en: 'Bot id.' } },
        ],
        request: null,
        curl: `curl -X DELETE "${API_BASE}/bots/BOT_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "message": "Bot deleted.", "data": { "botId": "abc123" } }`,
      },
    ],
  },
  {
    id: 'onboarding',
    title: { he: 'הצטרפות (Onboarding)', en: 'Onboarding' },
    description: {
      he: 'הקמת חשבון חדש (ארגון + משתמש ראשון) — ניסיון חינם או ישירות בתשלום עם כרטיס שמור. השתמשו במספר WhatsApp Business קיים (coexistence) או במספר משלכם (BYO) — לאלה חודש ניסיון חינם; או קנו מספר/SIM מאיתנו לפי מדינה (Twilio) — בתשלום מראש ובלי ניסיון. אין מספרי בדיקה/חינם. גלובלי: שלחו companyInfo.timezone (IANA) ו-companyInfo.country (ISO-3166) — הם מניעים את התזמון (קמפיינים, תזכורות, שעות עבודה) ואת הלוקאל. אף אחד מהם לא מכשיל את ההצטרפות: timezone חסר/לא תקין נגזר מ-country, אחרת ברירת המחדל היא Asia/Jerusalem. סוכן AI שמחזיק בכרטיס הלקוח יכול להוסיף אמצעי תשלום ישירות. חלונית ה-Meta היא שלב בדפדפן, ולכן מוחזר קישור מתארח והקוד מוחלף דרך ה-API. <strong>סדר חובה:</strong> (1) קודם יוצרים את החשבון — <code>POST /onboarding/create-trial-self-serve</code> (ציבורי, בלי מפתח ובלי טופס; אם מושמט organizationName הוא נוצר אוטומטית); (2) רק אז פותחים את <code>wabaConnectUrl</code> שחזר מהיצירה (או <code>GET /onboarding/waba/connect-link</code> עם ה-organizationName שחזר); (3) בודקים התקדמות עם <code>GET /onboarding/status</code>. אין להמציא שם ארגון — קישור/חיבור לארגון שלא נוצר יחזיר 404 <code>ORGANIZATION_NOT_FOUND</code>.',
      en: 'Provision a new account (organization + first user) — either a free trial or straight-to-paid with a card on file. Use an existing WhatsApp Business number (coexistence) or your own number (BYO) — these get the 30-day free trial; or buy a number/SIM from us by country (Twilio) — prepaid, no trial. There are no free or test numbers. Global: send companyInfo.timezone (IANA) and companyInfo.country (ISO-3166) — they drive scheduling (campaigns, reminders, business hours) and locale. Neither hard-fails onboarding: a missing/invalid timezone is derived from country, else defaults to Asia/Jerusalem. An AI agent holding the customer\'s card can add a payment method directly. The Meta popup is a browser step, so a hosted link is returned and the code is exchanged via the API. <strong>Required order:</strong> (1) FIRST create the account — <code>POST /onboarding/create-trial-self-serve</code> (public: no key, no form; organizationName is generated if omitted); (2) only then open the <code>wabaConnectUrl</code> returned by that call (or <code>GET /onboarding/waba/connect-link</code> with the organizationName it returned); (3) poll <code>GET /onboarding/status</code>. Never invent an organization name — a connect link / connection for an account that was not created returns 404 <code>ORGANIZATION_NOT_FOUND</code>.',
    },
    endpoints: [
      {
        method: 'POST', path: '/onboarding/check-organization', scope: 'onboarding:read',
        summary: { he: 'בדיקה האם כבר קיים ארגון עבור חברה + ח.פ/ע.מ, והאם ניתן להמשיך הצטרפות שלא הושלמה.', en: 'Check whether an org already exists for a company + tax id, and whether an incomplete onboarding can be resumed.' },
        params: [
          { name: 'companyName', in: 'body', type: 'string', required: true, desc: { he: 'שם החברה.', en: 'Company name.' } },
          { name: 'companyIdNumber', in: 'body', type: 'string', required: true, desc: { he: 'ח.פ/ע.מ (9 ספרות).', en: 'Company/tax id (9 digits).' } },
        ],
        request: `{ "companyName": "כהן ובניו", "companyIdNumber": "514999999" }`,
        curl: curl('POST', '/onboarding/check-organization', { companyName: 'Cohen & Sons', companyIdNumber: '514999999' }),
        response: `{ "success": true, "data": { "sanitizedOrgName": "?", "nameExists": false, "countByCompanyId": 0, "existingIncomplete": false, "resumeUrl": null } }`,
      },
      {
        method: 'POST', path: '/onboarding/organization-name', scope: 'onboarding:read',
        summary: { he: 'יצירת שם ארגון ייחודי מהשם + ח.פ/ע.מ (מוסיף סיומת אם תפוס).', en: 'Generate a unique organization name from the name + tax id (adds a suffix if taken).' },
        params: [
          { name: 'companyName', in: 'body', type: 'string', required: true, desc: { he: 'שם החברה.', en: 'Company name.' } },
          { name: 'companyIdNumber', in: 'body', type: 'string', required: true, desc: { he: 'ח.פ/ע.מ.', en: 'Company/tax id.' } },
        ],
        request: `{ "companyName": "כהן ובניו", "companyIdNumber": "514999999" }`,
        curl: curl('POST', '/onboarding/organization-name', { companyName: 'Cohen & Sons', companyIdNumber: '514999999' }),
        response: `{ "success": true, "data": { "organizationName": "cohen-sons-514999999" } }`,
      },
      {
        method: 'POST', path: '/onboarding/available-numbers', scope: 'onboarding:read',
        summary: { he: 'הצגת מספרי טלפון הזמינים לרכישה עבור מדינה (Twilio) — בחרו אחד לרכישה כ-SIM של החשבון.', en: 'List phone numbers available to buy for a country (Twilio) — pick one to purchase as the account SIM.' },
        params: [
          { name: 'countryCode', in: 'body', type: 'string', required: true, desc: { he: 'קוד מדינה ISO-3166 alpha-2 (למשל US, GB, IL).', en: 'ISO-3166 alpha-2 country code (e.g. US, GB, IL).' } },
          { name: 'numberType', in: 'body', type: 'string', required: false, desc: { he: 'local/mobile/tollfree/national (ברירת מחדל local).', en: 'local/mobile/tollfree/national (default local).' } },
        ],
        request: `{ "countryCode": "US", "numberType": "local" }`,
        curl: curl('POST', '/onboarding/available-numbers', { countryCode: 'US', numberType: 'local' }),
        response: `{ "success": true, "data": { "countryCode": "US", "numberType": "local", "count": 2, "numbers": [ { "phoneNumber": "+1201555....", "friendlyName": "(201) 555-....", "locality": "Jersey City", "region": "NJ", "capabilities": { "voice": true, "sms": true, "mms": true } } ] } }`,
        notes: { he: 'העבירו את ה-phoneNumber שנבחר ל-create-trial/create-paid כ-simInfo.selectedSimNumber עם simInfo.purchaseInTwilio=true.', en: 'Pass the chosen phoneNumber to create-trial/create-paid as simInfo.selectedSimNumber with simInfo.purchaseInTwilio=true.' },
      },
      {
        method: 'POST', path: '/onboarding/create-trial-self-serve', scope: 'public (no key)',
        summary: { he: 'שלב 1 — יצירת חשבון חדש בלי מפתח API ובלי למלא טופס (ניסיון חינם). זו נקודת הכניסה לסוכן AI/MCP שאין לו עדיין טוקן. אם organizationName מושמט הוא נוצר אוטומטית משם החברה + ח.פ.', en: 'Step 1 — create a brand-new account with NO API key and no form (free trial). This is the entry point for an AI agent / MCP that has no token yet. If organizationName is omitted it is generated from companyName + companyIdNumber.' },
        params: [
          { name: 'companyInfo', in: 'body', type: 'object', required: true, desc: { he: '{ companyName, companyIdNumber (ח.פ/ת.ז) — חובה כשאין organizationName; organizationName (אופציונלי), country (ISO-3166), timezone (IANA) }.', en: '{ companyName, companyIdNumber (tax id) — required when organizationName is omitted; organizationName (optional), country (ISO-3166), timezone (IANA) }.' } },
          { name: 'contactInfo', in: 'body', type: 'object', required: true, desc: { he: '{ contactFullName, contactEmail, contactPhoneNumber } — לשם נשלחים פרטי ההתחברות.', en: '{ contactFullName, contactEmail, contactPhoneNumber } — login credentials are sent here.' } },
          { name: 'useCoexisting / simInfo', in: 'body', type: 'object', required: false, desc: { he: 'אפשרויות מספר, כמו ב-create-trial. רכישת מספר מאיתנו דורשת verificationId מאומת (/onboarding/verification/send ואז /verify).', en: 'Number options, same as create-trial. Buying a number from us requires a verified verificationId (/onboarding/verification/send then /verify).' } },
        ],
        request: `{
  "companyInfo": { "companyName": "Acme Inc", "companyIdNumber": "123456789", "country": "US", "timezone": "America/New_York" },
  "contactInfo": { "contactFullName": "John Doe", "contactEmail": "john@acme.com", "contactPhoneNumber": "12015550100" },
  "useCoexisting": true,
  "simInfo": { "simNumberEntered": "+12015550199" }
}`,
        curl: `curl -X POST "${API_BASE}/onboarding/create-trial-self-serve" \\\n  -H "Content-Type: application/json" \\\n  -d '{ "companyInfo": { "companyName": "Acme Inc", "companyIdNumber": "123456789", "country": "US" }, "contactInfo": { "contactFullName": "John Doe", "contactEmail": "john@acme.com", "contactPhoneNumber": "12015550100" }, "useCoexisting": true, "simInfo": { "simNumberEntered": "+12015550199" } }'`,
        response: `{ "success": true, "message": "Trial account created successfully.", "data": { "organizationName": "acme-inc-123456789", "billing": "trial", "wabaConnectUrl": "https://gambot.co.il/complete-waba/acme-inc-123456789?lang=en", "paymentUrl": "https://gambot.co.il/addpayment?organizationName=acme-inc-123456789", "statusUrl": "https://api.gambot.co.il/api/v1/onboarding/status?organization=acme-inc-123456789", "trialLimits": { "trialDays": 30, "limits": [ "..." ], "summary": { "en": "...", "he": "..." } } } }`,
        notes: { he: 'השתמשו ב-organizationName וב-wabaConnectUrl שחזרו — לעולם אל תמציאו שם ארגון. אחרי היצירה: פתחו את wabaConnectUrl בדפדפן ובדקו התקדמות עם GET /onboarding/status. trialLimits (אותו אובייקט כמו GET /trial-limits) — מה כוללת תקופת הניסיון; מסרו ללקוח את trialLimits.summary.', en: 'Use the organizationName and wabaConnectUrl that come back — never invent an organization name. After creating: open wabaConnectUrl in a browser and poll GET /onboarding/status. trialLimits (the same object as GET /trial-limits) says what the trial includes; tell the customer trialLimits.summary.' },
      },
      {
        method: 'POST', path: '/onboarding/create-trial', scope: 'onboarding:write',
        summary: { he: 'יצירת ארגון בניסיון חינם + משתמש ראשון (ללא כרטיס). פרטי ההתחברות נשלחים באימייל וב-WhatsApp.', en: 'Create a FREE-TRIAL organization + first user (no card). Login credentials are emailed & WhatsApp\'d.' },
        params: [
          { name: 'useCoexisting', in: 'body', type: 'bool', required: false, desc: { he: 'מספר WhatsApp Business קיים (simInfo.simNumberEntered).', en: 'Existing WhatsApp Business number (simInfo.simNumberEntered).' } },
          { name: 'plan', in: 'body', type: 'string', required: false, desc: { he: 'Basic/Premium/Enterprise.', en: 'Basic/Premium/Enterprise.' } },
          { name: 'currency', in: 'body', type: 'string', required: false, desc: { he: 'ILS/USD/EUR/GBP.', en: 'ILS/USD/EUR/GBP.' } },
          { name: 'companyInfo', in: 'body', type: 'object', required: true, desc: { he: '{ organizationName (חובה), timezone (IANA, מומלץ; נגזר מ-country אם הושמט), country (ISO-3166), companyName, idNumber, companyUrl, companyPhoneNumber }.', en: '{ organizationName (required), timezone (IANA, recommended; derived from country if omitted), country (ISO-3166), companyName, idNumber, companyUrl, companyPhoneNumber }.' } },
          { name: 'contactInfo', in: 'body', type: 'object', required: false, desc: { he: '{ contactFullName, contactEmail, contactPhoneNumber }.', en: '{ contactFullName, contactEmail, contactPhoneNumber }.' } },
          { name: 'simInfo', in: 'body', type: 'object', required: false, desc: { he: '{ hasSim, simNumberEntered }. בניסיון משתמשים במספר שלכם או ב-coexistence. מספר מגמבוט הוא בתשלום מראש בלבד (create-paid).', en: '{ hasSim, simNumberEntered }. A trial uses your own number or coexistence. A Gambot number is prepaid-only (create-paid).' } },
        ],
        request: `{
  "plan": "Basic",
  "currency": "USD",
  "companyInfo": { "organizationName": "acme-inc-123", "companyName": "Acme Inc", "idNumber": "123456789", "timezone": "America/New_York", "country": "US" },
  "contactInfo": { "contactFullName": "John Doe", "contactEmail": "john@acme.com", "contactPhoneNumber": "12015550100" },
  "simInfo": { "hasSim": true, "simNumberEntered": "+12015550199" }
}`,
        curl: curl('POST', '/onboarding/create-trial', { plan: 'Basic', currency: 'USD', companyInfo: { organizationName: 'acme-inc-123', companyName: 'Acme Inc', idNumber: '123456789', timezone: 'America/New_York', country: 'US' }, contactInfo: { contactFullName: 'John Doe', contactEmail: 'john@acme.com', contactPhoneNumber: '12015550100' }, simInfo: { hasSim: true, simNumberEntered: '+12015550199' } }),
        response: `{ "success": true, "message": "Trial account created successfully.", "data": { "organizationName": "acme-inc-123", "accountType": "byo_sim", "country": "US", "timeZone": "America/New_York", "billing": "trial", "wabaConnectUrl": "https://gambot.co.il/complete-waba/acme-inc-123" } }`,
        notes: { he: 'Gambot אינה מספקת מספרי בדיקה/חינם. אפשרויות מספר: useCoexisting → מספר משלכם (simInfo.simNumberEntered) → מספר מגמבוט בתשלום מראש דרך create-paid. companyInfo.timezone (IANA) מומלץ — אם חסר נגזר מ-country.', en: 'Gambot provides NO free / test numbers. Number options: useCoexisting → your own number (simInfo.simNumberEntered) → a Gambot number, prepaid, via create-paid. companyInfo.timezone (IANA) is recommended — derived from country if missing.' },
      },
      {
        method: 'POST', path: '/onboarding/create-paid', scope: 'onboarding:write',
        summary: { he: 'יצירת חשבון ישירות בתשלום (ללא חודש ניסיון). כרטיס הוא חובה — הטוקן שלו נשמר והחיוב מתחיל מיד.', en: 'Create a straight-to-paid account (no trial month). A card is mandatory — its token is saved and billing starts immediately.' },
        params: [
          { name: 'card', in: 'body', type: 'object', required: true, desc: { he: 'חובה. { cardNumber, expirationDate ("MM/YY"), cvv?, holderId? }. הכרטיס נשלח רק לספק הסליקה תואם-PCI ואינו נשמר.', en: 'REQUIRED. { cardNumber, expirationDate ("MM/YY"), cvv?, holderId? }. The card is sent only to the PCI clearing provider and never stored.' } },
          { name: 'companyInfo', in: 'body', type: 'object', required: true, desc: { he: '{ organizationName (חובה), timezone (IANA, מומלץ; נגזר מ-country אם הושמט), country (ISO-3166), … }.', en: '{ organizationName (required), timezone (IANA, recommended; derived from country if omitted), country (ISO-3166), … }.' } },
          { name: 'plan', in: 'body', type: 'string', required: false, desc: { he: 'Basic/Premium/Enterprise.', en: 'Basic/Premium/Enterprise.' } },
          { name: 'simInfo', in: 'body', type: 'object', required: false, desc: { he: 'כמו ב-create-trial.', en: 'Same as create-trial.' } },
        ],
        request: `{
  "plan": "Premium",
  "currency": "USD",
  "useCoexisting": true,
  "companyInfo": { "organizationName": "acme-inc-123", "companyName": "Acme Inc", "idNumber": "123456789", "timezone": "America/New_York", "country": "US" },
  "contactInfo": { "contactFullName": "John Doe", "contactEmail": "john@acme.com", "contactPhoneNumber": "12015550100" },
  "simInfo": { "hasSim": true, "simNumberEntered": "12015550100" },
  "card": { "cardNumber": "4580000000000000", "expirationDate": "05/28", "cvv": "123" }
}`,
        curl: curl('POST', '/onboarding/create-paid', { plan: 'Premium', currency: 'USD', useCoexisting: true, companyInfo: { organizationName: 'acme-inc-123', companyName: 'Acme Inc', idNumber: '123456789', timezone: 'America/New_York', country: 'US' }, contactInfo: { contactFullName: 'John Doe', contactEmail: 'john@acme.com', contactPhoneNumber: '12015550100' }, simInfo: { hasSim: true, simNumberEntered: '12015550100' }, card: { cardNumber: '4580000000000000', expirationDate: '05/28', cvv: '123' } }),
        response: `{ "success": true, "message": "Paid account created successfully.", "data": { "organizationName": "acme-inc-123", "accountType": "coexisting", "billing": "paid", "wabaConnectUrl": "https://gambot.co.il/complete-waba/acme-inc-123" } }`,
        notes: { he: 'אם החשבון נוצר אך שמירת הכרטיס נכשלה — נסו שוב עם /onboarding/add-payment-method.', en: 'If the account is created but the card fails to save, retry with /onboarding/add-payment-method.' },
      },
      {
        method: 'POST', path: '/onboarding/add-payment-method', scope: 'billing:write',
        summary: { he: 'אימות כרטיס מול ספק הסליקה (Tranzila) ושמירת הטוקן שלו בארגון — סוכן AI עם כרטיס הלקוח מוסיף אמצעי תשלום ללא הדף המתארח.', en: 'Verify a card with the clearing provider (Tranzila) and save its token to the org — an AI agent with the customer\'s card adds a payment method without the hosted page.' },
        params: [
          { name: 'organizationName', in: 'body', type: 'string', required: true, desc: { he: 'שם הארגון.', en: 'Organization name.' } },
          { name: 'card', in: 'body', type: 'object', required: true, desc: { he: 'חובה. { cardNumber, expirationDate ("MM/YY"), cvv?, holderId? }.', en: 'REQUIRED. { cardNumber, expirationDate ("MM/YY"), cvv?, holderId? }.' } },
          { name: 'plan', in: 'body', type: 'string', required: false, desc: { he: 'תוכנית (לקוד המוצר).', en: 'Plan (for the product code).' } },
        ],
        request: `{ "organizationName": "acme-inc-123", "plan": "Premium", "card": { "cardNumber": "4580000000000000", "expirationDate": "05/28", "cvv": "123" } }`,
        curl: curl('POST', '/onboarding/add-payment-method', { organizationName: 'acme-inc-123', plan: 'Premium', card: { cardNumber: '4580000000000000', expirationDate: '05/28', cvv: '123' } }),
        response: `{ "success": true, "message": "Payment method saved. The card token is on file for this organization.", "data": { "organizationName": "acme-inc-123" } }`,
        notes: { he: 'הכרטיס נשלח רק לספק הסליקה תואם-PCI; Gambot שומר טוקן בלבד (4 ספרות אחרונות + תוקף). לחלופין מתארחת השתמשו ב-/onboarding/payment-link.', en: 'The card is sent only to the PCI-compliant clearing provider; Gambot stores a token only (last 4 + expiry). For a hosted alternative use /onboarding/payment-link.' },
      },
      {
        method: 'POST', path: '/onboarding/payment-link', scope: 'onboarding:read',
        summary: { he: 'בניית קישור תשלום מתארח מאובטח (Tranzila) להוספת כרטיס עבור ארגון. ה-API לעולם אינו מטפל בנתוני הכרטיס.', en: 'Build a secure hosted payment link (Tranzila) to add a card for an organization. The API never handles card data.' },
        params: [
          { name: 'organizationName', in: 'body', type: 'string', required: true, desc: { he: 'שם הארגון.', en: 'Organization name.' } },
          { name: 'plan', in: 'body', type: 'string', required: false, desc: { he: 'תוכנית.', en: 'Plan.' } },
          { name: 'price', in: 'body', type: 'string', required: false, desc: { he: 'מחיר.', en: 'Price.' } },
          { name: 'paymentCycle', in: 'body', type: 'string', required: false, desc: { he: 'monthly/yearly.', en: 'monthly/yearly.' } },
          { name: 'currency', in: 'body', type: 'string', required: false, desc: { he: 'מטבע.', en: 'Currency.' } },
          { name: 'contactEmail', in: 'body', type: 'string', required: false, desc: { he: 'אימייל ליצירת קשר.', en: 'Contact email.' } },
        ],
        request: `{ "organizationName": "YOUR_ORGANIZATION_NAME", "plan": "Basic", "price": "179", "paymentCycle": "monthly", "currency": "ILS", "contactEmail": "dana@example.com" }`,
        curl: curl('POST', '/onboarding/payment-link', { organizationName: 'YOUR_ORGANIZATION_NAME', plan: 'Basic', price: '179', paymentCycle: 'monthly', currency: 'ILS' }),
        response: `{ "success": true, "message": "Secure hosted payment link.", "data": { "url": "https://gambot.co.il/addpayment?organizationName=acme-inc-123456789&plan=Basic&price=179&paymentCycle=monthly&currency=ILS" } }`,
        notes: { he: 'שתפו את הקישור עם הלקוח כדי להזין כרטיס בדף המאובטח; טוקן הכרטיס נשמר אוטומטית בהצלחה.', en: 'Share the link with the customer to enter a card on the secure page; the card token is saved automatically on success.' },
      },
      {
        method: 'GET', path: '/onboarding/waba/connect-link', scope: 'public (no key)',
        summary: { he: 'שלב 2 — קבלת כתובת הדף המתארח להשלמת Meta Embedded Signup (חיבור WhatsApp). החשבון חייב כבר להיות קיים (שלב 1).', en: 'Step 2 — get the hosted page URL to complete Meta Embedded Signup (connect WhatsApp). The account MUST already exist (step 1).' },
        params: [{ name: 'organization', in: 'query', type: 'string', required: true, desc: { he: 'שם הארגון כפי שהוחזר מיצירת החשבון (organizationName). לא להמציא.', en: 'The organizationName returned when the account was created. Do not invent one.' } }],
        request: null,
        curl: `curl "${API_BASE}/onboarding/waba/connect-link?organization=YOUR_ORGANIZATION_NAME"`,
        response: `{ "success": true, "data": { "url": "https://gambot.co.il/complete-waba/acme-inc-123456789?lang=en" } }`,
        notes: { he: 'ארגון שלא נוצר מחזיר 404 עם code=ORGANIZATION_NOT_FOUND — צרו קודם חשבון עם POST /onboarding/create-trial-self-serve.', en: 'An organization that was not created returns 404 with code=ORGANIZATION_NOT_FOUND — create the account first with POST /onboarding/create-trial-self-serve.' },
      },
      {
        method: 'GET', path: '/onboarding/status', scope: 'public (no key)',
        summary: { he: 'שלב 3 — התקדמות ההצטרפות של ארגון: האם החשבון נוצר, האם יש כרטיס, והאם WhatsApp מחובר. לבדיקה חוזרת עד status=connected.', en: 'Step 3 — onboarding progress for an organization: account created, card on file, WhatsApp connected. Poll until status=connected.' },
        params: [{ name: 'organization', in: 'query', type: 'string', required: true, desc: { he: 'שם הארגון שחזר מיצירת החשבון.', en: 'The organizationName returned when the account was created.' } }],
        request: null,
        curl: `curl "${API_BASE}/onboarding/status?organization=YOUR_ORGANIZATION_NAME"`,
        response: `{ "success": true, "data": { "organization": "acme-inc-123456789", "accountCreated": true, "cardOnFile": false, "wabaConnected": false, "status": "account_created", "wabaConnectUrl": "https://gambot.co.il/complete-waba/acme-inc-123456789?lang=en", "nextStep": "Account created. The customer must finish connecting WhatsApp in the browser via wabaConnectUrl." } }`,
        notes: { he: 'status: not_found | account_created | connected.', en: 'status: not_found | account_created | connected.' },
      },
      {
        method: 'GET', path: '/trial-limits', scope: 'public (no key)',
        summary: { he: 'מה כוללת תקופת הניסיון החינמית — במקום אחד: אורך הניסיון, כל המגבלות לכל התקופה (תשובות AI, שיחות בוט, דיוור בוואטסאפ ובמייל, קרדיטי API/MCP), איך נספרים קרדיטי ה-API, מה קורה בהגעה למגבלה ומה מסיר אותן. אותו אובייקט חוזר ב-trialLimits בתשובת יצירת הניסיון.', en: 'What the free trial includes, in one place: the trial length, every limit for the whole trial (AI replies, bot conversations, WhatsApp and e-mail broadcast, API/MCP credits), how API credits are counted, what happens at a limit and what lifts them. The same object comes back as trialLimits in the create-trial response.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/trial-limits"`,
        response: `{ "success": true, "data": { "trialDays": 30, "cardRequired": false, "limits": [ { "key": "aiReplies", "limit": 100, "scope": "whole trial (lifetime, not monthly)", "unit": { "en": "AI bot replies to your customers" }, "atLimit": { "en": "..." } } ], "apiCredits": { "limit": 300, "perMessageSent": 1, "perIncomingMessageForwardedToWebhook": 0.25, "perCampaignRecipient": 1, "errorCode": "TRIAL_API_CREDITS_EXHAUSTED" }, "liftedBy": { "en": "..." }, "summary": { "en": "...", "he": "..." }, "agentGuidance": "..." } }`,
        notes: { he: 'הקרדיטים נספרים לפי הודעות בלבד: הודעה שנשלחה דרך ה-API/MCP = 1, הודעה נכנסת שמועברת לוובהוק = 0.25, נמען בקמפיין API = 1; קריאת נתונים ושינוי הגדרות לא נספרים. המספרים נקראים תמיד מהנקודה הזו, לא מזיכרון.', en: 'Credits are counted by messages only: a message sent through the API/MCP = 1, an incoming message forwarded to a webhook = 0.25, an API campaign recipient = 1; reading data and changing settings are free. Always read the numbers from this endpoint, never from memory.' },
      },
      {
        method: 'GET', path: '/onboarding/payment-methods', scope: 'public (no key)',
        summary: { he: 'התשובה המדויקת והקצרה ל"איפה מזינים אמצעי תשלום": יש שניים נפרדים — של גמבוט (מנוי; לא חובה בתחילת תקופת הניסיון) ושל מטא (חשבון ה-WhatsApp; חובה מההתחלה כדי לשלוח תבניות). כולל איפה מזינים כל אחד וסרטון הדרכה. אותו מידע חוזר בקצרה ב-paymentMethods בתשובת יצירת החשבון והסטטוס.', en: 'The exact, short answer to "where do I add a payment method": there are two separate ones — Gambot (the subscription; not required at the start of the trial) and Meta (the WhatsApp account; required from the start to send templates). Includes where to add each and a walkthrough video. A short version comes back as paymentMethods in the create-account and status responses.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/onboarding/payment-methods"`,
        response: `{ "success": true, "data": { "summary": { "en": "...", "he": "..." }, "gambot": { "requiredAtStart": false, "canBeAddedViaApi": true, "viaApiMcp": ["..."] }, "meta": { "requiredAtStart": true, "canBeAddedViaApi": false, "videoUrl": "https://www.youtube.com/watch?v=sP9cAPu3ZT0" }, "agentGuidance": "..." } }`,
        notes: { he: 'את כרטיס גמבוט אפשר להזין ב-API (POST /onboarding/add-payment-method, או קישור מאובטח ב-POST /onboarding/payment-link). את אמצעי התשלום של מטא אי אפשר להזין ב-API — מטא דורשת אימות בעל הכרטיס — ולכן רק הלקוח מזין אותו ב-Meta Business Settings ▸ Billing & Payments. אין לבקש פרטי כרטיס עבור מטא.', en: 'The Gambot card can be added through the API (POST /onboarding/add-payment-method, or the hosted link from POST /onboarding/payment-link). The Meta payment method cannot be added through any API — Meta requires cardholder verification — so only the customer adds it in Meta Business Settings ▸ Billing & Payments. Never ask for card details for Meta.' },
      },
      {
        method: 'POST', path: '/onboarding/waba/exchange-token', scope: 'waba:write',
        summary: { he: 'השלמת Meta Embedded Signup ע"י החלפת ה-code מחלונית הפייסבוק — רושמת את ה-WABA, ה-webhooks והטלפון.', en: 'Complete Meta Embedded Signup by exchanging the code from the Facebook popup — registers the WABA, webhooks and phone.' },
        params: [
          { name: 'code', in: 'body', type: 'string', required: true, desc: { he: 'קוד ההרשאה מחלונית Meta Embedded Signup.', en: 'Authorization code from the Meta Embedded Signup popup.' } },
          { name: 'organization', in: 'body', type: 'string', required: true, desc: { he: 'שם הארגון.', en: 'Organization name.' } },
          { name: 'isCoexisting', in: 'body', type: 'bool', required: false, desc: { he: 'חיבור coexistence.', en: 'Coexistence connection.' } },
          { name: 'coexistingPhoneNumber', in: 'body', type: 'string', required: false, desc: { he: 'מספר קיים (coexistence).', en: 'Existing number (coexistence).' } },
        ],
        request: `{ "code": "AQD...", "organization": "YOUR_ORGANIZATION_NAME", "isCoexisting": true, "coexistingPhoneNumber": "972501234567" }`,
        curl: curl('POST', '/onboarding/waba/exchange-token', { code: 'AQD...', organization: 'YOUR_ORGANIZATION_NAME' }),
        response: `{ "success": true, "message": "WhatsApp (WABA) connected successfully.", "data": { "organization": "acme-inc-123456789", "message": "Business token updated successfully for organization." } }`,
        notes: { he: 'ה-code מתקבל מחלונית Meta Embedded Signup (שלב בדפדפן, למשל בדף connect-link). ה-API אינו יכול להנפיק אותו בעצמו.', en: 'The code is obtained from the Meta Embedded Signup popup (a browser step, e.g. on the connect-link page). The API cannot mint it on its own.' },
      },
    ],
  },
  {
    id: 'webhooks',
    title: { he: 'Webhooks (רישום והעברת אירועים)', en: 'Webhooks (register & event forwarding)' },
    description: {
      he: 'מיועד למי שבונה מערכת/אינטגרציה שצריכה <strong>לקבל הודעות ועדכונים בחזרה</strong> מגמבוט בזמן אמת — למשל לסנכרן ל-CRM/DB שלכם, להפעיל סוכן, או לעדכן אפליקציה. רשמו את נקודת הקצה שלכם פעם אחת (<code>POST /webhooks/forward</code>) וגמבוט תשלח לכם (POST) כל אירוע תואם ברגע שהוא קורה — הודעות נכנסות, סטטוסי הודעה, עדכוני תבניות, ובחיבור Coexistence גם הודעות שהעסק שלח מאפליקציית WhatsApp Business ושינויים באנשי קשר (<code>smb_message_echoes</code>, <code>smb_app_state_sync</code>). זהו ה-webhook <em>של המערכת</em>: מטא שולחת אלינו, ואנחנו מעבירים אליכם — אינכם צריכים לנהל מנוי Meta Graph. Best practice: אמתו כל בקשה מול כותרת ה-<code>Authorization</code> שהגדרתם, השיבו 2xx במהירות ועבדו את האירוע אסינכרונית, נתבו לפי <code>X-Gambot-Event</code>, והשתמשו במזהה ההודעה שב-<code>meta_obj</code> ל-idempotency (מניעת כפילויות). <strong>מדיה (תמונות, קבצים, הודעות קוליות):</strong> אחסון המדיה פרטי, ולכן כל הודעה נכנסת עם מדיה מוסיפה לאירוע רשימת <code>media[]</code> — בכל פריט <code>metaMediaId</code>, <code>from</code>, <code>type</code>, <code>mimeType</code>, <code>caption</code> ו-<code>downloadUrl</code> מוכן (גם מדיה שהעסק שלח מהאפליקציה, <code>smb_message_echoes</code>, מופיעה כאן עם <code>direction: "outbound"</code> ו-<code>to</code>). שלחו <code>GET</code> לכתובת הזו עם ה-Gambot Token (<code>Authorization: Bearer gmbt_…</code>) כדי לקבל את הקובץ — הוסיפו <code>?format=stream</code> לקבלת הקובץ עצמו, או <code>?format=json</code> לקישור חתום קצר-מועד (ראו <code>GET /media/meta/{metaMediaId}</code>).',
      en: 'For developers building a system/integration that needs to <strong>receive messages and updates back</strong> from Gambot in real time — e.g. to sync to your CRM/DB, trigger an agent, or update your app. Register your endpoint once (<code>POST /webhooks/forward</code>) and Gambot POSTs every matching event as it happens — inbound messages, message statuses, template updates and, on Coexistence connections, messages the business sent from the WhatsApp Business app and contact changes (<code>smb_message_echoes</code>, <code>smb_app_state_sync</code>). This is the <em>system</em> webhook: Meta sends to us, we forward to you — no Meta Graph subscription to manage on your side. Best practice: verify each request against the <code>Authorization</code> header you configured, return 2xx quickly and process the event asynchronously, route on <code>X-Gambot-Event</code>, and use the message id inside <code>meta_obj</code> for idempotency (de-duplication). <strong>Media (images, files, voice notes):</strong> media storage is private, so every inbound media message adds a <code>media[]</code> list to the event — each item has <code>metaMediaId</code>, <code>from</code>, <code>type</code>, <code>mimeType</code>, <code>caption</code> and a ready <code>downloadUrl</code> (media the business sent from the app, <code>smb_message_echoes</code>, is listed here too, with <code>direction: "outbound"</code> and <code>to</code>). <code>GET</code> that URL with your Gambot Token (<code>Authorization: Bearer gmbt_…</code>) to get the file — add <code>?format=stream</code> for the bytes, or <code>?format=json</code> for a short-lived signed link (see <code>GET /media/meta/{metaMediaId}</code>).',
    },
    endpoints: [
      {
        method: 'POST',
        path: '/webhooks/forward',
        scope: 'webhooks:write',
        summary: {
          he: 'רישום (או עדכון) webhook: מגדיר את כתובת היעד שאליה גמבוט תעביר אירועים. שקול-ערך פרוגרמטי למסך הגדרות → העברת אירועים (Webhook). כשמופעל — חובה כתובת http(s) תקינה.',
          en: 'Register (or update) a webhook: sets the destination URL Gambot forwards events to. Programmatic equivalent of Settings → Event Forwarding (Webhook). When enabled, a valid http(s) URL is required.',
        },
        params: [
          { name: 'url', in: 'body', type: 'string', required: true, desc: { he: 'כתובת היעד שתקבל POST-ים (מומלץ https). לדוגמה https://your-server.com/webhook.', en: 'Destination URL that will receive POSTs (https recommended), e.g. https://your-server.com/webhook.' } },
          { name: 'authHeader', in: 'body', type: 'string', required: false, desc: { he: 'ערך שיישלח מילולית ככותרת Authorization בכל קריאה (למשל "Bearer my-secret"). אמתו אותו אצלכם.', en: 'Value sent verbatim as the Authorization header on every call (e.g. "Bearer my-secret"). Verify it on your side.' } },
          { name: 'events', in: 'body', type: 'object', required: false, desc: { he: 'אילו אירועים להעביר: { incomingMessage, messageStatus, templateStatus, other } — כולם boolean, ברירת מחדל true (הכל). other = כל אירוע אחר של Meta, כולל הודעות שנשלחו מאפליקציית WhatsApp Business (smb_message_echoes), עדכוני אנשי קשר (smb_app_state_sync) והיסטוריה (history). אפשר גם לשלוח אותם ברמת השורש.', en: 'Which events to forward: { incomingMessage, messageStatus, templateStatus, other } — all boolean, default true (everything). other = every other Meta event, including messages sent from the WhatsApp Business app (smb_message_echoes), contact updates (smb_app_state_sync) and history (history). May also be sent at the top level.' } },
          { name: 'subscribe', in: 'body', type: 'string[]', required: false, desc: { he: 'אירועי מסמכים/טפסים/תשלומים לקבלה באותה כתובת (כבויים כברירת מחדל): signature.signed, document.submitted, form.submitted, payment.succeeded, invoice.issued. מחליף את הרשימה הנוכחית; ללא שליחה — הרשימה נשארת. אפשר גם דגלי boolean ב-events: signatureSigned, documentSubmitted, formSubmitted, paymentSucceeded, invoiceIssued.', en: 'Documents/forms/payments events to ALSO receive at the same URL (off by default): signature.signed, document.submitted, form.submitted, payment.succeeded, invoice.issued. Replaces the current list; omit to keep it. You can also use boolean flags inside events: signatureSigned, documentSubmitted, formSubmitted, paymentSucceeded, invoiceIssued.' } },
        ],
        request: `{
  "url": "https://your-server.com/webhook",
  "authHeader": "Bearer my-secret",
  "events": { "incomingMessage": true, "messageStatus": true, "templateStatus": true, "other": true },
  "subscribe": ["signature.signed", "form.submitted", "payment.succeeded", "invoice.issued"]
}`,
        curl: curl('POST', '/webhooks/forward', `{ "url": "https://your-server.com/webhook", "authHeader": "Bearer my-secret" }`),
        response: `{
  "success": true,
  "message": "Webhook registered. Matching events will be POSTed to this URL as they occur.",
  "data": {
    "registered": true,
    "url": "https://your-server.com/webhook",
    "hasAuthHeader": true,
    "events": { "incomingMessage": true, "messageStatus": true, "templateStatus": true, "other": true }
  }
}`,
        notes: {
          he: 'המטען שתקבלו הוא "מעטפה": { type, event, types[], organization, receivedAt, meta_obj } כאשר meta_obj הוא ה-payload המקורי של מטא. בנוסף ל-Authorization נשלחות הכותרות X-Gambot-Organization ו-X-Gambot-Event. אירועים עסקיים (בהרשמה עם subscribe) מגיעים במעטפה { type, event, eventId, organization, receivedAt, data } במקום meta_obj, עם הכותרת X-Gambot-Message-Id = "<event>:<eventId>" למניעת כפילויות. data: signature.signed / document.submitted → { documentId, documentName, templateId, fillOnly, documentUrl, contactId, signer:{name,phone,email}, fields:{…}, signedAt }; form.submitted → { formId, formTitle, submissionId, submitter:{name,phone,email}, fields:{…}, submittedAt }; payment.succeeded → { transactionId, amount, currency, description, customer:{name,phone,email}, provider, entityType, entityId, paidAt }; invoice.issued → { invoiceId, type, documentNumber, total, currency, customerName, customerEmail, paymentStatus, issuedAt, … }. מסירה שנכשלה נוסה שוב כ-24 שעות.',
          en: 'The payload you receive is an "envelope": { type, event, types[], organization, receivedAt, meta_obj } where meta_obj is Meta\'s original payload. Alongside Authorization we also send X-Gambot-Organization and X-Gambot-Event headers. BUSINESS EVENTS (opt-in via subscribe) use { type, event, eventId, organization, receivedAt, data } instead of meta_obj, with X-Gambot-Message-Id = "<event>:<eventId>" for de-duplication. data: signature.signed / document.submitted → { documentId, documentName, templateId, fillOnly, documentUrl, contactId, signer:{name,phone,email}, fields:{…}, signedAt }; form.submitted → { formId, formTitle, submissionId, submitter:{name,phone,email}, fields:{…}, submittedAt }; payment.succeeded → { transactionId, amount, currency, description, customer:{name,phone,email}, provider, entityType, entityId, paidAt }; invoice.issued → { invoiceId, type, documentNumber, total, currency, customerName, customerEmail, paymentStatus, issuedAt, … }. Failed deliveries are retried for ~24h.',
        },
      },
      {
        method: 'GET',
        path: '/webhooks/forward',
        scope: 'webhooks:read',
        summary: {
          he: 'קריאת הרישום הנוכחי: האם מופעל, כתובת היעד, האם מוגדרת כותרת Authorization, ואילו אירועים מועברים.',
          en: 'Read the current registration: whether enabled, the destination URL, whether an auth header is set, and which events are forwarded.',
        },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/webhooks/forward" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{
  "success": true,
  "data": {
    "enabled": true,
    "url": "https://your-server.com/webhook",
    "hasAuthHeader": true,
    "events": { "incomingMessage": true, "messageStatus": true, "templateStatus": true, "other": true }
  }
}`,
      },
      {
        method: 'DELETE',
        path: '/webhooks/forward',
        scope: 'webhooks:write',
        summary: {
          he: 'ביטול רישום (השבתת ההעברה). הכתובת וההגדרות נשמרות, כך שהפעלה מחדש היא POST יחיד.',
          en: 'Unregister (disable forwarding). The URL/settings are kept, so re-enabling is a single POST.',
        },
        params: [],
        request: null,
        curl: curl('DELETE', '/webhooks/forward'),
        response: `{ "success": true, "message": "Webhook unregistered (event forwarding disabled).", "data": { "registered": false } }`,
      },
      {
        method: 'POST',
        path: '/webhooks/test',
        scope: 'webhooks:write',
        summary: {
          he: 'שליחת אירוע-דוגמה (incoming_message מסומן test:true) לכתובת הרשומה — או לכתובת שתעבירו בגוף — והחזרת תוצאת המסירה. מושלם לוודא שנקודת הקצה שלכם מקבלת את הקריאות. המסירה נרשמת בלוג.',
          en: 'Send a sample event (an incoming_message flagged test:true) to the registered URL — or to a URL you pass in the body — and return the delivery result. Perfect for verifying your endpoint receives the calls. The attempt is recorded in the delivery log.',
        },
        params: [
          { name: 'url', in: 'body', type: 'string', required: false, desc: { he: 'כתובת לבדיקה במקום הרשומה (מאפשר לבדוק לפני רישום).', en: 'Override URL to test instead of the registered one (lets you test before registering).' } },
          { name: 'authHeader', in: 'body', type: 'string', required: false, desc: { he: 'כותרת Authorization לשליחה בבדיקת ה-URL החלופי.', en: 'Authorization header to send with the override URL test.' } },
          { name: 'event', in: 'body', type: 'string', required: false, desc: { he: 'שם אירוע עסקי (למשל signature.signed) — שולח דוגמה במבנה האמיתי של אותו אירוע.', en: 'A business event name (e.g. signature.signed) — sends a sample in that event\'s real shape.' } },
          { name: 'channel', in: 'body', type: 'string', required: false, desc: { he: 'instagram או messenger — שולח דוגמה של הודעה ישירה נכנסת מהערוץ הזה (עם channel ו-message) במקום דוגמת WhatsApp.', en: 'instagram or messenger — sends a sample incoming direct message of that channel (with channel and message) instead of the WhatsApp sample.' } },
        ],
        request: `{ "url": "https://your-server.com/webhook" }`,
        curl: curl('POST', '/webhooks/test', `{ "url": "https://your-server.com/webhook" }`),
        response: `{
  "success": true,
  "message": "Test event delivered successfully.",
  "data": {
    "delivered": true,
    "statusCode": 200,
    "durationMs": 142,
    "responsePreview": "ok",
    "sentEnvelope": { "type": "incoming_message", "event": "incoming_message", "organization": "your-org", "test": true, "meta_obj": { } }
  }
}`,
        notes: {
          he: 'טיפ: לבדיקה מהירה בלי שרת משלכם — צרו כתובת חד-פעמית ב-webhook.site והעבירו אותה כ-url; תראו את הקריאה מגיעה שם בזמן אמת.',
          en: 'Tip: for a quick test without your own server — create a throwaway URL at webhook.site and pass it as url; you\'ll see the call arrive there in real time.',
        },
      },
    ],
  },
  {
    id: 'connections',
    title: { he: 'חיבורים (אינטגרציות)', en: 'Connections (Integrations)' },
    description: {
      he: 'רשימת האינטגרציות המחוברות של הארגון — בדיוק כמו הגדרות → חיבורים: חשבונות מייל ויומן (Google/Microsoft OAuth), דפי פייסבוק ל-Lead Ads, חיבורי חנות/CRM, וכן מספרי ה-WhatsApp של הארגון. מוחזר <strong>מידע לא-רגיש בלבד</strong> (מזהים, ספק, סטטוס, אימייל החשבון) — טוקנים וסודות אף פעם לא נחשפים. השתמשו ב-<code>id</code> של חיבור כ-connectionId בקריאות אחרות (למשל טפסי ליד/יומן/שליחת מייל).',
      en: 'List the organization\'s connected integrations — exactly like Settings → Connections: email & calendar OAuth accounts (Google/Microsoft), Facebook Lead Ads pages, shop/CRM links, and the org\'s WhatsApp numbers. Only <strong>non-secret metadata</strong> is returned (ids, provider, status, account email) — tokens/secrets are never exposed. Use a connection\'s <code>id</code> as connectionId in other calls (e.g. lead forms / calendar / sending email).',
    },
    endpoints: [
      {
        method: 'GET', path: '/connections', scope: 'connections:read',
        summary: { he: 'הצגת כל החיבורים של הארגון + מספרי ה-WhatsApp. ?type= מסנן לפי סוג חיבור (למשל FacebookLeadAds).', en: 'List all of the org\'s connections + WhatsApp numbers. ?type= filters by connectionType (e.g. FacebookLeadAds).' },
        params: [
          { name: 'type', in: 'query', type: 'string', required: false, desc: { he: 'סינון לפי connectionType, למשל FacebookLeadAds.', en: 'Filter by connectionType, e.g. FacebookLeadAds.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/connections" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 2, "connections": [ { "id": "conn_abc", "kind": "oauth", "provider": "google", "name": "Google Calendar & Gmail", "status": "connected", "email": "me@company.com" } ], "whatsappNumbers": [ { "id": "1029384756", "kind": "whatsapp", "provider": "meta", "displayNumber": "+972 50-000-0000", "isPrimary": true } ] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_list_connections({})` },
        ],
      },
    ],
  },
  {
    id: 'email',
    title: { he: 'אימייל (שליחה + קמפיינים)', en: 'Email (Send + Campaigns)' },
    description: {
      he: 'שליחת מייל בודד וקמפייני דיוור במייל דרך תיבת ה-Google/Microsoft המחוברת (הגדרות → חיבורים). הריצו GET /connections כדי לראות אילו ספקים מחוברים. קמפייני מייל רצים על אותו מנוע שליחה עמיד ומתחדש כמו באפליקציה — בטוח לכמויות גדולות וללא כפילויות.',
      en: 'Send a single email and run email marketing campaigns over a connected Google/Microsoft mailbox (Settings → Connections). Use GET /connections to see which providers are wired up. Email campaigns run on the same durable, resumable engine as the app — safe for large audiences, no duplicates.',
    },
    endpoints: [
      {
        method: 'POST', path: '/email/send', scope: 'email:send',
        summary: { he: 'שליחת מייל בודד. HTML כברירת מחדל (isHtml=false לטקסט). ספק אופציונלי: google/microsoft או connectionId.', en: 'Send a single email. HTML by default (isHtml=false for plain text). Optional provider: google/microsoft or a connectionId.' },
        params: [
          { name: 'to', in: 'body', type: 'string', required: true, desc: { he: 'כתובת הנמען.', en: 'Recipient email.' } },
          { name: 'subject', in: 'body', type: 'string', required: true, desc: { he: 'נושא.', en: 'Subject.' } },
          { name: 'body', in: 'body', type: 'string', required: true, desc: { he: 'גוף ההודעה (HTML כברירת מחדל).', en: 'Body (HTML by default).' } },
          { name: 'isHtml', in: 'body', type: 'bool', required: false, desc: { he: 'האם הגוף HTML (ברירת מחדל true).', en: 'Whether body is HTML (default true).' } },
          { name: 'cc', in: 'body', type: 'string[]', required: false, desc: { he: 'עותק (CC).', en: 'CC recipients.' } },
          { name: 'bcc', in: 'body', type: 'string[]', required: false, desc: { he: 'עותק מוסתר (BCC).', en: 'BCC recipients.' } },
          { name: 'provider', in: 'body', type: 'string', required: false, desc: { he: 'תיבה לשליחה: google/microsoft או connectionId. ריק ⇒ הראשונה הזמינה.', en: 'Mailbox to send from: google/microsoft or a connectionId. Blank ⇒ first available.' } },
          { name: 'attachments', in: 'body', type: 'object[]', required: false, desc: { he: 'קבצים מצורפים: [{ name?, contentType?, url | contentBase64 }]. עד 10 קבצים ו-10MB בסך הכול. url = קובץ ציבורי (למשל ה-url שמחזיר POST /email/media עם kind=attachment), contentBase64 = הקובץ עצמו.', en: 'File attachments: [{ name?, contentType?, url | contentBase64 }]. Up to 10 files and 10MB in total. url = a public file (e.g. the url returned by POST /email/media with kind=attachment), contentBase64 = the file itself.' } },
        ],
        request: `{
  "to": "customer@example.com",
  "subject": "Your quote",
  "body": "<p>Hi, your quote is attached.</p>",
  "isHtml": true,
  "attachments": [
    { "name": "quote.pdf", "url": "https://example.com/files/quote.pdf" }
  ]
}`,
        curl: curl('POST', '/email/send', `{ "to": "customer@example.com", "subject": "Your quote", "body": "<p>Hi!</p>", "attachments": [{ "name": "quote.pdf", "url": "https://example.com/files/quote.pdf" }] }`),
        response: `{ "success": true, "message": "Email sent.", "data": { "messageId": "…", "provider": "microsoft", "sentAt": "2026-07-01T09:00:00Z", "attachmentCount": 1 } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_send_email({\n  to: "customer@example.com",\n  subject: "Your quote",\n  body: "<p>Hi!</p>"\n})` },
        ],
      },
      {
        method: 'POST', path: '/email/media', scope: 'email:write',
        summary: { he: 'אחסון קובץ לשימוש במייל (עד 10MB, כל סוג קובץ). kind=attachment (ברירת מחדל) מחזיר אובייקט attachment להעברה ב-attachments של שליחה / קמפיין; kind=image מחזיר url ו-markdown לתמונה בתוך גוף המייל.', en: 'Host a file for use in an email (up to 10MB, any file type). kind=attachment (default) returns an attachment object to pass in the attachments of a send / campaign; kind=image returns a url and markdown for an image inside the email body.' },
        params: [
          { name: 'url', in: 'body', type: 'string', required: false, desc: { he: 'כתובת ציבורית של הקובץ (Gambot מורידה ומאחסנת אותו). או contentBase64.', en: 'Public url of the file (Gambot downloads and re-hosts it). Or contentBase64.' } },
          { name: 'contentBase64', in: 'body', type: 'string', required: false, desc: { he: 'תוכן הקובץ ב-base64 (חלופה ל-url).', en: 'The file content, base64-encoded (alternative to url).' } },
          { name: 'fileName', in: 'body', type: 'string', required: false, desc: { he: 'שם הקובץ כולל סיומת (למשל quote.pdf).', en: 'File name incl. extension (e.g. quote.pdf).' } },
          { name: 'contentType', in: 'body', type: 'string', required: false, desc: { he: 'סוג MIME; מנוחש מהסיומת אם לא נשלח.', en: 'MIME type; guessed from the extension when omitted.' } },
          { name: 'kind', in: 'body', type: 'string', required: false, desc: { he: 'attachment (ברירת מחדל) או image.', en: 'attachment (default) or image.' } },
        ],
        request: `{
  "url": "https://example.com/files/quote.pdf",
  "fileName": "quote.pdf",
  "kind": "attachment"
}`,
        curl: curl('POST', '/email/media', `{ "url": "https://example.com/files/quote.pdf", "fileName": "quote.pdf" }`),
        response: `{ "success": true, "message": "File hosted.", "data": { "kind": "attachment", "url": "https://…", "name": "quote.pdf", "contentType": "application/pdf", "size": 48213, "attachment": { "name": "quote.pdf", "contentType": "application/pdf", "url": "https://…" } } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_upload_email_media({\n  url: "https://example.com/files/quote.pdf",\n  fileName: "quote.pdf",\n  kind: "attachment"\n})` },
        ],
      },
      {
        method: 'GET', path: '/email/campaigns', scope: 'email:read',
        summary: { he: 'הצגת כל קמפייני המייל של הארגון.', en: 'List all email campaigns for the organization.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/email/campaigns" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 1, "items": [ { "CampaignId": "ec_123", "CampaignName": "July newsletter", "Status": "Draft" } ] } }`,
      },
      {
        method: 'GET', path: '/email/campaigns/{campaignId}', scope: 'email:read',
        summary: { he: 'קמפיין מייל בודד.', en: 'A single email campaign.' },
        params: [
          { name: 'campaignId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקמפיין.', en: 'Campaign id.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/email/campaigns/CAMPAIGN_ID" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "CampaignId": "ec_123", "CampaignName": "July newsletter", "Status": "Draft" } }`,
      },
      {
        method: 'POST', path: '/email/campaigns', scope: 'email:write',
        summary: { he: 'יצירת קמפיין מייל. תוכן: templateId או subject+body מוטבעים. קהל: contactFilters (סגמנט CRM) או excelRecipients. run=true יוצר ושולח מיד.', en: 'Create an email campaign. Content: a templateId or inline subject+body. Audience: contactFilters (CRM segment) or excelRecipients. run=true creates AND sends now.' },
        params: [
          { name: 'campaignName', in: 'body', type: 'string', required: true, desc: { he: 'שם הקמפיין.', en: 'Campaign name.' } },
          { name: 'templateId', in: 'body', type: 'string', required: false, desc: { he: 'תבנית מייל שמורה (או subject+body).', en: 'Saved email template (or subject+body).' } },
          { name: 'subject', in: 'body', type: 'string', required: false, desc: { he: 'נושא מוטבע.', en: 'Inline subject.' } },
          { name: 'body', in: 'body', type: 'string', required: false, desc: { he: 'גוף HTML מוטבע.', en: 'Inline HTML body.' } },
          { name: 'provider', in: 'body', type: 'string', required: false, desc: { he: 'תיבה לשליחה: google/microsoft או connectionId.', en: 'Mailbox: google/microsoft or a connectionId.' } },
          { name: 'attachments', in: 'body', type: 'object[]', required: false, desc: { he: 'קבצים מצורפים לכל מייל (תוכן מוטבע בלבד): [{ name, contentType, url }] — ה-attachment שמחזיר POST /email/media. בקמפיין עם templateId הקבצים נמצאים על התבנית.', en: 'Files attached to every email (inline content only): [{ name, contentType, url }] — the attachment returned by POST /email/media. For a templateId campaign the files live on the template.' } },
          { name: 'contactFilters', in: 'body', type: 'object', required: false, desc: { he: 'סגמנט CRM: { filters:[…], logic:"AND" }.', en: 'CRM segment: { filters:[…], logic:"AND" }.' } },
          { name: 'excelRecipients', in: 'body', type: 'object[]', required: false, desc: { he: 'נמענים מפורשים: [{ email, name, variables }].', en: 'Explicit recipients: [{ email, name, variables }].' } },
          { name: 'run', in: 'body', type: 'bool', required: false, desc: { he: 'יצירה ושליחה מיידית בקריאה אחת.', en: 'Create AND send now in one call.' } },
        ],
        request: `{
  "campaignName": "July newsletter",
  "subject": "What's new in July",
  "body": "<h1>Hello!</h1>",
  "contactFilters": { "filters": [ { "filterType": "group", "operator": "equals", "groupValue": ["VIP"] } ], "logic": "OR" },
  "run": true
}`,
        curl: curl('POST', '/email/campaigns', `{ "campaignName": "July newsletter", "subject": "Hi", "body": "<h1>Hello</h1>", "run": true }`),
        response: `{ "success": true, "message": "Email campaign created and run started.", "data": { "campaignId": "ec_123", "status": "Running" } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_create_email_campaign({\n  campaignName: "July newsletter",\n  subject: "Hi",\n  body: "<h1>Hello</h1>",\n  contactFilters: { filters: [{ filterType: "group", operator: "equals", groupValue: ["VIP"] }], logic: "OR" },\n  run: true\n})` },
        ],
      },
      {
        method: 'POST', path: '/email/campaigns/{campaignId}/run', scope: 'email:run',
        summary: { he: 'הרצת (שליחת) קמפיין מייל שמור עכשיו. מנוע עמיד ומתחדש — בטוח לכמויות גדולות וללא כפילויות.', en: 'Run (send) a saved email campaign now. Durable, resumable engine — safe for large audiences, no duplicates.' },
        params: [
          { name: 'campaignId', in: 'path', type: 'string', required: true, desc: { he: 'מזהה הקמפיין.', en: 'Campaign id.' } },
        ],
        request: null,
        curl: curl('POST', '/email/campaigns/CAMPAIGN_ID/run', ``),
        response: `{ "success": true, "message": "Email campaign run started.", "data": { "campaignId": "ec_123", "status": "Running" } }`,
      },
    ],
  },
  {
    id: 'calendar',
    title: { he: 'יומן', en: 'Calendar' },
    description: {
      he: 'קריאת אירועי יומן מיומן Google/Microsoft מחובר (הגדרות → חיבורים). בחרו יומן דרך provider (google/microsoft או connectionId; ריק ⇒ היומן המחובר הראשון).',
      en: 'Read calendar events from a connected Google/Microsoft calendar (Settings → Connections). Pick a calendar via provider (google/microsoft or a connectionId; blank ⇒ the first connected calendar).',
    },
    endpoints: [
      {
        method: 'GET', path: '/calendar/events', scope: 'calendar:read',
        summary: { he: 'אירועי יומן בטווח תאריכים. ברירת מחדל: החודש הנוכחי.', en: 'Calendar events in a date range. Default: the current month.' },
        params: [
          { name: 'provider', in: 'query', type: 'string', required: false, desc: { he: 'איזה יומן: google/microsoft או connectionId. ריק ⇒ הראשון המחובר.', en: 'Which calendar: google/microsoft or a connectionId. Blank ⇒ first connected.' } },
          { name: 'startDate', in: 'query', type: 'string', required: false, desc: { he: 'תחילת טווח (ISO-8601). ברירת מחדל: תחילת החודש.', en: 'Range start (ISO-8601). Default: first of the month.' } },
          { name: 'endDate', in: 'query', type: 'string', required: false, desc: { he: 'סוף טווח (ISO-8601). ברירת מחדל: התחלה + חודש.', en: 'Range end (ISO-8601). Default: start + 1 month.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/calendar/events?startDate=2026-07-01&endDate=2026-07-31" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 1, "startDate": "2026-07-01T00:00:00Z", "endDate": "2026-07-31T00:00:00Z", "events": [ { "Id": "evt_1", "Provider": "google", "Title": "Demo call", "StartDateTime": "2026-07-03T10:00:00Z", "EndDateTime": "2026-07-03T10:30:00Z" } ] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_list_calendar_events({ startDate: "2026-07-01", endDate: "2026-07-31" })` },
        ],
      },
    ],
  },
  {
    id: 'leadforms',
    title: { he: 'טפסי ליד (Facebook Lead Ads)', en: 'Lead Forms (Facebook Lead Ads)' },
    description: {
      he: 'גילוי דפי הפייסבוק וטפסי ה-Lead שמחוברים, ויצירת בוט שמגיב אוטומטית ברגע שמגיע ליד חדש מטופס. הזרימה: (1) הציגו חיבורים, (2) הציגו את טפסי הליד של דף, (3) צרו בוט עם טריגר FacebookLeadAds — כאן דרך /bots/facebook-lead-reply. שדות הליד זמינים כ-placeholders (למשל <code>{{Step_1_facebook_lead_data_full_name}}</code>).',
      en: 'Discover the connected Facebook pages and their lead forms, then create a bot that auto-replies the moment a new lead arrives. Flow: (1) list connections, (2) list a page\'s lead forms, (3) create a bot with a FacebookLeadAds trigger — here via /bots/facebook-lead-reply. Lead fields are available as placeholders (e.g. <code>{{Step_1_facebook_lead_data_full_name}}</code>).',
    },
    endpoints: [
      {
        method: 'GET', path: '/leadforms/connections', scope: 'leadforms:read',
        summary: { he: 'הצגת דפי הפייסבוק המחוברים ל-Lead Ads. ה-connectionId מכל פריט משמש בקריאות הבאות.', en: 'List connected Facebook Lead Ads pages. Each item\'s connectionId is used in the next calls.' },
        params: [],
        request: null,
        curl: `curl "${API_BASE}/leadforms/connections" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "count": 1, "connections": [ { "connectionId": "conn_fb1", "provider": "facebook", "name": "My Page", "status": "active", "pageId": "123", "pageName": "My Page" } ] } }`,
      },
      {
        method: 'GET', path: '/leadforms', scope: 'leadforms:read',
        summary: { he: 'הצגת טפסי ה-Lead של דף מחובר. ?connectionId ריק ⇒ החיבור הראשון.', en: 'List the leadgen forms of a connected page. ?connectionId blank ⇒ the first connection.' },
        params: [
          { name: 'connectionId', in: 'query', type: 'string', required: false, desc: { he: 'מזהה חיבור Facebook Lead Ads. ריק ⇒ הראשון.', en: 'Facebook Lead Ads connection id. Blank ⇒ the first one.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/leadforms?connectionId=conn_fb1" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "connectionId": "conn_fb1", "pageId": "123", "count": 2, "forms": [ { "id": "form_1", "name": "Summer promo", "status": "ACTIVE" } ] } }`,
      },
      {
        method: 'POST', path: '/bots/facebook-lead-reply', scope: 'bots:write',
        summary: { he: 'יצירת בוט שמגיב אוטומטית לליד חדש מטופס פייסבוק. ספקו connectionId ומענה (replyTemplateName או replyText); formIds אופציונלי (ריק ⇒ כל טופס בדף).', en: 'Create a bot that auto-replies to a new Facebook lead-form lead. Provide connectionId and a reply (replyTemplateName or replyText); optional formIds (blank ⇒ any form on the page).' },
        params: [
          { name: 'name', in: 'body', type: 'string', required: true, desc: { he: 'שם הבוט.', en: 'Bot name.' } },
          { name: 'connectionId', in: 'body', type: 'string', required: true, desc: { he: 'מזהה חיבור Facebook Lead Ads.', en: 'Facebook Lead Ads connection id.' } },
          { name: 'formIds', in: 'body', type: 'string[]', required: false, desc: { he: 'מזהי טפסים ספציפיים. ריק ⇒ כל טופס בדף.', en: 'Specific form ids. Blank ⇒ any form on the page.' } },
          { name: 'replyTemplateName', in: 'body', type: 'string', required: false, desc: { he: 'תבנית WhatsApp מאושרת למענה. או replyText.', en: 'Approved WhatsApp template. Or replyText.' } },
          { name: 'replyText', in: 'body', type: 'string', required: false, desc: { he: 'מענה טקסט חופשי.', en: 'Free-text reply.' } },
          { name: 'status', in: 'body', type: 'string', required: false, desc: { he: 'active|inactive (ברירת מחדל active).', en: 'active|inactive (default active).' } },
        ],
        request: `{
  "name": "FB lead welcome",
  "connectionId": "conn_fb1",
  "formIds": ["form_1"],
  "replyTemplateName": "lead_welcome_new_customer_0626"
}`,
        curl: curl('POST', '/bots/facebook-lead-reply', `{ "name": "FB lead welcome", "connectionId": "conn_fb1", "replyTemplateName": "lead_welcome_new_customer_0626" }`),
        response: `{ "success": true, "message": "Bot created.", "data": { "botId": "bot_fb1", "name": "FB lead welcome", "status": "active" } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_create_facebook_lead_bot({\n  name: "FB lead welcome",\n  connectionId: "conn_fb1",\n  formIds: ["form_1"],\n  replyTemplateName: "lead_welcome_new_customer_0626"\n})` },
        ],
      },
    ],
  },
  {
    id: 'metaads',
    title: { he: 'Meta Ads — קמפיינים, עלות ליד ו-ROAS', en: 'Meta Ads — campaigns, cost per lead & ROAS' },
    description: {
      he: 'קריאה בלבד (scope <code>ads:read</code>) של נתוני הפרסום הממומן ב-Meta (פייסבוק ואינסטגרם) של ארגון שחיבר <strong>Facebook Lead Ads</strong> עם הרשאת מודעות, וניתוח ROI. הזרימה: (1) <code>GET /leadforms/connections</code> ← ה-<code>connectionId</code>, (2) <code>/ads/meta/accounts</code> לחשבונות המודעות, (3) <code>/ads/meta/campaigns</code> או <code>/ads/meta/insights</code> להוצאה, חשיפות, קליקים, לידים ועלות ליד, (4) <code>/ads/roi</code> לצד ה-CRM — כמה מהלידים קיבלו הצעה, נסגרו, ההכנסה ו-ROAS (הכנסה ÷ הוצאה). נקראים רק חשבונות המודעות ששמורים על החיבור; הטוקן לא חשוף. אלה קמפיינים <strong>ממומנים ב-Meta</strong> — לא קמפייני הדיוור של וואטסאפ (<code>/campaigns</code>). בלי חיבור/הרשאה: <code>NO_FACEBOOK_CONNECTION</code> / <code>FACEBOOK_REAUTH_REQUIRED</code> — אדם מחבר באפליקציה (חיבורים ← Facebook Lead Ads).',
      en: 'Read-only (scope <code>ads:read</code>) access to the Meta (Facebook / Instagram) paid-ads data of an organization that connected <strong>Facebook Lead Ads</strong> with ads access, plus ROI analysis. Flow: (1) <code>GET /leadforms/connections</code> → the <code>connectionId</code>, (2) <code>/ads/meta/accounts</code> for the ad accounts, (3) <code>/ads/meta/campaigns</code> or <code>/ads/meta/insights</code> for spend, impressions, clicks, leads and cost per lead, (4) <code>/ads/roi</code> for the CRM side — how many leads got a quote, were won, the revenue and ROAS (revenue ÷ spend). Only the ad accounts saved on the connection are read; the token is never exposed. These are <strong>Meta paid</strong> campaigns — not the WhatsApp broadcast campaigns (<code>/campaigns</code>). Without a connection / permission: <code>NO_FACEBOOK_CONNECTION</code> / <code>FACEBOOK_REAUTH_REQUIRED</code> — a person connects it in the app (Connections → Facebook Lead Ads).',
    },
    endpoints: [
      {
        method: 'GET', path: '/ads/meta/accounts', scope: 'ads:read',
        summary: { he: 'חשבונות המודעות של חיבור Facebook Lead Ads עם סטטוס חי (active / unsettled = בעיית תשלום / disabled), מטבע ואזור זמן. ?connectionId ריק ⇒ החיבור הראשון שיש בו חשבון מודעות.', en: 'The ad accounts behind a Facebook Lead Ads connection with live status (active / unsettled = payment problem / disabled), currency and time zone. ?connectionId blank ⇒ the first connection that has an ad account.' },
        params: [
          { name: 'connectionId', in: 'query', type: 'string', required: false, desc: { he: 'מזהה חיבור Facebook Lead Ads (מ-GET /leadforms/connections). ריק ⇒ הראשון עם חשבון מודעות.', en: 'Facebook Lead Ads connection id (from GET /leadforms/connections). Blank ⇒ the first with an ad account.' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/ads/meta/accounts?connectionId=conn_fb1" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "connectionId": "conn_fb1", "pageId": "123", "pageName": "My Page", "needsReauth": false, "count": 1, "accounts": [ { "adAccountId": "987654321", "name": "My Business Ads", "status": "active", "currency": "ILS", "timezone": "Asia/Jerusalem" } ] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_list_meta_ad_accounts({ connectionId: "conn_fb1" })` },
        ],
      },
      {
        method: 'GET', path: '/ads/meta/campaigns', scope: 'ads:read',
        summary: { he: 'קמפיינים ממומנים ב-Meta עם סטטוס, מטרה, תקציב וביצועי התקופה (הוצאה, חשיפות, קליקים, CTR, CPC, לידים, עלות ליד), מהיקר לזול. תקופה: from/to או days (ברירת מחדל 30, מקס׳ 400).', en: 'Meta paid campaigns with status, objective, budget and the period\'s performance (spend, impressions, clicks, CTR, CPC, leads, cost per lead), biggest spend first. Period: from/to or days (default 30, max 400).' },
        params: [
          { name: 'connectionId', in: 'query', type: 'string', required: false, desc: { he: 'מזהה חיבור. ריק ⇒ הראשון עם חשבון מודעות.', en: 'Connection id. Blank ⇒ the first with an ad account.' } },
          { name: 'adAccountId', in: 'query', type: 'string', required: false, desc: { he: 'חשבון מודעות אחד מתוך GET /ads/meta/accounts. ריק ⇒ כל חשבונות החיבור (עד 5).', en: 'One ad account from GET /ads/meta/accounts. Blank ⇒ all of the connection\'s accounts (up to 5).' } },
          { name: 'from', in: 'query', type: 'string', required: false, desc: { he: 'תחילת תקופה YYYY-MM-DD (שעון ישראל). גובר על days.', en: 'Period start YYYY-MM-DD (Israel time). Overrides days.' } },
          { name: 'to', in: 'query', type: 'string', required: false, desc: { he: 'סוף תקופה YYYY-MM-DD. ברירת מחדל היום.', en: 'Period end YYYY-MM-DD. Default today.' } },
          { name: 'days', in: 'query', type: 'integer', required: false, desc: { he: 'כמה ימים אחורה (ברירת מחדל 30).', en: 'How many days back (default 30).' } },
          { name: 'status', in: 'query', type: 'string', required: false, desc: { he: 'active | paused | archived | all (ברירת מחדל all).', en: 'active | paused | archived | all (default all).' } },
          { name: 'limit', in: 'query', type: 'integer', required: false, desc: { he: '1–200 (ברירת מחדל 50).', en: '1–200 (default 50).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/ads/meta/campaigns?connectionId=conn_fb1&days=30&status=active" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "connectionId": "conn_fb1", "period": { "from": "2026-11-22", "to": "2026-12-21" }, "adAccounts": ["987654321"], "currency": "ILS", "totals": { "spend": 4210.5, "impressions": 312000, "clicks": 6100, "ctr": 1.95, "cpc": 0.69, "leads": 138, "costPerLead": 30.51 }, "total": 6, "count": 6, "campaigns": [ { "adAccountId": "987654321", "campaignId": "120210000000001", "name": "Summer leads", "status": "active", "objective": "OUTCOME_LEADS", "dailyBudget": 150, "spend": 1980.4, "impressions": 140000, "clicks": 2900, "ctr": 2.07, "cpc": 0.68, "leads": 71, "costPerLead": 27.89, "currency": "ILS" } ] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_list_meta_campaigns({ connectionId: "conn_fb1", days: 30, status: "active" })` },
        ],
      },
      {
        method: 'GET', path: '/ads/meta/insights', scope: 'ads:read',
        summary: { he: 'שורות ביצועים ברמת account | campaign | adset | ad. daily=true — שורה ליום (מגמה); breakdown — publisher_platform (פייסבוק מול אינסטגרם) / platform_position / device_platform / age / gender / country. campaignId / adSetId מצמצמים.', en: 'Performance rows at account | campaign | adset | ad level. daily=true — one row per day (trend); breakdown — publisher_platform (Facebook vs Instagram) / platform_position / device_platform / age / gender / country. campaignId / adSetId narrow it.' },
        params: [
          { name: 'connectionId', in: 'query', type: 'string', required: false, desc: { he: 'מזהה חיבור. ריק ⇒ הראשון עם חשבון מודעות.', en: 'Connection id. Blank ⇒ the first with an ad account.' } },
          { name: 'adAccountId', in: 'query', type: 'string', required: false, desc: { he: 'חשבון מודעות אחד. ריק ⇒ כל חשבונות החיבור.', en: 'One ad account. Blank ⇒ all of the connection\'s accounts.' } },
          { name: 'level', in: 'query', type: 'string', required: false, desc: { he: 'account | campaign | adset | ad (ברירת מחדל campaign).', en: 'account | campaign | adset | ad (default campaign).' } },
          { name: 'campaignId', in: 'query', type: 'string', required: false, desc: { he: 'מזהה קמפיין ב-Meta (ספרות) לצמצום.', en: 'Meta campaign id (digits) to narrow to.' } },
          { name: 'adSetId', in: 'query', type: 'string', required: false, desc: { he: 'מזהה ad set ב-Meta (ספרות) לצמצום.', en: 'Meta ad set id (digits) to narrow to.' } },
          { name: 'from', in: 'query', type: 'string', required: false, desc: { he: 'תחילת תקופה YYYY-MM-DD. גובר על days.', en: 'Period start YYYY-MM-DD. Overrides days.' } },
          { name: 'to', in: 'query', type: 'string', required: false, desc: { he: 'סוף תקופה YYYY-MM-DD. ברירת מחדל היום.', en: 'Period end YYYY-MM-DD. Default today.' } },
          { name: 'days', in: 'query', type: 'integer', required: false, desc: { he: 'כמה ימים אחורה (ברירת מחדל 30).', en: 'How many days back (default 30).' } },
          { name: 'daily', in: 'query', type: 'boolean', required: false, desc: { he: 'true ⇒ שורה לכל יום (שדה date).', en: 'true ⇒ one row per day (a date field).' } },
          { name: 'breakdown', in: 'query', type: 'string', required: false, desc: { he: 'publisher_platform | platform_position | device_platform | age | gender | country.', en: 'publisher_platform | platform_position | device_platform | age | gender | country.' } },
          { name: 'limit', in: 'query', type: 'integer', required: false, desc: { he: '1–500 (ברירת מחדל 100).', en: '1–500 (default 100).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/ads/meta/insights?level=ad&days=14&breakdown=publisher_platform" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "connectionId": "conn_fb1", "period": { "from": "2026-12-08", "to": "2026-12-21" }, "adAccounts": ["987654321"], "currency": "ILS", "level": "ad", "breakdown": "publisher_platform", "totals": { "spend": 910.2, "leads": 31, "costPerLead": 29.36 }, "total": 2, "count": 2, "rows": [ { "adAccountId": "987654321", "campaignId": "120210000000001", "campaignName": "Summer leads", "adSetId": "120210000000002", "adSetName": "Israel 25-55", "adId": "120210000000003", "adName": "Video 1", "publisher_platform": "facebook", "spend": 640.1, "impressions": 52000, "clicks": 980, "leads": 22, "costPerLead": 29.1, "currency": "ILS" } ] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_meta_ad_insights({ level: "campaign", daily: true, days: 14 })` },
        ],
      },
      {
        method: 'GET', path: '/ads/roi', scope: 'ads:read',
        summary: { he: 'ROI שיווקי מה-CRM: לידים שנוצרו ב-N הימים האחרונים, כמה קיבלו הצעה / נסגרו / אבדו, הכנסה, ולשורות שהלידים שלהן נושאים מזהה מודעה של Meta — גם הוצאה, עלות ליד (cpl) ו-ROAS (הכנסה ÷ הוצאה), לפי ערוץ / קמפיין / מודעה / טופס. אותם מספרים כמו דוחות ← שיווק. בלי נתונים אישיים.', en: 'Marketing ROI from the CRM: leads created in the last N days, how many got a quote / were won / lost, revenue, and — for rows whose leads carry a Meta ad id — spend, cost per lead (cpl) and ROAS (revenue ÷ spend), by channel / campaign / ad / form. Same numbers as Reports → marketing. No personal data.' },
        params: [
          { name: 'days', in: 'query', type: 'integer', required: false, desc: { he: 'כמה ימים אחורה, 1–365 (ברירת מחדל 30).', en: 'How many days back, 1–365 (default 30).' } },
          { name: 'top', in: 'query', type: 'integer', required: false, desc: { he: 'כמה שורות בכל רשימה, 1–50 (ברירת מחדל 15).', en: 'Rows per list, 1–50 (default 15).' } },
        ],
        request: null,
        curl: `curl "${API_BASE}/ads/roi?days=30&top=10" \\\n  -H "Authorization: Bearer gmbt_YOUR_TOKEN"`,
        response: `{ "success": true, "data": { "period": { "from": "2026-11-21", "to": "2026-12-21", "days": 30 }, "totals": { "leads": 212, "quoted": 64, "won": 23, "lost": 31, "untouched": 12, "revenue": 58400, "conv": 10.8, "attributed": 140, "hasSpend": true, "spend": 4210, "cpl": 30.1, "roas": 13.87, "currency": "ILS" }, "channels": [ { "label": "פייסבוק", "leads": 140, "quoted": 45, "won": 17, "lost": 20, "untouched": 6, "conv": 12.1, "revenue": 41200, "hasSpend": true, "spend": 4210, "cpl": 30.1, "roas": 9.79 } ], "campaigns": [], "ads": [], "forms": [], "notes": ["..."] } }`,
        examples: [
          { label: { he: 'קריאת כלי MCP', en: 'MCP tool call' }, code: `gambot_get_ads_roi({ days: 30 })` },
        ],
      },
    ],
  },
];

// Flat scope list for the "permissions" reference.
export const API_SCOPES = [
  { scope: 'messages:send', he: 'שליחת הודעות ותבניות', en: 'Send messages and templates' },
  { scope: 'conversations:read', he: 'קריאת שיחות והודעות', en: 'Read conversations and messages' },
  { scope: 'library:read', he: 'קריאת ספריית המדיה (קבצים שאוחסנו בכוונה) וקבלת קישורים קבועים/זמניים — לא מדיה של שיחות', en: 'Read the media library (files stored on purpose) and get permanent/expiring links — not chat media' },
  { scope: 'library:write', he: 'העלאה, עדכון ומחיקה בספריית המדיה', en: 'Upload, update and delete media library files' },
  { scope: 'templates:read', he: 'קריאת תבניות', en: 'Read templates' },
  { scope: 'templates:write', he: 'יצירת תבניות', en: 'Create templates' },
  { scope: 'contacts:read', he: 'קריאת אנשי קשר', en: 'Read contacts' },
  { scope: 'contacts:write', he: 'יצירה/עדכון אנשי קשר', en: 'Create/update contacts' },
  { scope: 'leads:read', he: 'קריאת לידים', en: 'Read leads' },
  { scope: 'leads:write', he: 'יצירה/עדכון לידים', en: 'Create/update leads' },
  { scope: 'cases:read', he: 'קריאת פניות', en: 'Read cases' },
  { scope: 'cases:write', he: 'יצירה/עדכון פניות', en: 'Create/update cases' },
  { scope: 'tasks:read', he: 'קריאת משימות', en: 'Read tasks' },
  { scope: 'tasks:write', he: 'יצירה/עדכון משימות', en: 'Create/update tasks' },
  { scope: 'notes:read', he: 'קריאת הערות', en: 'Read notes' },
  { scope: 'customers:read', he: 'קריאת לקוחות, אנשי הקשר שלהם, תצוגת 360°, סיכום והגדרות לקוחות, מסמכים/פגישות/תשלומים וקבצים של לקוח', en: 'Read customers, their contacts, the 360° view, the summary and customer settings, and a customer\'s documents / meetings / payments / files' },
  { scope: 'customers:write', he: 'יצירה/עדכון/מחיקת לקוחות, שיוך אנשי קשר ורשומות, המרת איש קשר/ליד ללקוח, הערות, ייבוא, סטטוסים וקבצים/תיקיות של לקוח (משימה ללקוח דורשת גם tasks:write)', en: 'Create/update/delete customers, link contacts and records, convert a contact/lead to a customer, notes, import, statuses and a customer\'s files/folders (a task for a customer also needs tasks:write)' },
  { scope: 'quotes:read', he: 'קריאת הצעות מחיר', en: 'Read quotes' },
  { scope: 'quotes:write', he: 'יצירה/עדכון הצעות מחיר', en: 'Create/update quotes' },
  { scope: 'catalog:read', he: 'קריאת קטלוג והגדרות סריקת אתר', en: 'Read catalog and website-scan settings' },
  { scope: 'catalog:write', he: 'עדכון קטלוג, מלאי וסריקת אתר', en: 'Update catalog, stock and website scan' },
  { scope: 'invoices:read', he: 'קריאת חשבוניות', en: 'Read invoices' },
  { scope: 'invoices:write', he: 'יצירה/עדכון/הפקת חשבוניות', en: 'Create/update/issue invoices' },
  { scope: 'orders:read', he: 'קריאת הזמנות', en: 'Read orders' },
  { scope: 'orders:write', he: 'יצירה/עדכון הזמנות', en: 'Create/update orders' },
  { scope: 'signatures:read', he: 'קריאת מסמכי חתימה', en: 'Read signature documents' },
  { scope: 'signatures:write', he: 'יצירת בקשות חתימה ושליחת קישורי חתימה', en: 'Create signature requests and send signing links' },
  { scope: 'forms:read', he: 'קריאת טפסים והגשות', en: 'Read forms and submissions' },
  { scope: 'forms:write', he: 'שליחת קישור טופס ללקוח', en: 'Send a form link to a customer' },
  { scope: 'documents:read', he: 'קריאת תבניות מסמכים והגשות', en: 'Read document templates and submissions' },
  { scope: 'documents:write', he: 'שליחת מסמך (קישור מילוי) ללקוח', en: 'Send a document (fill link) to a customer' },
  { scope: 'users:read', he: 'קריאת משתמשים', en: 'Read users' },
  { scope: 'users:write', he: 'יצירה/עדכון/מחיקת משתמשים', en: 'Create/update/delete users' },
  { scope: 'campaigns:read', he: 'קריאת קמפיינים ותוצאות', en: 'Read campaigns and results' },
  { scope: 'campaigns:write', he: 'יצירה/עדכון/מחיקת קמפיינים', en: 'Create/update/delete campaigns' },
  { scope: 'campaigns:run', he: 'הרצת קמפיינים (כולל בדיקה)', en: 'Run campaigns (incl. test)' },
  { scope: 'bots:read', he: 'קריאת בוטים ואוטומציות', en: 'Read bots and automations' },
  { scope: 'bots:write', he: 'יצירה/עדכון/מחיקה/החלפת מצב בוטים', en: 'Create/update/delete/toggle bots' },
  { scope: 'onboarding:read', he: 'בדיקת ארגון + חיפוש מספרים + קישורי הצטרפות/תשלום', en: 'Check organization + search numbers + onboarding/payment links' },
  { scope: 'onboarding:write', he: 'יצירת חשבון (ניסיון או תשלום)', en: 'Create an account (trial or paid)' },
  { scope: 'billing:write', he: 'הוספת אמצעי תשלום (כרטיס שמור)', en: 'Add a payment method (card on file)' },
  { scope: 'waba:write', he: 'חיבור WhatsApp (Meta Embedded Signup)', en: 'Connect WhatsApp (Meta Embedded Signup)' },
  { scope: 'webhooks:read', he: 'קריאת רישום ה-webhook', en: 'Read the webhook registration' },
  { scope: 'webhooks:write', he: 'רישום/עדכון/מחיקה ובדיקה של webhook', en: 'Register/update/delete and test a webhook' },
  { scope: 'connections:read', he: 'קריאת חיבורים (אינטגרציות מחוברות)', en: 'Read connections (connected integrations)' },
  { scope: 'email:send', he: 'שליחת מייל בודד', en: 'Send a single email' },
  { scope: 'email:read', he: 'קריאת קמפייני מייל', en: 'Read email campaigns' },
  { scope: 'email:write', he: 'יצירת קמפייני מייל', en: 'Create email campaigns' },
  { scope: 'email:run', he: 'הרצת קמפייני מייל', en: 'Run email campaigns' },
  { scope: 'calendar:read', he: 'קריאת אירועי יומן', en: 'Read calendar events' },
  { scope: 'leadforms:read', he: 'קריאת דפים וטפסי ליד של פייסבוק', en: 'Read Facebook pages and lead forms' },
  { scope: 'ads:read', he: 'קריאת נתוני Meta Ads (הוצאה, קמפיינים, עלות ליד) ו-ROI/ROAS שיווקי — דורש חיבור Facebook Lead Ads עם הרשאת מודעות', en: 'Read Meta Ads data (spend, campaigns, cost per lead) and marketing ROI / ROAS — needs a Facebook Lead Ads connection with ads access' },
];

// Inbound message forwarding (webhook-out) — configurable in the Gambot UI OR via the API/MCP
// (see the "webhooks" section: POST/GET/DELETE /webhooks/forward + POST /webhooks/test).
export const API_INBOUND = {
  title: { he: 'העברת אירועים (Webhook)', en: 'Event Forwarding (Webhook)' },
  intro: {
    he: 'ניתן להגדיר ש-Gambot יעביר <strong>כל אירוע ש-Meta שולחת</strong> (הודעות נכנסות, סטטוסי הודעות, עדכוני תבניות ועוד) אל השרת שלכם. אנחנו <strong>עוטפים</strong> את הנתונים במעטפת JSON קטנה שמוסיפה <code>type</code> בשורש (סוג האירוע) ושומרת את ה-payload המקורי של Meta תחת <code>meta_obj</code> — כך שהצד שלכם יודע מיד מה קרה ללא ניתוח עמוק.',
    en: 'You can have Gambot forward <strong>every event Meta sends</strong> (incoming messages, message statuses, template updates and more) to your own server. We <strong>wrap</strong> the data in a small JSON envelope that adds a root <code>type</code> (the event kind) and keeps Meta\'s original payload under <code>meta_obj</code> — so your side instantly knows what happened without deep parsing.',
  },
  howTitle: { he: 'איך מפעילים', en: 'Enable it' },
  how: {
    he: 'בפאנל הניהול: <strong>הגדרות → כללי → העברת אירועים (Webhook)</strong>. סמנו את התיבה, הזינו כתובת URL (חובה), אופציונלית כותרת <code>Authorization</code>, ובחרו אילו אירועים להעביר. <strong>כברירת מחדל כל האירועים פעילים.</strong> אפשר גם לרשום פרוגרמטית דרך ה-API (<code>POST /webhooks/forward</code>) או דרך כלי ה-MCP (<code>gambot_register_webhook</code>) — ולבדוק עם <code>POST /webhooks/test</code>.',
    en: 'In the admin panel: <strong>Settings → General → Event Forwarding (Webhook)</strong>. Tick the checkbox, enter a URL (required), optionally an <code>Authorization</code> header, and choose which events to forward. <strong>By default all events are ON.</strong> You can also register programmatically via the API (<code>POST /webhooks/forward</code>) or the MCP tool (<code>gambot_register_webhook</code>) — and verify with <code>POST /webhooks/test</code>.',
  },
  requestTitle: { he: 'מה מקבלים', en: 'What you receive' },
  request: {
    he: 'עבור כל אירוע אנחנו שולחים <code>POST</code> אל ה-URL שלכם עם המעטפת (הנתונים המקוריים של Meta תחת <code>meta_obj</code>) והכותרות. השדה <code>type</code> (וגם הכותרת <code>X-Gambot-Event</code>) מציין את סוג האירוע — הרשימה המלאה בטבלה הבאה.',
    en: 'For each event we send a <code>POST</code> to your URL with the envelope (Meta\'s original data under <code>meta_obj</code>) and the headers. The <code>type</code> field (and the <code>X-Gambot-Event</code> header) tells you the event kind — the full list is in the next table.',
  },
  eventsTitle: { he: 'סוגי האירועים (type)', en: 'Event types (type)' },
  eventsNote: {
    he: 'חיבור <strong>Coexistence</strong> (מספר שפועל גם באפליקציית WhatsApp Business) מוסיף שלושה אירועים: הודעות שהעסק שלח מהאפליקציה (<code>smb_message_echoes</code>), שינויים באנשי קשר (<code>smb_app_state_sync</code>) וייבוא היסטוריית שיחות (<code>history</code>). הם, וכל אירוע אחר של Meta, מועברים לפי המתג <code>other</code> (<strong>"אירועים נוספים ממטא"</strong> בהגדרות), שפעיל כברירת מחדל — אם כיביתם אותו לא תקבלו אותם. אירוע ש-Meta שולחת ואינו ברשימה מועבר כמות שהוא, וה-<code>type</code> שלו הוא שם ה-<code>field</code>.',
    en: '<strong>Coexistence</strong> connections (a number that also runs in the WhatsApp Business app) add three events: messages the business sent from the app (<code>smb_message_echoes</code>), contact changes (<code>smb_app_state_sync</code>) and chat-history import (<code>history</code>). They, and every other Meta event, follow the <code>other</code> switch (<strong>"Other Meta events"</strong> in Settings), which is ON by default — turn it off and you will not receive them. An event Meta sends that is not listed is forwarded as-is, and its <code>type</code> is the <code>field</code> name.',
  },
  events: [
    { type: 'incoming_message', toggle: 'incomingMessage', he: 'הודעה נכנסת מלקוח — <code>value.messages[]</code>. הודעות עם מדיה מקבלות גם <code>media[]</code> בשורש המעטפת.', en: 'Message received from a customer — <code>value.messages[]</code>. Media messages also get a <code>media[]</code> list at the envelope root.' },
    { type: 'incoming_message (channel: instagram | messenger)', toggle: 'incomingMessage', he: '<strong>הודעה ישירה נכנסת מ-Instagram או Messenger</strong> (אותו מתג כמו הודעה נכנסת). בשורש המעטפת יש <code>channel</code> (<code>instagram</code> / <code>messenger</code>) ו-<code>message</code> מנורמל: <code>chatKey</code> (המזהה לשליחת תשובה ב-<code>POST /social/messages/send-text</code>), <code>text</code>, <code>messageId</code>, <code>messageType</code> (<code>regular</code> / <code>buttonClick</code>), <code>attachments[]</code>. נתוני Meta המקוריים ב-<code>meta_obj.entry[].messaging[]</code> — אין שם <code>changes</code>, לכן בדקו קודם את <code>channel</code>. אירועי WhatsApp אינם נושאים <code>channel</code>. סטטוס מסירה / קריאה / הד של הודעות יוצאות לא מועברים — קראו אותם ב-<code>GET /social/conversations/{chatKey}/messages</code>.', en: '<strong>An incoming Instagram or Messenger direct message</strong> (same switch as an incoming message). The envelope root carries <code>channel</code> (<code>instagram</code> / <code>messenger</code>) and a normalized <code>message</code>: <code>chatKey</code> (the id you answer with via <code>POST /social/messages/send-text</code>), <code>text</code>, <code>messageId</code>, <code>messageType</code> (<code>regular</code> / <code>buttonClick</code>), <code>attachments[]</code>. Meta\'s original data is under <code>meta_obj.entry[].messaging[]</code> — there is no <code>changes</code> there, so check <code>channel</code> first. WhatsApp events carry no <code>channel</code>. Delivery / read receipts and echoes of outgoing messages are not forwarded — read them from <code>GET /social/conversations/{chatKey}/messages</code>.' },
    { type: 'message_status', toggle: 'messageStatus', he: 'סטטוס הודעה שנשלחה: נשלח / נמסר / נקרא / נכשל — <code>value.statuses[]</code>.', en: 'Status of a sent message: sent / delivered / read / failed — <code>value.statuses[]</code>.' },
    { type: 'template_status_update', toggle: 'templateStatus', he: 'שינוי או אישור של תבנית (APPROVED / REJECTED / PAUSED…).', en: 'Template change or approval (APPROVED / REJECTED / PAUSED…).' },
    { type: 'template_category_update', toggle: 'templateStatus', he: 'שינוי קטגוריה של תבנית (למשל UTILITY ← MARKETING).', en: 'Template category change (e.g. UTILITY → MARKETING).' },
    { type: 'template_quality_update', toggle: 'templateStatus', he: 'שינוי באיכות / דירוג של תבנית.', en: 'Template quality rating change.' },
    { type: 'smb_message_echoes', toggle: 'other', he: '<strong>הודעה שהעסק שלח מאפליקציית WhatsApp Business</strong> (Coexistence) — <code>value.message_echoes[]</code>: <code>from</code> = מספר העסק, <code>to</code> = הלקוח, <code>id</code>, <code>type</code>, ותוכן ההודעה. עריכה מגיעה כ-<code>type: "edit"</code> ומחיקה כ-<code>type: "revoke"</code> עם <code>original_message_id</code>. מדיה מקבלת <code>media[]</code> עם <code>direction: "outbound"</code>.', en: '<strong>A message the business sent from the WhatsApp Business app</strong> (Coexistence) — <code>value.message_echoes[]</code>: <code>from</code> = the business number, <code>to</code> = the customer, <code>id</code>, <code>type</code> and the content. An edit arrives as <code>type: "edit"</code> and a deletion as <code>type: "revoke"</code>, both with <code>original_message_id</code>. Media gets a <code>media[]</code> entry with <code>direction: "outbound"</code>.' },
    { type: 'smb_app_state_sync', toggle: 'other', he: '<strong>שינוי באנשי קשר באפליקציית WhatsApp Business</strong> — איש קשר חדש, שם ששונה או איש קשר שהוסר. <code>value.state_sync[]</code>: <code>type: "contact"</code>, <code>action</code> (למשל add / remove), ו-<code>contact</code> = <code>{ phone_number, full_name, first_name }</code>.', en: '<strong>Contact changes in the WhatsApp Business app</strong> — a new contact, a renamed contact or a removed one. <code>value.state_sync[]</code>: <code>type: "contact"</code>, <code>action</code> (e.g. add / remove) and <code>contact</code> = <code>{ phone_number, full_name, first_name }</code>.' },
    { type: 'history', toggle: 'other', he: 'ייבוא היסטוריית שיחות לאחר חיבור Coexistence — <code>value.history[]</code>. מגיע במנות, בעיקר סמוך לחיבור המספר.', en: 'Chat-history import after a Coexistence connection — <code>value.history[]</code>. Arrives in batches, mostly right after the number is connected.' },
    { type: '<Meta field>', toggle: 'other', he: 'כל אירוע אחר של Meta (למשל <code>account_update</code>) — ה-<code>type</code> הוא שם ה-<code>field</code> של Meta.', en: 'Any other Meta event (e.g. <code>account_update</code>) — the <code>type</code> is Meta\'s <code>field</code> name.' },
  ],
  examples: [
    {
      title: { he: 'דוגמה: הודעה ישירה נכנסת מאינסטגרם / מסנג׳ר (incoming_message עם channel)', en: 'Example: an incoming Instagram / Messenger direct message (incoming_message with channel)' },
      code: `{
  "type": "incoming_message",
  "types": ["incoming_message"],
  "event": "incoming_message",
  "channel": "instagram",
  "organization": "your-org",
  "receivedAt": "2026-12-21T09:15:00.000Z",
  "message": {
    "chatKey": "ms_ig_1234567890123456",
    "senderId": "1234567890123456",
    "name": "דנה כהן",
    "text": "שלום, יש מקום ביום שלישי?",
    "messageId": "mid.$cAAB...",
    "messageType": "regular",
    "buttonId": "",
    "buttonTitle": "",
    "attachments": [],
    "pageId": "100000000000000",
    "pageName": "My Business",
    "igUserId": "17841400000000000",
    "igUsername": "my_business"
  },
  "meta_obj": {
    "object": "instagram",
    "entry": [{
      "id": "17841400000000000",
      "time": 1766308500000,
      "messaging": [{
        "sender": { "id": "1234567890123456" },
        "recipient": { "id": "17841400000000000" },
        "timestamp": 1766308500000,
        "message": { "mid": "mid.$cAAB...", "text": "שלום, יש מקום ביום שלישי?" }
      }]
    }]
  }
}`,
    },
    {
      title: { he: 'דוגמה: הודעה שנשלחה מאפליקציית WhatsApp Business (smb_message_echoes)', en: 'Example: a message sent from the WhatsApp Business app (smb_message_echoes)' },
      code: `{
  "type": "smb_message_echoes",
  "types": ["smb_message_echoes"],
  "event": "smb_message_echoes",
  "organization": "your-org",
  "receivedAt": "2026-01-01T12:00:00.000Z",
  "meta_obj": {
    "object": "whatsapp_business_account",
    "entry": [{
      "id": "<WABA_ID>",
      "changes": [{
        "field": "smb_message_echoes",
        "value": {
          "messaging_product": "whatsapp",
          "metadata": { "display_phone_number": "9725...", "phone_number_id": "..." },
          "message_echoes": [{
            "from": "9725...",
            "to": "972501234567",
            "id": "wamid.HBg...",
            "timestamp": "1757600000",
            "type": "text",
            "text": { "body": "היי, מצרף את ההצעה" }
          }]
        }
      }]
    }]
  }
}`,
    },
    {
      title: { he: 'דוגמה: איש קשר חדש / שם ששונה באפליקציה (smb_app_state_sync)', en: 'Example: a new / renamed contact in the app (smb_app_state_sync)' },
      code: `{
  "type": "smb_app_state_sync",
  "types": ["smb_app_state_sync"],
  "event": "smb_app_state_sync",
  "organization": "your-org",
  "receivedAt": "2026-01-01T12:00:00.000Z",
  "meta_obj": {
    "object": "whatsapp_business_account",
    "entry": [{
      "id": "<WABA_ID>",
      "changes": [{
        "field": "smb_app_state_sync",
        "value": {
          "messaging_product": "whatsapp",
          "metadata": { "display_phone_number": "9725...", "phone_number_id": "..." },
          "state_sync": [{
            "type": "contact",
            "action": "add",
            "contact": { "phone_number": "972501234567", "full_name": "דנה כהן", "first_name": "דנה" },
            "metadata": { "timestamp": "1757600000" }
          }]
        }
      }]
    }]
  }
}`,
    },
  ],
  headers: [
    { key: 'Authorization', he: 'הערך שהגדרתם (אם קיים).', en: 'The value you configured (if any).' },
    { key: 'X-Gambot-Organization', he: 'שם הארגון שלכם.', en: 'Your organization name.' },
    { key: 'X-Gambot-Event', he: 'סוג האירוע (תואם ל-type בשורש), למשל incoming_message.', en: 'The event type (matches root type), e.g. incoming_message.' },
  ],
  payloadNote: { he: 'גוף לדוגמה (מעטפת העוטפת את ה-payload של Meta):', en: 'Sample body (envelope wrapping Meta\'s payload):' },
  payload: `{
  "type": "incoming_message",
  "types": ["incoming_message"],
  "event": "incoming_message",
  "organization": "your-org",
  "receivedAt": "2026-01-01T12:00:00.000Z",
  "meta_obj": {
    "object": "whatsapp_business_account",
    "entry": [{
      "id": "<WABA_ID>",
      "changes": [{
        "field": "messages",
        "value": {
          "metadata": { "display_phone_number": "9725...", "phone_number_id": "..." },
          "contacts": [{ "profile": { "name": "דנה" }, "wa_id": "972501234567" }],
          "messages": [{
            "from": "972501234567",
            "id": "wamid.HBg...",
            "timestamp": "1757600000",
            "type": "text",
            "text": { "body": "שלום, אשמח לקבל פרטים" }
          }]
        }
      }]
    }]
  }
}`,
  tip: {
    he: 'טיפ: החזירו <code>200 OK</code> מהר ועבדו אסינכרונית. מסירה שנכשלה נוסתה שוב עד כ-24 שעות, ולכן הטמיעו מניעת כפילויות לפי הכותרת <code>X-Gambot-Message-Id</code> (מזהה ההודעה, wamid). Meta בדרך כלל שולחת סוג אירוע אחד לכל webhook — אם כיביתם את הסוג הזה, הוא פשוט לא יועבר.',
    en: 'Tip: return <code>200 OK</code> fast and process asynchronously. Failed deliveries are retried for up to ~24h, so de-duplicate on the <code>X-Gambot-Message-Id</code> header (the message id, wamid). Meta usually sends one event type per webhook — if you turned that type off, it simply won\'t be forwarded.',
  },
};

// MCP (Model Context Protocol) server section — connect AI agents (Cursor, Claude…) to Gambot.
export const API_MCP = {
  title: { he: 'שרת MCP', en: 'MCP Server' },
  intro: {
    he: 'שרת ה-<strong>Gambot MCP</strong> חושף את כל ה-API ככלים (tools) עבור סוכני AI כמו <strong>Cursor, Claude, ChatGPT ו-Gemini</strong> — שליחת הודעות, ניהול לידים, חשבוניות, משתמשים ועוד — הכול דרך שפה טבעית. הוא עוטף את אותו <code>api/v1</code> ומאמת עם ה-Gambot Token שלכם. למדו עוד בעמוד <a href="/whatsapp-mcp/">WhatsApp MCP</a>.',
    en: 'The <strong>Gambot MCP</strong> server exposes the entire API as tools for AI agents like <strong>Cursor, Claude, ChatGPT and Gemini</strong> — send messages, manage leads, invoices, users and more — all through natural language. It wraps the same <code>api/v1</code> and authenticates with your Gambot Token. Learn more on the <a href="/whatsapp-mcp/">WhatsApp MCP page</a>.',
  },
  installTitle: { he: 'התקנה מקומית (Desktop — Cursor / Claude Desktop)', en: 'Local install (Desktop — Cursor / Claude Desktop)' },
  install: `# No install or build needed — your MCP client runs it on demand:
npx -y gambot-mcp`,
  configTitle: { he: 'חיבור ל-Cursor / Claude Desktop', en: 'Connect to Cursor / Claude Desktop' },
  configNote: {
    he: 'הוסיפו ל-<code>.cursor/mcp.json</code> (או <code>claude_desktop_config.json</code>) והפעילו מחדש:',
    en: 'Add to <code>.cursor/mcp.json</code> (or <code>claude_desktop_config.json</code>) and restart:',
  },
  config: `{
  "mcpServers": {
    "gambot": {
      "command": "npx",
      "args": ["-y", "gambot-mcp"],
      "env": { "GAMBOT_TOKEN": "gmbt_your_token_here" }
    }
  }
}`,
  // One-click install deeplink for Cursor (config = base64 of the server block).
  cursorDeeplink: 'cursor://anysphere.cursor-deeplink/mcp/install?name=gambot&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImdhbWJvdC1tY3AiXSwiZW52Ijp7IkdBTUJPVF9UT0tFTiI6IiJ9fQ==',
  cursorButton: { he: '➕ הוספה ל-Cursor (בלחיצה אחת)', en: '➕ Add to Cursor (one click)' },
  cursorButtonNote: {
    he: 'לאחר ההוספה, הדביקו את ה-Gambot Token שלכם ב-env של השרת.',
    en: 'After adding, paste your Gambot Token into the server\'s env.',
  },

  // -- Online / hosted MCP (Streamable HTTP) — one generic flow for every AI tool --
  remoteTitle: { he: 'MCP מקוון (מתארח) — לכל כלי AI', en: 'Online (hosted) MCP — for any AI tool' },
  remoteIntro: {
    he: 'כלים מבוססי-ענן שלא יכולים להריץ תהליך מקומי (<strong>ChatGPT, Claude, Gemini, Base44, Lovable, n8n, Make</strong> ועוד) מתחברים לאותו שרת MCP דרך <strong>כתובת URL מתארחת</strong> (Streamable HTTP) במקום <code>npx</code> — וחושפים את כל <strong>133 הכלים</strong>. השלבים זהים בכל מקום; רק היכן שמדביקים את ה-URL ואיך מאמתים משתנה.',
    en: 'Cloud-based tools that can\'t run a local process (<strong>ChatGPT, Claude, Gemini, Base44, Lovable, n8n, Make</strong> and more) connect to the same MCP server through a <strong>hosted URL</strong> (Streamable HTTP) instead of <code>npx</code> — exposing all <strong>133 tools</strong>. The steps are identical everywhere; only where you paste the URL and how you authenticate changes.',
  },
  remoteUrlLabel: { he: 'כתובת השרת (Server URL)', en: 'Server URL' },
  remoteUrl: MCP_REMOTE_URL,
  remoteAuthTitle: { he: 'אימות — שתי אפשרויות', en: 'Authentication — two options' },
  remoteAuthNote: {
    he: 'השרת תומך בשתי דרכים להתחבר; בחרו את זו שהכלי שלכם מציע:<br/>' +
        '<strong>1) OAuth 2.0 (הכי קל)</strong> — הדביקו רק את ה-Server URL והכלי יפתח מסך התחברות (OAuth → PKCE → רישום לקוח דינמי). אידיאלי למחברי ChatGPT/Claude וכל כלי שמציע "Add custom connector" עם URL בלבד — ללא העתקת טוקן ידנית.<br/>' +
        '<strong>2) Bearer Token</strong> — כותרת HTTP <code>Authorization: Bearer gmbt_your_token_here</code> (או הדביקו את ה-Gambot Token בשדה ה-API Key / Token). כך או כך הארגון מזוהה אוטומטית מהזהות שלכם.',
    en: 'The server supports two ways to connect; pick whichever your tool offers:<br/>' +
        '<strong>1) OAuth 2.0 (easiest)</strong> — paste only the Server URL and the tool launches a sign-in screen (OAuth → PKCE → Dynamic Client Registration). Ideal for ChatGPT/Claude connectors and any tool that offers "Add custom connector" with just a URL — no manual token copying.<br/>' +
        '<strong>2) Bearer Token</strong> — HTTP header <code>Authorization: Bearer gmbt_your_token_here</code> (or paste the Gambot Token into the API Key / Token field). Either way the organization is resolved automatically from your identity.',
  },
  remoteManifestNote: {
    he: 'גילוי אוטומטי (Manifest): כלים תומכי-OAuth קוראים את המטא-דאטה מ-<code>/.well-known/oauth-protected-resource/mcp</code> ו-<code>/.well-known/oauth-authorization-server</code>. בריאות השרת: <code>/health</code>.',
    en: 'Auto-discovery (Manifest): OAuth-capable tools read the metadata from <code>/.well-known/oauth-protected-resource/mcp</code> and <code>/.well-known/oauth-authorization-server</code>. Server health: <code>/health</code>.',
  },
  remoteStepsTitle: { he: 'שלבים כלליים (עובדים בכל כלי)', en: 'Generic steps (work in every tool)' },
  remoteSteps: {
    he: [
      'בכלי שלכם, פתחו היכן שמוסיפים שרתי/מחברי MCP (בדרך כלל: Settings → Connectors / Integrations / MCP Servers).',
      'בחרו סוג שרת <strong>Remote / URL / HTTP</strong> (לא Local/Command).',
      'הדביקו את ה-Server URL שלמעלה.',
      'אמתו: אם הכלי מציע <strong>OAuth / Sign in</strong> — פשוט התחברו (ללא טוקן). אחרת הוסיפו כותרת <code>Authorization: Bearer gmbt_...</code> או הדביקו את הטוקן בשדה ה-Token/API Key.',
      'שמרו והפעילו. הכלי מגלה אוטומטית את כל 133 הכלים והארגון מזוהה מהזהות שלכם.',
    ],
    en: [
      'In your tool, open where MCP servers/connectors are added (usually: Settings → Connectors / Integrations / MCP Servers).',
      'Choose a <strong>Remote / URL / HTTP</strong> server type (not Local/Command).',
      'Paste the Server URL above.',
      'Authenticate: if the tool offers <strong>OAuth / Sign in</strong> — just sign in (no token). Otherwise add an <code>Authorization: Bearer gmbt_...</code> header or paste the token into the Token/API Key field.',
      'Save and enable. The tool auto-discovers all 133 tools and the organization is resolved from your identity.',
    ],
  },
  remoteConfigTitle: { he: 'לכלים שמשתמשים בקובץ תצורה (JSON)', en: 'For tools that use a config file (JSON)' },
  remoteConfigNote: {
    he: 'כלים שתומכים בשרת MCP מרוחק דרך JSON (למשל Cursor, VS Code, Windsurf) — השתמשו בבלוק הזה:',
    en: 'Tools that support a remote MCP server via JSON (e.g. Cursor, VS Code, Windsurf) — use this block:',
  },
  remoteConfig: `{
  "mcpServers": {
    "gambot": {
      "url": "${MCP_REMOTE_URL}",
      "headers": { "Authorization": "Bearer gmbt_your_token_here" }
    }
  }
}`,
  remoteTip: {
    he: 'טיפ: אם כלי מבקש רק "URL" ללא אפשרות כותרות, בדרך כלל ניתן לצרף את הטוקן כפרמטר query — <code>' + MCP_REMOTE_URL + '?token=gmbt_your_token_here</code>. העדיפו את כותרת ה-<code>Authorization</code> כשאפשר.',
    en: 'Tip: if a tool only asks for a "URL" with no headers option, you can usually append the token as a query param — <code>' + MCP_REMOTE_URL + '?token=gmbt_your_token_here</code>. Prefer the <code>Authorization</code> header whenever possible.',
  },

  toolsNote: {
    he: 'לאחר החיבור, הסוכן יכול לקרוא לכלים כמו <code>gambot_send_text</code>, <code>gambot_create_lead</code>, <code>gambot_issue_invoice</code>, <code>gambot_create_user</code> ועוד (133 כלים). לתבניות עם מדיה, כפתורים ו-Footer: <code>gambot_create_template</code> (העבירו <code>headerMediaUrl</code>) ו-<code>gambot_upload_template_media</code>. <strong>בניית בוטים בשיחה</strong>: <code>gambot_create_keyword_autoreply</code>, <code>gambot_create_template_button_autoreply</code>, <code>gambot_create_menu_bot</code>, וכן <code>gambot_create_bot</code>/<code>gambot_list_bots</code>/<code>gambot_get_bot</code>/<code>gambot_set_bot_status</code>/<code>gambot_delete_bot</code> — ראו את סעיף <a href="#bots">בוטים ואוטומציות</a>.',
    en: 'Once connected, the agent can call tools like <code>gambot_send_text</code>, <code>gambot_create_lead</code>, <code>gambot_issue_invoice</code>, <code>gambot_create_user</code> and more (133 tools). For templates with media, buttons and footer: <code>gambot_create_template</code> (pass <code>headerMediaUrl</code>) and <code>gambot_upload_template_media</code>. <strong>Build bots by chatting</strong>: <code>gambot_create_keyword_autoreply</code>, <code>gambot_create_template_button_autoreply</code>, <code>gambot_create_menu_bot</code>, plus <code>gambot_create_bot</code>/<code>gambot_list_bots</code>/<code>gambot_get_bot</code>/<code>gambot_set_bot_status</code>/<code>gambot_delete_bot</code> — see the <a href="#bots">Bots &amp; Automations</a> section.',
  },
};

export const DEV_GUIDE_TX = {
  he: {
    badge: '🚀 למפתחים',
    title: 'מדריך למפתחים — Gambot API',
    sub: 'ה-API הרשמי של Gambot לשליחת הודעות, ניהול תבניות, אנשי קשר, לידים ועוד.',
    onThisPage: 'בעמוד זה',
    baseUrlLabel: 'כתובת בסיס',
    scopeLabel: 'הרשאה',
    requestBody: 'גוף הבקשה',
    exampleRequest: 'בקשה לדוגמה',
    exampleResponse: 'תגובה לדוגמה',
    moreExamples: 'דוגמאות נוספות',
    params: 'פרמטרים',
    name: 'שם',
    type: 'סוג',
    required: 'חובה',
    location: 'מיקום',
    description: 'תיאור',
    yes: 'כן',
    no: 'לא',
    copy: 'העתק',
    copied: 'הועתק!',
    scopesTitle: 'הרשאות (Scopes)',
    scopesIntro: 'ברירת מחדל: הטוקן מורשה לכל הפעולות. ניתן לצמצם הרשאות בהגדרות.',
    ctaTitle: '🚀 מוכנים להתחיל?',
    ctaBody: 'קחו את ה-Gambot Token שלכם מההגדרות ושלחו את הבקשה הראשונה שלכם.',
    ctaBtn: 'פתחו חשבון חינם',
  },
  en: {
    badge: '🚀 Developers',
    title: 'Developer Guide — Gambot API',
    sub: 'The official Gambot API for sending messages, managing templates, contacts, leads and more.',
    onThisPage: 'On this page',
    baseUrlLabel: 'Base URL',
    scopeLabel: 'Scope',
    requestBody: 'Request body',
    exampleRequest: 'Example request',
    exampleResponse: 'Example response',
    moreExamples: 'More examples',
    params: 'Parameters',
    name: 'Name',
    type: 'Type',
    required: 'Required',
    location: 'In',
    description: 'Description',
    yes: 'Yes',
    no: 'No',
    copy: 'Copy',
    copied: 'Copied!',
    scopesTitle: 'Permissions (Scopes)',
    scopesIntro: 'Default: the token is allowed for all operations. You can narrow permissions in Settings.',
    ctaTitle: '🚀 Ready to start?',
    ctaBody: 'Grab your Gambot Token from Settings and send your first request.',
    ctaBtn: 'Create a free account',
  },
};
