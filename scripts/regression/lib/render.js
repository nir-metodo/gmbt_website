'use strict';
/**
 * Renders pages of the English site to static HTML WITHOUT `next build` (the owner builds; see the workspace rules).
 *
 *  - SWC (the compiler bundled with Next.js) compiles src/**.js to CommonJS on the fly, automatic JSX runtime
 *  - `@/x` resolves to src/x, CSS modules become class-name proxies, next/link|navigation|image|script|dynamic|font are
 *    thin stubs (the router is not needed to render markup)
 *  - react-dom/server renders; React runs in development mode so DOM-nesting / key / prop warnings are collected
 *
 * It renders the same tree the browser gets for /en/**: NavbarEn + <main> + (app/en/layout.js > page) + FooterEn.
 * What it does NOT do: run effects, hydrate, apply CSS. Those are Tier-2 (owner's `out/` + browser).
 */
const fs = require('fs');
const path = require('path');
const Module = require('module');
const { ROOT } = require('./util');

const SRC = path.join(ROOT, 'src');
const APP = path.join(SRC, 'app');
const state = { pathname: '/', installed: false, warnings: [], swc: null };

process.env.NODE_ENV = process.env.NODE_ENV || 'development';
// eslint-disable-next-line import/order
const React = require(path.join(ROOT, 'node_modules', 'react'));
const { renderToStaticMarkup } = require(path.join(ROOT, 'node_modules', 'react-dom', 'server'));

const h = React.createElement;

function cssProxy() {
  return new Proxy({}, { get: (_t, key) => (key === '__esModule' ? false : String(key)) });
}

function makeStubs() {
  const Link = React.forwardRef(function Link(props, ref) {
    const { href, children, prefetch, replace, scroll, shallow, passHref, legacyBehavior, locale, ...rest } = props; // eslint-disable-line no-unused-vars
    const to = typeof href === 'string' ? href : (href && (href.pathname || '')) || '';
    return h('a', { ref, href: to, ...rest }, children);
  });
  const navigation = {
    usePathname: () => state.pathname,
    useRouter: () => ({ push() {}, replace() {}, prefetch() {}, back() {}, forward() {}, refresh() {} }),
    useSearchParams: () => new URLSearchParams(),
    useParams: () => ({}),
    notFound: () => { throw new Error('notFound() called while rendering'); },
    redirect: (to) => { throw new Error(`redirect(${to}) called while rendering`); },
  };
  const Image = (props) => {
    const { src, alt, width, height, priority, fill, quality, placeholder, loading, unoptimized, ...rest } = props; // eslint-disable-line no-unused-vars
    return h('img', { src: typeof src === 'string' ? src : src && src.src, alt, width, height, ...rest });
  };
  const Script = () => null;
  const dynamic = () => function Dynamic() { return null; };
  const font = () => ({ className: '', variable: '', style: {} });
  return {
    'next/link': { __esModule: true, default: Link },
    'next/navigation': navigation,
    'next/image': { __esModule: true, default: Image },
    'next/script': { __esModule: true, default: Script },
    'next/dynamic': { __esModule: true, default: dynamic },
    'next/head': { __esModule: true, default: () => null },
    'next/font/google': new Proxy({}, { get: () => font }),
    'next/font/local': { __esModule: true, default: font },
  };
}

/** Installs the require hooks once. Async because Next's SWC binding loads asynchronously. */
async function install() {
  if (state.installed) return;
  const swc = require(path.join(ROOT, 'node_modules', 'next', 'dist', 'build', 'swc'));
  await swc.loadBindings();
  state.swc = swc;
  const stubs = makeStubs();

  const origResolve = Module._resolveFilename;
  Module._resolveFilename = function resolve(request, parent, ...rest) {
    const req = request.startsWith('@/') ? path.join(SRC, request.slice(2)) : request;
    return origResolve.call(this, req, parent, ...rest);
  };
  const origLoad = Module._load;
  Module._load = function load(request, parent, isMain) {
    if (Object.prototype.hasOwnProperty.call(stubs, request)) return stubs[request];
    return origLoad.call(this, request, parent, isMain);
  };
  const origJs = Module._extensions['.js'];
  Module._extensions['.js'] = function compileJs(module, filename) {
    if (!filename.startsWith(SRC + path.sep)) return origJs(module, filename);
    const source = fs.readFileSync(filename, 'utf8').replace(/^\uFEFF/, '');
    const out = swc.transformSync(source, {
      filename,
      sourceMaps: false,
      swcrc: false,
      configFile: false,
      jsc: {
        parser: { syntax: 'ecmascript', jsx: true },
        target: 'es2022',
        transform: { react: { runtime: 'automatic', development: false } },
      },
      module: { type: 'commonjs' },
    });
    return module._compile(out.code, filename);
  };
  Module._extensions['.css'] = function cssModule(module) { module.exports = cssProxy(); };
  state.installed = true;
}

function load(rel) {
  return require(path.join(ROOT, rel.replace(/^\/+/, '')));
}

const PAGE_FILES = ['page.js', 'page.jsx', 'page.tsx'];
const pageFileIn = (dir) => PAGE_FILES.map((f) => path.join(dir, f)).find((f) => fs.existsSync(f)) || null;

/**
 * "/en/compare/wati-alternative/" -> { file, params } by walking src/app (static segments first, then [param] folders).
 * `{ draft: true }` looks in src/app/en/_drafts/<same path>/ instead: a PRIVATE folder (underscore prefix), which Next.js does
 * not route, so a built-but-not-yet-approved page is never exported until scripts/regression/activate-en-page.js moves it.
 */
