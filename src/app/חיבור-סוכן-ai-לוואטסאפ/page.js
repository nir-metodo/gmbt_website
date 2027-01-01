import Link from 'next/link';
import { buildMetadata } from '@/lib/pageMeta';
import styles from '@/app/page.module.css';

export const metadata = buildMetadata('aiAgentHe');

const FAQ = [
  {
    q: 'מה זה WhatsApp MCP Server?',
    a: 'שרת MCP (Model Context Protocol) שנותן לסוכן AI כלים לעבוד עם וואטסאפ: שליחת הודעות ותבניות, ניהול אנשי קשר, קמפיינים ואוטומציות. השרת של גמבוט עובד מול ה-WhatsApp Business API הרשמי של Meta.',
  },
  {
    q: 'הסוכן יכול לפתוח חשבון ולחבר את המספר לבד?',
    a: 'הסוכן יכול לפתוח חשבון ניסיון ולתת קישור לחיבור. את החיבור של המספר מול Meta (Embedded Signup) חייב להשלים אדם, בדפדפן.',
  },
  {
    q: 'אפשר לשלוח כל הודעה בכל זמן?',
    a: 'לא. טקסט חופשי נשלח רק בתוך 24 שעות מההודעה האחרונה של הלקוח. מחוץ לחלון הזה שולחים תבנית שאושרה על ידי Meta.',
  },
  {
    q: 'זה חיבור דרך WhatsApp Web או סריקת QR?',
    a: 'לא. החיבור הוא ל-WhatsApp Business (Cloud) API הרשמי, דרך שותף Meta רשמי.',
  },
  {
    q: 'כמה זה עולה?',
    a: 'התוכניות בגמבוט מתחילות מ-₪179 לחודש. על הודעות תבנית Meta גובה תשלום נפרד. הפירוט בעמוד המחירים.',
  },
];

const CLIENTS = [
  ['https://gambot.app/whatsapp-mcp/claude/', 'Claude'],
  ['https://gambot.app/whatsapp-mcp/claude-code/', 'Claude Code'],
  ['https://gambot.app/whatsapp-mcp/chatgpt/', 'ChatGPT'],
  ['https://gambot.app/whatsapp-mcp/cursor/', 'Cursor'],
  ['https://gambot.app/whatsapp-mcp/codex/', 'OpenAI Codex'],
  ['https://gambot.app/whatsapp-mcp/gemini/', 'Gemini CLI'],
  ['https://gambot.app/whatsapp-mcp/vscode-copilot/', 'VS Code / Copilot'],
  ['https://gambot.app/whatsapp-mcp/n8n/', 'n8n'],
  ['https://gambot.app/whatsapp-mcp/make/', 'Make'],
  ['https://gambot.app/whatsapp-mcp/zapier/', 'Zapier'],
];

const code = (text) => (
  <pre dir="ltr" style={{ textAlign: 'left', background: '#0f172a', color: '#e2e8f0', padding: '16px', borderRadius: '12px', overflowX: 'auto', fontSize: '14px' }}>
    <code>{text}</code>
  </pre>
);

const prose = { maxWidth: '820px', margin: '0 auto', lineHeight: 1.8 };

export default function AiAgentHebrewPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div dir="rtl" lang="he">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.heroTitle}>חיבור סוכן AI לוואטסאפ ב-API וב-MCP</h1>
          <p className={styles.heroDesc}>
            נותנים ל-Claude, ל-ChatGPT, ל-Cursor או לקוד שלכם לשלוח ולקבל הודעות וואטסאפ, על ה-WhatsApp Business API הרשמי של Meta.
          </p>
          <div className={styles.heroCta}>
            <Link href="/OnboardingProcess/" className={styles.btnPrimary}>פתחו חשבון</Link>
            <Link href="/developers/" className={styles.btnSecondary}>תיעוד ה-API</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div style={prose}>
            <h2>איך מתחילים</h2>
            <ol>
              <li><Link href="/OnboardingProcess/">פותחים חשבון בגמבוט</Link> (או נותנים לסוכן לפתוח חשבון ניסיון).</li>
              <li>מחברים את המספר מול Meta בדפדפן. אפשר גם להמשיך להשתמש באפליקציית WhatsApp Business במקביל (<Link href="/guide/whatsapp-coexistence/">Coexistence</Link>), בכפוף לזכאות של Meta.</li>
              <li>מחברים את הסוכן ב-MCP או ב-REST API, ושולחים הודעה.</li>
            </ol>

            <h2>חיבור ב-MCP</h2>
            <p>שרת מתארח (Streamable HTTP, עם OAuth או טוקן):</p>
            {code('https://mcp.gambot.co.il/mcp')}
            <p>פתיחת חשבון בלי טוקן:</p>
            {code('https://mcp.gambot.co.il/mcp/onboarding')}
            <p>שרת מקומי (npm):</p>
            {code(`{
  "mcpServers": {
    "gambot": {
      "command": "npx",
      "args": ["-y", "gambot-mcp"],
      "env": { "GAMBOT_TOKEN": "gmbt_your_token" }
    }
  }
}`)}
            <p>
              את הטוקן מוצאים בהגדרות ← כלל. לא מדביקים אותו בצ׳אט. בתחילת העבודה הסוכן קורא לכלי
              {' '}<code>gambot_setup_whatsapp_integration</code>, שמחזיר את המצב ואת הפעולה הבאה.
            </p>
            <p>הוראות התקנה לפי כלי (באנגלית):</p>
            <ul>
              {CLIENTS.map(([href, name]) => <li key={href}><a href={href}>{name}</a></li>)}
            </ul>

            <h2>שליחת הודעה ב-REST API</h2>
            {code(`curl -X POST https://api.gambot.co.il/api/v1/messages/send-text \\
  -H "Authorization: Bearer gmbt_your_token" \\
  -H "Content-Type: application/json" \\
  -d '{ "to": "972501234567", "text": "Hello!" }'`)}
            <p>מחוץ לחלון 24 השעות שולחים תבנית מאושרת:</p>
            {code(`curl -X POST https://api.gambot.co.il/api/v1/messages/send-template \\
  -H "Authorization: Bearer gmbt_your_token" \\
  -H "Content-Type: application/json" \\
  -d '{ "to": "972501234567", "templateId": "your_template_id", "variables": ["דנה"] }'`)}
            <p>
              להודעות נכנסות ולסטטוסים רושמים Webhook ב-<code>POST /webhooks/forward</code>. כל הנקודות, ההרשאות וקודי השגיאה
              נמצאים <Link href="/developers/">בתיעוד למפתחים</Link> ובקובץ <a href="/openapi.json">OpenAPI</a>.
            </p>

            <h2>שאלות נפוצות</h2>
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
            <p>
              <Link href="/PriceList/">מחירים</Link> · <Link href="/וואטסאפ-עסקי/">WhatsApp Business API לעסקים</Link> · <a href="https://gambot.app/whatsapp-mcp/">WhatsApp MCP Server (English)</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
