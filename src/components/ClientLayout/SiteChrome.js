'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar/Navbar';
import NavbarEn from '@/components/Navbar/NavbarEn';
import Footer from '@/components/Footer/Footer';
import FooterEn from '@/components/Footer/FooterEn';
import NavbarIntl from '@/components/Navbar/NavbarIntl';
import FooterIntl from '@/components/Footer/FooterIntl';
import { getContent } from '@/lib/intlSite/content';
import { isEnglishChromePath, isIntlSitePath, INTL_SEGMENTS } from '@/lib/globalEnPaths';
import CookieConsent from '@/components/Compliance/CookieConsent';
import AccessibilityToolbar from '@/components/Compliance/AccessibilityToolbar';
import GambotWhatsAppWidget from '@/components/Widget/GambotWhatsAppWidget';
import { useLanguage } from '@/contexts/LanguageContext';
import styles from '@/components/Compliance/Compliance.module.css';

// Public document pages (signer-facing forms & e-signature) must render as a clean, standalone
// document — WITHOUT the marketing site's global navbar/footer. Those pages carry their own header
// and a clickable "Powered by Gambot" footer. Detected by URL segment because the live URLs are
// rewritten to /{org}/form/{id}/{token} and /{org}/esignature/{id}/{token}.
// The embeddable chat-widget iframe (/wabaChatWidgetIframe) is bare too: it is loaded inside customers'
// sites, so it must never render our navbar/footer, cookie banner or accessibility button.
// /connection-help and /work-session (the paid personal-session booking pages) bring their own header and are a focused two-step flow.
const BARE_ROUTE = /(?:^|\/)(form|esig|esignature|wabaChatWidgetIframe|connection-help|work-session)(?:\/|$)/i;

export default function SiteChrome({ children }) {
  const pathname = usePathname() || '';
  const { currentLanguage, uiLang } = useLanguage();
  const bare = BARE_ROUTE.test(pathname);

  if (bare) return <main>{children}</main>;

  // English marketing site (/en/**), English alias pages and /<section>/en/ documents get the English header and footer
  // (always English, English links only). Every other page - all Hebrew pages and the MCP/API cluster - keeps the
  // existing Navbar / Footer exactly as before.
  const english = isEnglishChromePath(pathname);
  // The translated marketing site (/es/**, /pt/**, /ar/**) gets its own header and footer in the page's language.
  const intl = isIntlSitePath(pathname);
  // The sign-up / payment wizard opened from a translated page (?ui=es|pt|ar) keeps that language's header and footer.
  const wizardUi = !intl && !english && uiLang ? uiLang : '';
  const intlLang = intl ? pathname.split('/').filter(Boolean)[0] : '';
  const skipText = intl && INTL_SEGMENTS.includes(intlLang) ? getContent(intlLang).ui.skip : (!intl && !english && uiLang) ? getContent(uiLang).ui.skip : (english || currentLanguage === 'en' ? 'Skip to main content' : 'דלג לתוכן הראשי');

  return (
    <>
      <a href="#main-content" className={styles.skip}>
        {skipText}
      </a>
      <CookieConsent />
      {intl ? <NavbarIntl /> : wizardUi ? <NavbarIntl lang={wizardUi} /> : english ? <NavbarEn /> : <Navbar />}
      <main id="main-content" tabIndex={-1}>{children}</main>
      {intl ? <FooterIntl /> : wizardUi ? <FooterIntl lang={wizardUi} /> : english ? <FooterEn /> : <Footer />}
      <AccessibilityToolbar />
      <GambotWhatsAppWidget />
    </>
  );
}
