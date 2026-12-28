import {
  EnPage, Hero, Section, Grid, Card, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta } from '@/components/EnglishSite/Cta';
import ContactForm from './ContactForm';
import { webPageLd, CONTACT_EMAIL } from '@/lib/enSite/site';

const PATH = '/en/contact/';

export const CONTACT_TITLE = 'Contact Gambot: Talk to the WhatsApp Business Platform Team';
export const CONTACT_DESCRIPTION =
  `Contact the Gambot team about plans, WhatsApp Coexistence, the REST API or the MCP server. Write to ${CONTACT_EMAIL} or use the contact form.`;

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'Contact', path: PATH },
];

export default function ContactPage() {
  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({ path: PATH, name: CONTACT_TITLE, description: CONTACT_DESCRIPTION, type: 'ContactPage' }),
        breadcrumbJsonLd(BREADCRUMBS),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="Contact"
        title="Talk to the Gambot team"
        lead="Questions about plans, WhatsApp Coexistence, the API or MCP? Send us a message and we will reply by email."
      />

      <Section title="Get in touch">
        <Grid cols={2}>
          <Card title="Send us a message">
            <ContactForm />
          </Card>
          <Card title="Other ways to reach us">
            <p>
              Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <p>
              Developers and AI agents: the <a href="/developers/?lang=en">API documentation</a> and the{' '}
              <a href="/whatsapp-mcp/">WhatsApp MCP server</a> pages describe the integration.
            </p>
            <p>
              Gambot on <a href="https://www.linkedin.com/company/gambot-platform" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
            </p>
            <p className={enStyles.tableNote}>
              Prefer to try it first? Sign-up takes a few minutes and starts a 30-day free trial when you connect a number
              you already own.
            </p>
            <div className={enStyles.actions}>
              <SignupCta placement="contact" path={PATH} variant="secondary" />
            </div>
          </Card>
        </Grid>
      </Section>

      <CtaBand
        path={PATH}
        title="Ready to try Gambot?"
        text="Create an account, connect a number you already own, and start the 30-day free trial."
      />
    </EnPage>
  );
}
