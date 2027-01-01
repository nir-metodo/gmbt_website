'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { useLanguage } from '@/contexts/LanguageContext';

const NAV_LINKS_HE = [
  { href: '/', label: 'דף בית' },
  {
    label: 'פתרונות',
    groups: [
      {
        title: '✅ WhatsApp API ובוטים',
        items: [
          { href: '/וואטסאפ-עסקי/', label: 'WhatsApp Business API' },
          { href: 'https://gambot.app/whatsapp-cloud-api/', label: 'WhatsApp Cloud API (אנגלית)' },
          { href: '/בוט-וואטסאפ/', label: 'בוט לוואטסאפ לעסק' },
          { href: '/בוט-ai-וואטסאפ/', label: 'בוט AI לוואטסאפ' },
          { href: '/יצירת-בוטים-וואטסאפ/', label: 'יצירת בוטים (Drag&Drop)' },
          { href: '/צאטבוט-וואטסאפ/', label: 'צ׳אטבוט AI' },
          { href: '/בוט-שירות-לקוחות-וואטסאפ/', label: 'שירות לקוחות' },
          { href: '/בוט-לידים-וואטסאפ/', label: 'בוט לידים' },
          { href: '/בוט-מכירות-וואטסאפ/', label: 'בוט מכירות' },
        ],
      },
      {
        title: '📣 דיוור, אוטומציה ונציגים',
        items: [
          { href: '/מערכת-דיוור-וואטסאפ/', label: 'דיוור ותפוצה' },
          { href: '/one-time-broadcast/', label: 'דיוור חד־פעמי — עשה זאת בעצמך' },
          { href: '/שיווק-בוואטסאפ/', label: 'שיווק וקמפיינים' },
          { href: '/אוטומציה-בוואטסאפ/', label: 'אוטומציות וואטסאפ' },
          { href: '/מערכת-אוטומציה-וואטסאפ/', label: 'מערכת אוטומציה' },
          { href: '/מערכת-שיווק-בוואטסאפ/', label: 'ריבוי נציגים ותיבת שיחות' },
          { href: '/guide/whatsapp-coexistence/', label: 'Coexistence — אותו מספר באפליקציה וב-API' },
          { href: '/זימון-תורים-וואטסאפ/', label: 'זימון תורים' },
        ],
      },
      {
        title: '📋 כלים משלימים',
        items: [
          { href: '/וואטסאפ-crm/', label: 'CRM' },
          { href: '/ניהול-לידים/', label: 'ניהול לידים' },
          { href: '/ניהול-משימות/', label: 'ניהול משימות' },
          { href: '/הצעות-מחיר/', label: 'הצעות מחיר' },
          { href: '/חשבוניות-דיגיטליות/', label: 'חשבוניות דיגיטליות' },
          { href: '/חתימה-דיגיטלית/', label: 'חתימה דיגיטלית' },
          { href: '/טלפוניה-וואטסאפ/', label: 'טלפוניה + וואטסאפ' },
          { href: '/ניהול-מדיה/', label: 'ניהול מדיה' },
          { href: '/דיווח-שעות-עובדים/', label: 'דיווח שעות' },
        ],
      },
    ],
  },
  {
    label: 'מפתחים ו-AI',
    groups: [
      {
        title: '🤖 סוכני AI (MCP)',
        items: [
          { href: '/חיבור-סוכן-ai-לוואטסאפ/', label: 'חיבור סוכן AI לוואטסאפ' },
          { href: 'https://gambot.app/whatsapp-mcp/', label: 'WhatsApp MCP Server' },
          { href: 'https://gambot.app/whatsapp-api-for-ai-agents/', label: 'WhatsApp API for AI Agents' },
          { href: 'https://gambot.app/whatsapp-mcp/claude/', label: 'חיבור Claude' },
          { href: 'https://gambot.app/whatsapp-mcp/chatgpt/', label: 'חיבור ChatGPT' },
          { href: 'https://gambot.app/whatsapp-mcp/cursor/', label: 'חיבור Cursor' },
        ],
      },
      {
        title: '🧑‍💻 API ואינטגרציות',
        items: [
          { href: '/developers/', label: 'REST API ו-Webhooks' },
          { href: 'https://gambot.app/whatsapp-api-for-developers/', label: 'מדריך למפתחים ודוגמאות קוד' },
          { href: 'https://gambot.app/whatsapp-mcp/n8n/', label: 'n8n' },
          { href: 'https://gambot.app/whatsapp-mcp/make/', label: 'Make' },
          { href: 'https://gambot.app/whatsapp-mcp/zapier/', label: 'Zapier' },
        ],
      },
    ],
  },
  { href: '/PriceList/', label: 'מחירים' },
  { href: '/blog/', label: 'בלוג' },
  { href: '/guide/', label: 'מדריך' },
  { href: '/about/', label: 'אודות' },
  { href: '/ContactUs/', label: 'צור קשר' },
];

