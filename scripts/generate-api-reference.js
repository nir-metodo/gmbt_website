// Generates public/api-reference.json - a compact, machine-readable copy of the Developer Guide (src/lib/apiDocsData.js),
// served at https://gambot.co.il/api-reference.json.
//
// Why: Pilpel (the in-app Copilot) reads this file LIVE (cached ~10 min) so it always answers integration questions
// (Make / Zapier / n8n / custom code - "how do I send a regular / template message", "how do I get incoming messages")
// from the real endpoint list instead of guessing. The single source of truth stays apiDocsData.js - never edit the JSON.
// Runs automatically as the "prebuild" npm script. Manual run: node scripts/generate-api-reference.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'src', 'lib', 'apiDocsData.js'), 'utf8');

// apiDocsData.js is an ES module and the package is CommonJS: drop the `export` keywords and evaluate it in a function scope.
const mod = new Function(
  src.replace(/^export\s+/gm, '') +
    '\n;return { API_BASE, MCP_REMOTE_URL, API_INTRO, API_SECTIONS, API_SCOPES, API_INBOUND };'
)();

const SITE = 'https://gambot.co.il';

// HTML (the guide renders HTML snippets) -> plain text with `code` kept as backticks.
const text = (s) =>
  typeof s !== 'string'
    ? s
    : s
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<code>([\s\S]*?)<\/code>/gi, '`$1`')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&nbsp;/g, ' ')
        .replace(/&quot;/g, '"')
        .trim();
const bi = (o) => (o ? { he: text(o.he), en: text(o.en) } : undefined);
const cut = (s, n) => (typeof s === 'string' && s.length > n ? s.slice(0, n) + '...' : s);

const sections = mod.API_SECTIONS.map((s) => ({
  id: s.id,
  title: bi(s.title),
  description: bi(s.description),
  url: `${SITE}/developers/#${s.id}`,
  endpoints: (s.endpoints || []).map((e) => ({
    method: e.method,
    path: e.path,
    scope: e.scope,
    summary: bi(e.summary),
    params: (e.params || []).map((p) => ({
      name: p.name,
      in: p.in,
      type: p.type,
      required: !!p.required,
      desc: bi(p.desc),
    })),
    request: e.request,
    response: cut(e.response, 900),
  })),
}));

const intro = mod.API_INTRO;
const inbound = mod.API_INBOUND;
const out = {
  generatedFrom: 'src/lib/apiDocsData.js',
  guideUrl: `${SITE}/developers/`,
  baseUrl: mod.API_BASE,
  mcpUrl: mod.MCP_REMOTE_URL,
  auth: {
    summary: bi(intro.auth.body),
    methods: { he: intro.auth.methods.he.map(text), en: intro.auth.methods.en.map(text) },
    where: bi(intro.auth.where),
    security: bi(intro.auth.security),
  },
  envelope: intro.envelope.example,
  errors: intro.errors.rows.map((r) => ({ http: r.code, code: r.machineCode, key: r.key, he: r.he, en: r.en })),
  scopes: mod.API_SCOPES.map((s) => ({ scope: s.scope, he: s.he, en: s.en })),
  inbound: {
    title: bi(inbound.title),
    intro: bi(inbound.intro),
    how: bi(inbound.how),
    events: inbound.events.map((e) => ({ type: e.type, he: text(e.he), en: text(e.en) })),
    headers: inbound.headers.map((h) => ({ key: h.key, he: h.he, en: h.en })),
    payload: inbound.payload,
    tip: bi(inbound.tip),
    url: `${SITE}/developers/#webhooks`,
  },
  sections,
};

const endpointCount = sections.reduce((n, s) => n + s.endpoints.length, 0);
if (endpointCount < 50) throw new Error(`api-reference: only ${endpointCount} endpoints parsed - apiDocsData.js structure changed?`);

