'use client';
// The international order form of the one-time broadcast: the same server API as the Israeli wizard, with currency "USD".
import { useEffect, useMemo, useState } from 'react';
import { OTB_API } from '@/lib/oneTimeBroadcastPricing';
import { BROADCAST_CONTENT } from '@/lib/intlBroadcast/content';
import { BROADCAST_GUIDES, GUIDE_SLUGS } from '@/lib/intlBroadcast/guides';

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
const COUNTRIES = { en: 'US', es: 'MX', pt: 'BR', ar: 'SA' };
const LS_KEY = 'otb_intl_order';
const MAX_BUTTONS = { URL: 2, PHONE_NUMBER: 1, QUICK_REPLY: 3 };
const FIELD_RX = /\{([^{}]+)\}/g;
const NAME_RX = /name|nombre|nome|الاسم/i;

// the message as it will look in WhatsApp
function Preview({ business, header, media, text, footer, buttons }) {
  return (
    <div dir="auto" style={{ background: '#e5ddd5', borderRadius: 24, padding: 14, maxWidth: 340, width: '100%', margin: '0 auto' }}>
      <div style={{ background: '#075E54', color: '#fff', borderRadius: 10, padding: '8px 12px', fontWeight: 700, marginBottom: 10 }}>{business}</div>
      <div style={{ background: '#fff', borderRadius: 10, padding: 10, overflowWrap: 'anywhere' }}>
        {media && media.format === 'IMAGE' && <img src={media.url} alt="" style={{ width: '100%', borderRadius: 8 }} />}
        {media && media.format !== 'IMAGE' && <div style={{ background: '#f1f5f9', borderRadius: 8, padding: 16 }}>{media.format === 'VIDEO' ? '▶' : '📄'} {media.name}</div>}
        {header && <div style={{ fontWeight: 700 }} dir="auto">{header}</div>}
        <div style={{ whiteSpace: 'pre-wrap' }} dir="auto">{text}</div>
        <div style={{ color: '#64748b', fontSize: 12, marginTop: 6 }} dir="ltr">{footer}</div>
      </div>
      {buttons.map((b) => <div key={b.text} style={{ background: '#fff', borderRadius: 10, marginTop: 4, padding: 8, textAlign: 'center', color: '#0284c7' }}>{b.text}</div>)}
    </div>
  );
}

