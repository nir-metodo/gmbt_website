import { EnPage, Hero, Section, Grid, Card, DataTable, breadcrumbJsonLd } from '@/components/EnglishSite/ui';
import { INTL_ORIGIN, SITE_ORIGIN, SITE_NAME, OG_IMAGE } from '@/lib/enSite/site';
import { OTB_TIERS, OTB_MIN_ORDER } from '@/lib/oneTimeBroadcastPricing';
import { BROADCAST_CONTENT, BROADCAST_LANGS, ILS_PER_USD } from '@/lib/intlBroadcast/content';
import { BROADCAST_GUIDES, GUIDE_SLUGS } from '@/lib/intlBroadcast/guides';
import IntlBroadcastOrder from './IntlBroadcastOrder';

const path = (lang) => `/${lang}/one-time-broadcast/`;
const usd = (ils, digits = 2) => `$${(ils / ILS_PER_USD).toFixed(digits)}`;

export function broadcastMetadata(lang) {
  const t = BROADCAST_CONTENT[lang];
  const url = `${INTL_ORIGIN}${path(lang)}`;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(BROADCAST_LANGS.map((l) => [l, `${INTL_ORIGIN}${path(l)}`])), 'x-default': `${INTL_ORIGIN}${path('en')}` },
    },
    openGraph: { title: t.title, description: t.description, url, siteName: SITE_NAME, type: 'website', images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }] },
    twitter: { card: 'summary_large_image', title: t.title, description: t.description, images: [OG_IMAGE] },
  };
}

export default function IntlBroadcastPage({ lang }) {
  const t = BROADCAST_CONTENT[lang];
  const url = `${INTL_ORIGIN}${path(lang)}`;
  const home = { en: 'Home', es: 'Inicio', pt: 'Início', ar: 'الرئيسية' }[lang];
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: t.h1, serviceType: 'WhatsApp broadcast', description: t.description, url,
      provider: { '@id': `${SITE_ORIGIN}/#organization` },
      offers: { '@type': 'Offer', priceCurrency: 'USD', price: (OTB_MIN_ORDER / ILS_PER_USD).toFixed(2) },
    },
    breadcrumbJsonLd([{ name: home, path: `/${lang}/` }, { name: t.h1, path: path(lang) }]),
  ];
  return (
    <EnPage path={path(lang)} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} skipPageView={lang !== 'en'} jsonLd={jsonLd}>
      <Hero title={t.h1} lead={t.lead} actions={<a href="#order">{t.orderTitle} ↓</a>} />
      <Section tone="tint" title={t.usesTitle}>
        <Grid cols={3}>{t.uses.map(([title, text]) => <Card key={title} title={title}>{text}</Card>)}</Grid>
      </Section>
      <Section title={t.rulesTitle} narrow>
        <ul>{t.rules.map((r) => <li key={r}>{r}</li>)}</ul>
      </Section>
      <Section tone="tint" title={t.priceTitle} narrow>
        <DataTable
          columns={[t.range, t.per]}
          rows={OTB_TIERS.map((x) => [`${x.from.toLocaleString('en-US')}–${x.to.toLocaleString('en-US')}`, usd(x.price, 3)])}
          note={t.priceNote.replace('{min}', usd(OTB_MIN_ORDER))}
        />
      </Section>
      <Section title={BROADCAST_GUIDES[lang].ui.more} narrow>
        <ul>{GUIDE_SLUGS.map((s) => <li key={s}><a href={`${path(lang)}${s}/`}>{BROADCAST_GUIDES[lang][s].title}</a></li>)}</ul>
      </Section>
      <Section id="order" title={t.orderTitle} narrow>
        <IntlBroadcastOrder lang={lang} />
      </Section>
    </EnPage>
  );
}
