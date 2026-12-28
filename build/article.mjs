// Turns a content file in build/pages/ into a full page. The format is documented in build/README.md.
import { demoBox, sample, faq, planCard, plansClosedNote, contactSection, ldFaq, ldCrumbs, urlOf, plan, esc } from './lib.mjs';

export const KINDS = [
  { kind: 'guide', label: 'Guides' },
  { kind: 'trade', label: 'By type of business' },
  { kind: 'city', label: 'By city' },
  { kind: 'compare', label: 'Comparisons' },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const dateWords = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };

export function validateArticle(a, file) {
  const need = ['slug', 'title', 'description', 'h1', 'lede', 'sections', 'plan', 'updated', 'kind'];
  for (const k of need) if (a[k] == null) throw new Error(`${file}: missing "${k}"`);
  if (!/^[a-z0-9-]+$/.test(a.slug)) throw new Error(`${file}: slug must be lower-case letters, digits and hyphens`);
  if (!plan(a.plan)) throw new Error(`${file}: plan must be never_miss, answer or book`);
  if (!KINDS.some((k) => k.kind === a.kind)) throw new Error(`${file}: kind must be one of ${KINDS.map((k) => k.kind).join(', ')}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.updated)) throw new Error(`${file}: updated must be YYYY-MM-DD`);
  if (!Array.isArray(a.sections) || !a.sections.length) throw new Error(`${file}: sections must be a non-empty list`);
}

export function articlePage(a, all) {
  const p = plan(a.plan);
  const same = all.filter((o) => o.slug !== a.slug && o.kind === a.kind);
  const rest = all.filter((o) => o.slug !== a.slug && o.kind !== a.kind);
  const siblings = [...same, ...rest].slice(0, 6);
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: a.h1, description: a.description, dateModified: a.updated, datePublished: a.published || a.updated,
      mainEntityOfPage: urlOf(a.slug), author: { '@type': 'Organization', name: 'FLOSYS', url: urlOf('') }, publisher: { '@type': 'Organization', name: 'FLOSYS', url: urlOf('') } },
    ldCrumbs([{ name: 'Home', url: urlOf('') }, { name: 'Guides', url: urlOf('guides') }, { name: a.h1, url: urlOf(a.slug) }]),
  ];
  if (a.faq && a.faq.length) jsonld.push(ldFaq(a.faq));
  return {
    slug: a.slug, title: a.title, description: a.description, updated: a.updated, hasDemo: true, ogType: 'article',
    scripts: a.scripts || [], jsonld,
    body: () => `
  <article class="article kind-${a.kind}">
  <section class="page-head" id="hero">
    <div class="wrap narrow">
      <p class="crumbs reveal"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/guides">Guides</a></p>
      <p class="eyebrow reveal">${esc(a.eyebrow || 'Guide')}</p>
      <h1 class="reveal">${esc(a.h1)}</h1>
      <p class="lede reveal">${a.lede}</p>
      <p class="reviewed reveal">Last reviewed <time datetime="${a.updated}">${dateWords(a.updated)}</time></p>
    </div>
  </section>

  <section class="art-demo">
    <div class="wrap narrow">
      ${demoBox()}
    </div>
  </section>

  <section class="art-body">
    <div class="wrap narrow prose">
      ${a.sections.map((s) => `<h2>${esc(s.h2)}</h2>\n      ${s.html}`).join('\n\n      ')}
    </div>
  </section>
${a.sample ? `
  <section class="art-sample">
    <div class="wrap narrow">
      <div class="sec-head compact"><p class="eyebrow">A sample exchange</p><h2>How it reads on ${esc(p.label)}.</h2></div>
      ${sample(a.sample)}
    </div>
  </section>
` : ''}
  <section class="art-plan">
    <div class="wrap narrow">
      <div class="sec-head compact"><p class="eyebrow">The plan that fits</p><h2>Start with ${esc(p.label)}.</h2></div>
      <div class="price-grid single">
        ${planCard(p, { does: true, featured: true })}
      </div>
      ${plansClosedNote(p.id)}
      <p class="fine plan-fine">Your usage allowance and extra-usage rate are shown before you sign up. <a href="/pricing">Compare the three plans</a>.</p>
    </div>
  </section>
${a.faq && a.faq.length ? `
  <section class="art-faq">
    <div class="wrap narrow">
      <div class="sec-head compact"><p class="eyebrow">Questions</p><h2>Common questions.</h2></div>
      ${faq(a.faq)}
    </div>
  </section>
` : ''}${siblings.length ? `
  <section class="art-more">
    <div class="wrap narrow">
      <div class="sec-head compact"><p class="eyebrow">Keep reading</p><h2>Related guides.</h2></div>
      <div class="link-grid">
        ${siblings.map((o) => `<a class="panel glass link-card" href="/${o.slug}"><strong>${esc(o.h1)}</strong><span>${esc(o.description)}</span></a>`).join('\n        ')}
      </div>
    </div>
  </section>
` : ''}
  </article>

  ${contactSection()}
`,
  };
}

export function guidesHub(all) {
  const groups = KINDS.map((k) => ({ ...k, items: all.filter((a) => a.kind === k.kind) })).filter((g) => g.items.length);
  return {
    slug: 'guides',
    title: 'Guides for small business owners | Flosys',
    description: 'Plain guides for owners who miss calls: what a missed call costs, and how Flo texts back, answers and books for a small business.',
    updated: all.map((a) => a.updated).sort().pop() || '2026-12-25',
    jsonld: [ldCrumbs([{ name: 'Home', url: urlOf('') }, { name: 'Guides', url: urlOf('guides') }])],
    body: () => `
  <section class="page-head" id="hero">
    <div class="wrap">
      <p class="eyebrow reveal">Guides</p>
      <h1 class="reveal">Guides for owners who miss calls.</h1>
      <p class="lede reveal">Short, plain reads. Each one ends with a way to test Flo on your own business.</p>
    </div>
  </section>
${groups.map((g) => `
  <section class="guide-group" id="${g.kind}">
    <div class="wrap">
      <div class="sec-head compact"><h2>${g.label}</h2></div>
      <div class="link-grid">
        ${g.items.map((o) => `<a class="panel glass link-card" href="/${o.slug}"><strong>${esc(o.h1)}</strong><span>${esc(o.description)}</span></a>`).join('\n        ')}
      </div>
    </div>
  </section>`).join('\n')}

  <section>
    <div class="wrap narrow">
      <div class="panel glass alt-card">
        <div>
          <p class="eyebrow">Rather see it than read about it?</p>
          <h2>Test Flo for your business.</h2>
          <p class="muted">About two minutes, on your own phone.</p>
        </div>
        <a class="btn btn-primary btn-lg" href="/demo">Start the demo</a>
      </div>
    </div>
  </section>
`,
  };
}

// The block on the home page that links into the guides.
export function guidesBlock(all) {
  if (!all.length) return '';
  const pick = all.slice(0, 6);
  return `<section class="guides-block" id="guides">
    <div class="wrap">
      <div class="sec-head compact">
        <p class="eyebrow">Guides</p>
        <h2>For owners who miss calls.</h2>
      </div>
      <div class="link-grid">
        ${pick.map((o) => `<a class="panel glass link-card" href="/${o.slug}"><strong>${esc(o.h1)}</strong><span>${esc(o.description)}</span></a>`).join('\n        ')}
      </div>
      ${all.length > pick.length ? '<p class="plan-more"><a class="btn btn-glass" href="/guides">All guides</a></p>' : ''}
    </div>
  </section>`;
}
