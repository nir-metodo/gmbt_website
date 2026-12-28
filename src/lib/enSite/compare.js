/**
 * Comparison pages (/en/compare/**): the Gambot side of every row is written ONCE here, from the same sources the pricing page uses,
 * and the competitor side comes from src/lib/comparisons/<name>.js (pure data, each fact with a source and a date).
 *
 * Gambot figures inside the competitor data files are tokens ({{price.growth}}, {{users.business}} ...) filled from usdPlans.js, so
 * a price or allowance change in one place changes every comparison page. Pure data + pure functions: loadable by plain Node
 * (scripts/regression/check-facts.js) and by Next.
 */
import { USD_PLANS, INCLUDED_ROWS, annualMonthlyDisplayUsd, formatUsd } from '../pricing/usdPlans.js';
import { TRIAL_TERMS, META_FEES_NOTE } from './content.js';
import { COEXISTENCE_FACTS } from '../facts/coexistence.js';
import { WATI } from '../comparisons/wati.js';
import { DIALOG360 } from '../comparisons/360dialog.js';
import { RESPONDIO } from '../comparisons/respond-io.js';
import { AISENSY } from '../comparisons/aisensy.js';

export const COMPARE_HUB = {
  path: '/en/compare/',
  title: 'Compare Gambot with Other WhatsApp Business Platforms',
  description: 'How Gambot compares with other WhatsApp Business platforms on price, trial, users, API, MCP and Coexistence. Every figure is sourced and dated.',
  h1: 'How Gambot compares with other WhatsApp Business platforms',
};

/** A comparison older than this shows a "check current terms" notice (the plan: review after 120 days or take it out of the sitemap). */
export const STALE_AFTER_DAYS = 120;

const PLAN_KEYS = ['growth', 'pro', 'business'];

function includedRow(label) {
  const row = INCLUDED_ROWS.find((r) => r.label === label);
  if (!row) throw new Error(`usdPlans.js has no included row "${label}"`);
  return row;
}

function buildTokens() {
  const t = {};
  USD_PLANS.forEach((plan, i) => {
    const key = PLAN_KEYS[i];
    t[`price.${key}`] = formatUsd(plan.monthly);
    t[`annual.${key}`] = formatUsd(annualMonthlyDisplayUsd(plan.monthly));
  });
  const rows = [
    ['users', 'Team users'],
    ['broadcasts', 'Broadcast messages per month'],
    ['contacts', 'Contacts'],
    ['apiCredits', 'API and MCP credits per month'],
    ['aiCredits', 'AI credits per month'],
  ];
  for (const [key, label] of rows) {
    includedRow(label).values.forEach((v, i) => { t[`${key}.${PLAN_KEYS[i]}`] = v; });
  }
  const support = includedRow('Support').values;
  t['reply.pro'] = (support[1].match(/within (\d+) hours/) || [])[1];
  t['reply.business'] = (support[2].match(/within (\d+) hours/) || [])[1];
  t['trial.days'] = (TRIAL_TERMS.match(/(\d+)-day free trial/) || [])[1];
  t['coexistence.months'] = String(COEXISTENCE_FACTS.chatHistoryMonths);
  return t;
}

/** Every value the comparison data files may use as {{token}}. */
export const GAMBOT_TOKENS = buildTokens();

export function fill(text) {
  return String(text).replace(/\{\{([\w.]+)\}\}/g, (match, key) => {
    if (!GAMBOT_TOKENS[key]) throw new Error(`Unknown comparison token ${match}`);
    return GAMBOT_TOKENS[key];
  });
}

