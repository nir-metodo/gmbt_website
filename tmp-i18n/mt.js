const fs = require('fs');
const en = require('./en.json');
const KEEP = new Set(['Gambot', 'Question', 'Answer', 'noopener noreferrer', 'Grok', 'Perplexity', 'Meta Muse', 'Manus', 'Instinct', 'Poke', 'Town',
  'Claude Desktop', 'Claude Code', 'Cursor', 'OpenAI Codex', 'Gemini CLI', 'VS Code and GitHub Copilot', 'Windsurf', 'Replit', 'Lovable',
  'Gambot Agent Skill', 'Make', 'Zapier', 'Microsoft Copilot Studio', 'Shopify', 'Google Workspace', 'Google Ads', 'Meta Business Agent', 'TikTok Lead Ads',
  'Facebook and Instagram Lead Ads', 'WhatsApp Coexistence', 'WhatsApp API', 'Meta Verified', 'Gmail, Calendar, Sheets and Drive']);
const langs = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function mt(tl, s) {
  const lead = s.match(/^\s*/)[0];
  const trail = s.match(/\s*$/)[0];
  const core = s.trim();
  for (let a = 0; a < 5; a++) {
    try {
      const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${tl}&dt=t&q=${encodeURIComponent(core)}`);
      if (r.status !== 200) throw new Error(r.status);
      const j = await r.json();
      return lead + j[0].map((x) => x[0]).join('') + trail;
    } catch (e) { await sleep(800 * (a + 1)); }
  }
  return null;
}
(async () => {
  for (const tl of langs) {
    const out = new Array(en.length).fill(null);
    let next = 0;
    const worker = async () => {
      while (next < en.length) {
        const i = next++;
        if (KEEP.has(en[i])) continue;
        out[i] = await mt(tl, en[i]);
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
    fs.writeFileSync(`${tl}.mt.json`, JSON.stringify(out));
    console.log(tl, out.filter((x) => x === null).length, 'null');
  }
})();
