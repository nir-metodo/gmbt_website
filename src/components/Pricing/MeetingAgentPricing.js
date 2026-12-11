'use client';
import React, { useMemo, useState } from 'react';
import { FaVideo, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  AI_CREDIT_TIERS,
  AI_MODELS_CHEAP,
  CREDITS_BATCH,
  MEETING_AI_CREDITS_PER_MIN,
  MEETING_BOT_CREDITS_PER_MIN,
  MEETING_CREDITS_PER_MIN,
  MEETING_PLANS,
  MEETING_RECORDING_MODES,
  STORAGE_EXTRA_GB_NIS,
  recommendPlan,
} from '@/lib/aiCreditTiers';
import CollapsibleSection from './CollapsibleSection';

const CONVERSION_RATE = 3.5; // ILS → USD for the English (international) view
const REF_MODEL = AI_MODELS_CHEAP[0]; // recommended model — credits per bot message when the calculator also counts bot messages
const WHATSAPP = 'https://wa.me/97233768997';
const MEETING_PRESETS = [5, 10, 20, 50, 100];
const LENGTH_EXAMPLES = [15, 30, 60, 90];
const MONTHS_KEPT = [1, 3, 6, 12];
const MAX_MEETINGS = 1000;
const MAX_MINUTES = 240;
const FIRST_TIER_NIS_PER_CREDIT = AI_CREDIT_TIERS[0].price / CREDITS_BATCH;