const NAV_LINKS_EN = [
  { href: '/en/', label: 'Home' },
  {
    label: 'Solutions',
    groups: [
      {
        title: '✅ WhatsApp API',
        items: [
          { href: '/whatsapp-business-api/', label: 'WhatsApp Business API' },
          { href: '/whatsapp-cloud-api/', label: 'WhatsApp Cloud API' },
          { href: '/whatsapp-mcp/', label: 'WhatsApp MCP Server' },
          { href: '/whatsapp-api-for-ai-agents/', label: 'API for AI Agents' },
        ],
      },
      {
        title: '🤖 Bots & AI',
        items: [
          { href: '/whatsapp-bot-builder/', label: '🧩 Bot Builder (Drag&Drop)' },
          { href: '/bot-whatsapp/', label: '🤖 WhatsApp Bots' },
          { href: '/whatsapp-ai-bot/', label: '🧠 WhatsApp AI Bot' },
          { href: '/whatsapp-chatbot/', label: '💬 AI Chatbot' },
          { href: '/whatsapp-ai-lead-bot/', label: '🎯 WhatsApp Leads Bot' },
          { href: '/whatsapp-customer-service-bot/', label: '🎧 Customer Service Bot' },
          { href: '/whatsapp-sales-bot/', label: '💰 Sales Bot' },
        ],
      },
      {
        title: '📣 Automation & Broadcast',
        items: [
          { href: '/whatsapp-automation-guide/', label: '⚙️ Automation System' },
          { href: '/whatsapp-automation/', label: '⚡ WhatsApp Automations' },
          { href: '/whatsapp-broadcast/', label: '📣 Broadcasting System' },
          { href: '/one-time-whatsapp-broadcast/', label: '🚀 One-time Broadcast (Self-serve)' },
          // DISABLED for now (managed one-time broadcast): { href: '/PriceList/ManagedBroadcast/', label: '📤 One-time Broadcast (Managed)' },
          { href: '/whatsapp-marketing/', label: '📢 Marketing & Campaigns' },
        ],
      },
      {
        title: '📋 Complementary tools',
        items: [
          { href: '/whatsapp-shared-inbox/', label: '💬 Messaging System' },
          { href: '/crm-for-business/', label: '📋 WhatsApp CRM' },
          { href: 'https://gambot.co.il/חתימה-דיגיטלית/', label: '✍️ Digital Signature (Hebrew)' },
          { href: 'https://gambot.co.il/הצעות-מחיר/', label: '📄 Price Quotes (Hebrew)' },
          { href: '/whatsapp-marketing-reports/', label: '📊 Marketing Reports' },
          { href: '/whatsapp-task-management/', label: '📋 Task Management' },
          { href: '/whatsapp-invoices/', label: '🧾 Digital Invoices' },
          { href: '/whatsapp-time-tracking/', label: '⏱️ Time Tracking' },
          { href: '/whatsapp-telephony/', label: '📞 Telephony + WhatsApp' },
        ],
      },
    ],
  },
  { href: '/en/pricing/', label: 'Pricing' },
  { href: '/en/blog/', label: 'Blog' },
  { href: '/guide/', label: 'Guide' },
  { href: '/developers/', label: 'Developers' },
  { href: '/about/', label: 'About' },
  { href: '/en/contact/', label: 'Contact' },
];

