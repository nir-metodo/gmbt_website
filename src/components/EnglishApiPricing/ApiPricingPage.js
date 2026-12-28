import Link from 'next/link';
import {
  EnPage, Hero, Section, Grid, Card, Steps, DataTable, Faq, Callout, Sources, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd } from '@/lib/enSite/site';
import {
  TRIAL_TERMS, TRIAL_TERMS_SHORT, META_FEES_NOTE, FROM_PRICE, OFFICIAL_PARTNER,
} from '@/lib/enSite/content';
import {
  API_PRICING_FACTS as F, API_PRICING_CATEGORY_ROWS, API_PRICING_FREE_ROWS, API_PRICING_CALENDAR_ROWS, API_PRICING_TIMELINE_ROWS,
  API_PRICING_SOURCES, API_PRICING_VERIFIED_LABEL, META_API_PRICING_URL,
} from '@/lib/facts/apipricing';

const PATH = '/en/whatsapp-api-pricing/';

export const API_PRICING_TITLE = 'WhatsApp Business API Pricing: Per-Message Fees | Gambot';
export const API_PRICING_DESCRIPTION =
  'How Meta charges for the WhatsApp Business API: per-message fees by category and country, what is free, volume tiers and when prices change.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'WhatsApp Business API pricing', path: PATH },
];

const n = (value) => value.toLocaleString('en-US');

const FAQ = [
  {
    q: 'How much does the WhatsApp Business API cost?',
    a: `There are two parts. Your Gambot plan starts at ${FROM_PRICE} per month and is billed by Gambot. WhatsApp message fees are billed by Meta, per delivered message, by category and by the customer\u2019s country. `
      + `Meta publishes the rates in rate cards for ${F.markets} markets, and it can change them each quarter, so this page links to them instead of copying them.`,
  },
  {
    q: 'Does WhatsApp still charge per conversation?',
    a: 'No. Since 1 July 2025 Meta charges per message, and only for messages that a business sends to a customer and that are delivered.',
  },
  {
    q: 'Are service messages free?',
    a: `Only the first ${n(F.freeServiceMessagesPerMonth)} service messages each month for each business phone number. Since 1 October 2026 Meta charges for the rest. `
      + 'A service message is any message that is not a template and that you send inside the 24-hour customer service window, whether a person, a bot or a third-party AI writes it.',
  },
  {
    q: 'Are replies to Click-to-WhatsApp ads free?',
    a: `They can be. If a customer messages you from a Click-to-WhatsApp ad on the WhatsApp app for Android or iOS and you reply within the customer service window, Meta opens a free entry point window that can stay open for up to ${F.fepDaysMax} days. `
      + 'While it is open, Meta does not charge for marketing, utility, authentication or service messages. Meta Business Agent messages are still charged.',
  },
  {
    q: 'Do I pay for messages that are not delivered?',
    a: 'No. Meta charges for a message when it is delivered, not when it is sent.',
  },
  {
    q: 'Who bills the message fees, Meta or Gambot?',
    a: `${META_FEES_NOTE} Gambot\u2019s plan prices are on the English pricing page.`,
  },
  {
    q: 'In which currency does Meta charge?',
    a: `In the currency of your WhatsApp Business messaging account. Meta supports ${F.currencies} currencies. The currency is chosen when the account is created, and Meta provides Currency Migration APIs for moving to a different one later.`,
  },
  {
    q: 'How often does Meta change its prices?',
    a: 'Meta may update pricing only on the first day of a quarter: 1 January, 1 April, 1 July or 1 October. '
      + `A rate card update comes with at least ${F.rateCardNoticeMonths} month of notice.`,
  },
  {
    q: 'Are calls priced the same way?',
    a: 'No. Calling is priced separately. Meta does not charge for calls that a customer starts. It charges business-initiated calls by call duration, the customer\u2019s country calling code and volume tier.',
  },
  {
    q: 'Is there a free trial?',
    a: `Yes. ${TRIAL_TERMS}`,
  },
];

