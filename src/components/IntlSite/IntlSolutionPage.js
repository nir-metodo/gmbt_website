import LandingPageContent from '@/components/shared/LandingPageContent';
import { EN_PAGES } from '@/lib/enPages';
import { INTL_CODES, INTL_LANGS } from '@/lib/intlSite/langs';
import { INTL_ORIGIN, SITE_ORIGIN, OG_IMAGE, SITE_NAME } from '@/lib/enSite/site';
import { buildIntlContent, buildIntlUi, intlSolutionMeta, SOLUTION_SLUGS } from '@/lib/intlSite/solutions';
import es from '@/lib/intlSite/solutions/es.json';
import pt from '@/lib/intlSite/solutions/pt.json';
import ar from '@/lib/intlSite/solutions/ar.json';

const DICTS = { es, pt, ar };

export { SOLUTION_SLUGS };

/** hreflang set of a solution page: the English page (Israel-hosted root URL) + every translation. */
export function intlSolutionAlternates(slug) {
  const languages = { en: `${SITE_ORIGIN}/${slug}/` };
  for (const code of INTL_CODES) languages[code] = `${INTL_ORIGIN}/${code}/${slug}/`;
  languages['x-default'] = languages.en;
  return languages;
}

export function intlSolutionMetadata(lang, slug) {
  const m = intlSolutionMeta(slug, DICTS[lang]);
  const canonical = `${INTL_ORIGIN}/${lang}/${slug}/`;
  return {
    title: { absolute: m.title },
    description: m.description,
    keywords: m.keywords,
    alternates: { canonical, languages: intlSolutionAlternates(slug) },
    openGraph: {
      title: m.title,
      description: m.description,
      url: canonical,
      siteName: SITE_NAME,
      locale: INTL_LANGS[lang].locale,
      type: 'website',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [OG_IMAGE] },
  };
}

export default function IntlSolutionPage({ lang, slug }) {
  if (!EN_PAGES[slug]) return null;
  const dict = DICTS[lang];
  const intl = {
    lang,
    dir: INTL_LANGS[lang].dir,
    ui: buildIntlUi(dict),
    signupHref: `/OnboardingProcess/?lang=en&market=intl&ui=${lang}&cta=${lang}_${slug}`,
    contactHref: `/${lang}/contact/`,
  };
  return <LandingPageContent content={buildIntlContent(lang, slug, dict)} forceLang="en" intl={intl} />;
}
