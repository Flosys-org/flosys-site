// Shared partials for every generated page: head, nav, footer, the demo box mount, the Talk-to-Flo panel, scripts.
// Plain node, no dependencies. See build/README.md.
import { PLANS, plan, money, signupUrl } from './prices.mjs';

export const SITE = 'https://flosys.org';
export const ASSET_V = '2026-12-28-fonts2';
export const PHONE = '346-590-6353';
export const PHONE_TEL = '+13465906353';
export const EMAIL = 'josh@flosys.org';
export const ADDRESS = { street: '12828 Willow Centre Dr, Ste D', city: 'Houston', region: 'TX', zip: '77066' };
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}`;
export const SMS = {
  privacy: 'https://flosys-org.github.io/a2p-legal/sms-privacy/',
  terms: 'https://flosys-org.github.io/a2p-legal/sms-terms/',
  optin: 'https://flosys-org.github.io/a2p-legal/sms-opt-in/',
};

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const urlOf = (slug) => (slug === '' || slug === 'index' ? `${SITE}/` : `${SITE}/${slug}`);
export const pathOf = (slug) => (slug === '' || slug === 'index' ? '/' : `/${slug}`);

export const MARK = '<svg class="mark" viewBox="0 0 48 48" width="30" height="30" aria-hidden="true"><rect x="9" y="6" width="9" height="36" rx="4.5" fill="#fff"/><rect class="p1" x="22" y="6" width="19" height="9" rx="4.5" fill="#a78bfa"/><rect class="p2" x="22" y="19.5" width="12" height="9" rx="4.5" fill="#7c3aed"/></svg>';
export const BARS = '<span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';

/* ---------- structured data ---------- */
export const ldOrg = () => ({
  '@context': 'https://schema.org', '@type': 'Organization', name: 'FLOSYS', url: `${SITE}/`,
  logo: `${SITE}/assets/logo.png`, email: EMAIL, telephone: '+1-346-590-6353',
  address: { '@type': 'PostalAddress', streetAddress: ADDRESS.street, addressLocality: ADDRESS.city, addressRegion: ADDRESS.region, postalCode: ADDRESS.zip, addressCountry: 'US' },
});
export const ldSite = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'FLOSYS', url: `${SITE}/` });
export const ldProduct = (p) => ({
  '@context': 'https://schema.org', '@type': 'Product', name: `${p.label} by Flosys`, description: p.one_line,
  brand: { '@type': 'Brand', name: 'Flosys' }, url: urlOf(p.slug),
  offers: { '@type': 'Offer', price: String(p.monthly), priceCurrency: 'USD', url: signupUrl(p.id), availability: 'https://schema.org/InStock',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.monthly), priceCurrency: 'USD', billingDuration: 'P1M' } },
});
const plain = (html) => String(html).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&rsquo;/g, '’').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
export const ldFaq = (items) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: plain(i.q), acceptedAnswer: { '@type': 'Answer', text: plain(i.a) } })),
});
export const ldCrumbs = (trail) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: t.url })),
});

/* ---------- head ---------- */
export function head(page) {
  const url = urlOf(page.slug);
  const ld = (page.jsonld || []).map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
  const ogTitle = page.ogTitle || page.title;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.index === false ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${page.headExtra || ''}<meta property="og:site_name" content="Flosys">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${SITE}/assets/og.png">
<meta name="theme-color" content="#050308">
<link rel="icon" href="/assets/favicon.svg?v=3" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/syne-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${ASSET_V}">
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>`;
}

/* ---------- nav ---------- */
const NAV = [
  { href: '/demo', label: 'Demo', slug: 'demo' },
  { href: '/never-miss', label: 'Never-Miss', slug: 'never-miss', plan: true },
  { href: '/answer', label: 'Flo Answer', slug: 'answer', plan: true },
  { href: '/booked', label: 'Booked', slug: 'booked', plan: true },
  { href: '/pricing', label: 'Pricing', slug: 'pricing' },
  { href: '/about', label: 'About', slug: 'about' },
];
export function nav(page) {
  const link = (n) => `<a href="${n.href}"${n.slug === page.slug ? ' aria-current="page"' : ''}>${n.label}</a>`;
  const plans = NAV.filter((n) => n.plan), first = NAV.filter((n) => !n.plan && n.slug === 'demo'), rest = NAV.filter((n) => !n.plan && n.slug !== 'demo');
  const test = page.hasDemo ? '#test-flo' : '/demo';
  return `<header class="nav-wrap">
  <nav class="nav glass" aria-label="Primary">
    <a class="brand" href="/" aria-label="FLOSYS home">
      ${MARK}
      <span>FLOSYS</span>
    </a>
    <div class="nav-links">
      ${first.map(link).join('\n      ')}
      <span class="nav-plans" role="group" aria-label="Plans">${plans.map(link).join('')}</span>
      ${rest.map(link).join('\n      ')}
    </div>
    <a class="btn btn-primary nav-cta" href="${test}">Test Flo</a>
    <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">
      <span></span><span></span>
    </button>
  </nav>
  <div class="mobile-menu glass" id="mobileMenu" hidden>
    ${first.map(link).join('\n    ')}
    <span class="menu-label">Plans</span>
    ${plans.map(link).join('\n    ')}
    ${rest.map(link).join('\n    ')}
    <a class="btn btn-primary" href="${test}">Test Flo</a>
  </div>
</header>`;
}

