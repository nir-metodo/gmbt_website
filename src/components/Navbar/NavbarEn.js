'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import base from './Navbar.module.css';
import styles from './NavbarEn.module.css';
import intlStyles from './NavbarIntl.module.css';
import { buildNavEn } from './navEn.data.js';
import { isEnPageLive, hebrewCounterpart } from '@/lib/enSite/registry';
import { signupHref, LOGIN_PATH, pageGroupFromPath, pageIdFromPath } from '@/lib/enSite/site';
import { EN_PAGES } from '@/lib/enPages';
import { trackFunnel } from '@/lib/track';
import { INTL_CODES, INTL_LANGS, pageFromEnPath, counterpartHref } from '@/lib/intlSite/langs';

// English-only header for the English marketing site (/en/**), the English alias pages and the /<section>/en/ documents.
// Always English, always LTR, and every link goes to an English page - it does not read the language context, so the
// server-rendered HTML is final. The Hebrew header (Navbar.js) is untouched and keeps serving every Hebrew page.

// English URLs whose Hebrew counterpart is not derivable from EN_PAGES.
const HEBREW_OVERRIDES = { 'one-time-whatsapp-broadcast': '/דיוור-חד-פעמי/' };

/** The equivalent page on the Hebrew site, for the language switch ("/" when there is none). */
export function hebrewHrefFor(pathname) {
  let segs = [];
  try { segs = decodeURIComponent(pathname || '').split('/').filter(Boolean); } catch { segs = (pathname || '').split('/').filter(Boolean); }
  if (!segs.length) return '/';
  if (segs[0] === 'en') return hebrewCounterpart(pathname);
  if (segs.length === 2 && segs[1] === 'en') return `/${segs[0]}/`;
  if (segs.length === 1) {
    if (HEBREW_OVERRIDES[segs[0]]) return HEBREW_OVERRIDES[segs[0]];
    if (EN_PAGES[segs[0]]) return `/${EN_PAGES[segs[0]].heSlug}/`;
  }
  return '/';
}

