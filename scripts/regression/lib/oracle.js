'use strict';
// Firebase Hosting rule oracle: runs the open-source rule engine behind `firebase emulators:start` / `firebase serve`
// (superstatic, shipped inside firebase-tools) IN-PROCESS - no emulator process, no network, nothing deployed.
//
// Why not just start the emulator? On Windows superstatic converts every glob to backslashes (glob-slash uses the
// platform `path`), and with its minimatch 6 a leading `\` is an escape, so NO glob redirect/rewrite matches there
// (verified: even `{source:"/old",destination:"/"}` returns 404). We therefore replace glob-slash with its POSIX
// behaviour (what the CLI does on macOS/Linux and what production mirrors) before loading superstatic.
//
// Calibration against production (read-only GETs, 2026-12-28): the same engine reproduces the live behaviour of the
// current `/en/:path*` catch-all (trailing slash dropped from the capture, query string preserved, `&` joined when the
// destination already has `?`). See docs/global-expansion/PHASE1_IMPLEMENTATION_PLAN.md (CS-A2).
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { execFileSync } = require('child_process');

function findModulesDir() {
  const cands = [];
  try {
    const isWin = process.platform === 'win32';
    const root = execFileSync(isWin ? 'npm.cmd' : 'npm', ['root', '-g'], { encoding: 'utf8', shell: isWin, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    cands.push(path.join(root, 'firebase-tools', 'node_modules'));
    cands.push(root);
  } catch { /* npm not on PATH */ }
  cands.push(path.resolve(__dirname, '..', '..', '..', 'node_modules', 'firebase-tools', 'node_modules'));
  cands.push(path.resolve(__dirname, '..', '..', '..', 'node_modules'));
  return cands.find((c) => fs.existsSync(path.join(c, 'superstatic', 'package.json'))) || null;
}

function loadSuperstatic() {
  const modules = findModulesDir();
  if (!modules) return null;
  const ssDir = path.join(modules, 'superstatic');
  try {
    const gsPath = require.resolve('glob-slash', { paths: [ssDir, modules] });
    const posix = path.posix;
    const slash = (value) => (value.charAt(0) === '!' ? '!' + posix.normalize(posix.join('/', value.substr(1))) : posix.normalize(posix.join('/', value)));
    slash.normalize = (value) => posix.normalize(posix.join('/', value));
    require.cache[gsPath] = { id: gsPath, filename: gsPath, loaded: true, exports: slash, children: [], paths: [] };
  } catch { /* glob-slash not found: leave superstatic as is */ }
  return require(ssDir);
}

/**
 * @param {object} hosting hosting config (redirects/rewrites/cleanUrls/...)
 * @param {string} [publicDir] directory served for non-redirect requests (default: an empty temp dir)
 * @returns {Promise<{get:(p:string)=>Promise<{status:number,location:string}>, close:()=>void}|null>} null when firebase-tools is not installed
 */
async function createOracle(hosting, publicDir) {
  const superstatic = loadSuperstatic();
  if (!superstatic) return null;
  const pub = publicDir || fs.mkdtempSync(path.join(os.tmpdir(), 'gambot-oracle-'));
  const cfg = { ...hosting, public: pub };
  const app = superstatic.server({ config: cfg, cwd: pub, port: 0, hostname: '127.0.0.1' });
  const srv = await new Promise((resolve) => { const s = app.listen(() => resolve(s)); });
  const base = 'http://127.0.0.1:' + srv.address().port;
  const agent = new http.Agent({ keepAlive: true, maxSockets: 16 });
  return {
    base,
    async get(p) {
      const r = await fetch(base + p, { redirect: 'manual', dispatcher: undefined });
      return { status: r.status, location: r.headers.get('location') || '' };
    },
    close() { try { srv.close(); srv.closeAllConnections && srv.closeAllConnections(); } catch { /* ignore */ } agent.destroy(); },
  };
}

module.exports = { createOracle, findModulesDir };
