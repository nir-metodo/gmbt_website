'use client';
import React, { useRef, useState } from 'react';

// "SMS fallback" editor: the text that goes by SMS to everyone the WhatsApp message does not reach.
// It matters most when Meta classifies the message as MARKETING: Meta caps how many marketing messages one person may receive
// (from every business together), so a real part of such a list is not delivered on WhatsApp and gets the SMS instead.

const MARKETING_RX = /מבצע|הנחה|%|קופון|הטבה|במחיר|₪|חינם|הצעה|הצעת|לרכישה|רכשו|קנו|הזמינו עכשיו|מוגבל|בלעדי|\bsale\b|discount|\boffer\b|coupon|\bfree\b|promo|limited time|% off|buy now/i;

/** True when the text reads like promotion - Meta will most likely approve it as MARKETING, not as a service message. */
export function looksMarketing(text) {
  return MARKETING_RX.test(text || '');
}

// WhatsApp formatting marks mean nothing in an SMS (the server strips them too) - never touch links or {{fields}}
function stripFormatting(s) {
  return String(s || '')
    .split(/(https?:\/\/\S+|\{\{[^{}]*\}\})/)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(/[*~`_]/g, '')))
    .join('');
}

/** The automatic SMS: the WhatsApp message (with its "sent by" line) + its link and call buttons - what the server builds when the customer does not edit it. */
export function buildDefaultSms({ sentBy, body, buttons }) {
  const lines = (buttons || [])
    .filter((b) => (b.text || '').trim())
    .map((b) => {
      if (b.type === 'URL' && (b.url || '').trim()) return `${b.text.trim()}: ${b.url.trim()}`;
      if (b.type === 'PHONE_NUMBER' && (b.phone || '').trim()) return `${b.text.trim()}: ${b.phone.trim()}`;
      return null;
    })
    .filter(Boolean);
  const text = [sentBy, '', body || ''].join('\n') + (lines.length ? `\n\n${lines.join('\n')}` : '');
  return stripFormatting(text).trim();
}

/** "שלום {{שם}}" → "שלום {{1}}" using the numbering of the WhatsApp body (first number of the column). */
export function smsToNumbered(sms, varColumns) {
  let bad = null;
  const out = String(sms || '').replace(/\{\{\s*([^{}]+?)\s*\}\}/g, (m, name) => {
    const i = varColumns.indexOf(name);
    if (i < 0) { if (!bad) bad = name; return m; }
    return `{{${i + 1}}}`;
  });
  if (bad) return { error: `ב-SMS: השדה {{${bad}}} לא קיים בהודעת הוואטסאפ — הוסיפו אותו קודם לגוף ההודעה, או הסירו אותו מה-SMS` };
  return { out };
}

/** SMS parts: Hebrew / emoji texts (UCS-2) fit 70 characters in one part, 67 per part when joined; plain Latin 160 / 153. */
export function smsSegments(text) {
  const len = String(text || '').length;
  if (!len) return 0;
  const unicode = /[^\u0000-\u007f]/.test(text);
  if (unicode) return len <= 70 ? 1 : Math.ceil(len / 67);
  return len <= 160 ? 1 : Math.ceil(len / 153);
}

export default function SmsFallbackEditor({ value, onChange, isCustom, onReset, fields, marketing, error, hint }) {
  const taRef = useRef(null);
  const len = (value || '').length;
  const parts = smsSegments(value);

  const insert = (token) => {
    const ta = taRef.current;
    const cur = value || '';
    const s = ta && typeof ta.selectionStart === 'number' ? ta.selectionStart : cur.length;
    const e = ta && typeof ta.selectionEnd === 'number' ? ta.selectionEnd : s;
    onChange(cur.slice(0, s) + token + cur.slice(e));
    setTimeout(() => { if (ta) { ta.focus(); ta.setSelectionRange(s + token.length, s + token.length); } }, 0);
  };

  const [open, setOpen] = useState(false);
  const isOpen = open || !!error; // a problem in the SMS always opens it so it is not missed
  const accent = marketing ? '#b45309' : '#64748b';
  return (
    <details
      open={isOpen}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      style={{ margin: '14px 0', borderRadius: 10, border: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'start' }}
    >
      <summary style={{ cursor: 'pointer', padding: '10px 14px', fontSize: 14, color: '#334155' }}>
        <b>📩 הודעת SMS גיבוי</b>
        <span style={{ color: accent, marginInlineStart: 8 }}>
          {marketing ? '· ההודעה נראית שיווקית — כדאי לעבור על ה-SMS' : '· נשלחת אוטומטית למי שלא קיבל בוואטסאפ'}
        </span>
        <span style={{ color: '#64748b', marginInlineStart: 8, fontSize: 13 }}>{isCustom ? '(נוסח מותאם)' : '(לחצו לצפייה ועריכה)'}</span>
      </summary>
      <div style={{ padding: '0 14px 14px' }}>
      <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.55, marginBottom: 8 }}>
        {marketing
          ? 'Meta כנראה תסווג את ההודעה כשיווקית ומגבילה כמה הודעות שיווק אדם מקבל בוואטסאפ, ולכן חלק מהרשימה עלול לקבל רק את ה-SMS. כתבו אותו בקפידה.'
          : 'מי שההודעה לא נמסרה אליו בוואטסאפ מקבל אותה ב-SMS.'}
      </div>

      <textarea
        ref={taRef}
        className="otb-textarea"
        rows={Math.min(10, Math.max(5, (value || '').split('\n').length + Math.floor(len / 45)))}
        maxLength={1000}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', boxSizing: 'border-box' }}
        aria-label="נוסח ה-SMS"
      />

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginTop: 6, fontSize: 13 }}>
        {fields && fields.length > 0 && (
          <select
            value=""
            onChange={(e) => { if (e.target.value) insert(e.target.value); }}
            style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #cbd5e1' }}
            aria-label="הוספת שדה אישי ל-SMS"
          >
            <option value="">{'{{ }}'} הוסף שדה אישי…</option>
            {fields.map((f) => <option key={f.token} value={f.token}>{f.label}</option>)}
          </select>
        )}
        {isCustom && <button type="button" className="otb-btn" style={{ padding: '3px 10px', fontSize: 13 }} onClick={onReset}>↺ חזרה לנוסח האוטומטי</button>}
        <span style={{ color: len > 900 ? '#dc2626' : '#64748b' }}>{len} תווים · כ־{parts} הודעות SMS</span>
        <span style={{ color: '#64748b' }}>{isCustom ? '✏️ נוסח מותאם אישית' : '⚙️ נוסח אוטומטי (מהודעת הוואטסאפ) — אפשר לערוך'}</span>
      </div>

      <div style={{ fontSize: 12, color: '#64748b', marginTop: 6 }}>
        כדאי: משפט קצר וברור, קישור ללחיצה (או מספר לחיוג), ושם העסק. SMS לא תומך בכפתורים או בעיצוב, והשורה ״נשלח על ידי גמבוט עבור…״ תתווסף אם תמחקו אותה.
        {hint ? ` ${hint}` : ''}
      </div>

      {error && <div className="otb-error" role="alert" style={{ marginTop: 8 }}>{error}</div>}

      </div>
    </details>
  );
}
