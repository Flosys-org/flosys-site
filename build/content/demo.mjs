import { demoBox, contactSection, ldCrumbs, urlOf, PLANS, esc } from '../lib.mjs';

export default {
  slug: 'demo',
  title: 'Test Flo for your business | 2-minute demo | Flosys',
  description: 'Enter your website and your mobile number. Flo reads your site, then texts and talks as your business. About two minutes, with no one from Flosys involved.',
  updated: '2026-12-25',
  hasDemo: true,
  jsonld: [ldCrumbs([{ name: 'Home', url: urlOf('') }, { name: 'Demo', url: urlOf('demo') }])],
  body: () => `
  <section class="page-head demo-page" id="hero">
    <div class="wrap narrow">
      <p class="eyebrow reveal">The demo</p>
      <h1 class="reveal">Hear and read <span class="flow-word">Flo</span> as your business.</h1>
      <p class="lede reveal">Three steps, about two minutes. You do it yourself, on your own phone.</p>
      <ol class="mini-steps reveal">
        <li><span class="num">1</span><div><strong>Enter your website and mobile number.</strong> We read your website and your Google listing.</div></li>
        <li><span class="num">2</span><div><strong>Call the demo number from that mobile.</strong> Hang up after the first ring to get Flo's text, or stay on the line to hear her.</div></li>
        <li><span class="num">3</span><div><strong>See which plan does what you just saw.</strong> Sign up online if you like it.</div></li>
      </ol>
      <div class="reveal">
        ${demoBox()}
      </div>
    </div>
  </section>

  <section id="browser">
    <div class="wrap narrow">
      <div class="panel glass alt-card">
        <div>
          <p class="eyebrow">No phone number needed</p>
          <h2>Or talk to Flo in your browser.</h2>
          <p class="muted">Flo will introduce herself and answer your questions out loud, right here. You can also type to her instead.</p>
        </div>
        <a class="btn btn-glass btn-lg" href="#talk" data-talk><span class="pulse" aria-hidden="true"></span>Talk to Flo</a>
      </div>
    </div>
  </section>

  <section id="plans">
    <div class="wrap">
      <div class="sec-head compact">
        <p class="eyebrow">After the demo</p>
        <h2>Three plans, one line each.</h2>
      </div>
      <div class="link-grid">
        ${PLANS.map((o) => `<a class="panel glass link-card" href="/${o.slug}" data-plan="${o.id}"><strong data-pf="${o.id}.label">${o.label}</strong><span>${esc(o.one_line)}</span></a>`).join('\n        ')}
      </div>
      <p class="plan-more"><a class="btn btn-glass" href="/pricing">See pricing</a></p>
    </div>
  </section>

  ${contactSection()}
`,
};
