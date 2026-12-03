// Quote table columns (settings → quotes → "עמודות") + VAT mode ("המחירים כוללים מע״מ").
// The config lives in the quote branding (QuoteSettings/branding.quoteColumns) and is snapshotted on every quote (quote.branding),
// so the editor, the PDF, the public page and the list-send all read the same thing.

/**
 * branding.quoteColumns = {
 *   labels: { description?, qty?, unitPrice?, total? },   // renamed built-in columns ('' / missing = default label)
 *   hide:   { qty?: bool, unitPrice?: bool },              // hidden in the customer-facing document (the editor always shows them)
 *   custom: [{ id, label, type: 'text' | 'number' }]       // extra columns; the value lives on the line: item.custom[id]
 * }
 */
export function getQuoteColumns(branding, defaults = {}) {
  const qc = (branding && branding.quoteColumns) || {};
  const labels = qc.labels || {};
  const hide = qc.hide || {};
  const pick = (k) => (typeof labels[k] === 'string' && labels[k].trim() ? labels[k].trim() : (defaults[k] || ''));
  const custom = (Array.isArray(qc.custom) ? qc.custom : []).filter(c => c && c.id && String(c.label || '').trim());
  return {
    label: { description: pick('description'), qty: pick('qty'), unitPrice: pick('unitPrice'), total: pick('total') },
    show: { qty: hide.qty !== true, unitPrice: hide.unitPrice !== true },
    custom,
  };
}

export const customCell = (item, col) => {
  const v = item && item.custom ? item.custom[col.id] : '';
  return v === undefined || v === null ? '' : String(v);
};

/**
 * One source of truth for the quote totals.
 * pricesIncludeVat=false (default): line prices are ex-VAT, VAT is added on top.
 * pricesIncludeVat=true: line prices already include VAT; `total` stays what the customer pays and VAT is backed out of it.
 * Stored/returned fields follow the invoice model (subtotal / discountAmount / afterDiscount are NET, total is gross), and the
 * gross* fields are what a "prices include VAT" document shows line by line.
 */
export function computeQuoteTotals({ items = [], discount = 0, discountType = 'percent', tax = 0, pricesIncludeVat = false }) {
  const num = (x) => parseFloat(x) || 0;
  const v = num(tax) / 100;
  const real = items.filter(i => !i.type || i.type === 'item');
  const discLines = items.filter(i => i.type === 'discount');
  const rawSum = real.reduce((s, i) => s + num(i.quantity) * num(i.unitPrice), 0);
  const rawLineDisc = discLines.reduce((s, i) => s + (num(i.quantity) || 1) * Math.abs(num(i.unitPrice)), 0);
  const disc = num(discount);

  if (pricesIncludeVat) {
    const div = 1 + v;
    const grossGlobal = discountType === 'percent' ? rawSum * (disc / 100) : disc;
    const grossDiscount = grossGlobal + rawLineDisc;
    const grossTotal = Math.max(0, rawSum - grossDiscount);
    const afterDiscount = grossTotal / div;
    const taxAmount = grossTotal - afterDiscount;
    return {
      subtotal: rawSum / div, lineDiscounts: rawLineDisc / div, globalDiscountAmount: grossGlobal / div, discountAmount: grossDiscount / div,
      afterDiscount, taxAmount, total: grossTotal,
      grossSubtotal: rawSum, grossLineDiscounts: rawLineDisc, grossGlobalDiscount: grossGlobal, grossDiscount,
    };
  }
  const globalDiscountAmount = discountType === 'percent' ? rawSum * (disc / 100) : disc;
  const discountAmount = globalDiscountAmount + rawLineDisc;
  const afterDiscount = Math.max(0, rawSum - discountAmount);
  const taxAmount = afterDiscount * v;
  return {
    subtotal: rawSum, lineDiscounts: rawLineDisc, globalDiscountAmount, discountAmount, afterDiscount, taxAmount, total: afterDiscount + taxAmount,
    grossSubtotal: rawSum, grossLineDiscounts: rawLineDisc, grossGlobalDiscount: globalDiscountAmount, grossDiscount: discountAmount,
  };
}
