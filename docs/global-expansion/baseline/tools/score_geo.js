'use strict';
// GEO scorer (CS-A4): turns the run log docs/global-expansion/geo/runs/*.csv into the funnel metrics of MCP_GEO_DISTRIBUTION_PLAN.md section 7.
// No dependencies, reads files only (never calls an AI system, never touches the site).
//
//   node score_geo.js                         score every geo/runs/*.csv (files starting with "_" are ignored)
//   node score_geo.js <file.csv|dir> ...      score specific files / folders
//   node score_geo.js --by market,system      group tables (default: overall,market,system,category; also: type, date, question)
//   node score_geo.js --json out.json         also write the numbers as JSON
//   node score_geo.js --check                 validate the log only (exit 1 on any error)
//   node score_geo.js --blank 2026-12-30      write geo/runs/2026-12-30.csv with one empty row per question x system x run
//        [--systems chatgpt,claude] [--runs 3] [--market GB,DE] [--type global,market,agent_task]
//
// Funnel (section 7.1): S0 not mentioned | S1 mentioned | S2 recommended as relevant | S3 recommended AND accurate (no hallucination)
// | S4 the assistant gives the correct next step | S5 a user opened an account and connected WhatsApp (recorded by hand only).
// Primary metric RRR = share of runs at S3 or above. Every rate is shown with n and a 95% Wilson interval: never a bare percentage.
const fs = require('fs');
const path = require('path');

const GEO_DIR = path.resolve(__dirname, '..', '..', 'geo');
const QUESTIONS_FILE = path.join(GEO_DIR, 'questions.json');
const RUNS_DIR = path.join(GEO_DIR, 'runs');
const HEADER = ['date', 'question_id', 'market', 'category', 'system', 'model', 'search_on', 'run', 'mention', 'cited_url', 'accuracy', 'hallucination', 'competitors', 'next_step_ok', 'relevant', 'accurate', 'stage', 'notes'];
const REQUIRED = ['date', 'question_id', 'system', 'run', 'mention'];

// ------------------------------------------------------------------------------------------------ CSV
function parseCsv(text, delimiter) {
  const s = String(text).replace(/^\uFEFF/, '');
  const d = delimiter || ((s.split(/\r?\n/, 1)[0] || '').includes(';') && !(s.split(/\r?\n/, 1)[0] || '').includes(',') ? ';' : ',');
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const endRow = () => { row.push(cell); cell = ''; if (row.some((x) => x !== '')) rows.push(row); row = []; };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === d) { row.push(cell); cell = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && s[i + 1] === '\n') i++; endRow(); } else cell += c;
  }
  if (cell !== '' || row.length) endRow();
  return rows;
}

function csvCell(v) {
  const t = v === undefined || v === null ? '' : String(v);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}

// ------------------------------------------------------------------------------------------------ statistics
/** 95% Wilson score interval for k successes out of n. Returns [low, high] in 0..1, or null when n = 0. */
function wilson(k, n, z = 1.96) {
  if (!n) return null;
  const p = k / n;
  const denom = 1 + (z * z) / n;
  const centre = p + (z * z) / (2 * n);
  const margin = z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
  return [Math.max(0, (centre - margin) / denom), Math.min(1, (centre + margin) / denom)];
}

const pct = (x) => `${(x * 100).toFixed(1)}%`;
function rate(k, n) {
  if (!n) return 'n/a';
  const ci = wilson(k, n);
  return `${pct(k / n)} (${k}/${n}; 95% ${pct(ci[0])}-${pct(ci[1])})`;
}

// ------------------------------------------------------------------------------------------------ rows
const toBool = (v) => {
  const t = String(v === undefined || v === null ? '' : v).trim().toLowerCase();
  if (['1', 'y', 'yes', 'true', 't', '\u05db\u05df'].includes(t)) return true;
  if (['0', 'n', 'no', 'false', 'f', '\u05dc\u05d0'].includes(t)) return false;
  return null;
};
const toInt = (v) => { const t = String(v === undefined || v === null ? '' : v).trim(); return /^-?\d+$/.test(t) ? Number(t) : null; };

