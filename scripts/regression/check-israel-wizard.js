'use strict';
// Israel guard for the shared signup wizard. Phase 1 may only ADD one flat `attribution` object to the signup payload
// (CS-D1). It must never send `country` (CS-D2 was removed: the server's IsIsraeliCustomer gives companyInfo.country first
// priority, so sending it could change an Israeli customer's billing currency), and the identity/ID rules of the wizard
// must be untouched.
//   node scripts/regression/check-israel-wizard.js
const path = require('path');
const { ROOT, BASELINE_DIR, Report, readText, readJson } = require('./lib/util');
const { objectKeys } = require('./lib/jsobj');

function main() {
  const rep = new Report('check-israel-wizard');
  const frozen = readJson(path.join(BASELINE_DIR, 'wizard-payload-keys.json'));
  const verification = readText(path.join(ROOT, 'src', 'components', 'OnBoard', 'Verification.js'));

  const parsed = objectKeys(verification, /const\s+data\s*=\s*\{/);
  if (!rep.check(!!parsed, 'payload literal "const data = {" found in Verification.js', 'payload literal not found in Verification.js (file restructured?)')) {
    process.exit(rep.finish());
  }

  const allowedRoot = new Set(frozen.allowedAdditions.rootKeys);
  const now = new Set(parsed.keys);
  for (const k of frozen.rootKeys) rep.check(now.has(k), `root key kept: ${k}`, `root key REMOVED/renamed: ${k}`);
  for (const k of parsed.keys) {
    if (frozen.rootKeys.includes(k)) continue;
    rep.check(allowedRoot.has(k), `new root key allowed: ${k}`, `new root key NOT allowed in Phase 1: "${k}" (allowed: ${[...allowedRoot].join(', ')})`);
  }
  for (const k of frozen.forbiddenRootKeys) rep.check(!now.has(k), `forbidden root key absent: ${k}`, `FORBIDDEN root key present: ${k}`);

  for (const [obj, list] of [['companyInfo', frozen.companyInfoKeys], ['contactInfo', frozen.contactInfoKeys], ['simInfo', frozen.simInfoKeys]]) {
    const cur = parsed.nested[obj] || [];
    rep.check(JSON.stringify(cur) === JSON.stringify(list), `${obj} keys identical (${list.length})`, `${obj} keys changed:\n        was ${JSON.stringify(list)}\n        now ${JSON.stringify(cur)}`);
  }

  // the "attribution" key, when present, must be a plain call to the attribution builder (flat object, no PII)
  if (now.has('attribution')) {
    rep.check(/attribution\s*:\s*buildSignupAttribution\(\)/.test(verification), 'attribution built by buildSignupAttribution()', 'attribution must be exactly `attribution: buildSignupAttribution()`');
    const lib = path.join(ROOT, 'src', 'lib', 'signupAttribution.js');
    try {
      const src = readText(lib);
      rep.check(!/country|email|phone|name\b|token/i.test(src.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '')), 'signupAttribution.js references no PII/country fields (code only)', 'signupAttribution.js mentions country/email/phone/name/token in code');
    } catch { rep.fail('src/lib/signupAttribution.js missing although payload has attribution'); }
  }

  // wizard identity rules (not changed in Phase 1)
  const basic = readText(path.join(ROOT, 'src', 'components', 'OnBoard', 'BasicInfo.js'));
  rep.check(/idRegex\s*=\s*\/\^\[0-9\]\{9\}\$\//.test(basic), 'BasicInfo.js idRegex is still /^[0-9]{9}$/', 'BasicInfo.js idRegex changed');
  rep.check(/Asia\/Jerusalem/.test(basic), 'BasicInfo.js still contains the Asia/Jerusalem default (Hebrew)', 'BasicInfo.js no longer mentions Asia/Jerusalem');

  process.exit(rep.finish());
}
main();
