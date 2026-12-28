#!/usr/bin/env node
// Browser test for flosys.org. Serves the repo as GitHub Pages would, fakes HQ's two public endpoints
// (the price list and the demo), and walks every page at a phone size and a laptop size.
//   node tests/site.test.mjs            (see tests/README.md)
import { createServer } from 'node:http';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join, extname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/* ---------- tiny test kit ---------- */
let passed = 0; const failures = [];
const ok = (cond, name, detail = '') => { if (cond) passed++; else { failures.push(`${name}${detail ? ' — ' + detail : ''}`); console.log(`  FAIL ${name}${detail ? ' — ' + detail : ''}`); } };
const section = (t) => console.log(`\n${t}`);

/* ---------- static server: extensionless addresses, 404.html for the rest ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  let file = join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  if (!existsSync(file) && existsSync(file + '.html')) file += '.html';
  if (!existsSync(file) || !extname(file)) { res.writeHead(404, { 'Content-Type': TYPES['.html'] }); res.end(readFileSync(join(ROOT, '404.html'))); return; }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

/* ---------- the numbers come from the price sheet, and every page is on the Systems map ---------- */
const BUILT = JSON.parse(readFileSync(join(ROOT, 'build/prices.json'), 'utf8'));
{
  section('prices follow the price sheet');
  const { merge } = await import('../build/sync-prices.mjs');
  const src = (f) => readFileSync(join(ROOT, f), 'utf8');
  const code = (f) => src(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  ok(!/monthly:\s*\d|setup:\s*\d|free_days:\s*\d|free_minutes:\s*\d/.test(code('build/prices.mjs')), 'no price, setup fee or free-trial length is typed in build/prices.mjs');
  for (const f of readdirSync(join(ROOT, 'build/content')).map((x) => 'build/content/' + x).concat(['build/lib.mjs', 'build/build.mjs']))
    ok(!Object.values(BUILT.plans).some((p) => new RegExp('\\$' + p.monthly + '\\b').test(code(f))), `no plan price is typed in ${f}`);
  const list = (m) => ({ ok: true, self_serve: [{ id: 'book', label: 'Booked', monthly: m, setup: 0, free_days: 10, free_minutes: 150, free_line: 'Free trial: 10 days or 150 minutes of calls, whichever comes first.' }, { id: 'brand_new', monthly: 5 }] });
  const up = merge(BUILT, list(449));
  ok(up.plans.book.monthly === 449 && up.plans.book.free_days === 10 && /10 days/.test(up.plans.book.free_line) && up.moved.length >= 2, 'a price that moved on the sheet is copied into the numbers file', up.moved.join('; '));
  ok(up.plans.answer.monthly === BUILT.plans.answer.monthly && !up.plans.brand_new, 'a plan that is closed keeps its last numbers, and a plan with no page is ignored');
  ok(merge(BUILT, { ok: true, self_serve: Object.entries(BUILT.plans).map(([id, p]) => ({ id, ...p })) }).moved.length === 0, 'an unchanged sheet changes nothing (no commit every hour)');
  for (const bad of [null, { ok: false }, { ok: true }, list(0), list('abc'), list(-5)]) { let threw = false; try { merge(BUILT, bad); } catch { threw = true; } ok(threw, 'a price list that cannot be trusted changes nothing', JSON.stringify(bad)?.slice(0, 60)); }
  // the built pages carry the file's numbers, in the page and in what search engines read
  for (const [id, slug] of [['never_miss', 'never-miss'], ['answer', 'answer'], ['book', 'booked']]) {
    const html = src(slug + '.html'), m = BUILT.plans[id].monthly;
    ok(html.includes('$' + m) && new RegExp('"price":\\s*"?' + m).test(html), `${slug}.html shows $${m} and its JSON-LD says ${m}`);
  }
  const wf = existsSync(join(ROOT, '.github/workflows/prices.yml')) ? src('.github/workflows/prices.yml') : '';
  ok(/schedule:/.test(wf) && /workflow_dispatch/.test(wf) && /sync-prices\.mjs/.test(wf) && /build\.mjs/.test(wf) && /site\.test\.mjs/.test(wf), 'the hourly job syncs the numbers, rebuilds and tests before it commits');

  section('every page is on the Systems map');
  const MAP = JSON.parse(src('build/map-pages.json'));
  const html = readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  const missing = html.filter((f) => !MAP.pages[f]), gone = Object.keys(MAP.pages).filter((f) => !html.includes(f)), odd = Object.entries(MAP.pages).filter(([, part]) => !MAP.parts[part]).map(([f]) => f);
  ok(missing.length === 0, 'every page has a line in build/map-pages.json (add the page there, under its part of the Systems map)', missing.join(', '));
  ok(gone.length === 0, 'no line in build/map-pages.json points at a page that is gone', gone.join(', '));
  ok(odd.length === 0, 'every page names a part that exists on the map', odd.join(', '));
  ok(existsSync(join(ROOT, 'CLAUDE.md')) && /Systems map/.test(src('CLAUDE.md')), 'the standing rule is in CLAUDE.md');
}

/* ---------- the fake HQ ---------- */
const SHEET = [
  { id: 'never_miss', label: 'Never-Miss', monthly: 79, setup: 0, free_days: 0, free_minutes: 0, free_line: null, one_line: 'Never Miss texts back every missed call.', does: ['Texts back'], signup_url: 'https://portal.flosys.org/start?plan=never_miss' },
  { id: 'answer', label: 'Flo Answer', monthly: 149, setup: 0, free_days: 7, free_minutes: 60, free_line: 'Free trial: 7 days or 60 minutes of calls, whichever comes first.', one_line: 'Answer answers every missed call and takes the message.', does: ['Answers'], signup_url: 'https://portal.flosys.org/start?plan=answer' },
  { id: 'book', label: 'Booked', monthly: 399, setup: 0, free_days: 7, free_minutes: 150, free_line: 'Free trial: 7 days or 150 minutes of calls, whichever comes first.', one_line: 'Booked answers and books the job.', does: ['Books'], signup_url: 'https://portal.flosys.org/start?plan=book' },
];
const TOKEN = 'tok_TEST-123';
const POLLS = [
  { state: 'reading', business: null },
  { state: 'ready', business: 'Corner Test Shop' },
  { state: 'called', business: 'Corner Test Shop', called: true },
  { state: 'texting', business: 'Corner Test Shop', called: true, texts_out: 1, texts_in: 0 },
  { state: 'texting', business: 'Corner Test Shop', called: true, texts_out: 2, texts_in: 1, finished: true, how: 'text',
    plan: { id: 'never_miss', label: 'Never-Miss', monthly: 79, one_line: 'Never Miss texts back every missed call.', free_line: null } },
];

async function newContext(browser, viewport, { sheet = SHEET, startAnswer = null, js = true, block = [] } = {}) {
  const ctx = await browser.newContext({ viewport, javaScriptEnabled: js, hasTouch: viewport.width < 600, isMobile: viewport.width < 600 });
  const hq = { starts: [], events: [], polls: 0, external: [] };
  await ctx.addInitScript(() => { window.FLO_DEMO_POLL_MS = 120; });
  await ctx.route('**/*', async (route) => {
    const req = route.request(), url = new URL(req.url());
    if (url.origin === BASE) {
      if (block.some((b) => url.pathname.endsWith(b))) return route.fulfill({ status: 404, body: '' });
      return route.continue();
    }
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' };
    if (url.hostname === 'hq.flosys.org' && url.pathname === '/api/public/prices') {
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ ok: true, plans: [], self_serve: sheet, any_open: sheet.length > 0 }) });
    }
    if (url.hostname === 'hq.flosys.org' && url.pathname === '/api/public/demo') {
      if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      if (req.method() === 'POST') {
        let body = {}; try { body = JSON.parse(req.postData() || '{}'); } catch { /* not json */ }
        if (body.action === 'event') { hq.events.push(body); return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: '{"ok":true}' }); }
        hq.starts.push(body);
        const answer = startAnswer || { ok: true, t: TOKEN, number: '+13465550100', number_words: '346-555-0100', state: 'reading', window_minutes: 30, voice_seconds: 180, texts: 10 };
        return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(answer) });
      }
      const step = POLLS[Math.min(hq.polls++, POLLS.length - 1)];
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({
        ok: true, called: false, texts_in: 0, texts_out: 0, voice_seconds: 0, finished: false, how: null, plan: null, minutes_left: 29,
        signup_url: `https://portal.flosys.org/start?plan=never_miss&demo=${TOKEN}`, share_url: 'https://flosys.org/demo?s=shr123', ...step }) });
    }
    if (url.hostname === 'fonts.googleapis.com') return route.fulfill({ status: 200, contentType: 'text/css', body: '' });
    if (url.hostname === 'fonts.gstatic.com') return route.fulfill({ status: 204, body: '' });
    if (url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net') return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    if (url.hostname === 'portal.flosys.org') return route.fulfill({ status: 200, contentType: 'text/html', body: '<title>portal</title>sign-up' });
    hq.external.push(req.url());
    return route.fulfill({ status: 204, body: '' });
  });
  return { ctx, hq };
}
function watch(page) {
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

/* ---------- what is on disk ---------- */
const FOREIGN = ['policies.html', 'client-agreement.html'];        // written by the app repo, not by this one
const LEGAL = ['terms.html', 'privacy.html', 'refund.html'];
const REDIRECTS = ['start.html', 'signup.html'];
const htmlFiles = readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
const pagesToVisit = htmlFiles.filter((f) => !REDIRECTS.includes(f));
const pathOf = (f) => (f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, ''));
const SMS_LINKS = [
  ['https://flosys-org.github.io/a2p-legal/sms-privacy/', 'SMS Privacy Policy', 'SMS Privacy'],
  ['https://flosys-org.github.io/a2p-legal/sms-terms/', 'SMS Terms & Conditions', 'SMS Terms'],
  ['https://flosys-org.github.io/a2p-legal/sms-opt-in/', 'Opt in to FLOSYS text messages', 'SMS Opt-In'],
];

