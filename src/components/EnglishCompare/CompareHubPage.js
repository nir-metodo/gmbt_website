import Link from 'next/link';
import {
  EnPage, Hero, Section, Grid, Card, Faq, Callout, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd } from '@/lib/enSite/site';
import { TRIAL_TERMS_SHORT } from '@/lib/enSite/content';
import { COMPARE_HUB, COMPARISONS, comparisonView } from '@/lib/enSite/compare';
import local from './EnglishCompare.module.css';

const PATH = COMPARE_HUB.path;

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'Compare', path: PATH },
];

const CHECKLIST = [
  'What does the plan cost per month, and what is billed separately?',
  'Who bills the WhatsApp message fees, and at what rate?',
  'How many team users are included, and what does an extra user cost?',
  'Which plan includes the API and webhooks?',
  'Is there an MCP server for AI agents, and on which plans?',
  'Does Coexistence sync contacts and chat history?',
  'What does support include on the entry plan?',
  'How long is the free trial, and does it need a credit card?',
];

const FAQ = [
  {
    q: 'How do I choose a WhatsApp Business API platform?',
    a: 'Start with who charges what: the plan price, Meta\u2019s message fees, and any extra users or numbers. Then check which plan includes the API and webhooks, whether Coexistence syncs your chat history, '
      + 'and what support the entry plan includes. The checklist on this page lists the questions to ask any provider.',
  },
  {
    q: 'Are these comparisons independent?',
    a: 'No. Gambot writes them. To keep them fair, every competitor figure comes from that company\u2019s own public pages, each comparison shows the date it was read and links the source, '
      + 'and each one lists where the other platform may fit better.',
  },
  {
    q: 'How current are the comparisons?',
    a: 'Each comparison shows the date its figures were last checked. Plans and prices change, so check the competitor\u2019s own site before you decide.',
  },
];

export default function CompareHubPage() {
  const live = COMPARISONS.filter((c) => isEnPageLive(c.path)).map(comparisonView);
  const pricingLive = isEnPageLive('/en/pricing/');
  const contactLive = isEnPageLive('/en/contact/');

  return (
    <EnPage
      path={PATH}
      jsonLd={[
        webPageLd({
          path: PATH, name: COMPARE_HUB.title, description: COMPARE_HUB.description, type: 'CollectionPage',
        }),
        breadcrumbJsonLd(BREADCRUMBS),
        faqLd(FAQ),
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="Compare"
        title={COMPARE_HUB.h1}
        lead="Side-by-side comparisons of Gambot with other WhatsApp Business platforms. Every competitor figure comes from that company&rsquo;s own public pages, with the date we read it. Each page also says where the other platform may fit better."
        actions={(
          <>
            <SignupCta placement="hero" path={PATH} />
            {pricingLive && <LinkCta href="/en/pricing/" placement="hero" path={PATH} destination="pricing">See Gambot pricing</LinkCta>}
          </>
        )}
        note={TRIAL_TERMS_SHORT}
      />

      <Section id="comparisons" title="Gambot compared with" intro="Pick the platform you are looking at.">
        <Grid cols={3}>
          {live.map((c) => (
            <Card key={c.slug} tag="Comparison" title={`Gambot vs ${c.name}`} href={c.path} linkLabel="Read the comparison">
              {c.cardText}
            </Card>
          ))}
        </Grid>
      </Section>

      <Section tone="tint" title="How these comparisons are made" narrow>
        <ul className={enStyles.featureList}>
          <li>Competitor figures come only from the competitor&rsquo;s own public pages, never from third-party sites or estimates.</li>
          <li>Every row links its source and every page shows the date it was last checked.</li>
          <li>When a company does not publish something, the row is left out instead of guessed.</li>
          <li>Each page lists where the other platform may fit better, not only where Gambot does.</li>
          <li>We do not repeat reliability figures, security claims or customer counts for any company, Gambot included.</li>
        </ul>
        <Callout title="Gambot writes these pages">
          <p>
            They are not independent reviews. Check each company&rsquo;s own site for current terms before you decide.
            {contactLive && <> If something is out of date, <Link href="/en/contact/">tell us</Link>.</>}
          </p>
        </Callout>
      </Section>

      <Section title="What to ask any WhatsApp Business platform" intro="The same eight questions work for every provider, including Gambot." narrow>
        <ol className={local.checklist}>
          {CHECKLIST.map((q) => <li key={q}>{q}</li>)}
        </ol>
      </Section>

      <Section id="faq" tone="tint" title="Questions about these comparisons" narrow>
        <Faq items={FAQ} />
      </Section>

      <CtaBand
        path={PATH}
        title="Try Gambot and compare for yourself"
        text={TRIAL_TERMS_SHORT}
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}
