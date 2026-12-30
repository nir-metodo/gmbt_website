'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import base from './Navbar.module.css';
import styles from './NavbarIntl.module.css';
import { signupHref, LOGIN_PATH } from '@/lib/enSite/site';
import { trackFunnel } from '@/lib/track';
import { INTL_LANGS, INTL_CODES, INTL_PAGES, parseIntlPath, intlPath, counterpartHref } from '@/lib/intlSite/langs';
import { getContent } from '@/lib/intlSite/content';

// Header of the translated marketing site (/es/**, /pt/**, /ar/**). Always in the page's own language and direction, every link goes
// to a page of the same language, and the language switch leads to the same page in the other languages. It does not read the
// language context, so the server-rendered HTML is final. The Hebrew header (Navbar.js) and the English one (NavbarEn.js) are untouched.

const LINKS = ['home', 'pricing', 'about', 'contact'];

// `lang` is passed on the sign-up wizard pages (not under /es /pt /ar) so the header keeps the visitor's language.
export default function NavbarIntl({ lang: forcedLang }) {
  const pathname = usePathname() || '/';
  const parsed = forcedLang ? { lang: forcedLang, page: 'home' } : (parseIntlPath(pathname) || { lang: 'es', page: 'home' });
  const lang = parsed.lang;
  const page = parsed.page && INTL_PAGES.includes(parsed.page) ? parsed.page : 'home';
  const t = getContent(lang).ui;
  const dir = INTL_LANGS[lang].dir;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setIsOpen(false); }, [pathname]);

  const signup = signupHref('nav', forcedLang ? intlPath(forcedLang, 'home') : pathname);
  // the login page opens in the page's own language (?ui=, see LangSync)
  const loginHref = `${LOGIN_PATH}?lang=en&ui=${lang}`;
  const onSignup = (placement) => trackFunnel('cta_click', {
    cta_id: `${placement}_signup`, placement, destination_group: 'signup', page_group: 'intl', page_id: `${lang}-${page}`,
  });
  const switchToHebrew = () => {
    try { window.localStorage.setItem('gambot_lang', 'he'); } catch { /* ignore */ }
  };

  // Language options: English, the other translations and Hebrew. Plain links (full page load) on purpose, like the other headers.
  const options = [
    { code: 'en', label: 'English', short: 'EN', href: counterpartHref('en', page), lang: 'en' },
    ...INTL_CODES.map((code) => ({
      code, label: INTL_LANGS[code].native, short: code.toUpperCase(), href: counterpartHref(code, page), lang: code,
    })),
    { code: 'he', label: 'עברית', short: 'HE', href: '/', lang: 'he', onClick: switchToHebrew },
  ];

  return (
    <nav
      className={`${base.nav} ${scrolled ? base.scrolled : ''}`}
      dir={dir}
      lang={lang}
      aria-label={t.navLabel}
      onKeyDown={(e) => { if (e.key === 'Escape' && isOpen) setIsOpen(false); }}
    >
      <div className={base.container}>
        <Link href={intlPath(lang, 'home')} className={base.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gambot_logo_transparent.png"
            alt={t.logoAlt}
            width={44}
            height={44}
            style={{ display: 'block', width: '44px', height: '44px', objectFit: 'contain' }}
          />
        </Link>

        <ul className={`${base.links} ${styles.links}`}>
          {LINKS.map((key) => {
            const href = intlPath(lang, key);
            return (
              <li key={key}>
                <Link href={href} className={`${base.link} ${pathname === href ? base.active : ''}`}>{t[key]}</Link>
              </li>
            );
          })}
        </ul>

        <div className={base.cta}>
          <div className={styles.langs} role="group" aria-label={t.language}>
            {options.map((o) => (
              <a
                key={o.code}
                href={o.href}
                lang={o.lang}
                hrefLang={o.lang}
                title={o.label}
                aria-label={`${t.switchTo} ${o.label}`}
                aria-current={o.code === lang ? 'true' : undefined}
                className={`${styles.langOpt} ${o.code === lang ? styles.langActive : ''}`}
                onClick={o.onClick}
              >
                {o.short}
              </a>
            ))}
          </div>
          <Link href={loginHref} className={base.loginBtn}>{t.login}</Link>
          <Link href={signup} className={base.ctaBtn} onClick={() => onSignup('nav')}>{t.trial}</Link>
        </div>

        <button
          className={`${base.hamburger} ${isOpen ? base.hamburgerOpen : ''}`}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={t.menu}
          aria-expanded={isOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {isOpen && (
        <div className={base.mobileMenu} dir={dir}>
          {LINKS.map((key) => {
            const href = intlPath(lang, key);
            return (
              <Link key={key} href={href} className={`${base.mobileLink} ${pathname === href ? base.mobileLinkActive : ''}`} onClick={() => setIsOpen(false)}>
                {t[key]}
              </Link>
            );
          })}
          <div className={base.mobileCta}>
            <Link href={signup} className={base.ctaBtn} onClick={() => { setIsOpen(false); onSignup('nav_mobile'); }}>{t.trial}</Link>
            <Link href={loginHref} className={base.loginBtn} onClick={() => setIsOpen(false)}>{t.login}</Link>
          </div>
          <div className={base.mobileLangRow}>
            {options.filter((o) => o.code !== lang).map((o) => (
              <a key={o.code} href={o.href} lang={o.lang} hrefLang={o.lang} className={base.mobileLangOpt} onClick={() => { if (o.onClick) o.onClick(); setIsOpen(false); }}>
                {o.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
