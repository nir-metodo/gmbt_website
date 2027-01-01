'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './BlogPostContent.module.css';
import LeadForm from '@/components/LeadForm/LeadForm';
import posts, { getSeoUrl } from '@/lib/posts';
import { useLanguage } from '@/contexts/LanguageContext';
import CreditCalculator from '@/components/Blog/CreditCalculator';
import AiVolumePricing from '@/components/Pricing/AiVolumePricing';
import MeetingAgentPricing from '@/components/Pricing/MeetingAgentPricing';


// Internal links per topic, matched on the English title: [pattern, Hebrew link, English link].
const NEXT_STEPS = [
  [/MCP|AI Agent|Claude|Muse|API/i, ['/חיבור-סוכן-ai-לוואטסאפ/', 'חיבור סוכן AI לוואטסאפ ב-API וב-MCP'], ['https://gambot.app/whatsapp-mcp/', 'Gambot WhatsApp MCP server']],
  [/bot/i, ['/בוט-וואטסאפ/', 'בוט לוואטסאפ לעסק'], ['https://gambot.app/bot-whatsapp/', 'WhatsApp bots']],
  [/broadcast|campaign|marketing|spam|consent|template/i, ['/מערכת-דיוור-וואטסאפ/', 'מערכת דיוור ותפוצה בוואטסאפ'], ['https://gambot.app/whatsapp-broadcast/', 'WhatsApp broadcasting']],
  [/cost|credit|price|pricing/i, ['/PriceList/MetaPricing/', 'מחירי ההודעות של Meta'], ['https://gambot.app/en/whatsapp-api-pricing/', 'WhatsApp API pricing']],
  [/lead|CRM|sales|customer/i, ['/מערכת-שיווק-בוואטסאפ/', 'ריבוי נציגים ותיבת שיחות'], ['https://gambot.app/whatsapp-shared-inbox/', 'Shared team inbox']],
];

function nextSteps(post, lang) {
  const en = lang === 'en';
  const title = (post.title && (post.title.en || post.title.he)) || '';
  const topical = NEXT_STEPS.filter(([re]) => re.test(title)).slice(0, 2).map(([, he, eng]) => (en ? eng : he));
  return [
    ...topical,
    en ? ['https://gambot.app/whatsapp-business-api/', 'The official WhatsApp Business API'] : ['/וואטסאפ-עסקי/', 'איך מתחברים ל-WhatsApp Business API'],
    en ? ['/developers/?lang=en', 'API documentation'] : ['/developers/', 'תיעוד ה-API למפתחים'],
    en ? ['/OnboardingProcess/?lang=en', 'Create an account'] : ['/OnboardingProcess/', 'פתיחת חשבון'],
  ];
}

