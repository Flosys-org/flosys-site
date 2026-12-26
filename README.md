# flosys-site
FLOSYS marketing site — flosys.org. Static pages served by GitHub Pages from Flosys-org/flosys-site. There is no CI build: the committed `.html` files are what is served.

## Changing a page
Edit `build/`, run `node build/build.mjs`, commit both the source and the output. `node build/build.mjs --check` fails when the committed output is stale. Details and the content-file format for guide pages: `build/README.md`.

- **Generated** (never edit the `.html` by hand): `index`, `pricing`, `never-miss`, `answer`, `booked`, `demo`, `partners`, `about`, `guides`, `404`, `start`, `signup`, every guide in `build/pages/`, `sitemap.xml`, `robots.txt`.
- **Hand-kept legal pages**: `terms.html`, `privacy.html`, `refund.html`. The build only stamps the shared footer between the `build:footer` markers. Their "Text messaging (SMS)" sections are the wording the carrier registration (10DLC) was approved against: do not change them. `tests/site.test.mjs` compares them byte for byte.
- **Written by the app repo** (`hq-app/scripts/site-legal-pages.mjs <this checkout>` in Flosys-org/flosys): `policies.html`, `client-agreement.html`. Their legal text (between the `legal:body` markers) comes from that repo's `docs/legal` and is never edited here. Their look is this site's: the script wraps the text in `legalPage()` from `build/lib.mjs`, and `node build/build.mjs` re-stamps the same head, header, footer and scripts around the untouched text, so a change to the nav or footer reaches them without the app repo.
- The footer links "SMS Privacy Policy", "SMS Terms & Conditions" and "Opt in to FLOSYS text messages" must stay on every page exactly as they are.

## Prices
The live source is HQ's public price list (`GET https://hq.flosys.org/api/public/prices`, field `self_serve`). `assets/demo.js` corrects every page from it and takes a plan that is not open off the page. The numbers in the HTML and the JSON-LD are the no-script fallback and live in ONE file, `build/prices.mjs`: rebuild when the price sheet changes. Usage allowances and extra-usage rates are never on the site.

## Scripts
- `assets/demo.js` — on every page: keeps `?ref=` and `?s=`, writes every sign-up link (`a[data-signup]`), applies the price list, runs the "Test Flo for your business" demo box (`<div data-demo-box>`, HQ `/api/public/demo`), first-party counting.
- `assets/site.js` — nav, reveals, the 3D sound bars (three.js, fetched late on wide screens only), Talk-to-Flo (HQ `/api/public/website-flo/webcall`).
- `assets/flow-orb.js` — the floating sound-bars launcher and "type instead" chat.

## Tests
`node tests/site.test.mjs` (see `tests/README.md`).
