import { plan, money } from '../lib.mjs';
const amt = (id) => `<span data-pf="${id}.monthly">${money(plan(id).monthly)}</span>`;
const price = (id) => `${amt(id)} a month`;
const src = (url, text) => `<a href="${url}" rel="nofollow noopener">${text}</a>`;
const ASOF = 'As of December 25, 2026';
const J_PRICING = 'https://www.getjobber.com/pricing/';
const J_RECEPTION = 'https://www.getjobber.com/features/ai-receptionist/';
const J_HELP = 'https://help.getjobber.com/hc/en-us/articles/25315927533847-Receptionist-powered-by-Jobber-AI';
const J_FEATURES = 'https://www.getjobber.com/features/';
const J_SKIMMER = 'https://www.getjobber.com/comparison/jobber-vs-skimmer/';
const READ = 'read through search results on December 25, 2026';

export default {
  slug: 'flosys-vs-jobber',
  kind: 'compare',
  plan: 'book',
  updated: '2026-12-25',
  title: 'Flosys vs Jobber and its AI Receptionist | Flosys',
  description: 'Jobber runs a field-service business: quotes, scheduling, invoices. Flosys answers and books your phone. A dated, sourced comparison of the two.',
  eyebrow: 'Comparison',
  h1: 'Flosys vs Jobber',
  lede: `Jobber is software for running a home-service business. Flosys answers your phone. They overlap in one place, Jobber's own AI Receptionist, and that is where this page is most careful. ${ASOF}.`,
  sections: [
    {
      h2: 'Two different jobs',
      html: `<p><strong>Jobber</strong> is field-service management software. ${ASOF}, its ${src(J_FEATURES, 'features page')} lists quotes and estimates, scheduling and dispatching, invoicing, card and bank payments, a client manager and a self-service portal for your customers. It is where a service business keeps its jobs.</p>
      <p><strong>Flosys</strong> does none of that. Flo is an AI receptionist for any small business: she answers the phone, texts back the callers you miss and, on the Booked plan, puts the appointment on your Google, Apple or Outlook calendar.</p>
      <p>So the first question is not "which is better." It is "which problem do I have." If you need to quote, dispatch and invoice, you need Jobber or something like it, and Flosys will not replace it.</p>
      <p class="fine">${ASOF}. Statements about Jobber on this page come from Jobber's own public pages, linked where used, as ${READ}. We could not open Jobber's site directly that day, so check Jobber's pages for the current details. Jobber may change them at any time. Podium and Jobber are trademarks of their owners. Flosys is not affiliated with either.</p>`,
    },
    {
      h2: 'Jobber has its own AI Receptionist',
      html: `<p>This is the overlap, so here is what Jobber publishes about it, ${ASOF.replace('As of', 'as of')}.</p>
      <ul>
        <li><strong>What it does.</strong> Jobber's ${src(J_RECEPTION, 'Receptionist page')} says it answers calls and texts around the clock, can book work using your Jobber online booking settings, and otherwise collects the details and creates a request or takes a message inside Jobber. You can set keywords for urgent calls so that the caller is put through to you or you get a text alert. Each call and text is logged with a summary, a transcript and a recording.</li>
        <li><strong>What it costs.</strong> Jobber's ${src(J_HELP, 'help article on Receptionist')} says it is included on the Plus plan with no limit on conversations and can be added to the Core, Connect and Grow plans. For the add-on, Jobber has published two prices in 2026, and the source for both is that one help article:
          <ul>
            <li><strong>$99 a month, with 100 conversations</strong> in each billing cycle and $0.79 for each conversation after that. This is what the article says as ${READ}.</li>
            <li><strong>$29 a month, with 30 conversations</strong> and $0.79 for each conversation after that. This is what an earlier version of the same article said, and reviews published from September to November 2026 report it.</li>
          </ul>
          Jobber's ${src(J_SKIMMER, 'comparison page')}, ${READ}, describes $99 a month as the price for new subscribers. So the price you are offered may depend on when you sign up. Confirm it on Jobber's own pages before you decide.</li>
        <li><strong>What you need first.</strong> It is an add-on to a Jobber subscription, not a separate product. Jobber's ${src(J_PRICING, 'pricing page')} is titled "Plans Starting at $29/Month" and has four plans: Core, Connect, Grow and Plus.</li>
      </ul>
      <p>If you already run your business in Jobber, try its Receptionist first. It books straight into the Jobber schedule your team already uses, and Flo cannot do that.</p>`,
    },
    {
      h2: 'What Jobber does that Flosys does not',
      html: `<ul>
        <li><strong>Quotes and estimates.</strong></li>
        <li><strong>Scheduling and dispatching</strong> for your team.</li>
        <li><strong>Invoicing.</strong></li>
        <li><strong>Payments</strong> by card and bank transfer.</li>
        <li><strong>A client portal:</strong> a self-service portal for your customers.</li>
        <li><strong>A client manager</strong> that keeps your customer records.</li>
      </ul>
      <p>That list is from Jobber's ${src(J_FEATURES, 'features page')}, ${ASOF.replace('As of', 'as of')}. Flosys does not do any of these and is not trying to. Flo's record of a caller is the recap she texts you and the recording.</p>`,
    },
    {
      h2: 'What Flosys is',
      html: `<ul>
        <li><strong><a href="/never-miss">Never-Miss</a>, ${price('never_miss')}.</strong> Missed callers hear a short recorded line and get a text within seconds. Flo carries the text conversation. You get one summary.</li>
        <li><strong><a href="/answer">Flo Answer</a>, ${price('answer')}.</strong> Flo answers by voice, every call or only missed ones, from your business facts. She takes the message and texts you a recap with the recording.</li>
        <li><strong><a href="/booked">Booked</a>, ${price('book')}.</strong> Flo Answer plus booking on a Google, Apple or Outlook calendar, confirmation and reminder texts to the customer, call transfer to you, and, for businesses that travel, allowance for drive time inside the service area you set.</li>
      </ul>
      <p>It is bought online with a public price and no setup fee, month to month, with a free trial on Flo Answer and Booked. It is not tied to any other software subscription, and it is for any small business, not only home services. You can <a href="/demo">test Flo on your own business</a> in about two minutes before paying. Full details are on the <a href="/pricing">pricing page</a>.</p>`,
    },
    {
      h2: 'Side by side',
      html: `<div class="panel glass compare-wrap">
        <table class="compare">
          <thead><tr><th scope="col"><span class="sr">Feature</span></th><th scope="col">Flosys</th><th scope="col">Jobber</th></tr></thead>
          <tbody>
            <tr><th scope="row">What it is</th><td>An AI receptionist for your phone</td><td>Field-service management software <sup>1</sup></td></tr>
            <tr><th scope="row">Quotes, dispatch, invoices, payments</th><td>No</td><td>Yes <sup>1</sup></td></tr>
            <tr><th scope="row">Answers calls with AI</th><td>Yes, on Flo Answer and Booked</td><td>Yes, with the Receptionist add-on or the Plus plan <sup>2</sup></td></tr>
            <tr><th scope="row">Where a booking lands</th><td>Your Google, Apple or Outlook calendar</td><td>Your Jobber schedule <sup>2</sup></td></tr>
            <tr><th scope="row">Text back with no AI voice</th><td>Yes, Never-Miss</td><td>Receptionist answers texts as well as calls <sup>2</sup></td></tr>
            <tr><th scope="row">Needs another subscription</th><td>No</td><td>Receptionist requires a Jobber plan <sup>3</sup></td></tr>
            <tr><th scope="row">Price of the phone answering</th><td>${amt('never_miss')}, ${amt('answer')} or ${amt('book')} a month</td><td>Add-on at $99 a month with 100 conversations (Jobber's help article, December 25, 2026; earlier in 2026 it read $29 with 30), or included in Plus; Jobber plan extra <sup>3</sup></td></tr>
            <tr><th scope="row">Built for</th><td>Any small business</td><td>Home-service businesses <sup>2</sup></td></tr>
          </tbody>
        </table>
      </div>
      <p class="fine">Sources for the Jobber column, all ${READ} (we could not open Jobber's site directly): <sup>1</sup> ${src(J_FEATURES, 'getjobber.com/features')}. <sup>2</sup> ${src(J_RECEPTION, 'getjobber.com/features/ai-receptionist')} and Jobber's ${src(J_HELP, 'Receptionist help article')}. <sup>3</sup> Jobber's ${src(J_HELP, 'Receptionist help article')} for the add-on price and ${src(J_PRICING, 'getjobber.com/pricing')} for the plans.</p>`,
    },
    {
      h2: 'If you only need…',
      html: `<ul>
        <li><strong>…the phone answered, and you do not use Jobber.</strong> Flosys. You do not need field-service software to get your calls answered.</li>
        <li><strong>…the phone answered, and you already live in Jobber.</strong> Try Jobber's Receptionist first, because it writes into Jobber.</li>
        <li><strong>…a text back for missed calls and nothing else.</strong> Never-Miss.</li>
        <li><strong>…quotes, crew scheduling and invoices.</strong> Jobber, or another field-service tool. Not us.</li>
        <li><strong>…a receptionist for a business that is not a home service</strong>, such as a studio, a shop or an office. Flosys is built for any small business.</li>
      </ul>`,
    },
    {
      h2: 'Using both',
      html: `<p>Some owners will run Jobber for the work and want Flo on the phone. That is possible, with one plain limit: Flosys does not integrate with Jobber. Flo will not create a request or a job in Jobber. She books on a Google, Apple or Outlook calendar and texts you the recap, and anything that needs to be in Jobber you would enter yourself.</p>
      <p>Flo works by forwarding your phone number, so nothing in Jobber has to change. She does not replace your CRM or your invoicing.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC. This is Flo, and this call is recorded. How can I help?' },
      { who: 'Caller', text: 'I need my gutters cleaned before the weekend. Do you have anything?' },
      { who: 'Flo', text: 'We do gutter cleaning. What is the address, so I can check we cover it?' },
      { who: 'Caller', text: '410 Oak Street.' },
      { who: 'Flo', text: 'That is in our service area. I have Thursday at 9 in the morning or Friday at 1. Which would you like?' },
      { who: 'Caller', text: 'Friday at 1.' },
      { who: 'Flo', text: 'You are booked for Friday at 1. I am texting you the confirmation now, and you will get a reminder before the visit.' },
      { who: 'sys', text: 'Booked on the owner\'s calendar · confirmation texted to the customer' },
    ],
  },
  faq: [
    { q: 'Does Flosys integrate with Jobber?', a: 'No. Flo books on Google, Apple and Outlook calendars and texts you a recap. She does not create requests, jobs or clients in Jobber.' },
    { q: 'Is Jobber\'s AI Receptionist cheaper than Flosys?', a: 'It depends on what you already pay for. Jobber\'s help article, as read through search results on December 25, 2026, gives the Receptionist add-on as $99 a month with 100 conversations and $0.79 for each one after that, on top of a Jobber plan, or included in its Plus plan. Earlier in 2026 the same article gave $29 a month with 30 conversations. Flosys plans are priced on their own, with no other subscription needed. Compare the totals for your situation on both pricing pages.' },
    { q: 'I use Jobber. Should I switch to Flosys?', a: 'Not for running your jobs. Flosys does not quote, dispatch or invoice. If you want AI answering and you are already in Jobber, try Jobber\'s Receptionist first, since it books into Jobber. Flosys is the choice when you want the phone answered without field-service software, or want only a text back.' },
    { q: 'Does Flo handle drive time between jobs?', a: 'Yes, on Booked. For a business that goes to the customer, Flo allows for the drive between appointments and books inside the service area you set.' },
  ],
};
