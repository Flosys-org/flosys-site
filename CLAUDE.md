# flosys-site — rules for every session

This is flosys.org. Read `README.md` and `build/README.md` first. The pages are GENERATED: edit `build/`, run `node build/build.mjs`, commit source and output, and run `node tests/site.test.mjs`.

## The Systems map (standing rule, Kirby, 27 Dec 2026)
Flosys has ONE list of every part of the company and every line between the parts: the Systems map (HQ › Systems › Map). The list lives in the app repo, `Flosys-org/flosys`: `hq-app/lib/systems/map-nodes.ts` (parts) and `hq-app/lib/systems/map-edges.ts` (lines). This website is six parts on it: `site`, `site_pricing`, `site_products`, `site_demo`, `site_guides`, `site_legal`.

- **Before you build:** read `build/map-pages.json` (every page and the part it belongs to) and, if the app repo is in your session, the map's list.
- **Before you finish:** every page you added has a line in `build/map-pages.json` (the test fails otherwise). A new KIND of page, a new outside service the site calls, or a new thing the site reads from HQ needs a part or a line on the map in the app repo: add it there in the same job, or say plainly in your report that it is still to add.
- **Your change is announced by itself:** when your commit lands on `main`, HQ sees that the website moved and records it on Systems › Changes, with every part's answer. Say in your report what you changed so the record can be checked against it.

## Prices
Never type a price, a setup fee or a free-trial length in a page, in `build/content`, or in `build/prices.mjs`. The numbers come from HQ's price sheet: live when a page opens (`assets/demo.js`), and copied hourly into `build/prices.json` by `.github/workflows/prices.yml` (`node build/sync-prices.mjs`). Usage allowances and extra-usage rates are never on the site. A sentence that states a price in words on a guide page is something the price sheet cannot follow: do not add one.

## Do not change
The SMS sections of `terms.html` and `privacy.html`, and the three SMS footer links (the carrier registration was approved against them). `policies.html` and `client-agreement.html` are written by the app repo's `hq-app/scripts/site-legal-pages.mjs`.

## Motion (standing rule, Kirby, 28 Dec 2026)
The site moves one way everywhere: read "Motion" in `README.md` before adding or changing an effect. Use the tokens in `assets/site.css`; animate only transform and opacity; never hide content that only a script can show again; never animate, cover or move a button, a price, a form field or the demo box; keep every effect off under reduced motion; no smooth-scroll library, no pinned sections. Speed wins over any effect: check mobile Lighthouse for home and pricing before and after.
