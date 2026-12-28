'use client';
import React, { useMemo, useState } from 'react';
import {
  FaArrowLeft, FaArrowRight, FaBookOpen, FaCalendarCheck, FaCheck, FaFileAlt, FaHeadset, FaInfoCircle,
  FaLanguage, FaLightbulb, FaPhoneAlt, FaPhoneVolume, FaRobot, FaStar, FaUserPlus, FaWallet,
} from 'react-icons/fa';
import { FaRocket } from 'react-icons/fa6';
import { useLanguage } from '@/contexts/LanguageContext';
import { AI_PLANS } from '@/lib/aiCreditTiers';
import {
  EXTENSION_PRICE, MAX_SELF_SERVE_MINUTES, MINUTE_BUNDLES,
  VOICE_AI_AUTO_RECHARGE, VOICE_AI_MINUTE_PRESETS, VOICE_AI_PER_MINUTE, VOICE_AI_TOPUP_OPTIONS,
  compareVoiceAiPlans, quoteVoiceAi, voiceAiBreakpoints, voiceAiMinutesForAmount,
} from '@/lib/telephonyPricing';
import CollapsibleSection from './CollapsibleSection';

const CONVERSION_RATE = 3.5; // ILS → USD for the English (international) view
const WHATSAPP = 'https://wa.me/97233768997';
const USERS_MAX = 500;
const MINUTES_INPUT_MAX = 100000; // typing more than this is clamped
const SLIDER_MAX = VOICE_AI_MINUTE_PRESETS[VOICE_AI_MINUTE_PRESETS.length - 1];
const CHEAPEST_BUNDLE = MINUTE_BUNDLES[0];
// Same icons / colors as the plan cards at the top of the page.
const PLAN_UI = {
  growth: { icon: FaLightbulb, color: '#3b82f6' },
  pro: { icon: FaStar, color: '#10b981' },
  business: { icon: FaRocket, color: '#8b5cf6' },
};

const CAPABILITIES = [
  { icon: FaPhoneVolume, he: 'מענה טלפוני אוטומטי 24/7', en: 'Automatic phone answering, 24/7' },
  { icon: FaLanguage, he: 'זיהוי שפת המתקשר ומענה רב-לשוני', en: "Detects the caller's language and answers in it" },
  { icon: FaBookOpen, he: 'מענה על שאלות מתוך מאגר הידע של העסק', en: 'Answers questions from your business knowledge base' },
  { icon: FaUserPlus, he: 'איסוף פרטי לקוחות ולידים', en: 'Collects customer details and leads' },
  { icon: FaCalendarCheck, he: 'קביעת תורים בהתאם להגדרות', en: 'Books appointments according to your settings' },
  { icon: FaHeadset, he: 'העברת שיחה לנציג אנושי', en: 'Transfers the call to a human agent' },
  { icon: FaFileAlt, he: 'תמלול, הקלטה וסיכום שיחות בהתאם להגדרות המערכת', en: 'Call transcription, recording and summaries according to your system settings' },
];

