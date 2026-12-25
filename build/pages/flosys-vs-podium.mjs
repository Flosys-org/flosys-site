import { plan, money } from '../lib.mjs';
const amt = (id) => `<span data-pf="${id}.monthly">${money(plan(id).monthly)}</span>`;
const price = (id) => `${amt(id)} a month`;
const src = (url, text) => `<a href="${url}" rel="nofollow noopener">${text}</a>`;
const ASOF = 'As of December 25, 2026';

export default {
  slug: 'flosys-vs-podium',
  kind: 'compare',
  plan: 'never_miss',
  updated: '2026-12-25',
  title: 'Flosys vs Podium: a fair comparison | Flosys',
  description: 'Podium is a broad customer-messaging platform. Flosys does one thing: your phone. What each does, how each is priced, and when to choose Podium.',
  eyebrow: 'Comparison',
  h1: 'Flosys vs Podium',
  lede: `These are different kinds of product, and for many businesses the right answer is Podium. ${ASOF}, here is what each one does, from each company's own published pages.`,
  sections: [
    {
      h2: 'The short version',
      html: `<p><strong>Podium</strong> is a platform for talking to customers across many channels, with reviews, payments and marketing built in. <strong>Flosys</strong> is only the phone: Flo answers it, texts back the callers you miss and, on one plan, books the appointment.</p>
      <p>If you want one system for reviews, website chat, text marketing and payments, Flosys is not that, and you should look at Podium. If your problem is simply that calls go unanswered, and you want to fix that today at a price you can read on a web page, that is what Flosys is for.</p>
      <p class="fine">${ASOF}. Everything said about Podium on this page comes from Podium's own public pages, linked where used. Products change, so check Podium's site for the current details. Podium and Jobber are trademarks of their owners. Flosys is not affiliated with either.</p>`,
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
      <p><strong>Podium.</strong> ${ASOF}, we could not find a published monthly price on Podium's pricing pages. Its ${src('https://www.podium.com/getpricing/home_services', 'pricing page')} asks you to request pricing, and its ${src('https://homeservices.podium.com/plans', 'home services plans page')} says the quote is based on how many technicians you run. So to learn what Podium would cost your business, you ask Podium.</p>
      <p>Neither approach is wrong. A platform with many products and business sizes is hard to price on one page. But it does mean the two are bought differently: one with a card in a few minutes, the other through a conversation.</p>`,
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
            <tr><th scope="row">Published price</th><td>${amt('never_miss')}, ${amt('answer')} or ${amt('book')} a month</td><td>Not published on the pages we checked; quote on request <sup>4</sup></td></tr>
            <tr><th scope="row">How you buy</th><td>Online, no call</td><td>Request pricing <sup>4</sup></td></tr>
          </tbody>
        </table>
      </div>
      <p class="fine">Sources for the Podium column, all read ${ASOF.replace('As of ', 'on ')}: <sup>1</sup> ${src('https://legal.podium.com/', 'legal.podium.com')} (product list in Podium's terms) and ${src('https://www.podium.com/product/inbox', 'podium.com/product/inbox')}. <sup>2</sup> ${src('https://www.podium.com/product/ai-employee', 'podium.com/product/ai-employee')}. <sup>3</sup> ${src('https://www.podium.com/product/webchat', 'podium.com/product/webchat')}. <sup>4</sup> ${src('https://www.podium.com/getpricing/home_services', 'podium.com/getpricing/home_services')} and ${src('https://homeservices.podium.com/plans', 'homeservices.podium.com/plans')}.</p>`,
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
    { q: 'Is Flosys cheaper than Podium?', a: 'We cannot say, because as of December 25, 2026 Podium did not publish a monthly price on the pricing pages we checked. You request a quote from Podium. Flosys prices are public on our pricing page, so you can compare once you have Podium\'s quote.' },
    { q: 'Does Flosys ask customers for reviews?', a: 'No. Flosys has no reviews product. Flo answers calls, texts back missed callers and, on Booked, books appointments and sends confirmation and reminder texts.' },
    { q: 'Does Flosys integrate with Podium?', a: 'No. There is no integration. Flo works by forwarding your phone number, so she does not need to connect to Podium, but you should have only one product answering the same phone line.' },
    { q: 'Which should a very small business pick?', a: 'Start from the problem. If the problem is unanswered calls, Flosys is the narrower and simpler fix. If you also want reviews, website chat, payments and marketing texts in one place, ask Podium for a quote.' },
  ],
};