const file = path.join(root, 'public', 'api-reference.json');
fs.writeFileSync(file, JSON.stringify(out));
console.log(`api-reference.json: ${sections.length} sections, ${endpointCount} endpoints, ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);

// OpenAPI 3.1 view of the same data (https://gambot.co.il/openapi.json) for tools and agents that import a spec.
// Request bodies describe the documented fields only; additional fields are allowed.
const schemaOf = (type) => {
  const t = String(type || 'string');
  if (/[|\/]/.test(t) || t === 'mixed') return {}; // documented as "one of several" - leave it open, the description says which
  if (t.endsWith('[]')) return { type: 'array', items: { type: t.startsWith('object') ? 'object' : 'string' } };
  if (/^(int|integer)$/.test(t)) return { type: 'integer' };
  if (t === 'number') return { type: 'number' };
  if (/^bool/.test(t)) return { type: 'boolean' };
  if (t === 'object') return { type: 'object' };
  if (t === 'array') return { type: 'array', items: {} };
  return { type: 'string' };
};
const paths = {};
for (const section of sections) {
  for (const e of section.endpoints) {
    const inPath = [...e.path.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
    const documented = new Map(e.params.filter((p) => p.in === 'path').map((p) => [p.name, p]));
    const parameters = [
      ...inPath.map((name) => ({ name, in: 'path', required: true, schema: { type: 'string' }, description: documented.get(name)?.desc?.en })),
      ...e.params.filter((p) => p.in === 'query').map((p) => ({ name: p.name, in: 'query', required: p.required, schema: schemaOf(p.type), description: p.desc?.en })),
    ];
    const bodyParams = e.params.filter((p) => p.in === 'body');
    const op = {
      operationId: (e.method + e.path).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/_+$/, ''),
      tags: [section.title?.en || section.id],
      summary: cut((e.summary?.en || '').split(/(?<=\.)\s/)[0], 120),
      description: e.summary?.en + (e.scope ? '\n\nRequired token scope: `' + e.scope + '`.' : ''),
      parameters,
      responses: {
        200: { description: 'Success envelope: { success, message, data }' },
        default: { description: 'Error', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } },
      },
    };
    if (bodyParams.length) {
      const required = bodyParams.filter((p) => p.required).map((p) => p.name);
      op.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: Object.fromEntries(bodyParams.map((p) => [p.name, { ...schemaOf(p.type), description: p.desc?.en }])),
              ...(required.length ? { required } : {}),
            },
          },
        },
      };
    }
    (paths[e.path] = paths[e.path] || {})[e.method.toLowerCase()] = op;
  }
}
const openapi = {
  openapi: '3.1.0',
  info: {
    title: 'Gambot WhatsApp Business API',
    version: '1',
    summary: 'REST API on the official WhatsApp Business (Cloud) API. Not WhatsApp Web automation.',
    description: out.auth.summary.en + '\n\nMCP server: ' + out.mcpUrl + ' . Full guide: ' + out.guideUrl + '?lang=en',
  },
  externalDocs: { url: out.guideUrl + '?lang=en' },
  servers: [{ url: out.baseUrl }],
  security: [{ bearer: [] }],
  tags: sections.map((x) => ({ name: x.title?.en || x.id, description: x.description?.en })),
  paths,
  components: {
    securitySchemes: { bearer: { type: 'http', scheme: 'bearer', description: 'Gambot Token (gmbt_...), from the app: Settings > General.' } },
    schemas: {
      Error: {
        type: 'object',
        description: 'Known codes: ' + [...new Set(out.errors.map((r) => r.code).filter(Boolean))].join(', '),
        properties: { success: { const: false }, error: { type: 'string' }, message: { type: 'string' }, code: { type: 'string' }, data: { type: 'object' } },
      },
    },
  },
};
const specFile = path.join(root, 'public', 'openapi.json');
fs.writeFileSync(specFile, JSON.stringify(openapi));
console.log(`openapi.json: ${Object.keys(paths).length} paths, ${(fs.statSync(specFile).size / 1024).toFixed(0)} KB`);
