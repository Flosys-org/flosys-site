# flosys-site
FLOSYS marketing site — flosys.org. Static pages served by GitHub Pages from Flosys-org/flosys-site. The committed `.html` files are what is served. `.github/workflows/prices.yml` checks every push and pull request (the pages match `build/`, the tests pass) and keeps the prices on the price sheet.

## Changing a page
Edit `build/`, run `node build/build.mjs`, commit both the source and the output. `node build/build.mjs --check` fails when the committed output is stale. Details and the content-file format for guide pages: `build/README.md`.

- **Generated** (never edit the `.html` by hand): `index`, `pricing`, `never-miss`, `answer`, `booked`, `demo`, `partners`, `about`, `guides`, `404`, `start`, `signup`, every guide in `build/pages/`, `sitemap.xml`, `robots.txt`.
- **Hand-kept legal pages**: `terms.html`, `privacy.html`, `refund.html`. The build only stamps the shared footer between the `build:footer` markers. Their "Text messaging (SMS)" sections are the wording the carrier registration (10DLC) was approved against: do not change them. `tests/site.test.mjs` compares them byte for byte.
- **Written by the app repo** (`hq-app/scripts/site-legal-pages.mjs <this checkout>` in Flosys-org/flosys): `policies.html`, `client-agreement.html`. Their legal text (between the `legal:body` markers) comes from that repo's `docs/legal` and is never edited here. Their look is this site's: the script wraps the text in `legalPage()` from `build/lib.mjs`, and `node build/build.mjs` re-stamps the same head, header, footer and scripts around the untouched text, so a change to the nav or footer reaches them without the app repo.
- The footer links "SMS Privacy Policy", "SMS Terms & Conditions" and "Opt in to FLOSYS text messages" must stay on every page exactly as they are.

## Prices
The source of every number is HQ's price sheet, through its public price list (`GET https://hq.flosys.org/api/public/prices`, field `self_serve`). Nobody types a price here.
- **When a page opens**, `assets/demo.js` corrects it from the list and takes a plan that is not open off the page.
- **Every hour**, `.github/workflows/prices.yml` runs `node build/sync-prices.mjs` (copies the list's numbers into `build/prices.json`), `node build/build.mjs`, the tests, and commits if a number moved. HQ also starts that job the moment a price is saved. So the page with no script and the JSON-LD follow the sheet within the hour.
- `build/prices.mjs` holds the plans' WORDS only. Usage allowances and extra-usage rates are never on the site.
- GitHub switches a scheduled job off after 60 days with no commit to the repo; HQ's Systems › Changes says so if the numbers fall behind.

## The Systems map
`build/map-pages.json` lists every page and the part of the Flosys Systems map it belongs to; the test fails when a page is missing from it. See `CLAUDE.md`.

## Scripts
- `assets/demo.js` — on every page: keeps `?ref=` and `?s=`, writes every sign-up link (`a[data-signup]`), applies the price list, runs the "Test Flo for your business" demo box (`<div data-demo-box>`, HQ `/api/public/demo`), first-party counting.
- `assets/site.js` — nav, reveals, the 3D sound bars (three.js, fetched late on wide screens only), Talk-to-Flo (HQ `/api/public/website-flo/webcall`).
- `assets/flow-orb.js` — the floating sound-bars launcher and "type instead" chat.

## Tests
`node tests/site.test.mjs` (see `tests/README.md`).
