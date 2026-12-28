import Link from 'next/link';
import {
  EnPage, Hero, Section, Grid, Card, Faq, Callout, Sources, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, faqLd } from '@/lib/enSite/site';
import { TRIAL_TERMS_SHORT } from '@/lib/enSite/content';
import {
  COMPARE_HUB, STALE_AFTER_DAYS, comparisonView, daysSince,
} from '@/lib/enSite/compare';
import local from './EnglishCompare.module.css';

/**
 * One competitor comparison. Everything it says comes from src/lib/enSite/compare.js (the Gambot column, written once) and from the
 * competitor's data file in src/lib/comparisons (each fact with a source and a date). Links to other English pages appear only
 * when the registry says that page is live, so the page is valid whichever of the comparison pages are published.
 */
export default function ComparisonPage({ comparison }) {
  const view = comparisonView(comparison);
  const { name, path } = view;
  const hubLive = isEnPageLive(COMPARE_HUB.path);
  const pricingLive = isEnPageLive('/en/pricing/');
  const contactLive = isEnPageLive('/en/contact/');
  const coexistenceLive = isEnPageLive('/en/whatsapp-coexistence/');
  const age = daysSince(view.verifiedAt);
  const stale = age > STALE_AFTER_DAYS;

  const breadcrumbs = [
    { name: 'Gambot', path: '/en/' },
    ...(hubLive ? [{ name: 'Compare', path: COMPARE_HUB.path }] : []),
    { name: `${name} alternative`, path },
  ];

  return (
    <EnPage
      path={path}
      jsonLd={[
        webPageLd({ path, name: view.title, description: view.description }),
        breadcrumbJsonLd(breadcrumbs),
        faqLd(view.faq),
      ]}
    >
      <Hero
        breadcrumbs={breadcrumbs}
        eyebrow="Comparison"
        title={view.h1}
        lead={view.lead}
        actions={(
          <>
            <SignupCta placement="hero" path={path} />
            {pricingLive && <LinkCta href="/en/pricing/" placement="hero" path={path} destination="pricing">See Gambot pricing</LinkCta>}
          </>
        )}
        note={`Last verified ${view.verifiedLabel}. ${TRIAL_TERMS_SHORT}`}
        aside={(
          <>
            <h2>At a glance</h2>
            <ul>
              {view.glance.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </>
        )}
      />

      <Section title="In short" narrow>
        <ul className={enStyles.featureList}>
          {view.short.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </Section>

      <Section
        id="compare"
        tone="tint"
        title={`Gambot and ${name} side by side`}
        intro={`Each ${name} figure comes from its public pages and was read on ${view.verifiedLabel}. The Gambot figures come from our own pricing and plan pages.`}
      >
        {stale && (
          <Callout tone="warn" title="Check current terms">
            <p>{`This comparison was last checked ${age} days ago, on ${view.verifiedLabel}. ${name} may have changed its plans or prices since then.`}</p>
          </Callout>
        )}
        <div className={enStyles.tableWrap}>
          <table className={`${enStyles.table} ${local.compare}`}>
            <caption>{`Gambot and ${name}: published plans and features`}</caption>
            <thead>
              <tr>
                <th scope="col">Topic</th>
                <th scope="col">Gambot</th>
                <th scope="col">{name}</th>
                <th scope="col">Source</th>
              </tr>
            </thead>
            <tbody>
              {view.rows.map((row) => (
                <tr key={row.topic}>
                  <th scope="row">{row.label}</th>
                  <td>{row.gambot}</td>
                  <td>{row.them}</td>
                  <td><a href={row.source.url} rel="noopener noreferrer" target="_blank">{row.source.short}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={enStyles.tableNote}>
          {`${name} figures are quoted as ${name} publishes them, in the currency it uses, and were read on ${view.verifiedLabel}. A row is left out when ${name} does not state it.`}
        </p>
      </Section>

      <Section
        id="fit"
        title="Where each one may fit better"
        intro="A comparison is only useful if it says where the other side is stronger. These points use the same sources as the table."
      >
        <Grid cols={2}>
          <Card title="Gambot may fit better when">
            <ul className={enStyles.featureList}>
              {view.fitsGambot.map((x) => <li key={x.title}><span><strong>{x.title}.</strong> {x.text}</span></li>)}
            </ul>
          </Card>
          <Card title={`${name} may fit better when`}>
            <ul className={enStyles.featureList}>
              {view.fitsThem.map((x) => <li key={x.title}><span><strong>{x.title}.</strong> {x.text}</span></li>)}
            </ul>
          </Card>
        </Grid>
        <Callout title="A note on MCP and Coexistence">
          <p>{view.fairNote}</p>
        </Callout>
      </Section>

      <Section id="faq" tone="tint" title={`Gambot and ${name}: questions`} narrow>
        <Faq items={view.faq} />
      </Section>

      <Section title="Keep reading" narrow>
        <Grid cols={2}>
          {pricingLive && (
            <Card title="Gambot pricing" href="/en/pricing/" linkLabel="See the plans">
              The three plans in US dollars, what each includes and how annual billing works.
            </Card>
          )}
          {coexistenceLive && (
            <Card title="WhatsApp Coexistence" href="/en/whatsapp-coexistence/" linkLabel="How Coexistence works">
              Use the WhatsApp Business app and the API on the same number, with what syncs and what changes.
            </Card>
          )}
          <Card title="The Gambot MCP server" href="/whatsapp-mcp/" linkLabel="See the MCP server">
            Connect AI assistants to a business WhatsApp number through the official API.
          </Card>
        </Grid>
      </Section>

      <Section tone="tint" title="How this page is checked" narrow>
        <Sources title={`${name} pages this comparison is based on`} items={view.sources} />
        <p className={enStyles.verified}>
          {`Last verified ${view.verifiedLabel}. Each figure was read from the page listed on that date; if a page did not state something, it is not here. `
            + `Plans and prices change, so check ${name}\u2019s own site for current terms. `
            + `${name} is a trademark of its owner. Gambot is not affiliated with, endorsed by or sponsored by ${name}.`}
        </p>
        {contactLive && (
          <p className={enStyles.verified}>
            Found something out of date? <Link href="/en/contact/">Tell us</Link> and we will check it.
          </p>
        )}
      </Section>

      <CtaBand
        path={path}
        title="Try Gambot and compare for yourself"
        text={TRIAL_TERMS_SHORT}
        secondary={contactLive ? { href: '/en/contact/', label: 'Talk to us', destination: 'contact' } : undefined}
      />
    </EnPage>
  );
}
