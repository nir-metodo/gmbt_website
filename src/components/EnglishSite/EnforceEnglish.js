'use client';
import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * The English site is English by URL. LangSync (ClientLayout) resolves the language once, on the first load of the tab;
 * this covers the other way in - an in-app navigation to /en/** - so the shared widgets (cookie banner, accessibility
 * toolbar, WhatsApp widget) and <html lang/dir> are English and left-to-right on every English page.
 * No cleanup on purpose: the only way from the English site to a Hebrew page is the language switch in the English header,
 * which is a full page load (see NavbarEn.js), so the Hebrew page resolves its own language and Back/Forward between the two
 * versions reload the page instead of re-rendering it with this in-memory language.
 */
export default function EnforceEnglish() {
  const { setCurrentLanguage } = useLanguage();
  useEffect(() => {
    setCurrentLanguage('en');
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, [setCurrentLanguage]);
  return null;
}
