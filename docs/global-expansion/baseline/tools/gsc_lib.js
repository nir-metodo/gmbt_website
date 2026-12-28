'use strict';
// Loader for the JSON dumped by gsc_dump.js (C:/temp/global_audit/gsc/).
const fs = require('fs');
const D = 'C:/temp/global_audit/gsc/';
const index = JSON.parse(fs.readFileSync(D + '_index.json', 'utf8'));
exports.get = (id, sheet) => {
  const x = index.find((e) => e.id === id && e.sheet === sheet);
  if (!x) throw new Error('no sheet ' + id + ' ' + sheet);
  return JSON.parse(fs.readFileSync(D + x.file, 'utf8'));
};
exports.index = index;
exports.objs = (rows) => { const h = rows[0]; return rows.slice(1).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };
