'use client';
import React, { useEffect, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './PriceListPage.css';

// Section shell shared by the price-list calculators (AI volume pricing, Paprika meetings) and their copies inside blog posts.
// `collapsible`: the title becomes a button that expands / collapses the body (closed unless `defaultOpen`).
// The body stays in the DOM while closed (hidden attribute) so the text remains crawlable and the calculator keeps its state.
export default function CollapsibleSection({ id, ariaLabel, title, description, collapsible = false, defaultOpen = true, showLabel, hideLabel, children }) {
  const [open, setOpen] = useState(collapsible ? defaultOpen : true);
  const bodyId = `${id || 'pl-section'}-body`;

  // A deep link such as /PriceList#paprika-pricing opens the section it points at.
  useEffect(() => {
    if (!collapsible || !id) return undefined;
    const openIfTargeted = () => {
      if (window.location.hash !== `#${id}`) return;
      setOpen(true);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: 'start' });
      }, 80);
    };
    openIfTargeted();
    window.addEventListener('hashchange', openIfTargeted);
    return () => window.removeEventListener('hashchange', openIfTargeted);
  }, [collapsible, id]);

  return (
    <section className="pl-section" id={id} aria-label={ariaLabel}>
      <div className="pl-section-head">
        {collapsible ? (
          <h2>
            <button type="button" className={`pl-collapse-btn${open ? ' is-open' : ''}`} aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen((o) => !o)}>
              <span>{title}</span>
              <span className="pl-collapse-hint">{open ? hideLabel : showLabel} <FaChevronDown aria-hidden="true" /></span>
            </button>
          </h2>
        ) : (
          <h2>{title}</h2>
        )}
        <p>{description}</p>
      </div>
      <div id={bodyId} hidden={collapsible && !open}>
        {children}
      </div>
    </section>
  );
}