const LANG_OPTIONS = [
  { code: 'he', flag: '🇮🇱', label: 'עברית' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
  // Translated sales site (own URLs, full page load): /es/, /pt/, /ar/
  { code: 'es', flag: '🇪🇸', label: 'Español', href: '/es/' },
  { code: 'pt', flag: '🇧🇷', label: 'Português', href: '/pt/' },
  { code: 'ar', flag: '🌍', label: 'العربية', href: '/ar/' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(null);
  const [mobileOpenCat, setMobileOpenCat] = useState(null);
  const [langDropOpen, setLangDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { currentLanguage, setCurrentLanguage } = useLanguage();
  const lang = currentLanguage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
    setMobileSolutionsOpen(null);
    setMobileOpenCat(null);
    setLangDropOpen(false);
  }, [pathname]);

  // NOTE: all hooks must run before any conditional return — hiding the navbar on
  // campaign/standalone routes is decided AFTER the hooks so the hook order stays stable
  // (a `useEffect` used to sit after this early return, violating the Rules of Hooks).
  const EN_CAMPAIGN_PATHS = ['/whatsapp-bot-campaign', '/crm-for-business', '/whatsapp-business-system', '/whatsapp-marketing', '/whatsapp-bot-types'];
  const isEnCampaign = EN_CAMPAIGN_PATHS.some(p => pathname?.startsWith(p));
  if (pathname?.startsWith('/complete-waba') || pathname?.startsWith('/קמפיין-') || isEnCampaign) return null;

  const changeLang = (code) => {
    setCurrentLanguage(code);
    localStorage.setItem('gambot_lang', code);
    document.documentElement.dir = code === 'he' ? 'rtl' : 'ltr';
    document.documentElement.lang = code;
    setLangDropOpen(false);
  };

  const NAV_LINKS = lang === 'he' ? NAV_LINKS_HE : NAV_LINKS_EN;
  const isRTL = lang === 'he';
  const currentLang = LANG_OPTIONS.find(l => l.code === lang);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} dir={isRTL ? 'rtl' : 'ltr'} aria-label={isRTL ? 'ניווט ראשי' : 'Main navigation'}
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpenDropdown(null); setLangDropOpen(false); if (isOpen) setIsOpen(false); } }}>
      <div className={styles.container}>
        {/* Logo — in RTL (Hebrew) pushed to the LEFT (order 1), hamburger takes the RIGHT (order -1) */}
        <Link href="/" className={styles.logo} style={isRTL ? { order: 1 } : {}}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gambot_logo_transparent.png"
            alt={isRTL ? 'גמבוט — לדף הבית' : 'Gambot — home'}
            width={130}
            height={44}
            style={{ display: 'block', width: '44px', height: '44px', objectFit: 'contain' }}
          />
        </Link>

        {/* Desktop links */}
        <ul className={styles.links}>
          {NAV_LINKS.map((link, i) =>
            link.groups ? (
              <li
                key={i}
                className={styles.dropdown}
                onMouseEnter={() => setOpenDropdown(i)}
                onMouseLeave={() => setOpenDropdown(null)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenDropdown((cur) => (cur === i ? null : cur)); }}
              >
                <button
                  type="button"
                  className={styles.dropBtn}
                  aria-haspopup="true"
                  aria-expanded={openDropdown === i}
                  onClick={() => setOpenDropdown(i)}
                >
                  {link.label} <span aria-hidden="true">▾</span>
                </button>
                <div className={`${styles.megaMenu} ${openDropdown === i ? styles.dropOpen : ''}`}>
                  {link.groups.map((group, gi) => (
                    <div key={gi} className={styles.megaCol}>
                      <div className={styles.megaTitle}>{group.title}</div>
                      <ul className={styles.megaList}>
                        {group.items.map((child, j) => (
                          <li key={j}>
                            <Link href={child.href} className={styles.dropItem}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            ) : (
              <li key={i}>
                <Link href={link.href} className={`${styles.link} ${pathname === link.href ? styles.active : ''}`}>
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Desktop CTA + Lang */}
        <div className={styles.cta}>
          {/* Language dropdown */}
          <div className={styles.langWrapper}>
            <button
              className={styles.langBtn}
              type="button"
              onClick={() => setLangDropOpen(v => !v)}
              aria-label={isRTL ? 'שינוי שפה' : 'Change language'}
              aria-haspopup="true"
              aria-expanded={langDropOpen}
            >
              <span>{currentLang?.flag}</span>
              <span className={styles.langLabel}>{currentLang?.code === 'he' ? 'עב' : 'EN'}</span>
              <span className={styles.langArrow}>▾</span>
            </button>
            {langDropOpen && (
              <div className={styles.langDrop}>
                {LANG_OPTIONS.map(opt => (opt.href ? (
                  <a
                    key={opt.code}
                    href={opt.href}
                    lang={opt.code}
                    hrefLang={opt.code}
                    className={styles.langOption}
                    style={{ textDecoration: 'none' }}
                  >
                    <span>{opt.flag}</span>
                    <span>{opt.label}</span>
                  </a>
                ) : (
                  <button
                    key={opt.code}
                    type="button"
                    lang={opt.code}
                    aria-current={lang === opt.code ? 'true' : undefined}
                    className={`${styles.langOption} ${lang === opt.code ? styles.langOptionActive : ''}`}
                    onClick={() => changeLang(opt.code)}
                  >
                    <span>{opt.flag}</span>
                    <span>{opt.label}</span>
                  </button>
                )))}
              </div>
            )}
          </div>
          <Link href={lang === 'he' ? '/OnboardingProcess/' : '/OnboardingProcess/?lang=en'} className={styles.ctaBtn}>
            {lang === 'he' ? 'צור חשבון' : 'Sign Up'}
          </Link>
          <Link href="/login" className={styles.loginBtn}>
            {lang === 'he' ? 'כניסה' : 'Login'}
          </Link>
        </div>

        {/* Hamburger — in RTL: RIGHT side (order -1 = before logo); in LTR: RIGHT side (space-between end) */}
        <button
          className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isRTL ? 'תפריט' : 'Menu'}
          aria-expanded={isOpen}
          style={isRTL ? { order: -1 } : {}}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className={styles.mobileMenu} dir={isRTL ? 'rtl' : 'ltr'}>
          {NAV_LINKS.map((link, i) =>
            link.groups ? (
              <div key={i} className={styles.mobileAccordion}>
                <button
                  type="button"
                  className={styles.mobileAccordionBtn}
                  aria-expanded={mobileSolutionsOpen === i}
                  onClick={() => setMobileSolutionsOpen(v => (v === i ? null : i))}
                >
                  <span>{link.label}</span>
                  <span className={`${styles.mobileAccordionArrow} ${mobileSolutionsOpen === i ? styles.mobileAccordionArrowOpen : ''}`}>
                    ▾
                  </span>
                </button>
                {mobileSolutionsOpen === i && (
                  <div className={styles.mobileAccordionBody}>
                    {link.groups.map((group, gi) => (
                      <div key={gi} className={styles.mobileCategory}>
                        <button
                          type="button"
                          aria-expanded={mobileOpenCat === group.title}
                          className={styles.mobileCategoryBtn}
                          onClick={() => setMobileOpenCat(prev => (prev === group.title ? null : group.title))}
                        >
                          <span>{group.title}</span>
                          <span className={`${styles.mobileAccordionArrow} ${mobileOpenCat === group.title ? styles.mobileAccordionArrowOpen : ''}`}>
                            ▾
                          </span>
                        </button>
                        {mobileOpenCat === group.title && (
                          <div className={styles.mobileCategoryBody}>
                            {group.items.map((child, j) => (
                              <Link key={j} href={child.href} className={styles.mobileSolutionLink} onClick={() => setIsOpen(false)}>
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={i} href={link.href} className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileLinkActive : ''}`} onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            )
          )}

          {/* Mobile bottom: CTA + lang */}
          <div className={styles.mobileCta}>
            <Link href={lang === 'he' ? '/OnboardingProcess/' : '/OnboardingProcess/?lang=en'} className={styles.ctaBtn} onClick={() => setIsOpen(false)}>
              {lang === 'he' ? 'צור חשבון' : 'Sign Up'}
            </Link>
            <Link href="/login" className={styles.loginBtn} onClick={() => setIsOpen(false)}>
              {lang === 'he' ? 'כניסה' : 'Login'}
            </Link>
          </div>
          <div className={styles.mobileLangRow}>
            {LANG_OPTIONS.map(opt => (opt.href ? (
              <a
                key={opt.code}
                href={opt.href}
                lang={opt.code}
                hrefLang={opt.code}
                className={styles.mobileLangOpt}
                style={{ textDecoration: 'none' }}
              >
                {opt.flag} {opt.label}
              </a>
            ) : (
              <button
                key={opt.code}
                type="button"
                lang={opt.code}
                aria-current={lang === opt.code ? 'true' : undefined}
                className={`${styles.mobileLangOpt} ${lang === opt.code ? styles.mobileLangOptActive : ''}`}
                onClick={() => changeLang(opt.code)}
              >
                {opt.flag} {opt.label}
              </button>
            )))}
          </div>
        </div>
      )}
    </nav>
  );
}
