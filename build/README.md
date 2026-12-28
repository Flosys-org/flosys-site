# build/ — the page generator

Plain node, no dependencies.

    node build/build.mjs          # write every generated file into the repo root
    node build/build.mjs --check  # write nothing; exit 1 when a committed file is stale

Then commit `build/` and the output together.

| File | What it is |
| --- | --- |
| `prices.mjs` | The ONE place fallback prices, plan names, one-liners and free-trial lines live. Prices appear in the HTML fallback and in JSON-LD: rebuild when the price sheet changes. |
| `lib.mjs` | `legalPage()`: the shell for the two app-written legal pages (`policies`, `client-agreement`). `splitHeadline()`: cuts a page's first `<h1>` into words for the headline reveal (the heading keeps its words whole in `aria-label`; a page can opt out with `splitHeadline: false`). Shared partials: head (title, description, canonical, Open Graph, Twitter, JSON-LD), nav, footer, the demo box mount, plan cards, sample exchange, FAQ, Talk-to-Flo panel, scripts. |
| `content/*.mjs` | The core pages. Each default-exports a page `{ slug, title, description, updated, hasDemo, jsonld, body() }` or a list of them. |
| `article.mjs` | The template for guide pages, the `/guides` hub and the Guides block on the home page. |
| `pages/*.mjs` | One guide page per file (format below). Picked up automatically. |

The build fails when a title is over 60 characters, a description is over 155, two pages share a title or a slug, or a guide file is missing a field.

## Adding a guide page: `build/pages/<slug>.mjs`

```js
export default {
  slug: 'missed-call-cost',            // the address: https://flosys.org/missed-call-cost  (lower case, digits, hyphens)
  kind: 'guide',                       // 'guide' | 'trade' | 'city' | 'compare'  (the group on /guides)
  plan: 'never_miss',                  // 'never_miss' | 'answer' | 'book': the plan card and sign-up button on the page
  updated: '2026-12-25',               // shown as "Last reviewed", and the sitemap's lastmod
  title: '… | Flosys',                 // <title>, 60 characters at most, unique
  description: '…',                    // meta description, 155 characters at most
  eyebrow: 'Guide',                    // small line above the h1
  h1: '…',
  lede: '…',                           // one or two sentences under the h1 (HTML allowed)
  sections: [ { h2: '…', html: '<p>…</p>' } ],            // the body; html is written as is
  sample: { kind: 'text' | 'voice', business: 'Company ABC',
            lines: [ { who: 'Flo' | 'Caller' | 'sys', text: '…' } ] },   // optional
  faq: [ { q: '…', a: '…' } ],         // optional; also written as FAQ JSON-LD
  scripts: ['/assets/calc.js'],        // optional: extra scripts for this page
};
```

Every guide gets, in this order: breadcrumb, eyebrow, h1, lede, "Last reviewed", the demo box, the sections, the sample exchange, the plan card with its sign-up button, the FAQ, links to sibling guides (same kind first), and Article + Breadcrumb + FAQ JSON-LD. It is added to `/guides`, the home page's Guides block and `sitemap.xml`.

`missed-call-cost.mjs` is the worked example.

## Rules for anything written here
- Her name is Flo. Flosys is for any small business: never say it is only for one trade.
- The only phone number is the work line 346-590-6353, the only email is josh@flosys.org, the only address is the mailing address. Use the constants in `lib.mjs`.
- No customer names, testimonials or statistics that cannot be supported. Sample exchanges use "Company ABC".
- Never the word "unlimited", never a count of minutes or calls, never a usage allowance or extra-usage rate. Free-trial lengths come from `prices.mjs` (`data-pf="<plan>.free"`), not from typed text.
- Sign-up links are `<a data-signup="<plan id>">` (use `signupBtn(plan)`); `assets/demo.js` writes the address.
- Do not add a sentence that assumes a rep or a call with us: sign-up is online.
