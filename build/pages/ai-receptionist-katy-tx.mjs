import { plan, money } from '../lib.mjs';
const price = (id) => `<span data-pf="${id}.monthly">${money(plan(id).monthly)}</span> a month`;

export default {
  slug: 'ai-receptionist-katy-tx',
  kind: 'city',
  plan: 'book',
  updated: '2026-12-25',
  title: 'AI receptionist in Katy, TX for small businesses | Flosys',
  description: 'For Katy businesses with customers along I-10 and the Grand Parkway: Flo answers the phone, texts back missed callers and books around the drive.',
  eyebrow: 'Katy, Texas',
  h1: 'An AI receptionist for small businesses in Katy, TX',
  lede: 'A Katy business serves a city, three counties and a long stretch of freeway. Flo picks up while you are on it.',
  sections: [
    {
      h2: 'Katy is a small city with a very large address',
      html: `<p>The City of Katy sits where Harris, Fort Bend and Waller counties meet, about 30 miles west of downtown Houston on I-10. Most people who say they live in Katy do not live inside the city limits. They live in the wider Katy area, much of it unincorporated: neighborhoods along Mason Road and Fry Road, and master-planned communities such as Cinco Ranch on the Fort Bend County side.</p>
      <p>For a business, that means your customers are spread over a much bigger map than the word "Katy" suggests. A pool company, a mobile groomer or a tutoring service here might take a call from Old Katy, then one from south of the Westpark Tollway toward Fulshear, then one from out past Brookshire.</p>
      <p>Each of those callers found you the same way, on a phone, next to several other businesses. When the call rings out, they rarely wait for a call back.</p>`,
    },
    {
      h2: 'The Katy Freeway problem',
      html: `<p>Much of Katy's working day runs along two roads: the Katy Freeway, which is I-10, and the Grand Parkway, State Highway 99, which crosses it just east of the city. If your work takes you toward the Energy Corridor or inside Loop 610, you already know that the same trip is a different length at ten in the morning and at five in the afternoon.</p>
      <p>That matters for the phone in two ways. First, time in the truck is time you cannot answer safely. Second, an appointment taken without thinking about the drive can wreck the rest of the day.</p>
      <p>On <a href="/booked">Booked</a>, Flo allows for the drive between appointments when she offers a caller a time, and she works inside the service area you set. If you cover Katy, Fulshear and Cinco Ranch but not the Inner Loop, you tell her that once. A caller from outside is told politely that you do not serve their address, and the message still reaches you.</p>`,
    },
    {
      h2: 'New rooftops, new callers',
      html: `<p>The Katy area has been one of the faster-growing parts of the Houston region, and growth changes who is calling. A family that has just moved in has no regular barber, no lawn service and no one they already trust for the air conditioner. They are choosing for the first time, and the business that answers has the advantage.</p>
      <p>Weather adds its own surges. Hurricane season runs from June through November, the first hot week of summer fills the schedule of every cooling company on the west side, and people here still remember the pipes that burst in the February 2021 freeze. On days like those, more calls arrive than one person can pick up.</p>
      <p>Flo answers each of them as your business, from the facts you gave her: your hours, your services, your prices if you choose to share them, and the area you cover. When she is not sure, she takes a message instead of guessing.</p>`,
    },
    {
      h2: 'Keep the number on your yard signs',
      html: `<p>Katy numbers come from the same overlay as the rest of the Houston area: 281, 832, 713, 346 and the newer 621. Whichever one you have, you keep it. You forward your existing line to Flo, she texts you the steps for your phone company, and she places a test call so you know it works.</p>
      <p>You can forward every call, or only the calls you do not answer. Many owners start with missed calls only.</p>`,
    },
    {
      h2: 'Picking a plan for a Katy business',
      html: `<ul>
        <li><strong>You go to the customer.</strong> Pool care, pest control, appliance repair, mobile detailing, house cleaning. <a href="/booked">Booked</a> at ${price('book')} answers, books on your Google, Apple or Outlook calendar and texts the customer a confirmation and a reminder.</li>
        <li><strong>Customers come to you by appointment.</strong> A salon, a dance studio, a music school. Booked fits here too, without the drive-time part.</li>
        <li><strong>You need calls answered, but you set the times yourself.</strong> <a href="/answer">Flo Answer</a> at ${price('answer')} answers by voice, takes the message and texts you a recap with the recording.</li>
        <li><strong>You mostly answer, and want cover for the ones you miss.</strong> <a href="/never-miss">Never-Miss</a> at ${price('never_miss')} sends the missed caller a text within seconds and carries the conversation by text. There is no AI voice on the call.</li>
      </ul>
      <p>Sign-up is online, with no setup fee, month to month. The free trial on Flo Answer and Booked is described on the <a href="/pricing">pricing page</a>.</p>`,
    },
    {
      h2: 'Where Flosys is',
      html: `<p>We are not in Katy, and we will not pretend to be. Flosys is a Houston company with a Houston mailing address, about as far up the road as many of your customers. Everything is set up online, so the distance does not matter. Before you pay anything, the <a href="/demo">demo</a> lets you call Flo and hear her answer as your business.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thank you for calling Company ABC. This is Flo, and this call is recorded. What can I do for you?' },
      { who: 'Caller', text: 'Hi, our pool has turned green and we have family coming Saturday. Do you service Cinco Ranch?' },
      { who: 'Flo', text: 'We do. A green pool cleanup is something we handle. What is the street address?' },
      { who: 'Caller', text: 'We are just off the Grand Parkway, south of I-10.' },
      { who: 'Flo', text: 'Thank you. The technician is in Fulshear that morning, so the earliest I can offer is Wednesday at 1:30. Would that work?' },
      { who: 'Caller', text: 'Yes, Wednesday is fine.' },
      { who: 'Flo', text: 'Done. Wednesday at 1:30. You will get a text confirmation now and a reminder before the visit.' },
      { who: 'sys', text: 'Booked with drive time allowed · confirmation texted to the customer' },
    ],
  },
  faq: [
    { q: 'I am outside the Katy city limits. Does that matter?', a: 'No. Flo works on your phone number, not your address. You describe the area you serve in your own words, such as the neighborhoods or towns you cover, and she works from that.' },
    { q: 'Can Flo tell a caller that the Inner Loop is too far for us?', a: 'Yes. On Booked you set your service area. A caller outside it is told you do not serve that address, and you still receive the message in case you want to make an exception.' },
    { q: 'What happens to calls while I am driving on I-10?', a: 'If you forward missed calls to Flo, a call you do not pick up goes to her. Depending on your plan she texts the caller back, takes a message by voice, or books the appointment. You get a text with what happened.' },
    { q: 'How long does it take to set up?', a: 'You sign up online and your Flo is built the same day from your website and your answers. Forwarding your number takes a few minutes with the steps she texts you.' },
  ],
};