/* ---------- footer (the three SMS links are carrier-registered: never change their text or address) ---------- */
export function footer() {
  return `<footer class="footer">
  <div class="wrap foot-grid">
    <div>
      <div class="brand small">${MARK}<span>FLOSYS</span></div>
      <p class="muted">AI receptionist for any small business.</p>
      <p class="muted foot-addr"><span class="foot-label">Mailing address</span><br>${ADDRESS.street}<br>${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}</p>
    </div>
    <div>
      <h2 class="foot-h">Flo</h2>
      <ul class="foot-list">
        <li><a href="/demo">Test Flo for your business</a></li>
        <li><a href="/pricing">Pricing</a></li>
        <li><a href="/never-miss">Never-Miss</a></li>
        <li><a href="/answer">Flo Answer</a></li>
        <li><a href="/booked">Booked</a></li>
        <li><a href="/guides">Guides</a></li>
        <li><a href="/partners">Partners</a></li>
        <li><a href="/about">About</a></li>
      </ul>
    </div>
    <div>
      <h2 class="foot-h">Contact</h2>
      <ul class="foot-list">
        <li><a href="tel:${PHONE_TEL}">${PHONE}</a></li>
        <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="foot-h">Legal</h2>
      <ul class="foot-list">
        <li><a href="/terms">Terms of Service</a></li>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/refund">Refund &amp; Cancellation Policy</a></li>
        <li><a href="/client-agreement">Client Agreement</a></li>
        <li><a href="/policies">Policies</a></li>
        <li><a href="${SMS.privacy}">SMS Privacy Policy</a></li>
        <li><a href="${SMS.terms}">SMS Terms &amp; Conditions</a></li>
        <li><a href="${SMS.optin}">Opt in to FLOSYS text messages</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap foot-bottom">
    <span>© 2026 FLOSYS. All rights reserved.</span>
    <span class="foot-links">
      <a href="/terms">Terms</a>
      <a href="/privacy">Privacy</a>
      <a href="/refund">Refunds</a>
      <a href="${SMS.privacy}">SMS Privacy</a>
      <a href="${SMS.terms}">SMS Terms</a>
      <a href="${SMS.optin}">SMS Opt-In</a>
    </span>
  </div>
</footer>`;
}

/* ---------- Talk to Flo (the browser voice demo: the second way to hear her) ---------- */
export function talkModal() {
  return `<div class="talk-modal" id="talk" role="dialog" aria-modal="true" aria-labelledby="talkTitle" hidden>
  <div class="talk-backdrop" data-talk-close></div>
  <button class="talk-close" data-talk-close aria-label="Close">×</button>
  <div class="talk-stage" aria-hidden="true">${BARS}</div>
  <div class="talk-panel glass">
    <h3 id="talkTitle">Say hi to Flo</h3>
    <p class="muted" id="talkStatus">Flo will introduce herself, answer your questions, and show you how she would answer your business's phone.</p>
    <div class="talk-actions">
      <button class="btn btn-primary btn-lg" id="talkStart"><span class="pulse" aria-hidden="true"></span>Start talking</button>
      <a class="btn btn-glass" href="tel:${PHONE_TEL}">Prefer the phone? Call ${PHONE}</a>
    </div>
    <p class="fine">Your mic is only used while you're talking to Flo. Conversations are limited to a few minutes.</p>
  </div>
</div>`;
}

export function scripts(page) {
  const extra = (page.scripts || []).map((s) => `<script src="${s}?v=${ASSET_V}" defer></script>`).join('\n');
  return `<script src="/assets/site.js?v=${ASSET_V}" defer></script>
<script src="/assets/demo.js?v=${ASSET_V}" defer></script>
<script src="/assets/flow-orb.js?v=${ASSET_V}" defer></script>${extra ? '\n' + extra : ''}`;
}

/* ---------- the demo box mount: assets/demo.js fills it ---------- */
export function demoBox({ title = true } = {}) {
  return `<div class="demo-mount" id="test-flo" data-demo-box${title ? '' : ' data-demo-title="off"'}>
  <noscript><div class="demo-box panel glass"><h2 class="db-title">Test Flo for your business</h2><p>The demo needs JavaScript. You can still hear Flo: call <a href="tel:${PHONE_TEL}">${PHONE}</a>.</p></div></noscript>
</div>`;
}

