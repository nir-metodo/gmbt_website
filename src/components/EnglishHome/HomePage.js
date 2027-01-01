import Link from 'next/link';
import {
  EnPage, Hero, Section, Grid, Card, Steps, Faq, Callout, CtaBand, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd, canonicalUrl, SITE_ORIGIN } from '@/lib/enSite/site';
import { USD_PLANS, formatUsd } from '@/lib/pricing/usdPlans';
import { TRIAL_TERMS, META_FEES_NOTE, FROM_PRICE, OFFICIAL_PARTNER } from '@/lib/enSite/content';

const PATH = '/en/';

export const HOME_TITLE = 'Gambot | WhatsApp Business API, AI Agents & MCP Platform';
export const HOME_DESCRIPTION =
  'Official WhatsApp Business API for businesses and AI agents: bots, broadcasts, shared inbox, MCP server, REST API and webhooks. '
  + 'Plans in USD.';

const FEATURES = [
  { title: 'Shared team inbox', text: 'Route, assign and track every WhatsApp conversation as a team, from one screen.', href: '/whatsapp-shared-inbox/' },
  { title: 'Broadcasts and campaigns', text: 'Send Meta-approved templates to your own contacts, schedule recurring sends and see what each campaign delivered.', href: '/whatsapp-broadcast/' },
  { title: 'No-code bot builder', text: 'Design menu bots and conversation flows with a drag-and-drop builder. No code.', href: '/whatsapp-bot-builder/' },
  { title: 'AI bots', text: 'A GPT-powered agent that answers customers, qualifies leads, books meetings and hands over to a person when needed.', href: '/whatsapp-ai-bot/' },
  { title: 'Workflow automation', text: 'Connect WhatsApp to your tools with webhooks, HTTP requests and Google Sheets, and run follow-ups on a schedule.', href: '/whatsapp-automation/' },
  { title: 'Lead management', text: 'Capture leads from landing pages, Facebook and Click-to-WhatsApp ads, reply automatically and move each lead through a pipeline.', href: '/whatsapp-lead-management/' },
  { title: 'Appointment booking', text: 'Let customers book on WhatsApp, with confirmations and automatic reminders.', href: '/whatsapp-appointment-booking/' },
  { title: 'REST API and webhooks', text: 'Build on the official WhatsApp Business API with documented endpoints and webhooks.', href: '/whatsapp-business-api/' },
];

const FAQ = [
  {
    q: 'What is Gambot?',
    a: 'Gambot is a WhatsApp Business platform built on the official WhatsApp Business API. Teams use it for a shared inbox, broadcasts and campaigns, no-code bots, AI agents and lead management. Developers and AI agents use the same WhatsApp numbers through a REST API and an MCP server.',
  },
  {
    q: 'Is Gambot an official Meta partner?',
    a: 'Yes. Gambot is an Official Meta Partner. It connects to WhatsApp through Meta\u2019s own Business Platform, not through WhatsApp Web automation or QR-code sessions.',
  },
  {
    q: 'Can I keep using the WhatsApp Business app on my phone?',
    a: 'In many countries, yes. With WhatsApp Coexistence the same number works in the WhatsApp Business app and on Gambot at the same time. Availability is decided by Meta and depends on the country, so it is confirmed when you connect your number.',
  },
  {
    q: 'How much does Gambot cost?',
    a: `Plans are priced in US dollars: ${USD_PLANS.map((p) => `${p.name} ${formatUsd(p.monthly)}`).join(', ')} per month, with 20% off for annual billing. ${META_FEES_NOTE}`,
  },
  { q: 'Which languages are supported?', a: 'The AI replies in all languages. Human support is in English, and if needed we will try to translate for you.' },
  {
    q: 'Is there a free trial?',
    a: `${TRIAL_TERMS} Trial limits are listed in the sign-up flow and in the public trial-limits endpoint of the API.`,
  },
  {
    q: 'Do I need a new phone number?',
    a: 'No. You can connect a business number you already own, either with WhatsApp Coexistence or as a number that is only used on the API. If you prefer, you can buy a new number from Gambot during sign-up.',
  },
  {
    q: 'Can my AI agent use Gambot?',
    a: 'Yes. Gambot has a hosted MCP server and a REST API. An AI agent such as Claude, ChatGPT or Cursor can check whether you have an account, create a free-trial account and give you the link to connect WhatsApp. Connecting the number to Meta is a step only a person can do, in a browser. Account tokens are never shared in the chat.',
  },
  {
    q: 'Where is Gambot based?',
    a: 'Gambot is built in Israel and was founded by Nir Segas. The sign-up flow, the pricing and the API documentation are available in English.',
  },
];

export const HOME_FAQ = FAQ;

