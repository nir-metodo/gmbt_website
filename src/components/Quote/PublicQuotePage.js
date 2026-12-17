'use client';

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import { ProductDescription, publicDocTableCss } from '../shared/ClampedDescription';
import { renderRichText } from '../shared/richText';
import { getQuoteColumns, customCell } from '../shared/quoteColumns';
import { getExtraCompanyFields, formatExtraCompanyField } from '../shared/quoteCompanyFields';
import QuoteAttachedPdfs, { getQuoteAttachedPdfs } from './QuoteAttachedPdfs';

const CURRENCY_SYMBOLS = { ILS: '₪', USD: '$', EUR: '€', GBP: '£' };

const API_BASE = 'https://gambot.azurewebsites.net/api/Webhooks';

const STATUS_LABELS = {
  draft: { he: 'טיוטה', color: '#6b7280' },
  sent: { he: 'נשלחה', color: '#3b82f6' },
  accepted: { he: 'אושרה', color: '#10b981' },
  awaiting_payment: { he: 'ממתין לתשלום', color: '#f59e0b' },
  paid: { he: 'שולם', color: '#059669' },
  rejected: { he: 'נדחתה', color: '#ef4444' },
  expired: { he: 'פגה תוקף', color: '#9ca3af' },
};

export default function PublicQuotePage() {
  const searchParams = useSearchParams();
  const org = searchParams?.get('org');
  const quoteId = searchParams?.get('id');

  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lightboxImages, setLightboxImages] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [extraBusy, setExtraBusy] = useState(false);
  const [extraError, setExtraError] = useState('');
  // Add-ons box of a product: open / closed per product row. Starts as the org's Settings → Quotes default (quote.extrasDefaultOpen, open unless switched off); the customer can flip it.
  const [extrasOpenByRow, setExtrasOpenByRow] = useState({});

  const openLightbox = useCallback((images) => {
    if (!images || images.length === 0) return;
    setLightboxImages(images);
    setLightboxIndex(0);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxImages(null);
    setLightboxIndex(0);
  }, []);

  useEffect(() => {
    const style = document.createElement('style');
    style.id = 'quote-page-hide';
    style.textContent = 'nav, footer { display: none !important; } main { padding: 0 !important; margin: 0 !important; }';
    document.head.appendChild(style);
    return () => document.getElementById('quote-page-hide')?.remove();
  }, []);

  const fetchQuote = useCallback(async () => {
    if (!org || !quoteId) {
      setError('קישור לא תקין');
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/GetPublicQuoteById?org=${encodeURIComponent(org)}&quoteId=${encodeURIComponent(quoteId)}`);
      const data = res.data?.data || res.data;
      if (!data) { setError('הצעת המחיר לא נמצאה'); return; }
      setQuote(data);
      const customerName = data.contactName || '';
      const quoteNum = data.quoteNumber || '';
      document.title = `הצעת מחיר${customerName ? ` ל-${customerName}` : ''}${quoteNum ? ` | ${quoteNum}` : ''}`;
    } catch (err) {
      setError('הצעת המחיר לא נמצאה או שהקישור אינו תקין');
    } finally {
      setLoading(false);
    }
  }, [org, quoteId]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  // The customer ticks / unticks an add-on: the server turns the chosen ones into lines of this quote and returns the updated quote.
  const toggleExtra = async (name) => {
    if (extraBusy || !quote) return;
    const mine = (quote.items || []).filter(i => i.lineKind === 'extra' && i.selectedByCustomer).map(i => (i.description || '').trim());
    const selected = mine.includes(name) ? mine.filter(n => n !== name) : [...mine, name];
    setExtraBusy(true); setExtraError('');
    try {
      const res = await axios.post(`${API_BASE}/SetPublicQuoteExtras`, { org, quoteId, selected });
      if (res.data?.success && res.data.data) setQuote(res.data.data);
      else setExtraError('לא ניתן לעדכן את הבחירה כרגע');
    } catch (e) {
      setExtraError('לא ניתן לעדכן את הבחירה כרגע, נסו שוב');
    } finally {
      setExtraBusy(false);
    }
  };

  // The customer approves the quote (button on the page, or the button inside the PDF that links here with &approve=1).
  const approveRequested = searchParams?.get('approve') === '1';
  const [approveName, setApproveName] = useState('');
  const [approveBusy, setApproveBusy] = useState(false);
  const [approveError, setApproveError] = useState('');
  useEffect(() => {
    if (!approveRequested || !quote?.customerCanApprove) return;
    const el = document.getElementById('quote-approve-box');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [approveRequested, quote?.customerCanApprove]);

  const approveQuote = async () => {
    if (approveBusy || !quote) return;
    setApproveBusy(true); setApproveError('');
    try {
      const res = await axios.post(`${API_BASE}/ApprovePublicQuote`, { org, quoteId, name: approveName.trim() || quote.contactName || '' });
      if (res.data?.success && res.data.data) setQuote(res.data.data);
      else if (res.data?.error === 'already_approved') await fetchQuote();
      else setApproveError('לא ניתן לאשר את ההצעה כרגע');
    } catch (e) {
      setApproveError('לא ניתן לאשר את ההצעה כרגע, נסו שוב');
    } finally {
      setApproveBusy(false);
    }
  };

  if (loading) return (
    <div style={styles.centered}>
      <div style={styles.spinner}></div>
      <p style={{ color: '#555', marginTop: 16 }}>טוען הצעת מחיר...</p>
    </div>
  );

  if (error) return (
    <div style={styles.centered}>
      <img src="/new_logo.png" alt="Gambot" style={{ height: 50, marginBottom: 24 }} />
      <p style={{ color: '#ef4444', fontSize: 18 }}>{error}</p>
    </div>
  );

  if (!quote) return null;

  const branding = quote.branding || {};
  const primaryColor = branding.primaryColor || '#2e6155';
  const currency = CURRENCY_SYMBOLS[quote.currency] || '₪';
  // Hide unpicked add-on placeholder rows (older saved quotes may still contain them).
  const items = (quote.items || []).filter(i => !(i.lineKind === 'extra' && !(i.description || '').trim()));
  const hasAnyImage = items.some(i => i.image || (i.images && i.images.length > 0));
  const status = STATUS_LABELS[quote.status] || { he: quote.status || '', color: '#6b7280' };

  const formatNum = (n) => {
    const num = parseFloat(n) || 0;
    return num.toLocaleString('he-IL', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  };

  // ── Totals ── Mirror the internal QuoteForm/PDF model exactly so the public quote reconciles with
  // it (and the VAT/discount breakdown always shows):
  //   subtotal      = real line items only (type 'item')
  //   discounts     = global discount (quote.discount) + discount LINE items (type 'discount')
  //   afterDiscount = subtotal − discounts                → the "before VAT" amount
  //   VAT           = afterDiscount × rate
  //   total         = afterDiscount + VAT                 → the "after VAT" amount
  // Discount lines (type 'discount') must NOT inflate the subtotal — they are subtracted below.
  const realItems = items.filter(i => !i.type || i.type === 'item');
  const discountItems = items.filter(i => i.type === 'discount');

  const computedSubtotal = realItems.reduce((s, i) => {
    const qty = parseFloat(i.quantity) || 0;
    const price = parseFloat(i.unitPrice) || 0;
    const disc = parseFloat(i.discount) || 0;
    return s + qty * price * (1 - disc / 100);
  }, 0);
  const lineDiscounts = discountItems.reduce(
    (s, i) => s + (parseFloat(i.quantity) || 1) * Math.abs(parseFloat(i.unitPrice) || 0),
    0
  );

  // Prefer computed-from-items; fall back to the stored subtotal for quotes with no line items.
  const subtotal = computedSubtotal > 0 ? computedSubtotal : (parseFloat(quote.subtotal) || 0);

  const globalDiscount = quote.discountType === 'percent'
    ? subtotal * ((parseFloat(quote.discount) || 0) / 100)
    : (parseFloat(quote.discount) || 0);
  let discountAmount = globalDiscount + lineDiscounts;
  // Fallback for AI/automation quotes that only saved discountAmount (no discount line items).
  if (discountAmount === 0) discountAmount = parseFloat(quote.discountAmount) || 0;

  const afterDiscount = Math.max(0, subtotal - discountAmount);

  // VAT rate: editor saves it under `tax`; some docs use `taxRate`.
  let taxRate = parseFloat(quote.taxRate ?? quote.tax) || 0;
  let taxAmount = taxRate > 0 ? afterDiscount * taxRate / 100 : 0;
  // No rate but a VAT amount was stored → use it.
  if (taxAmount <= 0) {
    const storedTax = parseFloat(quote.taxAmount);
    if (!isNaN(storedTax) && storedTax > 0) taxAmount = storedTax;
  }

  let total = afterDiscount + taxAmount;
  const storedTotal = parseFloat(quote.total);
  // Last-resort: a stored total that's larger than the discounted amount implies VAT we couldn't
  // derive (AI/automation path that only saved `total`) — back it out so the breakdown shows.
  if (taxAmount <= 0 && !isNaN(storedTotal) && storedTotal > afterDiscount + 0.01) {
    taxAmount = Math.round((storedTotal - afterDiscount) * 100) / 100;
    total = storedTotal;
  }
  // Derive the rate from amounts when we have an amount but no rate (for the "מע״מ (X%)" label).
  if (!taxRate && taxAmount > 0 && afterDiscount > 0) {
    taxRate = Math.round((taxAmount / afterDiscount) * 100);
  }

  // "Prices include VAT" quotes: the line prices (and `subtotal`/`discountAmount` above) are gross, so the payable total is
  // gross subtotal − discounts and the VAT is only shown as "of which" (backed out of the total).
  const inclVat = quote.pricesIncludeVat === true;
  if (inclVat) {
    const rate = parseFloat(quote.taxRate ?? quote.tax) || 0;
    total = Math.max(0, subtotal - discountAmount);
    taxAmount = rate > 0 ? total - total / (1 + rate / 100) : 0;
    taxRate = rate;
  }

  // Show the VAT breakdown whenever VAT was actually charged (don't depend on the rate field).
  const showTax = taxAmount > 0;
  const hasDiscount = discountAmount > 0;

  // Table columns (Settings → Quotes → columns; snapshotted on the quote's branding): renamed headings, hidden qty/price, custom columns.
  const qcols = getQuoteColumns(branding, { description: 'תיאור', qty: 'כמות', unitPrice: 'מחיר יחידה', total: 'סה״כ' });
  const hasDiscountCol = items.some(i => i.discount);
  const colCount = (hasAnyImage ? 1 : 0) + 1 + qcols.custom.length + (qcols.show.qty ? 1 : 0) + (qcols.show.unitPrice ? 1 : 0) + (hasDiscountCol ? 1 : 0) + 1;

  const handleDownloadPdf = () => {
    setActionsOpen(false);
    window.print();
  };

  return (
    <div style={styles.page}>
        <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Heebo', Arial, sans-serif; background: #f3f4f6; }
        @media print { .no-print { display: none !important; } body { background: white; } .quote-card { box-shadow: none !important; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        table { border-collapse: collapse; width: 100%; border-radius: 8px; overflow: hidden; }
        thead tr { border-radius: 8px; }
        th { padding: 11px 14px; text-align: right; font-size: 14px; font-weight: 600; letter-spacing: 0.3px; }
        td { padding: 10px 14px; text-align: right; }
        ${publicDocTableCss(primaryColor)}
      `}</style>

      {/* Floating Actions Button */}
      <div className="no-print" style={styles.fabContainer}>
        <button
          onClick={() => setActionsOpen(!actionsOpen)}
          style={{ ...styles.fabButton, background: primaryColor }}
        >
          {actionsOpen ? '✕' : '⚡'}
          <span style={{ fontSize: 12, fontWeight: 600 }}>פעולות</span>
        </button>
        {actionsOpen && (
          <div style={styles.fabMenu}>
            <button onClick={handleDownloadPdf} style={styles.fabMenuItem}>
              <span>📥</span> הורד PDF
            </button>
            <button onClick={() => { setActionsOpen(false); window.print(); }} style={styles.fabMenuItem}>
              <span>🖨️</span> הדפס
            </button>
            {quote.contactPhone && (
              <button
                onClick={() => { setActionsOpen(false); window.open(`https://wa.me/${quote.contactPhone.replace(/[^0-9]/g, '')}`, '_blank'); }}
                style={styles.fabMenuItem}
              >
                <span>💬</span> WhatsApp
              </button>
            )}
          </div>
        )}
      </div>

      <div style={styles.container}>
        {/* Header */}
        <div className="pq-header" style={{ ...styles.header, borderBottom: `4px solid ${primaryColor}` }}>
          <div className="pq-brand" style={styles.headerLeft}>
            {branding.logo && (
              <img className="pq-logo" src={branding.logo} alt="לוגו" style={styles.logo} />
            )}
            <div>
              {branding.companyName && <div className="pq-company" style={{ ...styles.companyName, color: primaryColor }}>{branding.companyName}</div>}
              {branding.companyAddress && <div className="pq-company-detail" style={styles.companyDetail}>{branding.companyAddress}</div>}
              {branding.companyPhone && <div className="pq-company-detail" style={styles.companyDetail}>{branding.companyPhone}</div>}
              {branding.companyEmail && <div className="pq-company-detail" style={styles.companyDetail}>{branding.companyEmail}</div>}
              {getExtraCompanyFields(branding).map((f) => (
                <div key={f.id} className="pq-company-detail" style={styles.companyDetail}>{formatExtraCompanyField(f)}</div>
              ))}
            </div>
          </div>
          <div className="pq-meta" style={styles.headerRight}>
            <div className="pq-doc-title" style={styles.quoteTitle}>{quote.title || 'הצעת מחיר'}</div>
            {quote.quoteNumber && <div style={styles.quoteNumber}>מס׳ {quote.quoteNumber}</div>}
            {quote.date && <div style={styles.quoteDate}>{quote.date}</div>}
            <div className="pq-badge" style={{ ...styles.statusBadge, background: status.color }}>
              {status.he}
            </div>
          </div>
        </div>

        {/* Customer info */}
        {(quote.contactName || quote.contactPhone || quote.contactEmail) && (
          <div style={styles.section}>
            <div style={{ ...styles.sectionTitle, color: primaryColor }}>פרטי לקוח</div>
            {quote.contactName && <div style={styles.infoRow}><span style={styles.infoLabel}>שם:</span> {quote.contactName}</div>}
            {quote.contactPhone && <div style={styles.infoRow}><span style={styles.infoLabel}>טלפון:</span> {quote.contactPhone}</div>}
            {quote.contactEmail && <div style={styles.infoRow}><span style={styles.infoLabel}>מייל:</span> {quote.contactEmail}</div>}
          </div>
        )}

        {/* Items table */}
        <div style={styles.section}>
          <div style={{ ...styles.sectionTitle, color: primaryColor }}>פירוט</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="pq-table">
              <thead>
                <tr style={{ background: primaryColor, color: 'white' }}>
                  {hasAnyImage && <th style={{ width: 50 }}></th>}
                  <th style={{ textAlign: 'right' }}>{qcols.label.description}</th>
                  {qcols.custom.map(c => <th key={c.id} style={{ textAlign: 'center' }}>{c.label}</th>)}
                  {qcols.show.qty && <th style={{ textAlign: 'center', whiteSpace: 'nowrap', width: 70 }}>{qcols.label.qty}</th>}
                  {qcols.show.unitPrice && <th style={{ textAlign: 'center', whiteSpace: 'nowrap', width: 120 }}>{qcols.label.unitPrice}</th>}
                  {hasDiscountCol && <th style={{ textAlign: 'center', width: 80 }}>הנחה</th>}
                  <th style={{ textAlign: 'center', whiteSpace: 'nowrap', width: 110 }}>{qcols.label.total}</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => {
                  if (item.type === 'section') {
                    return (
                      <tr key={idx} className="pq-section">
                        <td colSpan={colCount} style={{ background: '#f8fafc', fontWeight: 700, color: primaryColor, paddingTop: 16, paddingBottom: 8, borderBottom: `2px solid ${primaryColor}20` }}>
                          {item.description}
                        </td>
                      </tr>
                    );
                  }
                  const isDiscountRow = item.type === 'discount';
                  const qty = parseFloat(item.quantity) || 1;
                  const price = parseFloat(item.unitPrice) || 0;
                  const disc = parseFloat(item.discount) || 0;
                  // A discount line is a negative amount (qty × |unitPrice|); a normal item applies its % discount.
                  const lineTotal = isDiscountRow
                    ? -(qty * Math.abs(price))
                    : qty * price * (1 - disc / 100);
                  const itemImages = item.images && item.images.length > 0 ? item.images : (item.image ? [item.image] : []);
                  const hasMultiple = itemImages.length > 1;
                  return (
                    <React.Fragment key={idx}>
                    <tr className={`pq-row ${itemImages.length > 0 ? '' : 'no-img'}`} style={{ borderBottom: '1px solid #e5e7eb', background: isDiscountRow ? '#fef2f2' : (idx % 2 === 0 ? '#fff' : '#f9fafb') }}>
                      {hasAnyImage && (
                        <td className="pq-img" style={{ textAlign: 'center', padding: '4px', width: 50 }}>
                          {itemImages.length > 0 && (
                            <div
                              style={{ position: 'relative', display: 'inline-block', cursor: hasMultiple ? 'pointer' : 'default' }}
                              onClick={() => hasMultiple && openLightbox(itemImages)}
                            >
                              <img src={itemImages[0]} alt="" style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 6, border: '1px solid #e5e7eb' }} />
                              {hasMultiple && (
                                <span style={{
                                  position: 'absolute', bottom: -2, right: -2,
                                  background: primaryColor, color: '#fff', fontSize: 9, fontWeight: 700,
                                  width: 16, height: 16, borderRadius: '50%',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  border: '1.5px solid white'
                                }}>
                                  {itemImages.length}
                                </span>
                              )}
                            </div>
                          )}
                        </td>
                      )}
                      <td className="pq-desc" style={isDiscountRow ? { color: '#dc2626' } : undefined}><ProductDescription item={item} />{/^https?:\/\//.test(item.link || '') && (<a href={item.link} target="_blank" rel="noopener noreferrer" style={{ display: 'block', fontSize: '12px', color: '#2563eb' }}>🔗 פרטים באתר</a>)}</td>
                      {qcols.custom.map(c => <td key={c.id} className="pq-num" data-label={c.label} style={{ textAlign: 'center' }}>{customCell(item, c)}</td>)}
                      {qcols.show.qty && <td className="pq-num" data-label={qcols.label.qty} style={{ textAlign: 'center' }}>{qty}</td>}
                      {qcols.show.unitPrice && (
                        <td className="pq-num" data-label={qcols.label.unitPrice} style={{ textAlign: 'center', color: isDiscountRow ? '#dc2626' : undefined }}>
                          {isDiscountRow ? `-${currency}${formatNum(Math.abs(price))}` : `${currency}${formatNum(price)}`}
                        </td>
                      )}
                      {hasDiscountCol && <td className="pq-num" data-label="הנחה" style={{ textAlign: 'center' }}>{disc ? `${disc}%` : '—'}</td>}
                      <td className="pq-num" data-label={qcols.label.total} style={{ textAlign: 'center', fontWeight: 600, color: isDiscountRow ? '#dc2626' : undefined }}>
                        {isDiscountRow ? `-${currency}${formatNum(Math.abs(lineTotal))}` : `${currency}${formatNum(lineTotal)}`}
                      </td>
                    </tr>
                    {/* All add-ons this product offers — one row under the product, view only (the salesperson adds the ones the customer chose as their own lines) */}
                    {!item.lineKind && Array.isArray(item.availableExtras) && item.availableExtras.length > 0 && (
                      <tr className="pq-section pq-extras">
                        <td colSpan={colCount} style={{ background: '#faf5ff', padding: '10px 14px', borderBottom: '1px solid #e9d5ff' }}>
                          {(() => {
                            const extrasOpen = extrasOpenByRow[idx] ?? (quote.extrasDefaultOpen !== false);
                            const pickedCount = item.availableExtras.filter(ex => (items || []).some(x => x.lineKind === 'extra' && (x.description || '').trim() === ex.name)).length;
                            return (
                              <button
                                type="button" className="pq-extras-toggle" aria-expanded={extrasOpen}
                                onClick={() => setExtrasOpenByRow(prev => ({ ...prev, [idx]: !extrasOpen }))}
                                style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: 0, margin: extrasOpen ? '0 0 6px' : 0, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 700, color: primaryColor, textAlign: 'start' }}
                              >
                                <span style={{ flex: 1 }}>🧩 {quote.customerCanSelectExtras ? 'רוצים להוסיף תוספת? סמנו אותה — היא תתווסף להצעה והסכום יתעדכן מיד' : 'תוספות אפשריות למוצר'} ({item.availableExtras.length}){!extrasOpen && pickedCount > 0 ? ` · נבחרו ${pickedCount}` : ''}{extraBusy ? ' …' : ''}</span>
                                <span aria-hidden="true" style={{ fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }}>{extrasOpen ? 'הסתר ▲' : 'הצג ▼'}</span>
                              </button>
                            );
                          })()}
                          <div className="pq-extras-list" style={(extrasOpenByRow[idx] ?? (quote.extrasDefaultOpen !== false)) ? undefined : { display: 'none' }}>
                            {item.availableExtras.map((ex, ei) => {
                              const chosenLine = items.find(x => x.lineKind === 'extra' && (x.description || '').trim() === ex.name);
                              const chosen = !!chosenLine;
                              const canToggle = !!quote.customerCanSelectExtras && (!chosenLine || !!chosenLine.selectedByCustomer);
                              const chip = (
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px 4px 6px', background: '#fff', border: `1.5px solid ${chosen ? '#16a34a' : '#e5e7eb'}`, borderRadius: 999, fontSize: 12, color: '#374151' }}>
                                  {ex.image && <img src={ex.image} alt="" style={{ width: 24, height: 24, objectFit: 'cover', borderRadius: '50%' }} />}
                                  <span style={{ fontWeight: 600 }}>{ex.name}</span>
                                  {ex.price > 0 && <span style={{ color: primaryColor, fontWeight: 700 }}>{currency}{formatNum(ex.price)}</span>}
                                  {chosen && <span style={{ color: '#16a34a', fontWeight: 700 }}>✓ נבחרה</span>}
                                  {canToggle && !chosen && <span style={{ color: primaryColor, fontWeight: 700 }}>＋</span>}
                                </span>
                              );
                              if (canToggle) {
                                // Selectable card: the whole card (checkbox + name + price) is ONE button that adds / removes the add-on;
                                // the product page is a separate, explicitly labelled text link, so the two actions are never confused.
                                const hasLink = /^https?:\/\//.test(ex.link || '');
                                return (
                                  <div key={ei} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                                    <button
                                      type="button" disabled={extraBusy} onClick={() => toggleExtra(ex.name)} aria-pressed={chosen}
                                      style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 12px', background: chosen ? '#ecfdf5' : '#fff', border: `2px solid ${chosen ? '#16a34a' : primaryColor}`, borderRadius: 12, fontSize: 13, color: '#1f2937', fontFamily: 'inherit', cursor: extraBusy ? 'wait' : 'pointer', opacity: extraBusy ? 0.6 : 1, textAlign: 'start' }}
                                    >
                                      <span aria-hidden="true" style={{ width: 20, height: 20, borderRadius: 6, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: chosen ? '#16a34a' : '#fff', border: `2px solid ${chosen ? '#16a34a' : '#9ca3af'}`, color: '#fff', fontSize: 14, fontWeight: 800, lineHeight: 1 }}>{chosen ? '✓' : ''}</span>
                                      {ex.image && <img src={ex.image} alt="" style={{ width: 30, height: 30, objectFit: 'cover', borderRadius: 8 }} />}
                                      <span style={{ fontWeight: 700 }}>{ex.name}</span>
                                      {ex.price > 0 && <span style={{ color: chosen ? '#15803d' : primaryColor, fontWeight: 800 }}>+{currency}{formatNum(ex.price)}</span>}
                                      <span style={{ fontSize: 11, fontWeight: 700, color: chosen ? '#15803d' : '#6b7280' }}>{chosen ? 'נוספה להצעה · לחצו להסרה' : 'לחצו להוספה'}</span>
                                    </button>
                                    {hasLink && <a href={ex.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: '#2563eb', paddingInlineStart: 6 }}>🔗 פרטים באתר</a>}
                                  </div>
                                );
                              }
                              return /^https?:\/\//.test(ex.link || '')
                                ? <a key={ei} href={ex.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{chip}</a>
                                : <span key={ei}>{chip}</span>;
                            })}
                          </div>
                          {extraError && <div style={{ color: '#dc2626', fontSize: 12, marginTop: 6 }}>{extraError}</div>}
                        </td>
                      </tr>
                    )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totals */}
        <div style={styles.totalsWrapper}>
          <div style={styles.totals}>
            {hasDiscount && (
              <>
                <div style={styles.totalRow}>
                  <span>סכום ביניים:</span>
                  <span>{currency}{formatNum(subtotal)}</span>
                </div>
                <div style={{ ...styles.totalRow, color: '#dc2626' }}>
                  <span>הנחה:</span>
                  <span>-{currency}{formatNum(discountAmount)}</span>
                </div>
              </>
            )}
            {showTax && !inclVat && (
              <>
                <div style={styles.totalRow}>
                  <span>סכום לפני מע״מ:</span>
                  <span>{currency}{formatNum(afterDiscount)}</span>
                </div>
                <div style={styles.totalRow}>
                  <span>מע״מ ({taxRate}%):</span>
                  <span>{currency}{formatNum(taxAmount)}</span>
                </div>
              </>
            )}
            <div style={{ ...styles.totalRow, ...styles.grandTotal, borderTop: `2px solid ${primaryColor}`, color: primaryColor }}>
              <span>{showTax ? 'סה״כ לתשלום (כולל מע״מ):' : 'סה״כ לתשלום:'}</span>
              <span>{currency}{formatNum(total)}</span>
            </div>
            {inclVat && showTax && (
              <div style={{ ...styles.totalRow, fontSize: 12, color: '#6b7280' }}>
                <span>מתוכו מע״מ ({taxRate}%):</span>
                <span>{currency}{formatNum(taxAmount)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        {quote.notes && (
          <div style={styles.section}>
            <div style={{ ...styles.sectionTitle, color: primaryColor }}>הערות</div>
            <div style={styles.noteText}>
              {renderRichText(quote.notes, { linkColor: primaryColor, rawUrls: true })}
            </div>
          </div>
        )}

        {/* Bank Details */}
        {quote.showBankDetails && quote.bankDetails && (quote.bankDetails.bankName || quote.bankDetails.accountNumber) && (
          <div style={{ ...styles.section, background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '16px 20px' }}>
            <div style={{ ...styles.sectionTitle, color: '#16a34a' }}>🏦 פרטי בנק לתשלום</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 6 }}>
              <tbody>
                {quote.bankDetails.bankName && (
                  <tr>
                    <td style={{ padding: '4px 0', fontWeight: 600, width: 120, color: '#374151' }}>שם הבנק:</td>
                    <td style={{ padding: '4px 0', color: '#1f2937' }}>{quote.bankDetails.bankName}</td>
                  </tr>
                )}
                {quote.bankDetails.branchNumber && (
                  <tr>
                    <td style={{ padding: '4px 0', fontWeight: 600, color: '#374151' }}>מספר סניף:</td>
                    <td style={{ padding: '4px 0', color: '#1f2937' }}>{quote.bankDetails.branchNumber}</td>
                  </tr>
                )}
                {quote.bankDetails.accountNumber && (
                  <tr>
                    <td style={{ padding: '4px 0', fontWeight: 600, color: '#374151' }}>מספר חשבון:</td>
                    <td style={{ padding: '4px 0', color: '#1f2937', fontWeight: 700 }}>{quote.bankDetails.accountNumber}</td>
                  </tr>
                )}
                {quote.bankDetails.accountName && (
                  <tr>
                    <td style={{ padding: '4px 0', fontWeight: 600, color: '#374151' }}>על שם:</td>
                    <td style={{ padding: '4px 0', color: '#1f2937' }}>{quote.bankDetails.accountName}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Terms */}
        {quote.terms && (
          <div style={styles.section}>
            <div style={{ ...styles.sectionTitle, color: primaryColor }}>תנאים</div>
            <div style={styles.noteText}>
              {renderRichText(quote.terms, { linkColor: primaryColor, rawUrls: true })}
            </div>
          </div>
        )}

        {/* PDF attachments (Settings → Quotes for all quotes + the quote's own): extra pages under the quote, also in print / "הורד PDF" */}
        <QuoteAttachedPdfs pdfs={getQuoteAttachedPdfs(quote, branding)} />

        {/* Customer approval */}
        {quote.customerCanApprove && (
          <div id="quote-approve-box" className="no-print" style={{ ...styles.section, textAlign: 'center', background: approveRequested ? '#f0fdf4' : '#fafafa', border: `2px solid ${approveRequested ? '#16a34a' : '#e5e7eb'}`, borderRadius: 12, padding: '22px 20px' }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#1f2937', marginBottom: 10 }}>מאשרים את הצעת המחיר?</div>
            <input
              value={approveName}
              onChange={(e) => setApproveName(e.target.value)}
              placeholder={quote.contactName ? `שם המאשר (${quote.contactName})` : 'שם המאשר'}
              style={{ padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14, fontFamily: 'inherit', width: '100%', maxWidth: 320, marginBottom: 12, textAlign: 'center' }}
            />
            <div>
              <button
                type="button" onClick={approveQuote} disabled={approveBusy}
                style={{ background: '#16a34a', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 40px', fontSize: 16, fontWeight: 700, fontFamily: 'inherit', cursor: approveBusy ? 'wait' : 'pointer', opacity: approveBusy ? 0.7 : 1 }}
              >
                {approveBusy ? 'מאשר…' : '✅ מאשר/ת הצעת מחיר'}
              </button>
            </div>
            {approveError && <div style={{ color: '#dc2626', fontSize: 13, marginTop: 8 }}>{approveError}</div>}
          </div>
        )}
        {quote.status === 'accepted' && quote.acceptedAt && (
          <div style={{ ...styles.section, textAlign: 'center', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 12, padding: '16px 20px', color: '#065f46', fontWeight: 700 }}>
            ✅ ההצעה אושרה{quote.acceptedByName ? ` ע״י ${quote.acceptedByName}` : ''} ב-{new Date(quote.acceptedAt).toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' })}
          </div>
        )}

        {/* Footer */}
        <div style={styles.footer}>
          <a href="https://www.gambot.co.il" target="_blank" rel="noopener noreferrer" style={styles.poweredLink}>
            <img src="/new_logo.png" alt="Gambot" style={{ height: 26, opacity: 0.55 }} />
            <span style={{ color: '#9ca3af', fontSize: 12, marginRight: 6 }}>Powered by <span style={{ color: '#2e6155', fontWeight: 700 }}>Gambot</span> · WhatsApp CRM</span>
          </a>
        </div>
      </div>

      {/* Image Lightbox */}
      {lightboxImages && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
            zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: 16
          }}
          onClick={closeLightbox}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '75vh' }} onClick={e => e.stopPropagation()}>
            <img
              src={lightboxImages[lightboxIndex]}
              alt=""
              style={{ maxWidth: '90vw', maxHeight: '75vh', objectFit: 'contain', borderRadius: 8 }}
            />
            {lightboxImages.length > 1 && (
              <>
                <button
                  onClick={() => setLightboxIndex(i => (i - 1 + lightboxImages.length) % lightboxImages.length)}
                  style={{
                    position: 'absolute', top: '50%', right: -50, transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
                    width: 36, height: 36, fontSize: 20, cursor: 'pointer', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontWeight: 700
                  }}
                >›</button>
                <button
                  onClick={() => setLightboxIndex(i => (i + 1) % lightboxImages.length)}
                  style={{
                    position: 'absolute', top: '50%', left: -50, transform: 'translateY(-50%)',
                    background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
                    width: 36, height: 36, fontSize: 20, cursor: 'pointer', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontWeight: 700
                  }}
                >‹</button>
              </>
            )}
          </div>
          {/* Thumbnails */}
          {lightboxImages.length > 1 && (
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }} onClick={e => e.stopPropagation()}>
              {lightboxImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  onClick={() => setLightboxIndex(i)}
                  style={{
                    width: 56, height: 56, objectFit: 'cover', borderRadius: 6, cursor: 'pointer',
                    border: i === lightboxIndex ? `3px solid ${primaryColor}` : '3px solid transparent',
                    opacity: i === lightboxIndex ? 1 : 0.6, transition: 'all 0.15s'
                  }}
                />
              ))}
            </div>
          )}
          {/* Close button */}
          <button
            onClick={closeLightbox}
            style={{
              position: 'absolute', top: 20, left: 20,
              background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
              width: 36, height: 36, fontSize: 20, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700
            }}
          >✕</button>
          <div style={{ color: '#fff', fontSize: 13, opacity: 0.7 }}>
            {lightboxIndex + 1} / {lightboxImages.length}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f3f4f6',
    padding: '24px clamp(8px, 3vw, 16px)',
    fontFamily: "'Heebo', Arial, sans-serif",
    direction: 'rtl',
  },
  container: {
    maxWidth: 860,
    margin: '0 auto',
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '28px clamp(16px, 4vw, 32px)',
    gap: 16,
    flexWrap: 'wrap',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 16,
  },
  headerRight: {
    textAlign: 'left',
    minWidth: 160,
  },
  logo: {
    maxHeight: 72,
    maxWidth: 120,
    objectFit: 'contain',
    borderRadius: 8,
  },
  companyName: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 4,
  },
  companyDetail: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 1.6,
  },
  quoteTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: '#1f2937',
    marginBottom: 4,
  },
  quoteNumber: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  quoteDate: {
    fontSize: 13,
    color: '#9ca3af',
    marginBottom: 8,
  },
  statusBadge: {
    display: 'inline-block',
    padding: '3px 12px',
    borderRadius: 20,
    color: 'white',
    fontSize: 13,
    fontWeight: 600,
  },
  section: {
    padding: '20px clamp(16px, 4vw, 32px)',
    borderBottom: '1px solid #f1f5f9',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 700,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  infoRow: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
    lineHeight: 1.8,
  },
  infoLabel: {
    fontWeight: 600,
    color: '#6b7280',
  },
  totalsWrapper: {
    display: 'flex',
    justifyContent: 'flex-start',
    padding: '20px clamp(16px, 4vw, 32px)',
  },
  totals: {
    minWidth: 'min(280px, 100%)',
    maxWidth: 380,
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    fontSize: 15,
    color: '#374151',
  },
  grandTotal: {
    fontWeight: 700,
    fontSize: 18,
    paddingTop: 12,
    marginTop: 4,
  },
  noteText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 1.7,
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px 32px',
    borderTop: '1px solid #f1f5f9',
  },
  poweredLink: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    textDecoration: 'none',
    opacity: 0.8,
    transition: 'opacity 0.2s',
  },
  centered: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Heebo', Arial, sans-serif",
  },
  spinner: {
    width: 48,
    height: 48,
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #2d6a4f',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  fabContainer: {
    position: 'fixed',
    bottom: 24,
    left: 24,
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column-reverse',
    alignItems: 'flex-start',
    gap: 8,
  },
  fabButton: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    border: 'none',
    color: 'white',
    fontSize: 20,
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
    transition: 'transform 0.2s',
  },
  fabMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    padding: '8px 0',
    background: 'white',
    borderRadius: 12,
    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
    border: '1px solid #e5e7eb',
    minWidth: 150,
    overflow: 'hidden',
  },
  fabMenuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 18px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 500,
    color: '#374151',
    fontFamily: "'Heebo', Arial, sans-serif",
    textAlign: 'right',
    direction: 'rtl',
    transition: 'background 0.15s',
    whiteSpace: 'nowrap',
  },
};