/* ---------- plans ---------- */
// data-plan     : the element leaves the page when the plan is not open on the price list
// data-pf="id.field" : assets/demo.js corrects the text from the price list (label, monthly, free, setup)
// data-signup   : the shared script writes the sign-up address (plan, ref, demo)
export const pf = (p, field, text, tag = 'span', cls = '') => `<${tag}${cls ? ` class="${cls}"` : ''} data-pf="${p.id}.${field}"${text == null ? ' hidden' : ''}>${text == null ? '' : esc(text)}</${tag}>`;
export const signupBtn = (p, { cls = 'btn btn-primary', lg = false } = {}) =>
  `<a class="${cls}${lg ? ' btn-lg' : ''}" data-signup="${p.id}" href="${signupUrl(p.id)}">Start with ${pf(p, 'label', p.label)}</a>`;
export const setupWords = (p) => (p.setup > 0 ? `${money(p.setup)} one-time setup` : 'No setup fee');

export function priceBlock(p) {
  return `<div class="price"><span class="amt" data-pf="${p.id}.monthly">${money(p.monthly)}</span><span class="per">/month</span></div>
          <p class="price-note">${pf(p, 'free', p.free_line, 'span', 'free-line')} ${pf(p, 'setup', setupWords(p))}.</p>`;
}

// `tag`: the plan name's heading tag. A page whose cards sit straight under its h1 (pricing) passes 'h2', so no
// heading level is skipped; everywhere else the cards sit under an h2 and stay h3. Both look the same (.price-top).
export function planCard(p, { does = false, more = true, featured = false, tag = 'h3' } = {}) {
  return `<article class="panel glass price-card plan-card${featured ? ' featured' : ''}" data-plan="${p.id}">
          <div class="price-top">
            ${pf(p, 'label', p.label, tag)}
            <span class="pill${featured ? '' : ' dim'}">${esc(p.pill)}</span>
          </div>
          ${priceBlock(p)}
          <p class="plan-line">${esc(p.one_line)}</p>
          ${does ? `<ul class="checks" data-pf="${p.id}.does">\n            ${p.does.map((d) => `<li>${esc(d)}</li>`).join('\n            ')}\n          </ul>` : ''}
          <div class="plan-cta">
            ${signupBtn(p)}
            ${more ? `<a class="btn btn-glass" href="/${p.slug}">How it works</a>` : ''}
          </div>
        </article>`;
}

export const plansClosedNote = (id) => `<p class="plans-closed panel glass" ${id ? `data-plan-closed="${id}"` : 'data-plans-closed'} hidden>Online sign-up for ${id ? 'this plan' : 'these plans'} is not open yet. You can test Flo on your business now, or email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`;

export function planGrid(opts = {}) {
  return `<div class="price-grid plan-grid" data-plans>
        ${PLANS.map((p) => planCard(p, { ...opts, featured: p.id === 'book' })).join('\n        ')}
      </div>
      ${plansClosedNote()}
      <p class="fine plan-fine">Your usage allowance and extra-usage rate are shown before you sign up. Month to month. Cancel any time online.</p>`;
}

/* ---------- a sample exchange, styled like the transcript ---------- */
export function sample(s, { title } = {}) {
  const head = title || (s.kind === 'text' ? `Text conversation · ${s.business}` : `Phone call · ${s.business}`);
  const rows = s.lines.map((l) => {
    if (l.who === 'sys') return `<div class="bubble sys">${esc(l.text)}</div>`;
    const cls = l.who === 'Flo' ? 'flow' : 'caller';
    return `<div class="bubble ${cls}"><b>${esc(l.who)}</b>${esc(l.text)}</div>`;
  }).join('\n          ');
  return `<div class="transcript glass panel sample-${s.kind}">
        <div class="tr-head">
          <span class="tr-dot"></span>
          <span>${esc(head)}</span>
          <span class="tr-time">Sample</span>
        </div>
        <div class="tr-body">
          ${rows}
        </div>
      </div>`;
}

export function faq(items) {
  return `<div class="faq">
        ${items.map((i) => `<details class="panel glass faq-item"><summary>${i.q}</summary><div class="faq-a">${/^\s*</.test(i.a) ? i.a : `<p>${i.a}</p>`}</div></details>`).join('\n        ')}
      </div>`;
}