// Price list section: the voice AI agent (answers regular phone calls through the PBX) - prepaid, per call minute, by plan.
// Prices come from @/lib/telephonyPricing (rates, top-ups, defaults) and @/lib/aiCreditTiers (plan prices).
// Price list only: the backend does not meter or bill the voice agent yet.
export default function VoiceAiPricing({ onSignup, collapsible = false, defaultOpen = true, level = 2 }) {
  const { currentLanguage, isRTL } = useLanguage();
  const en = currentLanguage === 'en';
  const L = (he, enText) => (en ? enText : he);
  const Arrow = isRTL ? FaArrowLeft : FaArrowRight;

  const [planKey, setPlanKey] = useState(AI_PLANS[0].key);
  const [extensions, setExtensions] = useState(1);
  const [aiMinutes, setAiMinutes] = useState(500);
  const [regularMinutes, setRegularMinutes] = useState(0);

  const num = (n) => Number(n).toLocaleString(en ? 'en-US' : 'he-IL');
  const money = (ils, digits = 0) => (en
    ? `$${(ils / CONVERSION_RATE).toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`
    : `₪${Number(ils).toLocaleString('he-IL', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`);
  // Cents only when the ILS amount has them (a total such as 118.5 shows as ₪118.50, 445 as ₪445).
  const moneyAuto = (ils) => money(ils, !en && Math.round(ils * 100) % 100 !== 0 ? 2 : 0);
  const rateParts = (ils) => ({ currency: en ? '$' : '₪', amount: (en ? ils / CONVERSION_RATE : ils).toFixed(2) });
  const joinOr = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${L('או', 'or')} ${items[items.length - 1]}`);
  const clampInput = (setter, max) => (e) => setter(e.target.value === '' ? '' : Math.min(max, Math.max(0, Number(e.target.value))));

  const quote = useMemo(
    () => quoteVoiceAi({ planKey, extensions, aiMinutes, regularMinutes }),
    [planKey, extensions, aiMinutes, regularMinutes]
  );
  const compare = useMemo(
    () => compareVoiceAiPlans({ extensions, aiMinutes, regularMinutes }),
    [extensions, aiMinutes, regularMinutes]
  );
  const breakpoints = useMemo(() => voiceAiBreakpoints(), []);

  const { best } = compare;
  const isBest = quote.total - best.total < 0.005;
  const extParts = en ? { currency: '$', amount: Math.round(EXTENSION_PRICE / CONVERSION_RATE) } : { currency: '₪', amount: EXTENSION_PRICE };
  const rechargesPerMonth = quote.aiTotal > 0 ? Math.ceil(quote.aiTotal / VOICE_AI_AUTO_RECHARGE.amount) : 0;
  const waText = L(
    `אני מעוניין בסוכן AI קולי: חבילת ${quote.plan.name}, ${num(quote.users)} שלוחות, ${num(quote.aiMinutes)} דקות AI בחודש`,
    `I'm interested in the voice AI agent: ${quote.plan.name} plan, ${num(quote.users)} extensions, ${num(quote.aiMinutes)} AI minutes a month`
  );

  // Where each plan becomes the cheapest (subscription + voice minutes only): Growth up to 1,800 · Pro 1,800–2,860 · Business over 2,860.
  // Name and range are kept as separate pieces so mixed Hebrew / English / digits never reorder when the line wraps.
  const breakpointItems = breakpoints.map((step, i) => {
    const next = breakpoints[i + 1];
    const items = i === 0 ? [{ name: step.from.name, range: `${L('עד', 'up to')} ${num(step.minutes)}` }] : [];
    items.push({ name: step.to.name, range: next ? `${num(step.minutes)}–${num(next.minutes)}` : `${L('מעל', 'over')} ${num(step.minutes)}` });
    return items;
  }).flat();

  return (
    <CollapsibleSection
      id="voice-ai-pricing"
      ariaLabel={L('סוכן AI קולי – מענה אוטומטי לשיחות טלפון', 'Voice AI agent – automatic phone answering')}
      title={L('סוכן AI קולי – מענה אוטומטי לשיחות טלפון', 'Voice AI agent – automatic phone answering')}
      description={L(
        <>סוכן AI שעונה לשיחות הטלפון של העסק — 24/7 ובכל שפה. משלמים רק על דקות שיחה בפועל, מיתרה שנטענת מראש: {AI_PLANS.map((p, i) => (
          <React.Fragment key={p.key}>{i > 0 && ' · '}<bdi>{p.name} {money(VOICE_AI_PER_MINUTE[p.key], 2)}</bdi></React.Fragment>
        ))} לדקה, לפני מע״מ.</>,
        <>An AI agent that answers your business phone calls — 24/7, in any language. You pay only for actual call minutes, from a balance you load in advance: {AI_PLANS.map((p, i) => (
          <React.Fragment key={p.key}>{i > 0 && ' · '}<bdi>{p.name} {money(VOICE_AI_PER_MINUTE[p.key], 2)}</bdi></React.Fragment>
        ))} per minute, before VAT.</>
      )}
      collapsible={collapsible}
      defaultOpen={defaultOpen}
      showLabel={L('הצג מחירים, יכולות ומחשבון', 'Show pricing, capabilities and calculator')}
      hideLabel={L('הסתר', 'Hide')}
      level={level}
    >
      {/* ── What the agent does ── */}
      <ul className="pl-vai-caps" aria-label={L('יכולות הסוכן הקולי', 'Voice agent capabilities')}>
        {CAPABILITIES.map(({ icon: Icon, he, en: enText }) => (
          <li key={he} className="pl-vai-cap"><Icon aria-hidden="true" /> {L(he, enText)}</li>
        ))}
      </ul>

      {/* ── Price per call minute, by plan + the PBX connection ── */}
      <h3 className="pl-vai-h3">{L('תעריף לדקת שיחה — לפי חבילת המנוי', 'Price per call minute — by your subscription plan')}</h3>
      <div className="pl-tel-grid pl-vai-rates">
        {AI_PLANS.map((p) => {
          const Icon = PLAN_UI[p.key].icon;
          const price = rateParts(VOICE_AI_PER_MINUTE[p.key]);
          return (
            <div key={p.key} className="pl-tel-card">
              <span className="pl-tel-icon" style={{ color: PLAN_UI[p.key].color }}><Icon aria-hidden="true" /></span>
              <h3>{p.name}</h3>
              <div className="pl-tel-price">
                <span className="pl-tel-currency">{price.currency}</span>
                <span className="pl-tel-amount">{price.amount}</span>
              </div>
              <span className="pl-tel-unit">{L('לדקת שיחה', 'per call minute')}</span>
            </div>
          );
        })}
        <div className="pl-tel-card">
          <span className="pl-tel-icon"><FaPhoneAlt aria-hidden="true" /></span>
          <h3>{L('חיבור למרכזייה', 'PBX connection')}</h3>
          <div className="pl-tel-price">
            <span className="pl-tel-currency">{extParts.currency}</span>
            <span className="pl-tel-amount">{extParts.amount}</span>
          </div>
          <span className="pl-tel-unit">{L('לשלוחה / חודש', 'per extension / month')}</span>
        </div>
      </div>
      <p className="pl-ai-note pl-vai-rates-note">
        {L(
          'מחיר הדקה כולל טלפוניה, עיבוד AI, זיהוי דיבור והפקת קול. כל המחירים לפני מע״מ.',
          'The per-minute price includes telephony, AI processing, speech recognition and voice generation. All prices are before VAT.'
        )}
      </p>

      <div className="pl-ai-grid pl-vai-main">
        {/* ── How the prepaid balance works ── */}
        <div className="pl-ai-card">
          <h3><FaWallet aria-hidden="true" /> {L('תשלום מראש — Pay As You Go', 'Prepaid — Pay As You Go')}</h3>
          <ul className="pl-vai-steps">
            <li>
              {L(
                `טוענים יתרה מראש: ${joinOr(VOICE_AI_TOPUP_OPTIONS.map((a) => money(a)))} (לפני מע״מ). המע״מ מתווסף בעת חיוב אמצעי התשלום.`,
                `Load a balance in advance: ${joinOr(VOICE_AI_TOPUP_OPTIONS.map((a) => money(a)))} (before VAT). VAT is added when your payment method is charged.`
              )}
            </li>
            <li>
              {L(
                'כל שיחה של הסוכן מורידה מהיתרה את הדקות בפועל × תעריף החבילה. היתרה משותפת לכל הסוכנים הקוליים בארגון.',
                'Every voice-agent call deducts the actual minutes × your plan rate from the balance. The balance is shared by all voice agents in the organization.'
              )}
            </li>
            <li>
              {L(
                `טעינה אוטומטית: כשהיתרה מגיעה לסף (ברירת מחדל ${money(VOICE_AI_AUTO_RECHARGE.threshold)}) או יורדת מתחתיו, נטענים אוטומטית ${money(VOICE_AI_AUTO_RECHARGE.amount)} (ברירת מחדל) מאמצעי התשלום השמור. אפשר לבחור סכום וסף אחרים.`,
                `Auto-recharge: when the balance reaches the threshold (default ${money(VOICE_AI_AUTO_RECHARGE.threshold)}) or drops below it, your saved payment method is charged automatically (default ${money(VOICE_AI_AUTO_RECHARGE.amount)}). You can choose a different amount and threshold.`
              )}
            </li>
            <li>
              {L(
                'יתרה שלא נוצלה נשמרת — אין מכסה חודשית, והיתרה לא מתאפסת בסוף החודש.',
                'Unused balance is kept — there is no monthly allowance and the balance never resets at the end of the month.'
              )}
            </li>
          </ul>

          <h4 className="pl-vai-h4">{L('כמה דקות קונה כל טעינה', 'How many minutes each top-up buys')}</h4>
          <table className="pl-ai-table pl-ai-table-examples pl-tel-table pl-vai-table">
            <thead>
              <tr>
                <th>{L('טעינה (לפני מע״מ)', 'Top-up (before VAT)')}</th>
                {AI_PLANS.map((p) => <th key={p.key}>{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {VOICE_AI_TOPUP_OPTIONS.map((amount) => (
                <tr key={amount}>
                  <td><strong>{money(amount)}</strong></td>
                  {AI_PLANS.map((p) => <td key={p.key}><bdi>≈ {num(voiceAiMinutesForAmount(amount, p.key))}</bdi></td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="pl-ai-note">
            {L('הדקות מחושבות לפי תעריף כל חבילה, בדקות שיחה עם הסוכן הקולי.', 'Minutes are calculated at each plan rate, in voice-agent call minutes.')}
          </p>
          {!en && <p className="pl-ai-note">* המחירים אינם כוללים מע״מ</p>}
        </div>

        {/* ── Calculator ── */}
        <div className="pl-ai-card pl-ai-calc">
          <h3>🧮 {L('כמה זה יעלה לי בחודש?', 'What will it cost me per month?')}</h3>

          <div className="pl-vai-field">
            <span className="pl-vai-label" id="vai-plan-label">{L('חבילת המנוי', 'Subscription plan')}</span>
            <div className="pl-vai-plans" role="group" aria-labelledby="vai-plan-label">
              {AI_PLANS.map((p) => (
                <button key={p.key} type="button" className={`pl-vai-plan${p.key === planKey ? ' is-active' : ''}`} aria-pressed={p.key === planKey} onClick={() => setPlanKey(p.key)}>
                  <strong>{p.name}</strong>
                  <small><bdi>{money(p.price)}</bdi> {L('לחודש', '/ month')}</small>
                  <small><bdi>{money(VOICE_AI_PER_MINUTE[p.key], 2)}</bdi> {L('לדקה', '/ min')}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="pl-ai-inputs">
            <label>
              <span>{L('שלוחות (חיבור למרכזייה)', 'Extensions (PBX connection)')}</span>
              <input type="number" min={0} max={USERS_MAX} step={1} value={extensions} onChange={clampInput(setExtensions, USERS_MAX)} />
            </label>
            <label>
              <span>{L('דקות סוכן AI בחודש', 'Voice AI minutes / month')}</span>
              <input type="number" min={0} max={MINUTES_INPUT_MAX} step={100} value={aiMinutes} onChange={clampInput(setAiMinutes, MINUTES_INPUT_MAX)} />
            </label>
          </div>
          <input
            className="pl-ai-slider"
            type="range"
            min={0}
            max={SLIDER_MAX}
            step={100}
            value={Math.min(SLIDER_MAX, Number(aiMinutes) || 0)}
            onChange={(e) => setAiMinutes(Number(e.target.value))}
            aria-label={L('דקות סוכן AI בחודש', 'Voice AI minutes / month')}
          />
          <div className="pl-ai-presets" role="group" aria-label={L('כמויות לדוגמה', 'Example volumes')}>
            {VOICE_AI_MINUTE_PRESETS.map((p) => (
              <button key={p} type="button" className={Number(aiMinutes) === p ? 'is-active' : ''} aria-pressed={Number(aiMinutes) === p} onClick={() => setAiMinutes(p)}>
                {num(p)}
              </button>
            ))}
          </div>
          <div className="pl-ai-inputs pl-vai-regular">
            <label className="pl-mt-wide">
              <span>{L('דקות שיחה רגילות בחודש (אם צריך)', 'Regular call minutes / month (if needed)')}</span>
              <input type="number" min={0} max={MINUTES_INPUT_MAX} step={100} value={regularMinutes} onChange={clampInput(setRegularMinutes, MINUTES_INPUT_MAX)} />
            </label>
            <small className="pl-vai-hint pl-mt-wide">
              {L(
                'שיחות של נציגים אנושיים, כולל המשך שיחה אחרי העברה מהסוכן. דקות סוכן ה-AI לא נספרות כאן.',
                'Calls handled by human agents, including the rest of a call after a hand-off from the agent. Voice AI minutes are not counted here.'
              )}
            </small>
          </div>

          <div className="pl-ai-result">
            <div className="pl-ai-line">
              <span>{L('מנוי חודשי', 'Monthly subscription')} · <bdi>{quote.plan.name}</bdi></span>
              <strong>{moneyAuto(quote.subscription)}</strong>
            </div>
            <div className="pl-ai-line">
              <span>{L('שלוחות', 'Extensions')}</span>
              <strong><bdi>{num(quote.users)} × {money(EXTENSION_PRICE)}</bdi> = {money(quote.extensionsTotal)}</strong>
            </div>
            <div className="pl-ai-line">
              <span>{L('דקות סוכן AI (מהיתרה)', 'Voice AI minutes (from the balance)')}</span>
              <strong><bdi>{num(quote.aiMinutes)} × {money(quote.rate, en ? 3 : 2)}</bdi> = {moneyAuto(quote.aiTotal)}</strong>
            </div>
            {quote.regularMinutes > 0 && (
              <div className="pl-ai-line">
                <span>{L('בנק דקות רגיל', 'Regular minute bundle')}</span>
                <strong>
                  {quote.bundle
                    ? <><bdi>{num(quote.bundle.minutes)} {L('דקות', 'min')}</bdi> · {money(quote.bundle.price)}</>
                    : L(`מעל ${num(MAX_SELF_SERVE_MINUTES)} — מחיר מותאם`, `Over ${num(MAX_SELF_SERVE_MINUTES)} — custom price`)}
                </strong>
              </div>
            )}
            <div className="pl-ai-line pl-vai-addon">
              <span>{L('תוספת חודשית — טלפוניה וסוכן קולי', 'Monthly add-on — telephony and voice agent')}</span>
              <strong>{moneyAuto(quote.addition)}</strong>
            </div>
            {quote.custom && (
              <>
                <p className="pl-ai-notice">
                  {L(
                    `מעל ${num(MAX_SELF_SERVE_MINUTES)} דקות רגילות בחודש בונים חבילה מותאמת — בנק הדקות הרגיל לא נכלל בסכום.`,
                    `Above ${num(MAX_SELF_SERVE_MINUTES)} regular minutes a month we build a tailored package — the regular minute bundle is not included in the total.`
                  )}
                </p>
                <a className="pl-ai-wa" href={`${WHATSAPP}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer">
                  {L('קבלו הצעת מחיר בוואטסאפ', 'Get a quote on WhatsApp')} <Arrow aria-hidden="true" />
                </a>
              </>
            )}
            <div className="pl-ai-total">
              <span>{L('סה״כ לחודש (לפני מע״מ)', 'Total / month (ex-VAT)')}</span>
              <strong>{moneyAuto(quote.total)}</strong>
            </div>
            <p className="pl-ai-note">
              {L(
                'דקות סוכן ה-AI יורדות מיתרה שנטענה מראש, לפי שימוש בפועל — זו הערכה ולא חיוב חודשי קבוע. הן לא מנוכות מקרדיטי ה-AI ולא מבנק הדקות הרגיל.',
                'Voice AI minutes come out of a prepaid balance by actual use — this is an estimate, not a fixed monthly charge. They are not deducted from your AI credits or from the regular minute bundle.'
              )}
              {rechargesPerMonth > 0 && (
                <> {L(
                  `בטעינה אוטומטית של ${money(VOICE_AI_AUTO_RECHARGE.amount)}: ≈ ${num(rechargesPerMonth)} טעינות בחודש.`,
                  `With a ${money(VOICE_AI_AUTO_RECHARGE.amount)} auto-recharge: ≈ ${num(rechargesPerMonth)} recharge${rechargesPerMonth === 1 ? '' : 's'} a month.`
                )}</>
              )}
            </p>
          </div>

          {quote.aiMinutes > 0 && (
            <div className="pl-vai-compare">
              <h4 className="pl-vai-h4">{L('איזו חבילה משתלמת ביותר להיקף הזה?', 'Which plan is the best value for this volume?')}</h4>
              <ul className="pl-vai-rank">
                {compare.rows.map((row) => (
                  <li key={row.plan.key}>
                    <button type="button" className={`${row.plan.key === planKey ? 'is-active ' : ''}${row.plan.key === best.plan.key ? 'is-best' : ''}`} aria-pressed={row.plan.key === planKey} onClick={() => setPlanKey(row.plan.key)}>
                      <span>
                        <bdi>{row.plan.name}</bdi>
                        {row.plan.key === best.plan.key && <em className="pl-vai-badge">{L('המשתלמת ביותר', 'Best value')}</em>}
                      </span>
                      <strong>{moneyAuto(row.total)}</strong>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="pl-ai-note">
                {isBest
                  ? <b className="pl-ai-saving">{L(`✓ ${quote.plan.name} היא החבילה המשתלמת ביותר להיקף הזה.`, `✓ ${quote.plan.name} is the best-value plan for this volume.`)}</b>
                  : <>{L('מומלץ לעבור ל-', 'Consider switching to ')}<bdi>{best.plan.name}</bdi> — <b className="pl-ai-saving">{L(`חיסכון של ${moneyAuto(quote.total - best.total)} בחודש`, `you save ${moneyAuto(quote.total - best.total)} per month`)}</b>.</>}
              </p>
              {breakpointItems.length > 0 && (
                <div className="pl-vai-bp">
                  <span className="pl-vai-bp-title">{L('הזולה ביותר לפי דקות AI בחודש (מנוי + דקות הסוכן בלבד):', 'Cheapest by monthly voice AI minutes (subscription + voice minutes only):')}</span>
                  <ul className="pl-vai-bp-list">
                    {breakpointItems.map(({ name, range }) => (
                      <li key={name}><bdi className="pl-vai-bp-name">{name}</bdi><bdi>{range}</bdi></li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="pl-ai-note">
                {L('החבילות נבדלות גם בקרדיטי AI, משתמשים ויכולות — ההמלצה מתחשבת בעלות בלבד.', 'Plans also differ in AI credits, users and features — this recommendation looks at cost only.')}
              </p>
            </div>
          )}

          <button type="button" className="pl-path-btn is-primary pl-ai-cta" onClick={onSignup}>
            {L('התחילו עכשיו', 'Get started')} <Arrow aria-hidden="true" />
          </button>
          <a className="pl-path-btn pl-ai-cta pl-vai-cta2" href={`${WHATSAPP}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer">
            {L('דברו איתנו בוואטסאפ', 'Talk to us on WhatsApp')}
          </a>
          <p className="pl-ai-note">
            {L('הסוכן הקולי בתשלום מראש ואינו כלול בתקופת הניסיון החינמית.', 'The voice agent is prepaid and is not part of the free trial.')}
          </p>
        </div>
      </div>

      {/* ── Regular call vs. voice AI call ── */}
      <h3 className="pl-vai-h3">{L('שיחה רגילה לעומת שיחה עם סוכן AI — מה ההבדל?', 'Regular call vs. voice AI call — what is the difference?')}</h3>
      <div className="pl-ai-grid pl-vai-vs-grid">
        <div className="pl-ai-card">
          <h3><FaHeadset aria-hidden="true" /> {L('שיחה רגילה — נציג אנושי', 'Regular call — a human agent')}</h3>
          <ul className="pl-vai-vs">
            <li>
              <span>{L('מי עונה', 'Who answers')}</span>
              <strong>{L('נציג אנושי, דרך שלוחה', 'A human agent, through an extension')}</strong>
            </li>
            <li>
              <span>{L('איך משלמים', 'How you pay')}</span>
              <strong>
                {L(
                  `${money(EXTENSION_PRICE)} לשלוחה בחודש + חבילת דקות חודשית משותפת (החל מ-${money(CHEAPEST_BUNDLE.price)})`,
                  `${money(EXTENSION_PRICE)} per extension a month + a shared monthly minute bundle (from ${money(CHEAPEST_BUNDLE.price)})`
                )}
              </strong>
            </li>
            <li>
              <span>{L('מאיפה יורדות הדקות', 'Where the minutes come from')}</span>
              <strong>{L('מבנק דקות הטלפוניה', 'The telephony minute bundle')}</strong>
            </li>
          </ul>
        </div>
        <div className="pl-ai-card pl-vai-ai-card">
          <h3><FaRobot aria-hidden="true" /> {L('שיחה עם סוכן AI קולי', 'Call with the voice AI agent')}</h3>
          <ul className="pl-vai-vs">
            <li>
              <span>{L('מי עונה', 'Who answers')}</span>
              <strong>{L('סוכן AI זמין 24/7 ובכל שפה', 'An AI agent — 24/7, in any language')}</strong>
            </li>
            <li>
              <span>{L('איך משלמים', 'How you pay')}</span>
              <strong>
                {L(
                  `דקות בפועל × תעריף החבילה, מיתרה שנטענת מראש (+ ${money(EXTENSION_PRICE)} לשלוחה בחודש)`,
                  `Actual minutes × your plan rate, from a prepaid balance (+ ${money(EXTENSION_PRICE)} per extension a month)`
                )}
              </strong>
            </li>
            <li>
              <span>{L('מאיפה יורדות הדקות', 'Where the minutes come from')}</span>
              <strong>{L('מיתרת הסוכן הקולי בלבד — לא מקרדיטי ה-AI ולא מבנק דקות הטלפוניה', 'The voice-agent balance only — not your AI credits and not the telephony minute bundle')}</strong>
            </li>
            <li>
              <span>{L('העברה לנציג אנושי', 'Hand-off to a human agent')}</span>
              <strong>
                {L(
                  'עד סיום פעילות הסוכן — מהיתרה. מרגע ההעברה — המשך השיחה מבנק דקות הטלפוניה הרגיל. אין חיוב כפול על אותו מקטע שיחה.',
                  'Until the agent finishes — from the balance. From the hand-off — the rest of the call from the regular telephony minute bundle. The same call segment is never charged twice.'
                )}
              </strong>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Good to know ── */}
      <div className="pl-ai-card pl-vai-know-card">
        <h3><FaInfoCircle aria-hidden="true" /> {L('חשוב לדעת', 'Good to know')}</h3>
        <ul className="pl-vai-know">
          {[
            L(
              'הפעלת הסוכן הקולי דורשת אמצעי תשלום תקין והסכמה לטעינה אוטומטית. כל עוד השירות פעיל, אי אפשר לבטל את הטעינה האוטומטית.',
              'Enabling the voice agent requires a valid payment method and your consent to auto-recharge. While the service is active, auto-recharge cannot be switched off.'
            ),
            L(
              'אם טעינה אוטומטית נכשלת — תקבלו התראה, הסוכן ימשיך לענות כל עוד יש יתרה, ושיחות AI חדשות ייחסמו רק כשהיתרה נגמרת. המרכזייה והוואטסאפ ממשיכים לפעול כרגיל.',
              'If an auto-recharge fails you are notified, the agent keeps answering while there is balance, and new AI calls are blocked only when the balance runs out. Your PBX and WhatsApp keep working as usual.'
            ),
            L(
              'הסוכן הקולי בתשלום מראש ואינו כלול בתקופת הניסיון החינמית.',
              'The voice agent is prepaid and is not part of the free trial.'
            ),
            L(
              'הקמה עצמאית ללא דמי הקמה. שירותי הקמה והטמעה מקצועיים — בתשלום נפרד.',
              'Self-setup has no setup fee. Professional setup and onboarding services are billed separately.'
            ),
            L(
              'מדובר בשיחות טלפון רגילות דרך המרכזייה, ולא בשיחות קוליות בוואטסאפ.',
              'These are regular phone calls through the PBX — not WhatsApp voice calls.'
            ),
          ].map((text) => (
            <li key={text}><FaCheck aria-hidden="true" /> <span>{text}</span></li>
          ))}
        </ul>
      </div>
    </CollapsibleSection>
  );
}
