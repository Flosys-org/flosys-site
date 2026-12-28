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
- `assets/site.js` — nav, the motion system's script half (scroll reveals, cursor follower, hovers), the 3D sound bars (three.js, fetched late on wide screens only), Talk-to-Flo (HQ `/api/public/website-flo/webcall`).
- `assets/flow-orb.js` — the floating sound-bars launcher and "type instead" chat.

## Motion (28 Dec 2026)
One motion system for every page, in `assets/site.css` (the tokens at the top, the rules in the last section) and `assets/site.js`.
- **Tokens:** `--dur-1` 160 ms and `--dur-2` 240 ms (hovers, presses, open and close), `--dur-head` 520 ms (headline words), `--dur-reveal` 600 ms (scroll reveals), `--stagger` 70 ms, `--ease-out` (entrances) and `--ease-hover`. Use these; do not type a new duration or curve.
- **Rules:** animate only `transform` and `opacity` (the test reads every `@keyframes`); the resting state of anything is visible, and the animation supplies only the starting pose, so a failed script hides nothing; the demo box is never animated or hidden; hovers sit inside `@media (hover:hover)`, and everything tappable has an `:active` state; `prefers-reduced-motion` switches all of it off (the last block of the stylesheet).
- **What there is:** the headline's words rise into a mask (`splitHeadline()` in `build/lib.mjs`, done at build time, plain CSS); scroll reveals with a stagger inside groups (`.rv`, added by `site.js` only to things still below the fold, and taken off again once they have arrived); the aurora behind the top of the page (`.aurora`, drifting, with scroll parallax where the browser supports scroll-driven animation); the cursor follower (`.cur`, a real mouse only, the system cursor inside form fields and the demo box); magnetic pull on `.btn-primary` only; the plan cards' lift, glow and moving border (`.edge`); a cross-fade between pages (`@view-transition`).
- **No animation library.** Everything asked for was within reach of CSS and about 2 KB of script, so GSAP was not added: it would have cost every phone about 30 KB for no visible difference. If a later effect truly needs it, load it deferred and on a mouse device only.
- **Fonts** are served from `assets/fonts` (Syne and Manrope, latin, SIL Open Font License: the licence files sit beside them) and preloaded. Each has a stand-in sized to take the same room (`"Syne Fallback"`, `"Manrope Fallback"` in the stylesheet), so the page does not shift when the real font arrives. One stand-in per weight: its `size-adjust` is the measured width of the site's own text in the real font over the same text in Arial, and its `ascent-override` / `descent-override` are the real font's line metrics divided by that size, so a line is the same height too. The opening paragraph (`.lede`) has stand-ins of its own (`"Manrope Fallback Lede"` on a phone, `"Manrope Fallback Lede Wide"` above 600 px), because it is set larger and wraps over more lines than body text; the sizes are pinned by the test, and `SITE_FONT_LAYOUT=1 node tests/site.test.mjs` lays the first screen of nine pages out with the real fonts and with the stand-ins and fails if a block moves (run it before changing a stand-in's size or an opening paragraph; it needs a machine with Arial, Helvetica or Liberation Sans). The city pages' large headline (`.kind-city h1`) has a stand-in of its own from 1024 px (`"Syne Fallback City"`, 159.2%): in the 165.7% one it wrapped over one line more than in Syne; the same run checks the four city headlines line by line at 1366. The three hand-kept legal pages still link Google Fonts in their own head.

## Tests
`node tests/site.test.mjs` (see `tests/README.md`).
