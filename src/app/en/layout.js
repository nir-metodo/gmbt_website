import EnforceEnglish from '@/components/EnglishSite/EnforceEnglish';

// Layout of the English marketing site (/en/**). The page body is always English, left-to-right.
export default function EnglishSiteLayout({ children }) {
  return (
    <>
      {/* First thing in <body>: set lang/dir before first paint, so a returning visitor whose saved language is Hebrew
          never sees a right-to-left flash. (The root <html> ships lang="en" dir="ltr" for these pages after the build step
          scripts/set-html-lang.js; this covers dev and any page the step did not reach.) */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en';document.documentElement.dir='ltr';" }} />
      <EnforceEnglish />
      {children}
    </>
  );
}
