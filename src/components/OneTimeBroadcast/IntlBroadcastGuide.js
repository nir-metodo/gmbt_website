import { EnPage, Hero, Section, breadcrumbJsonLd } from '@/components/EnglishSite/ui';
import { INTL_ORIGIN, SITE_NAME, OG_IMAGE } from '@/lib/enSite/site';
import { BROADCAST_CONTENT, BROADCAST_LANGS } from '@/lib/intlBroadcast/content';
import { BROADCAST_GUIDES, GUIDE_SLUGS } from '@/lib/intlBroadcast/guides';

const path = (lang, slug) => `/${lang}/one-time-broadcast/${slug}/`;

export const guideParams = () => GUIDE_SLUGS.map((guide) => ({ guide }));

export function guideMetadata(lang, slug) {
  const g = BROADCAST_GUIDES[lang][slug];
  const url = `${INTL_ORIGIN}${path(lang, slug)}`;
  return {
    title: { absolute: `${g.title} | ${SITE_NAME}` },
    description: g.description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(BROADCAST_LANGS.map((l) => [l, `${INTL_ORIGIN}${path(l, slug)}`])), 'x-default': `${INTL_ORIGIN}${path('en', slug)}` },
    },
    openGraph: { title: g.title, description: g.description, url, siteName: SITE_NAME, type: 'article', images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }] },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [OG_IMAGE] },
  };
}

export default function IntlBroadcastGuide({ lang, slug }) {
  const g = BROADCAST_GUIDES[lang][slug];
  const { ui } = BROADCAST_GUIDES[lang];
  const t = BROADCAST_CONTENT[lang];
  const home = `/${lang}/one-time-broadcast/`;
  return (
    <EnPage path={path(lang, slug)} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} skipPageView={lang !== 'en'}
      jsonLd={[breadcrumbJsonLd([{ name: t.h1, path: home }, { name: g.title, path: path(lang, slug) }])]}>
      <Hero title={g.title} lead={g.description} actions={<a href={`${home}#order`}>{ui.cta} →</a>} />
      <Section narrow>
        {g.sections.map(([heading, text]) => <div key={heading}><h2>{heading}</h2><p>{text}</p></div>)}
      </Section>
      <Section tone="tint" title={ui.examples} narrow>
        {g.examples.map(([label, message]) => (
          <div key={label}><h3>{label}</h3><p dir="auto">{message}</p></div>
        ))}
        <p>{ui.note}</p>
      </Section>
      <Section title={ui.more} narrow>
        <ul>
          <li><a href={home}>{t.h1}</a></li>
          {GUIDE_SLUGS.filter((s) => s !== slug).map((s) => <li key={s}><a href={path(lang, s)}>{BROADCAST_GUIDES[lang][s].title}</a></li>)}
        </ul>
      </Section>
    </EnPage>
  );
}
