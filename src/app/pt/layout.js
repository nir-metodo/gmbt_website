import { EnforceIntlLang } from '@/components/IntlSite/IntlClient';

// Layout of the translated marketing site /pt/**. The page body is always this language (ltr).
export default function IntlSiteLayout({ children }) {
  return (
    <>
      {/* First thing in <body>: lang/dir before first paint (the root <html> ships lang="pt" dir="ltr" for these pages after the build step scripts/set-html-lang.js; this covers dev and any page the step did not reach). */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='pt';document.documentElement.dir='ltr';" }} />
      <EnforceIntlLang lang="pt" />
      {children}
    </>
  );
}