export function contactSection({ h2 = 'Questions? Ask Flo, or ask us.', sub = 'Call the line and Flo will answer. Or email Josh and a person will.' } = {}) {
  return `<section class="contact" id="contact">
    <div class="wrap">
      <div class="panel glass contact-card">
        <div>
          <p class="eyebrow">Contact</p>
          <h2>${h2}</h2>
          <p class="muted">${sub}</p>
        </div>
        <div class="contact-list">
          <a class="contact-item" href="tel:${PHONE_TEL}"><span class="label">Phone</span><span class="val">${PHONE}</span></a>
          <a class="contact-item" href="mailto:${EMAIL}"><span class="label">Email</span><span class="val">${EMAIL}</span></a>
          <div class="contact-item"><span class="label">Mailing address</span><span class="val addr">${ADDRESS_LINE}</span></div>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------- the headline reveal ----------
   The page's first <h1> is cut into words at build time: each word sits in a mask (.hw) and rises into it (.hw > span),
   one after the other (--i is the word's place in the line-up). It is plain CSS, gated by the `js` class, and the
   words are in the page from the first paint, so it never waits for a script and never holds back the largest paint.
   The words a visitor or a screen reader reads are unchanged: the heading carries them whole in aria-label.
   An element inside the heading (the gradient "Flo") travels with the word it belongs to. */
// the words of a piece of HTML: everything outside the angle brackets, read one character at a time
export const textOf = (html) => { let out = '', tag = false; for (const ch of String(html)) { if (ch === '<') tag = true; else if (ch === '>') tag = false; else if (!tag) out += ch; } return out; };
export function splitHeadline(main) {
  return main.replace(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/, (all, attrs = '', inner) => {
    if (/class="[^"]*\bhx\b/.test(attrs)) return all;
    const words = []; let cur = '', depth = 0;
    for (const part of inner.trim().split(/(<[^>]+>)/)) {
      if (!part) continue;
      if (part[0] === '<') { depth += part[1] === '/' ? -1 : (/\/>$/.test(part) ? 0 : 1); cur += part; continue; }
      if (depth > 0) { cur += part; continue; }
      const bits = part.split(/(\s+)/);
      for (const b of bits) { if (/^\s+$/.test(b)) { if (cur) words.push(cur); cur = ''; } else cur += b; }
    }
    if (cur) words.push(cur);
    if (!words.length) return all;
    const label = textOf(inner).replace(/\s+/g, ' ').trim().replace(/"/g, '&quot;');
    const cls = /class="/.test(attrs) ? attrs.replace(/class="([^"]*)"/, (m, c) => `class="${c.split(/\s+/).filter((x) => x && x !== 'reveal').concat('hx').join(' ')}"`) : `${attrs} class="hx"`;
    const out = words.map((w, i) => `<span class="hw"><span style="--i:${Math.min(i, 9)}">${w}</span></span>`).join(' ');
    return `<h1${cls} aria-label="${label}"><span aria-hidden="true">${out}</span></h1>`;
  });
}

/* ---------- a whole page ---------- */
export function shell(page, main) {
  return `${head(page)}
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ''}>
<div class="aurora" aria-hidden="true"><i></i><i></i></div>
<canvas id="scene" aria-hidden="true"></canvas>
<div class="grain" aria-hidden="true"></div>

${nav(page)}

<main id="top">
${page.splitHeadline === false ? main : splitHeadline(main)}
</main>

${footer()}

${talkModal()}

${scripts(page)}
</body>
</html>
`;
}

/* ---------- the two legal pages the app repo writes (policies, client-agreement) ----------
   Their TEXT comes from the flosys repository's docs/legal (hq-app/scripts/site-legal-pages.mjs) and is never
   written or edited here. Their look is this site's: that script calls legalPage() for the shell, and
   build/build.mjs re-stamps the same shell around the untouched text whenever the header or footer changes. */
export const LEGAL_BODY = ['<!-- legal:body -->', '<!-- /legal:body -->'];
export const LEGAL_PAGES = {
  policies: { title: 'Policies — FLOSYS', description: 'The Flosys policies that go with the Client Agreement: Fair Use, Service Credits, Support, and Cancellation and Data.' },
  'client-agreement': { title: 'Client Agreement — FLOSYS', description: 'The Flosys Client Agreement a new order signs before paying, with the policies it points to.' },
};
export function legalPage(slug, body) {
  const meta = LEGAL_PAGES[slug];
  if (!meta) throw new Error(`"${slug}" is not one of the app-written legal pages`);
  return shell({ slug, ...meta, splitHeadline: false }, `<div class="wrap legal">\n${LEGAL_BODY[0]}\n${body}\n${LEGAL_BODY[1]}\n</div>`);
}
export function legalBodyOf(html) {
  const a = html.indexOf(LEGAL_BODY[0]), b = html.indexOf(LEGAL_BODY[1]);
  return a < 0 || b < a ? null : html.slice(a + LEGAL_BODY[0].length + 1, b - 1);
}

export { PLANS, plan, money, signupUrl };
