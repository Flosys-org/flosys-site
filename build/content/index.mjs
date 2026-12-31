import { demoBox, planGrid, sample, contactSection, ldOrg, ldSite, PHONE, EMAIL } from '../lib.mjs';

const CAPS = [
  ['answer', 'Answers your calls by voice',
    'Flo picks up any hour, any day, in a warm natural voice with your business name. Your greeting plays all the way through before she listens, so callers are never cut off.',
    'Flo Answer and Booked · Every call, or only the ones you miss'],
  ['textback', 'Texts back the calls you miss',
    'A caller you miss hears a short recorded line and gets a text from your business within seconds. Flo carries the conversation by text from what she knows about your business, and sends you one summary. On Flo Answer and Booked, a caller who hangs up on Flo gets a text too.',
    'Every plan · No AI voice on a Never-Miss call'],
  ['qualify', 'Asks what the caller needs',
    'She asks the questions you would: what do they need, where are they, how soon. By the end of the call you know what it was about.',
    'Flo Answer and Booked · Service, location, timing'],
  ['message', 'Takes messages',
    'When someone needs you personally, Flo takes a proper message: who, what, and how to reach them. It is in your recap and your dashboard straight away.',
    'Flo Answer and Booked · Name, reason, callback number'],
  ['recap', 'Texts you a recap of every call',
    'After every call you get a text with what was discussed, any message left, anything Flo was not sure about, and a link to the recording.',
    'Flo Answer and Booked · Link to the call'],
  ['record', 'Records and transcribes every call',
    'Every call, its recording and its word-for-word transcript are in your dashboard. Replay any of them.',
    'Flo Answer and Booked · Yours to replay'],
  ['faq', 'Answers questions about your business',
    'Hours, services, service area, what to expect, how pricing works. Flo answers from your own business facts, and you can change them any time.',
    'Every plan · By voice on Flo Answer and Booked, by text on every plan'],
  ['quote', 'Shares your price ranges',
    'Give Flo your ranges and she shares them the way you would: honest ballparks that set expectations without boxing you in.',
    'Every plan · Your numbers, your rules on what to share'],
  ['remember', 'Remembers your callers',
    'Flo keeps a contact book that grows the honest way: she asks who is calling and saves a name only when the caller gives one. She never guesses a name.',
    'Flo Answer and Booked · Recognizes repeat callers'],
  ['book', 'Books on your calendar',
    'Connected to the calendar you already use. Flo offers open times, confirms with the caller, and the appointment is on your calendar before the call ends.',
    'Booked · Google, Apple or Outlook · No double-booking'],
  ['confirm', 'Texts booking confirmations',
    'Right after booking, the customer gets a text with the day and time. Fewer no-shows, fewer "when was that again?" calls.',
    'Booked · Sent to the customer, with your business name'],
  ['remind', 'Sends appointment reminders',
    'A reminder goes out before the appointment so people show up. Customers can reply STOP at any time.',
    'Booked · Opt-out built in'],
  ['transfer', 'Transfers a caller to you',
    'When a call needs you right now, Flo can ring you and put the caller through. If you do not pick up, she comes back and takes the message.',
    'Booked · You decide which calls'],
  ['number', 'Works on the number you already have',
    'You keep the number your customers already call. You forward it to Flo, and she texts you the steps for your phone company.',
    'Every plan · Keep your number'],
  ['dashboard', 'Everything in your dashboard',
    'One place for your calls, recordings, transcripts, appointments and messages, and for your plan and billing.',
    'Every plan · Works on your phone'],
  ['safe', 'Text your Flo to change anything',
    'Your Flo is also your own assistant by text, on the same number that answers your business line. Text her to change your hours, services or prices. She can also add, move or cancel appointments and tell you about your day.',
    'Booked · You can also edit what Flo knows in your dashboard'],
];