function resolveRoute(urlPath, opts) {
  const segs = String(urlPath).split(/[?#]/)[0].split('/').filter(Boolean);
  if (opts && opts.draft) {
    if (segs[0] !== 'en' || segs.length < 2) return null;
    const file = pageFileIn(path.join(APP, 'en', '_drafts', ...segs.slice(1)));
    return file ? { file, params: {} } : null;
  }
  let dir = APP;
  const params = {};
  for (const seg of segs) {
    const entries = fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory());
    const exact = entries.find((e) => e.name === seg);
    if (exact) { dir = path.join(dir, exact.name); continue; }
    const dyn = entries.find((e) => /^\[[^\]]+\]$/.test(e.name));
    if (!dyn) return null;
    params[dyn.name.slice(1, -1)] = seg;
    dir = path.join(dir, dyn.name);
  }
  const file = ['page.js', 'page.jsx', 'page.tsx'].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
  return file ? { file, params } : null;
}

/** Every layout.js between src/app/en and the page, outermost first (the root layout and ClientLayout are not rendered). */
function layoutsFor(file) {
  const out = [];
  let dir = path.dirname(file);
  const enRoot = path.join(APP, 'en');
  while (dir.startsWith(enRoot)) {
    const lay = path.join(dir, 'layout.js');
    if (fs.existsSync(lay)) out.unshift(lay);
    dir = path.dirname(dir);
  }
  return out;
}

function captureConsole(fn) {
  const warnings = [];
  const origError = console.error;
  const origWarn = console.warn;
  console.error = (...a) => warnings.push(a.map(String).join(' '));
  console.warn = (...a) => warnings.push(a.map(String).join(' '));
  try { return { value: fn(), warnings }; } finally { console.error = origError; console.warn = origWarn; }
}

/**
 * Renders one page. Returns { route, html, metadata, warnings }.
 * `html` = header + main + footer exactly as the English site composes them (SiteChrome > NavbarEn / FooterEn).
 * opts: { draft: true } reads src/app/en/_drafts/; { params } overrides the route params; { lang: 'en' | 'he' } sets the language.
 */
async function renderPage(urlPath, opts) {
  await install();
  const route = resolveRoute(urlPath, opts && opts.draft ? { draft: true } : undefined);
  if (!route) return { route: null, html: null, metadata: null, warnings: [`no route for ${urlPath}`] };
  state.pathname = urlPath;
  const mod = require(route.file);
  const params = (opts && opts.params) || route.params;
  let metadata = mod.metadata || null;
  if (!metadata && typeof mod.generateMetadata === 'function') metadata = await mod.generateMetadata({ params, searchParams: {} });
  const NavbarEn = load('src/components/Navbar/NavbarEn').default;
  const FooterEn = load('src/components/Footer/FooterEn').default;
  const Page = mod.default;
  let body = h(Page, { params, searchParams: {} });
  for (const lay of layoutsFor(route.file).reverse()) {
    const Layout = require(lay).default;
    body = h(Layout, null, body);
  }
  let tree = h(React.Fragment, null, h(NavbarEn), h('main', { id: 'main-content' }, body), h(FooterEn));
  // `opts.lang` ('en' | 'he') wraps the page in the real LanguageProvider; without it useLanguage() falls back to Hebrew
  // (what a bilingual page SSRs as), so use it to proofread the English version of a bilingual page.
  if (opts && opts.lang) tree = h(load('src/contexts/LanguageContext').LanguageProvider, { defaultLanguage: opts.lang }, tree);
  const { value, warnings } = captureConsole(() => renderToStaticMarkup(tree));
  return { route, html: value, metadata, warnings };
}

/** The slugs a dynamic route exports (generateStaticParams), e.g. the live comparison pages. */
async function staticParamsOf(file) {
  await install();
  const mod = require(file);
  if (typeof mod.generateStaticParams !== 'function') return [];
  return mod.generateStaticParams();
}

/**
 * Every page that `next build` would export under src/app/en: static folders as they are, [param] folders expanded with
 * generateStaticParams(). @returns [{ path: '/en/pricing/', file, params }]
 */
async function listEnRoutes() {
  await install();
  const enRoot = path.join(APP, 'en');
  const out = [];
  const walk = async (dir, segs, params) => {
    const pageFile = ['page.js', 'page.jsx', 'page.tsx'].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
    const dynamicHere = segs.length && /^\[[^\]]+\]$/.test(segs[segs.length - 1]);
    if (pageFile && !dynamicHere) out.push({ path: `/en/${segs.join('/')}${segs.length ? '/' : ''}`, file: pageFile, params });
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory() || e.name.startsWith('_')) continue;
      const sub = path.join(dir, e.name);
      if (/^\([^)]+\)$/.test(e.name)) { await walk(sub, segs, params); continue; } // route group: no URL segment
      if (/^\[[^\]]+\]$/.test(e.name)) {
        const sp = ['page.js', 'page.jsx', 'page.tsx'].map((f) => path.join(sub, f)).find((f) => fs.existsSync(f));
        const list = sp ? await staticParamsOf(sp) : [];
        const key = e.name.slice(1, -1);
        for (const p of list) {
          out.push({ path: `/en/${[...segs, p[key]].join('/')}/`, file: sp, params: { ...params, [key]: p[key] } });
        }
        continue; // deeper folders under a dynamic segment are not used by the English site
      }
      await walk(sub, [...segs, e.name], params);
    }
  };
  await walk(enRoot, [], {});
  return out;
}

module.exports = { install, renderPage, resolveRoute, staticParamsOf, listEnRoutes, layoutsFor, state, SRC, APP };
