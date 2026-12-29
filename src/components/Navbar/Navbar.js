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
        title: '🤖 בוטים ו-AI',
        items: [
          { href: '/יצירת-בוטים-וואטסאפ/', label: '🧩 יצירת בוטים (Drag&Drop)' },
          { href: '/בוט-וואטסאפ/', label: '🤖 בוטים לוואטסאפ' },
          { href: '/בוט-ai-וואטסאפ/', label: '🧠 בוט AI לוואטסאפ' },
          { href: '/צאטבוט-וואטסאפ/', label: '💬 צ׳אטבוט AI' },
          { href: '/בוט-לידים-וואטסאפ/', label: '🎯 בוט לידים וואטסאפ' },
          { href: '/בוט-שירות-לקוחות-וואטסאפ/', label: '🎧 בוט שירות לקוחות' },
          { href: '/בוט-מכירות-וואטסאפ/', label: '💰 בוט מכירות' },
        ],
      },
      {
        title: '📣 אוטומציה ודיוור',
        items: [
          { href: '/מערכת-אוטומציה-וואטסאפ/', label: '⚙️ מערכת אוטומציה' },
          { href: '/אוטומציה-בוואטסאפ/', label: '⚡ אוטומציות וואטסאפ' },
          { href: '/מערכת-דיוור-וואטסאפ/', label: '📣 מערכת דיוור' },
          { href: '/one-time-broadcast/', label: '🚀 דיוור חד־פעמי — עשה זאת בעצמך' },
          // DISABLED for now (managed one-time broadcast): { href: '/PriceList/ManagedBroadcast/', label: '📤 דיוור חד־פעמי (שירות מנוהל)' },
          { href: '/שיווק-בוואטסאפ/', label: '📢 שיווק וקמפיינים' },
        ],
      },
      {
        title: '📋 CRM וניהול עסק',
        items: [
          { href: '/מערכת-שיווק-בוואטסאפ/', label: '💬 מערכת התכתבות' },
          { href: '/וואטסאפ-crm/', label: '📋 WhatsApp CRM' },
          { href: '/חתימה-דיגיטלית/', label: '✍️ חתימה דיגיטלית' },
          { href: '/הצעות-מחיר/', label: '📄 הצעות מחיר' },
          { href: '/ניהול-מדיה/', label: '📊 דוחות שיווק' },
          { href: '/ניהול-משימות/', label: '📋 ניהול משימות' },
          { href: '/חשבוניות-דיגיטליות/', label: '🧾 חשבוניות דיגיטליות' },
          { href: '/דיווח-שעות-עובדים/', label: '⏱️ דיווח שעות' },
          { href: '/טלפוניה-וואטסאפ/', label: '📞 טלפוניה + וואטסאפ' },
        ],
      },
    ],
  },
  { href: '/PriceList/', label: 'מחירים' },
  { href: '/blog/', label: 'בלוג' },
  { href: '/guide/', label: 'מדריך' },
  { href: '/developers/', label: 'מפתחים' },
  { href: '/about/', label: 'אודות' },
  { href: '/ContactUs/', label: 'צור קשר' },
];

const NAV_LINKS_EN = [
  { href: '/', label: 'Home' },
  {
    label: 'Solutions',
    groups: [
      {
        title: '🤖 Bots & AI',
        items: [
          { href: '/יצירת-בוטים-וואטסאפ/', label: '🧩 Bot Builder (Drag&Drop)' },
          { href: '/בוט-וואטסאפ/', label: '🤖 WhatsApp Bots' },
          { href: '/בוט-ai-וואטסאפ/', label: '🧠 WhatsApp AI Bot' },
          { href: '/צאטבוט-וואטסאפ/', label: '💬 AI Chatbot' },
          { href: '/בוט-לידים-וואטסאפ/', label: '🎯 WhatsApp Leads Bot' },
          { href: '/בוט-שירות-לקוחות-וואטסאפ/', label: '🎧 Customer Service Bot' },
          { href: '/בוט-מכירות-וואטסאפ/', label: '💰 Sales Bot' },
        ],
      },
      {
        title: '📣 Automation & Broadcast',
        items: [
          { href: '/מערכת-אוטומציה-וואטסאפ/', label: '⚙️ Automation System' },
          { href: '/אוטומציה-בוואטסאפ/', label: '⚡ WhatsApp Automations' },
          { href: '/מערכת-דיוור-וואטסאפ/', label: '📣 Broadcasting System' },
          { href: '/one-time-broadcast/', label: '🚀 One-time Broadcast (Self-serve)' },
          // DISABLED for now (managed one-time broadcast): { href: '/PriceList/ManagedBroadcast/', label: '📤 One-time Broadcast (Managed)' },
          { href: '/שיווק-בוואטסאפ/', label: '📢 Marketing & Campaigns' },
        ],
      },
      {
        title: '📋 CRM & Business',
        items: [
          { href: '/מערכת-שיווק-בוואטסאפ/', label: '💬 Messaging System' },
          { href: '/וואטסאפ-crm/', label: '📋 WhatsApp CRM' },
          { href: '/חתימה-דיגיטלית/', label: '✍️ Digital Signature' },
          { href: '/הצעות-מחיר/', label: '📄 Price Quotes' },
          { href: '/ניהול-מדיה/', label: '📊 Marketing Reports' },
          { href: '/ניהול-משימות/', label: '📋 Task Management' },
          { href: '/חשבוניות-דיגיטליות/', label: '🧾 Digital Invoices' },
          { href: '/דיווח-שעות-עובדים/', label: '⏱️ Time Tracking' },
          { href: '/טלפוניה-וואטסאפ/', label: '📞 Telephony + WhatsApp' },
        ],
      },
    ],
  },
  { href: '/PriceList/', label: 'Pricing' },
  { href: '/blog/', label: 'Blog' },
  { href: '/guide/', label: 'Guide' },
  { href: '/developers/', label: 'Developers' },
  { href: '/about/', label: 'About' },
  { href: '/ContactUs/', label: 'Contact' },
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
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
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
    setMobileSolutionsOpen(false);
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
          <Link href="/OnboardingProcess/" className={styles.ctaBtn}>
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
                  aria-expanded={mobileSolutionsOpen}
                  onClick={() => setMobileSolutionsOpen(v => !v)}
                >
                  <span>{link.label}</span>
                  <span className={`${styles.mobileAccordionArrow} ${mobileSolutionsOpen ? styles.mobileAccordionArrowOpen : ''}`}>
                    ▾
                  </span>
                </button>
                {mobileSolutionsOpen && (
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
            <Link href="/OnboardingProcess/" className={styles.ctaBtn} onClick={() => setIsOpen(false)}>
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
