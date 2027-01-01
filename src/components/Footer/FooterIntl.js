'use client';
import { BROADCAST_CONTENT } from '@/lib/intlBroadcast/content';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import styles from './FooterEn.module.css';
import { signupHref } from '@/lib/enSite/site';
import { trackFunnel } from '@/lib/track';
import { INTL_LANGS, isIntlPage, parseIntlPath, intlPath, counterpartHref } from '@/lib/intlSite/langs';
import { getContent } from '@/lib/intlSite/content';
import { MARKETS } from '@/lib/countries/markets';

// Footer of the translated marketing site (/es/**, /pt/**, /ar/**): the page's own language and direction, links to pages of the same
// language (plus the English-only documents that exist: privacy, MCP / API pages). Same look as FooterEn (dark panel).
// No Israeli phone number, no newsletter form. The Hebrew footer (Footer.js) and the English footer (FooterEn.js) are untouched.
export default function FooterIntl({ lang: forcedLang }) {
  const pathname = usePathname() || '/';
  const parsed = forcedLang ? { lang: forcedLang, page: 'home' } : (parseIntlPath(pathname) || { lang: 'es', page: 'home' });
  const lang = parsed.lang;
  const page = parsed.page && isIntlPage(parsed.page) ? parsed.page : 'home';
  const c = getContent(lang);
  const t = c.ui;
  const f = t.footer;
  const dir = INTL_LANGS[lang].dir;

  const onSignup = () => trackFunnel('cta_click', {
    cta_id: 'footer_signup', placement: 'footer', destination_group: 'signup', page_group: 'intl', page_id: `${lang}-${page}`,
  });

  const markets = Object.values(MARKETS).filter((m) => m.lang === lang).map((m) => ({ href: m.path, label: m.name }));
  const columns = [
    {
      title: f.company,
      items: [
        { href: intlPath(lang, 'home'), label: t.home },
        { href: intlPath(lang, 'pricing'), label: t.pricing },
        { href: intlPath(lang, 'about'), label: t.about },
        { href: intlPath(lang, 'contact'), label: t.contact },
        ...markets,
      ],
    },
    {
      title: f.product,
      items: [
        { href: intlPath(lang, 'whatsapp-shared-inbox'), label: f.sharedInbox },
        { href: intlPath(lang, 'whatsapp-bot-builder'), label: f.botBuilder },
        { href: intlPath(lang, 'whatsapp-ai-bot'), label: f.aiBot },
        { href: intlPath(lang, 'whatsapp-broadcast'), label: f.broadcast },
        { href: `/${lang}/one-time-broadcast/`, label: BROADCAST_CONTENT[lang].h1 },
      ],
    },
    {
      title: f.developers,
      items: [
        { href: '/developers/?lang=en', label: f.apiDocs },
        { href: '/whatsapp-mcp/', label: f.mcp },
        { href: '/whatsapp-api-for-ai-agents/', label: f.apiForAgents },
      ],
    },
    {
      title: f.legal,
      items: [
        { href: '/privacy/en/', label: f.privacy },
        { href: '/TermOfUse/en/', label: f.terms },
      ],
    },
  ];
  const languages = [
    { href: counterpartHref('en', page), label: 'English', lang: 'en' },
    ...Object.keys(INTL_LANGS).map((code) => ({ href: counterpartHref(code, page), label: INTL_LANGS[code].native, lang: code })),
  ];

  return (
    <footer className={styles.footer} dir={dir} lang={lang}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <Image src="/apple-touch-icon.png" alt="Gambot" width={40} height={40} />
            <span className={styles.brandName}>Gambot</span>
          </div>
          <p className={styles.brandDesc}>{f.desc}</p>
          <div className={styles.metaBadge}>
            <FaWhatsapp aria-hidden="true" /> <span>{c.common.officialPartner}</span>
          </div>
          <div>
            <Link href={signupHref('footer', forcedLang ? intlPath(forcedLang, 'home') : pathname)} className={styles.cta} onClick={onSignup}>{t.trial}</Link>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title} className={styles.col}>
            <h3>{col.title}</h3>
            <ul>
              {col.items.map((item) => (
                <li key={item.href + item.label}>
                  {item.lang ? <a href={item.href} lang={item.lang} hrefLang={item.lang}>{item.label}</a> : <Link href={item.href}>{item.label}</Link>}
                </li>
              ))}
              {col.title === f.legal && (
                <li>
                  <button
                    type="button"
                    className={styles.linkButton}
                    onClick={() => window.dispatchEvent(new Event('gambot:open-cookie-settings'))}
                  >
                    {f.cookies}
                  </button>
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <nav aria-label={f.languages} style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {languages.map((o) => (
            <a key={o.lang} href={o.href} lang={o.lang} hrefLang={o.lang} style={{ color: 'inherit', opacity: o.lang === lang ? 1 : 0.8 }}>{o.label}</a>
          ))}
        </nav>
        <div className={styles.social}>
          <a href="https://www.linkedin.com/company/gambot-platform" target="_blank" rel="noopener noreferrer" aria-label="Gambot LinkedIn">
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </div>
        <p className={styles.copy}>&copy; Gambot. {f.rights}</p>
      </div>
    </footer>
  );
}
