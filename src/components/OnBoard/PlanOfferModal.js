'use client';

import React from 'react';
import './PlanOfferModal.css';
import { trInline } from '@/i18n/inline';

// The recommendation shown on the thank-you page right after the card was entered (see planOffer.js / PaymentSuccess.js): at the pace of use of the trial a bigger plan is
// cheaper than the plan on the account. The numbers come from the server (TrialPlanAdvisor) in ₪ per month before VAT; a USD account sees them divided by 3.5 like the plan prices.
const METER_LABELS = {
  aiCredits: { he: 'קרדיטי AI', en: trInline('AI credits') },
  apiCredits: { he: 'קרדיטי API / MCP', en: trInline('API / MCP credits') },
  broadcastMessages: { he: 'הודעות דיוור בוואטסאפ', en: trInline('WhatsApp broadcast messages') },
  emailMessages: { he: 'הודעות דיוור במייל', en: trInline('Marketing e-mails') },
};

const num = (n) => Math.round(Number(n) || 0).toLocaleString('en-US');

/**
 * phase: 'offer' | 'saving' | 'accepted'. error = the last answer did not go through (the offer stays open).
 * onAccept / onDecline answer the offer; onContinue leaves after the confirmation.
 */
const PlanOfferModal = ({ offer, isRTL, currency, phase, error, acceptedPlan, onAccept, onDecline, onContinue }) => {
  const he = !!isRTL;
  const usd = currency === 'USD';
  const money = (ils) => (usd ? `$${num((Number(ils) || 0) / 3.5)}` : `₪${num(ils)}`);
  const busy = phase === 'saving';

  if (phase === 'accepted') {
    return (
      <div className="plan-offer-backdrop" role="dialog" aria-modal="true">
        <div className="plan-offer-card plan-offer-card--done" dir={he ? 'rtl' : 'ltr'}>
          <div className="plan-offer-done-icon">✓</div>
          <h2 className="plan-offer-title">{he ? `המסלול עודכן ל-${acceptedPlan}` : trInline('Your plan is now {0}', [acceptedPlan])}</h2>
          <p className="plan-offer-text">{he ? 'השינוי נכנס לתוקף מיד. תודה!' : trInline('The change is effective immediately. Thank you!')}</p>
          <button type="button" className="plan-offer-primary" onClick={onContinue}>{he ? 'המשך' : trInline('Continue')}</button>
        </div>
      </div>
    );
  }

  const { currentPlan, bestPlan, current, best, saving, meters, yearly } = offer;
  const detail = (row) => (row.extras > 0
    ? (he ? `${money(row.price)} מסלול + ${money(row.extras)} על שימוש מעבר למכסה` : trInline('{0} plan + {1} for use above the quota', [money(row.price), money(row.extras)]))
    : (he ? 'כל השימוש שלכם כלול במחיר' : trInline('All of your use is included')));
  const perMonth = he ? ' לחודש' : trInline(' / month');

  return (
    <div className="plan-offer-backdrop" role="dialog" aria-modal="true" aria-labelledby="plan-offer-title">
      <div className="plan-offer-card" data-testid="plan-offer-card" dir={he ? 'rtl' : 'ltr'}>
        <h2 className="plan-offer-title" id="plan-offer-title">
          {he ? `💡 מסלול ${bestPlan} משתלם לכם יותר` : trInline('💡 {0} fits your usage better', [bestPlan])}
        </h2>
        <p className="plan-offer-text">
          {he
            ? `לפי קצב השימוש שלכם עד כה, מסלול ${bestPlan} יוצא לכם זול יותר מהמסלול הנוכחי (${currentPlan}):`
            : trInline('At the pace you have used Gambot so far, {0} costs you less than your current plan ({1}):', [bestPlan, currentPlan])}
        </p>

        <div className="plan-offer-row">
          <div>
            <div className="plan-offer-plan">{currentPlan} <span className="plan-offer-tag">{he ? 'המסלול הנוכחי' : trInline('Current')}</span></div>
            <div className="plan-offer-detail">{detail(current)}</div>
          </div>
          <div className="plan-offer-amount">{money(current.total)}<small>{perMonth}</small></div>
        </div>
        <div className="plan-offer-row plan-offer-row--best">
          <div>
            <div className="plan-offer-plan">{bestPlan} <span className="plan-offer-tag plan-offer-tag--best">{he ? 'מומלץ' : trInline('Recommended')}</span></div>
            <div className="plan-offer-detail">{detail(best)}</div>
          </div>
          <div className="plan-offer-amount">{money(best.total)}<small>{perMonth}</small></div>
        </div>

        <div className="plan-offer-saving">{he ? `חיסכון משוער: ${money(saving)} לחודש` : trInline('Estimated saving: {0} a month', [money(saving)])}</div>

        {Array.isArray(meters) && meters.length > 0 && (
          <ul className="plan-offer-meters">
            {meters.map((m) => {
              const label = METER_LABELS[m.key] ? (he ? METER_LABELS[m.key].he : METER_LABELS[m.key].en) : m.key;
              return (
                <li key={m.key}>
                  <strong>{label}:</strong>{' '}
                  {he ? `כ-${num(m.monthly)} בחודש` : trInline('about {0} a month', [num(m.monthly)])}
                  <span className="plan-offer-muted">
                    {' '}({he
                      ? `כלולים: ${num(m.includedCurrent)} ב-${currentPlan} · ${num(m.includedBest)} ב-${bestPlan}`
                      : trInline('included: {0} in {1} · {2} in {3}', [num(m.includedCurrent), currentPlan, num(m.includedBest), bestPlan])})
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        <p className="plan-offer-note">
          {he
            ? `הערכה לפי קצב השימוש בתקופת הניסיון. המחירים לחודש${yearly ? ' במסלול השנתי' : ''}${usd ? '' : ', לפני מע״מ'}. השדרוג נכנס לתוקף מיד ולא מתבצע בגללו חיוב נוסף - החיוב יהיה לפי המסלול החדש.`
            : trInline('An estimate based on your usage during the trial. Prices are per month{0}. The upgrade takes effect immediately and triggers no extra charge - billing follows the new plan.', [yearly ? ' on the yearly plan' : ''])}
        </p>

        {error && (
          <p className="plan-offer-error">
            {he ? 'לא הצלחנו לעדכן את המסלול כרגע. אפשר לנסות שוב, או להמשיך - ואפשר לשדרג בכל רגע בהגדרות ← מסלול.' : trInline('We could not update the plan right now. You can try again or continue - you can upgrade any time under Settings → Plan.')}
          </p>
        )}

        <div className="plan-offer-actions">
          <button type="button" className="plan-offer-primary" onClick={onAccept} disabled={busy}>
            {busy ? (he ? 'מעדכנים...' : trInline('Updating...')) : (he ? `כן, לשדרג ל-${bestPlan}` : trInline('Yes, upgrade to {0}', [bestPlan]))}
          </button>
          <button type="button" className="plan-offer-secondary" onClick={onDecline} disabled={busy}>
            {error ? (he ? 'המשך בלי לשדרג' : trInline('Continue without upgrading')) : (he ? `לא, להישאר ב-${currentPlan}` : trInline('No, stay on {0}', [currentPlan]))}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlanOfferModal;
