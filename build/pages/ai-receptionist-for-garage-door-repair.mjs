export default {
  slug: 'ai-receptionist-for-garage-door-repair',
  kind: 'trade',
  plan: 'book',
  updated: '2026-12-25',
  title: 'AI receptionist for garage door repair | Flosys',
  description: 'A car trapped behind a broken spring will not wait for a callback. Flo answers your garage door calls and books the repair visit while you work.',
  eyebrow: 'For garage door repair',
  h1: 'An AI receptionist for garage door repair',
  lede: 'Your callers are standing in a garage with a door that will not open and somewhere to be. Flo answers on the first try, gets the door and the address, and on Booked gives them a time.',
  sections: [
    {
      h2: 'Halfway up a ladder with a spring under tension',
      html: `<p>Winding a torsion spring is not a job you pause. Both hands are on the bars, the spring is loaded, and a phone ringing in your pocket is a distraction you ignore on purpose. The same goes for the stretch when a door is off its tracks and you are holding its weight.</p>
      <p>Garage door calls bunch up at the start of the day, when people go to leave for work and the door does not move, and again in the early evening when they get home and it will not close. Cold mornings are hard on springs and openers, so the first cold week tends to be a busy one.</p>
      <p>Almost every one of these callers has the same thought: whoever can come today. If your line rings out, they are dialing the next company before your voicemail greeting ends.</p>`,
    },
    {
      h2: 'Broken springs, dead openers and doors off the track',
      html: `<ul>
        <li><strong>"There was a loud bang and now the door will not lift."</strong> A broken spring. Flo asks whether a car is stuck inside, whether it is a single or a double door, and the address. On <a href="/booked">Booked</a> she offers your next open visit and books it. She tells the caller only what you told her to say about not forcing the door.</li>
        <li><strong>The opener hums but nothing moves.</strong> She notes the brand if they can read it and whether the door works by hand, then books or takes the message.</li>
        <li><strong>The door is crooked or off its track.</strong> She takes the details and treats it as you instructed. Many owners mark this one urgent because the door can fall.</li>
        <li><strong>The door will not close and the house is open.</strong> Same handling: your instructions, an urgent message, and on Booked a transfer to your cell if you have transfers on.</li>
        <li><strong>A new door or a new opener.</strong> A quote. She gathers the door size as the caller knows it, what they have now and what they are after, and passes it to you. If you gave her price ranges for common doors she shares them as ranges.</li>
        <li><strong>A lost remote or a keypad to program.</strong> Small, but a customer. She books it or takes it down.</li>
        <li><strong>A builder or a property manager.</strong> Message taken with the site address and the number of doors.</li>
      </ul>`,
    },
    {
      h2: 'Same-day work means a missed call is usually a lost job',
      html: `<p>In a business where people wait a week for an appointment, a missed call can be returned. In garage door repair the caller needs someone today, so the job tends to go to the first company that answers. That changes the sum. For you, the share of missed callers who come back later is probably small, and you can check it by calling a few back.</p>
      <p>Put your own figures in. What is a spring replacement worth to you? An opener install? A new door? Say a third of your missed calls last week were spring jobs: multiply those out at your price and you have one line of the answer. Add the customer who would have called you again when the opener went, and the one who would have bought a door.</p>
      <p>The <a href="/missed-call-cost">missed call cost guide</a> has a calculator if you want the weekly, monthly and yearly figure from your own inputs.</p>`,
    },
    {
      h2: 'The plan that suits a repair van',
      html: `<p><strong>Booked</strong> is the natural fit, because the product you sell is a visit and the caller wants one confirmed before they hang up. Flo books on the calendar you already use, leaves time to drive from one garage to the next, and does not book addresses outside the area you set. The customer gets a confirmation text and a reminder. If a job overruns, you can text Flo to move the next appointment.</p>
      <p><strong><a href="/answer">Flo Answer</a></strong> gives every caller a voice and gives you a recap with the recording, and you ring back with a time. That works when you would rather set the route yourself, though a caller in a hurry may not wait for the callback.</p>
      <p><strong><a href="/never-miss">Never-Miss</a></strong> is the lightest option: a text to each missed caller within seconds, a text conversation with Flo, and a summary for you. No voice, no calendar.</p>
      <p>Prices and free trial terms are on the <a href="/pricing">pricing page</a> and on the card below.</p>`,
    },
    {
      h2: 'What stays with the technician',
      html: `<p>Flo does not tell anyone how to release, lift or repair a door, and she does not judge whether a door is safe to use. She does not identify parts or promise that a visit will fix the problem. She will not quote a price you did not give her, and she does not take payment or dispatch anyone.</p>
      <p>When a caller asks for something outside what she knows about your business, she says she will pass it on, and does.</p>`,
    },
    {
      h2: 'Turning it on',
      html: `<p>Sign up online, forward the number that is on your van, and give Flo your hours, your service area and how to treat a stuck car or an open house. Every call is recorded, with notice to the caller, and the recording comes with your recap.</p>
      <p>Before you commit, run the <a href="/demo">demo</a> and call her as your own company. Flosys is for small businesses in general; garage door repair just happens to be a clear case of calls that cannot wait.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
      { who: 'Caller', text: 'My garage door made a huge bang and now it will not open. My car is inside.' },
      { who: 'Flo', text: 'That sounds like it needs a technician. Is it a single door or a double, and what is the address?' },
      { who: 'Caller', text: 'A double. 73 Quarry Road.' },
      { who: 'Flo', text: 'We cover that address. The first opening I have is today at 1:30. Does that work?' },
      { who: 'Caller', text: 'Yes, please.' },
      { who: 'Flo', text: 'You are set for today at 1:30. I will text the confirmation to the number you are calling from. Is that okay?' },
      { who: 'Caller', text: 'That is fine.' },
      { who: 'sys', text: 'Booked on the calendar. Text to the customer: Company ABC: you\'re booked for today at 1:30 PM at 73 Quarry Road.' },
    ],
  },
  faq: [
    { q: 'Can Flo book a same-day garage door repair?', a: 'On Booked, yes, when your calendar has an opening that day and the address is inside your service area. She offers the open times, books the one the caller picks and texts them the confirmation.' },
    { q: 'What does she tell a caller whose car is trapped?', a: 'What you told her to say. She does not explain how to lift or release the door herself. She takes the details, books the visit or marks the message urgent, and can transfer to you on Booked if you turned transfers on.' },
    { q: 'Does Flo know my spring and opener prices?', a: 'She knows the price ranges you gave her and shares them as ranges. For anything you did not give her, she tells the caller the technician will confirm the price.' },
    { q: 'What if the caller is outside the area I cover?', a: 'On Booked she only books addresses inside the service area you set. An address outside it is not put on your calendar. She takes the details so you can decide.' },
  ],
};
