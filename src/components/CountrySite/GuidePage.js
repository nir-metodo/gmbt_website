import { EnPage, Hero, Section, Faq, DataTable, breadcrumbJsonLd, enStyles } from '@/components/EnglishSite/ui';
import { IntlPageView, IntlSignupCta, IntlLinkCta } from '@/components/IntlSite/IntlClient';
import { getContent } from '@/lib/intlSite/content';
import { INTL_ORIGIN, SITE_ORIGIN, SITE_NAME, OG_IMAGE } from '@/lib/enSite/site';
import { USD_PLANS, formatUsd } from '@/lib/pricing/usdPlans';
import { MARKETS, META_PRICING_URL } from '@/lib/countries/markets';
import { COUNTRY_GUIDES } from '@/lib/countries/guides';

// Spanish only for now (the first market with guides is Mexico); add labels per language when another market gets one.
const UI = {
  es: {
    related: 'Más guías para', category: 'Categoría del mensaje', perMessage: 'USD por mensaje entregado', forThousand: 'USD por 1.000 mensajes',
    marketing: 'Marketing', utility: 'Utilidad', plans: 'Planes de Gambot al mes', plan: 'Plan', price: 'USD al mes',
    rates: 'Tarifa de Meta a números {dial}', ratesNote: 'Según la copia de Gambot de las tarifas de Meta, actualizada el 1 de enero de 2027. Confirma la cifra vigente en su página.',
    example: 'Ejemplo: {n} mensajes de marketing entregados a números de México cuestan {meta} en tarifas de Meta, más el plan.', ratesLink: 'Página de precios de Meta',
  },
};

export const guideSlugs = (market) => (COUNTRY_GUIDES[market] || []).map((g) => g.slug);

function find(market, slug) {
  return (COUNTRY_GUIDES[market] || []).find((g) => g.slug === slug);
}

export function guideMetadata(market, slug) {
  const g = find(market, slug);
  if (!g) return {};
  const url = `${INTL_ORIGIN}${MARKETS[market].path}${slug}/`;
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.description, url, siteName: SITE_NAME, type: 'article', images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }] },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [OG_IMAGE] },
  };
}

export default function GuidePage({ market, slug }) {
  const m = MARKETS[market];
  const g = find(market, slug);
  const t = UI[m.lang];
  const c = getContent(m.lang);
  const path = `${m.path}${slug}/`;
  const url = `${INTL_ORIGIN}${path}`;
  const page = `${market}/${slug}`;
  const crumbs = [{ name: c.ui.home, path: `/${m.lang}/` }, { name: m.name, path: m.path }, { name: g.h1, path }];
  const example = 1000;
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.description, inLanguage: m.locale, url,
      about: { '@type': 'Country', name: m.name, identifier: m.iso }, publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    breadcrumbJsonLd(crumbs),
  ];
  const signup = (placement) => <IntlSignupCta lang={m.lang} page={page} placement={placement}>{c.ui.trial}</IntlSignupCta>;

  return (
    <EnPage path={path} lang={m.lang} dir="ltr" skipPageView jsonLd={jsonLd}>
      <IntlPageView lang={m.lang} page={page} />
      <Hero breadcrumbs={crumbs} eyebrow={c.common.officialPartner} title={g.h1} lead={g.lead} actions={signup('hero')} note={c.common.trialTerms} />

      {g.sections.map((s, i) => (
        <Section key={s.h2} tone={i % 2 ? 'tint' : undefined} title={s.h2} narrow>
          {s.p.map((text) => <p key={text}>{text}</p>)}
        </Section>
      ))}

      {g.costs && (
        <Section title={t.plans} narrow>
          <DataTable columns={[t.plan, t.price]} rows={USD_PLANS.map((p) => [p.name, formatUsd(p.monthly)])} />
          <h3>{t.rates.replace('{dial}', m.dial)}</h3>
          <DataTable
            columns={[t.category, t.perMessage, t.forThousand]}
            rows={[[t.marketing, `$${m.rates.marketing.toFixed(4)}`, `$${(m.rates.marketing * 1000).toFixed(2)}`], [t.utility, `$${m.rates.utility.toFixed(4)}`, `$${(m.rates.utility * 1000).toFixed(2)}`]]}
            note={t.ratesNote}
          />
          <p>{t.example.replace('{n}', example.toLocaleString('es-MX')).replace('{meta}', `$${(m.rates.marketing * example).toFixed(2)}`)}</p>
          <p className={enStyles.verified}><a href={META_PRICING_URL} rel="noopener noreferrer" target="_blank">{t.ratesLink}</a></p>
        </Section>
      )}

      <Section tone="tint" title={`${t.related} ${m.name}`} narrow>
        <ul>
          {COUNTRY_GUIDES[market].filter((x) => x.slug !== slug).map((x) => (
            <li key={x.slug}><IntlLinkCta lang={m.lang} page={page} href={`${m.path}${x.slug}/`} placement="related" destination={x.slug}>{x.h1}</IntlLinkCta></li>
          ))}
        </ul>
      </Section>

      <section className={enStyles.ctaBand}>
        <div className={enStyles.wrap}>
          <h2 className={enStyles.h2}>{c.ui.trial}</h2>
          <p>{c.common.trialTerms}</p>
          <div className={enStyles.actions}>{signup('band')}</div>
        </div>
      </section>
    </EnPage>
  );
}