// Price list section: what a Paprika (AI agent in Zoom / Teams / Meet meetings) costs, in AI credits and in file storage.
// Numbers come from @/lib/aiCreditTiers, which mirrors the backend metering (a meeting is metered at its true provider cost,
// then priced by the same credit tiers as bot messages — Paprika is not an unlimited freebie inside the plan).
export default function MeetingAgentPricing({ onSignup, collapsible = false, defaultOpen = true }) {
  const { currentLanguage, isRTL } = useLanguage();
  const en = currentLanguage === 'en';
  const L = (he, enText) => (en ? enText : he);
  const Arrow = isRTL ? FaArrowLeft : FaArrowRight;

  const [meetings, setMeetings] = useState(20);
  const [minutes, setMinutes] = useState(30);
  const [mode, setMode] = useState('summary');
  const [monthsKept, setMonthsKept] = useState(3);
  const [botMessages, setBotMessages] = useState(0);

  const num = (n) => Number(n).toLocaleString(en ? 'en-US' : 'he-IL');
  const money = (ils, digits = 0) => (en
    ? `$${(ils / CONVERSION_RATE).toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`
    : `₪${Number(ils).toLocaleString('he-IL', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`);
  const gb = (n) => (n < 10 ? Number(n).toLocaleString(en ? 'en-US' : 'he-IL', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) : num(Math.round(n)));
  const creditsFor = (mins) => Math.ceil(mins * MEETING_CREDITS_PER_MIN);

  const calc = useMemo(() => {
    const m = Math.max(0, Number(meetings) || 0);
    const len = Math.max(0, Number(minutes) || 0);
    const msgs = Math.max(0, Number(botMessages) || 0);
    const totalMinutes = m * len;
    const hours = totalMinutes / 60;
    const meetingCredits = Math.ceil(totalMinutes * MEETING_CREDITS_PER_MIN);
    const botCredits = Math.ceil(msgs * REF_MODEL.credits);
    const credits = meetingCredits + botCredits;
    const rec = recommendPlan(credits, MEETING_PLANS);

    const rm = MEETING_RECORDING_MODES.find((x) => x.value === mode) || MEETING_RECORDING_MODES[0];
    const gbPerMonth = (hours * rm.mbPerHour) / 1024;
    const gbKept = gbPerMonth * monthsKept;
    const extraGb = Math.max(0, Math.ceil(gbKept - rec.plan.storageGb));
    const storageCost = extraGb * STORAGE_EXTRA_GB_NIS;
    const perMeetingCredits = creditsFor(len);
    return { m, len, msgs, totalMinutes, hours, meetingCredits, botCredits, credits, rec, rm, gbPerMonth, gbKept, extraGb, storageCost, perMeetingCredits };
  }, [meetings, minutes, mode, monthsKept, botMessages]);

  // One row per example volume (same meeting length / bot messages as the calculator).
  const examples = useMemo(() => {
    const len = Math.max(0, Number(minutes) || 0);
    const botCredits = Math.ceil(Math.max(0, Number(botMessages) || 0) * REF_MODEL.credits);
    return MEETING_PRESETS.map((m) => {
      const meetingCredits = Math.ceil(m * len * MEETING_CREDITS_PER_MIN);
      const credits = meetingCredits + botCredits;
      return { m, credits, rec: recommendPlan(credits, MEETING_PLANS) };
    });
  }, [minutes, botMessages]);

  const { rec } = calc;
  const extraRows = rec.charge.rows;
  const total = rec.cost + calc.storageCost;
  const storageOn = calc.rm.mbPerHour > 0;
  const recordedModes = MEETING_RECORDING_MODES.filter((x) => x.mbPerHour > 0);
  const botPerMin = MEETING_BOT_CREDITS_PER_MIN.toFixed(1);
  const aiPerMin = MEETING_AI_CREDITS_PER_MIN.toFixed(1);

  return (
    <CollapsibleSection
      id="paprika-pricing"
      ariaLabel={L('תמחור סוכן AI לפגישות Zoom', 'AI meeting agent pricing')}
      title={L('Paprika — סוכן AI לפגישות Zoom: כמה זה עולה?', 'Paprika — the AI agent for Zoom meetings: what does it cost?')}
      description={L(
        'Paprika מצטרף לפגישות Zoom / Teams / Google Meet, מתמלל ומסכם. הוא זמין בחבילות Pro ו-Business, והצריכה שלו נמדדת בקרדיטי AI ובשטח אחסון — באותם קרדיטים ובאותן מדרגות מחיר של בוט ה-AI.',
        'Paprika joins your Zoom / Teams / Google Meet meetings, transcribes and summarizes them. It is available on the Pro and Business plans, and its usage is metered in AI credits and file storage — the same credits and price tiers as the AI bot.'
      )}
      collapsible={collapsible}
      defaultOpen={defaultOpen}
      showLabel={L('הצג צריכת קרדיטים ואחסון ומחשבון', 'Show credits, storage and calculator')}
      hideLabel={L('הסתר', 'Hide')}
    >
      <div className="pl-ai-grid">
        {/* ── What a meeting consumes: credits + storage ── */}
        <div className="pl-ai-card">
          <h3><FaVideo aria-hidden="true" /> {L('מה פגישה צורכת', 'What a meeting consumes')}</h3>
          <div className="pl-ai-table-wrap">
            <table className="pl-ai-table pl-ai-table-examples pl-mt-table">
              <thead>
                <tr>
                  <th>{L('אורך הפגישה', 'Meeting length')}</th>
                  <th>{L('קרדיטים', 'Credits')}</th>
                  {MEETING_PLANS.map((p) => (
                    <th key={p.key}>{L(`פגישות ב-${p.name}`, `Meetings in ${p.name}`)}<br /><small>{num(p.credits)}</small></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LENGTH_EXAMPLES.map((len) => (
                  <tr key={len} onClick={() => setMinutes(len)} className={Number(minutes) === len ? 'is-active' : ''}>
                    <td>{L(`${len} דקות`, `${len} min`)}</td>
                    <td><strong><bdi dir="ltr">~{num(creditsFor(len))}</bdi></strong></td>
                    {MEETING_PLANS.map((p) => <td key={p.key}><bdi dir="ltr">~{num(Math.floor(p.credits / creditsFor(len)))}</bdi></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pl-ai-note">
            {L(
              <>* <bdi dir="ltr">≈ {botPerMin}</bdi> קרדיטים לדקה עבור הבוט המצטרף והתמלול + <bdi dir="ltr">≈ {aiPerMin}</bdi> לסיכום ה-AI = <bdi dir="ltr">≈ {MEETING_CREDITS_PER_MIN.toFixed(1)}</bdi> קרדיטים לדקת פגישה. הקרדיטים נמדדים לפי עלות הספקים בפועל ויורדים מאותה מכסה של בוט ה-AI והדוחות. מעבר למכסה — מדרגות המחיר שלמעלה.</>,
              <>* <bdi dir="ltr">≈ {botPerMin}</bdi> credits per minute for the joining bot and transcription + <bdi dir="ltr">≈ {aiPerMin}</bdi> for the AI summary = <bdi dir="ltr">≈ {MEETING_CREDITS_PER_MIN.toFixed(1)}</bdi> credits per meeting minute. Credits are metered at the providers&apos; real cost and come out of the same pool as the AI bot and reports. Beyond the plan, the price tiers above apply.</>
            )}
          </p>

          <h3 style={{ marginTop: 22 }}>💾 {L('אחסון הקלטות', 'Recording storage')}</h3>
          <div className="pl-ai-table-wrap">
            <table className="pl-ai-table pl-ai-table-examples pl-mt-table">
              <thead>
                <tr>
                  <th>{L('סוג הקלטה', 'Recording type')}</th>
                  <th>{L('MB לשעה', 'MB / hour')}</th>
                  {MEETING_PLANS.map((p) => (
                    <th key={p.key}>{L(`שעות ב-${p.name}`, `Hours in ${p.name}`)}<br /><small>{p.storageGb} GB</small></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recordedModes.map((r) => (
                  <tr key={r.value} onClick={() => setMode(r.value)} className={mode === r.value ? 'is-active' : ''}>
                    <td>{en ? r.en.split(' (')[0] : r.he.split(' (')[0]}</td>
                    <td>{r.value === 'video-heavy' ? <>{L('עד', 'up to')} {num(r.mbPerHour)}</> : <bdi dir="ltr">~{num(r.mbPerHour)}</bdi>}</td>
                    {MEETING_PLANS.map((p) => <td key={p.key}><bdi dir="ltr">~{num(Math.floor((p.storageGb * 1024) / r.mbPerHour))}</bdi></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pl-ai-note">
            {L(
              `* ברירת המחדל: בלי הקלטה ובלי צריכת אחסון — נשמרים רק תמלול וסיכום. הקלטה תופסת מקום ממכסת אחסון הקבצים המשותפת של החבילה; כל GB נוסף ${money(STORAGE_EXTRA_GB_NIS)} לחודש.`,
              `* By default nothing is recorded and no storage is used — only the transcript and summary are kept. A recording takes space from the plan's shared file-storage quota; each extra GB is ${money(STORAGE_EXTRA_GB_NIS)} / month.`
            )}
          </p>
          {!en && <p className="pl-ai-note">* המחירים אינם כוללים מע״מ</p>}
        </div>

        {/* ── Calculator ── */}
        <div className="pl-ai-card pl-ai-calc">
          <h3>🧮 {L('כמה זה יעלה לי בחודש?', 'What will it cost me per month?')}</h3>
          <div className="pl-ai-inputs">
            <label>
              <span>{L('פגישות בחודש', 'Meetings / month')}</span>
              <input
                type="number"
                min={0}
                max={MAX_MEETINGS}
                step={1}
                value={meetings}
                onChange={(e) => setMeetings(e.target.value === '' ? '' : Math.min(MAX_MEETINGS, Math.max(0, Number(e.target.value))))}
              />
            </label>
            <label>
              <span>{L('אורך פגישה ממוצע (דקות)', 'Average length (minutes)')}</span>
              <input
                type="number"
                min={0}
                max={MAX_MINUTES}
                step={5}
                value={minutes}
                onChange={(e) => setMinutes(e.target.value === '' ? '' : Math.min(MAX_MINUTES, Math.max(0, Number(e.target.value))))}
              />
            </label>
            <label className="pl-mt-wide">
              <span>{L('מה נשמר מהפגישה', 'What is kept from the meeting')}</span>
              <select value={mode} onChange={(e) => setMode(e.target.value)}>
                {MEETING_RECORDING_MODES.map((r) => <option key={r.value} value={r.value}>{en ? r.en : r.he}</option>)}
              </select>
            </label>
            <label>
              <span>{L('כמה חודשים שומרים הקלטות', 'Months recordings are kept')}</span>
              <select value={monthsKept} disabled={!storageOn} onChange={(e) => setMonthsKept(Number(e.target.value))}>
                {MONTHS_KEPT.map((mo) => <option key={mo} value={mo}>{mo === 1 ? L('חודש', '1 month') : L(`${mo} חודשים`, `${mo} months`)}</option>)}
              </select>
            </label>
            <label>
              <span>{L('הודעות בוט AI בחודש (אם יש)', 'AI bot messages / month (if any)')}</span>
              <input
                type="number"
                min={0}
                max={100000}
                step={500}
                value={botMessages}
                onChange={(e) => setBotMessages(e.target.value === '' ? '' : Math.min(100000, Math.max(0, Number(e.target.value))))}
              />
            </label>
          </div>
          <div className="pl-ai-presets" role="group" aria-label={L('כמות פגישות לדוגמה', 'Example meeting counts')}>
            {MEETING_PRESETS.map((p) => (
              <button key={p} type="button" className={Number(meetings) === p ? 'is-active' : ''} aria-pressed={Number(meetings) === p} onClick={() => setMeetings(p)}>
                {num(p)}
              </button>
            ))}
          </div>

          <div className="pl-ai-result">
            <div className="pl-ai-line">
              <span>{L('זמן פגישות בחודש', 'Meeting time / month')}</span>
              <strong>{L(`${num(calc.totalMinutes)} דקות`, `${num(calc.totalMinutes)} min`)} (<bdi dir="ltr">≈ {num(Math.round(calc.hours * 10) / 10)}</bdi> {L('שעות', 'h')})</strong>
            </div>
            <div className="pl-ai-line">
              <span>{L('קרדיטים לפגישות', 'Credits for meetings')}</span>
              <strong>{num(calc.meetingCredits)}</strong>
            </div>
            {calc.botCredits > 0 && (
              <div className="pl-ai-line">
                <span>{L('קרדיטים לבוט AI', 'Credits for the AI bot')}</span>
                <strong>{num(calc.botCredits)}</strong>
              </div>
            )}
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
                  'הצריכה גבוהה מהתקרה העצמית של חבילת Business, ולכן נבנית לכם חבילת Enterprise מותאמת. המחיר המשוער כאן לפי אותן מדרגות.',
                  'This usage is above the self-serve limit of the Business plan, so we build you a tailored Enterprise package. The price below is indicative, at the same tiers.'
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

            {storageOn && calc.hours > 0 && (
              <>
                <div className="pl-ai-line">
                  <span>{L('הקלטות חדשות בחודש', 'New recordings / month')}</span>
                  <strong><bdi>{gb(calc.gbPerMonth)} GB</bdi></strong>
                </div>
                <div className="pl-ai-line">
                  <span>{L(`אחסון אחרי ${monthsKept === 1 ? 'חודש' : `${monthsKept} חודשים`}`, `Storage after ${monthsKept === 1 ? '1 month' : `${monthsKept} months`}`)}</span>
                  <strong><bdi>{gb(calc.gbKept)} GB</bdi> / <bdi>{rec.plan.storageGb} GB</bdi> {L('במכסה', 'quota')}</strong>
                </div>
                {calc.extraGb > 0 && (
                  <ul className="pl-ai-breakdown">
                    <li>
                      <span>{L(`${num(calc.extraGb)} GB נוספים × ${money(STORAGE_EXTRA_GB_NIS)}`, `${num(calc.extraGb)} extra GB × ${money(STORAGE_EXTRA_GB_NIS)}`)}</span>
                      <span>{money(calc.storageCost)}</span>
                    </li>
                  </ul>
                )}
              </>
            )}

            <div className="pl-ai-total">
              <span>{rec.enterprise ? L('מחיר משוער לחודש (לפני מע״מ)', 'Indicative price / month (ex-VAT)') : L('סה״כ לחודש (לפני מע״מ)', 'Total / month (ex-VAT)')}</span>
              <strong>{rec.enterprise ? <bdi dir="ltr">≈ {money(total)}</bdi> : money(total)}</strong>
            </div>
            {calc.len > 0 && (
              <p className="pl-ai-note">
                {L(
                  <>פגישה של {num(calc.len)} דקות ≈ <bdi>{num(calc.perMeetingCredits)}</bdi> קרדיטים. מעבר לקרדיטים הכלולים בחבילה, זה ≈ </>,
                  <>A {num(calc.len)}-minute meeting ≈ <bdi>{num(calc.perMeetingCredits)}</bdi> credits. Beyond the credits included in your plan, that is ≈ </>
                )}
                <bdi>{money(calc.perMeetingCredits * FIRST_TIER_NIS_PER_CREDIT, 1)}</bdi>
                {L(' במדרגה הראשונה — והמחיר לקרדיט יורד ככל שהצריכה גדלה.', ' at the first tier — and the price per credit drops as usage grows.')}
              </p>
            )}
            {rec.enterprise && (
              <a className="pl-ai-wa" href={`${WHATSAPP}?text=${encodeURIComponent(L(`אני מעוניין בחבילת Enterprise עם ${num(calc.m)} פגישות Zoom בחודש`, `I'm interested in an Enterprise package with ${num(calc.m)} Zoom meetings a month`))}`} target="_blank" rel="noopener noreferrer">
                {L('קבלו הצעת מחיר בוואטסאפ', 'Get a quote on WhatsApp')} <Arrow aria-hidden="true" />
              </a>
            )}
          </div>

          <button type="button" className="pl-path-btn is-primary pl-ai-cta" onClick={onSignup}>
            {L('התחילו ניסיון חינם', 'Start a free trial')} <Arrow aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ── Examples: monthly cost by number of meetings ── */}
      <div className="pl-ai-card pl-ai-examples">
        <h3>{L('כמה זה עולה לפי כמות פגישות', 'Monthly cost by number of meetings')}</h3>
        <div className="pl-ai-table-wrap">
          <table className="pl-ai-table pl-ai-table-examples">
            <thead>
              <tr>
                <th>{L('פגישות בחודש', 'Meetings / month')}</th>
                <th>{L('קרדיטים', 'Credits')}</th>
                <th>{L('חבילה', 'Plan')}</th>
                <th>{L('קרדיטים נוספים', 'Extra credits')}</th>
                <th>{L('סה״כ לחודש', 'Total / month')}</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((ex) => (
                <tr key={ex.m} className={Number(meetings) === ex.m ? 'is-active' : ''} onClick={() => setMeetings(ex.m)}>
                  <td><strong>{num(ex.m)}</strong></td>
                  <td>{num(ex.credits)}</td>
                  <td>{ex.rec.enterprise ? 'Enterprise' : ex.rec.plan.name}</td>
                  <td>{ex.rec.extra > 0 ? num(ex.rec.extra) : '—'}</td>
                  <td><strong>{ex.rec.enterprise ? <bdi dir="ltr">≈ {money(ex.rec.cost)}</bdi> : money(ex.rec.cost)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="pl-ai-note">
          {L(
            `לפי אורך הפגישה שהוזן במחשבון (${num(Number(minutes) || 0)} דקות), בלי הקלטות ובלי אחסון נוסף. לחיצה על שורה טוענת אותה למחשבון. הצריכה בפועל משתנה לפי כמות הדיבור בפגישה; אם מופעלת יצירת טיוטת הצעת מחיר מהפגישה, מתווספת קריאת AI נוספת על אותו תמלול. המחירים לפני מע״מ.`,
            `Based on the meeting length entered in the calculator (${num(Number(minutes) || 0)} min), with no recordings and no extra storage. Click a row to load it into the calculator. Actual usage depends on how much is said in the meeting; if a quote draft is generated from the meeting, one more AI call runs on the same transcript. Prices exclude VAT.`
          )}
        </p>
      </div>
    </CollapsibleSection>
  );
}
