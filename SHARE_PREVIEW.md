# Link previews for shared links

WhatsApp, SMS and e-mail crawlers do not run JavaScript, so a link to a static page / SPA always shows the page's static
`<head>`. The public pages therefore get their preview text from a small Firebase Function that serves the same page
with a document-specific `<head>`. People get exactly the page they got before; only the `<head>` differs.

Two Hosting sites, one function each (same design, same backend endpoint):

| Site | Function | Pages |
|---|---|---|
| `gambot.co.il` (this repo, `functions/`) | `shareMeta` | quote, invoice, document to sign, form |
| `app.gambot.co.il` (gmbt_frontend, `functions/`) | `sharePreview` | web form, landing page, catalog, payment page |

```
crawler / browser -> Hosting rewrite -> function
                        |-- page HTML: website: /__shell/<page> (copy made by scripts/copy-shells.js after `next build`)
                        |              app:     /index.html
                        `-- preview:   GET {backend}/api/Webhooks/GetShareMeta  (business name, logo, recipient)
```

## What a preview shows

| Link | Title | Description |
|---|---|---|
| Quote `gambot.co.il/quote?org&id` | הצעת מחיר מ-{business} | עבור {customer} · מס׳ {number} |
| Invoice `gambot.co.il/invoice?org&id` | {document type} מ-{business} | עבור {customer} · מס׳ {number} |
| Document to sign `/{org}/esignature/{id}/sign/{token}` | מסמך לחתימה מ-{business} | {document name} · עבור {signer} |
| Form (document) `/{org}/form/{id}/{token}` | טופס למילוי מ-{business} | {form name} |
| Web form `app.gambot.co.il/forms/{org}/{slug}` | the form's own title | the form's description · {business} |
| Landing page `app.gambot.co.il/p/{slug}` | the hero block's title (else the business name) | the hero subtitle · {business} |
| Catalog `app.gambot.co.il/catalog/{org}` | קטלוג מ-{business} | לצפייה בקטלוג המוצרים |
| Payment `app.gambot.co.il/pay/{org}/{txId}` | תשלום ל-{business} | {payment description} · עבור {customer} |

Every description ends with `· Powered by Gambot`. Image = the logo (https only). **Never amounts.** `?lang=en` gives English.
A catalog preview is only produced when catalog sharing is on or the personal `?p=` token is valid; an esign / form preview needs
a valid signing token.

Business name, in order: the quote / invoice's own `branding.companyName`; `InvoiceSettings/branding` then
`QuoteSettings/branding` (`companyName`, `logo`/`logoUrl`); `Organization/{org}.CompanyName`. The raw organization id is never
shown (the title is then just the document type). Logo: the same sources, then `Organization/{org}.CompanyLogo`
(`data:` URLs are ignored).

## Activate (one time) - order matters

History: the app project already had a `formPreview` function; its `/forms/**` rewrite was removed on 2026-06-11 (commit
`7c0d14d`), and `functions.list` on `gambot-a383d` answers "Cloud Functions API has not been used" - i.e. Cloud Functions
are not enabled on the project today.

1. Firebase project `gambot-a383d` must be on the Blaze plan; enable Cloud Functions, Cloud Build and Artifact Registry.
2. Deploy the backend (it contains `GetShareMeta`).
3. Website: `cd functions && npm install`, then `npm run build` (the `postbuild` script copies the pages to `out/__shell/`).
4. App: `cd functions && npm install` (gmbt_frontend), then build the app as usual.
5. Deploy the **functions first**: `firebase deploy --only functions` in each repo.
6. Only then add the rewrites and deploy hosting.

   `gmbt_website/firebase.json` (replace the existing `/*/esignature/*/sign/*` and `/*/form/*/*` rewrites):

```json
{ "source": "/quote",    "function": { "functionId": "shareMeta", "region": "europe-west1" } },
{ "source": "/quote/",   "function": { "functionId": "shareMeta", "region": "europe-west1" } },
{ "source": "/invoice",  "function": { "functionId": "shareMeta", "region": "europe-west1" } },
{ "source": "/invoice/", "function": { "functionId": "shareMeta", "region": "europe-west1" } },
{ "source": "/*/esignature/*/sign/*", "function": { "functionId": "shareMeta", "region": "europe-west1" } },
{ "source": "/*/form/*/*",            "function": { "functionId": "shareMeta", "region": "europe-west1" } }
```

   `gmbt_frontend/firebase.json` (before the final `"**"` rewrite):

```json
{ "source": "/forms/**", "function": { "functionId": "sharePreview", "region": "europe-west1" } },
{ "source": "/p/*",      "function": { "functionId": "sharePreview", "region": "europe-west1" } },
{ "source": "/catalog/*", "function": { "functionId": "sharePreview", "region": "europe-west1" } },
{ "source": "/pay/*/*",  "function": { "functionId": "sharePreview", "region": "europe-west1" } }
```

Do not add the rewrites before the functions are deployed - those links would stop working.

Hosting serves an exact-match static file before any rewrite, so `scripts/copy-shells.js` MOVES `quote/index.html` and
`invoice/index.html` to `__shell/` (otherwise the `/quote` and `/invoice` rewrites would never run). Always deploy the website
from a fresh `npm run build`.

Status 2026-12-03: both functions and both Hosting sites are deployed with the rewrites. The links work and show the static
preview until the backend (`GetShareMeta`) is deployed; after that they show the business-specific preview.

## Notes

- If the backend is slow / down / the id is unknown, the page is served unchanged.
- WhatsApp caches a preview per URL, so links that were already sent keep their old preview.
- Not covered: `/catalog/{org}/r/{selectionId}` (the seller's own view of a customer's selection), Gambot's own subscription
  payment page (`gambot.co.il/addpayment`, not a business-to-customer link), `/unsubscribe`.
- To test: `curl -A WhatsApp "https://gambot.co.il/quote?org=<org>&id=<quoteId>"` and look at the `og:` tags.