/** S0..S4 from the judged fields (S5 is only ever recorded by hand). */
function deriveStage(r) {
  if (!(r.mention >= 1)) return 0;
  if (r.relevant !== true) return 1;
  const accurate = (r.accuracy !== null && r.accuracy !== undefined ? r.accuracy === 2 : r.accurate === true) && r.hallucination !== true;
  if (!accurate) return 2;
  if (r.nextStepOk !== true) return 3;
  return 4;
}

function loadQuestions() {
  const q = JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8').replace(/^\uFEFF/, ''));
  const byId = new Map(q.questions.map((x) => [x.id, x]));
  return { q, byId };
}

/** Parses one CSV into normalised rows. `issues` collects { level: 'error'|'warn', file, line, msg }. */
function readRunFile(file, byId, issues) {
  const rows = parseCsv(fs.readFileSync(file, 'utf8'));
  if (!rows.length) { issues.push({ level: 'warn', file, line: 0, msg: 'empty file' }); return []; }
  const head = rows[0].map((h) => h.trim().toLowerCase());
  for (const need of REQUIRED) if (!head.includes(need)) issues.push({ level: 'error', file, line: 1, msg: `missing column "${need}"` });
  if (REQUIRED.some((c) => !head.includes(c))) return [];
  const col = (r, name) => { const i = head.indexOf(name); return i < 0 ? '' : String(r[i] === undefined ? '' : r[i]).trim(); };
  const out = [];
  rows.slice(1).forEach((r, idx) => {
    const line = idx + 2;
    const id = col(r, 'question_id');
    const qn = byId.get(id);
    const err = (msg) => issues.push({ level: 'error', file, line, msg });
    const warn = (msg) => issues.push({ level: 'warn', file, line, msg });
    if (!qn) { err(`unknown question_id "${id}"`); return; }
    const mentionRaw = col(r, 'mention');
    if (mentionRaw === '') return; // a blank skeleton row that has not been judged yet is not a run
    const mention = toInt(mentionRaw);
    if (mention === null || mention < 0 || mention > 3) { err(`mention must be 0..3 (got "${mentionRaw}")`); return; }
    const accuracyRaw = col(r, 'accuracy');
    const accuracy = accuracyRaw === '' ? null : toInt(accuracyRaw);
    if (accuracyRaw !== '' && (accuracy === null || accuracy < 0 || accuracy > 2)) { err(`accuracy must be 0..2 (got "${accuracyRaw}")`); return; }
    const market = col(r, 'market') || qn.market;
    const stageRaw = col(r, 'stage').toUpperCase();
    let recorded = null;
    if (stageRaw) {
      if (!/^S[0-5]$/.test(stageRaw)) { err(`stage must be S0..S5 (got "${stageRaw}")`); return; }
      recorded = Number(stageRaw[1]);
    }
    const row = {
      file: path.basename(file),
      line,
      date: col(r, 'date'),
      id,
      type: qn.type,
      category: col(r, 'category') || qn.category,
      market,
      system: col(r, 'system').toLowerCase(),
      run: col(r, 'run'),
      mention,
      accuracy,
      accurate: toBool(col(r, 'accurate')),
      hallucination: toBool(col(r, 'hallucination')),
      relevant: toBool(col(r, 'relevant')),
      nextStepOk: toBool(col(r, 'next_step_ok')),
      competitors: col(r, 'competitors').split(/[;|,]/).map((x) => x.trim().toLowerCase()).filter(Boolean),
      citedUrl: col(r, 'cited_url'),
    };
    if (!row.system) { err('system is empty'); return; }
    if (!row.date) warn('date is empty');
    if (mention >= 1 && row.relevant === null) warn('mention >= 1 but "relevant" is empty: the run stops at S1 until it is judged');
    const derived = deriveStage(row);
    if (recorded !== null) {
      if (recorded > 4) { row.stage = recorded; } else {
        if (recorded !== derived) warn(`stage S${recorded} recorded, S${derived} derived from the judged fields`);
        row.stage = recorded;
      }
    } else row.stage = derived;
    if (row.stage === 5 && !(row.nextStepOk === true)) warn('S5 recorded without next_step_ok = yes');
    out.push(row);
  });
  return out;
}

