import Link from 'next/link';
import {
  EnPage, Hero, Section, Grid, Card, Faq, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd } from '@/lib/enSite/site';
import { TRIAL_TERMS_SHORT, API_INCLUDED_NOTE } from '@/lib/enSite/content';
import {
  BUILT_IN, STORE_SAFETY, OPEN_INTERFACES, GUIDE_GROUPS, GUIDE_NOTE, guidePath,
} from '@/lib/enSite/integrations';
import local from './EnglishIntegrations.module.css';

const PATH = '/en/integrations/';

export const INTEGRATIONS_TITLE = 'Gambot Integrations: Email, Ads, Online Stores and AI Agents';
export const INTEGRATIONS_DESCRIPTION =
  'Connect Gambot to Google Workspace, Microsoft 365, Facebook, Instagram and TikTok Lead Ads, Google Ads, Shopify, '
  + 'WooCommerce, the REST API and MCP.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'Integrations', path: PATH },
];

const FAQ = [
  {
    q: 'Which integrations are built into Gambot?',
    a: 'Google Workspace and Microsoft 365 for email and calendar, Google Ads, Facebook and Instagram Lead Ads, TikTok Lead Ads, and Shopify and WooCommerce stores. '
      + 'You connect them in the Gambot app by following the on-screen steps, and you can disconnect them from the same screen.',
  },
  {
    q: 'Do I need a developer to connect them?',
    a: 'No. The built-in connections are set up in the app. The REST API, webhooks and MCP server are for developers and AI agents.',
  },
  {
    q: 'Does Gambot work with Zapier, Make and n8n?',
    a: 'Yes, through the REST API, webhooks or the MCP server. Gambot has a setup guide for each of the three, and Zapier uses Webhooks by Zapier with the REST API. They are not built-in connections.',
  },
  {
    q: 'Can I connect a tool that is not listed here?',
    a: `If it can call a REST API or send and receive webhooks, yes. ${API_INCLUDED_NOTE}`,
  },
  {
    q: 'What about my CRM or ERP?',
    a: 'Gambot manages leads and contacts itself. To exchange data with another CRM or ERP, use the REST API or webhooks.',
  },
  {
    q: 'Does Gambot change anything in my online store?',
    a: `${STORE_SAFETY[0]} ${STORE_SAFETY[1]}`,
  },
  {
    q: 'Do the AI guides mean those companies approve Gambot?',
    a: 'No. Each guide is written by Gambot and describes the platform\u2019s own way of adding a remote MCP server. '
      + 'It does not mean the platform\u2019s vendor has tested or approved Gambot.',
  },
];

export default function IntegrationsPage() {
  const pricingLive = isEnPageLive('/en/pricing/');
  const contactLive = isEnPageLive('/en/contact/');

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({
          path: PATH, name: INTEGRATIONS_TITLE, description: INTEGRATIONS_DESCRIPTION, type: 'CollectionPage',
        }),
        breadcrumbJsonLd(BREADCRUMBS),
        faqLd(FAQ),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="Integrations"
        title="Connect Gambot to your email, ads, store and AI agents"
        lead="Everything on this page works today. Built-in connections are set up in the app. Any other tool can use the REST API, webhooks or the MCP server."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            <LinkCta href="/whatsapp-api-for-developers/" placement="hero" path={PATH} destination="docs">See the API</LinkCta>
          </>
        )}
        note={TRIAL_TERMS_SHORT}
      />

      <Section
        id="built-in"
        title="Built-in connections"
        intro="Connect them in the Gambot app, on the Connections screen (online stores: Settings, then Orders, then Stores). You can disconnect from the same screen."
      >
        <Grid cols={3}>
          {BUILT_IN.map((item) => (
            <Card key={item.id} tag={item.group} title={item.name}>
              <p className={local.summary}>{item.summary}</p>
              <p>{item.text}</p>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section tone="tint" title="Store connections are built to be safe" narrow>
        <ul className={enStyles.featureList}>
          {STORE_SAFETY.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </Section>

      <Section
        id="api"
        title="For anything else: API, webhooks and MCP"
        intro={`If a tool can call an API or send a webhook, it can work with Gambot. ${API_INCLUDED_NOTE}`}
      >
        <Grid cols={2}>
          {OPEN_INTERFACES.map((item) => (
            <Card key={item.id} title={item.name} href={item.href} linkLabel={item.label}>
              {item.text}
            </Card>
          ))}
        </Grid>
      </Section>

      <Section
        id="ai-tools"
        tone="tint"
        title="AI assistants, coding tools and automation platforms"
        intro="Setup guides for the platforms below. Each one is a page of its own."
      >
        <Grid cols={3}>
          {GUIDE_GROUPS.map((group) => (
            <Card key={group.title} title={group.title}>
              <ul className={local.pills}>
                {group.items.map((item) => (
                  <li key={item.slug}><Link href={guidePath(item.slug)}>{item.name}</Link></li>
                ))}
              </ul>
            </Card>
          ))}
        </Grid>
        <p className={local.guideNote}>{GUIDE_NOTE}</p>
      </Section>

      <Section id="faq" title="Questions about integrations" narrow>
        <Faq items={FAQ} />
      </Section>

      <CtaBand
        path={PATH}
        title="Connect the tools you use"
        text={pricingLive ? `${TRIAL_TERMS_SHORT} Look at the plans first if you prefer.` : TRIAL_TERMS_SHORT}
        secondary={pricingLive
          ? { href: '/en/pricing/', label: 'See pricing', destination: 'pricing' }
          : (contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined)}
      />
    </EnPage>
  );
}
