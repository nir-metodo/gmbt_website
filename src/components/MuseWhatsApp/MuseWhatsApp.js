'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import axiosInstance from '@/components/OnBoard/axiosInstance';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { trackEvent } from '@/lib/track';
import PageViewTracker from '@/components/Landing/PageViewTracker';
import styles from './MuseWhatsApp.module.css';
import CopyButton from './CopyButton';
import MuseVideo from './MuseVideo';
import {
  SITE,
  PAGE_KEY,
  URLS,
  VIDEO,
  SIGNUP_PATH,
  CONNECT_PROMPTS,
  EXAMPLE_ICONS,
  CAPABILITY_ICONS,
  OTHER_AGENTS,
  contentFor,
  signupHref,
  classifyLink,
} from './museContent';

/* ------------------------------------------------------------------------------------------------
 * Inline markup used in the copy strings: **bold**, `code`, [label](href).
 * Hebrew prefixes glued to Latin words with a hyphen ("ל-Muse", "וה-API") must not be split across lines
 * (a line break after the hyphen leaves a lonely "ל-" at the end of the line), so they get white-space: nowrap.
 * ---------------------------------------------------------------------------------------------- */
const TOKEN_RE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
const NOWRAP_RE = /([\u0590-\u05FF]{1,3}-[A-Za-z][A-Za-z0-9._+/-]*)/g;
const LINK_RE = /^\[([^\]]+)\]\(([^)]+)\)$/;

function Nowrap({ text }) {
  const parts = text.split(NOWRAP_RE);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i % 2 === 1 ? <span key={i} className={styles.nb}>{part}</span> : part));
}

/** Active page language, so links written inside the copy can be attributed (see SmartLink). */
const LangCtx = createContext('he');

/**
 * A real, crawlable <a>. Site links stay relative (same tab); other hosts open in a new tab.
 * A link to the sign-up wizard written inside the copy (e.g. in the FAQ) gets the same UTM attribution as the buttons.
 */
