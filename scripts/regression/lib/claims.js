'use strict';
// Claims policy of the English site, as code. One list used by check-en-pages.js (rendered pages) and check-claims.js
// (source files + llms files): nothing on an /en/** page may promise what the owner has not approved in writing
// (docs/global-expansion decisions D-1, D-3 and the "no unsupported claims" rule).
//
//  fail  = must not appear (a hard rule)
//  warn  = needs a human look (could be fine in context)

const HEBREW = /[\u0590-\u05FF]/;

const BANNED = [
  // D-1: the site says "Official Meta Partner", never the BSP wording, on the English site.
  { id: 'bsp', re: /\bBSP\b/, why: 'D-1: use "Official Meta Partner", not "BSP"' },
  { id: 'bsp-long', re: /Business Solution Provider/i, why: 'D-1: use "Official Meta Partner"' },
  // D-3: English prices are US dollars only.
  { id: 'shekel', re: /₪|\bNIS\b|\bILS\b|shekel|שקל/i, why: 'D-3: English prices are in US dollars only' },
  // Unsupported superlatives / rankings.
  { id: 'number-one', re: /(?:world'?s|worlds)\s+(?:#\s?1|no\.?\s?1|number[- ]one|best|leading|largest|first)|#\s?1\b|\bnumber[- ]one\b|\bno\.\s?1\b/i, why: 'unsupported ranking claim' },
  { id: 'best-in-world', re: /best[- ]in[- ](?:the[- ])?(?:world|class|market)|market[- ]leader|industry[- ]leading|Israel'?s leading|leading (?:provider|platform|WhatsApp)/i, why: 'unsupported superlative' },
  { id: 'the-only', re: /\bthe only\b|\bonly (?:one|platform|provider|company) (?:that|with|to|offering)\b/i, why: 'exclusivity claims ("the only ...") are not published' },
  // Compliance / certification / reliability claims that were never verified.
  { id: 'compliance', re: /GDPR[- ]compliant|GDPR[- ]ready|SOC ?2|ISO ?27001|ISO[- ]certified|HIPAA|PCI[- ]DSS|certified/i, why: 'certification/compliance claim is not verified' },
  { id: 'uptime', re: /99\.\d+\s?%|\buptime\b|\bSLA\b/i, why: 'uptime / SLA claims are not verified' },
  // Counts and social proof that nobody approved.
  { id: 'counts', re: /\b\d[\d,]{1,}\+\s*(?:integrations|customers|businesses|clients|companies|teams|users)\b/i, why: 'unverified count' },
  { id: 'social-proof', re: /trusted by|used by (?:thousands|hundreds)|customers (?:worldwide|around the world)|thousands of (?:businesses|customers|companies)|testimonial/i, why: 'social proof / testimonials are not approved' },
  { id: 'free-forever', re: /free forever|free plan\b|\bfreemium\b/i, why: 'there is no free plan (30-day trial only)' },
  // Israeli contact details never appear on the English site (D-9).
  { id: 'israeli-phone', re: /\+?972[-\s.]?\d|\b0[23489][-\s]?\d{7}\b|\b05\d[-\s]?\d{7}\b|wa\.me\/972/i, why: 'D-9: no Israeli phone numbers on the English site' },
];

const WARN = [
  { id: 'unlimited', re: /\bunlimited\b/i, why: 'check "unlimited" against the plan limits' },
  { id: 'guarantee', re: /\bguarantee[sd]?\b/i, why: 'guarantee wording needs a source' },
  { id: 'instant', re: /\binstantly?\b/i, why: 'check timing claims' },
  { id: 'secure', re: /\b(?:bank[- ]grade|military[- ]grade|100% secure)\b/i, why: 'security claims need a source' },
];

// "There is no free plan" is a rule about Gambot. A comparison page (src/lib/comparisons/*, /en/compare/**) may state, with its source and
// date, that a competitor has one (AiSensy's Free Forever plan). Under `competitorFreePlan` the rule narrows to what it protects: a sentence
// where "Gambot" comes first and a free plan follows with no competitor name in between ("Gambot has a free plan", "... instead of a free plan").
// A competitor-first sentence ("AiSensy has a Free Forever plan ..., while Gambot includes them") stays allowed.
const GAMBOT_FREE_PLAN = /\bGambot\b(?:(?!WATI|360dialog|respond\.io|AiSensy|Interakt)[^.?!\n]){0,120}?(?:free forever|free plan\b|\bfreemium\b)/i;

/** @returns {{fails: {id,why,match}[], warns: {id,why,match}[]}} */
function scanText(text, { allowHebrew = false, competitorFreePlan = false } = {}) {
  const fails = [];
  const warns = [];
  const t = String(text || '');
  for (const r of BANNED) {
    if (competitorFreePlan && r.id === 'free-forever') {
      const g = t.match(GAMBOT_FREE_PLAN);
      if (g) fails.push({ id: r.id, why: r.why + ' (a competitor\u2019s free plan may be named, Gambot\u2019s may not)', match: g[0] });
      continue;
    }
    const m = t.match(r.re);
    if (m) fails.push({ id: r.id, why: r.why, match: m[0] });
  }
  if (!allowHebrew && HEBREW.test(t)) fails.push({ id: 'hebrew', why: 'Hebrew text on an English page', match: (t.match(/[\u0590-\u05FF]+/) || [''])[0] });
  for (const r of WARN) {
    const m = t.match(r.re);
    if (m) warns.push({ id: r.id, why: r.why, match: m[0] });
  }
  return { fails, warns };
}

module.exports = { BANNED, WARN, HEBREW, GAMBOT_FREE_PLAN, scanText };
