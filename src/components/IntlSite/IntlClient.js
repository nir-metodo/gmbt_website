'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import styles from '@/components/EnglishSite/EnglishSite.module.css';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackFunnel } from '@/lib/track';
import { signupHref } from '@/lib/enSite/site';
import { INTL_LANGS } from '@/lib/intlSite/langs';

/**
 * Client pieces of the translated marketing site (/es/**, /pt/**, /ar/**).
 *
 * The shared language context only knows Hebrew and English, so these pages keep the context on English (the cookie banner,
 * the accessibility toolbar and the WhatsApp widget then use their English texts) while <html lang/dir> and the page body
 * carry the real language. The sign-up wizard also exists only in English / Hebrew, so every sign-up link opens it in English
 * (signupHref) and the page says so.
 */

/** Sets <html lang/dir> for the page's language and keeps the shared context English (no geo lookups, no Hebrew flip). */
export function EnforceIntlLang({ lang }) {
  const { setCurrentLanguage } = useLanguage();
  useEffect(() => {
    setCurrentLanguage('en');
    document.documentElement.lang = lang;
    document.documentElement.dir = INTL_LANGS[lang].dir;
  }, [setCurrentLanguage, lang]);
  return null;
}

/** One `marketing_page_view` per page, tagged with the page language (group "intl"). */
export function IntlPageView({ lang, page }) {
  useEffect(() => {
    trackFunnel('marketing_page_view', { page_language: lang, page_group: 'intl', page_id: `${lang}-${page}` });
  }, [lang, page]);
  return null;
}

function fire(lang, page, ctaId, placement, destination) {
  trackFunnel('cta_click', {
    cta_id: ctaId,
    placement,
    destination_group: destination,
    page_group: 'intl',
    page_id: `${lang}-${page}`,
  });
}

/** Opens the (English) sign-up wizard, tagged `cta=<placement>_<lang>-<page>`. */
export function IntlSignupCta({ lang, page, placement, variant = 'primary', plan, children }) {
  const href = signupHref(placement, `/${lang}/${page === 'home' ? '' : `${page}/`}`);
  return (
    <Link
      href={href}
      className={variant === 'primary' ? styles.btnPrimary : styles.btnSecondary}
      onClick={() => fire(lang, page, `${placement}_signup${plan ? `_${plan}` : ''}`, placement, 'signup')}
    >
      {children}
    </Link>
  );
}

export function IntlLinkCta({ lang, page, href, placement, destination, variant = 'secondary', children }) {
  return (
    <Link
      href={href}
      className={variant === 'primary' ? styles.btnPrimary : styles.btnSecondary}
      onClick={() => fire(lang, page, `${placement}_${destination}`, placement, destination)}
    >
      {children}
    </Link>
  );
}