export default function BlogPostContent({ post }) {
  const { currentLanguage } = useLanguage();
  const router = useRouter();
  const lang = currentLanguage || 'he';
  const dir = lang === 'he' ? 'rtl' : 'ltr';

  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setReadingProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Deep links such as /blog/44/…#paprika: the visitor's language is resolved client-side after mount
  // (ClientLayout → LangSync), so the article body can be swapped after the browser's native hash-scroll
  // already happened. Re-align to the anchor once the final-language content is rendered.
  useEffect(() => {
    let id = '';
    try { id = decodeURIComponent((window.location.hash || '').slice(1)); } catch { /* malformed hash */ }
    if (!id) return undefined;
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: 'start' });
    }, 120);
    return () => clearTimeout(timer);
  }, [lang, post.id]);

  const loc = (val) => (val && typeof val === 'object' ? val[lang] || val.he || val.en || '' : val || '');
  // FAQ items may use either { question, answer } or { q, a } keys
  const faqQ = (f) => loc(f.question ?? f.q);
  const faqA = (f) => loc(f.answer ?? f.a);

  const title = loc(post.title);
  const description = loc(post.description);
  // Strip all <img> tags from content — images slow down page load and hurt Core Web Vitals
  const rawContent = loc(post.content);
  // The page title is the only h1: headings written as h1 inside a post body render as h2.
  const content = rawContent ? rawContent.replace(/<img\b[^>]*>/gi, '').replace(/<(\/?)h1\b/gi, '<$1h2') : rawContent;
  const category = loc(post.category);
  const faq = post.faq
    ? (Array.isArray(post.faq) ? post.faq : (post.faq[lang] || post.faq.he || post.faq.en || []))
    : [];

  const related = posts
    .filter(p => p.id !== post.id && p.category === category)
    .slice(0, 3)
    .map(p => ({
      id: p.id,
      title: typeof p.title === 'object' ? (p.title[lang] || p.title.he) : p.title,
      slug: getSeoUrl(typeof p.title === 'object' ? (p.title[lang] || p.title.he) : p.title),
      readTime: p.readTime || 5,
    }));

  const currentIdx = posts.findIndex(p => p.id === post.id);
  const prevPost = currentIdx > 0 ? posts[currentIdx - 1] : null;
  const nextPost = currentIdx < posts.length - 1 ? posts[currentIdx + 1] : null;
  const getNavPost = (p) => {
    const t = typeof p.title === 'object' ? (p.title[lang] || p.title.he) : p.title;
    return { id: p.id, title: t, slug: getSeoUrl(t) };
  };

  const slug = getSeoUrl(title);

  const SITE = lang === 'en' ? 'https://gambot.app' : 'https://gambot.co.il';
  const image = post.image || '/new_logo.png';
  const pageUrl = `${SITE}/blog/${post.id}/${slug}/`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: post.publishedDate,
    dateModified: post.modifiedDate || post.publishedDate,
    author: {
      '@type': 'Person',
      name: post.author || 'ניר סגס',
      alternateName: 'Nir Segas',
      url: `${SITE}/about/`,
      jobTitle: 'Founder & CEO',
      worksFor: { '@type': 'Organization', name: 'Gambot', url: SITE },
    },
    publisher: {
      '@type': 'Organization',
      name: 'גמבוט',
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/apple-touch-icon.png` },
    },
    image: { '@type': 'ImageObject', url: `${SITE}${image}`, width: 1200, height: 630 },
    url: pageUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    inLanguage: lang === 'en' ? 'en' : 'he',
    articleSection: loc(post.category),
    keywords: loc(post.keywords),
    // Speakable for GEO / AI assistants — marks headline + description as speakable
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.blog-post-desc'],
    },
    ...(faq.length > 0 ? {
      mainEntity: {
        '@type': 'FAQPage',
        mainEntity: faq.map(f => ({
          '@type': 'Question',
          name: faqQ(f),
          acceptedAnswer: { '@type': 'Answer', text: faqA(f) },
        })),
      },
    } : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'דף בית', item: SITE },
      { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Blog' : 'בלוג', item: `${SITE}/blog/` },
      { '@type': 'ListItem', position: 3, name: title, item: pageUrl },
    ],
  };

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'גמבוט | Gambot',
    url: SITE,
    logo: `${SITE}/new_logo.png`,
    contactPoint: { '@type': 'ContactPoint', telephone: '+972-3-376-8997', contactType: 'customer service', availableLanguage: ['Hebrew', 'English'] },
    sameAs: ['https://www.facebook.com/profile.php?id=61553659007668', 'https://www.linkedin.com/company/gambot-platform', 'https://www.instagram.com/gambot_il'],
  };

  const breadcrumbHome = lang === 'en' ? 'Home' : 'דף בית';
  const breadcrumbBlog = lang === 'en' ? 'Blog' : 'בלוג';

  return (
    <div style={{ paddingTop: '68px' }} dir={dir}>
      {/* Reading progress bar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '4px',
        background: 'rgba(0,0,0,0.08)', zIndex: 9999,
      }}>
        <div style={{
          height: '100%', background: 'linear-gradient(90deg,#25D366,#128C7E)',
          width: `${readingProgress}%`, transition: 'width 0.1s linear',
        }} />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.breadcrumb}>
            <Link href="/">{breadcrumbHome}</Link> / <Link href="/blog/">{breadcrumbBlog}</Link> / <span>{category}</span>
          </div>
          {category && <div className={styles.badge}>{category}</div>}
          <h1 className={styles.title}>{title}</h1>
          <div className={styles.meta}>
            {post.author && <span>✍️ {post.author}</span>}
            {post.publishedDate && <span>📅 {post.publishedDate}</span>}
            {post.readTime && <span>⏱️ {post.readTime} {lang === 'en' ? 'min read' : 'דקות קריאה'}</span>}
          </div>
          <p className={`${styles.desc} blog-post-desc`}>{description}</p>
        </div>
      </section>

      {/* Content */}
      <div className={styles.layout}>
        <main className={styles.main}>
          {content ? (
            <div
              className={styles.content}
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <p>{lang === 'en' ? 'Post content not available.' : 'תוכן הפוסט אינו זמין.'}</p>
          )}

          {/* Interactive credit calculator — only on the Gambot Tokens/Credits guide (post 44) */}
          {post.id === 44 && (
            <div className="pl-embed" dir={dir}>
              {/* The same two calculators as the price list (AI messages by volume; Paprika meetings) — open here, closed there. */}
              <AiVolumePricing onSignup={() => router.push('/OnboardingProcess')} collapsible defaultOpen />
              <MeetingAgentPricing onSignup={() => router.push('/OnboardingProcess')} collapsible defaultOpen />
            </div>
          )}
          {post.id === 44 && <CreditCalculator lang={lang} />}

          {/* FAQ Schema */}
          {faq.length > 0 && (
            <div className={styles.faqSection}>
              <h2>{lang === 'en' ? 'Frequently Asked Questions' : 'שאלות נפוצות'}</h2>
              {faq.map((f, i) => (
                <div key={i} className={styles.faqItem}>
                  <h3>{faqQ(f)}</h3>
                  <p>{faqA(f)}</p>
                </div>
              ))}
            </div>
          )}

          {/* Where to go next: the matching solution, the docs and sign-up */}
          <nav className={styles.faqSection} aria-label={lang === 'en' ? 'Next steps' : 'הצעד הבא'}>
            <h2>{lang === 'en' ? 'Next steps' : 'הצעד הבא'}</h2>
            <ul>
              {nextSteps(post, lang).map(([href, label]) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          {/* Author Bio */}
          <div className={styles.authorBox}>
            <Link href="/about/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #25D366, #128C7E)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                {(post.author || 'ניר סגס').charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: '#1a1a2e' }}>
                  {post.author || 'ניר סגס'} <span style={{ color: '#64748b', fontWeight: 400, fontSize: '0.85rem' }}>({lang === 'en' ? 'Nir Segas' : 'Nir Segas'})</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.5, marginTop: 4 }}>
                  {lang === 'en'
                    ? 'Founder & CEO of Gambot, a WhatsApp Business API platform.'
                    : 'מייסד ומנכ"ל גמבוט — פלטפורמת WhatsApp Business API.'}
                </div>
              </div>
            </Link>
          </div>

          {/* CTA */}
          <div className={styles.ctaBox}>
            <h3>{lang === 'en' ? '🚀 Ready to implement?' : '🚀 מוכנים ליישם?'}</h3>
            <p>{lang === 'en' ? 'Gambot helps businesses grow sales and improve service with WhatsApp API' : 'גמבוט עוזרת לעסקים להגדיל מכירות ולשפר שירות עם WhatsApp API'}</p>
            <a
              href="https://wa.me/97233768997?text=%D7%94%D7%99%D7%99%2C%20%D7%A7%D7%A8%D7%90%D7%AA%D7%99%20%D7%90%D7%AA%20%D7%94%D7%91%D7%9C%D7%95%D7%92%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%99%D7%95%D7%AA%D7%A8%20%F0%9F%9A%80"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaBtn}
            >
              {lang === 'en' ? '💬 Talk to us now' : '💬 דברו איתנו עכשיו'}
            </a>
          </div>
        </main>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          {related.length > 0 && (
            <div className={styles.sideCard}>
              <h3>{lang === 'en' ? '📌 Related Posts' : '📌 פוסטים קשורים'}</h3>
              {related.map(p => (
                <Link key={p.id} href={`/blog/${p.id}/${p.slug}/`} className={styles.relatedPost}>
                  <strong>{p.title}</strong>
                  <span>{p.readTime} {lang === 'en' ? 'min read' : 'דקות קריאה'}</span>
                </Link>
              ))}
            </div>
          )}
          <div className={styles.sideCard}>
            <h3>{lang === 'en' ? '🚀 Want to try?' : '🚀 רוצים לנסות?'}</h3>
            <p>{lang === 'en' ? 'Free trial — no credit card required' : 'ניסיון חינמי של חודש — ללא כרטיס אשראי'}</p>
            <a
              href="https://gambot.co.il/OnboardingProcess"
              className={styles.trialBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              {lang === 'en' ? 'Start for free' : 'התחילו בחינם'}
            </a>
          </div>
        </aside>
      </div>

      {/* Next / Prev post navigation */}
      {(prevPost || nextPost) && (
        <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 48px', display: 'grid', gridTemplateColumns: prevPost && nextPost ? '1fr 1fr' : '1fr', gap: 16 }}>
          {prevPost && (
            <Link href={`/blog/${getNavPost(prevPost).id}/${getNavPost(prevPost).slug}/`}
              style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 6, transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#25D366'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#e2e8f0'}
            >
              <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                {lang === 'en' ? '← Previous post' : 'פוסט קודם →'}
              </span>
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1a1a2e', lineHeight: 1.4 }}>
                {getNavPost(prevPost).title}
              </span>
            </Link>
          )}
          {nextPost && (
            <Link href={`/blog/${getNavPost(nextPost).id}/${getNavPost(nextPost).slug}/`}
              style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 6, textAlign: lang === 'en' ? 'right' : 'left', transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#25D366'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#e2e8f0'}
            >
              <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                {lang === 'en' ? 'Next post →' : '← הפוסט הבא'}
              </span>
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1a1a2e', lineHeight: 1.4 }}>
                {getNavPost(nextPost).title}
              </span>
            </Link>
          )}
        </nav>
      )}

      {/* Lead Form */}
      <section style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', padding: '60px 0' }}>
        <LeadForm source={`blog-${post.id}`} />
      </section>
    </div>
  );
}