/* ---------- 1. source checks (no browser) ---------- */
section('Source checks');
try { execFileSync('node', [join(ROOT, 'build/build.mjs'), '--check'], { stdio: 'pipe' }); ok(true, 'build --check'); }
catch (e) { ok(false, 'build --check: committed pages match build/', String(e.stderr || e.message).trim().split('\n').slice(0, 4).join(' | ')); }

const FORBIDDEN = ['683-4178', 'Magnolia', 'cal.com', 'unlimited', 'sales call'];
// no page skips a heading level (h1 straight to h3): screen readers move by level. The CodeQL rule bars stripping tags with
// one regex, so the levels alone are read.
for (const f of htmlFiles) {
  const levels = [...readFileSync(join(ROOT, f), 'utf8').matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const skips = levels.filter((l, i) => i > 0 && l > levels[i - 1] + 1).length;
  ok(skips === 0, `${f}: no heading level is skipped`, levels.join(' '));
}
const sources = [...htmlFiles, ...readdirSync(join(ROOT, 'assets')).filter((f) => /\.(js|css)$/.test(f)).map((f) => 'assets/' + f)];
for (const f of sources) {
  const text = readFileSync(join(ROOT, f), 'utf8');
  const hits = FORBIDDEN.filter((w) => text.toLowerCase().includes(w.toLowerCase()));
  if (FOREIGN.includes(f)) { if (hits.length) console.log(`  note: ${f} (written by the app repo) still contains: ${hits.join(', ')}`); continue; }
  ok(!hits.length, `${f}: none of ${FORBIDDEN.map((w) => `"${w}"`).join(', ')}`, hits.join(', '));
}

// The only phone number on the static site is the work line. (The registered SMS wording in terms.html names
// the text sign-up line: that section is protected and is taken out before looking.)
const cut = (text, from, to) => { const a = text.indexOf(from), b = text.indexOf(to, a); return a < 0 || b < 0 ? null : text.slice(a, b); };
const TERMS_SMS = ['<h2>9 &middot; Text messaging (SMS)</h2>', '<h2>10 &middot;'];
const PRIVACY_SMS = ['<h2>Text messaging (SMS)</h2>', '<h2 id="calendar">'];
for (const f of sources) {
  if (FOREIGN.includes(f)) continue;
  let text = readFileSync(join(ROOT, f), 'utf8');
  if (f === 'terms.html') text = text.replace(cut(text, ...TERMS_SMS) || '', '');
  const phones = (text.match(/(?:\+?1[\s.-]?)?\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b|\+1\d{10}\b/g) || []).filter((n) => n.replace(/\D/g, '').slice(-10) !== '3465906353');
  ok(!phones.length, `${f}: the only phone number is the work line`, phones.join(', '));
  const emails = (text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g) || []).filter((e) => e !== 'josh@flosys.org' && !/@\d/.test(e));
  ok(!emails.length, `${f}: the only email is Josh's`, [...new Set(emails)].join(', '));
}