function SmartLink({ href, onLink, className, children }) {
  const language = useContext(LangCtx);
  const internal = href.startsWith(SITE) || href.startsWith('https://mcp.gambot.co.il');
  const path = href.startsWith(SITE) ? href.slice(SITE.length) || '/' : href;
  const signup = path === SIGNUP_PATH;
  const newTab = /^https?:\/\//.test(path) && !internal;
  const handleClick = () => {
    if (signup) trackEvent('create_account_click', { page: PAGE_KEY, language, client: 'muse', location: 'inline' });
    else if (onLink) onLink(href);
  };
  return (
    <a
      href={signup ? signupHref('inline', language) : path}
      className={className}
      {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

function Rich({ text, onLink }) {
  return String(text)
    .split(TOKEN_RE)
    .map((part, i) => {
      if (!part) return null;
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith('`') && part.endsWith('`')) return <code key={i} className={styles.code}>{part.slice(1, -1)}</code>;
      const link = part.match(LINK_RE);
      if (link) return <SmartLink key={i} href={link[2]} onLink={onLink}>{link[1]}</SmartLink>;
      return <Nowrap key={i} text={part} />;
    });
}

function CheckIcon() {
  return (
    <svg className={styles.chipIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg className={styles.chev} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function SectionHead({ titleId, kicker, title, lead, onLink }) {
  return (
    <header className={styles.head}>
      {kicker ? <p className={styles.kicker}>{kicker}</p> : null}
      <h2 id={titleId} className={styles.h2}><Rich text={title} /></h2>
      {lead ? <p className={styles.lead}><Rich text={lead} onLink={onLink} /></p> : null}
    </header>
  );
}

/**
 * Marketing landing page for business owners: connect Meta Muse to a business WhatsApp number through Gambot MCP.
 * The technical / developer page stays at /whatsapp-mcp/muse/ and is cross-linked.
 *
 * `lang` pins the language (the /en/ route); without it the page follows the site language switch (Hebrew by default).
 * All copy lives in museContent.js (single source for the page, the <head> metadata and the JSON-LD).
 */
export default function MuseWhatsApp({ lang }) {
  const { currentLanguage } = useLanguage();
  const pinned = lang === 'he' || lang === 'en';
  const language = pinned ? lang : currentLanguage === 'en' ? 'en' : 'he';
  return (
    <LangCtx.Provider value={language}>
      <MusePage language={language} pinned={pinned} />
    </LangCtx.Provider>
  );
}

function MusePage({ language, pinned }) {
  const t = contentFor(language);

  // Record paid-campaign visitors (utm_* / fbclid / gclid) into the root "CampaignLeads" collection (shown in the admin
  // "campaign leads" panel), like the other landing pages: once per browser session, only when campaign markers are present.
  useEffect(() => {
    try {
      if (sessionStorage.getItem('gambot_landing_tracked')) return;
      const params = new URLSearchParams(window.location.search);
      const get = (k) => params.get(k) || '';
      if (!['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].some((k) => get(k))) return;
      sessionStorage.setItem('gambot_landing_tracked', '1');
      axiosInstance.post('/api/Webhooks/TrackLandingLead', {
        utm_source: get('utm_source'),
        utm_medium: get('utm_medium'),
        utm_campaign: get('utm_campaign'),
        utm_content: get('utm_content'),
        utm_term: get('utm_term'),
        fbclid: get('fbclid'),
        gclid: get('gclid'),
        landingPage: decodeURIComponent(window.location.pathname),
        fullUrl: window.location.href,
        referrer: document.referrer || '',
        userAgent: navigator.userAgent || '',
        language: navigator.language || '',
      }).catch(() => { });
    } catch { }
  }, []);

  // The copy-prompt follows the page language until the visitor picks the other one; a pick made under another page language is dropped.
  const [promptPick, setPromptPick] = useState({ forLanguage: language, lang: language });
  const promptLang = promptPick.forLanguage === language ? promptPick.lang : language;

  const track = (event, params = {}) => trackEvent(event, { page: PAGE_KEY, language, ...params });
  const linkTracker = (section) => (href) => {
    const info = classifyLink(href);
    if (info) track(info.event, { section, ...info.params });
  };
  const onSignup = (location) => () => track('create_account_click', { client: 'muse', location });

  const other = t.nav.otherLang;
  const showSwitch = pinned || language === 'he';
  const connectPrompt = CONNECT_PROMPTS[promptLang] || CONNECT_PROMPTS[language];

  const signupButton = (location, label) => (
    <a className={`${styles.btn} ${styles.btnPrimary}`} href={signupHref(location, language)} onClick={onSignup(location)}>
      {label}
    </a>
  );

  return (
    <div className={styles.page} dir={t.dir} lang={t.lang}>
      <PageViewTracker page={PAGE_KEY} />

      {/* ------------------------------------------------------------------ hero */}
      <section className={`${styles.hero} ${styles.dark}`} aria-labelledby="muse-h1">
        <div className={styles.container}>
          <nav className={styles.crumbs} aria-label={t.nav.ariaBreadcrumb}>
            <ol>
              <li><Link href="/">{t.nav.home}</Link></li>
              <li aria-current="page">{t.nav.current}</li>
            </ol>
            <div className={styles.crumbsEnd}>
              <SmartLink className={styles.techLink} href={t.nav.technical.href} onLink={linkTracker('hero')}>
                {t.nav.technical.label}
              </SmartLink>
              {showSwitch ? (
                <a className={styles.langSwitch} href={other.href} hrefLang={other.hrefLang} lang={other.hrefLang} title={other.title}>
                  {other.label}
                </a>
              ) : null}
            </div>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <p className={styles.badge}><span className={styles.badgeDot} aria-hidden="true" />{t.hero.badge}</p>
              <h1 id="muse-h1" className={styles.h1}>
                {t.hero.h1Pre}<span className={styles.hl}>{t.hero.h1Hl}</span>
              </h1>
              <p className={styles.sub}><Rich text={t.hero.sub} /></p>
              <ul className={styles.chips} role="list">
                {t.hero.chips.map((chip) => (
                  <li key={chip}><CheckIcon /><span><Rich text={chip} /></span></li>
                ))}
              </ul>
              <div className={styles.ctaRow}>
                {signupButton('hero', t.hero.primary)}
                <a className={`${styles.btn} ${styles.btnGhost}`} href={`#${t.how.id}`}>{t.hero.secondary}</a>
              </div>
              <p className={styles.note}>{t.hero.note}</p>
            </div>

            <div className={styles.heroVisual}>
              <MuseVideo t={t.video} onPlay={() => track('video_play', { video_id: VIDEO.id, location: 'hero' })} />
              <ul className={styles.floaters} aria-hidden="true">
                {t.hero.floating.map((label, i) => (
                  <li key={label} style={{ '--i': i }}>{label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- examples */}
      <section id={t.examples.id} className={styles.section} aria-labelledby="examples-title">
        <div className={styles.container}>
          <SectionHead titleId="examples-title" title={t.examples.h2} lead={t.examples.intro} />
          <ul className={styles.cards} role="list">
            {t.examples.cards.map((card, i) => (
              <li key={card.prompt} className={`${styles.card} ${styles.reveal}`}>
                <div className={styles.cardTop}>
                  <span className={styles.cardIcon} aria-hidden="true">{EXAMPLE_ICONS[i]}</span>
                  <span className={styles.tag}>{card.tag}</span>
                  <CopyButton
                    text={card.prompt}
                    label={t.examples.copy}
                    copiedLabel={t.examples.copied}
                    ariaLabel={`${t.examples.copyAria}${card.prompt}`}
                    className={styles.copyBtn}
                    copiedClassName={styles.copied}
                    onCopied={() => track('prompt_copy', { prompt_type: 'example', prompt_id: i + 1, prompt_language: language })}
                  />
                </div>
                <p className={styles.bubble}>
                  <span className="gb-sr-only">{t.examples.requestLabel} </span>
                  {card.prompt}
                </p>
                <p className={styles.caption}><Rich text={card.caption} /></p>
              </li>
            ))}
          </ul>
          <p className={styles.footnote}>{t.examples.calendarNote} {t.examples.note}</p>
        </div>
      </section>

      {/* ----------------------------------------------------- how to connect */}
      <section id={t.how.id} className={`${styles.section} ${styles.alt}`} aria-labelledby="how-title">
        <div className={styles.container}>
          <SectionHead titleId="how-title" title={t.how.h2} lead={t.how.intro} />
          <ol className={styles.steps} role="list">
            {t.how.steps.map((step, i) => (
              <li key={step.title} className={`${styles.step} ${styles.reveal}`}>
                <span className={styles.stepNum} aria-hidden="true">{i + 1}</span>
                <h3><Rich text={step.title} /></h3>
                <p><Rich text={step.text} /></p>
              </li>
            ))}
          </ol>

          <div className={styles.howGrid}>
            <div className={styles.promptBox}>
              <div className={styles.promptBar}>
                <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
                <p className={styles.promptTitle}>{t.how.promptTitle}</p>
                <div className={styles.segmented} role="group" aria-label={t.how.promptLangLabel}>
                  {['he', 'en'].map((code) => (
                    <button key={code} type="button" lang={code} aria-pressed={promptLang === code} onClick={() => setPromptPick({ forLanguage: language, lang: code })}>
                      {t.how.promptLangs[code]}
                    </button>
                  ))}
                </div>
              </div>
              <p className={styles.promptText} dir={promptLang === 'he' ? 'rtl' : 'ltr'} lang={promptLang}>{connectPrompt}</p>
              <div className={styles.promptActions}>
                <CopyButton
                  text={connectPrompt}
                  label={t.how.copy}
                  copiedLabel={t.how.copied}
                  className={styles.copyBtn}
                  copiedClassName={styles.copied}
                  onCopied={() => track('prompt_copy', { prompt_type: 'connect', prompt_language: promptLang })}
                />
                {signupButton('how_prompt', t.hero.primary)}
              </div>
            </div>

            <aside className={styles.metaBox}>
              <h3>{t.how.metaBox.title}</h3>
              <p><Rich text={t.how.metaBox.text} /></p>
            </aside>
          </div>

          <p className={styles.manual}>
            <strong>{t.how.manual.title}</strong>{' '}
            <Rich text={t.how.manual.text} onLink={linkTracker('how')} />
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------- coexistence */}
      <section id={t.coex.id} className={styles.section} aria-labelledby="coex-title">
        <div className={styles.container}>
          <div className={styles.split}>
            <div>
              <SectionHead titleId="coex-title" title={t.coex.h2} lead={t.coex.lead} />
              <ul className={styles.checks} role="list">
                {t.coex.points.map((point) => (
                  <li key={point}><Rich text={point} /></li>
                ))}
              </ul>
              <p className={styles.caveat}>{t.coex.caveat}</p>
              <SmartLink className={`${styles.btn} ${styles.btnOutline}`} href={language === 'en' ? URLS.coexistenceGuideEn : URLS.coexistenceGuide} onLink={linkTracker('coexistence')}>
                {t.coex.guide}
              </SmartLink>
            </div>
            <div
              className={`${styles.diagram} ${styles.reveal}`}
              role="img"
              aria-label={`${t.coex.diagram.app} \u2194 ${t.coex.diagram.number} \u2194 ${t.coex.diagram.agents}`}
            >
              <div className={styles.node}><span aria-hidden="true">📱</span><b>{t.coex.diagram.app}</b></div>
              <span className={styles.wire} aria-hidden="true" />
              <div className={`${styles.node} ${styles.nodeMain}`}><span aria-hidden="true">🟢</span><b>{t.coex.diagram.number}</b></div>
              <span className={styles.wire} aria-hidden="true" />
              <div className={styles.node}><span aria-hidden="true">🤖</span><b>{t.coex.diagram.agents}</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ capabilities */}
      <section id={t.more.id} className={`${styles.section} ${styles.alt}`} aria-labelledby="more-title">
        <div className={styles.container}>
          <SectionHead titleId="more-title" title={t.more.h2} lead={t.more.lead} />
          <ul className={styles.stats} role="list">
            {t.more.stats.map((stat) => (
              <li key={stat.label}>
                {/* "250+" must not flip to "+250" in a right-to-left page */}
                <strong dir={/^[\d\s+.,%]+$/.test(stat.value) ? 'ltr' : undefined}>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <ul className={styles.capGrid} role="list">
            {t.more.items.map((item, i) => (
              <li key={item.title} className={`${styles.cap} ${styles.reveal}`}>
                <span className={styles.capIcon} aria-hidden="true">{CAPABILITY_ICONS[i]}</span>
                <div>
                  <h3><Rich text={item.title} /></h3>
                  <p><Rich text={item.text} /></p>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.extra}>{t.more.extra}</p>
          <div className={styles.callout}>
            <div>
              <h3>{t.more.selfService.title}</h3>
              <p><Rich text={t.more.selfService.text} /></p>
            </div>
            {signupButton('capabilities', t.hero.primary)}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- other agents */}
      <section id={t.agents.id} className={styles.section} aria-labelledby="agents-title">
        <div className={styles.container}>
          <SectionHead titleId="agents-title" title={t.agents.h2} lead={t.agents.lead} />
          <ul className={styles.agentRow} role="list">
            {OTHER_AGENTS.map((agent) => (
              <li key={agent.slug}>
                <SmartLink className={styles.agentLink} href={`https://gambot.app/whatsapp-mcp/${agent.slug}/`} onLink={linkTracker('other_agents')}>
                  <b>{agent.name}</b>
                  <span>{t.agents.linkLabel}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
          <div className={styles.agentsMore}>
            <SmartLink className={`${styles.btn} ${styles.btnOutline}`} href={URLS.hub} onLink={linkTracker('other_agents')}>
              {t.agents.cta}
            </SmartLink>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- FAQ */}
      <section id={t.faq.id} className={`${styles.section} ${styles.alt}`} aria-labelledby="faq-title">
        <div className={styles.container}>
          <SectionHead titleId="faq-title" title={t.faq.h2} />
          <div className={styles.faq}>
            {t.faq.items.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>
                  <h3 className={styles.faqQ}><Rich text={item.q} /></h3>
                  <Chevron />
                </summary>
                <div className={styles.faqA}>
                  <p><Rich text={item.a} onLink={linkTracker('faq')} /></p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------ concise facts for agents/search */}
      <section id={t.forAgents.id} className={styles.section} aria-labelledby="agents-facts-title">
        <div className={styles.container}>
          <SectionHead titleId="agents-facts-title" title={t.forAgents.h2} lead={t.forAgents.lead} />
          <dl className={styles.agentsDl}>
            {t.forAgents.rows.map((row) => (
              <div key={row.k}>
                <dt>{row.k}</dt>
                <dd><Rich text={row.v} onLink={linkTracker('for_agents')} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* -------------------------------------------------------- final CTA */}
      <section className={`${styles.ctaBand} ${styles.dark}`} aria-labelledby="cta-title">
        <div className={styles.container}>
          <h2 id="cta-title" className={styles.h2}><Rich text={t.cta.h2} /></h2>
          <p>{t.cta.text}</p>
          <div className={styles.ctaRow}>
            {signupButton('final', t.cta.primary)}
            <SmartLink className={`${styles.btn} ${styles.btnGhost}`} href={URLS.technical} onLink={linkTracker('final')}>
              {t.cta.secondary}
            </SmartLink>
          </div>
          <p className={styles.note}>{t.cta.note}</p>
          <SmartLink className={styles.priceLink} href={language === 'en' ? URLS.priceListEn : URLS.priceList} onLink={linkTracker('final')}>{t.cta.pricing}</SmartLink>
        </div>
      </section>

      <p className={styles.disclaimer}>{t.disclaimer}</p>
    </div>
  );
}
