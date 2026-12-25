import { EMAIL, ldCrumbs, urlOf } from '../lib.mjs';

export default {
  slug: 'partners',
  title: 'Partner plans are coming | Flosys',
  description: 'Want to refer Flo to other business owners, or offer her to your own clients? Partner plans are coming. Email Josh to hear first.',
  updated: '2026-12-25',
  jsonld: [ldCrumbs([{ name: 'Home', url: urlOf('') }, { name: 'Partners', url: urlOf('partners') }])],
  body: () => `
  <section class="page-head" id="hero">
    <div class="wrap narrow">
      <p class="eyebrow reveal">Partners</p>
      <h1 class="reveal">Partner plans are coming.</h1>
      <p class="lede reveal">If you know business owners who miss calls, we are building a way for you to refer them to Flo and be recognised for it. We are also working on a way for agencies and consultants to offer Flo to their own clients.</p>
      <p class="lede reveal">Neither is open yet, and we would rather tell you that than take a form from you and go quiet. If you want to hear first, or want to tell us what a good partner plan looks like for you, email Josh.</p>
      <div class="cta-row reveal">
        <a class="btn btn-primary btn-lg" href="mailto:${EMAIL}?subject=Flosys%20partners">Email Josh</a>
        <a class="btn btn-glass btn-lg" href="/demo">Test Flo yourself</a>
      </div>
    </div>
  </section>
`,
};