// Rule 2: the carrier-registered SMS wording is byte-for-byte what it was (fixtures were cut from main).
for (const [f, marks, fixture] of [['terms.html', TERMS_SMS, 'terms-sms.html'], ['privacy.html', PRIVACY_SMS, 'privacy-sms.html']]) {
  const now = cut(readFileSync(join(ROOT, f), 'utf8'), ...marks);
  ok(now != null && now === readFileSync(join(ROOT, 'tests/fixtures', fixture), 'utf8'), `${f}: the SMS section is byte-for-byte the registered wording`);
  let main = null; try { main = cut(execFileSync('git', ['-C', ROOT, 'show', `main:${f}`], { stdio: 'pipe' }).toString(), ...marks); } catch { /* no main here */ }
  if (main != null) ok(now === main, `${f}: the SMS section equals the one on main`); else console.log(`  note: no "main" to compare ${f} with; the fixture was used`);
}

const sitemap = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
ok(/Sitemap: https:\/\/flosys\.org\/sitemap\.xml/.test(readFileSync(join(ROOT, 'robots.txt'), 'utf8')), 'robots.txt names the sitemap');
const seenTitles = new Map();
for (const f of htmlFiles) {
  const text = readFileSync(join(ROOT, f), 'utf8');
  const noindex = /<meta name="robots" content="noindex">/.test(text);
  if (FOREIGN.includes(f)) { ok(!sitemap.includes(`/${f.replace('.html', '')}<`), `${f}: not in the sitemap`); if (!noindex) console.log(`  note: ${f} (written by the app repo) has no noindex tag`); continue; }
  const loc = `https://flosys.org${pathOf(f) === '/' ? '/' : pathOf(f)}`;
  ok(sitemap.includes(`<loc>${loc}</loc>`) === !noindex, `${f}: ${noindex ? 'noindex and not' : 'indexable and'} in the sitemap`);
  if (noindex) continue;
  const title = (text.match(/<title>([^<]*)<\/title>/) || [])[1] || '', desc = (text.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  ok(title.length > 0 && title.length <= 60, `${f}: title is 1 to 60 characters`, `${title.length}`);
  ok(desc.length > 0 && desc.length <= 155, `${f}: description is 1 to 155 characters`, `${desc.length}`);
  ok(!seenTitles.has(title), `${f}: title is not shared`, seenTitles.get(title)); seenTitles.set(title, f);
  ok(text.includes(`<link rel="canonical" href="${loc}">`), `${f}: canonical is ${loc}`);
  ok(/property="og:image"/.test(text) && /name="twitter:card"/.test(text), `${f}: Open Graph and Twitter tags`);
  for (const m of text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { let good = true; try { JSON.parse(m[1]); } catch { good = false; } ok(good, `${f}: JSON-LD parses`); }
}
ok(existsSync(join(ROOT, 'assets/og.png')), 'assets/og.png exists');

const browser = await chromium.launch();
const SIZES = [{ width: 390, height: 844 }, { width: 1366, height: 900 }];

/* ---------- 2. every page, both sizes ---------- */
for (const size of SIZES) {
  section(`Every page at ${size.width}x${size.height}`);
  const { ctx, hq } = await newContext(browser, size);
  for (const f of pagesToVisit) {
    const page = await ctx.newPage(); const errors = watch(page);
    const res = await page.goto(BASE + pathOf(f), { waitUntil: 'load' });
    await page.waitForTimeout(250);
    ok(res.status() === (f === '404.html' ? 200 : 200), `${f}: loads`);
    ok(!errors.length, `${f}: no console errors`, errors.slice(0, 2).join(' | '));
    const scroll = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, v: window.innerWidth, body: document.body.scrollWidth }));
    ok(scroll.w <= scroll.v + 1, `${f}: no horizontal scroll`, `${scroll.w} > ${scroll.v}`);
    const links = await page.evaluate(() => Array.from(document.querySelectorAll('footer a')).map((a) => [a.getAttribute('href'), a.textContent.trim()]));
    for (const [href, long, short] of SMS_LINKS) {
      ok(links.some(([h, t]) => h === href && t === short), `${f}: footer bottom row has "${short}"`);
      if (!FOREIGN.includes(f)) ok(links.some(([h, t]) => h === href && t === long), `${f}: footer has "${long}"`);
    }
    if (!FOREIGN.includes(f)) {
      const addr = await page.evaluate(() => document.querySelector('footer').innerText.replace(/\s+/g, ' '));
      ok(addr.includes('12828 Willow Centre Dr, Ste D') && addr.includes('Houston, TX 77066'), `${f}: footer carries the mailing address`);
    }
    if (size.width < 600 && !FOREIGN.includes(f)) {
      // tap targets: buttons, form fields, menu and footer links must be at least 44 px tall
      const small = await page.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll('.btn, button, input:not([type=checkbox]):not([tabindex="-1"]), summary, .footer a, .mobile-menu a, .db-consent, .link-card, .compare thead a, .crumbs a')) {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height || el.closest('[hidden]')) continue;
          const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.display === 'none') continue;
          if (r.height < 43.5) out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} "${(el.textContent || '').trim().slice(0, 24)}" ${Math.round(r.height)}px`);
        }
        return out;
      });
      ok(!small.length, `${f}: tap targets are at least 44 px`, small.slice(0, 4).join(' | '));
      // the menu opens and every link in it can be tapped
      if (await page.locator('#menuBtn').count()) {
        await page.locator('#menuBtn').click();
        ok(await page.locator('#mobileMenu').isVisible(), `${f}: the phone menu opens`);
        const low = await page.evaluate(() => Array.from(document.querySelectorAll('#mobileMenu a')).filter((a) => a.getBoundingClientRect().height < 43.5).length);
        ok(low === 0, `${f}: phone menu links are at least 44 px`);
      }
    }
    await page.close();
  }
  ok(!hq.external.length, 'no request to an unexpected host', [...new Set(hq.external)].slice(0, 3).join(' | '));
  await ctx.close();
}

/* ---------- 3. the demo box ---------- */
for (const size of SIZES) {
  section(`Demo box at ${size.width}x${size.height}`);
  const { ctx, hq } = await newContext(browser, size);
  const page = await ctx.newPage(); const errors = watch(page);
  await page.goto(BASE + '/?ref=sdr_Jo-7', { waitUntil: 'load' });
  const box = page.locator('[data-demo-box]').first();
  await box.locator('.db-form').waitFor();
  const before = await box.boundingBox();
  ok(before.height >= 400, 'the box keeps its height (no layout shift)', `${before.height}`);
  const label = await box.locator('.db-consent span').innerText();
  ok(label === 'I agree to get demo texts from Flosys at this number. Message and data rates may apply. Reply STOP to opt out.', 'the consent label is the exact wording');
  ok(!(await box.locator('[name=consent]').isChecked()), 'the consent box starts unticked');
  ok(await box.locator('.db-go').isDisabled(), 'the button starts disabled');
  await box.locator('[name=website]').fill('https://cornertest.example/');
  await box.locator('[name=mobile]').pressSequentially('7135550142');
  ok((await box.locator('[name=mobile]').inputValue()) === '(713) 555-0142', 'the mobile number is formatted as typed', await box.locator('[name=mobile]').inputValue());
  ok(await box.locator('.db-go').isDisabled(), 'still disabled with both fields filled and the box unticked');
  await box.locator('[name=consent]').check();
  ok(await box.locator('.db-go').isEnabled(), 'enabled once the box is ticked');
  await box.locator('[name=mobile]').fill('713555');
  ok(await box.locator('.db-go').isDisabled(), 'disabled again for a short number');
  await box.locator('[name=mobile]').fill('7135550142');
  if (size.width < 600) {
    const go = await box.locator('.db-go').boundingBox();
    ok(go.width <= size.width && go.x >= 0, 'the button fits the phone');
  }
  await box.locator('.db-go').click();
  await box.locator('.db-status').waitFor({ state: 'visible' });
  ok((await box.locator('.db-status').innerText()).startsWith('Reading your website'), 'step 2 opens on "Reading your website…"');
  const start = hq.starts[0] || {};
  ok(start.action === 'start' && start.website === 'cornertest.example' && start.mobile === '+17135550142' && start.consent === true && start.consent_text === label && start.ref === 'sdr_Jo-7' && start.company === '' && !!start.visitor && start.page === '/', 'the start request carries website, mobile, consent, its wording, visitor, ref, page', JSON.stringify(start));
  await box.locator('.db-ready').waitFor({ state: 'visible' });
  ok((await box.locator('.db-readyline').innerText()) === 'Flo is ready as Corner Test Shop.', 'ready: "Flo is ready as <business>."');
  ok((await box.locator('.db-number').innerText()) === '346-555-0100' && (await box.locator('.db-number').getAttribute('href')) === 'tel:+13465550100', 'the demo number is a tap-to-call link');
  const opts = await box.locator('.db-opts').innerText();
  ok(opts.includes('Hang up after the first ring — Flo texts you back as Corner Test Shop') && opts.includes('Stay on the line — Flo answers by voice as Corner Test Shop'), 'both ways are said plainly');
  ok((await box.locator('.db-note').innerText()).includes('for the next 30 minutes'), 'the note gives the window');
  await page.waitForFunction(() => /Flo texted you/.test(document.querySelector('[data-demo-box] .db-live').textContent));
  ok(true, 'live line: "Flo texted you. Check your phone and text her back."');
  await box.locator('.db-after').waitFor({ state: 'visible' });
  ok((await box.locator('.db-that').innerText()) === 'That was Flo as Corner Test Shop.', 'after: "That was Flo as <business>."');
  ok((await box.locator('.db-plan-price').innerText()) === '$79 a month' && (await box.locator('.db-plan-label').innerText()) === 'Never-Miss', 'after: the plan and its price');
  ok((await box.locator('.db-signup').innerText()) === 'Start with Never-Miss' && (await box.locator('.db-signup').getAttribute('href')) === `https://portal.flosys.org/start?plan=never_miss&demo=${TOKEN}`, 'after: the sign-up button goes to signup_url');
  ok(await box.locator('.db-number').isVisible() && await box.locator('.db-still').isVisible(), 'the number stays, with "You can still try the other way…"');
  ok(await box.locator('.db-all').getAttribute('href') === '/pricing', 'after: "See all three plans"');
  // sign-up links on the page now carry plan, ref and the demo
  const href = await page.locator('a[data-signup="book"]').first().getAttribute('href');
  ok(href === `https://portal.flosys.org/start?plan=book&ref=sdr_Jo-7&demo=${encodeURIComponent(TOKEN)}`, 'sign-up links carry ?plan, &ref and &demo', href);
  // share
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await box.locator('.db-copy').click();
  ok(await page.waitForFunction(() => document.querySelector('[data-demo-box] .db-copy').textContent === 'Copied', null, { timeout: 3000 }).then(() => true, () => false), 'Copy link answers "Copied"');
  // counting
  await page.locator('a[data-signup="book"]').first().evaluate((a) => { a.addEventListener('click', (e) => e.preventDefault()); a.click(); });
  await page.waitForTimeout(300);
  const kinds = hq.events.map((e) => e.kind);
  ok(kinds.includes('view') && kinds.includes('share') && kinds.includes('signup_click'), 'view, share and signup_click were counted', kinds.join(','));
  const click = hq.events.find((e) => e.kind === 'signup_click') || {};
  ok(click.plan === 'book' && click.t === TOKEN && click.ref === 'sdr_Jo-7' && !!click.visitor, 'signup_click carries plan, demo, ref and visitor', JSON.stringify(click));
  // a reload resumes the demo; the ref survives on another page
  await page.reload({ waitUntil: 'load' });
  await page.locator('[data-demo-box] .db-after').first().waitFor({ state: 'visible' });
  ok(true, 'a reload resumes the demo');
  await page.goto(BASE + '/booked', { waitUntil: 'load' });
  const href2 = await page.locator('a[data-signup="book"]').first().getAttribute('href');
  ok(href2.includes('plan=book') && href2.includes('ref=sdr_Jo-7') && href2.includes('demo='), 'the ref and the demo follow the visitor to another page', href2);
  ok(!errors.length, 'no console errors in the demo', errors.slice(0, 2).join(' | '));
  const scroll = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  ok(scroll, 'no horizontal scroll after the demo');
  await ctx.close();

  // busy
  const busy = await newContext(browser, size, { startAnswer: { ok: false, code: 'busy', error: 'Busy.' } });
  const p2 = await busy.ctx.newPage();
  await p2.goto(BASE + '/demo?s=shr-9', { waitUntil: 'load' });
  const b2 = p2.locator('[data-demo-box]').first();
  await b2.locator('[name=website]').fill('cornertest.example'); await b2.locator('[name=mobile]').fill('7135550142'); await b2.locator('[name=consent]').check();
  await b2.locator('.db-go').click();
  await b2.locator('[data-step=busy]').waitFor({ state: 'visible' });
  ok((await b2.locator('.db-busy-text').innerText()) === 'The demo is busy right now. You can still hear Flo: talk to her in your browser.', 'busy: the plain sentence and the browser voice button');
  ok(busy.hq.starts[0].share === 'shr-9', 'a shared link sends its share code');
  await b2.locator('[data-step=busy] [data-talk]').click();
  ok(await p2.locator('#talk').isVisible(), 'the browser voice panel opens from the demo box');
  await busy.ctx.close();

  // an error from the API is shown under the form
  const bad = await newContext(browser, size, { startAnswer: { ok: false, code: 'limit', error: 'That number has used its demos for today.' } });
  const p3 = await bad.ctx.newPage();
  await p3.goto(BASE + '/pricing', { waitUntil: 'load' });
  const b3 = p3.locator('[data-demo-box]').first();
  await b3.locator('[name=website]').fill('cornertest.example'); await b3.locator('[name=mobile]').fill('7135550142'); await b3.locator('[name=consent]').check();
  await b3.locator('.db-go').click();
  await b3.locator('.db-error').waitFor({ state: 'visible' });
  ok((await b3.locator('.db-error').innerText()) === 'That number has used its demos for today.', 'an API error is shown under the form');
  await bad.ctx.close();
}