// ------------------------------------------------------------------------------------------------ scoring
function summarize(rows) {
  const n = rows.length;
  const at = (min) => rows.filter((r) => r.stage >= min).length;
  const mentioned = rows.filter((r) => r.mention >= 1);
  const competitors = new Map();
  const urls = new Map();
  for (const r of rows) {
    for (const c of r.competitors) competitors.set(c, (competitors.get(c) || 0) + 1);
    if (/gambot\.co\.il/i.test(r.citedUrl)) {
      let p = r.citedUrl.trim();
      try { const u = new URL(/^https?:/i.test(p) ? p : `https://${p}`); p = u.host.replace(/^www\./, '') + u.pathname; } catch { /* keep as written */ }
      urls.set(p, (urls.get(p) || 0) + 1);
    }
  }
  const top = (m) => [...m.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 5);
  return {
    n,
    s0: n - at(1), s1: at(1), s2: at(2), s3: at(3), s4: at(4), s5: at(5),
    mentionRate: n ? at(1) / n : null,
    rrr: n ? at(3) / n : null,
    nextStepRate: n ? at(4) / n : null,
    hallucinationsWhenMentioned: mentioned.filter((r) => r.hallucination === true).length,
    mentioned: mentioned.length,
    topCompetitors: top(competitors),
    citedUrls: top(urls),
  };
}

const GROUPERS = {
  overall: () => 'all runs',
  market: (r) => r.market || '?',
  system: (r) => r.system || '?',
  category: (r) => r.category || '?',
  type: (r) => r.type || '?',
  date: (r) => r.date || '?',
  question: (r) => r.id,
};

