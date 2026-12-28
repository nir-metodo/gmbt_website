import {
  EnPage, Hero, Section, Grid, Card, Callout, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, SITE_ORIGIN } from '@/lib/enSite/site';
import { OFFICIAL_PARTNER } from '@/lib/enSite/content';

const PATH = '/en/about/';

export const ABOUT_TITLE = 'About Gambot: WhatsApp Business Platform for Teams and AI Agents';
export const ABOUT_DESCRIPTION =
  'Gambot is a WhatsApp Business platform for teams and AI agents, built in Israel by Nir Segas on the official '
  + 'WhatsApp Business API. Official Meta Partner.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'About', path: PATH },
];

export default function AboutPage() {
  const contactLive = isEnPageLive('/en/contact/');
  const pricingLive = isEnPageLive('/en/pricing/');

  const founderLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Nir Segas',
    jobTitle: 'Founder',
    url: `${SITE_ORIGIN}/about/`,
    worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
  };

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: ABOUT_TITLE, description: ABOUT_DESCRIPTION, type: 'AboutPage' }),
        breadcrumbJsonLd(BREADCRUMBS),
        founderLd,
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="About Gambot"
        title="A WhatsApp Business platform for teams and AI agents"
        lead="Gambot is built in Israel by Nir Segas. It runs on the official WhatsApp Business API and gives a business one place for team conversations, campaigns, bots, leads and API access."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            {contactLive && <LinkCta href="/en/contact/" placement="hero" path={PATH} destination="contact">Contact us</LinkCta>}
          </>
        )}
      />

      <Section title="What Gambot does" narrow>
        <div className={enStyles.prose}>
          <p>
            Gambot lets a business use WhatsApp as a real channel: a shared inbox for the team, broadcasts and
            campaigns with Meta-approved templates, no-code bots and AI agents, lead management and workflow automation.
          </p>
          <p>
            The same WhatsApp numbers are available to developers and AI agents through a REST API and a hosted MCP
            server, so your own software and your AI agents can use them as well.
          </p>
        </div>
      </Section>

      <Section tone="tint" title="How we build it">
        <Grid cols={3}>
          <Card title="The official WhatsApp Business API">
            Gambot connects to WhatsApp through Meta&rsquo;s own Business Platform. It does not use QR-code sessions or
            WhatsApp Web automation.
          </Card>
          <Card title="Teams and agents on one platform">
            A person works in the app. An AI agent or your own code works through the API or MCP. Both use the same
            WhatsApp numbers and the same data.
          </Card>
          <Card title="People stay in control">
            Connecting a WhatsApp number to Meta is a step that a person completes in a browser, and account tokens
            are never shared in an AI chat.
          </Card>
        </Grid>
      </Section>

      <Section title="Founder" narrow>
        <div className={enStyles.prose}>
          <p>
            Gambot was founded by Nir Segas, who develops the platform. Nir writes about WhatsApp marketing,
            business automation and AI for business.
          </p>
        </div>
      </Section>

      <Section tone="tint" title={OFFICIAL_PARTNER} narrow>
        <Callout title="Partner status and trademarks">
          <p>
            Gambot is an Official Meta Partner. Gambot is an independent company and not a Meta product. WhatsApp and
            Meta are trademarks of their respective owners.
          </p>
        </Callout>
      </Section>

      <CtaBand
        path={PATH}
        title="See how Gambot fits your team"
        text={pricingLive
          ? 'Start a 30-day free trial with a number you already own, or look at the plans first.'
          : 'Start a 30-day free trial with a number you already own.'}
        secondary={pricingLive ? { href: '/en/pricing/', label: 'See pricing', destination: 'pricing' } : undefined}
      />
    </EnPage>
  );
}