async function api(path, body) {
  const res = await fetch(`${OTB_API}/${path}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined);
  const data = await res.json().catch(() => ({}));
  if (!data || data.success === false) {
    const err = new Error((data && data.error) || '');
    err.code = data && data.code;
    throw err;
  }
  return data;
}

// The server schedules in Israel local time; the visitor picks in their own.
function toIsraelTime(local) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(local)).reduce((a, p) => ({ ...a, [p.type]: p.value }), {});
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

const localInput = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

const box = { display: 'grid', gap: 14, maxWidth: 640, margin: '0 auto', textAlign: 'start' };
const field = { display: 'grid', gap: 6, fontWeight: 600 };
const input = { padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: 8, font: 'inherit', fontWeight: 400, width: '100%' };
const button = { padding: '12px 24px', border: 0, borderRadius: 10, background: '#128C7E', color: '#fff', fontWeight: 700, cursor: 'pointer' };
const card = { border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 };

export default function IntlBroadcastOrder({ lang }) {
  const t = BROADCAST_CONTENT[lang];
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sheet, setSheet] = useState(null); // { headers, rows }
  const [phoneCol, setPhoneCol] = useState(0);
  const [country, setCountry] = useState(COUNTRIES[lang]);
  const [phoneLib, setPhoneLib] = useState(null);
  const [body, setBody] = useState('');
  const [fallbacks, setFallbacks] = useState({});
  const [hType, setHType] = useState('NONE');
  const [header, setHeader] = useState('');
  const [media, setMedia] = useState(null);
  const [buttons, setButtons] = useState([]);
  const [gated, setGated] = useState(false);
  const [suggestion, setSuggestion] = useState(null);
  const [code, setCode] = useState('');
  const [check, setCheck] = useState(null); // { loading } or the server's estimate for the current text
  const [edit, setEdit] = useState(null); // text edited after payment, fields shown as {Column}
  const [order, setOrder] = useState(null);
  const [preview, setPreview] = useState('');
  const [contact, setContact] = useState({ name: '', company: '', sender: '', email: '', phone: '' });
  const [consent, setConsent] = useState(false);
  const [iframeUrl, setIframeUrl] = useState('');
  const [runAt, setRunAt] = useState('');

  const stats = useMemo(() => {
    if (!sheet || !phoneLib) return null;
    const seen = new Set();
    const valid = [];
    let bad = 0;
    sheet.rows.forEach((r) => {
      const raw = String(r[phoneCol] ?? '').trim();
      if (!raw) return;
      const text = raw.startsWith('00') ? `+${raw.slice(2)}` : raw;
      const n = phoneLib.parsePhoneNumberFromString(text, country);
      const phone = n && n.isValid() ? n.number : null;
      if (!phone || seen.has(phone)) { bad += 1; return; }
      seen.add(phone);
      valid.push({ phone, row: r });
    });
    return { valid, bad };
  }, [sheet, phoneLib, phoneCol, country]);

  const fail = (e) => {
    if (e.code === 'service_gate') setGated(true);
    setError(e.code === 'service_gate' ? t.errService : t.errGeneric);
  };

  // the {Column name} fields used in the message, in order of appearance
  const fields = useMemo(() => [...body.matchAll(FIELD_RX)].map((m) => m[1]).filter((h) => sheet?.headers.includes(h)), [body, sheet]);
  // the server's form of the message: {{1}}, {{2}}…
  const numbered = () => {
    let n = 0;
    return body.replace(FIELD_RX, (m, h) => (sheet?.headers.includes(h) ? `{{${(n += 1)}}}` : m));
  };
  const buttonSpec = () => buttons.filter((b) => b.text.trim()).map((b) => ({
    type: b.type,
    text: b.text.trim(),
    url: b.type === 'URL' ? b.value.trim() : undefined,
    phone: b.type === 'PHONE_NUMBER' ? b.value.trim() : undefined,
    autoReply: b.type === 'QUICK_REPLY' ? b.value.trim() : '',
  }));

  const show = (o) => {
    setOrder(o);
    if (o.status === 'scheduled' || o.status === 'scheduling') setStep(5);
    else if (o.status === 'paid' || o.status === 'payment_unverified') { setIframeUrl(''); setStep(4); }
  };

  // back from an e-mail link or a reload
  useEffect(() => {
    let id = '';
    try { id = new URLSearchParams(window.location.search).get('order') || window.localStorage.getItem(LS_KEY) || ''; } catch (_) { /* ignore */ }
    if (!/^[0-9a-f]{32}$/.test(id)) return;
    api(`Order?orderId=${id}`).then((o) => { if (o.quote?.currency === 'USD') { setStep(2); show(o); } }).catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // poll while the payment frame is open
  useEffect(() => {
    if (!iframeUrl || !order) return undefined;
    const timer = setInterval(() => {
      api(`Order?orderId=${order.orderId}`).then((o) => { show(o); if (o.lastPaymentFailure) setError(t.errPayment); }).catch(() => {});
    }, 3000);
    return () => clearInterval(timer);
  }, [iframeUrl, order && order.orderId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (step === 4 && !runAt) setRunAt(localInput(new Date(Date.now() + 26 * 3600 * 1000)));
  }, [step, runAt]);

  const readFile = async (file) => {
    setError('');
    if (!file) return;
    try {
      const [XLSX, lib] = await Promise.all([import('xlsx'), import('libphonenumber-js/mobile')]);
      const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', raw: false });
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: '' });
      if (rows.length < 2) throw new Error('empty');
      const headers = rows[0].map((h, i) => String(h || `#${i + 1}`));
      setPhoneLib(lib);
      setSheet({ headers, rows: rows.slice(1) });
      setPhoneCol(Math.max(0, headers.findIndex((h) => /phone|mobile|tel|whats|celular|móvil|هاتف|جوال/i.test(h))));
    } catch (_) {
      setError(t.errFile);
    }
  };

  const unknownField = [...body.matchAll(FIELD_RX)].find((m) => !sheet?.headers.includes(m[1]));

  // live estimate: service or promotional
  useEffect(() => {
    if (step !== 1 || body.trim().length < 15) { setCheck(null); return undefined; }
    let stale = false;
    const timer = setTimeout(() => {
      setCheck({ loading: true });
      api('AnalyzeCategory', { pageLang: lang, body: numbered(), header: hType === 'TEXT' ? header : '', buttons: buttonSpec() })
        .then((r) => { if (!stale) setCheck(r); })
        .catch(() => { if (!stale) setCheck(null); });
    }, 2200);
    return () => { stale = true; clearTimeout(timer); };
  }, [step, body, header, hType, JSON.stringify(buttons)]); // eslint-disable-line react-hooks/exhaustive-deps

  const applyExample = (text) => {
    const nameColumn = sheet?.headers.find((h) => NAME_RX.test(h));
    setBody(nameColumn ? text.replace(FIELD_RX, (m, f) => (NAME_RX.test(f) ? `{${nameColumn}}` : m)) : text);
    setGated(false);
    setSuggestion(null);
  };

  const createDraft = async () => {
    setError('');
    if (!stats?.valid.length) { setError(t.errFile); return; }
    if (unknownField) { setError(fill(t.unknownField, { field: unknownField[0] })); return; }
    setBusy(true);
    try {
      const draft = await api('Draft', {
        currency: 'USD',
        pageLang: lang,
        rows: stats.valid.map((v) => [v.phone, ...fields.map((h) => String(v.row[sheet.headers.indexOf(h)] ?? ''))]),
        template: {
          body: numbered(),
          varColumns: fields,
          fallbacks: fields.map((h) => fallbacks[h] || ''),
          headerType: hType === 'MEDIA' ? media?.format || 'NONE' : hType,
          header: hType === 'TEXT' ? header : '',
          headerMedia: hType === 'MEDIA' && media ? { url: media.url, mime: media.mime, name: media.name, size: media.size } : null,
          buttons: buttonSpec(),
        },
      });
      // an older server ignores "currency" and would price in shekels: never continue with that
      if (draft.quote?.currency !== 'USD') throw new Error('currency');
      try { window.localStorage.setItem(LS_KEY, draft.orderId); } catch (_) { /* ignore */ }
      setOrder({ orderId: draft.orderId, recipients: draft.recipients, quote: draft.quote, status: 'draft' });
      setPreview(draft.preview || '');
      setStep(2);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const upload = async (file) => {
    setError('');
    setMedia(null);
    if (!file) return;
    setBusy(true);
    try {
      const form = new FormData();
      form.append('File', file);
      const res = await fetch(`${OTB_API}/UploadMedia`, { method: 'POST', body: form });
      const data = await res.json();
      if (!data.success) throw new Error('upload');
      setMedia(data);
    } catch (_) {
      setError(t.uploadFail);
    } finally {
      setBusy(false);
    }
  };

  const rewrite = async () => {
    setError('');
    setBusy(true);
    try {
      const r = await api('MakeService', { pageLang: lang, body: numbered(), header: hType === 'TEXT' ? header : '', buttons: buttonSpec() });
      setSuggestion({ text: String(r.body).replace(/\{\{\s*(\d+)\s*\}\}/g, (m, n) => (fields[n - 1] ? `{${fields[n - 1]}}` : m)), ok: r.canBeUtility });
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const applyCode = async () => {
    setError('');
    setBusy(true);
    try {
      const o = await api('ApplyCode', { orderId: order.orderId, code });
      setOrder((prev) => ({ ...prev, quote: o.quote }));
    } catch (_) {
      setError(t.badCode);
    } finally {
      setBusy(false);
    }
  };

  const pay = async () => {
    setError('');
    setBusy(true);
    try {
      const r = await api('Checkout', { orderId: order.orderId, contact, consent });
      setIframeUrl(r.iframeUrl);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const schedule = async () => {
    setError('');
    setBusy(true);
    try {
      const payload = { orderId: order.orderId, runAt: toIsraelTime(runAt) };
      if (edit !== null && order.template) {
        const columns = order.template.varColumns || [];
        payload.template = { ...order.template, body: edit.replace(FIELD_RX, (m, f) => (columns.includes(f) ? `{{${columns.indexOf(f) + 1}}}` : m)) };
      }
      show(await api('Schedule', payload));
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    try { window.localStorage.removeItem(LS_KEY); } catch (_) { /* ignore */ }
    window.location.assign(window.location.pathname);
  };

  const setC = (k) => (e) => setContact((c) => ({ ...c, [k]: e.target.value }));
  const columns = (value, onChange) => (
    <select style={input} value={value} onChange={(e) => onChange(Number(e.target.value))}>
      {sheet.headers.map((h, i) => <option key={`${h}-${i}`} value={i}>{h}</option>)}
    </select>
  );

  return (
    <div style={box}>
      {error && <div role="alert" style={{ ...card, borderColor: '#fca5a5', background: '#fef2f2', color: '#991b1b' }}>{error}</div>}

      {step === 1 && (
        <>
          <label style={field}>{t.file}<input style={input} type="file" accept=".xlsx,.xls,.csv" onChange={(e) => readFile(e.target.files?.[0])} /></label>
          {sheet && (
            <>
              <label style={field}>{t.phoneCol}{columns(phoneCol, setPhoneCol)}</label>
              <label style={field}>{t.country}
                <select style={input} value={country} onChange={(e) => setCountry(e.target.value)}>
                  {phoneLib.getCountries().map((c) => <option key={c} value={c}>{`${c} +${phoneLib.getCountryCallingCode(c)}`}</option>)}
                </select>
              </label>
              {stats && <p>{fill(t.found, { valid: stats.valid.length, bad: stats.bad })}</p>}
            </>
          )}
          <label style={field}>{t.header}
            <select style={input} value={hType} onChange={(e) => setHType(e.target.value)}>
              <option value="NONE">{t.hNone}</option>
              <option value="TEXT">{t.hText}</option>
              <option value="MEDIA">{t.hMedia}</option>
            </select>
          </label>
          {hType === 'TEXT' && <input style={input} aria-label={t.hText} value={header} maxLength={60} onChange={(e) => setHeader(e.target.value)} />}
          {hType === 'MEDIA' && (
            <label style={field}>{media ? `✅ ${media.name}` : t.hFile}
              <input style={input} type="file" accept="image/jpeg,image/png,video/mp4,application/pdf" onChange={(e) => upload(e.target.files?.[0])} />
            </label>
          )}
          <select style={input} aria-label={t.template} value="" onChange={(e) => e.target.value && applyExample(e.target.value)}>
            <option value="">{t.template}</option>
            {GUIDE_SLUGS.flatMap((slug) => BROADCAST_GUIDES[lang][slug].examples.map(([label, text]) => <option key={`${slug}-${label}`} value={text}>{label}</option>))}
          </select>
          <label style={field}>{t.message}
            <textarea style={input} rows={6} maxLength={900} value={body} onChange={(e) => { setBody(e.target.value); setGated(false); setSuggestion(null); }} />
            <span style={{ fontWeight: 400, fontSize: 13 }}>{t.messageHint}</span>
          </label>
          {sheet && (
            <select style={input} aria-label={t.insert} value="" onChange={(e) => e.target.value && setBody((v) => `${v}{${e.target.value}}`)}>
              <option value="">{t.insert}</option>
              {sheet.headers.map((h, i) => (i === phoneCol || fields.includes(h) ? null : <option key={`${h}-${i}`} value={h}>{h}</option>))}
            </select>
          )}
          {fields.map((h) => (
            <label key={h} style={field}>{fill(t.fallbackFor, { field: h })}
              <input style={input} value={fallbacks[h] || ''} maxLength={60} onChange={(e) => setFallbacks((f) => ({ ...f, [h]: e.target.value }))} />
            </label>
          ))}
          {gated && (!check || check.loading || check.passes) && <button type="button" style={button} disabled={busy} onClick={rewrite}>{busy ? '…' : t.rewrite}</button>}
          {suggestion && (
            <div style={card}>
              <p>{suggestion.ok ? t.rewritten : t.stillPromo}</p>
              <div style={{ whiteSpace: 'pre-wrap', marginBottom: 12 }} dir="auto">{suggestion.text}</div>
              <button type="button" style={button} onClick={() => { setBody(suggestion.text); setSuggestion(null); setGated(false); setError(''); }}>{t.useIt}</button>
            </div>
          )}
          <div style={field}>{t.buttons}
            {buttons.map((btn, i) => {
              const set = (k) => (e) => setButtons((list) => list.map((o, j) => (j === i ? { ...o, [k]: e.target.value } : o)));
              const label = { URL: t.btnUrl, PHONE_NUMBER: t.btnPhone, QUICK_REPLY: t.btnReply }[btn.type];
              return (
                <div key={btn.id} style={{ ...card, display: 'grid', gap: 8 }}>
                  <input style={input} placeholder={t.btnText} aria-label={t.btnText} maxLength={25} value={btn.text} onChange={set('text')} />
                  <input style={input} placeholder={label} aria-label={label} dir="auto" value={btn.value} onChange={set('value')} />
                  <button type="button" style={{ ...button, background: '#64748b' }} onClick={() => setButtons((list) => list.filter((_, j) => j !== i))}>{t.remove}</button>
                </div>
              );
            })}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[['URL', t.addUrl], ['PHONE_NUMBER', t.addPhone], ['QUICK_REPLY', t.addReply]].map(([type, label]) => (
                <button key={type} type="button" style={{ ...button, background: '#e2e8f0', color: '#0f172a' }}
                  disabled={buttons.filter((o) => o.type === type).length >= MAX_BUTTONS[type]}
                  onClick={() => setButtons((list) => [...list, { id: `${type}-${Date.now()}`, type, text: '', value: '' }])}>{label}</button>
              ))}
            </div>
          </div>
          {check && (
            <div style={{ ...card, borderColor: check.loading ? '#e2e8f0' : check.passes ? '#86efac' : '#fcd34d' }} aria-live="polite">
              {check.loading ? t.checking : (
                <>
                  <strong>{check.passes ? `✅ ${t.isService}` : `⚠️ ${t.isPromo}`}</strong>
                  {!check.passes && check.summary && <p dir="auto">{check.summary}</p>}
                  {!check.passes && <button type="button" style={button} disabled={busy} onClick={rewrite}>{t.rewrite}</button>}
                  <div style={{ fontSize: 12, color: '#64748b' }}>{t.estimate}</div>
                </>
              )}
            </div>
          )}
          {body.trim() && (
            <Preview
              business={t.phoneBiz}
              header={hType === 'TEXT' ? header : ''}
              media={hType === 'MEDIA' ? media : null}
              text={body.replace(FIELD_RX, (m, h) => {
                const i = sheet?.headers.indexOf(h) ?? -1;
                return i < 0 ? m : String(stats?.valid[0]?.row[i] ?? '') || fallbacks[h] || m;
              })}
              footer="Sent by Gambot · Reply STOP to unsubscribe"
              buttons={buttonSpec()}
            />
          )}
          <button type="button" style={button} disabled={busy || !sheet || !body.trim()} onClick={createDraft}>{busy ? '…' : t.continue}</button>
        </>
      )}

      {step === 2 && order && (
        <>
          <div style={card}>
            <h3>{t.summary}</h3>
            <p>{t.recipients}: <strong>{order.recipients}</strong></p>
            <p>{t.total}: <strong>${Number(order.quote.total).toFixed(2)}</strong></p>
            {preview && <><p>{t.preview}:</p><div style={{ whiteSpace: 'pre-wrap', background: '#f0fdf4', borderRadius: 8, padding: 12 }} dir="auto">{preview}</div></>}
          </div>
          {!iframeUrl ? (
            <>
              <div style={{ display: 'flex', gap: 8 }}>
                <input style={input} placeholder={t.code} aria-label={t.code} value={code} onChange={(e) => setCode(e.target.value)} />
                <button type="button" style={button} disabled={busy || !code.trim()} onClick={applyCode}>{t.apply}</button>
              </div>
              <label style={field}>{t.name}<input style={input} value={contact.name} onChange={setC('name')} /></label>
              <label style={field}>{t.company}<input style={input} value={contact.company} onChange={setC('company')} /></label>
              <label style={field}>{t.sender}<input style={input} value={contact.sender} maxLength={40} onChange={setC('sender')} /></label>
              <label style={field}>{t.email}<input style={input} type="email" dir="ltr" value={contact.email} onChange={setC('email')} /></label>
              <label style={field}>{t.phone}<input style={input} type="tel" dir="ltr" value={contact.phone} onChange={setC('phone')} /></label>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>{t.consent} <a href="/one-time-broadcast-terms/en/" target="_blank" rel="noopener noreferrer">{t.terms}</a></span>
              </label>
              <button type="button" style={button} disabled={busy || !consent} onClick={pay}>{busy ? '…' : t.pay}</button>
              <button type="button" style={{ ...button, background: '#64748b' }} onClick={reset}>{t.back}</button>
            </>
          ) : (
            <>
              <iframe title={t.payFrame} src={iframeUrl} style={{ width: '100%', minHeight: 560, border: '1px solid #e2e8f0', borderRadius: 12 }} />
              <p>{t.payNote}</p>
              <button type="button" style={{ ...button, background: '#64748b' }} onClick={() => setIframeUrl('')}>{t.back}</button>
            </>
          )}
        </>
      )}

      {step === 4 && order && (order.status === 'payment_unverified' ? <p>{t.unverified}</p> : (
        <>
          <h3>{t.scheduleTitle}</h3>
          {order.template && (edit === null ? (
            <button type="button" style={{ ...button, background: '#64748b' }} onClick={() => setEdit(String(order.template.body).replace(/\{\{(\d+)\}\}/g, (m, n) => `{${order.template.varColumns[n - 1]}}`))}>{t.edit}</button>
          ) : (
            <label style={field}>{t.message}
              <textarea style={input} rows={6} maxLength={900} value={edit} dir="auto" onChange={(e) => setEdit(e.target.value)} />
              <span style={{ fontWeight: 400, fontSize: 13 }}>{t.editNote}</span>
            </label>
          ))}
          <input style={input} type="datetime-local" value={runAt} min={localInput(new Date(Date.now() + 25.2 * 3600 * 1000))} onChange={(e) => setRunAt(e.target.value)} />
          <p>{fill(t.scheduleNote, { tz: typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '' })}</p>
          <button type="button" style={button} disabled={busy || !runAt} onClick={schedule}>{busy ? '…' : t.schedule}</button>
        </>
      ))}

      {step === 5 && (
        <>
          <h3>{t.doneTitle} ✅</h3>
          <p>{t.done}</p>
          {order?.templateStatus && <p>{t.status}: <strong>{t[`st${String(order.templateStatus).toUpperCase()}`] || order.templateStatus}</strong></p>}
          <button type="button" style={{ ...button, background: '#64748b' }} onClick={() => api(`Order?orderId=${order.orderId}`).then(show).catch(() => setError(t.errGeneric))}>{t.refresh}</button>
          <button type="button" style={button} onClick={reset}>{t.newOrder}</button>
        </>
      )}
    </div>
  );
}
