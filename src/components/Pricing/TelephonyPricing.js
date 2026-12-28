'use client';
import React, { useMemo, useState } from 'react';
import { FaPhoneAlt, FaClock, FaSms, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  EXTENSION_PRICE, MINUTE_BUNDLES, MAX_SELF_SERVE_MINUTES, SMS_PRICE_ILS, bundlePerMinute, quoteTelephony,
} from '@/lib/telephonyPricing';
import CollapsibleSection from './CollapsibleSection';

const CONVERSION_RATE = 3.5; // ILS → USD for the English (international) view
const WHATSAPP = 'https://wa.me/97233768997';
const USERS_MAX = 500;
const MINUTES_INPUT_MAX = 100000; // typing more than this is clamped; above MAX_SELF_SERVE_MINUTES the minutes are a custom quote
const PRESETS = MINUTE_BUNDLES.map((b) => b.minutes);

// Price list section: telephony = an extension per user + a flexible monthly minute bundle, with a monthly cost calculator.
// Prices come from @/lib/telephonyPricing.
export default function TelephonyPricing({ onSignup, collapsible = false, defaultOpen = true, level = 2 }) {
  const { currentLanguage, isRTL } = useLanguage();
  const en = currentLanguage === 'en';
  const L = (he, enText) => (en ? enText : he);
  const Arrow = isRTL ? FaArrowLeft : FaArrowRight;

  const [users, setUsers] = useState(3);
  const [minutes, setMinutes] = useState(1000);

  const num = (n) => Number(n).toLocaleString(en ? 'en-US' : 'he-IL');
  const money = (ils, digits = 0) => (en
    ? `$${(ils / CONVERSION_RATE).toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`
    : `₪${Number(ils).toLocaleString('he-IL', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`);
  const moneyParts = (ils) => (en ? { currency: '$', amount: Math.round(ils / CONVERSION_RATE) } : { currency: '₪', amount: ils });
  const perMinute = (b) => money(bundlePerMinute(b), 3);

  const quote = useMemo(() => quoteTelephony(users, minutes), [users, minutes]);
  const cheapest = MINUTE_BUNDLES[0];
  const ext = moneyParts(EXTENSION_PRICE);
  const from = moneyParts(cheapest.price);

  const cards = [
    {
      icon: FaPhoneAlt,
      title: L('שלוחה לכל משתמש', 'An extension per user'),
      price: ext,
      prefix: null,
      unit: L('למשתמש / חודש', 'per user / month'),
      note: L(
        'כל משתמש שמדבר דרך המערכת מקבל שלוחה משלו, כדי שכולם יוכלו לדבר במקביל — כל אחד בשיחה שלו.',
        'Every user who talks through the system gets an extension of their own, so everyone can be on a call at the same time.'
      ),
    },
    {
      icon: FaClock,
      title: L('חבילות דקות', 'Minute bundles'),
      price: from,
      prefix: L('החל מ-', 'From '),
      unit: L('לחודש', 'per month'),
      note: L(
        `בוחרים כמה דקות צריך — מ-${num(cheapest.minutes)} עד ${num(MAX_SELF_SERVE_MINUTES)} בחודש, משותפות לכל השלוחות.`,
        `Pick the minutes you need — from ${num(cheapest.minutes)} to ${num(MAX_SELF_SERVE_MINUTES)} a month, shared by all extensions.`
      ),
    },
    {
      icon: FaSms,
      title: L('הודעות SMS', 'SMS messages'),
      price: en ? { currency: '$', amount: '0.03' } : { currency: '₪', amount: String(SMS_PRICE_ILS) },
      prefix: null,
      unit: L('להודעה', 'per message'),
      note: null,
    },
  ];

  const pct = quote.bundle ? Math.min(100, Math.round((quote.minutes / quote.bundle.minutes) * 100)) : 0;
  const waText = L(
    `אני מעוניין בחבילת טלפוניה עם ${num(quote.users)} שלוחות ו-${num(quote.minutes)} דקות בחודש`,
    `I'm interested in a telephony package with ${num(quote.users)} extensions and ${num(quote.minutes)} minutes a month`
  );

  return (
    <CollapsibleSection
      id="telephony-pricing"
      ariaLabel={L('עלות טלפונית לנציגים', 'Telephony costs for agents')}
      title={L('עלות טלפונית לנציגים', 'Telephony costs for agents')}
      description={L(
        `אחיד לכל החבילות — שלוחה לכל משתמש (${money(EXTENSION_PRICE)} לחודש), וחבילת דקות שמתאימים לצריכה (החל מ-${money(cheapest.price)} לחודש)`,
        `Same for every plan — an extension per user (${money(EXTENSION_PRICE)} a month), and a minute bundle that fits your usage (from ${money(cheapest.price)} a month)`
      )}
      collapsible={collapsible}
      defaultOpen={defaultOpen}
      showLabel={L('הצג מחירים ומחשבון', 'Show pricing and calculator')}
      hideLabel={L('הסתר', 'Hide')}
      level={level}
    >
      <div className="pl-tel-grid">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="pl-tel-card">
              <span className="pl-tel-icon"><Icon aria-hidden="true" /></span>
              <h3>{item.title}</h3>
              <div className="pl-tel-price">
                {item.prefix && <span className="pl-tel-from">{item.prefix}</span>}
                <span className="pl-tel-currency">{item.price.currency}</span>
                <span className="pl-tel-amount">{item.price.amount}</span>
              </div>
              <span className="pl-tel-unit">{item.unit}</span>
              {item.note && <p className="pl-tel-note">{item.note}</p>}
            </div>
          );
        })}
      </div>

      <div className="pl-ai-grid pl-tel-detail">
        {/* ── Minute bundles ── */}
        <div className="pl-ai-card">
          <h3><FaClock aria-hidden="true" /> {L('חבילות דקות לבחירה', 'Pick a minute bundle')}</h3>
          <table className="pl-ai-table pl-ai-table-examples pl-tel-table">
            <thead>
              <tr>
                <th>{L('דקות בחודש', 'Minutes / month')}</th>
                <th>{L('מחיר לחודש', 'Price / month')}</th>
                <th>{L('≈ לדקה', '≈ per minute')}</th>
              </tr>
            </thead>
            <tbody>
              {MINUTE_BUNDLES.map((b) => (
                <tr
                  key={b.minutes}
                  className={quote.bundle && quote.bundle.minutes === b.minutes ? 'is-active' : ''}
                  onClick={() => setMinutes(b.minutes)}
                >
                  <td><strong>{num(b.minutes)}</strong></td>
                  <td><strong>{money(b.price)}</strong></td>
                  <td>{perMinute(b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="pl-ai-note">
            {L(
              `ככל שהחבילה גדולה יותר, הדקה זולה יותר. הדקות משותפות לכל השלוחות בארגון. צריכים יותר מ-${num(MAX_SELF_SERVE_MINUTES)} דקות בחודש? נבנה לכם מחיר מותאם.`,
              `The bigger the bundle, the cheaper the minute. Minutes are shared by every extension in the organization. Need more than ${num(MAX_SELF_SERVE_MINUTES)} minutes a month? We will build you a custom price.`
            )}
          </p>
          {!en && <p className="pl-ai-note">* המחירים אינם כוללים מע״מ</p>}
        </div>

        {/* ── Calculator ── */}
        <div className="pl-ai-card pl-ai-calc">
          <h3>🧮 {L('כמה זה יעלה לי בחודש?', 'What will it cost me per month?')}</h3>
          <div className="pl-ai-inputs">
            <label>
              <span>{L('משתמשים (שלוחות)', 'Users (extensions)')}</span>
              <input
                type="number"
                min={1}
                max={USERS_MAX}
                step={1}
                value={users}
                onChange={(e) => setUsers(e.target.value === '' ? '' : Math.min(USERS_MAX, Math.max(0, Number(e.target.value))))}
              />
            </label>
            <label>
              <span>{L('דקות שיחה בחודש', 'Talk minutes / month')}</span>
              <input
                type="number"
                min={0}
                max={MINUTES_INPUT_MAX}
                step={100}
                value={minutes}
                onChange={(e) => setMinutes(e.target.value === '' ? '' : Math.min(MINUTES_INPUT_MAX, Math.max(0, Number(e.target.value))))}
              />
            </label>
          </div>
          <input
            className="pl-ai-slider"
            type="range"
            min={0}
            max={MAX_SELF_SERVE_MINUTES}
            step={100}
            value={Math.min(MAX_SELF_SERVE_MINUTES, Number(minutes) || 0)}
            onChange={(e) => setMinutes(Number(e.target.value))}
            aria-label={L('דקות שיחה בחודש', 'Talk minutes / month')}
          />
          <div className="pl-ai-presets" role="group" aria-label={L('כמויות לדוגמה', 'Example volumes')}>
            {PRESETS.map((p) => (
              <button key={p} type="button" className={Number(minutes) === p ? 'is-active' : ''} aria-pressed={Number(minutes) === p} onClick={() => setMinutes(p)}>
                {num(p)}
              </button>
            ))}
          </div>

          <div className="pl-ai-result">
            <div className="pl-ai-line">
              <span>{L('שלוחות', 'Extensions')}</span>
              <strong><bdi>{num(quote.users)} × {money(EXTENSION_PRICE)}</bdi> = {money(quote.extensionsTotal)}</strong>
            </div>
            <div className="pl-ai-line">
              <span>{L('שיחות במקביל', 'Simultaneous calls')}</span>
              <strong>{quote.users > 0 ? L(`עד ${num(quote.users)}`, `Up to ${num(quote.users)}`) : '—'}</strong>
            </div>
            <div className="pl-ai-line">
              <span>{L('חבילת דקות', 'Minute bundle')}</span>
              <strong>
                {quote.bundle
                  ? <><bdi>{num(quote.bundle.minutes)} {L('דקות', 'min')}</bdi> · {money(quote.bundle.price)}</>
                  : quote.custom
                    ? L(`מעל ${num(MAX_SELF_SERVE_MINUTES)} — מחיר מותאם`, `Over ${num(MAX_SELF_SERVE_MINUTES)} — custom price`)
                    : L('ללא חבילת דקות', 'No minute bundle')}
              </strong>
            </div>
            {quote.custom && (
              <p className="pl-ai-notice">
                {L(
                  `מעל ${num(MAX_SELF_SERVE_MINUTES)} דקות בחודש בונים חבילה מותאמת. המחיר למטה הוא השלוחות בלבד.`,
                  `Above ${num(MAX_SELF_SERVE_MINUTES)} minutes a month we build a tailored package. The price below is the extensions only.`
                )}
              </p>
            )}
            <div className="pl-ai-total">
              <span>{quote.custom ? L('שלוחות לחודש (לפני מע״מ)', 'Extensions / month (ex-VAT)') : L('סה״כ לחודש (לפני מע״מ)', 'Total / month (ex-VAT)')}</span>
              <strong>{money(quote.total)}</strong>
            </div>
            {quote.bundle && (
              <p className="pl-ai-note">
                {L(
                  `החבילה כוללת ${num(quote.bundle.minutes)} דקות (≈ ${perMinute(quote.bundle)} לדקה) — מנוצלות ${pct}%.`,
                  `The bundle includes ${num(quote.bundle.minutes)} minutes (≈ ${perMinute(quote.bundle)} per minute) — ${pct}% used.`
                )}
              </p>
            )}
            {quote.custom && (
              <a className="pl-ai-wa" href={`${WHATSAPP}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer">
                {L('קבלו הצעת מחיר בוואטסאפ', 'Get a quote on WhatsApp')} <Arrow aria-hidden="true" />
              </a>
            )}
          </div>

          <button type="button" className="pl-path-btn is-primary pl-ai-cta" onClick={onSignup}>
            {L('התחילו ניסיון חינם', 'Start a free trial')} <Arrow aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="pl-tel-xlink">
        {L(
          'מחפשים מענה אוטומטי לשיחות טלפון? דקות של סוכן AI קולי מתומחרות בנפרד ואינן נספרות בחבילת הדקות.',
          'Looking for automatic phone answering? Voice AI agent minutes are priced separately and do not count against the minute bundle.'
        )}{' '}
        <a href="#voice-ai-pricing">{L('לסוכן AI קולי', 'See the voice AI agent')} <Arrow aria-hidden="true" /></a>
      </p>
    </CollapsibleSection>
  );
}