/** The Gambot column. Row ids are shared by every comparison; a competitor lists only the rows it has a sourced fact for. */
export const TOPICS = {
  model: {
    label: 'How it is priced',
    gambot: 'Per workspace, by plan. One WhatsApp number is included on every plan, with the inbox, bots, broadcasts, AI and CRM. Meta charges its messaging fees separately.',
  },
  price: {
    label: 'Starting price',
    gambot: 'Growth {{price.growth}}, Pro {{price.pro}} and Business {{price.business}} per month, billed monthly. About {{annual.growth}}, {{annual.pro}} and {{annual.business}} per month when billed yearly.',
  },
  trial: {
    label: 'Free trial',
    gambot: '{{trial.days}} days, no credit card, when you connect your own number or use WhatsApp Coexistence. A new number bought from Gambot is prepaid, with no trial.',
  },
  users: {
    label: 'Team users included',
    gambot: '{{users.growth}} on Growth, {{users.pro}} on Pro and {{users.business}} on Business. Additional users are an add-on.',
  },
  messageFees: {
    label: 'WhatsApp message fees',
    gambot: META_FEES_NOTE,
  },
  product: {
    label: 'What is included',
    gambot: 'Shared team inbox, broadcasts and campaigns, no-code bots, workflow automation, AI bots and lead management on every plan, plus the REST API.',
  },
  api: {
    label: 'API and webhooks',
    gambot: 'REST API and webhooks on every plan, with {{apiCredits.growth}}, {{apiCredits.pro}} and {{apiCredits.business}} API and MCP credits per month.',
  },
  mcp: {
    label: 'MCP server for AI agents',
    gambot: 'Yes, on every plan. A hosted server with OAuth 2.0 or a bearer token. An AI agent can create a free-trial account through the onboarding endpoint without a token.',
  },
  coexistence: {
    label: 'WhatsApp Coexistence',
    gambot: 'Yes, where Meta offers it. Syncs contacts and up to {{coexistence.months}} months of one-to-one chat history during onboarding, with your approval.',
  },
  ai: {
    label: 'AI agents and credits',
    gambot: 'AI bots and lead management on every plan, with {{aiCredits.growth}}, {{aiCredits.pro}} and {{aiCredits.business}} AI credits per month.',
  },
  channels: {
    label: 'Channels',
    gambot: 'WhatsApp on Growth. WhatsApp, Facebook Messenger and Instagram DMs on Pro and Business.',
  },
  broadcasts: {
    label: 'Broadcast volume',
    gambot: '{{broadcasts.growth}}, {{broadcasts.pro}} and {{broadcasts.business}} broadcast messages per month.',
  },
  support: {
    label: 'Support',
    gambot: 'Growth: knowledge center (videos and guides). Pro: WhatsApp support, reply within {{reply.pro}} hours. Business: priority support, reply within {{reply.business}} hours, and a monthly consultation call.',
  },
};

/** Display order of the rows. */
export const TOPIC_ORDER = ['model', 'price', 'trial', 'users', 'messageFees', 'product', 'api', 'mcp', 'coexistence', 'ai', 'channels', 'broadcasts', 'support'];

export const COMPARISONS = [WATI, DIALOG360, RESPONDIO, AISENSY];

export function getComparison(slug) {
  return COMPARISONS.find((c) => c.slug === slug) || null;
}

export function comparisonPaths() {
  return COMPARISONS.map((c) => c.path);
}

export function daysSince(isoDate, now = Date.now()) {
  return Math.floor((now - Date.parse(`${isoDate}T00:00:00Z`)) / 86400000);
}

export function isStale(comparison, now = Date.now()) {
  return daysSince(comparison.verifiedAt, now) > STALE_AFTER_DAYS;
}

