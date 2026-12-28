'use client';

import { useEffect, useRef, useState } from 'react';

// Table of contents of a legal document, built from the <h2> headings of the article it sits next to (the documents are
// plain JSX, so there is no data to build it from). Sticky on a wide screen with the section being read highlighted;
// a collapsible card on a phone. Without JavaScript the card stays empty and hidden and the document reads as usual.
// The same file lives in gmbt_website and in gmbt_frontend (the app) - change both together.

const cleanLabel = (text) => (text || '').replace(/\s+/g, ' ').replace(/\s*[:：]\s*$/, '').trim();

// A word with a hyphen inside Hebrew text ("Add-ons") can be cut after the hyphen when the line wraps, and the bidi rules then print
// the hyphen on the wrong side of the cut ("(-Add" / "ons)"). Such words are wrapped so that they stay in one piece.
const HYPHENATED_WORD = /([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)/;
const keepWordsWhole = (label) => label.split(HYPHENATED_WORD).map((part, i) => (i % 2 ? <span key={i} className="lg-nobreak">{part}</span> : part));

// A heading counts as "being read" once it has passed this line, measured from the top of the window (below the fixed navbar).
const READING_LINE = 130;

export default function LegalToc({ articleId, title, contentKey }) {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  // contentKey changes when the page switches language: the headings are different elements then.
  useEffect(() => {
    const article = document.getElementById(articleId);
    if (!article) return undefined;
    const headings = Array.from(article.querySelectorAll('h2'));
    headings.forEach((h, i) => {
      if (!h.id) h.id = `lg-s${i + 1}`;
    });
    setItems(headings.map((h) => ({ id: h.id, label: cleanLabel(h.textContent) })));
    setActive(null);

    // The ids only exist after the page is up, so a link that arrived with a #section needs this nudge.
    const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    if (target && article.contains(target)) target.scrollIntoView();

    let queued = false;
    const update = () => {
      queued = false;
      let current = null;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= READING_LINE) current = h.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [articleId, contentKey]);

  // Keep the highlighted entry inside the visible part of the (scrollable) list. Only the list is moved, never the page.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav && nav.querySelector('.lg-toc-link.is-active');
    if (!link) return;
    const top = link.offsetTop;
    const bottom = top + link.offsetHeight;
    if (top < nav.scrollTop + 24) nav.scrollTop = Math.max(0, top - 24);
    else if (bottom > nav.scrollTop + nav.clientHeight - 24) nav.scrollTop = bottom - nav.clientHeight + 24;
  }, [active]);

  return (
    <aside className={`lg-toc${items.length ? ' has-items' : ''}${open ? ' is-open' : ''}`}>
      <button type="button" className="lg-toc-toggle" aria-expanded={open} aria-controls="lg-toc-body" onClick={() => setOpen((v) => !v)}>
        <span>{title}</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div id="lg-toc-body" className="lg-toc-body">
        <p className="lg-toc-title">{title}</p>
        <nav ref={navRef} aria-label={title}>
          <ol className="lg-toc-list">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`lg-toc-link${active === item.id ? ' is-active' : ''}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {keepWordsWhole(item.label)}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </aside>
  );
}
