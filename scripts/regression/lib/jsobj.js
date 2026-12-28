'use strict';
// Tiny JS object-literal scanner (no parser dependency): finds `const <name> = {` and returns the keys of that literal
// (and of nested object-valued keys). Skips strings, template literals and comments. Good enough for flat, hand-written
// payload objects like the one in OnBoard/Verification.js - NOT a general JS parser.

function skipString(src, i) {
  const q = src[i];
  i++;
  while (i < src.length) {
    const c = src[i];
    if (c === '\\') { i += 2; continue; }
    if (c === q) return i + 1;
    i++;
  }
  return i;
}

/** Returns the index just after the matching close of the bracket at `open` (supports {} [] ()). */
function matchBracket(src, open) {
  const pairs = { '{': '}', '[': ']', '(': ')' };
  const stack = [pairs[src[open]]];
  let i = open + 1;
  while (i < src.length && stack.length) {
    const c = src[i];
    if (c === '"' || c === "'" || c === '`') { i = skipString(src, i); continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? src.length : e + 2; continue; }
    if (c === '{' || c === '[' || c === '(') stack.push(pairs[c]);
    else if (c === '}' || c === ']' || c === ')') { if (c === stack[stack.length - 1]) stack.pop(); }
    i++;
  }
  return i;
}

/** Split the inside of an object literal into top-level `key: value` entries. */
function splitEntries(body) {
  const entries = [];
  let depth = 0;
  let start = 0;
  let i = 0;
  while (i < body.length) {
    const c = body[i];
    if (c === '"' || c === "'" || c === '`') { i = skipString(body, i); continue; }
    if (c === '/' && body[i + 1] === '/') { while (i < body.length && body[i] !== '\n') i++; continue; }
    if (c === '/' && body[i + 1] === '*') { const e = body.indexOf('*/', i + 2); i = e < 0 ? body.length : e + 2; continue; }
    if (c === '{' || c === '[' || c === '(') depth++;
    else if (c === '}' || c === ']' || c === ')') depth--;
    else if (c === ',' && depth === 0) { entries.push(body.slice(start, i)); start = i + 1; }
    i++;
  }
  if (body.slice(start).trim()) entries.push(body.slice(start));
  return entries;
}

function stripComments(s) {
  return s.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
}

function entryKey(entry) {
  const e = stripComments(entry).trim();
  if (!e) return null;
  if (e.startsWith('...')) return '...' + e.slice(3).trim();
  const m = e.match(/^(?:'([^']+)'|"([^"]+)"|([A-Za-z_$][\w$]*))\s*(?::|$)/);
  return m ? (m[1] || m[2] || m[3]) : null;
}

/** @returns {{keys:string[], nested:Object<string,string[]>}|null} */
function objectKeys(src, declRegex) {
  const m = declRegex.exec(src);
  if (!m) return null;
  const open = src.indexOf('{', m.index + m[0].length - 1);
  if (open < 0) return null;
  const end = matchBracket(src, open);
  const body = src.slice(open + 1, end - 1);
  const keys = [];
  const nested = {};
  for (const entry of splitEntries(body)) {
    const key = entryKey(entry);
    if (!key) continue;
    keys.push(key);
    const afterColon = stripComments(entry).replace(/^[^:]*:/, '').trim();
    if (afterColon.startsWith('{')) {
      const inner = afterColon.slice(1, matchBracket(afterColon, 0) - 1);
      nested[key] = splitEntries(inner).map(entryKey).filter(Boolean);
    }
  }
  return { keys, nested };
}

module.exports = { objectKeys, matchBracket, splitEntries, entryKey };