/* ---------- 4. the price list ---------- */
section('Price list');
{
  const two = SHEET.filter((p) => p.id !== 'never_miss').map((p) => (p.id === 'answer' ? { ...p, monthly: 159, label: 'Flo Answer Plus', free_line: 'Free trial: 5 days or 45 minutes of calls, whichever comes first.' } : p));
  const { ctx } = await newContext(browser, SIZES[0], { sheet: two });
  const page = await ctx.newPage();
  for (const path of ['/', '/pricing']) {
    await page.goto(BASE + path, { waitUntil: 'load' });
    await page.waitForFunction(() => document.querySelector('.plan-card[data-plan="never_miss"]').hidden);
    ok(!(await page.locator('.plan-card[data-plan="never_miss"]').isVisible()), `${path}: a plan the list omits leaves the page`);
    ok(await page.locator('.plan-card[data-plan="book"]').isVisible(), `${path}: an open plan stays`);
    ok((await page.locator('a[data-signup="never_miss"]:visible').count()) === 0, `${path}: its sign-up buttons leave too`);
    ok((await page.locator('.plan-card[data-plan="answer"] .amt').innerText()) === '$159', `${path}: the price is corrected from the list`);
    ok((await page.locator('.plan-card[data-plan="answer"] .price-top [data-pf="answer.label"]').innerText()) === 'Flo Answer Plus', `${path}: the label is corrected from the list`);
    ok((await page.locator('.plan-card[data-plan="answer"] .free-line').innerText()).startsWith('Free trial: 5 days'), `${path}: the free-trial line is corrected from the list`);
  }
  await page.goto(BASE + '/never-miss', { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('[data-plan-closed="never_miss"]').hidden);
  ok((await page.locator('a[data-signup="never_miss"]:visible').count()) === 0, '/never-miss: no sign-up button for a plan that is not open');
  await ctx.close();

  const none = await newContext(browser, SIZES[0], { sheet: [] });
  const p = await none.ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.waitForFunction(() => !document.querySelector('[data-plans-closed]').hidden);
  ok((await p.locator('.plan-card:visible').count()) === 0, 'no plan open: no card, and the "not open yet" line shows');
  await none.ctx.close();
}

/* ---------- 5. redirects ---------- */
section('Redirects');
{
  const { ctx } = await newContext(browser, SIZES[0]);
  const page = await ctx.newPage();
  for (const [path, want] of [['/start?plan=book&ref=abc_1', 'https://portal.flosys.org/start?plan=book&ref=abc_1'], ['/signup?plan=answer', 'https://portal.flosys.org/start?plan=answer&ref=abc_1'], ['/start', 'https://portal.flosys.org/start?ref=abc_1']]) {
    await page.goto(BASE + path, { waitUntil: 'commit' }).catch(() => {});
    await page.waitForURL(/portal\.flosys\.org/, { timeout: 5000 }).catch(() => {});
    ok(page.url() === want, `${path} goes to ${want}`, page.url());
  }
  const res = await page.goto(BASE + '/nothing-here', { waitUntil: 'load' });
  ok(res.status() === 404 && /Nobody is answering/.test(await page.content()), 'an unknown address gets the 404 page');
  await ctx.close();
}

/* ---------- 6. without scripts ---------- */
section('Without scripts');
{
  const visible = () => Array.from(document.querySelectorAll('.reveal, .bubble, .rv')).filter((e) => Number(getComputedStyle(e).opacity) < 0.99).length;
  const off = await newContext(browser, SIZES[0], { js: false });
  const page = await off.ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'load' });
  ok((await page.evaluate(visible)) === 0, 'JavaScript off: nothing stays invisible');
  ok(/tel:\+13465906353/.test(await page.locator('[data-demo-box]').innerHTML()), 'JavaScript off: the demo box tells them to call the work line');
  ok(await page.locator('.plan-card[data-plan="book"] .amt').innerText() === '$' + BUILT.plans.book.monthly.toLocaleString('en-US'), 'JavaScript off: the price sheet numbers (build/prices.json) are in the page');
  await off.ctx.close();

  const broken = await newContext(browser, SIZES[1], { block: ['/assets/site.js', '/assets/demo.js', '/assets/flow-orb.js'] });
  const p = await broken.ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.waitForTimeout(1600);
  ok((await p.evaluate(visible)) === 0, 'scripts fail to load: nothing stays invisible');
  await broken.ctx.close();
}

