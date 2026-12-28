'use strict';
// Loads every *.html of a Next.js static export (skipping _next/) as { route -> { file, facts } }.
const fs = require('fs');
const path = require('path');
const { parseHtml, dec } = require('./html');

function routeOfFile(rel) {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel; // 404.html, payment-success-redirect.html ...
}

function listHtmlFiles(outDir) {
  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (e.name === '_next') continue; walk(p); }
      else if (e.name.endsWith('.html')) files.push(p);
    }
  })(outDir);
  return files;
}

/** @returns {Map<string, {file:string, size:number, facts:object}>} keyed by the decoded route. */
function loadOut(outDir, opts) {
  const keepRaw = !!(opts && opts.keepHtml);
  const map = new Map();
  for (const f of listHtmlFiles(outDir)) {
    const rel = path.relative(outDir, f).replace(/\\/g, '/');
    const html = fs.readFileSync(f, 'utf8');
    const route = dec(routeOfFile(rel));
    const entry = { file: rel, size: html.length, facts: parseHtml(html) };
    if (keepRaw) entry.html = html;
    map.set(route, entry);
  }
  return map;
}

module.exports = { loadOut, listHtmlFiles, routeOfFile };
