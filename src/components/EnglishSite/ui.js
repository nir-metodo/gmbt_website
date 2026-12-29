import Link from 'next/link';
import styles from './EnglishSite.module.css';
import EnPageView from './EnPageView';
import { SignupCta, LinkCta } from './Cta';
import { breadcrumbLd, canonicalUrl } from '@/lib/enSite/site';

/**
 * Presentational building blocks (server components) for the English marketing site.
 * Pages compose: <EnPage> > <Hero> + <Section>s (Grid / Card / Steps / DataTable / Faq / Callout / Sources) + <CtaBand>.
 */

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so a "</script>" inside a string can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Page wrapper: forces English + LTR (the site body is RTL), fires the page-view event, emits page-level JSON-LD. */
export function EnPage({ path, jsonLd = [], children, lang = 'en', dir = 'ltr', skipPageView = false }) {
  return (
    <div className={styles.page} lang={lang} dir={dir} {...(lang !== 'en' ? { 'data-intl-dir': dir } : {})}>
      {jsonLd.filter(Boolean).map((data, i) => <JsonLd key={i} data={data} />)}
      {skipPageView ? null : <EnPageView path={path} />}
      {children}
    </div>
  );
}

export function Breadcrumbs({ items, label = 'Breadcrumb' }) {
  if (!items || items.length < 2) return null;
  return (
    <nav className={styles.breadcrumbs} aria-label={label}>
      <ol>
        {items.map((item, i) => (
          <li key={item.path} {...(i === items.length - 1 ? { 'aria-current': 'page' } : {})}>
            {i === items.length - 1 ? item.name : <Link href={item.path}>{item.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Page-level BreadcrumbList JSON-LD for the same items the visible breadcrumb shows. */
export function breadcrumbJsonLd(items) {
  return breadcrumbLd(items);
}

export function Hero({ breadcrumbs, breadcrumbLabel, eyebrow, title, lead, actions, note, aside, single }) {
  return (
    <header className={styles.hero}>
      <div className={styles.wrap}>
        <Breadcrumbs items={breadcrumbs} label={breadcrumbLabel} />
        <div className={`${styles.heroInner} ${aside ? '' : styles.heroSingle}`}>
          <div>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            <h1 className={styles.h1}>{title}</h1>
            {lead && <p className={styles.lead}>{lead}</p>}
            {actions && <div className={styles.actions}>{actions}</div>}
            {note && <p className={styles.heroNote}>{note}</p>}
          </div>
          {aside && !single ? <aside className={styles.panel}>{aside}</aside> : null}
        </div>
      </div>
    </header>
  );
}

export function Section({ id, tone = 'plain', title, intro, narrow, children }) {
  const toneClass = tone === 'tint' ? styles.sectionTint : tone === 'dark' ? styles.sectionDark : '';
  return (
    <section id={id} className={`${styles.section} ${toneClass} ${tone === 'dark' ? '' : styles.onLight}`}>
      <div className={`${styles.wrap} ${narrow ? styles.narrow : ''}`}>
        {(title || intro) && (
          <div className={styles.sectionHead}>
            {title && <h2 className={styles.h2}>{title}</h2>}
            {intro && <p className={styles.intro}>{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Grid({ cols = 3, children }) {
  const colClass = cols === 2 ? styles.grid2 : cols === 4 ? styles.grid4 : styles.grid3;
  return <div className={`${styles.grid} ${colClass}`}>{children}</div>;
}

/** `href` makes the card end with an internal link. */
export function Card({ tag, title, children, href, linkLabel, track }) {
  return (
    <div className={`${styles.card} ${track ? styles.cardTrack : ''}`}>
      {tag && <span className={styles.tag}>{tag}</span>}
      <h3 className={styles.h3}>{title}</h3>
      {typeof children === 'string' ? <p>{children}</p> : children}
      {href && <Link href={href} className={styles.cardLink}>{linkLabel || 'Learn more'} →</Link>}
    </div>
  );
}

export function Steps({ items }) {
  return (
    <ol className={styles.steps}>
      {items.map((s) => (
        <li key={s.title}>
          <strong>{s.title}</strong>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** columns: ['Topic', 'Gambot', ...]; rows: [['label', 'cell', ...]] (first cell is the row header). */
export function DataTable({ caption, columns, rows, note }) {
  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          {caption && <caption>{caption}</caption>}
          <thead>
            <tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className={styles.tableNote}>{note}</p>}
    </>
  );
}

/** Visible FAQ. `items`: [{ q, a }] with `a` as plain text (the same strings go into faqLd for the JSON-LD). */
export function Faq({ items }) {
  return (
    <div className={styles.faqList}>
      {items.map((f) => (
        <details key={f.q} className={styles.faqItem}>
          <summary>{f.q}</summary>
          <div className={styles.faqAnswer}><p>{f.a}</p></div>
        </details>
      ))}
    </div>
  );
}

export function Callout({ title, children, tone }) {
  return (
    <div className={`${styles.callout} ${tone === 'warn' ? styles.warn : ''}`} role="note">
      {title && <strong>{title}</strong>}
      {typeof children === 'string' ? <p>{children}</p> : children}
    </div>
  );
}

/** "Sources" list: [{ label, url }] - external, dated by the caller. */
export function Sources({ title = 'Sources', items }) {
  if (!items || !items.length) return null;
  return (
    <div className={styles.sources}>
      <strong>{title}</strong>
      <ul>
        {items.map((s) => (
          <li key={s.url}><a href={s.url} rel="noopener noreferrer" target="_blank">{s.label}</a></li>
        ))}
      </ul>
    </div>
  );
}

export function CtaBand({ path, title, text, secondary }) {
  return (
    <section className={styles.ctaBand}>
      <div className={styles.wrap}>
        <h2 className={styles.h2}>{title}</h2>
        {text && <p>{text}</p>}
        <div className={styles.actions}>
          <SignupCta placement="band" path={path} />
          {secondary ? <LinkCta href={secondary.href} placement="band" path={path} destination={secondary.destination}>{secondary.label}</LinkCta> : null}
        </div>
      </div>
    </section>
  );
}

export { styles as enStyles, canonicalUrl };