/* ---------- 7. the motion system (28 Dec 2026) ---------- */
section('The motion system');
{
  const src = (f) => readFileSync(join(ROOT, f), 'utf8');
  const css = src('assets/site.css'), js = src('assets/site.js');
  for (const t of ['--dur-1', '--dur-2', '--dur-reveal', '--stagger', '--ease-out', '--ease-hover']) ok(css.includes(t + ':'), `the motion token ${t} is defined`);
  ok(!/transition:\s*all/.test(css), 'no "transition: all" in the stylesheet');
  // only transform and opacity are animated: every keyframe sets nothing else
  const ALLOWED = new Set(['transform', 'opacity', 'translate', 'scale', 'rotate']);
  const badFrames = [];
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)\s*\}/g)) {
    for (const d of m[2].matchAll(/([\w-]+)\s*:/g)) if (!ALLOWED.has(d[1])) badFrames.push(`${m[1]}: ${d[1]}`);
  }
  ok(badFrames.length === 0, 'every keyframe animates only transform and opacity', badFrames.join(', '));
  const badTrans = [];
  for (const m of css.matchAll(/transition:([^;}]+)/g)) for (const part of m[1].split(',')) { const prop = part.trim().split(/\s+/)[0]; if (/^(width|height|top|left|right|bottom|margin|padding|font-size)/.test(prop)) badTrans.push(prop); }
  ok(badTrans.length === 0, 'no transition moves the layout (width, height, margins, position)', badTrans.join(', '));
  ok(/prefers-reduced-motion:\s*reduce/.test(css) && /@view-transition\{navigation:none\}/.test(css), 'reduced motion has its own block, and switches page transitions off');
  ok(!/gsap|ScrollTrigger|lenis|locomotive/i.test(js + css), 'no animation or smooth-scroll library is loaded');
  ok(existsSync(join(ROOT, 'assets/fonts/syne-latin.woff2')) && existsSync(join(ROOT, 'assets/fonts/manrope-latin.woff2')) && existsSync(join(ROOT, 'assets/fonts/OFL-Syne.txt')) && existsSync(join(ROOT, 'assets/fonts/OFL-Manrope.txt')), 'the two typefaces and their licences are in assets/fonts');
  for (const f of readdirSync(ROOT).filter((n) => n.endsWith('.html'))) {
    const text = src(f), h = text.match(/<h1 class="[^"]*\bhx\b[^"]*" aria-label="([^"]*)">([\s\S]*?)<\/h1>/);
    if (!h) continue;
    let words = '', tag = false;
    for (const ch of h[2]) { if (ch === '<') tag = true; else if (ch === '>') tag = false; else if (!tag) words += ch; }
    words = words.replace(/\s+/g, ' ').trim();
    ok(words === h[1], `${f}: the split headline says exactly what its label says`, `${words} / ${h[1]}`);
    ok(!/fonts\.googleapis\.com/.test(text), `${f}: the fonts come from this site`);
  }

  // a phone: no cursor follower, nothing hidden that a script must show, the demo box is never animated, no layout shift
  const phone = await newContext(browser, SIZES[0]);
  let page = await phone.ctx.newPage();
  await page.addInitScript(() => { window.__cls = 0; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) { /* not supported */ } });
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.waitForTimeout(900);
  ok((await page.evaluate(() => window.__cls)) < 0.01, 'phone: the home page does not shift while it loads', String(await page.evaluate(() => window.__cls)));
  await page.locator('.hero-copy').tap();
  ok((await page.locator('.cur').count()) === 0 && !(await page.evaluate(() => document.body.classList.contains('cursor-on'))), 'phone: no cursor follower on a touch device');
  ok(await page.evaluate(() => { const b = document.querySelector('.hero-demo-box'); const s = getComputedStyle(b); return s.animationName === 'none' && s.opacity === '1' && !document.querySelector('.demo-mount.rv, .demo-mount .rv'); }), 'phone: the demo box is never animated or hidden');
  ok(await page.evaluate(() => Array.from(document.querySelectorAll('.hx .hw > span')).every((w) => getComputedStyle(w).transform === 'none' || getComputedStyle(w).transform === 'matrix(1, 0, 0, 1, 0, 0)')), 'phone: the headline has finished arriving within a second');
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.waitForTimeout(1300);
  ok(await page.evaluate(() => document.querySelectorAll('.rv').length === 0 && Array.from(document.querySelectorAll('main .panel, main .sec-head')).every((e) => Number(getComputedStyle(e).opacity) > 0.99 || e.closest('[hidden]'))), 'phone: after scrolling the page, every card has arrived and the reveal classes are gone');
  await phone.ctx.close();

  // a mouse: the follower appears, closes to a point on a link, and steps aside inside the demo's fields
  const desk = await newContext(browser, SIZES[1]);
  page = await desk.ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.waitForTimeout(400);
  await page.mouse.move(640, 320, { steps: 4 });
  ok((await page.locator('.cur').count()) === 2 && await page.evaluate(() => document.body.classList.contains('cur-live')), 'mouse: the cursor follower appears on the first movement');
  let box = await page.locator('.nav-links a').first().boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
  ok(await page.evaluate(() => document.body.classList.contains('cur-hover') && !document.body.classList.contains('cur-native')), 'mouse: over a link the follower closes to a point');
  box = await page.locator('.db-in').first().boundingBox();
  await page.mouse.move(box.x + 40, box.y + box.height / 2, { steps: 4 });
  await page.waitForTimeout(400);
  ok(await page.evaluate(() => document.body.classList.contains('cur-native') && getComputedStyle(document.querySelector('.db-in')).cursor === 'text' && getComputedStyle(document.querySelector('.cur')).opacity !== '1'), 'mouse: inside the demo box the system cursor is back');
  ok(await page.evaluate(() => !document.querySelector('.demo-mount .shine') && !!document.querySelector('.price-card .edge') && !document.querySelector('.demo-mount .btn[style*="--bx"]')), 'mouse: the demo box gets no hover effects; the plan cards get their moving border');
  await desk.ctx.close();

  // reduced motion: no follower, nothing running, everything in place without waiting
  const calmCtx = await browser.newContext({ viewport: SIZES[1], reducedMotion: 'reduce' });
  await calmCtx.route('**/*', (route) => (new URL(route.request().url()).origin === BASE ? route.continue() : route.fulfill({ status: 204, body: '' })));
  page = await calmCtx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.mouse.move(640, 320, { steps: 3 });
  await page.waitForTimeout(150);
  ok((await page.locator('.cur').count()) === 0, 'reduced motion: no cursor follower');
  ok(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length === 0), 'reduced motion: nothing is animating');
  ok(await page.evaluate(() => document.querySelectorAll('.rv').length === 0 && Array.from(document.querySelectorAll('main .panel, main .sec-head, .reveal, .hx .hw > span')).every((e) => (Number(getComputedStyle(e).opacity) > 0.99 && ['none', 'matrix(1, 0, 0, 1, 0, 0)'].includes(getComputedStyle(e).transform)) || e.closest('[hidden]'))), 'reduced motion: everything is in place, nothing hidden or offset');
  await calmCtx.close();
}

