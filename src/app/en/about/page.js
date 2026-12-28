import AboutPage, { ABOUT_TITLE, ABOUT_DESCRIPTION } from '@/components/EnglishAbout/AboutPage';
import { buildEnMetadata } from '@/lib/enSite/registry';

export const metadata = buildEnMetadata('/en/about/', {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  keywords: 'about Gambot, Gambot WhatsApp Business platform, Nir Segas, Official Meta Partner',
});

export default function EnglishAboutRoute() {
  return <AboutPage />;
}
