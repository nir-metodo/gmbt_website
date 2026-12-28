import { SITE, PAGES, OG_IMAGES, VIDEO, contentFor, toPlainText } from './museContent';

/**
 * <head> metadata + JSON-LD for the Muse marketing pages. Everything is derived from museContent.js, so the structured
 * data (FAQPage, HowTo, VideoObject, BreadcrumbList) always matches the text a visitor can read on the page.
 */

const ORG_REF = `${SITE}/#organization`;
const WEBSITE_REF = `${SITE}/#website`;

export function museMetadata(lang) {
  const t = contentFor(lang);
  const page = PAGES[lang];
  const other = lang === 'he' ? 'en' : 'he';
  return {
    // `absolute` so the root "%s | Gambot" template does not append the brand twice.
    title: { absolute: t.meta.title },
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: {
      canonical: page.url,
      languages: { he: PAGES.he.url, en: PAGES.en.url, 'x-default': PAGES.en.url },
    },
    openGraph: {
      type: 'website',
      url: page.url,
      siteName: lang === 'he' ? 'גמבוט' : 'Gambot',
      title: t.meta.title,
      description: t.meta.description,
      locale: t.locale,
      alternateLocale: [contentFor(other).locale],
      images: [{ url: OG_IMAGES[lang], width: 1200, height: 630, alt: t.meta.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: OG_IMAGES[lang], alt: t.meta.imageAlt }],
    },
  };
}

export function museSchema(lang) {
  const t = contentFor(lang);
  const page = PAGES[lang];
  const ids = {
    page: `${page.url}#webpage`,
    crumbs: `${page.url}#breadcrumb`,
    video: `${page.url}#video`,
    howTo: `${page.url}#howto`,
    faq: `${page.url}#faq`,
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': ids.page,
        url: page.url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        isPartOf: { '@id': WEBSITE_REF },
        publisher: { '@id': ORG_REF },
        breadcrumb: { '@id': ids.crumbs },
        primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGES[lang], width: 1200, height: 630 },
        video: { '@id': ids.video },
        about: [
          { '@type': 'Thing', name: 'Meta Muse' },
          { '@type': 'Thing', name: 'WhatsApp Business API' },
          { '@type': 'Thing', name: 'Model Context Protocol (MCP)' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': ids.crumbs,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.nav.home, item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: t.nav.current, item: page.url },
        ],
      },
      {
        '@type': 'VideoObject',
        '@id': ids.video,
        name: t.video.name,
        description: t.video.description,
        thumbnailUrl: `${SITE}${VIDEO.poster.src}`,
        uploadDate: VIDEO.uploadDate,
        duration: VIDEO.durationIso,
        url: VIDEO.watchUrl,
        embedUrl: VIDEO.embedUrl,
        inLanguage: 'he',
        publisher: { '@id': ORG_REF },
      },
      {
        '@type': 'HowTo',
        '@id': ids.howTo,
        name: t.how.h2,
        description: t.how.intro,
        inLanguage: lang,
        step: t.how.steps.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: step.title,
          text: toPlainText(step.text),
          url: `${page.url}#${t.how.id}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': ids.faq,
        inLanguage: lang,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: toPlainText(item.a) },
        })),
      },
    ],
  };
}

/** Serialised for <script type="application/ld+json">; "<" is escaped so no string can ever close the tag. */
export function museSchemaJson(lang) {
  return JSON.stringify(museSchema(lang)).replace(/</g, '\\u003c');
}
