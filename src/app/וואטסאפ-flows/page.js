import Link from 'next/link';
import { buildMetadata } from '@/lib/pageMeta';
import styles from '@/app/page.module.css';

export const metadata = buildMetadata('whatsappFlowsHe');

const FAQ = [
  { q: 'מה זה WhatsApp Flows?', a: 'טפסים ומסכים אינטראקטיביים שנפתחים בתוך וואטסאפ: טופס ליד, קביעת תור או סקר. הלקוח ממלא בלי לצאת מהשיחה.' },
  { q: 'איפה בונים Flow?', a: 'בגמבוט יוצרים, עורכים ומפרסמים את הטפסים. רק Flow שפורסם יכול להישלח ללקוחות.' },
  { q: 'מתי אפשר לשלוח Flow?', a: 'כהודעה חופשית, רק בתוך 24 שעות מההודעה האחרונה של הלקוח. מחוץ לחלון הזה שולחים תבנית שאושרה על ידי Meta.' },
  { q: 'אפשר לשלוח Flow מתוך קוד או מסוכן AI?', a: 'כן. GET /flows מחזיר את הטפסים ו-POST /messages/send-flow שולח טופס. אותן פעולות קיימות גם בשרת ה-MCP.' },
];

const prose = { maxWidth: '820px', margin: '0 auto', lineHeight: 1.8 };

export default function WhatsAppFlowsHebrewPage() {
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
          <h1 className={styles.heroTitle}>WhatsApp Flows: טפסים בתוך וואטסאפ</h1>
          <p className={styles.heroDesc}>טופס ליד, קביעת תור או סקר — הלקוח ממלא בתוך השיחה, על ה-WhatsApp Business API הרשמי.</p>
          <div className={styles.heroCta}>
            <Link href="/OnboardingProcess/" className={styles.btnPrimary}>פתחו חשבון</Link>
            <Link href="/developers/" className={styles.btnSecondary}>תיעוד ה-API</Link>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.container}>
          <div style={prose}>
            <h2>למה משתמשים בזה</h2>
            <ul>
              <li>איסוף פרטים מליד בלי להפנות אותו לאתר</li>
              <li>בחירת מועד לתור</li>
              <li>סקר קצר אחרי שירות</li>
            </ul>
            <h2>איך זה עובד בגמבוט</h2>
            <ol>
              <li>מחברים את המספר ל-<Link href="/וואטסאפ-עסקי/">WhatsApp Business API</Link>.</li>
              <li>בונים טופס ומפרסמים אותו.</li>
              <li>שולחים אותו מהשיחה, מתוך <Link href="/בוט-וואטסאפ/">בוט</Link>, מתוך <Link href="/אוטומציה-בוואטסאפ/">אוטומציה</Link> או דרך <Link href="/חיבור-סוכן-ai-לוואטסאפ/">API וסוכן AI</Link>.</li>
            </ol>
            <h2>שאלות נפוצות</h2>
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
            <p><Link href="/PriceList/">מחירים</Link> · <Link href="/זימון-תורים-וואטסאפ/">זימון תורים בוואטסאפ</Link></p>
          </div>
        </div>
      </section>
    </div>
  );
}
