import './legal.css';
import LegalToc from './LegalToc';
import { LEGAL_DOCS } from './legalDocs';

// The frame of every legal document (terms of use, privacy policy, payment terms, data deletion, one-time broadcast terms):
// a quiet hero with the title and the date, the tab row of the other documents, a table of contents and the document itself
// in one white card. The documents keep their own JSX (TermOfUse-* class names, styled by legal.css inside .lg-article).
// gmbt_frontend has a copy of this file, of legal.css and of LegalToc.js - change them together.

// `lang` is the language of the page's own chrome and of its text direction; a document that holds two languages passes the
// one it opens with and sets `dir` / `lang` on its own blocks.
const UI = {
  he: { eyebrow: 'מסמך משפטי', updated: 'תאריך עדכון אחרון', toc: 'תוכן עניינים', nav: 'מסמכים משפטיים' },
  en: { eyebrow: 'Legal', updated: 'Last Updated', toc: 'Contents', nav: 'Legal documents' },
};

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

const ICONS = {
  terms: (
    <Icon>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </Icon>
  ),
  privacy: (
    <Icon>
      <path d="M12 3l8 3v6c0 4.5-3.2 8.2-8 9-4.8-.8-8-4.5-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </Icon>
  ),
  payments: (
    <Icon>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </Icon>
  ),
  deletion: (
    <Icon>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
    </Icon>
  ),
  broadcast: (
    <Icon>
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
    </Icon>
  ),
};

export default function LegalPage({ lang = 'he', doc, title, subtitle, updated, toc = true, children }) {
  const ui = UI[lang] || UI.he;
  return (
    <div className="lg-page" dir={lang === 'en' ? 'ltr' : 'rtl'} lang={lang}>
      <header className="lg-hero">
        <div className="lg-hero-inner">
          <span className="lg-eyebrow">
            {ICONS[doc]}
            {ui.eyebrow}
          </span>
          <h1 className="lg-title">{title}</h1>
          {subtitle && <p className="lg-subtitle">{subtitle}</p>}
          {updated && (
            <p className="lg-updated">
              {ui.updated}: {updated}
            </p>
          )}
          <nav className="lg-tabs" aria-label={ui.nav}>
            {LEGAL_DOCS.map((d) => (
              <a key={d.key} href={d[lang].href} className={`lg-tab${d.key === doc ? ' is-active' : ''}`} aria-current={d.key === doc ? 'page' : undefined}>
                {d[lang].label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className={`lg-main${toc ? '' : ' no-toc'}`}>
        {toc && <LegalToc articleId="lg-article" title={ui.toc} contentKey={lang} />}
        <article id="lg-article" className="lg-article">
          {children}
        </article>
      </div>
    </div>
  );
}
