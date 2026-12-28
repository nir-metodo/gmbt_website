'use strict';
// Starts the Firebase Hosting emulator (local only, `demo-` project, no network/credentials) for a given hosting config
// and tears it down again. Used by check-redirects.js --emulator to validate redirect rules exactly as Firebase evaluates
// them (the hosting emulator uses the same rule engine as the CLI), without deploying anything.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, execFileSync } = require('child_process');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitUp(base, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    try {
      const r = await fetch(base + '/', { redirect: 'manual' });
      if (r.status) return true;
    } catch { /* not yet */ }
    await sleep(500);
  }
  return false;
}

/**
 * @param {object} hosting  the "hosting" object of a firebase.json (public path is forced to `publicDir`)
 * @param {string} publicDir absolute directory to serve (a stub dir is fine when only redirects are tested)
 * @returns {Promise<{base:string, stop:()=>void}>}
 */
async function startHostingEmulator(hosting, publicDir, port) {
  const p = port || 5071 + Math.floor(Math.random() * 200);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gambot-hosting-emu-'));
  const cfg = { hosting: { ...hosting, public: publicDir }, emulators: { hosting: { port: p, host: '127.0.0.1' }, ui: { enabled: false } } };
  fs.writeFileSync(path.join(dir, 'firebase.json'), JSON.stringify(cfg), 'utf8');
  const isWin = process.platform === 'win32';
  const child = spawn(isWin ? 'firebase.cmd' : 'firebase', ['emulators:start', '--only', 'hosting', '--project', 'demo-gambot-regression', '--config', 'firebase.json'], {
    cwd: dir,
    shell: isWin,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });
  let log = '';
  child.stdout.on('data', (d) => { log += d; });
  child.stderr.on('data', (d) => { log += d; });
  const base = `http://127.0.0.1:${p}`;
  const up = await waitUp(base, 90000);
  const stop = () => {
    try {
      if (isWin) execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
      else child.kill('SIGTERM');
    } catch { /* already gone */ }
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* ignore */ }
  };
  if (!up) { stop(); throw new Error('hosting emulator did not start:\n' + log.slice(-1500)); }
  return { base, stop, dir };
}

module.exports = { startHostingEmulator };
