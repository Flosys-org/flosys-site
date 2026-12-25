import { plan, money, ADDRESS_LINE } from '../lib.mjs';
const price = (id) => `<span data-pf="${id}.monthly">${money(plan(id).monthly)}</span> a month`;

export default {
  slug: 'ai-receptionist-houston',
  kind: 'city',
  plan: 'book',
  updated: '2026-12-25',
  title: 'AI receptionist for Houston small businesses | Flosys',
  description: 'Flo answers, texts back and books for Houston small businesses, and allows for the drive across town. From a company based in Houston.',
  eyebrow: 'Houston, Texas',
  h1: 'An AI receptionist for Houston small businesses',
  lede: 'Houston is big enough that the next business on the list is always one tap away. Flo answers your phone as your business, so the caller who reached you stays with you.',
  sections: [
    {
      h2: 'Why a missed call costs more in a city this spread out',
      html: `<p>Houston does not have one center. It has rings: Loop 610, then Beltway 8, then the Grand Parkway, with I-10, I-45, US-59/I-69 and US-290 running out through them like spokes. A business in the Heights can have customers in Clear Lake, Cypress and Pearland on the same day, and the owner spends a real share of that day behind the wheel.</p>
      <p>That is when the phone rings. You are on the West Loop, or on a ladder, or with a customer, and you cannot pick up. The person calling is looking at a search page with a dozen businesses like yours on it. If you do not answer, most of them do not leave a message. They call the next listing.</p>
      <p>We will not put a number on how often that happens to you. You can work it out for your own business with the sum on our <a href="/missed-call-cost">missed call cost</a> page.</p>`,
    },
    {
      h2: 'Storm days, freeze days and the first hot week',
      html: `<p>Anyone who has run a business here knows the phone does not ring evenly through the year. Hurricane season runs from June 1 to November 30, and one storm can turn a quiet week into the busiest of the year. Hurricane Harvey in August 2017 and Hurricane Beryl in July 2024 did that, and so did the wind storm that crossed the city in May 2024. The freeze of February 2021 did the same thing in the other direction: burst pipes, no power, and every plumber, roofer, restoration company and insurance office in the area getting more calls than any person could answer.</p>
      <p>The first week of real summer heat does a smaller version of this every year for anyone who works on air conditioning.</p>
      <p>On those days Flo answers the calls you cannot get to, with the facts and instructions you gave her, while you work. She does not get you more hours in the day. She makes sure the caller was answered, and that you have a written record of who called and what they need.</p>`,
    },
    {
      h2: 'Booking that knows Houston is not small',
      html: `<p>If you go to your customers, the calendar is only half the question. A two o'clock in Kingwood after a one o'clock in Sugar Land is not a booking, it is a problem.</p>
      <p>On <a href="/booked">Booked</a>, Flo allows for the drive between appointments when she offers a time, and you set the area you serve. If you only work inside the Beltway, or only on the north side, you tell her once. A caller outside that area is told plainly, and you get the message in case you want the job anyway.</p>
      <p>If customers come to you, a salon in Montrose or a tutoring center in Meyerland, none of that applies. Flo books the open time on your calendar and texts your customer the confirmation and a reminder.</p>`,
    },
    {
      h2: 'Your 713 number stays your 713 number',
      html: `<p>Houston shares five area codes across the same ground: 713, 281, 832, 346 and, since January 2025, 621. Some owners have had the same 713 number on the truck for decades, and it means something to customers.</p>
      <p>You keep it. Flo works by forwarding the number your customers already call. She texts you the forwarding steps for your phone company and runs a test call. Nothing is ported and nothing on your signs changes.</p>`,
    },
    {
      h2: 'We are a Houston company',
      html: `<p>Flosys is based in Houston. Our mailing address is ${ADDRESS_LINE}. We do not have a storefront for you to visit, and you do not need to meet anyone to sign up: it is done online. We say where we are because we built Flo knowing what a Houston work day looks like, traffic and weather included.</p>`,
    },
    {
      h2: 'Which plan fits which Houston business',
      html: `<ul>
        <li><strong><a href="/never-miss">Never-Miss</a>, ${price('never_miss')}.</strong> For the owner who usually does answer and wants a safety net. A missed caller hears a short recorded line and gets a text within seconds, and Flo carries the text conversation. A good fit for a shop, a studio or a one-person trade.</li>
        <li><strong><a href="/answer">Flo Answer</a>, ${price('answer')}.</strong> Flo answers by voice, on every call or only the ones you miss, answers from your own facts and takes the message. A good fit for an office that needs every caller heard but sets its own appointments, such as a law office or an insurance agency.</li>
        <li><strong><a href="/booked">Booked</a>, ${price('book')}.</strong> Everything in Flo Answer, plus booking on the Google, Apple or Outlook calendar you already use. The fit for a business that lives by its calendar and drives to its customers.</li>
      </ul>
      <p>There is no setup fee when you sign up online, and it is month to month. Flo Answer and Booked start with a free trial. The details are on the <a href="/pricing">pricing page</a>, and you can <a href="/demo">test Flo as your own business</a> in about two minutes first.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. This call is recorded. How can I help?' },
      { who: 'Caller', text: 'A tree limb came down on my fence in the storm last night. Can someone come look at it?' },
      { who: 'Flo', text: 'I am sorry about that. Yes, we do fence repair. What is the address?' },
      { who: 'Caller', text: 'It is in the Heights, inside the Loop.' },
      { who: 'Flo', text: 'That is in our area. I have Thursday at 10 in the morning or Friday at 2. Which works better?' },
      { who: 'Caller', text: 'Thursday at 10.' },
      { who: 'Flo', text: 'You are booked for Thursday at 10. I am texting your confirmation to this number now.' },
      { who: 'sys', text: 'Booked on the owner\'s calendar · confirmation texted to the customer' },
    ],
  },
  faq: [
    { q: 'Does Flosys have an office in Houston?', a: 'Flosys is a Houston company and its mailing address is in Houston. There is no storefront, and you do not need one: sign-up is online and your Flo is built from your own website and answers.' },
    { q: 'Can Flo keep up when a storm sends everyone calling at once?', a: 'Flo answers the calls you cannot pick up while you are on a job or on another line. She works from the facts and instructions you gave her. She does not add hours to your day, so on a storm day you still decide which jobs you can take.' },
    { q: 'Will Flo book a job on the far side of Houston?', a: 'Only if you serve it. On Booked you set your service area, and Flo allows for the drive between appointments when she offers a time. A caller outside your area is told so, and you still get the message.' },
    { q: 'Do I need a new Houston phone number?', a: 'No. You keep the number your customers already call, whatever its area code, and forward it to Flo. She texts you the steps for your phone company and runs a test call.' },
  ],
};
