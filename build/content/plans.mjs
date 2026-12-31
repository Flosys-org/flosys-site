import { demoBox, sample, faq, priceBlock, signupBtn, pf, plansClosedNote, contactSection, ldFaq, ldProduct, ldCrumbs, urlOf, PLANS, plan, esc } from '../lib.mjs';

const BIZ = 'Company ABC';

const PAGES = {
  never_miss: {
    title: 'Never-Miss | Text back every missed call | Flosys',
    description: 'Never-Miss texts back every call you miss, as your business, within seconds. Flo carries the text conversation and sends you one summary.',
    h1: 'A text back for every call you miss.',
    lede: 'When you can\'t pick up, the caller gets a text from your business within seconds. Flo carries the conversation from there and sends you one summary.',
    who: 'For the owner who answers their own phone and wants the missed ones caught. If a caller would otherwise hang up and try the next business, Never-Miss keeps the conversation going until you are free.',
    caller: [
      'Your phone rings the way it does today. You are busy, so the call goes unanswered.',
      'The caller hears a short recorded line from your business. There is no AI voice on the call.',
      'Within seconds they get a text that names your business.',
      'They text back. Flo answers from what she knows about your business: your hours, your services, your prices.',
      'When the conversation goes quiet, you get one summary by text.',
    ],
    sample: { kind: 'text', business: BIZ, lines: [
      { who: 'Flo', text: `Hi, this is Flo with ${BIZ}. Sorry we missed your call. What can we help with? Reply STOP to opt out.` },
      { who: 'Caller', text: 'Hi, are you open Saturday? I wanted to get a quote.' },
      { who: 'Flo', text: 'We are open Saturday from 9 to 2. I can pass your quote request to the owner now. What is it for, and is this the best number to reach you?' },
      { who: 'Caller', text: 'A fence repair. Yes, this number.' },
      { who: 'Flo', text: 'Got it. The owner will get back to you about the fence repair at this number.' },
      { who: 'sys', text: 'One summary texted to the owner' },
    ] },
    gets: [
      'One summary of each text conversation, sent to your phone',
      'Every missed call and its conversation in your dashboard',
      'Flo answers from your own business facts, which you can change any time',
      'A caller whose number cannot take a text is asked to leave a message instead, and you get it',
      'You keep the number your customers already call',
    ],
    not: 'Never-Miss does not answer by voice and does not use a calendar. If you want Flo to pick up and talk, look at Flo Answer. If you want her to book the job, look at Booked.',
    faq: [
      { q: 'Does Flo talk to the caller on Never-Miss?', a: 'No. On Never-Miss the caller hears a short recorded line and then gets a text. Flo carries the conversation by text. Flo Answer and Booked are the plans where she answers by voice.' },
      { q: 'What does the first text say?', a: 'It names your business and asks how it can help, for example: "Hi, this is Flo with your business name. Sorry we missed your call. What can we help with?" The caller can reply STOP at any time.' },
      { q: 'Is there a free trial on Never-Miss?', a: 'No. Never-Miss is charged when you sign up. It is month to month and you can cancel any time online in your dashboard.' },
    ],
  },
  answer: {
    title: 'Flo Answer | AI answering for missed calls | Flosys',
    description: 'Flo Answer picks up by voice as your business, answers questions from your own facts, takes the message and texts you a recap with the recording.',
    h1: 'Every call answered. Every message taken.',
    lede: 'Flo picks up by voice as your business, answers what callers ask from your own facts, takes the message, and texts you a recap with the recording.',
    who: 'For the owner who is with a customer, on a job or closed for the day, and wants callers to reach a voice instead of voicemail. You keep your own schedule; Flo makes sure you know who called and why.',
    caller: [
      'The caller rings your business number. Flo answers with your business name, on every call or only the ones you miss. You choose.',
      'She answers questions from your own business facts: hours, services, prices, service area.',
      'She takes the message: who is calling, what they need, and how to reach them.',
      'Right after the call you get a text recap with the recording.',
      'If the caller hangs up instead, Flo texts them and carries on by text.',
    ],
    sample: { kind: 'voice', business: BIZ, lines: [
      { who: 'Flo', text: `Thanks for calling ${BIZ}, this is Flo. How can I help you today?` },
      { who: 'Caller', text: 'Hi, are you open on Saturday? And I need someone to call me about a quote.' },
      { who: 'Flo', text: 'We are open Saturday from 9 to 2. I can take a message about the quote. Who am I speaking with?' },
      { who: 'Caller', text: 'This is Dana.' },
      { who: 'Flo', text: 'Thanks, Dana. What is the quote for, and is this the best number to reach you?' },
      { who: 'Caller', text: 'A fence repair. Yes, this number is fine.' },
      { who: 'Flo', text: 'Got it. I am sending that over now.' },
      { who: 'sys', text: 'Recap texted to the owner, with the recording: Dana called about a quote for a fence repair and wants a call back.' },
    ] },
    gets: [
      'A voice on your line day and night, or only when you miss a call',
      'A text recap of every call, with a link to the recording',
      'Every call, recording and transcript in your dashboard',
      'Answers from your own business facts, which you can change any time',
      'You keep the number your customers already call',
    ],
    not: 'Flo Answer does not book appointments and does not transfer calls. If you want Flo to put the job on your calendar, look at Booked.',
    faq: [
      { q: 'Does Flo answer every call or only the ones I miss?', a: 'Your choice. You can forward every call to Flo, or only the calls you do not answer.' },
      { q: 'Can Flo book appointments on Flo Answer?', a: 'No. On Flo Answer she answers questions and takes the message. Booking on your calendar is part of Booked.' },
      { q: 'How does the free trial work on Flo Answer?', a: 'You put a card on file when you sign up, and the trial starts the moment the card is saved. Before you save it, we show you the exact date and amount of the first charge. Cancel before that date and you won\'t be charged. The trial ends after its days or its minutes of calls, whichever comes first. The length is shown in the price above. If call forwarding is never set up by the end of the trial, we close the sign-up and charge nothing.' },
    ],
  },
  book: {
    title: 'Booked | AI receptionist that books the job | Flosys',
    description: 'Booked answers by voice and books the job on the calendar you already use. Flo texts your customer the confirmation and a reminder.',
    h1: 'Flo answers the call and books the job.',
    lede: 'Everything in Flo Answer, plus the appointment on the calendar you already use, and a confirmation text to your customer before they hang up.',
    who: 'For the business that runs on appointments: visits, estimates, sessions, service calls. Instead of a message to call back, the caller leaves the call with a time on your calendar.',
    caller: [
      'The caller rings your business number. Flo answers with your business name.',
      'She finds out what they need and offers times that are open on your calendar.',
      'The caller picks one. Flo books it and texts them the confirmation.',
      'Before the appointment, Flo texts the customer a reminder.',
      'If a call needs you, Flo can transfer the caller to you.',
      'If the caller hangs up instead, Flo texts them and carries on by text.',
    ],
    sample: { kind: 'voice', business: BIZ, lines: [
      { who: 'Flo', text: `Thanks for calling ${BIZ}, this is Flo. How can I help you today?` },
      { who: 'Caller', text: 'I would like to get someone out for an estimate.' },
      { who: 'Flo', text: 'Happy to set that up. What day works best for you?' },
      { who: 'Caller', text: 'Thursday, if you have anything.' },
      { who: 'Flo', text: 'On Thursday I have 10 in the morning or 1 in the afternoon. Which do you prefer?' },
      { who: 'Caller', text: '1 works.' },
      { who: 'Flo', text: 'You are set for Thursday at 1. I will text your confirmation to the number you are calling from. Is that okay?' },
      { who: 'Caller', text: 'Yes, thanks.' },
      { who: 'sys', text: `Text to the customer: ${BIZ}: you're booked for Thursday at 1:00 PM. Reply here if anything changes.` },
    ] },
    gets: [
      'Everything in Flo Answer: the voice on your line, the recap text, the recording',
      'Appointments booked on the calendar you already use: Google, Apple or Outlook',
      'Confirmation and reminder texts to your customers',
      'Flo can transfer a caller to you',
      'Text Flo like an assistant to change your hours or prices, or to move an appointment',
    ],
    not: null,
    faq: [
      { q: 'Which calendars does Booked work with?', a: 'The calendar you already use: Google Calendar, Apple iCloud Calendar or Outlook. You connect it after you sign up, and Flo books around what is already on it.' },
      { q: 'Does my customer get a confirmation?', a: 'Yes. Flo texts the customer the confirmation when the appointment is booked, and a reminder before it.' },
      { q: 'How does the free trial work on Booked?', a: 'You put a card on file when you sign up, and the trial starts the moment the card is saved. Before you save it, we show you the exact date and amount of the first charge. Cancel before that date and you won\'t be charged. The trial ends after its days or its minutes of calls, whichever comes first. The length is shown in the price above. If call forwarding is never set up by the end of the trial, we close the sign-up and charge nothing.' },
    ],
  },
};

