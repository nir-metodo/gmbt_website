'use client';

import React, { useState, useLayoutEffect, useRef } from 'react';

// Long item description: limited to a few lines with a "show more" toggle (only when it really overflows).
// Print / PDF always shows the full text (see the .pq-clamp rules in PUBLIC_DOC_TABLE_CSS).
export function ClampedDescription({ text, lines = 4 }) {
  const ref = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;
    setOverflowing(el.scrollHeight - el.clientHeight > 1);
  }, [text, lines, expanded]);

  return (
    <div>
      <div
        ref={ref}
        className={`pq-clamp ${expanded ? '' : 'is-clamped'}`}
        style={expanded ? undefined : { WebkitLineClamp: lines }}
      >
        {text}
      </div>
      {(overflowing || expanded) && (
        <button type="button" className="pq-more no-print" onClick={() => setExpanded(v => !v)}>
          {expanded ? 'הצג פחות' : 'הצג עוד'}
        </button>
      )}
    </div>
  );
}

// Splits a catalog-product line into the product NAME and its DETAILS; null when the line has no known name
// (manual / delivery / add-on / discount lines, quotes written before the name was stored) — those render as one text block.
// The name is known from `productName` (stored when the product is picked; the description starts with it, followed by
// " - details" or a new line), or — for lines in the "שם, והתיאור ב״הצג עוד״" mode (`collapseDetails`) — it is the first line.
// Keep in sync with gmbt_frontend/src/utils/quoteLineText.js.
export function splitProductLine(item) {
  if (!item || item.lineKind || (item.type && item.type !== 'item')) return null;
  const full = String(item.description || '');
  const productName = String(item.productName || '').trim();
  if (productName && full.startsWith(productName)) {
    const after = full.slice(productName.length);
    if (after === '' || /^\s/.test(after)) {
      // "name - details" drops the dash separator; "name\n- bullet" keeps its dash.
      return { name: productName, details: after.replace(/^[ \t]+-[ \t]+/, '').replace(/^\s+/, '') };
    }
  }
  if (item.collapseDetails) {
    const nl = full.indexOf('\n');
    if (nl > 0) return { name: full.slice(0, nl).trim(), details: full.slice(nl + 1).replace(/^\s+/, '') };
  }
  return null;
}

// The description cell of a quote line: the product name is bold on a single line (ellipsis when too long; print / PDF wraps it),
// the details sit below — behind "show more" for a `collapseDetails` line, otherwise clamped to a few lines.
// Lines without a known product name keep the plain clamped text.
export function ProductDescription({ item }) {
  const [expanded, setExpanded] = useState(false);
  const parts = splitProductLine(item);
  if (!parts) return <ClampedDescription text={item.description || ''} />;
  const nameEl = <div className="pq-name" title={parts.name}>{parts.name}</div>;
  if (!parts.details) return nameEl;
  if (!item.collapseDetails) return <div>{nameEl}<ClampedDescription text={parts.details} /></div>;
  return (
    <div>
      {nameEl}
      <div className={`pq-clamp pq-tail ${expanded ? '' : 'is-collapsed'}`}>{parts.details}</div>
      <button type="button" className="pq-more no-print" onClick={() => setExpanded(v => !v)}>
        {expanded ? 'הצג פחות' : 'הצג עוד'}
      </button>
    </div>
  );
}

// Shared CSS of the customer-facing items table (public quote + public invoice pages).
// Wide screens: normal table. Phones (<=640px): every row becomes a card — the description gets the full width and
// qty / unit price / total sit underneath (the 4-5 column table used to leave the description a one-word-per-line sliver).
export const publicDocTableCss = (primaryColor) => `
  .pq-clamp { white-space: pre-wrap; overflow-wrap: anywhere; line-height: 1.6; }
  .pq-clamp.is-clamped { display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; }
  .pq-tail.is-collapsed { display: none; }
  .pq-name { font-weight: 700; line-height: 1.6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 0; min-width: 100%; }
  .pq-more { margin-top: 2px; padding: 0; background: none; border: none; color: ${primaryColor}; font-size: 12px; font-weight: 600; font-family: inherit; cursor: pointer; }
  .pq-extras-list { display: flex; flex-wrap: wrap; gap: 8px; max-height: 150px; overflow-y: auto; padding: 2px 2px 2px 6px; scrollbar-width: thin; }
  @media print {
    .pq-name { white-space: normal; overflow: visible; text-overflow: clip; width: auto; min-width: 0; }
    .pq-extras-list { max-height: none !important; overflow: visible !important; }
    .pq-clamp.is-clamped { display: block !important; -webkit-line-clamp: unset !important; overflow: visible !important; }
    .pq-tail.is-collapsed { display: block !important; }
  }
  @media (max-width: 640px) {
    .pq-table, .pq-table tbody { display: block; width: 100%; }
    .pq-table thead { display: none; }
    .pq-table tr.pq-row {
      display: flex; flex-wrap: wrap; align-items: center; gap: 4px 0;
      padding: 10px 6px; border-bottom: 1px solid #e5e7eb;
    }
    .pq-table tr.pq-row td { display: block; padding: 2px 8px; border: none; }
    .pq-table tr.pq-row td.pq-img { flex: 0 0 auto; padding: 2px 4px 2px 8px; }
    .pq-table tr.pq-row td.pq-sku { flex: 0 0 100%; font-size: 11px; color: #6b7280; }
    .pq-table tr.pq-row td.pq-sku::before { content: attr(data-label) ': '; }
    .pq-table tr.pq-row td.pq-desc { flex: 1 1 calc(100% - 56px); min-width: 0; font-size: 14px; }
    .pq-table tr.pq-row.no-img td.pq-desc { flex-basis: 100%; }
    .pq-table tr.pq-row td.pq-num { flex: 1 1 0; min-width: 70px; text-align: center; font-size: 13px; }
    .pq-table tr.pq-row td.pq-num::before {
      content: attr(data-label); display: block; font-size: 10px; font-weight: 500; color: #6b7280; margin-bottom: 1px;
    }
    .pq-table tr.pq-section, .pq-table tr.pq-section td { display: block; }
    /* Document header (logo + company, then title / number / date / status): compact on a phone instead of ~330px tall.
       Row 1 = logo beside the company name, row 2 = the title, row 3 = number · date · status on one line. */
    .pq-header { padding-top: 16px !important; padding-bottom: 14px !important; gap: 10px !important; }
    .pq-brand { width: 100%; align-items: center !important; gap: 12px !important; }
    .pq-brand > div { min-width: 0; flex: 1 1 0; }
    .pq-logo { max-height: 44px !important; max-width: 96px !important; flex: 0 0 auto; }
    .pq-company { font-size: 16px !important; line-height: 1.3; margin-bottom: 2px !important; }
    .pq-company-detail { font-size: 12px !important; line-height: 1.5 !important; }
    .pq-meta { width: 100%; min-width: 0 !important; display: flex; flex-wrap: wrap; align-items: center; gap: 2px 12px; text-align: start !important; padding-top: 10px; border-top: 1px solid #f1f5f9; }
    .pq-meta > * { margin: 0 !important; }
    .pq-meta .pq-doc-title { flex: 0 0 100%; font-size: 18px !important; }
    .pq-meta .pq-badge { margin-inline-start: auto !important; }
  }
`;
