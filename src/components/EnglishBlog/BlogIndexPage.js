import Link from 'next/link';
import {
  EnPage, Hero, Section, CtaBand, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import { SignupCta, LinkCta } from '@/components/EnglishSite/Cta';
import { isEnPageLive } from '@/lib/enSite/registry';
import { webPageLd, canonicalUrl } from '@/lib/enSite/site';
import { TRIAL_TERMS_SHORT } from '@/lib/enSite/content';
import { BLOG_PATH, featuredGroups } from '@/lib/enSite/blog';
import { COEXISTENCE_DESCRIPTION } from '@/components/EnglishCoexistence/CoexistencePage';
import { INTEGRATIONS_DESCRIPTION } from '@/components/EnglishIntegrations/IntegrationsPage';
import local from './EnglishBlog.module.css';

export const BLOG_TITLE = 'Gambot Blog: WhatsApp Business API and AI Agent Guides';
export const BLOG_DESCRIPTION =
  'Guides from Gambot: connect AI agents to WhatsApp with an MCP server, learn how Meta classifies message templates, '
  + 'and keep a WhatsApp Business account healthy.';

const BREADCRUMBS = [
  { name: 'Gambot', path: '/en/' },
  { name: 'Blog', path: BLOG_PATH },
];

/** Guides that are pages of the English site (not blog posts), shown next to the posts they belong with, only while live. */
const PAGE_GUIDES = {
  'ai-agents': [
    {
      href: '/en/integrations/',
      title: 'Gambot integrations: email, ads, online stores and AI agents',
      description: INTEGRATIONS_DESCRIPTION,
    },
  ],
  platform: [
    {
      href: '/en/whatsapp-coexistence/',
      title: 'WhatsApp Coexistence: the Business app and the API on one number',
      description: COEXISTENCE_DESCRIPTION,
    },
  ],
};

function Item({ tag, date, href, title, description }) {
  return (
    <li className={local.item}>
      <div className={local.meta}>
        {tag ? <span className={enStyles.tag}>{tag}</span> : null}
        {date ? <time dateTime={date.iso}>{date.label}</time> : null}
      </div>
      <h3 className={local.title}><Link href={href}>{title}</Link></h3>
      <p className={local.desc}>{description}</p>
    </li>
  );
}

export default function BlogIndexPage() {
  const groups = featuredGroups().map((group) => ({
    ...group,
    guides: (PAGE_GUIDES[group.id] || []).filter((g) => isEnPageLive(g.href)),
  }));
  const listed = groups.flatMap((g) => [
    ...g.posts.map((p) => ({ name: p.title, path: p.path })),
    ...g.guides.map((p) => ({ name: p.title, path: p.href })),
  ]);
  const pricingLive = isEnPageLive('/en/pricing/');

  return (
    <EnPage
      path={BLOG_PATH}
      jsonLd={[
        webPageLd({
          path: BLOG_PATH, name: BLOG_TITLE, description: BLOG_DESCRIPTION, type: 'CollectionPage',
        }),
        breadcrumbJsonLd(BREADCRUMBS),
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Gambot guides',
          itemListElement: listed.map((item, i) => ({
            '@type': 'ListItem', position: i + 1, name: item.name, url: canonicalUrl(item.path),
          })),
        },
      ]}
    >
      <Hero
        breadcrumbs={BREADCRUMBS}
        eyebrow="Blog"
        title="Guides for the WhatsApp Business Platform and AI agents"
        lead="Guides from the Gambot team on connecting AI assistants to WhatsApp, how Meta classifies message templates, and how to keep a WhatsApp Business account in good standing."
        actions={(
          <>
            <SignupCta placement="hero" path={BLOG_PATH} />
            <LinkCta href="/whatsapp-mcp/" placement="hero" path={BLOG_PATH} destination="docs">WhatsApp MCP server</LinkCta>
          </>
        )}
        note={TRIAL_TERMS_SHORT}
      />

      {groups.map((group, i) => (
        <Section
          key={group.id}
          id={group.id}
          tone={i % 2 === 1 ? 'tint' : 'plain'}
          title={group.title}
          intro={group.intro}
        >
          <ul className={local.list}>
            {group.posts.map((post) => (
              <Item
                key={post.id}
                tag={post.category}
                date={post.date}
                href={post.path}
                title={post.title}
                description={post.description}
              />
            ))}
            {group.guides.map((guide) => (
              <Item key={guide.href} tag="Guide" href={guide.href} title={guide.title} description={guide.description} />
            ))}
          </ul>
        </Section>
      ))}

      <CtaBand
        path={BLOG_PATH}
        title="Try Gambot free"
        text={pricingLive ? `${TRIAL_TERMS_SHORT} Look at the plans first if you prefer.` : TRIAL_TERMS_SHORT}
        secondary={pricingLive ? { href: '/en/pricing/', label: 'See pricing', destination: 'pricing' } : undefined}
      />
    </EnPage>
  );
}
