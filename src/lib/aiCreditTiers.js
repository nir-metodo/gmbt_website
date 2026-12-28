// Gambot AI credits — volume (graduated) pricing for credits beyond the plan quota.
//
// Single source for the price list + the credit calculators. MUST mirror the backend billing:
//   Gambot-BE/Services/FirebaseService.cs → CREDITS_OVERAGE_TIER_END / CREDITS_OVERAGE_TIER_PRICE,
//   CreditsOverageCharge(), GetCreditsCapMaxStepsByPlan().
//
// Every 500-credit batch is priced by the tier its position in the month falls in (like tax brackets):
// going over by 1,000 credits costs exactly ₪78 (2 × ₪39), while a heavy user pays less per batch beyond
// 5,000 / 20,000 / 60,000 extra credits. Prices are ILS before VAT.

export const CREDITS_BATCH = 500;

export const AI_CREDIT_TIERS = [
  { upTo: 5000, price: 39 },
  { upTo: 20000, price: 25 },
  { upTo: 60000, price: 15 },
  { upTo: Infinity, price: 10 },
];

// Included credits / monthly price / the most a customer can approve beyond the plan (self-serve cap, ₪).
// Growth 4 steps, Pro 7 steps, Business 80 steps of ₪39 (GetCreditsCapMaxStepsByPlan).
export const AI_PLANS = [
  { key: 'growth', name: 'Growth', credits: 2500, price: 179, maxExtraNis: 4 * 39, storageGb: 2 },
  { key: 'pro', name: 'Pro', credits: 8000, price: 359, maxExtraNis: 7 * 39, storageGb: 10 },
  { key: 'business', name: 'Business', credits: 15000, price: 645, maxExtraNis: 80 * 39, storageGb: 50 },
];

// File storage beyond the plan's quota (₪ per extra GB / month) — same price on every plan.
export const STORAGE_EXTRA_GB_NIS = 5;

// ── Paprika — the AI agent that joins Zoom / Teams / Meet meetings ──────────────────────────────────────────────
// MUST mirror the backend metering: Gambot-BE/Services/MeetingAgentService.cs → RecallUsdPerHour, AiService.RecordExternalCost.
// 1 AI credit = $0.00125 of provider cost, and a meeting is metered at its TRUE cost (no free allowance on top of the plan):
//   • the joining bot + built-in transcription (Recall.ai list price: $0.50 + $0.15 per recorded hour) = $0.65 / hour
//   • the AI summary (GPT-4o on the transcript): measured ≈ 0.7 credit per meeting minute
// Only Pro and Business include Paprika (Growth does not).
export const CREDIT_COST_USD = 0.00125;
export const MEETING_BOT_USD_PER_HOUR = 0.65;
export const MEETING_AI_CREDITS_PER_MIN = 0.7;
export const MEETING_BOT_CREDITS_PER_MIN = MEETING_BOT_USD_PER_HOUR / 60 / CREDIT_COST_USD; // ≈ 8.67
export const MEETING_CREDITS_PER_MIN = MEETING_BOT_CREDITS_PER_MIN + MEETING_AI_CREDITS_PER_MIN; // ≈ 9.37
export const MEETING_PLANS = AI_PLANS.filter((p) => p.key !== 'growth');

// What a kept recording takes from the plan's file storage (MB per recorded hour).
// summary = transcript + summary only (nothing stored). Audio ≈ speech MP3 (~50 MB/h, estimate). Video = measured on real meetings
// (150–175 MB/h); screen-share-heavy meetings are bigger — Recall's docs quote up to ~1 GB/h for 720p, so that profile uses 900.
export const MEETING_RECORDING_MODES = [
  { value: 'summary', mbPerHour: 0, he: 'סיכום ותמלול בלבד — בלי הקלטה', en: 'Summary and transcript only — no recording' },
  { value: 'audio', mbPerHour: 50, he: 'הקלטת שמע (~50 MB לשעה)', en: 'Audio recording (~50 MB / hour)' },
  { value: 'video', mbPerHour: 160, he: 'הקלטת וידאו (~160 MB לשעה)', en: 'Video recording (~160 MB / hour)' },
  { value: 'video-heavy', mbPerHour: 900, he: 'וידאו עם שיתוף מסך (עד ~900 MB לשעה)', en: 'Video with screen sharing (up to ~900 MB / hour)' },
];

