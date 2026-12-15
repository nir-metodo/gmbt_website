'use client';
import React, { useEffect, useRef, useState } from 'react';
import { OTB_API } from '@/lib/oneTimeBroadcastPricing';

// Live check shown under the phone preview (same idea as the template meter in the personal area):
// it reads the CONTENT the way Meta does and shows the chance the message is approved as a service message vs marketing,
// what pushes it to marketing, what that means for delivery, and a one-click AI rewrite ("make it a service message").
// Everything here is an estimate - Meta decides. The rewrite only SUGGESTS; the customer applies it (and can undo).
const MIN_CHARS = 15;
const DEBOUNCE_MS = 2200;
const GREEN = '#16a34a';
const AMBER = '#f59e0b';

async function post(path, payload) {
  const res = await fetch(`${OTB_API}/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const data = await res.json().catch(() => ({}));
  // only an explicit success counts: a missing/old endpoint answers with some other JSON and must NOT be read as "0% service"
  if (!res.ok || !data || data.success !== true) throw new Error((data && data.error) || 'לא הצלחנו כרגע — נסו שוב');
  return data;
}

export default function MessageTypeCheck({ spec, onApply, rewriteSignal = 0, onStatus }) {
  const body = (spec.body || '').trim();
  const payload = {
    body,
    header: spec.header || '',
    buttons: (spec.buttons || []).map((b) => ({ type: b.type, text: b.text })),
  };
  const key = JSON.stringify(payload);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState('');
  const [open, setOpen] = useState(false); // collapsed by default: only the bar + verdict; the explanation opens on demand
  const lastKey = useRef('');
  const reqId = useRef(0);

  // rewrite
  const [rewriting, setRewriting] = useState(false);
  const [rwErr, setRwErr] = useState('');
  const [suggestion, setSuggestion] = useState(null);
  const [backup, setBackup] = useState(null);

  useEffect(() => {
    if (body.length < MIN_CHARS) { setResult(null); setLoading(false); setFailed(''); lastKey.current = ''; return undefined; }
    if (key === lastKey.current) return undefined;
    const t = setTimeout(async () => {
      const id = ++reqId.current;
      setLoading(true); setFailed('');
      try {
        const data = await post('AnalyzeCategory', payload);
        if (id !== reqId.current) return;
        lastKey.current = key;
        setResult(data);
      } catch (e) {
        if (id === reqId.current) setFailed(e.message || 'לא הצלחנו לבדוק כרגע');
      } finally {
        if (id === reqId.current) setLoading(false);
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const rewrite = async () => {
    setRewriting(true); setRwErr(''); setSuggestion(null);
    try { setSuggestion(await post('MakeService', payload)); }
    catch (e) { setRwErr(e.message || 'לא הצלחנו לשכתב כרגע — נסו שוב'); }
    finally { setRewriting(false); }
  };
  // the wizard's "make it a service message" button (shown when the server holds a marketing-looking text) asks for the same rewrite
  useEffect(() => { if (rewriteSignal > 0 && body.length >= 5) rewrite(); }, [rewriteSignal]); // eslint-disable-line react-hooks/exhaustive-deps
  const apply = () => {
    if (!suggestion) return;
    setBackup(spec);
    const labels = Array.isArray(suggestion.buttonLabels) ? suggestion.buttonLabels : null;
    onApply({ ...spec, body: suggestion.body, buttons: (spec.buttons || []).map((b, i) => (labels && labels[i] ? { ...b, text: labels[i] } : b)) });
    setSuggestion(null);
  };
  const undo = () => { if (backup) onApply(backup); setBackup(null); };

  const score = result ? Math.max(0, Math.min(100, Number(result.utilityScore) || 0)) : 0;
  const stale = !!result && key !== lastKey.current;
  // Tell the wizard what the check says about the CURRENT text, so "continue to payment" can be locked while it reads as marketing.
  // score = last known verdict (kept while a re-check runs); pending = a verdict for the current text is not in yet.
  // A failed check (network / old endpoint) is not "pending": the server gate still stops a marketing text at the next step.
  const checkPending = body.length >= MIN_CHARS && !failed && (!result || stale || loading);
  useEffect(() => {
    if (typeof onStatus === 'function') onStatus({ score: result ? score : null, pending: checkPending });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, score, checkPending]);
  const level = score >= 70 ? 'service' : score >= 40 ? 'mid' : 'marketing';
  const title = { service: '✅ נוטה לשירות — אפשר להמשיך', mid: '⚠️ גבולי — צריך ניסוח שירותי כדי להמשיך', marketing: '📢 נוטה לשיווק — לא ניתן להמשיך כך' }[level];
  // what the classification means in practice: reach among recipients who have WhatsApp
  const reach = level === 'service'
    ? { pct: 'כמעט 100%', color: '#15803d', text: 'הודעת שירות מגיעה כמעט לכל הנמענים שיש להם וואטסאפ.' }
    : level === 'mid'
      ? { pct: '50%–100%', color: '#b45309', text: 'אם Meta תסווג כשיווק — חלק מהנמענים שיש להם וואטסאפ לא יקבלו (בדיוורים שיווקיים גדולים נמדדו אצלנו 20%–65% שלא קיבלו); אם כשירות — כמעט כולם. הנמענים שלא קיבלו בוואטסאפ יקבלו את ה-SMS הגיבוי.' }
      : { pct: '35%–90%', color: '#b45309', text: 'בהודעת שיווק Meta מגבילה כמה הודעות שיווק נמען מקבל (מכל העסקים). בדיוורים שיווקיים גדולים נמדדו אצלנו 20%–65% מהנמענים שלא קיבלו, ובחלק מהמקרים יותר ממחצית. הנמענים שלא קיבלו בוואטסאפ יקבלו את ה-SMS הגיבוי, אבל כשלונות מעלים גם הסרות מהרשימה — לכן מומלץ לנסח כהודעת שירות.' };
  const delivery = reach.text;

  const card = { margin: '12px 0 0', padding: '10px 12px', borderRadius: 12, border: '1px solid #bae6fd', background: '#f0f9ff', textAlign: 'start', opacity: stale || loading ? 0.75 : 1 };
  const btn = { cursor: 'pointer', font: 'inherit', fontSize: 14, fontWeight: 700, borderRadius: 10, padding: '8px 14px' };
  const linkBtn = { background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit', fontSize: 12.5, fontWeight: 700, color: '#0369a1' };
  const hint = { fontSize: 12.5, color: '#64748b', marginTop: 6 };

  return (
    <div style={card}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <b style={{ flex: 1, fontSize: 14 }}>🎯 איך Meta תסווג את ההודעה?</b>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} style={linkBtn}>{open ? 'הסתר ▴' : 'הסבר ▾'}</button>
      </div>

      {body.length < MIN_CHARS && <div style={hint}>כתבו את ההודעה — ואז נבדוק אם היא תאושר כשירות או כשיווק.</div>}
      {body.length >= MIN_CHARS && !result && loading && <div style={hint}>בודקים את ההודעה…</div>}
      {body.length >= MIN_CHARS && !result && !loading && !failed && <div style={hint}>הבדיקה תתחיל כשתסיימו להקליד…</div>}
      {failed && <div style={{ ...hint, color: '#b45309' }}>{failed}</div>}

      {result && (
        <>
          <div style={{ display: 'flex', height: 26, borderRadius: 8, overflow: 'hidden', marginTop: 8, background: '#e2e8f0' }} role="img" aria-label={`שירות ${score}%, שיווק ${100 - score}%`} dir="rtl">
            <div style={{ width: `${score}%`, background: GREEN, color: '#fff', fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', minWidth: score > 0 ? 8 : 0 }}>{score >= 22 ? `שירות ${score}%` : ''}</div>
            <div style={{ width: `${100 - score}%`, background: AMBER, color: '#fff', fontSize: 12.5, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', minWidth: score < 100 ? 8 : 0 }}>{100 - score >= 22 ? `שיווק ${100 - score}%` : ''}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
            <span style={{ flex: 1, fontWeight: 700, fontSize: 13.5 }}>{title}</span>
            {level !== 'service' && !suggestion && (
              <button type="button" disabled={rewriting} onClick={rewrite} style={{ ...linkBtn, opacity: rewriting ? 0.6 : 1 }}>{rewriting ? 'משכתבים…' : '✨ הפוך להודעת שירות'}</button>
            )}
          </div>
          <div style={{ marginTop: 8, padding: '7px 10px', borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span>📬 סיכוי מסירה בוואטסאפ</span>
            <b style={{ color: reach.color, fontSize: 15 }}>{reach.pct}</b>
            <span style={{ color: '#64748b', fontSize: 12 }}>מהנמענים שיש להם וואטסאפ</span>
          </div>
        </>
      )}

      {open && (
        <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid #bae6fd', fontSize: 13, color: '#334155', lineHeight: 1.55 }}>
          {result && result.summary ? <div style={{ marginBottom: 6 }}>{result.summary}</div> : null}
          {result && <div style={{ color: level === 'service' ? '#14532d' : '#92400e', marginBottom: 6 }}>{delivery}</div>}
          {result && Array.isArray(result.issues) && result.issues.length > 0 && level !== 'service' && (
            <>
              <b>מה מקרב את ההודעה לשיווק:</b>
              <ul style={{ margin: '4px 0 6px', paddingInlineStart: 20, color: '#475569' }}>
                {result.issues.slice(0, 5).map((it, i) => (
                  <li key={i}>{it.quote ? <b>״{it.quote}״ — </b> : null}{it.why}</li>
                ))}
              </ul>
            </>
          )}
          <div style={{ color: '#475569' }}>
            Meta קובעת אם ההודעה היא <b>שירות</b> (עדכון, תזכורת, פרטי אירוע או אישור שקשורים לנמען) או <b>שיווק</b> (מבצע, קידום, הזמנה משכנעת) לפי <b>התוכן</b>, לא לפי בחירה בטופס.
            בדיוור חד פעמי אפשר לשלוח הודעות שירות בלבד, ולכן כדי להמשיך ההודעה צריכה להיות מסומנת ״נוטה לשירות״. הציון הוא הערכה בלבד — Meta מחליטה בסוף.
          </div>
          {body.length >= MIN_CHARS && level === 'service' && !suggestion && (
            <div style={{ marginTop: 6 }}>
              <button type="button" disabled={rewriting} onClick={rewrite} style={linkBtn}>{rewriting ? 'משכתבים…' : '✨ שכתוב מחדש כהודעת שירות'}</button>
            </div>
          )}
        </div>
      )}

      {rwErr && <div className="otb-error" role="alert" style={{ marginTop: 8 }}>{rwErr}</div>}

      {suggestion && (
        <div style={{ marginTop: 10, background: '#fff', border: '1px solid #bbf7d0', borderRadius: 10, padding: '10px 12px' }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>✨ הצעה לניסוח כהודעת שירות</div>
          <div style={{ whiteSpace: 'pre-wrap', background: '#f0fdf4', borderRadius: 8, padding: '8px 10px', fontSize: 14 }} dir="auto">{suggestion.body}</div>
          {Array.isArray(suggestion.buttonLabels) && suggestion.buttonLabels.length > 0 && (
            <div style={{ fontSize: 13, marginTop: 6 }}>כפתורים: {suggestion.buttonLabels.join(' · ')}</div>
          )}
          {Array.isArray(suggestion.changes) && suggestion.changes.length > 0 && (
            <ul style={{ margin: '8px 0 0', paddingInlineStart: 20, fontSize: 13, color: '#475569' }}>
              {suggestion.changes.map((c, i) => <li key={i}>{String(c)}</li>)}
            </ul>
          )}
          {suggestion.note ? <div style={{ fontSize: 13, color: '#92400e', marginTop: 6 }}>{suggestion.note}</div> : null}
          {suggestion.meetsGate === true && Number.isFinite(Number(suggestion.utilityScore)) && (
            <div style={{ fontSize: 13, color: '#15803d', marginTop: 6 }}>✅ אחרי השכתוב: {suggestion.utilityScore}% סיכוי לשירות — אפשר להמשיך.</div>
          )}
          {suggestion.meetsGate === false && (
            <div style={{ fontSize: 13, color: '#b91c1c', marginTop: 6 }}>
              ⚠️ גם אחרי השכתוב ההודעה עדיין נראית שיווקית{Number.isFinite(Number(suggestion.utilityScore)) ? ` (${suggestion.utilityScore}% סיכוי לשירות)` : ''}, ובדיוור חד פעמי אי אפשר להמשיך איתה.
              הודעת שירות היא הודעה על משהו שהנמען כבר עשה — למשל אישור הגעה שהתקבל, תזכורת למי שאישר או פרטי אירוע למי שנרשם: תאריך, שעה, מקום וקישור, בלי הזמנה ובלי בקשה לאשר הגעה.
              {Array.isArray(suggestion.issues) && suggestion.issues.length > 0 && (
                <ul style={{ margin: '4px 0 0', paddingInlineStart: 20, color: '#475569' }}>
                  {suggestion.issues.slice(0, 4).map((it, i) => (
                    <li key={i}>{it.quote ? <b>״{it.quote}״ — </b> : null}{it.why}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button type="button" onClick={apply} style={{ ...btn, background: '#16a34a', color: '#fff', border: 'none' }}>✓ החל על ההודעה</button>
            <button type="button" onClick={() => setSuggestion(null)} style={{ ...btn, background: '#fff', color: '#334155', border: '1px solid #cbd5e1' }}>ביטול</button>
          </div>
        </div>
      )}

      {backup && !suggestion && (
        <div style={{ marginTop: 8, fontSize: 13 }}>
          ✅ הנוסח הוחל והבדיקה רצה מחדש. <button type="button" onClick={undo} style={{ ...linkBtn, fontWeight: 400, textDecoration: 'underline', fontSize: 13 }}>↩ החזר את הנוסח המקורי</button>
        </div>
      )}
    </div>
  );
}
