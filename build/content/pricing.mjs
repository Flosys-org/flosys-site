import { demoBox, planCard, plansClosedNote, faq, contactSection, ldFaq, ldProduct, ldCrumbs, urlOf, PLANS, EMAIL } from '../lib.mjs';

const FAQ = [
  { q: 'How does the free trial work?', a: 'Flo Answer and Booked start with a free trial. You put a card on file when you sign up, and the trial starts the moment the card is saved. Before you save it, we show you the exact date and amount of the first charge. Cancel before that date and you won\'t be charged. The trial ends after its days or its minutes of calls, whichever comes first. The length for each plan is shown on its card above. Setting up call forwarding is the next step after the card. If it is never set up by the end of the trial, we close the sign-up and charge nothing.' },
  { q: 'Is there a setup fee?', a: 'No. There is no setup fee on any plan.' },
  { q: 'Is there a contract?', a: 'No long contract. It is month to month. You can cancel any time online in your dashboard, and your service runs to the end of the month you paid for. All sales are final: see the <a href="/refund">Refund &amp; Cancellation Policy</a>.' },
  { q: 'What if I use it a lot?', a: 'Your plan includes a monthly usage allowance that covers a normal small business. If you go over, extra usage is billed at a small rate, per minute for calls and per text for texts, that you\'ll see before you sign up. Flo never stops answering.' },
  { q: 'Can I change plans?', a: 'Yes. You can move between plans any time in your dashboard.' },
  { q: 'Do I keep my number?', a: 'Yes. You keep the number your customers already call and forward it to Flo. She texts you the steps for your phone company, runs a test call and tells you the result.' },
  { q: 'Do I have to talk to anyone to sign up?', a: `No. You sign up online and your Flo is built the same day. If you have a question, email <a href="mailto:${EMAIL}">${EMAIL}</a>.` },
];

const ROWS = [
  ['Texts back a caller who hangs up', true, true, true],
  ['Answers by voice', false, true, true],
  ['Takes messages and texts you a recap', false, true, true],
  ['Books on your calendar', false, false, true],
  ['Confirmations and reminders to your customers', false, false, true],
  ['Text your Flo as an assistant', false, false, true],
];
const cell = (on) => (on ? '<span class="yes" aria-label="Yes">●</span>' : '<span class="no" aria-label="No">–</span>');

export default {
  slug: 'pricing',
  title: 'Pricing | Flo AI receptionist plans | Flosys',
  description: 'Three plans for the calls you miss: Never-Miss, Flo Answer and Booked. No setup fee, month to month, and a free trial on Flo Answer and Booked.',
  updated: '2026-12-25',
  hasDemo: true,
  jsonld: [...PLANS.map(ldProduct), ldFaq(FAQ), ldCrumbs([{ name: 'Home', url: urlOf('') }, { name: 'Pricing', url: urlOf('pricing') }])],
  body: () => `
  <section class="page-head" id="hero">
    <div class="wrap">
      <p class="eyebrow reveal">Pricing</p>
      <h1 class="reveal">Three plans. Sign up online.</h1>
      <p class="lede reveal">Pick what Flo does with a call you miss. No setup fee, month to month, and you can change plans any time in your dashboard.</p>
    </div>
  </section>

  <section class="pricing" id="plans">
    <div class="wrap">
      <div class="price-grid plan-grid" data-plans>
        ${PLANS.map((p) => planCard(p, { does: true, featured: p.id === 'book', tag: 'h2' })).join('\n        ')}
      </div>
      ${plansClosedNote()}
      <p class="fine plan-fine">Your usage allowance and extra-usage rate are shown before you sign up. Month to month. Cancel any time online.</p>
    </div>
  </section>

  <section id="compare">
    <div class="wrap">
      <div class="sec-head compact">
        <p class="eyebrow">Compare</p>
        <h2>What each plan does.</h2>
      </div>
      <div class="panel glass compare-wrap">
        <table class="compare">
          <thead><tr><th scope="col"><span class="sr">Feature</span></th>${PLANS.map((p) => `<th scope="col" data-plan="${p.id}"><a href="/${p.slug}" data-pf="${p.id}.label">${p.label}</a></th>`).join('')}</tr></thead>
          <tbody>
            ${ROWS.map(([name, ...on]) => `<tr><th scope="row">${name}</th>${PLANS.map((p, i) => `<td data-plan="${p.id}">${cell(on[i])}</td>`).join('')}</tr>`).join('\n            ')}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section id="try">
    <div class="wrap narrow">
      <div class="sec-head compact">
        <p class="eyebrow">Before you pick</p>
        <h2>Hear and read Flo as your business.</h2>
      </div>
      ${demoBox()}
    </div>
  </section>

  <section id="faq">
    <div class="wrap narrow">
      <div class="sec-head compact">
        <p class="eyebrow">Questions</p>
        <h2>Pricing questions, answered.</h2>
      </div>
      ${faq(FAQ)}
    </div>
  </section>

  ${contactSection()}
`,
};
