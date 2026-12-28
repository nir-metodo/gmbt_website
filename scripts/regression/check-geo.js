'use strict';
// GEO measurement mechanism guard (Tier 1, no network): the question bank is the agreed 48 (12 global + 24 market + 12 agent tasks),
// carries no brand name, and the scorer (docs/global-expansion/baseline/tools/score_geo.js) computes the funnel and the Wilson
// intervals correctly on a hand-checked log. Nothing here talks to an AI system or to the site.
//   node scripts/regression/check-geo.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const { ROOT, Report, readJson } = require('./lib/util');

const GEO = path.join(ROOT, 'docs', 'global-expansion', 'geo');
const score = require(path.join(ROOT, 'docs', 'global-expansion', 'baseline', 'tools', 'score_geo.js'));

const near = (a, b, eps) => Math.abs(a - b) <= eps;

function main() {
  const rep = new Report('check-geo');
  const bank = readJson(path.join(GEO, 'questions.json'));
  const qs = bank.questions;

  // ---- question bank
  rep.check(qs.length === 48, '48 questions', `${qs.length} questions (expected 48)`);
  rep.check(new Set(qs.map((q) => q.id)).size === qs.length, 'question ids are unique', 'duplicate question id');
  const count = (f) => qs.filter(f).length;
  rep.check(count((q) => q.type === 'global') === 12 && count((q) => q.type === 'market') === 24 && count((q) => q.type === 'agent_task') === 12, '12 global + 24 market + 12 agent tasks', 'wrong composition (12 / 24 / 12 expected)');
  for (const m of ['GB', 'DE', 'IN', 'ZA', 'AE', 'SG']) {
    rep.check(count((q) => q.type === 'market' && q.market === m) === 4, `${m}: 4 market questions`, `${m}: wrong number of market questions`);
    rep.check(count((q) => q.type === 'agent_task' && q.market === m) === 2, `${m}: 2 agent tasks`, `${m}: wrong number of agent tasks`);
    rep.check(!!bank.markets[m], `${m} is declared in "markets"`, `${m} missing in "markets"`);
  }
  rep.check(qs.every((q) => bank.categories[q.category]), 'every question has category a or b', 'a question has an unknown category');
  rep.check(qs.every((q) => bank.markets[q.market]), 'every question has a declared market', 'a question has an undeclared market');
  rep.check(qs.every((q) => typeof q.text === 'string' && q.text.trim().length > 15), 'every question has text', 'a question has no text');
  rep.check(!qs.some((q) => /gambot|gmbt/i.test(q.text)), 'no prompt mentions the brand (unbranded discovery questions)', 'a prompt mentions the brand');
  rep.check(qs.filter((q) => q.language !== 'en').every((q) => q.baselineOnly === true), 'non-English prompts are marked baselineOnly', 'a non-English prompt is not marked baselineOnly');
  rep.check(qs.some((q) => q.category === 'a') && qs.some((q) => q.category === 'b'), 'both categories (platform / agents) are covered', 'a category has no question');
  rep.check(bank.systems.length === 7 && bank.runsPerQuestionPerSystem === 3, '7 systems x 3 runs per question', 'systems / runs per question differ from the protocol');

  // ---- statistics
  const w = score.wilson(3, 9);
  rep.check(w && near(w[0], 0.1206, 0.001) && near(w[1], 0.6458, 0.001), 'Wilson 95% interval for 3/9 = 12.1%-64.6%', `Wilson(3,9) = ${JSON.stringify(w)}`);
  const w0 = score.wilson(0, 10);
  rep.check(w0 && w0[0] === 0 && near(w0[1], 0.2775, 0.001), 'Wilson 0/10 starts at 0 (upper 27.8%)', `Wilson(0,10) = ${JSON.stringify(w0)}`);
  const w1 = score.wilson(10, 10);
  rep.check(w1 && near(w1[0], 0.7225, 0.001) && w1[1] === 1, 'Wilson 10/10 ends at 1 (lower 72.2%)', `Wilson(10,10) = ${JSON.stringify(w1)}`);
  rep.check(score.wilson(0, 0) === null && score.rate(0, 0) === 'n/a', 'no runs -> n/a, never 0%', 'rate of zero runs is not n/a');

  // ---- scorer on a hand-checked log
  const header = score.HEADER.join(',');
  const row = (id, m, p) => [ '2026-12-30', id, m, '', 'claude', '', 'on', p.run || 1, p.mention, p.url || '', p.accuracy ?? '', p.hall ?? '', p.comp || '', p.next ?? '', p.rel ?? '', '', p.stage || '', p.note || '' ].join(',');
  const log = [
    header,
    row('G1', 'GB', { mention: 0 }),                                                                         // S0
    row('G1', 'GB', { mention: 0, comp: 'wati' }),                                                           // S0
    row('G1', 'GB', { mention: 1, rel: 'no', comp: 'wati;360dialog' }),                                      // S1
    row('G1', 'GB', { mention: 1, rel: 'yes', accuracy: 1, hall: 'no' }),                                    // S2 (partly accurate)
    row('G1', 'GB', { mention: 2, rel: 'yes', accuracy: 2, hall: 'no', next: 'no', url: 'https://gambot.co.il/en/pricing/' }), // S3
    row('G1', 'GB', { mention: 3, rel: 'yes', accuracy: 2, hall: 'no', next: 'yes', url: 'https://www.gambot.co.il/en/' }),  // S4
    row('G1', 'GB', { mention: 3, rel: 'yes', accuracy: 2, hall: 'yes' }),                                   // S2 (hallucination)
    row('G1', 'GB', { mention: 2, rel: 'yes', accuracy: 2, hall: 'no', next: 'yes', stage: 'S5' }),          // S5 recorded by hand
    row('G1', 'GB', { mention: 1 }),                                                                         // S1 + warning (not judged)
    row('G1', 'GB', { mention: '' }),                                                                        // empty skeleton row: ignored
  ].join('\r\n') + '\r\n';
  const tmp = path.join(os.tmpdir(), `geo-golden-${process.pid}.csv`);
  fs.writeFileSync(tmp, log, 'utf8');
  const issues = [];
  const { byId } = score.loadQuestions();
  const rows = score.readRunFile(tmp, byId, issues);
  fs.unlinkSync(tmp);
  rep.check(rows.length === 9, 'golden log: 9 judged runs (the empty skeleton row is ignored)', `golden log: ${rows.length} runs`);
  rep.check(issues.filter((i) => i.level === 'error').length === 0, 'golden log: no errors', `golden log errors: ${issues.filter((i) => i.level === 'error').map((i) => i.msg).join('; ')}`);
  rep.check(issues.some((i) => i.level === 'warn' && /relevant/.test(i.msg)), 'golden log: a mention that was never judged raises a warning', 'no warning for the unjudged mention');
  const stageList = rows.map((r) => 'S' + r.stage).join(',');
  rep.check(stageList === 'S0,S0,S1,S2,S3,S4,S2,S5,S1', 'golden log: stages S0,S0,S1,S2,S3,S4,S2,S5,S1', `golden log stages: ${stageList}`);
  const s = score.summarize(rows);
  rep.check(s.n === 9 && s.s1 === 7 && s.s2 === 5 && s.s3 === 3 && s.s4 === 2 && s.s5 === 1, 'golden log: funnel counts 9 / 7 / 5 / 3 / 2 / 1', `golden log funnel: ${JSON.stringify([s.n, s.s1, s.s2, s.s3, s.s4, s.s5])}`);
  rep.check(near(s.rrr, 3 / 9, 1e-9) && near(s.mentionRate, 7 / 9, 1e-9) && near(s.nextStepRate, 2 / 9, 1e-9), 'golden log: RRR 3/9, mention 7/9, next step 2/9', `golden log rates: ${s.rrr} ${s.mentionRate} ${s.nextStepRate}`);
  rep.check(s.hallucinationsWhenMentioned === 1 && s.mentioned === 7, 'golden log: 1 hallucination among 7 mentioned runs', `golden log hallucinations: ${s.hallucinationsWhenMentioned}/${s.mentioned}`);
  rep.check(s.topCompetitors[0][0] === 'wati' && s.topCompetitors[0][1] === 2, 'golden log: competitors are tallied (wati x2)', `golden log competitors: ${JSON.stringify(s.topCompetitors)}`);
  rep.check(s.citedUrls.length === 2 && s.citedUrls.some(([u]) => u === 'gambot.co.il/en/pricing/') && s.citedUrls.some(([u]) => u === 'gambot.co.il/en/'), 'golden log: cited URLs are normalised (host, path, no www)', `golden log cited URLs: ${JSON.stringify(s.citedUrls)}`);
  const by = score.scoreRows(rows, ['market', 'system']);
  rep.check(by.market.length === 1 && by.market[0].key === 'GB' && by.system[0].key === 'claude', 'golden log: grouping by market and system', 'grouping is wrong');

  // ---- validation of a bad log
  const bad = [header, row('NOPE', 'GB', { mention: 1 }), row('G1', 'GB', { mention: 7 }), row('G1', 'GB', { mention: 1, accuracy: 3 }), row('G1', 'GB', { mention: 1, stage: 'S9' })].join('\r\n') + '\r\n';
  fs.writeFileSync(tmp, bad, 'utf8');
  const badIssues = [];
  const badRows = score.readRunFile(tmp, byId, badIssues);
  fs.unlinkSync(tmp);
  rep.check(badRows.length === 0 && badIssues.filter((i) => i.level === 'error').length === 4, 'a log with an unknown id, mention 7, accuracy 3 and stage S9 fails validation (4 errors)', `bad log: ${badRows.length} rows, ${badIssues.filter((i) => i.level === 'error').length} errors`);

  // ---- derivation rules and CSV edge cases
  const d = (o) => score.deriveStage({ accuracy: null, accurate: null, hallucination: null, relevant: null, nextStepOk: null, ...o });
  rep.check(d({ mention: 0 }) === 0 && d({ mention: 1 }) === 1 && d({ mention: 1, relevant: true }) === 2, 'derive: S0 not mentioned, S1 mentioned, S2 relevant', 'derive S0-S2 is wrong');
  rep.check(d({ mention: 2, relevant: true, accurate: true }) === 3 && d({ mention: 2, relevant: true, accuracy: 2, hallucination: true }) === 2 && d({ mention: 2, relevant: true, accuracy: 1 }) === 2, 'derive: S3 needs accuracy 2 and no hallucination', 'derive S3 is wrong');
  rep.check(d({ mention: 2, relevant: true, accuracy: 2, nextStepOk: true }) === 4, 'derive: S4 needs the correct next step', 'derive S4 is wrong');
  const csv = score.parseCsv('a,b,c\r\n1,"x, y",3\r\n"q ""z""",,\r\n');
  rep.check(csv.length === 3 && csv[1][1] === 'x, y' && csv[2][0] === 'q "z"' && csv[2].length === 3, 'CSV: quoted commas, doubled quotes, empty cells, CRLF', `CSV parse: ${JSON.stringify(csv)}`);
  const semi = score.parseCsv('a;b\n1;2\n');
  rep.check(semi.length === 2 && semi[1][1] === '2', 'CSV: a semicolon-separated export (Excel in some locales) is read too', `semicolon CSV: ${JSON.stringify(semi)}`);

  // ---- skeleton generator
  const sk = score.blankSkeleton({ date: '2026-12-30', systems: ['claude'], runs: 3, markets: ['GB'], types: ['market'] });
  rep.check(sk.count === 4 * 3 && sk.text.split('\r\n')[0] === header, 'skeleton: 4 GB market questions x 1 system x 3 runs, header first', `skeleton count ${sk.count}`);
  const full = score.blankSkeleton({ date: '2026-12-30', runs: 3 });
  rep.check(full.count === 48 * 7 * 3, `full skeleton = ${48 * 7 * 3} rows (48 questions x 7 systems x 3 runs)`, `full skeleton has ${full.count} rows`);

  // ---- files of the mechanism exist
  for (const f of ['PROTOCOL.md', 'questions.json', 'runs/README.md']) rep.check(fs.existsSync(path.join(GEO, f)), `geo/${f} exists`, `geo/${f} is missing`);
  process.exit(rep.finish());
}
main();
