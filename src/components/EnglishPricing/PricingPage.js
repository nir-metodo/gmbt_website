import {
  EnPage, Hero, Section, Grid, Card, Faq, Callout, CtaBand, DataTable, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd, canonicalUrl, SITE_ORIGIN } from '@/lib/enSite/site';
import {
  USD_PLANS, INCLUDED_ROWS, COMMON_INCLUDED, SIM_MONTHLY_USD, formatUsd, annualMonthlyDisplayUsd,
} from '@/lib/pricing/usdPlans';
import {
  TRIAL_TERMS, TRIAL_LIMITS_URL, META_FEES_NOTE, NUMBER_NOTE, FROM_PRICE,
} from '@/lib/enSite/content';

const PATH = '/en/pricing/';

export const PRICING_TITLE = 'Gambot Pricing: WhatsApp Business Platform Plans in USD';
export const PRICING_DESCRIPTION =
  `Gambot plans start at ${FROM_PRICE} per month, in US dollars: shared inbox, bots, broadcasts, API and MCP on the official `
  + 'WhatsApp Business API. 30-day free trial.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'Pricing', path: PATH },
];

const ROW = Object.fromEntries(INCLUDED_ROWS.map((r) => [r.label, r.values]));

/** The bullets of a plan card: the numbers a buyer compares first. */
function cardBullets(index) {
  const v = (label) => ROW[label][index];
  return [
    `${v('Conversations per month')} conversations per month`,
    `${v('Broadcast messages per month')} broadcast messages per month`,
    `${v('Contacts')} contacts`,
    `${v('Team users')} team users`,
    `${v('AI credits per month')} AI credits per month`,
    `${v('API and MCP credits per month')} API and MCP credits per month`,
    index === 0 ? 'WhatsApp channel' : 'WhatsApp, Facebook Messenger and Instagram DMs',
    v('Support'),
  ];
}

const FAQ = [
  {
    q: 'How much does Gambot cost?',
    a: `Gambot has three plans, priced in US dollars per month: ${USD_PLANS.map((p) => `${p.name} ${formatUsd(p.monthly)}`).join(', ')}. Paying annually takes 20% off the monthly price.`,
  },
  {
    q: 'Is there a free trial?',
    a: `${TRIAL_TERMS} Trial limits are listed in the sign-up flow and in the public trial-limits endpoint of the API.`,
  },
  {
    q: 'What does WhatsApp itself charge on top of the plan?',
    a: `${META_FEES_NOTE} Meta publishes its own price list for WhatsApp messages, so those amounts are not shown on this page.`,
  },
  {
    q: 'Do I need a new phone number?',
    a: `No. Connecting a business number you already own has no additional cost. If you prefer a new number, Gambot can provide one for ${formatUsd(SIM_MONTHLY_USD)} per month, prepaid, with no free trial.`,
  },
  {
    q: 'What is included in every plan?',
    a: `${COMMON_INCLUDED.join('. ')}. The plans differ in volume, team size, channels and support.`,
  },
  {
    q: 'Can I connect Gambot to my own AI agent?',
    a: 'Yes. The REST API and the MCP server are part of every plan. API and MCP usage is counted in monthly credits that are listed in the comparison table.',
  },
];

export const PRICING_FAQ = FAQ;

export default function PricingPage() {
  const contactLive = isEnPageLive('/en/contact/');

  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Gambot',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: canonicalUrl(PATH),
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    offers: USD_PLANS.map((p) => ({
      '@type': 'Offer',
      name: `Gambot ${p.name}`,
      price: p.monthly,
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: p.monthly,
        priceCurrency: 'USD',
        billingDuration: 1,
        unitCode: 'MON',
      },
      url: canonicalUrl(PATH),
    })),
  };

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: PRICING_TITLE, description: PRICING_DESCRIPTION }),
        breadcrumbJsonLd(BREADCRUMBS),
        softwareLd,
        faqLd(FAQ),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="Pricing"
        title="Gambot pricing: three plans, in US dollars"
        lead="Choose a plan by volume and team size. Every plan runs on the official WhatsApp Business API and includes the shared inbox, bots, campaigns, the REST API and the MCP server."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            {contactLive && <LinkCta href="/en/contact/" placement="hero" path={PATH} destination="contact">Talk to us</LinkCta>}
          </>
        )}
        note={TRIAL_TERMS}
      />

      <Section
        id="plans"
        title="Choose a plan"
        intro="Prices are per month, in US dollars. Annual billing takes 20% off."
      >
        <Grid cols={3}>
          {USD_PLANS.map((plan, i) => (
            <div key={plan.id} className={`${enStyles.priceCard} ${plan.featured ? enStyles.priceFeatured : ''}`}>
              {plan.featured && <span className={enStyles.tag}>Most recommended</span>}
              <h3 className={enStyles.priceName}>{plan.name}</h3>
              <p className={enStyles.priceFor}>{plan.forWho}</p>
              <p className={enStyles.priceAmount}>{formatUsd(plan.monthly)} <small>per month</small></p>
              <p className={enStyles.priceSub}>
                About {formatUsd(annualMonthlyDisplayUsd(plan.monthly))} per month when billed annually (20% off)
              </p>
              <ul className={enStyles.featureList}>
                {cardBullets(i).map((line) => <li key={line}>{line}</li>)}
              </ul>
              <SignupCta placement="pricing" path={PATH} plan={plan.id.toLowerCase()}>Start free trial</SignupCta>
            </div>
          ))}
        </Grid>
        <p className={enStyles.tableNote}>Amounts are per month, per organization.</p>
      </Section>

      <Section
        tone="tint"
        title="Included in every plan"
        intro="The platform is the same on every plan. The plans differ in volume, team size, channels and support."
      >
        <ul className={enStyles.featureList}>
          {COMMON_INCLUDED.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section id="compare" title="Compare the plans" intro="What each plan includes every month.">
        <DataTable
          caption="Included per month, by plan"
          columns={['Included', ...USD_PLANS.map((p) => p.name)]}
          rows={INCLUDED_ROWS.map((row) => [row.label, ...row.values])}
          note="Quantities are monthly allowances. The sign-up flow shows the exact terms of the plan you pick before you confirm."
        />
      </Section>

      <Section tone="tint" title="How billing works">
        <Grid cols={3}>
          <Card title="Annual billing">
            Pay yearly and take 20% off the monthly price. The exact amount is shown in the sign-up flow before you pay.
          </Card>
          <Card title="WhatsApp message fees">{META_FEES_NOTE}</Card>
          <Card title="WhatsApp numbers">
            {`${NUMBER_NOTE} Connecting a number you already own has no additional cost.`}
          </Card>
        </Grid>
        <Callout title="Free trial">
          <p>
            {TRIAL_TERMS}{' '}
            <a href={TRIAL_LIMITS_URL} rel="noopener noreferrer" target="_blank">Trial limits (public API endpoint)</a>
          </p>
        </Callout>
      </Section>

      <Section id="faq" title="Pricing questions" narrow>
        <Faq items={FAQ} />
      </Section>

      <CtaBand
        path={PATH}
        title="Start with a 30-day free trial"
        text="Connect a number you already own, or use WhatsApp Coexistence, and try the platform with your own team."
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}
