# tests/

    node tests/site.test.mjs

Needs node 20+ and Playwright with Chromium already installed (`require('playwright')` must resolve; nothing is installed by the test). It makes no network request: the repo is served from a local port the way GitHub Pages serves it (extensionless addresses, `404.html`), and HQ's public price list and demo endpoints are faked inside the test. Fonts and CDN scripts are answered empty.

What it checks, at 390x844 and 1366x900:
- `node build/build.mjs --check`: the committed pages match `build/`.
- No page or script contains "683-4178", "Magnolia", "cal.com", "unlimited" or "sales call"; the only phone number is the work line and the only email is Josh's.
- The SMS sections of `terms.html` and `privacy.html` are byte for byte the registered wording (`tests/fixtures/`, and `main` when it is there).
- Titles, descriptions, canonicals, share tags, JSON-LD, sitemap and robots.txt.
- Every page loads with no console error and no horizontal scroll; the three SMS footer links and the mailing address are on every page; tap targets are at least 44 px on the phone; the phone menu opens.
- The demo box: consent starts unticked, the button is disabled until both fields are plausible and the box is ticked, then form → reading → ready → texting → finished, busy, an API error, resume after a reload, share, and the counting events.
- Sign-up links get `?plan`, `&ref` and `&demo`; `/start` and `/signup` redirect keeping them.
- A plan the price list omits leaves the page; prices, labels and free-trial lines are corrected from the list.
- With JavaScript off, and with the scripts failing to load, nothing stays invisible.
- The motion system: the tokens exist; every keyframe animates only transform and opacity; no transition moves the layout; no animation library; a split headline says exactly what its label says; on a phone there is no cursor follower, the demo box is never animated, the home page does not shift while loading, and after scrolling every card has arrived; with a mouse the follower appears, closes to a point on a link and steps aside inside the demo box; with reduced motion nothing animates and everything is in place.

`policies.html` and `client-agreement.html` take their legal text from the app repo, so the word, phone and email checks only note what they find in them. They wear this site's shell, so `build --check`, the page-load, horizontal-scroll and footer checks cover them like any other page.
