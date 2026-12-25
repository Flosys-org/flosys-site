import { plan, money } from '../lib.mjs';
const price = (id) => `<span data-pf="${id}.monthly">${money(plan(id).monthly)}</span> a month`;

export default {
  slug: 'ai-receptionist-vs-answering-service',
  kind: 'compare',
  plan: 'answer',
  updated: '2026-12-25',
  title: 'AI receptionist vs answering service vs hiring | Flosys',
  description: 'AI receptionist, human answering service or your own receptionist: the honest trade-offs, the questions to ask any provider, and where Flo fits.',
  eyebrow: 'Comparison',
  h1: 'AI receptionist vs an answering service vs hiring a receptionist',
  lede: 'Three ways to get your phone answered. Each one is the right choice for somebody. Here is how to tell which is right for you.',
  sections: [
    {
      h2: 'The three options in one paragraph each',
      html: `<p><strong>Hiring a receptionist.</strong> A person on your payroll who learns your business, your regulars and your quirks. They can greet walk-ins, chase paperwork and use judgment. They also take lunch, go home in the evening, and can be on only one call at a time.</p>
      <p><strong>A human answering service.</strong> A company whose operators answer for many businesses from a script you supply. A real person picks up, at hours you would not staff yourself. The operator does not know your business beyond the script, and you are sharing them with other clients.</p>
      <p><strong>An AI receptionist.</strong> Software that answers the call by voice, at once, at any hour, and works from the facts you have written down. It does not use judgment the way a person does, and it is only as good as what you told it.</p>`,
    },
    {
      h2: 'Where a person is better',
      html: `<p>Be clear-eyed about this. A good human is better at the call nobody planned for: the upset customer who needs to be heard, the caller with a complicated situation that does not fit any category, the long-time client who wants to chat. A person can read tone, bend a rule sensibly and remember last month's conversation without being told.</p>
      <p>Your own receptionist is better still at this than an answering service operator, because they know your business from the inside.</p>
      <p>If most of your calls are like that, sensitive, unusual or relationship-driven, a person should answer them, and an AI should at most cover the hours when nobody is there.</p>`,
    },
    {
      h2: 'Where an AI is better',
      html: `<ul>
        <li><strong>It answers at once, every time.</strong> No hold queue, and no difference between two in the afternoon and two in the morning.</li>
        <li><strong>The price is fixed and known.</strong> You pay a monthly plan price that is published before you sign up, not a wage and not a bill that depends on how chatty callers were.</li>
        <li><strong>It says what you wrote.</strong> The answer about your hours or your service area is the same on every call, because it comes from your own facts.</li>
        <li><strong>You get a record.</strong> With Flo, every call ends with a text recap to you and the recording.</li>
      </ul>
      <p>If most of your calls are ordinary, such as "are you open," "do you do this," "can someone come Thursday," an AI handles them well and frees a person, possibly you, for the rest.</p>`,
    },
    {
      h2: 'Accents, noisy lines and the call that goes sideways',
      html: `<p>This is the question owners ask most, and it deserves a straight answer. Speech recognition is good and it is not perfect. A caller on a windy job site, on a weak signal, or speaking quickly can be misheard, by a machine and by a human operator alike.</p>
      <p>What matters is what happens next. Flo is built to take a message when she is not sure, not to guess. She will ask the caller to repeat a name or a number, and if she still cannot be confident, she takes down what she can and tells you. Because the call is recorded, and the caller is told so, you can listen for yourself. A wrong answer delivered confidently would be worse than a message, so she is set up to prefer the message.</p>`,
    },
    {
      h2: 'Cost, without invented numbers',
      html: `<p>We are not going to quote prices for other people's services. They vary by provider and region, and a number here would be out of date or wrong.</p>
      <ul>
        <li><strong>An employee</strong> costs a wage plus the taxes, benefits and management time that go with any hire, and covers the hours they work.</li>
        <li><strong>Answering services</strong> usually bill by the minute or by the call, on top of a monthly base. Ask for the rate and the overage, and ask what counts as a billable minute.</li>
        <li><strong>AI receptionists</strong> are usually a flat monthly plan with a usage allowance. Ask what the allowance is and what happens past it. Ours is shown to you before you sign up.</li>
      </ul>`,
    },
    {
      h2: 'Questions to ask any provider, including us',
      html: `<ul>
        <li>What does the caller hear in the first five seconds?</li>
        <li>How is it billed, and what exactly makes the bill go up?</li>
        <li>Is there a setup fee or a minimum term? How do I cancel?</li>
        <li>Where do the answers come from, and how do I change them when my hours or prices change?</li>
        <li>What happens when the answerer does not know? Do they guess, transfer or take a message?</li>
        <li>Do I keep my own phone number?</li>
        <li>Are calls recorded, is the caller told, and can I hear them?</li>
        <li>Can it book on my calendar, or only take a message?</li>
        <li>Can I try it on my own business before I pay?</li>
      </ul>
      <p>Our answers: a greeting in your business's name. A published monthly price. No setup fee online, month to month, cancel in your dashboard. From your own facts, which you can change. She takes a message. Yes, you keep your number. Yes, recorded, and the caller is told. Booking is on the Booked plan. Yes: the <a href="/demo">demo</a> takes about two minutes.</p>`,
    },
    {
      h2: 'Where each Flosys plan sits',
      html: `<ul>
        <li><strong><a href="/never-miss">Never-Miss</a>, ${price('never_miss')},</strong> is not a receptionist at all. It texts back the callers you miss and carries the conversation by text. Think of it as the step before any of the three options above.</li>
        <li><strong><a href="/answer">Flo Answer</a>, ${price('answer')},</strong> does the core job of an answering service: picks up by voice, answers common questions from your facts, takes the message and sends it to you, with the recording. No booking and no transfer.</li>
        <li><strong><a href="/booked">Booked</a>, ${price('book')},</strong> is closer to a front desk: everything in Flo Answer, plus booking on your Google, Apple or Outlook calendar, confirmation and reminder texts to your customer, and transferring a caller to you when you allow it.</li>
      </ul>
      <p>Plenty of businesses combine them: a person at the desk in the day, and Flo on missed calls and after hours. Flo Answer and Booked start with a free trial. See <a href="/pricing">pricing</a>.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. This call is recorded. How can I help?' },
      { who: 'Caller', text: 'Yeah hi, sorry, I am on the highway. I need somebody to look at a, uh, a commercial freezer that keeps tripping.' },
      { who: 'Flo', text: 'I caught that it is a commercial freezer that keeps tripping. I want to be sure I have your details right. Could you tell me your name and the best number to reach you?' },
      { who: 'Caller', text: 'It is Marcus, and this number.' },
      { who: 'Flo', text: 'Thank you, Marcus. I will send this to the owner now as a message, with the recording, and they will call you back at this number.' },
      { who: 'sys', text: 'Recap and recording texted to the owner' },
    ],
  },
  faq: [
    { q: 'Do I have to change my phone number?', a: 'No. With Flo you keep the number your customers already call and forward it to her, for every call or only the ones you miss. She texts you the steps for your phone company and runs a test call.' },
    { q: 'Can I use Flo together with a human receptionist?', a: 'Yes. Forward only the calls you miss, and your receptionist answers when they can while Flo takes the overflow, lunch hours, evenings and weekends.' },
    { q: 'What does Flo do when she cannot understand a caller?', a: 'She asks them to repeat it, and if she still is not sure she takes a message with what she has and sends it to you with the recording. She is set up to take a message instead of guessing.' },
    { q: 'Is an answering service better for emergencies?', a: 'It depends on the service and on your instructions. A human operator can use judgment on an unusual emergency. Flo follows the instructions you give her for urgent calls, and on Booked she can transfer the caller to you. Neither replaces calling 911 for a real emergency.' },
  ],
};