const STEPS = [
  {
    title: 'Count your messages by category',
    text: 'Marketing templates, utility templates, authentication templates and service replies. A message has one category and one charge.',
  },
  {
    title: 'Group them by customer country',
    text: `Meta prices by the country calling code of the customer\u2019s number. The rate card has ${F.markets} markets: ${F.namedMarkets} named countries and ${F.regions} regional groups, such as \u201CRest of Latin America\u201D.`,
  },
  {
    title: 'Look up each rate',
    text: 'Find the rate for each market and category in Meta\u2019s rate card, in the currency of your messaging account.',
  },
  {
    title: 'Take away what is free',
    text: `Do not count messages from customers, replies inside a free entry point window, or the first ${n(F.freeServiceMessagesPerMonth)} service messages each month for each business phone number.`,
  },
  {
    title: 'Apply volume tiers',
    text: 'For utility and authentication messages, a higher monthly volume in a market unlocks a lower rate in that market.',
  },
];

export default function ApiPricingPage() {
  const pricingLive = isEnPageLive('/en/pricing/');
  const contactLive = isEnPageLive('/en/contact/');

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: API_PRICING_TITLE, description: API_PRICING_DESCRIPTION }),
        breadcrumbJsonLd(BREADCRUMBS),
        faqLd(FAQ),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="WhatsApp Business API pricing"
        title="WhatsApp Business API pricing: how Meta charges for messages"
        lead="WhatsApp Business API messages are charged by Meta, per delivered message, by category and by the customer&rsquo;s country. This page explains what Meta charges for, what is free, how volume tiers work and when prices change. It does not copy the rate card, because Meta can change the rates every quarter. It shows where to find them."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            {pricingLive && <LinkCta href="/en/pricing/" placement="hero" path={PATH} destination="pricing">See Gambot plans</LinkCta>}
          </>
        )}
        note={TRIAL_TERMS_SHORT}
        aside={(
          <>
            <h2>At a glance</h2>
            <ul>
              <li>Meta charges per delivered message, not per conversation</li>
              <li>The rate depends on the message category and the customer&rsquo;s country</li>
              <li>Messages from customers to you are not charged</li>
              <li>Meta bills the fees, separately from your Gambot plan</li>
            </ul>
          </>
        )}
      />

      <Section title="Two bills, not one" narrow>
        <div className={enStyles.prose}>
          <p>
            {`Using Gambot involves two separate payments. Your Gambot plan is billed by Gambot, and plans start at ${FROM_PRICE} per month. ${META_FEES_NOTE}`}
          </p>
          <p>
            Gambot is an {OFFICIAL_PARTNER} and connects you to the official WhatsApp Business Platform. Meta sets the message fees and publishes them in
            its rate cards.
          </p>
        </div>
      </Section>

      <Section
        id="how-meta-charges"
        tone="tint"
        title="How Meta charges for messages"
        intro="Three rules explain most of a WhatsApp bill."
      >
        <Grid cols={3}>
          <Card title="Per delivered message">
            Since 1 July 2025 Meta charges per message instead of per conversation. A message is charged when it is delivered, not when it is sent.
          </Card>
          <Card title="Only messages to customers">
            Meta charges for messages from a business to a customer. Messages from customers to you are not charged.
          </Card>
          <Card title="By category and country">
            The rate depends on the message category and on the country calling code of the customer&rsquo;s WhatsApp number, which Meta calls the market.
          </Card>
        </Grid>
      </Section>

      <Section
        id="categories"
        title="The five message categories"
        intro="Every message from a business has exactly one category, so it can incur only one charge."
      >
        <DataTable
          caption="How Meta charges for each message category"
          columns={['Category', 'What it is', 'How Meta charges it']}
          rows={API_PRICING_CATEGORY_ROWS}
          note={`Source: Meta\u2019s pricing page, checked ${API_PRICING_VERIFIED_LABEL}.`}
        />
        <Callout title="Changed on 1 October 2026">
          <p>
            {`Meta charges again for service messages, with a free tier of ${n(F.freeServiceMessagesPerMonth)} a month for each business phone number, and for utility messages sent inside an open customer service window. Both were free before. If you read an older price comparison, check it against this date.`}
          </p>
        </Callout>
      </Section>

      <Section
        id="free"
        tone="tint"
        title="What is free"
        intro="Meta does not charge in three situations."
      >
        <DataTable
          caption="When Meta does not charge for a WhatsApp message"
          columns={['Situation', 'What is not charged', 'Conditions']}
          rows={API_PRICING_FREE_ROWS}
          note={`Source: Meta\u2019s pricing page, checked ${API_PRICING_VERIFIED_LABEL}.`}
        />
        <p className={enStyles.tableNote}>
          The free entry point window comes from Click-to-WhatsApp ads. <Link href="/en/click-to-whatsapp-ads/">See how Gambot saves the ad details and starts the right bot.</Link>
        </p>
      </Section>

      <Section
        id="volume-tiers"
        title="Volume tiers for utility and authentication messages"
        narrow
      >
        <div className={enStyles.prose}>
          <p>
            Meta lowers the rate for utility and authentication messages when you send more of them in a month. Marketing and service messages have no volume tiers.
          </p>
          <ul>
            <li>Tiers are set for each market and category, for example one set of tiers for utility messages to Brazil.</li>
            <li>Meta counts messages across all the messaging accounts in the same business portfolio.</li>
            <li>Only messages that are charged count. Utility and authentication messages sent in a free entry point window do not.</li>
            <li>Tiers start again each month.</li>
          </ul>
        </div>
      </Section>

      <Section
        id="estimate"
        tone="tint"
        title="How to estimate your Meta fees"
        intro="You need three things: your message counts by category, your customers&rsquo; countries and Meta&rsquo;s current rate card."
      >
        <Steps items={STEPS} />
      </Section>

      <Section
        id="changes"
        title="When Meta changes prices"
        intro="Meta announces price changes on a calendar, and a few dates are worth knowing."
      >
        <DataTable
          caption="Dated pricing changes"
          columns={['Date', 'What changed']}
          rows={API_PRICING_TIMELINE_ROWS}
          note={`Source: Meta\u2019s pricing page, checked ${API_PRICING_VERIFIED_LABEL}.`}
        />
        <DataTable
          caption="Meta&rsquo;s pricing calendar: the minimum notice for each type of change"
          columns={['Type of change', 'Example', 'Minimum notice']}
          rows={API_PRICING_CALENDAR_ROWS}
          note="Meta may update pricing only on the first day of a quarter: 1 January, 1 April, 1 July or 1 October."
        />
        <Callout title="Where to find the current rates">
          <p>
            {`Meta publishes its rate cards and volume tiers as CSV and PDF files for each of its ${F.currencies} currencies, and also shows the rates interactively on its WhatsApp Business website. The rate cards that take effect on 1 January 2027 are published as spreadsheets.`}
          </p>
          <p>
            <a href={META_API_PRICING_URL} rel="noopener noreferrer" target="_blank">Meta&rsquo;s WhatsApp Business Platform pricing</a>
          </p>
        </Callout>
      </Section>

      <Section id="faq" tone="tint" title="WhatsApp Business API pricing questions" narrow>
        <Faq items={FAQ} />
      </Section>

      <Section title="Keep reading" narrow>
        <Grid cols={2}>
          {pricingLive && (
            <Card
              title="Gambot plans in US dollars"
              href="/en/pricing/"
              linkLabel="See the price list"
            >
              Growth, Pro and Business, with a 30-day free trial.
            </Card>
          )}
          <Card
            title="Click-to-WhatsApp ads"
            href="/en/click-to-whatsapp-ads/"
            linkLabel="Read the guide"
          >
            Save the ad details with each contact and use Meta&rsquo;s free entry point window.
          </Card>
          <Card
            title="Message templates"
            href="/en/whatsapp-message-templates/"
            linkLabel="Read the guide"
          >
            The three template categories, which decide the rate Meta charges.
          </Card>
          <Card
            title="WhatsApp Coexistence"
            href="/en/whatsapp-coexistence/"
            linkLabel="Read the guide"
          >
            Use the WhatsApp Business app and the API on the same number.
          </Card>
        </Grid>
      </Section>

      <Section tone="tint" title="Sources" narrow>
        <Sources title="Meta page this page is based on" items={API_PRICING_SOURCES} />
        <p className={enStyles.verified}>
          {`Checked against Meta\u2019s documentation on ${API_PRICING_VERIFIED_LABEL}. Meta can change its prices on the first day of any quarter; its pricing page shows what applies today.`}
        </p>
      </Section>

      <CtaBand
        path={PATH}
        title="Start with a 30-day free trial"
        text="See Gambot plans in US dollars and connect your WhatsApp Business number."
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}
