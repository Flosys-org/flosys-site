export default {
  slug: '404',
  title: 'Page not found | Flosys',
  description: 'That page is not here. Test Flo for your business, see the plans, or go back to the Flosys home page.',
  index: false,
  sitemap: false,
  body: () => `
  <section class="page-head" id="hero">
    <div class="wrap narrow">
      <p class="eyebrow reveal">404</p>
      <h1 class="reveal">Nobody is answering at this address.</h1>
      <p class="lede reveal">The page you were looking for is not here. Flo picks up everywhere else.</p>
      <div class="cta-row reveal">
        <a class="btn btn-primary btn-lg" href="/demo">Test Flo for your business</a>
        <a class="btn btn-glass btn-lg" href="/pricing">See pricing</a>
        <a class="btn btn-glass btn-lg" href="/">Home</a>
      </div>
    </div>
  </section>
`,
};
