import Link from 'next/link';
import {
  EnPage, Hero, Section, Grid, Card, Steps, Faq, Callout, DataTable, JsonLd, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { IntlPageView, IntlSignupCta, IntlLinkCta } from './IntlClient';
import ContactFormIntl from './ContactFormIntl';
import { SITE_ORIGIN, CONTACT_EMAIL, TRIAL_LIMITS_URL } from '@/lib/enSite/site';
import { INTL_LANGS, intlPath, intlCanonical, intlMetadata, isSolutionSlug } from '@/lib/intlSite/langs';
import { getContent, fill, commonVars } from '@/lib/intlSite/content';
import {
  USD_PLANS, INCLUDED_ROWS, formatUsd, annualMonthlyDisplayUsd,
} from '@/lib/pricing/usdPlans';

/**
 * The four translated pages (home, pricing, about, contact) of /es/**, /pt/** and /ar/**, rendered with the same building
 * blocks as the English site (EnglishSite/ui). All copy lives in src/lib/intlSite/content/<lang>.js; prices and quantities come
 * from src/lib/pricing/usdPlans.js. Layout is direction-aware (data-intl-dir + IntlRtl.css for Arabic).
 */

const FEATURE_HREFS = [
  '/whatsapp-shared-inbox/', '/whatsapp-broadcast/', '/whatsapp-bot-builder/', '/whatsapp-ai-bot/',
  '/whatsapp-automation/', '/whatsapp-lead-management/', '/whatsapp-appointment-booking/', '/whatsapp-business-api/',
];

// a feature card links to its translated solution page when there is one (the rest stay English)
const featureHref = (lang, href) => { const slug = href.replace(/\//g, ''); return isSolutionSlug(slug) ? intlPath(lang, slug) : href; };

function ctx(lang) {
  const c = getContent(lang);
  return { c, v: commonVars(c), L: INTL_LANGS[lang] };
}

function webPageLd({ lang, page, name, description, type = 'WebPage' }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${intlCanonical(lang, page)}#webpage`,
    url: intlCanonical(lang, page),
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

function faqLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

function filledFaq(items, v) {
  return items.map((f) => ({ q: f.q, a: fill(f.a, v) }));
}

/** Metadata (title, description, hreflang ...) of a translated page. */
export function intlPageMetadata(lang, page) {
  const { c, v } = ctx(lang);
  const p = c[page === 'home' ? 'home' : page];
  return intlMetadata({
    lang,
    page,
    title: fill(p.title, v),
    description: fill(p.description, v),
    keywords: p.keywords,
  });
}

function Shell({ lang, page, jsonLd, children }) {
  const { L } = ctx(lang);
  return (
    <EnPage path={intlPath(lang, page)} lang={lang} dir={L.dir} skipPageView jsonLd={jsonLd}>
      <IntlPageView lang={lang} page={page} />
      {children}
    </EnPage>
  );
}

function CtaBandIntl({ lang, page, title, text, secondary }) {
  return (
    <section className={enStyles.ctaBand}>
      <div className={enStyles.wrap}>
        <h2 className={enStyles.h2}>{title}</h2>
        {text && <p>{text}</p>}
        <div className={enStyles.actions}>
          <IntlSignupCta lang={lang} page={page} placement="band">{getContent(lang).ui.trial}</IntlSignupCta>
          {secondary ? (
            <IntlLinkCta lang={lang} page={page} href={secondary.href} placement="band" destination={secondary.destination}>
              {secondary.label}
            </IntlLinkCta>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const crumbs = (lang, page, name) => {
  const { c } = ctx(lang);
  return [
    { name: 'Gambot', path: intlPath(lang, 'home') },
    { name: name || c.ui[page], path: intlPath(lang, page) },
  ];
};

// ----------------------------------------------------------------------------------------------------------------- home

export function IntlHomePage({ lang }) {
  const { c, v } = ctx(lang);
  const h = c.home;
  const page = 'home';
  const title = fill(h.title, v);
  const description = fill(h.description, v);
  const faq = filledFaq(h.faq, v);

  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Gambot',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: intlCanonical(lang, page),
    description,
    inLanguage: lang,
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: Math.min(...USD_PLANS.map((p) => p.monthly)),
      highPrice: Math.max(...USD_PLANS.map((p) => p.monthly)),
      offerCount: USD_PLANS.length,
    },
  };

  return (
    <Shell lang={lang} page={page} jsonLd={[webPageLd({ lang, page, name: title, description }), softwareLd, faqLd(faq)]}>
      <Hero
        eyebrow={c.common.officialPartner}
        title={h.h1}
        lead={h.lead}
        actions={(
          <>
            <IntlSignupCta lang={lang} page={page} placement="hero">{c.ui.trial}</IntlSignupCta>
            <IntlLinkCta lang={lang} page={page} href={intlPath(lang, 'pricing')} placement="hero" destination="pricing">{h.seePricing}</IntlLinkCta>
          </>
        )}
        note={`${c.common.trialTerms} ${c.common.signupNote}`}
        aside={(
          <>
            <h2>{h.aside.title}</h2>
            <ul>
              {h.aside.items.map((item) => <li key={item}>{fill(item, v)}</li>)}
            </ul>
          </>
        )}
      />

      <Section tone="tint" title={h.two.title} intro={h.two.intro}>
        <Grid cols={2}>
          <Card track tag={h.two.teams.tag} title={h.two.teams.title}>
            <p>{h.two.teams.text}</p>
            <Link href={intlPath(lang, 'pricing')} className={enStyles.cardLink}>{h.two.teams.link1} →</Link>
            <Link href={intlPath(lang, 'whatsapp-business')} className={enStyles.cardLink}>{h.two.teams.link2} →</Link>
          </Card>
          <Card track tag={h.two.agents.tag} title={h.two.agents.title}>
            <p>{h.two.agents.text}</p>
            <Link href="/whatsapp-mcp/" className={enStyles.cardLink}>{h.two.agents.link1} →</Link>
            <Link href="/whatsapp-api-for-ai-agents/" className={enStyles.cardLink}>{h.two.agents.link2} →</Link>
          </Card>
        </Grid>
      </Section>

      <Section title={h.features.title} intro={h.features.intro}>
        <Grid cols={4}>
          {h.features.items.map((f, i) => (
            <Card key={f.title} title={f.title} href={featureHref(lang, FEATURE_HREFS[i])} linkLabel={c.ui.learnMore}>{f.text}</Card>
          ))}
        </Grid>
      </Section>

      <Section tone="tint" title={h.official.title} intro={h.official.intro} narrow>
        <Callout title={h.official.calloutTitle}>
          <p>
            {h.official.calloutText}{' '}
            <Link href={intlPath(lang, 'whatsapp-coexistence')}>{h.official.calloutLink} →</Link>
          </p>
        </Callout>
      </Section>

      <Section title={h.steps.title} intro={h.steps.intro}>
        <Steps items={h.steps.items} />
        <p className={enStyles.verified} style={{ marginTop: 20 }}>{c.common.trialTerms}</p>
      </Section>

      <Section tone="tint" title={h.pricing.title} intro={`${h.pricing.intro} ${c.common.metaFees}`}>
        <Grid cols={3}>
          {USD_PLANS.map((p) => (
            <Card key={p.id} title={p.name}>
              <p><strong style={{ fontSize: '1.6rem' }}>{formatUsd(p.monthly)}</strong> {h.pricing.perMonth}</p>
              <p>{c.pricing.forWho[p.id]}</p>
            </Card>
          ))}
        </Grid>
        <p style={{ marginTop: 20 }}>
          <Link href={intlPath(lang, 'pricing')}>{h.pricing.link} →</Link>
        </p>
      </Section>

      <Section title={h.faqTitle}>
        <Faq items={faq} />
      </Section>

      <CtaBandIntl
        lang={lang}
        page={page}
        title={h.cta.title}
        text={h.cta.text}
        secondary={{ href: intlPath(lang, 'contact'), label: h.cta.secondary, destination: 'contact' }}
      />
    </Shell>
  );
}

// -------------------------------------------------------------------------------------------------------------- pricing

export function IntlPricingPage({ lang }) {
  const { c, v } = ctx(lang);
  const p = c.pricing;
  const page = 'pricing';
  const title = fill(p.title, v);
  const description = fill(p.description, v);
  const bc = crumbs(lang, page);
  const faq = filledFaq(p.faq, { ...v, sim: v.sim });

  const rows = INCLUDED_ROWS.map((row, i) => {
    let values = row.values;
    if (i === 9) values = [p.channelsOne, p.channelsAll, p.channelsAll];
    else if (i === 10) values = [p.no, p.yes, p.yes];
    else if (i === 11) values = p.support;
    return [p.rowLabels[i], ...values];
  });
  const rowAt = (i) => INCLUDED_ROWS[i].values;
  const bullets = (idx) => [
    fill(p.bullets.conversations, { n: rowAt(0)[idx] }),
    fill(p.bullets.broadcast, { n: rowAt(1)[idx] }),
    fill(p.bullets.contacts, { n: rowAt(2)[idx] }),
    fill(p.bullets.users, { n: rowAt(7)[idx] }),
    fill(p.bullets.ai, { n: rowAt(4)[idx] }),
    fill(p.bullets.api, { n: rowAt(5)[idx] }),
    idx === 0 ? p.bullets.channelsOne : p.bullets.channelsAll,
    p.support[idx],
  ];

  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Gambot',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: intlCanonical(lang, page),
    inLanguage: lang,
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    offers: USD_PLANS.map((pl) => ({
      '@type': 'Offer',
      name: `Gambot ${pl.name}`,
      price: pl.monthly,
      priceCurrency: 'USD',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: pl.monthly, priceCurrency: 'USD', billingDuration: 1, unitCode: 'MON' },
      url: intlCanonical(lang, page),
    })),
  };

  return (
    <Shell lang={lang} page={page} jsonLd={[webPageLd({ lang, page, name: title, description }), breadcrumbJsonLd(bc), softwareLd, faqLd(faq)]}>
      <Hero
        breadcrumbs={bc}
        breadcrumbLabel={c.ui.breadcrumb}
        eyebrow={c.ui.pricing}
        title={p.h1}
        lead={p.lead}
        actions={(
          <>
            <IntlSignupCta lang={lang} page={page} placement="hero">{c.ui.trial}</IntlSignupCta>
            <IntlLinkCta lang={lang} page={page} href={intlPath(lang, 'contact')} placement="hero" destination="contact">{p.talk}</IntlLinkCta>
          </>
        )}
        note={`${c.common.trialTerms} ${c.common.signupNote}`}
      />

      <Section id="plans" title={p.plansTitle} intro={p.plansIntro}>
        <Grid cols={3}>
          {USD_PLANS.map((plan, i) => (
            <div key={plan.id} className={`${enStyles.priceCard} ${plan.featured ? enStyles.priceFeatured : ''}`}>
              {plan.featured && <span className={enStyles.tag}>{p.mostRecommended}</span>}
              <h3 className={enStyles.priceName}>{plan.name}</h3>
              <p className={enStyles.priceFor}>{p.forWho[plan.id]}</p>
              <p className={enStyles.priceAmount}>{formatUsd(plan.monthly)} <small>{p.perMonth}</small></p>
              <p className={enStyles.priceSub}>{fill(p.annualAbout, { amt: formatUsd(annualMonthlyDisplayUsd(plan.monthly)) })}</p>
              <ul className={enStyles.featureList}>
                {bullets(i).map((line) => <li key={line}>{line}</li>)}
              </ul>
              <IntlSignupCta lang={lang} page={page} placement="pricing" plan={plan.id.toLowerCase()}>{c.ui.trial}</IntlSignupCta>
            </div>
          ))}
        </Grid>
        <p className={enStyles.tableNote}>{p.perOrg}</p>
      </Section>

      <Section tone="tint" title={p.commonTitle} intro={p.commonIntro}>
        <ul className={enStyles.featureList}>
          {p.common.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section id="compare" title={p.compareTitle} intro={p.compareIntro}>
        <DataTable
          caption={p.tableCaption}
          columns={[p.tableFirstCol, ...USD_PLANS.map((pl) => pl.name)]}
          rows={rows}
          note={p.tableNote}
        />
      </Section>

      <Section tone="tint" title={p.billingTitle}>
        <Grid cols={3}>
          {p.cards.map((card) => (
            <Card key={card.title} title={card.title}>{fill(card.text, v)}</Card>
          ))}
        </Grid>
        <Callout title={p.trialTitle}>
          <p>
            {c.common.trialTerms}{' '}
            <a href={TRIAL_LIMITS_URL} rel="noopener noreferrer" target="_blank">{p.trialLimits}</a>
          </p>
        </Callout>
      </Section>

      <Section id="faq" title={p.faqTitle} narrow>
        <Faq items={faq} />
      </Section>

      <CtaBandIntl
        lang={lang}
        page={page}
        title={p.cta.title}
        text={p.cta.text}
        secondary={{ href: intlPath(lang, 'contact'), label: p.talk, destination: 'contact' }}
      />
    </Shell>
  );
}

// ---------------------------------------------------------------------------------------------------------------- about

export function IntlAboutPage({ lang }) {
  const { c, v } = ctx(lang);
  const a = c.about;
  const page = 'about';
  const title = fill(a.title, v);
  const description = fill(a.description, v);
  const bc = crumbs(lang, page);

  const founderLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Nir Segas',
    jobTitle: 'Founder',
    url: `${SITE_ORIGIN}/about/`,
    worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
  };

  return (
    <Shell lang={lang} page={page} jsonLd={[webPageLd({ lang, page, name: title, description, type: 'AboutPage' }), breadcrumbJsonLd(bc), founderLd]}>
      <Hero
        breadcrumbs={bc}
        breadcrumbLabel={c.ui.breadcrumb}
        eyebrow={a.eyebrow}
        title={a.h1}
        lead={a.lead}
        actions={(
          <>
            <IntlSignupCta lang={lang} page={page} placement="hero">{c.ui.trial}</IntlSignupCta>
            <IntlLinkCta lang={lang} page={page} href={intlPath(lang, 'contact')} placement="hero" destination="contact">{a.contactBtn}</IntlLinkCta>
          </>
        )}
      />

      <Section title={a.whatTitle} narrow>
        <div className={enStyles.prose}>
          <p>{a.p1}</p>
          <p>{a.p2}</p>
        </div>
      </Section>

      <Section tone="tint" title={a.howTitle}>
        <Grid cols={3}>
          {a.cards.map((card) => <Card key={card.title} title={card.title}>{card.text}</Card>)}
        </Grid>
      </Section>

      <Section title={a.founderTitle} narrow>
        <div className={enStyles.prose}><p>{a.founderText}</p></div>
      </Section>

      <Section tone="tint" title={c.common.officialPartner} narrow>
        <Callout title={a.calloutTitle}><p>{a.calloutText}</p></Callout>
      </Section>

      <CtaBandIntl
        lang={lang}
        page={page}
        title={a.cta.title}
        text={a.cta.text}
        secondary={{ href: intlPath(lang, 'pricing'), label: a.cta.secondary, destination: 'pricing' }}
      />
    </Shell>
  );
}

// -------------------------------------------------------------------------------------------------------------- contact

/** "text {a} text {b}" -> text with the tokens replaced by elements. */
function withLinks(text, map) {
  return text.split(/(\{\w+\})/).map((part, i) => {
    const m = part.match(/^\{(\w+)\}$/);
    return m && map[m[1]] ? <span key={i}>{map[m[1]]}</span> : part;
  });
}

export function IntlContactPage({ lang }) {
  const { c, v } = ctx(lang);
  const k = c.contact;
  const page = 'contact';
  const title = fill(k.title, v);
  const description = fill(k.description, v);
  const bc = crumbs(lang, page);

  return (
    <Shell lang={lang} page={page} jsonLd={[webPageLd({ lang, page, name: title, description, type: 'ContactPage' }), breadcrumbJsonLd(bc)]}>
      <Hero breadcrumbs={bc} breadcrumbLabel={c.ui.breadcrumb} eyebrow={k.eyebrow} title={k.h1} lead={k.lead} />

      <Section title={k.getInTouch}>
        <Grid cols={2}>
          <Card title={k.sendTitle}>
            <ContactFormIntl lang={lang} copy={k.form} />
          </Card>
          <Card title={k.otherTitle}>
            <p>
              {k.emailLabel}: <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
            </p>
            <p>
              {withLinks(k.dev, {
                api: <a href="/developers/?lang=en">{k.devApi}</a>,
                mcp: <a href="/whatsapp-mcp/">{k.devMcp}</a>,
              })}
            </p>
            <p>
              {withLinks(k.linkedin, {
                linkedin: <a href="https://www.linkedin.com/company/gambot-platform" target="_blank" rel="noopener noreferrer">LinkedIn</a>,
              })}
            </p>
            <p className={enStyles.tableNote}>{k.tryNote}</p>
            <div className={enStyles.actions}>
              <IntlSignupCta lang={lang} page={page} placement="contact" variant="secondary">{c.ui.trial}</IntlSignupCta>
            </div>
          </Card>
        </Grid>
      </Section>

      <CtaBandIntl lang={lang} page={page} title={k.cta.title} text={k.cta.text} />
    </Shell>
  );
}

export { JsonLd };