export default function HomePage() {
  const pricingLive = isEnPageLive('/en/pricing/');
  const coexLive = isEnPageLive('/en/whatsapp-coexistence/');
  const contactLive = isEnPageLive('/en/contact/');

  const softwareLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Gambot',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: canonicalUrl(PATH),
    description: HOME_DESCRIPTION,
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
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: HOME_TITLE, description: HOME_DESCRIPTION }),
        softwareLd,
        faqLd(FAQ),
      ]}
    >
      <Hero
        eyebrow={OFFICIAL_PARTNER}
        title="The WhatsApp Business API platform for businesses and AI agents"
        lead="Gambot runs on the official WhatsApp Business API. Your team gets a shared inbox, broadcasts, no-code bots and AI agents in one place. Your developers and AI agents get a REST API and an MCP server for the same WhatsApp numbers."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            {pricingLive && <LinkCta href="/en/pricing/" placement="hero" path={PATH} destination="pricing">See pricing</LinkCta>}
          </>
        )}
        note={TRIAL_TERMS}
        aside={(
          <>
            <h2>What you get</h2>
            <ul>
              <li>A shared team inbox on your own WhatsApp number</li>
              <li>Broadcasts and campaigns with Meta-approved templates</li>
              <li>No-code bots and GPT-powered AI bots</li>
              <li>Lead management and workflow automation</li>
              <li>REST API, webhooks and an MCP server</li>
              <li>Plans in US dollars, from {FROM_PRICE} per month</li>
            </ul>
          </>
        )}
      />

      <Section
        tone="tint"
        title="Two ways to use the WhatsApp Business API"
        intro="The same platform, the same WhatsApp numbers. Use it with your team, with your AI agents, or both."
      >
        <Grid cols={2}>
          <Card track tag="For Businesses" title="Run WhatsApp for your business">
            <p>Answer customers together in a shared inbox, send campaigns to your contacts, automate replies with no-code bots or an AI agent, and follow every lead from the first message to a closed deal.</p>
            {pricingLive && <Link href="/en/pricing/" className={enStyles.cardLink}>See plans and pricing &rarr;</Link>}
            <Link href="/whatsapp-business/" className={enStyles.cardLink}>Explore the platform &rarr;</Link>
            <p><SignupCta placement="track-business" path={PATH} /></p>
          </Card>
          <Card track tag="For AI Agents &amp; Developers" title="Give your agent the official WhatsApp API">
            <p>Connect Claude, ChatGPT, Cursor or your own app to WhatsApp through MCP or the REST API. An agent can create a free-trial account on its own; only a person completes the Meta connection step, in a browser.</p>
            <p>Hosted MCP: <code>https://mcp.gambot.co.il/mcp</code><br />npm: <code>npx -y gambot-mcp</code><br />REST: <code>https://api.gambot.co.il/api/v1</code></p>
            <Link href="/whatsapp-mcp/" className={enStyles.cardLink}>WhatsApp MCP server &rarr;</Link>
            <Link href="/whatsapp-api-for-ai-agents/" className={enStyles.cardLink}>WhatsApp API for AI agents &rarr;</Link>
            <Link href="/developers/?lang=en" className={enStyles.cardLink}>REST API and webhooks documentation &rarr;</Link>
          </Card>
        </Grid>
      </Section>

      <Section
        title="What you can do with Gambot"
        intro="Everything runs on one WhatsApp Business account, so conversations, campaigns, bots and leads stay in one place."
      >
        <Grid cols={4}>
          {FEATURES.map((f) => (
            <Card key={f.title} title={f.title} href={f.href} linkLabel="Learn more">{f.text}</Card>
          ))}
        </Grid>
      </Section>

      <Section
        tone="tint"
        title="The official WhatsApp Business API, not a workaround"
        intro={'Gambot connects to WhatsApp through Meta\u2019s own Business Platform. There are no QR-code sessions and no WhatsApp Web automation, so message templates, opt-outs and quality ratings work the way Meta designed them.'}
        narrow
      >
        <Callout title="Keep using the WhatsApp Business app">
          <p>
            With WhatsApp Coexistence, the number you already use in the WhatsApp Business app can also run on Gambot, so your team keeps its chats and gains bots, campaigns and a shared inbox. Meta decides where Coexistence is available.{' '}
            {coexLive && <Link href="/en/whatsapp-coexistence/">How Coexistence works &rarr;</Link>}
          </p>
        </Callout>
      </Section>

      <Section title="Get started in three steps" intro="Most teams are connected on the first day.">
        <Steps
          items={[
            { title: 'Create your account', text: 'Choose a plan and enter your company details. The sign-up flow is in English and prices are shown in US dollars.' },
            { title: 'Connect WhatsApp with Meta', text: 'Connect a number you already own, with or without Coexistence, or buy a new one. Meta\u2019s Embedded Signup opens in your browser; this one step is always done by a person.' },
            { title: 'Start using it', text: 'Invite your team, import contacts, build a bot or call the API. Message templates are reviewed by Meta before they can be used.' },
          ]}
        />
        <p className={enStyles.verified} style={{ marginTop: 20 }}>{TRIAL_TERMS}</p>
      </Section>

      {pricingLive && (
        <Section
          tone="tint"
          title="Pricing in US dollars"
          intro={`Three plans, billed monthly or annually. ${META_FEES_NOTE}`}
        >
          <Grid cols={3}>
            {USD_PLANS.map((p) => (
              <Card key={p.id} title={p.name}>
                <p><strong style={{ fontSize: '1.6rem' }}>{formatUsd(p.monthly)}</strong> per month</p>
                <p>{p.forWho}</p>
              </Card>
            ))}
          </Grid>
          <p style={{ marginTop: 20 }}>
            <Link href="/en/pricing/">Compare plans and see what is included &rarr;</Link>
          </p>
        </Section>
      )}

      <Section title="Frequently asked questions">
        <Faq items={FAQ} />
      </Section>

      <CtaBand
        path={PATH}
        title="Ready to try Gambot?"
        text="Create an account in a few minutes. Connect a number you already own, or use WhatsApp Coexistence, to start with a 30-day free trial."
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}
