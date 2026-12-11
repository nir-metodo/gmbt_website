'use client';
import React, { useMemo, useState } from 'react';
import { FaRobot, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { AI_CREDIT_TIERS, AI_MODELS_CHEAP, CREDITS_BATCH, recommendPlan } from '@/lib/aiCreditTiers';
import CollapsibleSection from './CollapsibleSection';

const CONVERSION_RATE = 3.5; // ILS → USD for the English (international) view
const REF_MODEL = AI_MODELS_CHEAP[0]; // recommended model — used for the "≈ per bot message" column
const WHATSAPP = 'https://wa.me/97233768997';
const SLIDER_MAX = 50000; // the slider and the example table go up to 50,000 bot messages / month
const INPUT_MAX = 100000; // typing more than this is clamped
const PRESETS = [1000, 2500, 5000, 10000, 25000, 50000];

// Price list section: graduated ("volume") pricing for AI credits beyond the plan + a monthly cost calculator.
// Numbers come from @/lib/aiCreditTiers, which mirrors the backend billing.
export default function AiVolumePricing({ onSignup, collapsible = false, defaultOpen = true }) {
  const { currentLanguage, isRTL } = useLanguage();
  const en = currentLanguage === 'en';
  const L = (he, enText) => (en ? enText : he);
  const Arrow = isRTL ? FaArrowLeft : FaArrowRight;

  const [messages, setMessages] = useState(10000);
  const [model, setModel] = useState(REF_MODEL.value);

  const num = (n) => Number(n).toLocaleString(en ? 'en-US' : 'he-IL');
  const money = (ils, digits = 0) => (en
    ? `$${(ils / CONVERSION_RATE).toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`
    : `₪${Number(ils).toLocaleString('he-IL', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`);

  const tierLabel = (i) => {
    const prev = i === 0 ? 0 : AI_CREDIT_TIERS[i - 1].upTo;
    const cur = AI_CREDIT_TIERS[i].upTo;
    if (i === 0) return L(`עד ${num(cur)}`, `Up to ${num(cur)}`);
    if (cur === Infinity) return L(`מעל ${num(prev)}`, `Over ${num(prev)}`);
    return `${num(prev + 1)} – ${num(cur)}`;
  };

  const calc = useMemo(() => {
    const msgs = Math.max(0, Number(messages) || 0);
    const perMsg = (AI_MODELS_CHEAP.find((m) => m.value === model) || REF_MODEL).credits;
    const credits = Math.ceil(msgs * perMsg);
    const rec = recommendPlan(credits);
    return { msgs, perMsg, credits, rec };
  }, [messages, model]);

  // One row per example volume (same model as the calculator) — the "up to 50,000 messages" overview.
  const examples = useMemo(() => {
    const perMsg = (AI_MODELS_CHEAP.find((m) => m.value === model) || REF_MODEL).credits;
    return PRESETS.map((msgs) => {
      const credits = Math.ceil(msgs * perMsg);
      const r = recommendPlan(credits);
      return { msgs, credits, rec: r, perMessage: r.cost / msgs };
    });
  }, [model]);
  const { rec } = calc;
  const extraRows = rec.charge.rows;
  const saving = rec.charge.flat - rec.addonPrice;
  const perMessage = calc.msgs > 0 ? rec.cost / calc.msgs : 0;

  return (
    <CollapsibleSection
      id="ai-volume-pricing"
      ariaLabel={L('תמחור AI בכמויות', 'AI volume pricing')}
      title={L('תמחור AI בכמויות — ככל שמשתמשים יותר, המחיר יורד', 'AI volume pricing — the more you use, the less each credit costs')}
      description={L(
        'קרדיטים נוספים מעבר לחבילה מתומחרים במדרגות. מי ששולח 10,000 הודעות לא משלם על כל קרדיט כמו מי שחורג ב-1,000.',
        'Credits beyond your plan are priced in tiers. A business sending 10,000 messages does not pay the same per credit as one that goes over by 1,000.'
      )}
      collapsible={collapsible}
      defaultOpen={defaultOpen}
      showLabel={L('הצג מדרגות ומחשבון', 'Show tiers and calculator')}
      hideLabel={L('הסתר', 'Hide')}
    >
      <div className="pl-ai-grid">
        {/* ── Tier table ── */}
        <div className="pl-ai-card">
          <h3><FaRobot aria-hidden="true" /> {L('מדרגות מחיר לקרדיטים נוספים', 'Price tiers for extra credits')}</h3>
          <table className="pl-ai-table">
            <thead>
              <tr>
                <th>{L('קרדיטים נוספים בחודש', 'Extra credits / month')}</th>
                <th>{L(`מחיר לכל ${CREDITS_BATCH} קרדיטים`, `Price per ${CREDITS_BATCH} credits`)}</th>
                <th>{L('≈ להודעת בוט*', '≈ per bot message*')}</th>
              </tr>
            </thead>
            <tbody>
              {AI_CREDIT_TIERS.map((tier, i) => (
                <tr key={i}>
                  <td>{tierLabel(i)}</td>
                  <td><strong>{money(tier.price)}</strong></td>
                  <td>{money((tier.price / CREDITS_BATCH) * REF_MODEL.credits, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="pl-ai-note">
            {L(
              `* הודעת בוט ממוצעת במודל המומלץ ≈ ${REF_MODEL.credits} קרדיטים. כל ${CREDITS_BATCH} קרדיטים מתומחרים לפי המדרגה שבה הם נופלים — המדרגות מצטברות (כמו מדרגות מס), ולכן אין קפיצה בחיוב במעבר בין מדרגות.`,
              `* An average bot message on the recommended model ≈ ${REF_MODEL.credits} credits. Each ${CREDITS_BATCH} credits are priced by the tier they fall in — tiers stack like tax brackets, so there is no jump in your bill when crossing a tier.`
            )}
          </p>
          {!en && <p className="pl-ai-note">* המחירים אינם כוללים מע״מ</p>}
        </div>

        {/* ── Calculator ── */}
        <div className="pl-ai-card pl-ai-calc">
          <h3>🧮 {L('כמה זה יעלה לי בחודש?', 'What will it cost me per month?')}</h3>
          <div className="pl-ai-inputs">
            <label>
              <span>{L('הודעות בוט AI בחודש', 'AI bot messages / month')}</span>
              <input
                type="number"
                min={0}
                max={INPUT_MAX}
                step={500}
                value={messages}
                onChange={(e) => setMessages(e.target.value === '' ? '' : Math.min(INPUT_MAX, Math.max(0, Number(e.target.value))))}
              />
            </label>
            <label>
              <span>{L('מודל AI (אותו מחיר לכולם)', 'AI model (same price for all)')}</span>
              <select value={model} onChange={(e) => setModel(e.target.value)}>
                {AI_MODELS_CHEAP.map((m) => <option key={m.value} value={m.value}>{en ? m.en : m.he}</option>)}
              </select>
            </label>
          </div>
          <input
            className="pl-ai-slider"
            type="range"
            min={0}
            max={SLIDER_MAX}
            step={500}
            value={Math.min(SLIDER_MAX, Number(messages) || 0)}
            onChange={(e) => setMessages(Number(e.target.value))}
            aria-label={L('הודעות בוט AI בחודש', 'AI bot messages / month')}
          />
          <div className="pl-ai-presets" role="group" aria-label={L('כמויות לדוגמה', 'Example volumes')}>
            {PRESETS.map((p) => (
              <button key={p} type="button" className={Number(messages) === p ? 'is-active' : ''} aria-pressed={Number(messages) === p} onClick={() => setMessages(p)}>
                {num(p)}
              </button>
            ))}
          </div>

          <div className="pl-ai-result">
            <div className="pl-ai-line">
              <span>{L('קרדיטים נדרשים בחודש', 'Credits needed / month')}</span>
              <strong>{num(calc.credits)}</strong>
            </div>

            <div className="pl-ai-line">
              <span>{rec.enterprise ? L('חבילה', 'Plan') : L('חבילה מתאימה', 'Best-fit plan')}</span>
              <strong>
                {rec.enterprise
                  ? <>Enterprise · {L('מותאם אישית', 'custom')}</>
                  : <><bdi>{rec.plan.name}</bdi> · <bdi>{money(rec.plan.price)}</bdi> ({L(`${num(rec.plan.credits)} קרדיטים כלולים`, `${num(rec.plan.credits)} credits included`)})</>}
              </strong>
            </div>
            {rec.enterprise && (
              <p className="pl-ai-notice">
                {L(
                  'הכמות גבוהה מהתקרה העצמית של חבילת Business, ולכן נבנית לכם חבילת Enterprise מותאמת. המחיר המשוער כאן לפי אותן מדרגות.',
                  'This volume is above the self-serve limit of the Business plan, so we build you a tailored Enterprise package. The price below is indicative, at the same tiers.'
                )}
              </p>
            )}
            {rec.extra > 0 && (
              <>
                <div className="pl-ai-line">
                  <span>{L('קרדיטים נוספים', 'Extra credits')}</span>
                  <strong>{num(rec.extra)}</strong>
                </div>
                <ul className="pl-ai-breakdown">
                  {rec.enterprise && (
                    <li>
                      <span>{L(`בסיס Business · ${num(rec.plan.credits)} קרדיטים כלולים`, `Business base · ${num(rec.plan.credits)} credits included`)}</span>
                      <span>{money(rec.plan.price)}</span>
                    </li>
                  )}
                  {extraRows.map((r) => (
                    <li key={r.tier}>
                      <span>{L(`${num(r.credits)} קרדיטים × ${money(r.price)} לכל ${CREDITS_BATCH}`, `${num(r.credits)} credits × ${money(r.price)} per ${CREDITS_BATCH}`)}</span>
                      <span>{money(r.amount)}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="pl-ai-total">
              <span>{rec.enterprise ? L('מחיר משוער לחודש (לפני מע״מ)', 'Indicative price / month (ex-VAT)') : L('סה״כ לחודש (לפני מע״מ)', 'Total / month (ex-VAT)')}</span>
              <strong>{rec.enterprise ? <bdi>≈ {money(rec.cost)}</bdi> : money(rec.cost)}</strong>
            </div>
            {calc.msgs > 0 && (
              <p className="pl-ai-note">
                ≈ <bdi>{money(perMessage, 2)}</bdi> {L('להודעת בוט, כולל מחיר החבילה.', 'per bot message, plan price included.')}
                {saving > 0 && (
                  <> <b className="pl-ai-saving">{L(`חיסכון של ${money(saving)} לחודש`, `You save ${money(saving)} / month`)}</b> {L(`לעומת מחיר קבוע של ${money(AI_CREDIT_TIERS[0].price)} לכל ${CREDITS_BATCH} קרדיטים.`, `vs. a flat ${money(AI_CREDIT_TIERS[0].price)} per ${CREDITS_BATCH} credits.`)}</>
                )}
              </p>
            )}
            {rec.enterprise && (
              <a className="pl-ai-wa" href={`${WHATSAPP}?text=${encodeURIComponent(L(`אני מעוניין בחבילת Enterprise עם נפח AI של ${num(calc.msgs)} הודעות בחודש`, `I'm interested in an Enterprise package with ${num(calc.msgs)} AI messages a month`))}`} target="_blank" rel="noopener noreferrer">
                {L('קבלו הצעת מחיר בוואטסאפ', 'Get a quote on WhatsApp')} <Arrow aria-hidden="true" />
              </a>
            )}
          </div>

          <button type="button" className="pl-path-btn is-primary pl-ai-cta" onClick={onSignup}>
            {L('התחילו ניסיון חינם', 'Start a free trial')} <Arrow aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ── Examples: monthly cost by volume, up to 50,000 messages ── */}
      <div className="pl-ai-card pl-ai-examples">
        <h3>{L('כמה זה עולה לפי נפח הודעות — עד 50,000 בחודש', 'Monthly cost by message volume — up to 50,000 a month')}</h3>
        <div className="pl-ai-table-wrap">
          <table className="pl-ai-table pl-ai-table-examples">
            <thead>
              <tr>
                <th>{L('הודעות בוט בחודש', 'Bot messages / month')}</th>
                <th>{L('קרדיטים', 'Credits')}</th>
                <th>{L('חבילה', 'Plan')}</th>
                <th>{L('קרדיטים נוספים', 'Extra credits')}</th>
                <th>{L('סה״כ לחודש', 'Total / month')}</th>
                <th>{L('≈ להודעה', '≈ per message')}</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((ex) => (
                <tr key={ex.msgs} className={Number(messages) === ex.msgs ? 'is-active' : ''} onClick={() => setMessages(ex.msgs)}>
                  <td><strong>{num(ex.msgs)}</strong></td>
                  <td>{num(ex.credits)}</td>
                  <td>{ex.rec.enterprise ? 'Enterprise' : ex.rec.plan.name}</td>
                  <td>{ex.rec.extra > 0 ? num(ex.rec.extra) : '—'}</td>
                  <td><strong>{ex.rec.enterprise ? <bdi>≈ {money(ex.rec.cost)}</bdi> : money(ex.rec.cost)}</strong></td>
                  <td>{money(ex.perMessage, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="pl-ai-note">
          {L(
            'לחיצה על שורה טוענת אותה למחשבון. שורות Enterprise הן מחיר משוער לחבילה מותאמת לפי אותן מדרגות. המחירים לפני מע״מ, ללא דמי הודעות של Meta.',
            'Click a row to load it into the calculator. Enterprise rows are an indicative price for a tailored package at the same tiers. Prices exclude VAT and Meta message fees.'
          )}
        </p>
      </div>
    </CollapsibleSection>
  );
}
