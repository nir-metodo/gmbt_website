'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { OTB_API } from '@/lib/oneTimeBroadcastPricing';

/*
 * WhatsApp template editor for the one-time broadcast wizard — the same layout as the message editor used when
 * planning bots in Gambot (header · body with formatting bar · variables · footer · buttons), with the Excel
 * columns as the variable list.
 *
 * value:  { header, body, buttons: [{ id, type: 'QUICK_REPLY' | 'URL' | 'PHONE_NUMBER', text, url, phone }] }
 * The body holds named tokens ({{ColumnName}}); the wizard converts them to {{1}}, {{2}}… on submit.
 */

const LIMITS = { body: 940, header: 60, button: 25, buttons: 5, quick: 3, url: 2, phone: 1 };
// Full emoji set with search (emoji-mart), loaded only when the picker is opened. It floats over the page, so the editor never grows.
// The library ships no Hebrew keywords, so search is by the English emoji name; the interface texts are Hebrew.
const EMOJI_HE = {
  search: 'חיפוש (באנגלית, למשל heart)', search_no_results_1: 'אופס!', search_no_results_2: 'לא נמצא אימוג׳י כזה', pick: 'בחרו אימוג׳י…', clear: 'נקה',
  categories: { search: 'תוצאות חיפוש', frequent: 'בשימוש תדיר', people: 'סמיילים ואנשים', nature: 'חיות וטבע', foods: 'אוכל ושתייה', activity: 'פעילויות', places: 'מקומות וטיולים', objects: 'חפצים', symbols: 'סמלים', flags: 'דגלים', custom: 'מותאם אישית' },
};
function EmojiPopover({ onPick, onClose }) {
  const wrap = useRef(null);
  const holder = useRef(null);
  const pick = useRef(onPick);
  pick.current = onPick;
  useEffect(() => {
    let alive = true;
    (async () => {
      const [em, data, en] = await Promise.all([import('emoji-mart'), import('@emoji-mart/data'), import('@emoji-mart/data/i18n/en.json')]);
      if (!alive || !holder.current) return;
      holder.current.innerHTML = '';
      const enData = en.default || en;
      // eslint-disable-next-line no-new
      new em.Picker({
        data: data.default || data,
        i18n: { ...enData, ...EMOJI_HE, categories: { ...(enData.categories || {}), ...EMOJI_HE.categories } },
        parent: holder.current,
        onEmojiSelect: (e) => pick.current(e.native),
        theme: 'light', set: 'native', previewPosition: 'none', skinTonePosition: 'search', navPosition: 'bottom',
        perLine: 8, emojiSize: 22, emojiButtonSize: 34, maxFrequentRows: 1, dynamicWidth: false, autoFocus: true,
      });
    })();
    const onDown = (e) => {
      if (wrap.current && wrap.current.contains(e.target)) return;
      if (e.target.closest && e.target.closest('[data-emoji-toggle]')) return; // the toggle button handles its own click
      onClose();
    };
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { alive = false; document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="otb-ime-emoji-pop" ref={wrap} dir="ltr">
      <div ref={holder}><div className="otb-ime-emoji-loading">טוענים אימוג׳י…</div></div>
    </div>
  );
}

const uid = () => `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const newButton = (type, text = '', autoReply = '') => ({ id: uid(), type, text, url: '', phone: '', autoReply });

const MEDIA_ICON = { IMAGE: '🖼️', VIDEO: '🎬', DOCUMENT: '📄' };
const fmtSize = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)}MB` : `${Math.max(1, Math.round((n || 0) / 1024))}KB`);

/** 'NONE' | 'TEXT' | 'MEDIA' — what the header picker shows for a spec. */
export const headerModeOf = (spec) => {
  const t = spec.headerType;
  if (t === 'TEXT') return 'TEXT';
  if (t === 'IMAGE' || t === 'VIDEO' || t === 'DOCUMENT' || t === 'MEDIA') return 'MEDIA';
  if (!t && (spec.header || '').trim()) return 'TEXT';
  return 'NONE';
};

// Strict link check (mirrors the server): http/https, no spaces / user-info / variables, and a real domain
// (≥2 labels of letters/digits/hyphen, letters-only TLD of 2+ chars). `new URL()` alone accepts "example.c", "www..com", ".com"…
const URL_LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
const URL_TLD = /^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/i;
export const isValidUrl = (raw) => {
  const s = String(raw || '').trim();
  if (!s || s.length > 1000 || /\s/.test(s) || s.includes('{{') || s.includes('\\')) return false;
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(s);
  if (!hasScheme && /^[a-z][a-z0-9+.-]*:/i.test(s) && !/^[^/?#]*:\d+(?:[/?#]|$)/.test(s)) return false; // mailto:, javascript:, https:/x
  const full = hasScheme ? s : `https://${s}`;
  const m = full.match(/^(https?):\/\/([^/?#]*)/i);
  if (!m || !m[2] || m[2].includes('@')) return false;
  try {
    const labels = new URL(full).hostname.split('.');
    return labels.length >= 2 && labels.every((l) => URL_LABEL.test(l)) && URL_TLD.test(labels[labels.length - 1]);
  } catch (_) { return false; }
};

// mirrors the server: Israeli numbers (03-…, 050-…, +972…) or an explicit foreign +<country code>…
export const isValidCallPhone = (raw) => {
  const s = String(raw || '').trim();
  let d = s.replace(/\D/g, '');
  if (s.startsWith('+') && !d.startsWith('972')) return d.length >= 8 && d.length <= 15 && d[0] !== '0';
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('9720')) d = `972${d.slice(4)}`;
  else if (d.startsWith('0')) d = `972${d.slice(1)}`;
  else if (!d.startsWith('972') && d.length >= 8 && d.length <= 9) d = `972${d}`;
  return /^972[1-9]\d{7,8}$/.test(d);
};

/**
 * Header + buttons problems for a spec: { header: msg|null, buttons: { [id]: { text?, url?, phone? } }, list: [messages…] }.
 * Used both for the inline errors in the editor and to block "continue to payment" until everything is filled in.
 */
export function specIssues(spec) {
  const out = { header: null, buttons: {}, list: [] };
  const mode = headerModeOf(spec);
  if (mode === 'TEXT' && !(spec.header || '').trim()) out.header = 'כתבו את טקסט הכותרת, או בחרו ״ללא כותרת״';
  if (mode === 'TEXT' && /[*_~`]/.test(spec.header || '')) out.header = 'הכותרת לא יכולה לכלול עיצוב (* _ ~)';
  if (mode === 'TEXT' && /\{\{/.test(spec.header || '')) out.header = 'הכותרת לא יכולה לכלול שדות אישיים';
  if (mode === 'MEDIA' && !spec.headerMedia) out.header = 'העלו קובץ לכותרת, או בחרו ״ללא כותרת״';
  if (out.header) out.list.push(out.header);
  (spec.buttons || []).forEach((b, i) => {
    const e = {};
    const n = i + 1;
    if (!(b.text || '').trim()) e.text = 'חובה למלא שם לכפתור';
    if (b.type === 'URL') {
      if (!(b.url || '').trim()) e.url = 'חובה למלא כתובת אתר';
      else if (!isValidUrl(b.url)) e.url = 'כתובת האתר אינה תקינה (למשל https://example.co.il)';
    }
    if (b.type === 'PHONE_NUMBER') {
      if (!(b.phone || '').trim()) e.phone = 'חובה למלא מספר טלפון';
      else if (!isValidCallPhone(b.phone)) e.phone = 'מספר הטלפון אינו תקין (למשל 03-1234567 או 050-1234567)';
    }
    if (b.type === 'QUICK_REPLY' && !(b.autoReply || '').trim()) e.reply = 'חובה לכתוב את התגובה האוטומטית שתישלח כשלוחצים על הכפתור';
    if (Object.keys(e).length) {
      out.buttons[b.id] = e;
      const what = b.type === 'URL' ? 'קישור' : b.type === 'PHONE_NUMBER' ? 'חיוג' : 'תשובה מהירה';
      out.list.push(`כפתור ${n} (${what}): ${e.text || e.url || e.phone || e.reply}`);
    }
  });
  return out;
}

export default function TemplateEditor({ columns, value, onChange, fallbacks, onFallbacksChange, footer, sentByPrefix, businessName, onBusinessNameChange, businessNameMax }) {
  const taRef = useRef(null);
  const [varsOpen, setVarsOpen] = useState(false);
  const [varQuery, setVarQuery] = useState('');
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState('');

  const set = (patch) => onChange({ ...value, ...patch });
  const body = value.body || '';
  const buttons = value.buttons || [];
  const headerMode = headerModeOf(value);
  const issues = useMemo(() => specIssues(value), [value]);

  const setHeaderMode = (k) => {
    setUploadErr('');
    if (k === 'NONE') set({ headerType: 'NONE' });
    else if (k === 'TEXT') set({ headerType: 'TEXT' });
    else set({ headerType: value.headerMedia ? value.headerMedia.format : 'MEDIA' });
  };

  const uploadHeader = async (file) => {
    if (!file) return;
    setUploadErr('');
    if (file.size > 16 * 1048576) { setUploadErr('הקובץ גדול מדי (תמונה עד 5MB, וידאו עד 16MB, מסמך עד 10MB)'); return; }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('File', file);
      const res = await fetch(`${OTB_API}/UploadMedia`, { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!data || data.success === false) throw new Error((data && data.error) || 'העלאת הקובץ נכשלה');
      set({
        headerType: data.format,
        headerMedia: { url: data.url, mime: data.mime, name: data.name || file.name, size: data.size, format: data.format, localUrl: URL.createObjectURL(file) },
      });
    } catch (e) {
      setUploadErr(e.message || 'העלאת הקובץ נכשלה');
    } finally {
      setUploading(false);
    }
  };

  // ── body editing around the caret ──
  const editBody = (fn) => {
    const ta = taRef.current;
    const cur = body;
    const s = ta && typeof ta.selectionStart === 'number' ? ta.selectionStart : cur.length;
    const e = ta && typeof ta.selectionEnd === 'number' ? ta.selectionEnd : s;
    const r = fn(cur, s, e);
    set({ body: r.text });
    setTimeout(() => { if (ta) { ta.focus(); ta.setSelectionRange(r.a, r.b); } }, 0);
  };
  const insertAtCaret = (str) => editBody((t, s, e) => ({ text: t.slice(0, s) + str + t.slice(e), a: s + str.length, b: s + str.length }));
  // WhatsApp formatting: whitespace stays OUTSIDE the markers (`*word*`, not `* word *`)
  const wrapSel = (open, close) => editBody((t, s, e) => {
    const sel = t.slice(s, e);
    const lead = (sel.match(/^\s*/) || [''])[0];
    const trail = (sel.match(/\s*$/) || [''])[0];
    const core = sel.slice(lead.length, sel.length - trail.length);
    const wrapped = core ? lead + open + core + close + trail : open + close;
    const a = core ? s + lead.length + open.length : s + open.length;
    return { text: t.slice(0, s) + wrapped + t.slice(e), a, b: core ? a + core.length : a };
  });
  const insertColumn = (name) => { insertAtCaret(`{{${name}}}`); setVarsOpen(false); setVarQuery(''); };

  const bodyVars = useMemo(() => [...body.matchAll(/\{\{([^{}]+)\}\}/g)].map((m) => m[1].trim()), [body]);
  const usedColumns = useMemo(() => Array.from(new Set(bodyVars.filter((v) => columns.includes(v)))), [bodyVars, columns]);
  const shownColumns = columns.filter((c) => !varQuery.trim() || c.toLowerCase().includes(varQuery.trim().toLowerCase()));

  const warns = (() => {
    const t = body.trim();
    const w = [];
    if (!t) return w;
    if (/^\{\{[^{}]*\}\}/.test(t)) w.push('Meta: ההודעה לא יכולה להתחיל בשדה אישי');
    if (/\{\{[^{}]*\}\}$/.test(t)) w.push('Meta: ההודעה לא יכולה להסתיים בשדה אישי');
    if (/\{\{[^{}]*\}\}\s*\{\{[^{}]*\}\}/.test(t)) w.push('Meta: אסור שני שדות אישיים רצופים בלי טקסט ביניהם');
    const unknown = bodyVars.filter((v) => !columns.includes(v));
    if (unknown.length) w.push(`השדה {{${unknown[0]}}} לא תואם לאף עמודה באקסל — הוסיפו אותו מהרשימה`);
    return w;
  })();

  // ── buttons ──
  const count = (type) => buttons.filter((b) => b.type === type).length;
  const full = buttons.length >= LIMITS.buttons;
  const addBtn = (type) => { if (!full) set({ buttons: [...buttons, newButton(type)] }); };
  const setBtn = (i, patch) => set({ buttons: buttons.map((b, bi) => (bi === i ? { ...b, ...patch } : b)) });
  const delBtn = (i) => set({ buttons: buttons.filter((_, bi) => bi !== i) });
  const canAdd = (type) => !full && count(type) < (type === 'QUICK_REPLY' ? LIMITS.quick : type === 'URL' ? LIMITS.url : LIMITS.phone);

  const bad = (id, k) => !!(issues.buttons[id] && issues.buttons[id][k]);
  const btnErr = (b) => (issues.buttons[b.id] && (issues.buttons[b.id].text || issues.buttons[b.id].url || issues.buttons[b.id].phone || issues.buttons[b.id].reply)) || '';

  // Editing only - the phone preview lives next to this form (PhonePreview) and updates as you type.
  return (
    <div className="otb-ime">
      <div className="otb-ime-f">
        <span>כותרת <em>(לא חובה)</em></span>
        <div className="otb-ime-seg" role="tablist">
          {[['NONE', 'ללא'], ['TEXT', 'טקסט'], ['MEDIA', 'תמונה / וידאו / מסמך']].map(([k, label]) => (
            <button key={k} type="button" role="tab" aria-selected={headerMode === k} className={headerMode === k ? 'on' : ''} onClick={() => setHeaderMode(k)}>{label}</button>
          ))}
        </div>
        {headerMode === 'TEXT' && (
          <>
            <input
              className="otb-ime-input otb-ime-header"
              value={value.header || ''}
              maxLength={LIMITS.header}
              placeholder="טקסט הכותרת (ללא שדות אישיים)"
              onChange={(e) => set({ header: e.target.value })}
            />
            <em className="otb-ime-count-inline">{(value.header || '').length}/{LIMITS.header}</em>
          </>
        )}
        {headerMode === 'MEDIA' && (
          <div className="otb-ime-media">
            {value.headerMedia ? (
              <div className="otb-ime-file">
                <span className="otb-ime-file-ico">{MEDIA_ICON[value.headerMedia.format] || '📎'}</span>
                <span className="otb-ime-file-name" dir="ltr">{value.headerMedia.name}</span>
                <span className="otb-ime-file-size">{fmtSize(value.headerMedia.size)}</span>
                <button type="button" className="otb-ime-x" onClick={() => set({ headerMedia: null, headerType: 'MEDIA' })} title="הסר קובץ">✕</button>
              </div>
            ) : (
              <label className={'otb-ime-drop' + (uploading ? ' busy' : '')}>
                <input type="file" accept=".jpg,.jpeg,.png,.mp4,.pdf,image/jpeg,image/png,video/mp4,application/pdf" disabled={uploading} onChange={(e) => { uploadHeader(e.target.files[0]); e.target.value = ''; }} />
                {uploading ? 'מעלה…' : '⬆ בחרו קובץ: תמונה JPG/PNG (עד 5MB) · וידאו MP4 (עד 16MB) · מסמך PDF (עד 10MB)'}
              </label>
            )}
            {uploadErr && <div className="otb-ime-err">{uploadErr}</div>}
          </div>
        )}
        {issues.header && <div className="otb-ime-err">{issues.header}</div>}
      </div>

      {sentByPrefix && onBusinessNameChange && (
        <label className="otb-ime-f">
          <span>שם העסק <em>(מופיע בתחתית ההודעה: ״{sentByPrefix.trim()} …״ · עד {businessNameMax || 50} תווים)</em></span>
          <input
            className="otb-ime-input"
            value={businessName || ''}
            maxLength={businessNameMax || 50}
            placeholder="שם העסק שלכם"
            onChange={(e) => onBusinessNameChange(e.target.value)}
          />
        </label>
      )}

      <div className="otb-ime-f" style={{ position: 'relative' }}>
        <span>ההודעה</span>
        <div className="otb-ime-bodybox">
          <textarea
            ref={taRef}
            className="otb-ime-body"
            value={body}
            rows={Math.min(10, Math.max(6, body.split('\n').length + Math.floor(body.length / 40)))}
            maxLength={LIMITS.body}
            placeholder={`שלום {{${columns[0] || 'שם'}}},\nרצינו לעדכן אתכם על…`}
            onChange={(e) => set({ body: e.target.value })}
          />
          <div className="otb-ime-bar">
            <button type="button" className={'otb-ime-varbtn' + (varsOpen ? ' on' : '')} onMouseDown={(e) => e.preventDefault()} onClick={() => setVarsOpen((v) => !v)}>
              {'{{ }}'} הוסף שדה מהאקסל
            </button>
            <div className="otb-ime-fmt">
              <button type="button" data-emoji-toggle onMouseDown={(e) => e.preventDefault()} onClick={() => setEmojiOpen((v) => !v)} title="אימוג׳י">😀</button>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => wrapSel('*', '*')} title="מודגש"><b>B</b></button>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => wrapSel('_', '_')} title="נטוי"><i>I</i></button>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => wrapSel('~', '~')} title="קו חוצה"><s>abc</s></button>
            </div>
            {body.length >= LIMITS.body - 200 && (
              <span className={'otb-ime-count' + (body.length >= LIMITS.body ? ' full' : '')}>{LIMITS.body - body.length} תווים נותרו</span>
            )}
          </div>
        </div>
        {emojiOpen && <EmojiPopover onPick={insertAtCaret} onClose={() => setEmojiOpen(false)} />}
      </div>

      {varsOpen && (
        <div className="otb-ime-vars">
          <input className="otb-ime-input" autoFocus value={varQuery} placeholder="חפשו עמודה…" onChange={(e) => setVarQuery(e.target.value)} />
          <div className="otb-ime-vars-list">
            {shownColumns.length === 0 && <div className="otb-ime-vars-empty">אין עמודות מתאימות</div>}
            {shownColumns.map((c) => (
              <div key={c} className="otb-ime-var" onClick={() => insertColumn(c)} title={`{{${c}}}`}>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {warns.length > 0 && <div className="otb-ime-warn">{warns.map((w) => <div key={w}>⚠️ {w}</div>)}</div>}

      {usedColumns.length > 0 && (
        <div className="otb-ime-fallbacks">
          <span>ואם בתא באקסל אין ערך — מה לכתוב במקום?</span>
          {usedColumns.map((c) => (
            <label key={c} className="otb-ime-fb">
              <b>{c}</b>
              <input
                className="otb-ime-input"
                type="text"
                maxLength={60}
                placeholder="למשל: לקוח/ה יקר/ה"
                value={fallbacks[c] || ''}
                onChange={(e) => onFallbacksChange({ ...fallbacks, [c]: e.target.value })}
              />
            </label>
          ))}
        </div>
      )}

      <div className="otb-ime-f">
        <span>כפתורים <em>(לא חובה)</em></span>
        {buttons.map((b, i) => (
          <div className="otb-ime-btnbox" key={b.id}>
            <div className="otb-ime-row">
              <span className="otb-ph-btnico">{b.type === 'URL' ? '🔗' : b.type === 'PHONE_NUMBER' ? '📞' : '↩'}</span>
              <input
                className={'otb-ime-input otb-ime-btn' + (bad(b.id, 'text') ? ' bad' : '')}
                value={b.text}
                maxLength={LIMITS.button}
                placeholder="טקסט הכפתור"
                onChange={(e) => setBtn(i, { text: e.target.value })}
              />
              <button type="button" className="otb-ime-x" onClick={() => delBtn(i)} title="הסר כפתור">✕</button>
            </div>
            {b.type === 'URL' && (
              <input className={'otb-ime-input' + (bad(b.id, 'url') ? ' bad' : '')} dir="ltr" type="url" value={b.url} placeholder="https://example.co.il/offer" onChange={(e) => setBtn(i, { url: e.target.value })} />
            )}
            {b.type === 'PHONE_NUMBER' && (
              <input className={'otb-ime-input' + (bad(b.id, 'phone') ? ' bad' : '')} dir="ltr" type="tel" value={b.phone} placeholder="03-1234567" onChange={(e) => setBtn(i, { phone: e.target.value })} />
            )}
            {b.type === 'QUICK_REPLY' && (
              <textarea
                className={'otb-ime-input otb-ime-reply' + (bad(b.id, 'reply') ? ' bad' : '')}
                rows={2}
                maxLength={1000}
                value={b.autoReply || ''}
                placeholder="מה נשלח ללקוח כשילחץ על הכפתור? למשל: תודה! נחזור אליך בהקדם 🙏"
                onChange={(e) => setBtn(i, { autoReply: e.target.value })}
              />
            )}
            {btnErr(b) && <div className="otb-ime-err">{btnErr(b)}</div>}
          </div>
        ))}
        <div className="otb-ime-tools">
          <button type="button" onClick={() => addBtn('URL')} disabled={!canAdd('URL')}>＋ 🔗 קישור</button>
          <button type="button" onClick={() => addBtn('PHONE_NUMBER')} disabled={!canAdd('PHONE_NUMBER')}>＋ 📞 חיוג</button>
          <button type="button" onClick={() => addBtn('QUICK_REPLY')} disabled={!canAdd('QUICK_REPLY')}>＋ ↩ תשובה מהירה</button>
        </div>
      </div>
    </div>
  );
}