// Credits per average bot message by model (typical ~15k-token knowledge base, no cache discount).
export const AI_MODELS = [
  { value: 'gpt-6-luna', he: 'ChatGPT · GPT-6 Luna — מומלץ', en: 'ChatGPT · GPT-6 Luna — recommended', credits: 8.4 },
  { value: 'gpt-5-mini', he: 'ChatGPT · GPT-5 mini', en: 'ChatGPT · GPT-5 mini', credits: 8.4 },
  { value: 'claude-haiku-5-5', he: 'Claude · Haiku 5.5', en: 'Claude · Haiku 5.5', credits: 8.4 },
  { value: 'gemini-3.5-flash-lite', he: 'Gemini 3.5 Flash-Lite', en: 'Gemini 3.5 Flash-Lite', credits: 10.4 },
  { value: 'gpt-6.1-terra', he: 'ChatGPT · GPT-6.1 Terra — חזק', en: 'ChatGPT · GPT-6.1 Terra — strong', credits: 25.6 },
  { value: 'gemini-3.6-flash', he: 'Gemini 3.6 Flash', en: 'Gemini 3.6 Flash', credits: 38.4 },
  { value: 'claude-sonnet-5-5', he: 'Claude · Sonnet 5.5 — יקר', en: 'Claude · Sonnet 5.5 — expensive', credits: 46 },
  { value: 'claude-opus-5-5', he: 'Claude · Opus 5.5 — הכי יקר', en: 'Claude · Opus 5.5 — most expensive', credits: 92 },
];

// The three cheapest models (same credits per message) — the only ones the price-list calculator offers.
export const AI_MODELS_CHEAP = [...AI_MODELS].sort((a, b) => a.credits - b.credits).slice(0, 3);

/**
 * Charge for `extraCredits` beyond the plan, under the graduated tiers.
 * Returns { total, flat, rows } — `flat` = what the same credits cost at the first-tier price (no volume discount),
 * `rows` = the per-tier breakdown (only tiers that were actually used).
 */
export function chargeForExtraCredits(extraCredits) {
  const batches = Math.max(0, Math.ceil((Number(extraCredits) || 0) / CREDITS_BATCH));
  const rows = [];
  let done = 0;
  let total = 0;
  AI_CREDIT_TIERS.forEach((tier, i) => {
    if (done >= batches) return;
    const tierEnd = tier.upTo === Infinity ? Infinity : tier.upTo / CREDITS_BATCH;
    const take = Math.min(batches, tierEnd) - done;
    if (take <= 0) return;
    const from = i === 0 ? 0 : AI_CREDIT_TIERS[i - 1].upTo;
    rows.push({ tier: i, from, credits: take * CREDITS_BATCH, batches: take, price: tier.price, amount: take * tier.price });
    total += take * tier.price;
    done += take;
  });
  return { total, flat: batches * AI_CREDIT_TIERS[0].price, rows };
}

/**
 * The cheapest plan (price + tiered extra credits) that can cover `totalCredits` within the self-serve cap.
 * `enterprise: true` when even the biggest plan in `plans` can't cover it (a custom package - the flag name is internal, the plans are Growth / Pro / Business).
 * `plans` defaults to every plan; Paprika calculators pass MEETING_PLANS (Pro and Business).
 */
export function recommendPlan(totalCredits, plans = AI_PLANS) {
  const priced = plans.map((p) => {
    const extra = Math.max(0, totalCredits - p.credits);
    const charge = chargeForExtraCredits(extra);
    return { plan: p, extra, charge, addonPrice: charge.total, cost: p.price + charge.total, feasible: charge.total <= p.maxExtraNis };
  });
  const feasible = priced.filter((x) => x.feasible).sort((a, b) => a.cost - b.cost || a.plan.credits - b.plan.credits);
  if (feasible.length) return { enterprise: false, ...feasible[0] };
  const biggest = priced[priced.length - 1];
  return { enterprise: true, ...biggest, plan: { ...biggest.plan, name: 'Custom' } };
}
