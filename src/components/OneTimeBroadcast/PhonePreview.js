'use client';
import React from 'react';
import { headerModeOf } from './TemplateEditor';

// A WhatsApp chat inside a phone showing the message EXACTLY as the first recipient will get it:
// header (text / image / video / document), the "sent by" line + body with *bold* _italic_ ~strike~ applied,
// the fixed footer, the time, and the link / call / quick-reply buttons under the bubble.

function renderFormatted(text) {
  const parts = String(text || '').split(/(\*[^*\n]+\*|_[^_\n]+_|~[^~\n]+~)/g);
  return parts.map((p, i) => {
    if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return <b key={i}>{p.slice(1, -1)}</b>;
    if (p.length > 2 && p.startsWith('_') && p.endsWith('_')) return <i key={i}>{p.slice(1, -1)}</i>;
    if (p.length > 2 && p.startsWith('~') && p.endsWith('~')) return <s key={i}>{p.slice(1, -1)}</s>;
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
}

const ICON = { URL: '🔗', PHONE_NUMBER: '📞', QUICK_REPLY: '↩' };

// image that falls back to a visible placeholder when the file cannot be loaded
function PvImage({ src, name }) {
  const [bad, setBad] = React.useState(false);
  React.useEffect(() => { setBad(false); }, [src]);
  if (bad) return <div className="otb-pv-media-ph">🖼 <span dir="ltr">{name || 'image'}</span></div>;
  return <img className="otb-pv-img" src={src} alt="" onError={() => setBad(true)} />;
}

export default function PhonePreview({ spec, sentBy, text, footer, footerInfo, businessName }) {
  const mode = headerModeOf(spec);
  const media = spec.headerMedia;
  const src = media && (media.localUrl || media.url);
  const buttons = [...(spec.buttons || [])]
    .sort((a, b) => (a.type === 'QUICK_REPLY') - (b.type === 'QUICK_REPLY'))
    .filter((b) => (b.text || '').trim());
  const name = (businessName || '').trim();

  return (
    <div className="otb-ph">
      <div className="otb-ph-notch" />
      <div className="otb-wa-screen">
        <div className="otb-wa-status">
          <span>9:41</span>
          <span className="otb-wa-status-ic" aria-hidden="true">
            <svg width="15" height="10" viewBox="0 0 15 10" fill="#fff"><rect x="0" y="7" width="2.5" height="3" rx=".6" /><rect x="4" y="5" width="2.5" height="5" rx=".6" /><rect x="8" y="2.5" width="2.5" height="7.5" rx=".6" /><rect x="12" y="0" width="2.5" height="10" rx=".6" /></svg>
            <svg width="22" height="10" viewBox="0 0 22 10" fill="none"><rect x=".5" y=".5" width="18" height="9" rx="2.2" stroke="#fff" /><rect x="2" y="2" width="12" height="6" rx="1.2" fill="#fff" /><rect x="19.5" y="3" width="2" height="4" rx=".8" fill="#fff" /></svg>
          </span>
        </div>
        <div className="otb-wa-head">
          <span className="otb-wa-back">›</span>
          <div className="otb-wa-avatar">{name[0] || 'ע'}</div>
          <div className="otb-wa-contact">
            <span className="otb-wa-name">{name || 'העסק שלך'}</span>
            <span className="otb-wa-sub">עכשיו מקוון</span>
          </div>
          <span className="otb-wa-head-ic">📹&nbsp;&nbsp;📞&nbsp;&nbsp;⋮</span>
        </div>

        <div className="otb-ph-chat">
          <div className="otb-pv-bubble">
            {mode === 'MEDIA' && media && media.format === 'IMAGE' && src && (
              <PvImage src={src} name={media.name} />
            )}
            {mode === 'MEDIA' && media && media.format === 'VIDEO' && src && (
              <div className="otb-pv-video"><video src={src} muted preload="metadata" /><span>▶</span></div>
            )}
            {mode === 'MEDIA' && media && media.format === 'DOCUMENT' && (
              <div className="otb-pv-doc">📄 <span dir="ltr">{media.name || 'document.pdf'}</span></div>
            )}
            {mode === 'MEDIA' && !media && <div className="otb-pv-media-ph">🖼 כאן תופיע התמונה</div>}
            {mode === 'TEXT' && (spec.header || '').trim() && <div className="otb-pv-header" dir="auto">{spec.header.trim()}</div>}

            <div className="otb-pv-body" dir="auto">
              {renderFormatted(sentBy)}
              {'\n\n'}
              {(text || '').trim() ? renderFormatted(text) : <span className="otb-pv-empty">כאן תופיע ההודעה שלכם…</span>}
            </div>
            <div className="otb-pv-foot">
              <span dir="auto">{footer}</span>
              {footerInfo && <span className="otb-ph-q" tabIndex={0} title={footerInfo} aria-label={footerInfo}>?</span>}
              <span className="otb-pv-time">10:30</span>
            </div>
            {buttons.length > 0 && (
              <div className="otb-pv-btns">
                {buttons.map((b) => (<div key={b.id} className="otb-pv-btn">{ICON[b.type]} {b.text.trim()}</div>))}
              </div>
            )}
          </div>
        </div>

        <div className="otb-wa-input">
          <div className="otb-wa-pill">
            <span aria-hidden="true">😊</span>
            <span className="otb-wa-ph">הודעה</span>
            <span aria-hidden="true">📎</span>
            <span aria-hidden="true">📷</span>
          </div>
          <div className="otb-wa-mic" aria-hidden="true">🎤</div>
        </div>
      </div>
      <div className="otb-ph-home" />
    </div>
  );
}
