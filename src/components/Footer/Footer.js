'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import styles from './Footer.module.css';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newsConsent, setNewsConsent] = useState(false);
  const [newsMsg, setNewsMsg] = useState(null);
  const { currentLanguage } = useLanguage();
  const isEn = currentLanguage === 'en';
  const pathname = usePathname();

  const EN_CAMPAIGN_PATHS = ['/whatsapp-bot-campaign', '/crm-for-business', '/whatsapp-business-system', '/whatsapp-marketing', '/whatsapp-bot-types'];
  const isEnCampaign = EN_CAMPAIGN_PATHS.some(p => pathname?.startsWith(p));
  if (pathname?.startsWith('/complete-waba') || pathname?.startsWith('/קמפיין-') || isEnCampaign) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNewsMsg(null);
    if (!phone) { setNewsMsg({ ok: false, text: isEn ? 'Please enter a phone number' : 'אנא הזן מספר טלפון' }); return; }
    // Israeli Spam Law (Communications Law s.30A): marketing messages need explicit, prior opt-in.
    if (!newsConsent) {
      setNewsMsg({ ok: false, text: isEn ? 'Please tick the consent box to subscribe' : 'יש לסמן את תיבת ההסכמה כדי להירשם' });
      return;
    }
    setIsSubmitting(true);
    try {
      const consentText = isEn
        ? 'I agree to receive updates, news and promotional messages from Gambot on WhatsApp. I can unsubscribe at any time by replying "STOP".'
        : 'אני מסכים/ה לקבל מגמבוט עדכונים, חדשות והודעות שיווקיות בוואטסאפ. ניתן להסיר את ההרשמה בכל עת בהשבת "הסר".';
      const res = await fetch('https://prod-00.northeurope.logic.azure.com:443/workflows/24826d9f1f30448cb12884561d7bcc2b/triggers/manual/paths/invoke?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=RMrmjA9SPjryV5VE5iP8elY_V6tFdxhMgjs-zQI8FPQ', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: phone,
          ClientId: 'R9f6r4oe5PSCLr6CnYRQ',
          marketingConsent: true,
          consentText,
          consentTimestamp: new Date().toISOString(),
          consentSource: 'website_footer_newsletter',
          consentPage: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setNewsMsg({ ok: true, text: isEn ? 'Successfully subscribed!' : 'ההרשמה בוצעה בהצלחה!' });
      setPhone('');
      setNewsConsent(false);
    } catch { setNewsMsg({ ok: false, text: isEn ? 'An error occurred. Please try again.' : 'הייתה שגיאה בשליחת הבקשה.' }); }
    finally { setIsSubmitting(false); }
  };

  return (
    <footer className={styles.footer} dir={isEn ? 'ltr' : 'rtl'}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <Image src="/apple-touch-icon.png" alt="Gambot" width={40} height={40} />
            <span className={styles.brandName}>Gambot</span>
          </div>
          <p className={styles.brandDesc}>
            {isEn
              ? 'WhatsApp Business API platform for businesses and AI agents: bots, broadcasting, automations, MCP and REST API.'
              : 'פלטפורמת WhatsApp Business API לעסקים ולסוכני AI: בוטים, דיוור, אוטומציות, ריבוי נציגים, MCP ו-REST API.'}
          </p>
          <div className={styles.metaBadge}>
            <FaWhatsapp /> <span>{isEn ? 'Official Meta Partner' : 'שותף מטא רשמי'}</span>
          </div>
        </div>

        <div className={styles.col}>
          <h3>{isEn ? 'Get Started' : 'צעדים ראשונים'}</h3>
          <ul>
            <li><a href={isEn ? '/OnboardingProcess/?lang=en' : 'https://gambot.co.il/OnboardingProcess'}>{isEn ? 'Create Account' : 'צור חשבון'}</a></li>
            <li><Link href="/guide/">{isEn ? 'User Guide' : 'מדריך למשתמש'}</Link></li>
            <li><Link href={isEn ? '/en/pricing/' : '/PriceList/'}>{isEn ? 'Pricing' : 'מחירים'}</Link></li>
            <li><Link href={isEn ? '/en/blog/' : '/blog/'}>{isEn ? 'Blog' : 'בלוג'}</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3>{isEn ? 'WhatsApp solutions' : 'פתרונות WhatsApp'}</h3>
          <ul>
            <li><Link href={isEn ? '/whatsapp-business-api/' : '/וואטסאפ-עסקי/'}>{isEn ? 'WhatsApp Business API' : 'WhatsApp Business API'}</Link></li>
            <li><Link href={isEn ? '/bot-whatsapp/' : '/בוט-וואטסאפ/'}>{isEn ? 'WhatsApp Bots' : 'בוטים לוואטסאפ'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-ai-bot/' : '/בוט-ai-וואטסאפ/'}>{isEn ? 'WhatsApp AI Bot' : 'בוט AI לוואטסאפ'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-broadcast/' : '/מערכת-דיוור-וואטסאפ/'}>{isEn ? 'Broadcasting' : 'דיוור ותפוצה'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-marketing/' : '/שיווק-בוואטסאפ/'}>{isEn ? 'Marketing & Campaigns' : 'שיווק וקמפיינים'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-automation/' : '/אוטומציה-בוואטסאפ/'}>{isEn ? 'WhatsApp Automations' : 'אוטומציות וואטסאפ'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-shared-inbox/' : '/מערכת-שיווק-בוואטסאפ/'}>{isEn ? 'Shared team inbox' : 'ריבוי נציגים'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-customer-service-bot/' : '/בוט-שירות-לקוחות-וואטסאפ/'}>{isEn ? 'Customer Service Bot' : 'שירות לקוחות'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-appointment-booking/' : '/זימון-תורים-וואטסאפ/'}>{isEn ? 'Appointment booking' : 'זימון תורים'}</Link></li>
            <li><Link href={isEn ? '/multi-number-whatsapp/' : '/multi-number-whatsapp/'}>{isEn ? 'Multi-Number Management' : 'ניהול כמה מספרים'}</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3>{isEn ? 'AI agents & developers' : 'מפתחים וסוכני AI'}</h3>
          <ul>
            <li><Link href={isEn ? '/whatsapp-api-for-ai-agents/' : 'https://gambot.co.il/חיבור-סוכן-ai-לוואטסאפ/'}>{isEn ? 'WhatsApp API for AI agents' : 'חיבור סוכן AI לוואטסאפ'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-mcp/' : 'https://gambot.app/whatsapp-mcp/'}>{isEn ? 'WhatsApp MCP Server' : 'WhatsApp MCP Server'}</Link></li>
            <li><Link href={isEn ? '/en/whatsapp-api-capabilities/' : '/וואטסאפ-flows/'}>{isEn ? 'API capabilities' : 'WhatsApp Flows'}</Link></li>
            <li><Link href={isEn ? '/developers/?lang=en' : '/developers/'}>{isEn ? 'REST API & Webhooks' : 'REST API ו-Webhooks'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-cloud-api/' : 'https://gambot.app/whatsapp-cloud-api/'}>{isEn ? 'WhatsApp Cloud API' : 'WhatsApp Cloud API'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-mcp/claude/' : 'https://gambot.app/whatsapp-mcp/claude/'}>{isEn ? 'Connect Claude' : 'חיבור Claude'}</Link></li>
          </ul>
          <h3 style={{ marginTop: '24px' }}>{isEn ? 'Complementary tools' : 'כלים משלימים'}</h3>
          <ul>
            <li><Link href={isEn ? 'https://gambot.co.il/וואטסאפ-crm/' : '/וואטסאפ-crm/'}>{isEn ? 'CRM' : 'CRM'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-lead-management/' : '/ניהול-לידים/'}>{isEn ? 'Lead management' : 'ניהול לידים'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-task-management/' : '/ניהול-משימות/'}>{isEn ? 'Tasks' : 'משימות'}</Link></li>
            <li><Link href={isEn ? 'https://gambot.co.il/הצעות-מחיר/' : '/הצעות-מחיר/'}>{isEn ? 'Price Quotes (Hebrew)' : 'הצעות מחיר'}</Link></li>
            <li><Link href={isEn ? 'https://gambot.co.il/חתימה-דיגיטלית/' : '/חתימה-דיגיטלית/'}>{isEn ? 'Digital Signature (Hebrew)' : 'חתימה דיגיטלית'}</Link></li>
            <li><Link href={isEn ? '/whatsapp-invoices/' : '/חשבוניות-דיגיטליות/'}>{isEn ? 'Digital Invoices' : 'חשבוניות דיגיטליות'}</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3>{isEn ? 'Legal' : 'תקנון'}</h3>
          <ul>
            <li><Link href={isEn ? '/TermOfPayments/en/' : '/TermOfPayments/'}>{isEn ? 'Payment Terms' : 'תנאי תשלום'}</Link></li>
            <li><Link href={isEn ? '/TermOfUse/en/' : '/TermOfUse/'}>{isEn ? 'Terms of Use' : 'תנאי שימוש'}</Link></li>
            <li><Link href={isEn ? '/privacy/en/' : '/privacy/'}>{isEn ? 'Privacy Policy' : 'מדיניות פרטיות'}</Link></li>
            <li><Link href="/data-deletion/">{isEn ? 'Data Deletion' : 'מחיקת מידע'}</Link></li>
            <li><Link href="/accessibility/">{isEn ? 'Accessibility Statement' : 'הצהרת נגישות'}</Link></li>
            <li>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('gambot:open-cookie-settings'))}
                style={{ background: 'none', color: 'inherit', font: 'inherit', padding: 0, textAlign: 'start', textDecoration: 'underline', cursor: 'pointer' }}
              >
                {isEn ? 'Cookie settings' : 'הגדרות עוגיות'}
              </button>
            </li>
          </ul>
          <h3 style={{ marginTop: '24px' }}>{isEn ? 'Contact Us' : 'צור קשר'}</h3>
          <ul>
            <li><Link href="/about/">{isEn ? 'About — Nir Segas' : 'אודות — ניר סגס'}</Link></li>
            <li><Link href={isEn ? '/en/contact/' : '/ContactUs/'}>{isEn ? 'Contact Us' : 'צור קשר'}</Link></li>
            <li><a href="tel:0559859052">055-985-9052</a></li>
            <li><a href="https://wa.me/97233768997" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3>{isEn ? 'Subscribe to Newsletter' : 'הרשמו לניוזלטר'}</h3>
          <p className={styles.newsDesc}>
            {isEn
              ? 'Get updates, news and deals directly on WhatsApp'
              : 'קבלו עדכונים, חדשות ומבצעים ישירות לוואטסאפ'}
          </p>
          <form onSubmit={handleSubmit} className={styles.newsForm} aria-label={isEn ? 'Newsletter subscription' : 'הרשמה לניוזלטר'} style={{ flexWrap: 'wrap' }}>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              aria-label={isEn ? 'Phone number' : 'מספר טלפון'}
              placeholder={isEn ? 'Phone number' : 'מספר טלפון'}
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
            />
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? '...' : (isEn ? 'Subscribe' : 'הרשמה')}
            </button>
            <label style={{ display: 'flex', gap: 8, alignItems: 'flex-start', flexBasis: '100%', fontSize: '0.8rem', lineHeight: 1.5, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={newsConsent}
                onChange={e => setNewsConsent(e.target.checked)}
                style={{ width: 20, height: 20, flexShrink: 0, marginTop: 2, accentColor: '#2e6155' }}
              />
              <span>
                {isEn
                  ? 'I agree to receive updates, news and promotional messages from Gambot on WhatsApp. I can unsubscribe at any time. '
                  : 'אני מסכים/ה לקבל מגמבוט עדכונים, חדשות והודעות שיווקיות בוואטסאפ. ניתן להסיר את ההרשמה בכל עת. '}
                <Link href={isEn ? '/privacy/en/' : '/privacy/'} style={{ textDecoration: 'underline' }}>{isEn ? 'Privacy Policy' : 'מדיניות פרטיות'}</Link>
              </span>
            </label>
          </form>
          <p role="status" aria-live="polite" style={{ marginTop: 8, fontSize: '0.85rem', fontWeight: 600, color: newsMsg?.ok ? '#7fd4b8' : '#FFB4A9' }}>
            {newsMsg?.text || ''}
          </p>
        </div>
      </div>

      {!isEn && (
        <div className={styles.seoLinks}>
          <div className={styles.seoLinksGroup}>
            <span className={styles.seoLinksTitle}>בוטים לוואטסאפ</span>
            <div className={styles.seoLinksRow}>
              <Link href="/בוט-וואטסאפ/">בוט וואטסאפ</Link>
              <Link href="/בוט-ai-וואטסאפ/">בוט AI לוואטסאפ</Link>
              <Link href="/בוט-לידים-וואטסאפ/">בוט לידים</Link>
              <Link href="/בוט-מכירות-וואטסאפ/">בוט מכירות</Link>
              <Link href="/בוט-שירות-לקוחות-וואטסאפ/">בוט שירות לקוחות</Link>
              <Link href="/צאטבוט-וואטסאפ/">צ׳אטבוט וואטסאפ</Link>
              <Link href="/סוגי-בוט-וואטסאפ/">סוגי בוטים</Link>
            </div>
          </div>
          <div className={styles.seoLinksGroup}>
            <span className={styles.seoLinksTitle}>שיווק וקמפיינים</span>
            <div className={styles.seoLinksRow}>
              <Link href="/שיווק-בוואטסאפ/">שיווק בוואטסאפ</Link>
              <Link href="/שיווק-בוואטסאפ-לעסקים/">שיווק לעסקים</Link>
              <Link href="/דיוור-בוואטסאפ/">דיוור בוואטסאפ</Link>
              <Link href="/דיוור-חד-פעמי/">דיוור חד פעמי</Link>
              <Link href="/קמפיינים-בוואטסאפ/">קמפיינים בוואטסאפ</Link>
              <Link href="/אוטומציה-בוואטסאפ/">אוטומציה בוואטסאפ</Link>
              <Link href="/זימון-תורים-וואטסאפ/">זימון תורים</Link>
            </div>
          </div>
          <div className={styles.seoLinksGroup}>
            <span className={styles.seoLinksTitle}>מערכת ו-CRM</span>
            <div className={styles.seoLinksRow}>
              <Link href="/וואטסאפ-crm/">WhatsApp CRM</Link>
              <Link href="/crm-לעסקים/">CRM לעסקים</Link>
              <Link href="/מערכת-וואטסאפ-לעסקים/">מערכת וואטסאפ לעסקים</Link>
              <Link href="/מערכת-שיווק-בוואטסאפ/">מערכת שיווק</Link>
              <Link href="/וואטסאפ-עסקי/">וואטסאפ עסקי</Link>
              <Link href="/הצעות-מחיר/">הצעות מחיר</Link>
              <Link href="/חתימה-דיגיטלית/">חתימה דיגיטלית</Link>
              <Link href="/multi-number-whatsapp/">ניהול כמה מספרים</Link>
            </div>
          </div>
          <div className={styles.seoLinksGroup}>
            <span className={styles.seoLinksTitle}>מחירים ומידע</span>
            <div className={styles.seoLinksRow}>
              <Link href="/PriceList/">מחירון</Link>
              <Link href="/PriceList/OnboardingServices/">שירותי הטמעה</Link>
              <Link href="/PriceList/MetaPricing/">עלות הודעות WhatsApp</Link>
              <Link href="/blog/">בלוג</Link>
              <Link href="/guide/">מדריך למשתמש</Link>
            </div>
          </div>
          <div className={styles.seoLinksGroup}>
            <span className={styles.seoLinksTitle}>דפי קמפיין</span>
            <div className={styles.seoLinksRow}>
              <Link href="/קמפיין-בוט-וואטסאפ/">קמפיין בוט וואטסאפ</Link>
              <Link href="/קמפיין-בוט-ai-לעסקים/">קמפיין בוט AI</Link>
              <Link href="/crm-לעסקים/">CRM לעסקים</Link>
              <Link href="/מערכת-וואטסאפ-לעסקים/">מערכת וואטסאפ לעסקים</Link>
              <Link href="/שיווק-בוואטסאפ-לעסקים/">שיווק בוואטסאפ לעסקים</Link>
              <Link href="/סוגי-בוט-וואטסאפ/">סוגי בוטים לוואטסאפ</Link>
            </div>
          </div>
        </div>
      )}

      <div className={styles.bottom}>
        <div className={styles.social}>
          <a href="https://www.linkedin.com/company/gambot-platform" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="https://www.facebook.com/profile.php?id=61553659007668" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="https://www.instagram.com/gambot_il/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://www.youtube.com/channel/@Gambot-IL" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <FaYoutube />
          </a>
        </div>
        <p className={styles.copy}>
          {isEn
            ? <>2025 | Founded by: <Link href="/about/" style={{ color: 'inherit', textDecoration: 'underline' }}>Nir Segas</Link> | Developed by: Gambot Development Team | &copy; GamBot All Rights Reserved</>
            : <>2025 | הוקם על ידי: <Link href="/about/" style={{ color: 'inherit', textDecoration: 'underline' }}>ניר סגס</Link> | פותח ע&quot;י: צוות פיתוח גמבוט | &copy; GamBot כל הזכויות שמורות</>}
        </p>
      </div>
    </footer>
  );
}