function page(p) {
  const c = PAGES[p.id];
  const others = PLANS.filter((o) => o.id !== p.id);
  return {
    slug: p.slug,
    title: c.title,
    description: c.description,
    updated: '2026-12-25',
    hasDemo: true,
    jsonld: [ldProduct(p), ldFaq(c.faq), ldCrumbs([{ name: 'Home', url: urlOf('') }, { name: 'Pricing', url: urlOf('pricing') }, { name: p.label, url: urlOf(p.slug) }])],
    body: () => `
  <section class="page-head plan-head" id="hero">
    <div class="wrap">
      <p class="eyebrow reveal">${pf(p, 'label', p.label)} · ${esc(p.one_line)}</p>
      <h1 class="reveal">${c.h1}</h1>
      <p class="lede reveal">${c.lede}</p>
      <div class="cta-row reveal">
        ${signupBtn(p, { lg: true })}
        <a class="btn btn-glass btn-lg" href="#test-flo">Test Flo first</a>
      </div>
    </div>
  </section>

  <section id="caller">
    <div class="wrap split">
      <div>
        <div class="sec-head compact">
          <p class="eyebrow">Who it is for</p>
          <h2>${p.label} in one paragraph.</h2>
          <p class="muted">${c.who}</p>
        </div>
        <h3>What your caller experiences</h3>
        <ol class="flowlist">
          ${c.caller.map((s) => `<li>${s}</li>`).join('\n          ')}
        </ol>
      </div>
      <div>
        ${sample(c.sample)}
      </div>
    </div>
  </section>

  <section id="gets">
    <div class="wrap split">
      <div>
        <div class="sec-head compact">
          <p class="eyebrow">What you get</p>
          <h2>On your side of the phone.</h2>
        </div>
        <ul class="checks">
          ${c.gets.map((s) => `<li>${s}</li>`).join('\n          ')}
        </ul>
        ${c.not ? `<p class="muted">${c.not}</p>` : ''}
      </div>
      <div>
        <article class="panel glass price-card featured" data-plan="${p.id}">
          <div class="price-top">${pf(p, 'label', p.label, 'h3')}<span class="pill">${esc(p.pill)}</span></div>
          ${priceBlock(p)}
          <p class="plan-line">${esc(p.one_line)}</p>
          <div class="plan-cta">${signupBtn(p, { lg: true })}</div>
          <p class="fine">Your usage allowance and extra-usage rate are shown before you sign up. Month to month. Cancel any time online.</p>
        </article>
        ${plansClosedNote(p.id)}
      </div>
    </div>
  </section>

  <section id="try">
    <div class="wrap narrow">
      <div class="sec-head compact">
        <p class="eyebrow">Try it on your business</p>
        <h2>See it before you sign up.</h2>
      </div>
      ${demoBox()}
    </div>
  </section>

  <section id="faq">
    <div class="wrap narrow">
      <div class="sec-head compact">
        <p class="eyebrow">Questions</p>
        <h2>${p.label} questions.</h2>
      </div>
      ${faq(c.faq)}
    </div>
  </section>

  <section id="others">
    <div class="wrap">
      <div class="sec-head compact">
        <p class="eyebrow">The other plans</p>
        <h2>Not quite it?</h2>
      </div>
      <div class="link-grid">
        ${others.map((o) => `<a class="panel glass link-card" href="/${o.slug}" data-plan="${o.id}"><strong data-pf="${o.id}.label">${o.label}</strong><span>${esc(o.one_line)}</span></a>`).join('\n        ')}
        <a class="panel glass link-card" href="/pricing"><strong>Compare all three</strong><span>Prices, free trials and what each plan does.</span></a>
      </div>
    </div>
  </section>

  ${contactSection()}
`,
  };
}

export default PLANS.map(page);
export { plan };