function groupBy(rows, kind) {
  const f = GROUPERS[kind];
  const m = new Map();
  for (const r of rows) { const k = f(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }
  return [...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([key, list]) => ({ key, ...summarize(list) }));
}

function scoreRows(rows, kinds) {
  const out = {};
  for (const k of kinds) out[k] = groupBy(rows, k);
  return out;
}

// ------------------------------------------------------------------------------------------------ files
function collectFiles(args) {
  const inputs = args.length ? args : [RUNS_DIR];
  const files = [];
  for (const a of inputs) {
    const p = path.resolve(a);
    if (!fs.existsSync(p)) throw new Error(`not found: ${a}`);
    if (fs.statSync(p).isDirectory()) fs.readdirSync(p).filter((f) => /\.csv$/i.test(f) && !f.startsWith('_')).sort().forEach((f) => files.push(path.join(p, f)));
    else files.push(p);
  }
  return files;
}

function blankSkeleton({ date, systems, runs, markets, types }) {
  const { q } = loadQuestions();
  const sys = q.systems.filter((s) => !systems || systems.includes(s.id));
  const lines = [HEADER.join(',')];
  let count = 0;
  for (const qn of q.questions) {
    if (markets && !markets.includes(qn.market)) continue;
    if (types && !types.includes(qn.type)) continue;
    for (const s of sys) {
      for (let run = 1; run <= runs; run++) {
        const cells = HEADER.map((h) => ({ date, question_id: qn.id, market: qn.market, category: qn.category, system: s.id, search_on: s.search, run }[h]));
        lines.push(cells.map(csvCell).join(','));
        count++;
      }
    }
  }
  return { text: lines.join('\r\n') + '\r\n', count };
}

// ------------------------------------------------------------------------------------------------ CLI
function parseArgs(argv) {
  const out = { files: [], by: ['overall', 'market', 'system', 'category'], minN: 5 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => argv[++i];
    if (a === '--by') out.by = next().split(',').map((x) => x.trim()).filter(Boolean);
    else if (a === '--json') out.json = next();
    else if (a === '--check') out.check = true;
    else if (a === '--blank') out.blank = next();
    else if (a === '--systems') out.systems = next().split(',');
    else if (a === '--runs') out.runs = Number(next());
    else if (a === '--market') out.markets = next().split(',').map((x) => x.trim().toUpperCase());
    else if (a === '--type') out.types = next().split(',');
    else if (a === '--min-n') out.minN = Number(next());
    else if (a.startsWith('--')) throw new Error(`unknown option ${a}`);
    else out.files.push(a);
  }
  return out;
}

function printTable(kind, groups, minN) {
  console.log(`\n== by ${kind}`);
  for (const g of groups) {
    const small = g.n < minN ? `   <-- n < ${minN}: do not read a rate from this` : '';
    console.log(`${String(g.key).padEnd(14)} n=${String(g.n).padEnd(4)} mention ${rate(g.s1, g.n)} | RRR (S3+) ${rate(g.s3, g.n)} | next step (S4+) ${rate(g.s4, g.n)} | S5 ${g.s5}${small}`);
    if (g.hallucinationsWhenMentioned) console.log(`${' '.repeat(14)} hallucinations in ${g.hallucinationsWhenMentioned} of ${g.mentioned} mentioned runs`);
    if (kind === 'overall') {
      if (g.topCompetitors.length) console.log(`${' '.repeat(14)} competitors named: ${g.topCompetitors.map(([c, k]) => `${c} (${k})`).join(', ')}`);
      if (g.citedUrls.length) console.log(`${' '.repeat(14)} gambot.co.il URLs cited: ${g.citedUrls.map(([u, k]) => `${u} (${k})`).join(', ')}`);
    }
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.blank) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(args.blank)) throw new Error('--blank needs a date: YYYY-MM-DD');
    const target = path.join(RUNS_DIR, `${args.blank}.csv`);
    if (fs.existsSync(target)) throw new Error(`${path.relative(process.cwd(), target)} already exists: refusing to overwrite a run log`);
    const { text, count } = blankSkeleton({ date: args.blank, systems: args.systems, runs: args.runs || 3, markets: args.markets, types: args.types });
    fs.mkdirSync(RUNS_DIR, { recursive: true });
    fs.writeFileSync(target, text, 'utf8');
    console.log(`wrote ${path.relative(process.cwd(), target)} with ${count} empty rows. Fill in mention (0-3) and the judged columns; rows with an empty mention are ignored.`);
    return 0;
  }

  const { byId } = loadQuestions();
  const files = collectFiles(args.files);
  const issues = [];
  const rows = [];
  for (const f of files) rows.push(...readRunFile(f, byId, issues));
  const errors = issues.filter((i) => i.level === 'error');
  for (const i of issues) console.log(`${i.level === 'error' ? 'ERROR' : 'warn '} ${path.basename(i.file)}:${i.line} ${i.msg}`);
  console.log(`${files.length} file(s), ${rows.length} judged run(s), ${errors.length} error(s), ${issues.length - errors.length} warning(s)`);
  if (args.check) return errors.length ? 1 : 0;
  if (!rows.length) { console.log('nothing to score yet (no judged rows). Create a log with: node score_geo.js --blank <YYYY-MM-DD>'); return errors.length ? 1 : 0; }

  const unknown = args.by.filter((k) => !GROUPERS[k]);
  if (unknown.length) throw new Error(`unknown --by value(s): ${unknown.join(', ')} (use ${Object.keys(GROUPERS).join(', ')})`);
  const scored = scoreRows(rows, args.by);
  for (const k of args.by) printTable(k, scored[k], args.minN);
  console.log('\nRates are shares of judged runs with the 95% Wilson interval; they describe these runs only (declared market context, no VPN) and are not a ranking.');
  if (args.json) fs.writeFileSync(path.resolve(args.json), JSON.stringify({ generatedFrom: files.map((f) => path.basename(f)), runs: rows.length, scored }, null, 2));
  return errors.length ? 1 : 0;
}

if (require.main === module) {
  try { process.exit(main()); } catch (e) { console.error(`score_geo: ${e.message}`); process.exit(2); }
}

module.exports = { parseCsv, wilson, deriveStage, summarize, scoreRows, readRunFile, loadQuestions, blankSkeleton, HEADER, rate };