export default {
  slug: 'index',
  title: 'Flosys | Test Flo, the AI receptionist, on your business',
  description: 'Flo answers the calls you miss, by text or by voice, as your business. Test her on your own business in about two minutes, then sign up online.',
  updated: '2026-12-25',
  hasDemo: true,
  jsonld: [ldOrg(), ldSite()],
  body: ({ guidesBlock }) => `
  <!-- HERO: the demo first -->
  <section class="hero hero-demo" id="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow reveal">AI receptionist for any small business</p>
        <h1 class="reveal">Test <span class="flow-word">Flo</span> for your business.</h1>
        <p class="lede reveal">Flo answers the calls you miss — by text or by voice — as your business. Try her on your own business in about two minutes, then sign up online.</p>
        <ul class="hero-points reveal">
          <li>No rep and no appointment. No one from Flosys is involved.</li>
          <li>Three plans. No setup fee.</li>
          <li>Keep the number your customers already call.</li>
        </ul>
      </div>
      <div class="hero-demo-box reveal">
        ${demoBox({ title: false })}
      </div>
    </div>
  </section>

  <!-- THE THREE PLANS -->
  <section class="pricing" id="plans">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">Three plans</p>
        <h2>Pick what Flo does with a call you miss.</h2>
        <p class="muted">Sign up online in a few minutes. Change plans any time in your dashboard.</p>
      </div>
      ${planGrid()}
      <p class="plan-more"><a class="btn btn-glass" href="/pricing">Compare the three plans</a></p>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="how" id="how">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">How it works</p>
        <h2>From sign-up to live, the same day.</h2>
      </div>
      <ol class="steps steps-4">
        <li class="panel glass">
          <span class="num">1</span>
          <h3>Pick a plan and tell us about your business</h3>
          <p>It is all online and takes a few minutes. Your website is read for you, so most of it is already filled in: your hours, your services. You confirm it.</p>
        </li>
        <li class="panel glass">
          <span class="num">2</span>
          <h3>Sign and put a card on file</h3>
          <p>Enter your business details on a secure form, sign the agreement online, and put a card on file. Never-Miss is charged when you sign up. Flo Answer and Booked start with a free trial that begins when your card is saved. We show you the date and amount of the first charge before you save it, and if you cancel before then you are not charged.</p>
        </li>
        <li class="panel glass">
          <span class="num">3</span>
          <h3>Your Flo is built</h3>
          <p>Your Flo is built the same day and texts you. On Booked, you connect the calendar you already use.</p>
        </li>
        <li class="panel glass">
          <span class="num">4</span>
          <h3>Forward your calls</h3>
          <p>Flo texts you the steps for your phone company, runs a test call and tells you the result. When it passes, you are live. Cancel any time online in your dashboard.</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- WHAT FLO DOES -->
  <section class="story" id="flow">
    <div class="wrap">
      <div class="sec-head compact">
        <p class="eyebrow">Everything Flo does</p>
        <h2>Every function, and the plan it comes with. Tap one to see how it works.</h2>
      </div>
      <div class="cap-grid">
        ${CAPS.map(([id, t]) => `<button class="cap glass" type="button" data-cap="${id}" aria-expanded="false" aria-controls="capDetail">
          <span class="cap-title">${t}</span><span class="cap-plus" aria-hidden="true">+</span>
        </button>`).join('\n        ')}
      </div>
      <div class="panel glass cap-detail" id="capDetail" hidden>
        <button class="cap-close" type="button" aria-label="Close" data-cap-close>×</button>
        ${CAPS.map(([id, t, p, meta]) => `<div class="cap-body" data-for="${id}" hidden>
          <span class="step-tag">${t}</span>
          <p>${p}</p>
          <p class="cap-meta">${meta}</p>
        </div>`).join('\n        ')}
      </div>
      <noscript><ul class="cap-list">${CAPS.map(([, t, p, meta]) => `<li><strong>${t}.</strong> ${p} <em>${meta}</em></li>`).join('')}</ul></noscript>
    </div>
  </section>

  <!-- SAMPLE CALL -->
  <section class="demo" id="sample">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">A sample call on Booked</p>
        <h2>Two minutes on the phone. One appointment on the calendar.</h2>
      </div>
      ${sample({ kind: 'voice', business: 'Company ABC', lines: [
        { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
        { who: 'Caller', text: "Hi, I'm looking to get an estimate for some work at my place. Can someone come take a look?" },
        { who: 'Flo', text: 'We can. Are you on the north side of town, or further out?' },
        { who: 'Caller', text: 'North side, just past the county line.' },
        { who: 'Flo', text: "Perfect. I've got Tuesday at 9 or Thursday at 1 for a visit. Which works better?" },
        { who: 'Caller', text: 'Thursday at 1.' },
        { who: 'Flo', text: "You're set for Thursday at 1. I'll text your confirmation to the number you're calling from. Is that a good number, and okay to send it over?" },
        { who: 'sys', text: 'Appointment booked · Recap and recording sent to the owner' },
      ] }, { title: 'Incoming call · Company ABC' })}
      <p class="plan-more"><a class="btn btn-primary" href="#test-flo">Hear her as your business</a></p>
    </div>
  </section>

  <!-- MORE -->
  <section class="services" id="services">
    <div class="wrap">
      <div class="sec-head compact">
        <p class="eyebrow">More from Flosys</p>
        <h2>Flo today. More on the way.</h2>
      </div>
      <div class="svc-grid two">
        <article class="panel glass svc-card">
          <span class="step-tag dim">In the lab</span>
          <h3>We're constantly building more.</h3>
          <p>Flo is the front desk. What comes next takes the customer the rest of the way. Everything we build is tested on our own lines first.</p>
          <p class="cap-meta">Want early access? Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        </article>
        <article class="panel glass svc-card">
          <span class="step-tag dim">By email</span>
          <h3>Custom solutions &amp; automations</h3>
          <p>Need Flo to do something specific to your business, or want the repetitive work behind the phone handled too? We build custom systems. Tell Josh what you need and he will scope it with you.</p>
          <a class="btn btn-glass" href="mailto:${EMAIL}?subject=Custom%20work%20with%20Flosys">Email Josh</a>
        </article>
      </div>
    </div>
  </section>

  <!-- TEAM TEASER -->
  <section class="team-teaser" id="team">
    <div class="wrap teaser-grid">
      <div>
        <p class="eyebrow">Who's behind Flo</p>
        <h2>Built in Texas by people who have answered the phones themselves.</h2>
        <p class="muted">FLOSYS was founded by Pete O'Neal and Kirby Guidry, with Josh Guidry as Head of Sales. We build the systems we wished we'd had.</p>
        <a class="btn btn-glass" href="/about">Meet the team</a>
      </div>
      <div class="avatars" aria-hidden="true">
        <div class="avatar glass"><span>PO</span><small>CEO</small></div>
        <div class="avatar glass"><span>KG</span><small>CTO</small></div>
        <div class="avatar glass"><span>JG</span><small>Head of Sales</small></div>
      </div>
    </div>
  </section>

  ${guidesBlock}

  ${contactSection({ h2: "Tell us what's slipping through the cracks.", sub: `Call ${PHONE} and Flo will answer. Or email Josh and a person will.` })}
`,
};
