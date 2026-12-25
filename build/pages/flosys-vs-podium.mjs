import { plan, money } from '../lib.mjs';
const amt = (id) => `<span data-pf="${id}.monthly">${money(plan(id).monthly)}</span>`;
const price = (id) => `${amt(id)} a month`;
const src = (url, text) => `<a href="${url}" rel="nofollow noopener">${text}</a>`;
const ASOF = 'As of December 25, 2026';
const G_TEAMSHIFT = 'https://teamshift.io/compare/podium-pricing';
const G_EESEL = 'https://www.eesel.ai/blog/podium-pricing';
const G_PABAU = 'https://pabau.com/blog/podium-pricing/';
const P_PRICING = 'https://www.podium.com/pricing';

export default {
  slug: 'flosys-vs-podium',
  kind: 'compare',
  plan: 'never_miss',
  updated: '2026-12-25',
  title: 'Flosys vs Podium: a fair comparison | Flosys',
  description: 'Podium is a broad customer-messaging platform. Flosys does one thing: your phone. What each does, how each is priced, and when to choose Podium.',
  eyebrow: 'Comparison',
  h1: 'Flosys vs Podium',
  lede: `These are different kinds of product, and for many businesses the right answer is Podium. ${ASOF}, here is what each one does. What we say about Podium's products comes from Podium's own pages. What we say about its prices comes from independent pricing guides, because we could not open Podium's pricing page ourselves.`,
  sections: [
    {
      h2: 'The short version',
      html: `<p><strong>Podium</strong> is a platform for talking to customers across many channels, with reviews, payments and marketing built in. <strong>Flosys</strong> is only the phone: Flo answers it, texts back the callers you miss and, on one plan, books the appointment.</p>
      <p>If you want one system for reviews, website chat, text marketing and payments, Flosys is not that, and you should look at Podium. If your problem is simply that calls go unanswered, and you want to fix that today, that is what Flosys is for.</p>
      <p class="fine">${ASOF}. What this page says about Podium's products comes from Podium's own public pages, linked where used, as read through search results. Its prices are reported figures from independent guides, named where used. Products change, so check Podium's site for the current details. Podium and Jobber are trademarks of their owners. Flosys is not affiliated with either.</p>`,
    },
    {
      h2: 'What Podium does that Flosys does not',
      html: `<p>${ASOF}, Podium's site and its ${src('https://legal.podium.com/', 'published terms')} describe a multi-product platform. These are things Flosys does not offer.</p>
      <ul>
        <li><strong>Reviews.</strong> Podium sends review invitations to your customers by text. Flosys has no reviews product.</li>
        <li><strong>Webchat.</strong> Podium offers a ${src('https://www.podium.com/product/webchat', 'chat widget for your website')} Flosys does not put a chat widget on your site.</li>
        <li><strong>Payments.</strong> Podium lets you collect payment through a link sent by text. Flosys does not take payments from your customers.</li>
        <li><strong>A shared team inbox.</strong> Podium's ${src('https://www.podium.com/product/inbox', 'Inbox')} brings messages from several channels into one place your staff can share. Flosys sends the owner a summary or a recap by text. It is not a team inbox.</li>
        <li><strong>Bulk text marketing.</strong> Podium's terms list a Bulk Messages product for sending campaigns to a customer list. Flosys does not send marketing texts. Flo texts a person because that person called.</li>
        <li><strong>More channels.</strong> Podium describes its ${src('https://www.podium.com/product/ai-employee', 'AI Employee')} as working across calls, text, webchat, email and social. Flo works on phone calls and the texts that follow them.</li>
      </ul>
      <p>If two or more of those matter to you, Podium is solving a bigger problem than we are.</p>`,
    },
    {
      h2: 'What Flosys is',
      html: `<p>Flosys sells one thing, in three sizes.</p>
      <ul>
        <li><strong><a href="/never-miss">Never-Miss</a>, ${price('never_miss')}.</strong> A caller you miss hears a short recorded line and gets a text within seconds. Flo carries the text conversation and sends you one summary.</li>
        <li><strong><a href="/answer">Flo Answer</a>, ${price('answer')}.</strong> Flo answers by voice, on every call or only the ones you miss, answers from your business facts, takes the message and texts you a recap with the recording.</li>
        <li><strong><a href="/booked">Booked</a>, ${price('book')}.</strong> Flo Answer plus booking on your Google, Apple or Outlook calendar, with confirmation and reminder texts to the customer, and the option to transfer a caller to you.</li>
      </ul>
      <p>You buy it online, without talking to anyone. There is no setup fee when you sign up online. It is month to month and you cancel online. Flo Answer and Booked start with a free trial. Before you pay, the <a href="/demo">two-minute demo</a> lets you call Flo and hear her answer as your own business.</p>`,
    },
    {
      h2: 'How each is priced and bought',
      html: `<p><strong>Flosys.</strong> The prices above are public, on our <a href="/pricing">pricing page</a>. Each plan has a usage allowance, shown before you sign up.</p>
      <p><strong>Podium.</strong> Several independent pricing guides published between October and December 2026 report that ${src(P_PRICING, "Podium's pricing page")} lists its Core plan at $399 a month and its Pro plan at $599 a month, with its Signature plan and the AI Employee add-on priced by quote. The guides we relied on are ${src(G_TEAMSHIFT, 'Teamshift')}, which says it rechecked Podium's page on December 6, 2026, ${src(G_EESEL, 'eesel AI')} and ${src(G_PABAU, 'Pabau')}. We could not open Podium's pricing page ourselves on December 25, 2026, so these are reported figures, not ones we read on Podium's site. The same guides report annual contracts and extra fees that vary. Ask Podium for your own total.</p>
      <p>These are prices for different things. A Podium plan covers reviews, an inbox, payments and more. A Flosys plan covers the phone.</p>`,
    },
    {
      h2: 'Side by side',
      html: `<div class="panel glass compare-wrap">
        <table class="compare">
          <thead><tr><th scope="col"><span class="sr">Feature</span></th><th scope="col">Flosys</th><th scope="col">Podium</th></tr></thead>
          <tbody>
            <tr><th scope="row">What it is</th><td>An AI receptionist for your phone</td><td>A customer-messaging platform with AI <sup>1</sup></td></tr>
            <tr><th scope="row">Answers calls by voice</th><td>Yes, on Flo Answer and Booked</td><td>Podium describes its AI Employee as handling calls <sup>2</sup></td></tr>
            <tr><th scope="row">Texts back missed callers</th><td>Yes, on Never-Miss</td><td>Text messaging through its Inbox <sup>1</sup></td></tr>
            <tr><th scope="row">Review requests</th><td>No</td><td>Yes <sup>1</sup></td></tr>
            <tr><th scope="row">Website chat</th><td>No</td><td>Yes <sup>3</sup></td></tr>
            <tr><th scope="row">Customer payments</th><td>No</td><td>Yes <sup>1</sup></td></tr>
            <tr><th scope="row">Bulk text marketing</th><td>No</td><td>Yes <sup>1</sup></td></tr>
            <tr><th scope="row">Published price</th><td>${amt('never_miss')}, ${amt('answer')} or ${amt('book')} a month</td><td>Reported: Core $399 and Pro $599 a month; Signature and the AI Employee add-on by quote <sup>4</sup></td></tr>
          </tbody>
        </table>
      </div>
      <p class="fine">Sources for the Podium column, all read ${ASOF.replace('As of ', 'on ')}: <sup>1</sup> ${src('https://legal.podium.com/', 'legal.podium.com')} (product list in Podium's terms) and ${src('https://www.podium.com/product/inbox', 'podium.com/product/inbox')}. <sup>2</sup> ${src('https://www.podium.com/product/ai-employee', 'podium.com/product/ai-employee')}. <sup>3</sup> ${src('https://www.podium.com/product/webchat', 'podium.com/product/webchat')}. <sup>4</sup> Reported prices, not read on Podium's own site: ${src(G_TEAMSHIFT, 'teamshift.io')} (rechecked December 6, 2026), ${src(G_EESEL, 'eesel.ai')} and ${src(G_PABAU, 'pabau.com')}, each describing ${src(P_PRICING, 'podium.com/pricing')}; found by search on December 25, 2026.</p>`,
    },
    {
      h2: 'If you only need…',
      html: `<ul>
        <li><strong>…missed callers to get a text.</strong> Never-Miss does exactly that and nothing more.</li>
        <li><strong>…the phone answered and messages taken.</strong> Flo Answer.</li>
        <li><strong>…the phone answered and the job booked on your calendar.</strong> Booked.</li>
        <li><strong>…more Google reviews.</strong> Not us. Podium, or another reviews tool.</li>
        <li><strong>…to text your whole customer list about a promotion.</strong> Not us. Podium or another text-marketing tool.</li>
        <li><strong>…to take card payments by text.</strong> Not us. Podium or a payments tool.</li>
        <li><strong>…one inbox for a front-desk team across web, text and social.</strong> Podium.</li>
      </ul>`,
    },
    {
      h2: 'Using both',
      html: `<p>Flosys does not integrate with Podium, and we do not want to imply that it does. They can still sit side by side, because they touch different things. Flo works by forwarding your phone number. She does not need access to your reviews, your website or your customer list, and she does not replace your CRM or your invoicing.</p>
      <p>One practical caution: decide which product answers your phone. If Podium is handling your calls, forwarding the same line to Flo would compete with it. Use one for the phone.</p>`,
    },
  ],
  sample: {
    kind: 'text',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Hi, this is Flo with Company ABC. Sorry we missed your call. What can we help with? Reply STOP to opt out.' },
      { who: 'Caller', text: 'Do you repair cracked phone screens same day?' },
      { who: 'Flo', text: 'Yes, most screen repairs are done the same day if you drop the phone off before 3. We are open until 6 today.' },
      { who: 'Caller', text: 'Ok. Which model do you need to know?' },
      { who: 'Flo', text: 'Tell me the make and model and I will pass it to the owner so the part is ready when you come in.' },
      { who: 'sys', text: 'One summary texted to the owner' },
    ],
  },
  faq: [
    { q: 'Is Flosys cheaper than Podium?', a: 'They are priced for different things. Independent pricing guides published between October and December 2026 report that Podium\'s pricing page lists Core at $399 a month and Pro at $599 a month, with Signature and the AI Employee add-on by quote. We could not open Podium\'s page ourselves, so treat those as reported figures. Flosys prices are on our pricing page. Podium covers much more than the phone, so compare what each plan includes, not only the number.' },
    { q: 'Does Flosys ask customers for reviews?', a: 'No. Flosys has no reviews product. Flo answers calls, texts back missed callers and, on Booked, books appointments and sends confirmation and reminder texts.' },
    { q: 'Does Flosys integrate with Podium?', a: 'No. There is no integration. Flo works by forwarding your phone number, so she does not need to connect to Podium, but you should have only one product answering the same phone line.' },
    { q: 'Which should a very small business pick?', a: 'Start from the problem. If the problem is unanswered calls, Flosys is the narrower and simpler fix. If you also want reviews, website chat, payments and marketing texts in one place, look at Podium.' },
  ],
};