// THE STAND-IN FONTS TAKE THE SAME ROOM (28 Dec 2026). What is on screen when a page opens is laid out twice: with the
// real fonts, and with the font files refused (the stand-ins). Every block of text in the first screen must sit at the
// same place and be the same height, so nothing shifts when the real font arrives. These pages and widths match
// today; a change to a stand-in's size, or to an opening paragraph, that breaks one fails here.
section('Stand-in fonts');
{
  const css = readFileSync(join(ROOT, 'assets/site.css'), 'utf8');
  ok(/@font-face\{font-family:"Manrope Fallback Lede";[^}]*size-adjust:[\d.]+%;ascent-override:[\d.]+%;descent-override:[\d.]+%/.test(css) && /@media\(max-width:600px\)\{\.lede\{font-family:"Manrope","Manrope Fallback Lede"/.test(css), 'the opening paragraph has its own stand-in on a phone');
  const firstScreen = async (file, size, real) => {
    const ctx = await browser.newContext({ viewport: size, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.route('**/*', (rt) => { const u = rt.request().url(); if (!u.startsWith(BASE)) return rt.abort(); if (!real && /\.woff2/.test(u)) return rt.abort(); return rt.continue(); });
    await page.goto(`${BASE}/${file}`, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
    const out = await page.evaluate(() => Array.from(document.querySelectorAll('h1,h2,h3,p,li,a.btn,summary')).map((e) => ({ e, r: e.getBoundingClientRect() })).filter(({ e, r }) => r.height > 0 && r.width > 0 && r.top < innerHeight && r.bottom > 0 && getComputedStyle(e).visibility !== 'hidden' && !/Syne/.test(getComputedStyle(e).fontFamily.split(',')[0])).map(({ e, r }) => [e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), Math.round(r.top), Math.round(r.height)]));
    await ctx.close(); return out;
  };
  // The stand-ins are sized against Arial (or a font with Arial's widths: Helvetica, Liberation Sans, Roboto is close).
  // A machine with none of them draws the stand-in in some other font, and the comparison would measure that font,
  // not ours: say so and skip the layout half there.
  const hasLocal = await (async () => {
    const ctx = await browser.newContext({ viewport: SIZES[1] }); const page = await ctx.newPage();
    await page.route('**/*', (rt) => (rt.request().url().startsWith(BASE) ? rt.continue() : rt.abort()));
    await page.goto(`${BASE}/about.html`, { waitUntil: 'load' });
    const got = await page.evaluate(() => { const w = (fam) => { const e = document.createElement('span'); e.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font:400 40px ${fam}`; e.textContent = 'Flosys answers the phone 0123456789 mmmm iiii'; document.body.appendChild(e); const x = e.getBoundingClientRect().width; e.remove(); return x; };
      const local = ['Arial', 'Helvetica', 'Liberation Sans'].some((f) => Math.abs(w(`"${f}",monospace`) - w('monospace')) > 1);
      return local && Math.abs(w('"Manrope Fallback",monospace') - w('monospace')) > 1; });
    await ctx.close(); return got;
  })();
  // Text is also laid out a little differently from one machine to the next (GitHub's runner wraps a line our own
  // machines do not), so the layout half runs where it is asked for: SITE_FONT_LAYOUT=1 node tests/site.test.mjs.
  // Run it after any change to a stand-in's size or to an opening paragraph. The sizes themselves are pinned below, so
  // a change to one fails here until this list is updated by whoever measured it.
  const sizes = Object.fromEntries(Array.from(css.matchAll(/@font-face\{font-family:"(Manrope Fallback[^"]*)";font-weight:([\d ]+);[^}]*size-adjust:([\d.]+)%/g)).map((m) => [`${m[1]} ${m[2]}`, m[3]]));
  const want = { 'Manrope Fallback 400': '102.7', 'Manrope Fallback Lede 400': '102.9', 'Manrope Fallback Lede Wide 400': '101.9', 'Manrope Fallback 500': '103.8', 'Manrope Fallback 600': '98.4', 'Manrope Fallback 700': '98.5' };
  ok(JSON.stringify(sizes) === JSON.stringify(want), 'the stand-in sizes are the measured ones (re-measure with SITE_FONT_LAYOUT=1 before changing one)', JSON.stringify(sizes));
  const layout = hasLocal && process.env.SITE_FONT_LAYOUT === '1';
  if (!layout) console.log(`  note: the stand-in layout comparison did not run (${hasLocal ? 'set SITE_FONT_LAYOUT=1 to run it' : 'this machine has no Arial-width font'})`);
  for (const [file, size] of layout ? [['about.html', SIZES[0]], ['client-agreement.html', SIZES[0]], ['client-agreement.html', SIZES[1]], ['policies.html', SIZES[1]], ['refund.html', SIZES[1]], ['demo.html', SIZES[1]], ['guides.html', SIZES[1]], ['index.html', SIZES[0]], ['pricing.html', SIZES[0]]] : []) {
    const a = await firstScreen(file, size, true), b = await firstScreen(file, size, false);
    const off = a.findIndex((x, i) => !b[i] || x[0] !== b[i][0] || Math.abs(x[1] - b[i][1]) > 1 || Math.abs(x[2] - b[i][2]) > 1);
    ok(a.length > 2 && a.length === b.length && off === -1, `${file} at ${size.width}: the first screen is laid out the same with the stand-in fonts`, off === -1 ? `${a.length} / ${b.length}` : `${JSON.stringify(a[off])} became ${JSON.stringify(b[off])}`);
  }
  // THE CITY PAGES' HEADLINE (28 Dec 2026). The large headline is Syne, which the comparison above leaves out. On a
  // laptop the four city headlines took one line more in the 165.7% stand-in than in Syne, and pushed the page down
  // when the font arrived. They have a stand-in of their own from 1024 px ("Syne Fallback City"): same words on each
  // line, same height.
  const citySize = (css.match(/@font-face\{font-family:"Syne Fallback City";font-weight:800;[^}]*size-adjust:([\d.]+)%;ascent-override:([\d.]+)%;descent-override:([\d.]+)%/) || []).slice(1).join(' ');
  ok(citySize === '159.2 58.1 17.3' && /@media\(min-width:1024px\)\{\.kind-city h1\{font-family:"Syne","Syne Fallback City",/.test(css), 'the city headline has its own measured stand-in on a laptop (re-measure with SITE_FONT_LAYOUT=1 before changing it)', citySize);
  ok(/@font-face\{font-family:"Syne Fallback";font-weight:800;[^}]*size-adjust:165\.7%/.test(css) && /--display:"Syne","Syne Fallback",/.test(css), 'every other headline keeps the stand-in it had');
  const CITY = ['ai-receptionist-katy-tx.html', 'ai-receptionist-sugar-land-tx.html', 'ai-receptionist-the-woodlands-tx.html', 'ai-receptionist-houston.html'];
  for (const file of CITY) ok(/<article class="article kind-city">/.test(readFileSync(join(ROOT, file), 'utf8')), `${file} is marked as a city page`);
  const headline = async (file, size, real) => {
    const ctx = await browser.newContext({ viewport: size, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.route('**/*', (rt) => { const u = rt.request().url(); if (!u.startsWith(BASE)) return rt.abort(); if (!real && /\.woff2/.test(u)) return rt.abort(); return rt.continue(); });
    await page.goto(`${BASE}/${file}`, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
    const out = await page.evaluate(() => { const h = document.querySelector('h1'), r = h.getBoundingClientRect(), lines = []; let top = null;
      for (const w of h.querySelectorAll('.hw')) { const t = Math.round(w.getBoundingClientRect().top); if (top === null || Math.abs(t - top) > 4) { lines.push([]); top = t; } lines[lines.length - 1].push(w.textContent); }
      return { family: getComputedStyle(h).fontFamily, top: Math.round(r.top), height: Math.round(r.height), lines: lines.map((l) => l.join(' ')) }; });
    await ctx.close(); return out;
  };
  for (const file of layout ? CITY : []) {
    const a = await headline(file, SIZES[1], true), b = await headline(file, SIZES[1], false);
    ok(a.lines.length > 1 && a.lines.join('|') === b.lines.join('|') && Math.abs(a.top - b.top) <= 1 && Math.abs(a.height - b.height) <= 1, `${file} at ${SIZES[1].width}: the headline wraps the same in its stand-in font`, `${a.lines.join(' / ')} (${a.height}) became ${b.lines.join(' / ')} (${b.height})`);
    ok(/Syne Fallback City/.test(b.family) && a.family === b.family, `${file} at ${SIZES[1].width}: the headline asks for Syne first, then the city stand-in`, b.family);
  }
}

await browser.close();
server.close();
console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log(failures.map((f) => ' - ' + f).join('\n')); process.exit(1); }
