'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

// PDF files attached to a quote (Settings -> Quotes for every quote, or the quote's own), shown as pages UNDER the quote.
// Each file is drawn page by page, so "הורד PDF" / print (window.print on the quote page) carries them as extra pages too.

// pdfjs v5 uses an ES-module worker served SAME-ORIGIN from /public (see DocumentFormPublic.js).
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const PDF_OPTIONS = {
  cMapUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/cmaps/`,
  cMapPacked: true,
  standardFontDataUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/standard_fonts/`,
};

const keyOf = (url) => String(url || '').replace(/\?X-Goog-[\s\S]*$/i, '');

// The quote's own files followed by the general ones (unless the quote opted out), without duplicates.
export const getQuoteAttachedPdfs = (quote, branding) => {
  const own = Array.isArray(quote?.attachedPdfs) ? quote.attachedPdfs : [];
  const general = quote?.excludeGlobalPdfs === true ? [] : (Array.isArray(branding?.attachedPdfs) ? branding.attachedPdfs : []);
  const seen = new Set();
  return [...own, ...general].filter((p) => {
    if (!p || !p.url) return false;
    const k = keyOf(p.url);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

export default function QuoteAttachedPdfs({ pdfs }) {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(800);
  const [pageCounts, setPageCounts] = useState({});
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const measure = () => { if (wrapRef.current) setWidth(Math.max(240, Math.floor(wrapRef.current.clientWidth))); };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [pdfs && pdfs.length]);

  const dpr = useMemo(() => Math.max(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 2), []);

  if (!pdfs || pdfs.length === 0) return null;

  return (
    <div className="pq-att" style={{ padding: '4px clamp(16px, 4vw, 32px) 20px' }}>
      <div ref={wrapRef} style={{ width: '100%', height: 0 }} />
      <style>{`
        .pq-att-page { margin: 0 auto 14px; border: 1px solid #e5e7eb; background: #fff; line-height: 0; }
        .pq-att-page canvas { width: 100% !important; height: auto !important; }
        @media print {
          .pq-att { padding: 0 !important; }
          .pq-att-page { border: none; margin: 0; break-before: page; page-break-before: always; break-inside: avoid; page-break-inside: avoid; }
        }
      `}</style>
      <div className="no-print" style={{ fontSize: 15, fontWeight: 700, color: '#374151', margin: '8px 0 12px' }}>📎 קבצים מצורפים</div>
      {pdfs.map((p, fi) => (
        <div key={`${keyOf(p.url)}_${fi}`}>
          <div className="no-print" style={{ fontSize: 12, color: '#6b7280', margin: '0 0 6px' }}>{p.name || 'PDF'}</div>
          {failed[fi] ? (
            <div className="no-print" style={{ padding: '14px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, fontSize: 13, color: '#991b1b', marginBottom: 14 }}>
              לא ניתן להציג את הקובץ כאן. <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ color: '#991b1b', fontWeight: 700 }}>פתיחה בכרטיסייה חדשה</a>
            </div>
          ) : (
            <Document
              file={p.url}
              options={PDF_OPTIONS}
              onLoadSuccess={({ numPages }) => setPageCounts((prev) => ({ ...prev, [fi]: numPages }))}
              onLoadError={(err) => { console.error('Quote attachment failed to load:', p.name, err); setFailed((prev) => ({ ...prev, [fi]: true })); }}
              loading={<div className="no-print" style={{ padding: 20, textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>טוען קובץ...</div>}
            >
              {Array.from({ length: pageCounts[fi] || 0 }, (_, i) => (
                <div key={i} className="pq-att-page">
                  <Page pageNumber={i + 1} width={width} devicePixelRatio={dpr} renderTextLayer={false} renderAnnotationLayer={false} />
                </div>
              ))}
            </Document>
          )}
        </div>
      ))}
    </div>
  );
}
