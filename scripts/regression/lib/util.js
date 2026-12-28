'use strict';
// Shared helpers for the Phase-1 regression package (zero dependencies, Node >= 18).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const BASELINE_DIR = path.join(ROOT, 'docs', 'global-expansion', 'baseline');
const REGRESSION_DIR = path.resolve(__dirname, '..');

const sha = (s) => crypto.createHash('sha1').update(String(s)).digest('hex').slice(0, 16);
const readText = (p) => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '');
const readJson = (p) => JSON.parse(readText(p));
const exists = (p) => { try { fs.accessSync(p); return true; } catch { return false; } };

function parseArgs(argv) {
  const args = argv || process.argv.slice(2);
  const out = { _: [] };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      if (eq > 0) out[a.slice(2, eq)] = a.slice(eq + 1);
      else if (i + 1 < args.length && !args[i + 1].startsWith('--')) out[a.slice(2)] = args[++i];
      else out[a.slice(2)] = true;
    } else out._.push(a);
  }
  return out;
}

/** Collects pass/fail/warn lines and returns a process exit code. */
class Report {
  constructor(name, opts) {
    this.name = name;
    this.verbose = !!(opts && opts.verbose);
    this.fails = [];
    this.warns = [];
    this.passes = 0;
  }
  pass(msg) { this.passes++; if (this.verbose) console.log('  ok    ' + msg); }
  fail(msg) { this.fails.push(msg); console.log('  FAIL  ' + msg); }
  warn(msg) { this.warns.push(msg); console.log('  warn  ' + msg); }
  info(msg) { console.log('  info  ' + msg); }
  check(cond, okMsg, failMsg) {
    if (cond) this.pass(okMsg); else this.fail(failMsg || okMsg);
    return !!cond;
  }
  finish() {
    console.log(`[${this.name}] ${this.passes} passed, ${this.fails.length} failed, ${this.warns.length} warnings`);
    return this.fails.length ? 1 : 0;
  }
}

/** Resolve --out (default: <root>/out); exits with a clear message when the build output is missing. */
function resolveOutDir(args) {
  const out = path.resolve(args.out || path.join(ROOT, 'out'));
  if (!exists(path.join(out, 'index.html'))) {
    console.error(`No static export found at ${out} (index.html missing). Build first (owner), or pass --out <dir>.`);
    process.exit(2);
  }
  return out;
}

module.exports = { ROOT, BASELINE_DIR, REGRESSION_DIR, sha, readText, readJson, exists, parseArgs, Report, resolveOutDir };
