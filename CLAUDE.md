# flosys-site — rules for every session

This is flosys.org. Read `README.md` and `build/README.md` first. The pages are GENERATED: edit `build/`, run `node build/build.mjs`, commit source and output, and run `node tests/site.test.mjs`.

## How a change goes live (standing rule, 30 Dec 2026)
More than one owner works on this site, each with their own Claude Code sessions. The person in your session may not read code: explain things in plain English and do the GitHub steps for them.

1. **Start fresh.** Work on a new branch from the latest `main`. Look at the open pull requests first: if one changes the same pages, say so and wait for it to merge.
2. **Never push to `main`.** `main` is the live site: what lands there is on flosys.org within minutes. Every change goes through a pull request. (The hourly price job is the one thing that commits to `main` by itself. Leave it alone.)
3. **Check it.** Run `node build/build.mjs`, `node build/build.mjs --check` and `node tests/site.test.mjs`. The tests need Playwright with Chromium: `npm install --no-save playwright@1 && npx playwright install --with-deps chromium`. If it cannot be installed in your session, the `prices` check on the pull request runs the same tests. Never commit `package.json`, `package-lock.json` or `node_modules`.
4. **Merge it yourself** when every check on the pull request is green. No second person has to approve it. Never merge on a red or unfinished check, and never weaken a test to get past one.
5. **Look at the live page** after the merge, then tell the person what changed and the address to see it at. If the live page is wrong, revert your pull request straight away, then fix it.

**Ask the person first, and suggest they tell the other owner,** before changing what a plan includes, a promise or guarantee, or the wording of `terms.html`, `privacy.html` or `refund.html`. Prices are never changed here: see "Prices".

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