/** The comparison with every token filled and every row joined with its Gambot cell and its source: what the page renders. */
export function comparisonView(c) {
  const rows = TOPIC_ORDER
    .map((id) => c.rows.find((r) => r.topic === id))
    .filter(Boolean)
    .map((row) => ({
      topic: row.topic,
      label: TOPICS[row.topic].label,
      gambot: fill(TOPICS[row.topic].gambot),
      them: fill(row.them),
      source: c.sources.find((s) => s.id === row.source),
    }));
  const items = (list) => list.map((x) => ({ title: fill(x.title), text: fill(x.text) }));
  return {
    slug: c.slug,
    path: c.path,
    name: c.name,
    title: c.title,
    description: c.description,
    h1: c.h1,
    lead: fill(c.lead),
    cardText: fill(c.cardText),
    fairNote: fill(c.fairNote),
    glance: c.glance.map(fill),
    short: c.short.map(fill),
    rows,
    fitsGambot: items(c.fitsGambot),
    fitsThem: items(c.fitsThem),
    faq: c.faq.map((f) => ({ q: fill(f.q), a: fill(f.a) })),
    sources: c.sources,
    verifiedAt: c.verifiedAt,
    verifiedLabel: c.verifiedLabel,
  };
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function labelOf(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Problems with one comparison data file (empty array = fine). Used by scripts/regression/check-facts.js. */
export function validateComparison(c) {
  const bad = [];
  const need = (cond, msg) => { if (!cond) bad.push(msg); };
  const str = (v, min, max) => typeof v === 'string' && v.length >= min && v.length <= max;
  need(/^[a-z0-9-]+-alternative$/.test(c.slug || ''), 'slug must look like <name>-alternative');
  need(c.path === `/en/compare/${c.slug}/`, `path must be /en/compare/${c.slug}/`);
  need(str(c.name, 2, 40), 'name');
  need(/^\d{4}-\d{2}-\d{2}$/.test(c.verifiedAt || '') && Date.parse(c.verifiedAt) <= Date.now(), 'verifiedAt must be a past ISO date');
  need(c.verifiedLabel === labelOf(c.verifiedAt || '2000-01-01'), `verifiedLabel must be "${labelOf(c.verifiedAt || '2000-01-01')}"`);
  need(Array.isArray(c.sources) && c.sources.length >= 1, 'at least one source');
  const ids = (c.sources || []).map((s) => s.id);
  need(new Set(ids).size === ids.length, 'source ids must be unique');
  for (const s of c.sources || []) need(/^https:\/\//.test(s.url || '') && str(s.label, 5, 140) && str(s.short, 3, 32), `source ${s.id}: https url, a label and a short label (3-32 chars)`);
  need(str(c.title, 20, 70) && c.title.includes(c.name), 'title 20-70 chars and names the competitor');
  need(str(c.description, 70, 165), 'description 70-165 chars');
  need(str(c.h1, 6, 100) && c.h1.includes(c.name), 'h1 names the competitor');
  need(str(c.lead, 80, 600), 'lead 80-600 chars');
  need(str(c.cardText, 30, 160), 'cardText 30-160 chars (the hub card)');
  need(str(c.fairNote, 80, 460), 'fairNote 80-460 chars');
  need(Array.isArray(c.glance) && c.glance.length === 3 && c.glance.every((g) => str(g, 10, 90)), 'glance: exactly 3 short lines');
  need(Array.isArray(c.short) && c.short.length >= 4, 'short: at least 4 lines');
  need(Array.isArray(c.rows) && c.rows.length >= 6, 'rows: at least 6');
  const topics = (c.rows || []).map((r) => r.topic);
  need(new Set(topics).size === topics.length, 'row topics must be unique');
  for (const r of c.rows || []) {
    need(TOPICS[r.topic], `row ${r.topic}: unknown topic`);
    need(str(r.them, 8, 420), `row ${r.topic}: text 8-420 chars`);
    need(ids.includes(r.source), `row ${r.topic}: source "${r.source}" is not in sources`);
  }
  for (const key of ['fitsGambot', 'fitsThem']) {
    need(Array.isArray(c[key]) && c[key].length >= 2, `${key}: at least 2 items`);
    for (const x of c[key] || []) need(str(x.title, 5, 80) && str(x.text, 30, 360), `${key}: "${x.title}" needs a title and a 30-360 char text`);
  }
  need(Array.isArray(c.faq) && c.faq.length >= 4, 'faq: at least 4 questions');
  for (const f of c.faq || []) need(str(f.q, 10, 120) && f.q.endsWith('?') && str(f.a, 40, 700), `faq: "${f.q}" is not a question with a 40-700 char answer`);
  need((c.faq || []).some((f) => /current/i.test(f.q)), 'faq: must say how current the comparison is');
  need(Array.isArray(c.unverified), 'unverified must be an array (can be empty)');
  try {
    const view = comparisonView(c);
    const all = JSON.stringify(view);
    need(!/\{\{/.test(all), 'unfilled token');
    need(!/[\u0590-\u05FF]/.test(all), 'Hebrew text in an English comparison');
    need(!/\b(TODO|TBD|verification required)\b/i.test(all), 'placeholder text');
  } catch (e) {
    bad.push(e.message);
  }
  return bad;
}
