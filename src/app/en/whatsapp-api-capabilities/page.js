import Link from 'next/link';
import { EnPage, Hero, Section, Grid, Card, DataTable, Faq, CtaBand } from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { buildEnMetadata } from '@/lib/enSite/registry';
import { webPageLd, faqLd, TRIAL_LIMITS_URL } from '@/lib/enSite/site';
import { USD_PLANS, formatUsd } from '@/lib/pricing/usdPlans';
import { TRIAL_TERMS, META_FEES_NOTE } from '@/lib/enSite/content';
import reference from '../../../../public/api-reference.json';

const PATH = '/en/whatsapp-api-capabilities/';
const TITLE = 'WhatsApp API Capabilities, Authentication and Pricing';
const DESCRIPTION =
  'Everything an app or AI agent can do with the Gambot WhatsApp API and MCP server: endpoints by area, authentication, scopes, error codes and plan prices.';

export const metadata = buildEnMetadata(PATH, {
  title: TITLE,
  description: DESCRIPTION,
  keywords: 'WhatsApp API capabilities, WhatsApp API authentication, WhatsApp API pricing, WhatsApp MCP tools, WhatsApp API for AI agents',
});

const FAQ = [
  {
    q: 'How does an AI agent open an account?',
    a: 'Connect the MCP endpoint https://mcp.gambot.co.il/mcp/onboarding, which needs no token, and use the onboarding tools to create a free-trial account. A person then connects the WhatsApp number to Meta in a browser.',
  },
  {
    q: 'How are requests authenticated?',
    a: 'With the organization token (it starts with gmbt_) sent as an Authorization: Bearer header or an X-Api-Key header. The hosted MCP server also supports OAuth 2.0 with PKCE.',
  },
  {
    q: 'Can I send a free-text message at any time?',
    a: 'No. Free text is allowed only within 24 hours of the customer\u2019s last message. Outside that window, send a template approved by Meta.',
  },
  {
    q: 'Is this the official WhatsApp API?',
    a: 'Yes. Gambot is an Official Meta Partner and works on the WhatsApp Business (Cloud) API. It does not use WhatsApp Web or QR-code sessions.',
  },
];

export default function CapabilitiesRoute() {
  return (
    <EnPage path={PATH} jsonLd={[webPageLd({ path: PATH, name: TITLE, description: DESCRIPTION }), faqLd(FAQ)]}>
      <Hero
        title="What you can do with the Gambot WhatsApp API"
        lead="One reference for developers and AI agents: what the REST API and the MCP server cover, how to authenticate, and what it costs. The list below is generated from the API reference."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            <LinkCta href="/developers/?lang=en" placement="hero" path={PATH} destination="docs">Full API documentation</LinkCta>
          </>
        )}
        single
      />

      <Section tone="tint" title="Connect" intro="Three ways in, one account and one WhatsApp number.">
        <Grid cols={3}>
          <Card title="Hosted MCP server"><p><code>https://mcp.gambot.co.il/mcp</code></p><p>OAuth 2.0 or bearer token.</p></Card>
          <Card title="Local MCP server"><p><code>npx -y gambot-mcp</code></p><p>Reads the token from GAMBOT_TOKEN.</p></Card>
          <Card title="REST API"><p><code>https://api.gambot.co.il/api/v1</code></p><p>JSON, with webhooks for inbound messages and statuses.</p></Card>
        </Grid>
      </Section>

      <Section title="Capabilities by area">
        <DataTable
          caption="REST API areas and what each one covers"
          columns={['Area', 'What it covers', 'Endpoints']}
          rows={reference.sections.map((s) => [
            <Link key={s.id} href={`/developers/?lang=en#${s.id}`}>{s.title.en}</Link>,
            (s.description?.en || '').split(/(?<=\.)\s/)[0],
            String(s.endpoints.length),
          ])}
        />
      </Section>

      <Section tone="tint" title="Authentication and errors" intro={reference.auth.summary.en.replace(/`/g, '')}>
        <ul>{reference.auth.methods.en.map((m) => <li key={m}>{m.replace(/`/g, '')}</li>)}</ul>
        <p>
          Errors are machine-readable codes, so an agent can decide what to do next. Codes, scopes and webhook payloads are in{' '}
          <a href="https://gambot.co.il/api-reference.json">api-reference.json</a> and{' '}
          <a href="https://gambot.co.il/openapi.json">openapi.json</a>. Free-trial limits are public:{' '}
          <a href={TRIAL_LIMITS_URL}>trial limits</a>.
        </p>
      </Section>

      <Section title="Pricing" intro={`${TRIAL_TERMS} ${META_FEES_NOTE}`}>
        <Grid cols={3}>
          {USD_PLANS.map((p) => (
            <Card key={p.id} title={p.name}>
              <p><strong>{formatUsd(p.monthly)}</strong> per month</p>
              <p>{p.forWho}</p>
            </Card>
          ))}
        </Grid>
        <p><Link href="/en/pricing/">What each plan includes &rarr;</Link></p>
      </Section>

      <Section tone="tint" title="Frequently asked questions">
        <Faq items={FAQ} />
      </Section>

      <CtaBand path={PATH} title="Connect your number" text="Create an account, or ask your AI agent to create it." />
    </EnPage>
  );
}
