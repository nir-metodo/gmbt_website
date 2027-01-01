import { notFound } from 'next/navigation';
import posts, { getSeoUrl } from '@/lib/posts';
import {
  EnPage, Hero, Section, Faq, JsonLd, breadcrumbJsonLd, enStyles,
} from '@/components/EnglishSite/ui';
import blogStyles from '@/components/blog/BlogPostContent.module.css';
import { IntlPageView, IntlSignupCta } from './IntlClient';
import { INTL_LANGS, INTL_CODES, intlMetadata } from '@/lib/intlSite/langs';
import { getContent } from '@/lib/intlSite/content';
import CreditCalculator from '@/components/Blog/CreditCalculator';
import { getIntlPost, TRANSLATED_POST_IDS } from '@/lib/intlSite/blogData';
import { localizePath } from '@/lib/intlSite/localize';
import { SITE_ORIGIN, INTL_ORIGIN } from '@/lib/enSite/site';

const UI = {
  es: { blog: 'Blog', faq: 'Preguntas frecuentes', published: 'Publicado el', min: 'min de lectura', author: 'Nir Segas', ctaTitle: 'Prueba Gambot gratis', ctaText: 'Prueba gratuita de 30 días. Conecta tu número de WhatsApp Business y empieza a enviar.', back: 'Volver al blog', crumb: 'Ruta de navegación' },
  pt: { blog: 'Blog', faq: 'Perguntas frequentes', published: 'Publicado em', min: 'min de leitura', author: 'Nir Segas', ctaTitle: 'Experimente o Gambot grátis', ctaText: 'Teste gratuito de 30 dias. Conecte seu número do WhatsApp Business e comece a enviar.', back: 'Voltar ao blog', crumb: 'Navegação estrutural' },
  ar: { blog: 'المدونة', faq: 'الأسئلة الشائعة', published: 'تاريخ النشر', min: 'دقائق قراءة', author: 'Nir Segas', ctaTitle: 'جرّب Gambot مجانًا', ctaText: 'تجربة مجانية لمدة 30 يومًا. اربط رقم WhatsApp Business الخاص بك وابدأ الإرسال.', back: 'العودة إلى المدونة', crumb: 'مسار التنقل' },
};

const enPost = (id) => posts.find((p) => p.id === Number(id));
export const enSlug = (id) => getSeoUrl(enPost(id).title.en);
const heSlug = (id) => getSeoUrl(enPost(id).title.he);
const postPath = (lang, id) => `/${lang}/blog/${id}/${enSlug(id)}/`;

export function intlPostParams() {
  return TRANSLATED_POST_IDS.map((id) => ({ id: String(id), slug: enSlug(id) }));
}

function formatDate(lang, iso) {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return '';
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-nu-latn' : lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])));
}

export function intlPostMetadata(lang, id) {
  const entry = getIntlPost(lang, id);
  const post = enPost(id);
  if (!entry || !post) return { title: 'Gambot' };
  const meta = intlMetadata({
    lang,
    page: `blog/${id}/${enSlug(id)}`,
    title: String(entry.seoTitle || entry.title).replace(/\s*[|\-–—]\s*Gambot\s*$/i, ''),
    description: entry.metaDescription || entry.description,
    keywords: (entry.keywords || []).join(', '),
  });
  const languages = {
    he: `${SITE_ORIGIN}/blog/${id}/${heSlug(id)}/`,
    en: `${INTL_ORIGIN}/blog/${id}/${enSlug(id)}/`,
    'x-default': `${INTL_ORIGIN}/blog/${id}/${enSlug(id)}/`,
  };
  INTL_CODES.forEach((l) => { languages[l] = `${INTL_ORIGIN}${postPath(l, id)}`; });
  meta.alternates = { canonical: `${INTL_ORIGIN}${postPath(lang, id)}`, languages };
  meta.openGraph = { ...meta.openGraph, type: 'article', publishedTime: post.publishedDate, modifiedTime: post.modifiedDate || post.publishedDate };
  meta.title = { absolute: meta.title.absolute };
  return meta;
}

export default function IntlBlogPost({ lang, id }) {
  const entry = getIntlPost(lang, id);
  const post = enPost(id);
  if (!entry || !post) notFound();
  const ui = UI[lang];
  const L = INTL_LANGS[lang];
  const path = postPath(lang, id);
  const url = `${INTL_ORIGIN}${path}`;
  const page = `blog/${id}/${enSlug(id)}`;
  // links inside the article point to the translated page of the same topic (solution pages, contact, pricing, other translated guides)
  const content = String(entry.content || '')
    .replace(/<img\b[^>]*>/gi, '').replace(/<(\/?)h1\b/gi, '<$1h2')
    .replace(/(href=")([^"]+)(")/g, (m, a, url, z) => `${a}${localizePath(lang, url)}${z}`);
  const crumbs = [
    { name: 'Gambot', path: `/${lang}/` },
    { name: ui.blog, path: `/${lang}/blog/` },
    { name: entry.title, path },
  ];
  const image = `${SITE_ORIGIN}${post.image || '/new_logo.png'}`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: entry.title,
    description: entry.description,
    datePublished: post.publishedDate,
    dateModified: post.modifiedDate || post.publishedDate,
    inLanguage: lang,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    keywords: (entry.keywords || []).join(', '),
    author: { '@type': 'Person', name: 'Nir Segas', alternateName: 'ניר סגס', url: `${INTL_ORIGIN}/en/about/` },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  };
  const faq = entry.faq || [];
  const faqLd = faq.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null;
  const date = formatDate(lang, post.publishedDate);

  return (
    <EnPage path={path} lang={lang} dir={L.dir} skipPageView jsonLd={[article, breadcrumbJsonLd(crumbs), faqLd]}>
      <IntlPageView lang={lang} page={page} />
      <Hero
        breadcrumbs={crumbs}
        breadcrumbLabel={ui.crumb}
        eyebrow={entry.category || undefined}
        title={entry.title}
        lead={entry.description}
        note={[date && `${ui.published} ${date}`, post.readTime && `${post.readTime} ${ui.min}`, ui.author].filter(Boolean).join(' · ')}
      />
      <Section narrow>
        <div className={blogStyles.content} dangerouslySetInnerHTML={{ __html: content }} />
        {id === 44 && <CreditCalculator lang={lang} />}
      </Section>
      {faq.length > 0 && (
        <Section tone="tint" title={ui.faq} narrow>
          <Faq items={faq} />
        </Section>
      )}
      <section className={enStyles.ctaBand}>
        <div className={enStyles.wrap}>
          <h2 className={enStyles.h2}>{ui.ctaTitle}</h2>
          <p>{ui.ctaText}</p>
          <div className={enStyles.actions}>
            <IntlSignupCta lang={lang} page={page} placement="band">{getContent(lang).ui.trial}</IntlSignupCta>
          </div>
        </div>
      </section>
    </EnPage>
  );
}
