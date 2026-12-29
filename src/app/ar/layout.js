import { EnforceIntlLang } from '@/components/IntlSite/IntlClient';
import '@/components/IntlSite/IntlRtl.css';

// Layout of the translated marketing site /ar/**. The page body is always this language (rtl).
export default function IntlSiteLayout({ children }) {
  return (
    <>
      {/* First thing in <body>: lang/dir before first paint (the root <html> ships lang="ar" dir="rtl" for these pages after the build step scripts/set-html-lang.js; this covers dev and any page the step did not reach). */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='ar';document.documentElement.dir='rtl';" }} />
      <EnforceIntlLang lang="ar" />
      {children}
    </>
  );
}