// Extra company-detail lines on the quote header (settings → quotes → "פרטי החברה" → "שדות נוספים"), e.g. "מס׳ תיק ניכויים: 902353283".
// The list is branding.extraCompanyFields = [{ id, label, value }]; the server hands the public page the CURRENT list (live branding).
// Same logic as gmbt_frontend/src/utils/quoteCompanyFields.js (the editor / PDF side) - keep them in step.
const str = (v) => (v === undefined || v === null ? '' : String(v));

// What the customer sees: only the lines that were filled in (label optional - without it the value is printed alone).
export function getExtraCompanyFields(branding) {
  const list = branding && Array.isArray(branding.extraCompanyFields) ? branding.extraCompanyFields : [];
  return list
    .map((f, i) => (f && typeof f === 'object' ? { id: str(f.id).trim() || `f${i}`, label: str(f.label).trim(), value: str(f.value).trim() } : null))
    .filter((f) => f && f.value);
}

export const formatExtraCompanyField = (f) => (f.label ? `${f.label}: ${f.value}` : f.value);