export default function NavbarEn() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
    setMobileOpen(null);
  }, [pathname]);

  const nav = buildNavEn(isEnPageLive);
  const signup = signupHref('nav', pathname);
  const heHref = hebrewHrefFor(pathname);
  // The same page in the translated sites (es / pt / ar) when it exists, otherwise that language's home page.
  const intlPage = pageFromEnPath(pathname) || 'home';
  const intlOptions = INTL_CODES.map((code) => ({ code, label: INTL_LANGS[code].native, href: counterpartHref(code, intlPage) }));

  const onSignup = (placement) => trackFunnel('cta_click', {
    cta_id: `${placement}_signup`,
    placement,
    destination_group: 'signup',
    page_group: pageGroupFromPath(pathname),
    page_id: pageIdFromPath(pathname),
  });
  // Language switch: remember the choice (same key as the Hebrew header, Navbar.js changeLang('he')), then follow the plain link. It is a
  // full page load on purpose (<a>, not <Link>): the Hebrew page resolves its own language and direction from the saved choice (LangSync),
  // and Back/Forward between the two versions reload the page instead of showing one version's page with the other one's in-memory language.
  const switchToHebrew = () => {
    try { window.localStorage.setItem('gambot_lang', 'he'); } catch { /* ignore */ }
  };

  return (
    <nav
      className={`${base.nav} ${scrolled ? base.scrolled : ''}`}
      dir="ltr"
      lang="en"
      aria-label="Main navigation"
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpenDropdown(null); if (isOpen) setIsOpen(false); } }}
    >
      <div className={base.container}>
        <Link href="/en/" className={base.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gambot_logo_transparent.png"
            alt="Gambot - home"
            width={44}
            height={44}
            style={{ display: 'block', width: '44px', height: '44px', objectFit: 'contain' }}
          />
        </Link>

        <ul className={`${base.links} ${styles.links}`}>
          {nav.map((item, i) =>
            item.groups ? (
              <li
                key={item.label}
                className={base.dropdown}
                onMouseEnter={() => setOpenDropdown(i)}
                onMouseLeave={() => setOpenDropdown(null)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenDropdown((cur) => (cur === i ? null : cur)); }}
              >
                <button
                  type="button"
                  className={base.dropBtn}
                  aria-haspopup="true"
                  aria-expanded={openDropdown === i}
                  onClick={() => setOpenDropdown((cur) => (cur === i ? null : i))}
                >
                  {item.label} <span aria-hidden="true">▾</span>
                </button>
                <div className={`${base.megaMenu} ${item.groups.length > 3 ? styles.wide : ''} ${openDropdown === i ? base.dropOpen : ''}`}>
                  {item.groups.map((group) => (
                    <div key={group.title} className={`${base.megaCol} ${styles.col}`}>
                      <div className={base.megaTitle}>{group.title}</div>
                      <ul className={base.megaList}>
                        {group.items.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} className={base.dropItem}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link href={item.href} className={`${base.link} ${pathname === item.href ? base.active : ''}`}>
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className={base.cta}>
          <div className={intlStyles.langs} role="group" aria-label="Languages">
            {intlOptions.map((o) => (
              <a key={o.code} href={o.href} lang={o.code} hrefLang={o.code} title={o.label} aria-label={`Switch to ${o.label}`} className={intlStyles.langOpt}>
                {o.code.toUpperCase()}
              </a>
            ))}
          </div>
          <a href={heHref} className={`${base.langBtn} ${styles.hebrew}`} lang="he" hrefLang="he" onClick={switchToHebrew} aria-label="Switch to Hebrew">
            <span aria-hidden="true">🇮🇱</span>
            <span className={base.langLabel}>עברית</span>
          </a>
          <Link href={LOGIN_PATH} className={base.loginBtn}>Log in</Link>
          <Link href={signup} className={base.ctaBtn} onClick={() => onSignup('nav')}>Start free trial</Link>
        </div>

        <button
          className={`${base.hamburger} ${isOpen ? base.hamburgerOpen : ''}`}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
          aria-expanded={isOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {isOpen && (
        <div className={base.mobileMenu} dir="ltr">
          {nav.map((item) =>
            item.groups ? (
              <div key={item.label} className={base.mobileAccordion}>
                <button
                  type="button"
                  className={base.mobileAccordionBtn}
                  aria-expanded={mobileOpen === item.label}
                  onClick={() => setMobileOpen((cur) => (cur === item.label ? null : item.label))}
                >
                  <span>{item.label}</span>
                  <span className={`${base.mobileAccordionArrow} ${mobileOpen === item.label ? base.mobileAccordionArrowOpen : ''}`}>▾</span>
                </button>
                {mobileOpen === item.label && (
                  <div className={base.mobileAccordionBody}>
                    {item.groups.map((group) => (
                      <div key={group.title} className={base.mobileCategory}>
                        <div className={styles.mobileGroupTitle}>{group.title}</div>
                        <div className={base.mobileCategoryBody}>
                          {group.items.map((child) => (
                            <Link key={child.href} href={child.href} className={base.mobileSolutionLink} onClick={() => setIsOpen(false)}>
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={`${base.mobileLink} ${pathname === item.href ? base.mobileLinkActive : ''}`} onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
            )
          )}

          <div className={base.mobileCta}>
            <Link href={signup} className={base.ctaBtn} onClick={() => { setIsOpen(false); onSignup('nav_mobile'); }}>Start free trial</Link>
            <Link href={LOGIN_PATH} className={base.loginBtn} onClick={() => setIsOpen(false)}>Log in</Link>
          </div>
          <div className={base.mobileLangRow}>
            {intlOptions.map((o) => (
              <a key={o.code} href={o.href} lang={o.code} hrefLang={o.code} className={base.mobileLangOpt} onClick={() => setIsOpen(false)}>{o.label}</a>
            ))}
            <a href={heHref} lang="he" hrefLang="he" className={base.mobileLangOpt} onClick={() => { switchToHebrew(); setIsOpen(false); }}>
              🇮🇱 עברית
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
