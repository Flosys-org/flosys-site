export default {
  slug: 'ai-receptionist-for-hvac',
  kind: 'trade',
  plan: 'book',
  updated: '2026-12-25',
  title: 'AI receptionist for HVAC companies | Flosys',
  description: 'When the first heat wave fills your line, Flo answers every HVAC call, sorts no-cool from tune-up, and books service visits on your calendar.',
  eyebrow: 'For heating and cooling',
  h1: 'An AI receptionist for HVAC companies',
  lede: 'Heating and cooling is a business of two rushes a year and a steady trickle in between. Flo answers through both, so a no-cool call in July does not ring out while you are in an attic.',
  sections: [
    {
      h2: 'Two weeks a year the phone cannot be answered by one person',
      html: `<p>Every HVAC owner knows the two days: the first really hot afternoon of the year and the first morning it freezes. Systems that sat idle for months get switched on across the whole town at once, and the ones that fail all call in the same few hours.</p>
      <p>On those days you are in an attic with a meter in your hand, or on a roof with a condenser open, and your phone is in the truck. The rest of the year is quieter, but the calls still come while you are charging a system or carrying a furnace down basement stairs.</p>
      <p>The trouble with the rush is that it is also when a new customer is easiest to win and easiest to lose. They are hot, they are calling whoever picks up, and the company that answers gets the visit.</p>`,
    },
    {
      h2: 'No cool, no heat, tune-ups and quotes: how Flo sorts them',
      html: `<ul>
        <li><strong>No cooling or no heat.</strong> Flo asks what the system is doing, whether the thermostat is on, and the address. On <a href="/booked">Booked</a> she offers the next open service visit and books it. If you told her that a home with an infant or an elderly person without heat is urgent, she treats it the way you said: marks the message urgent, or transfers to you when you have transfers on.</li>
        <li><strong>A seasonal tune-up.</strong> The easy one. She books it and texts the customer a confirmation, then a reminder before the visit, which matters for appointments made weeks ahead.</li>
        <li><strong>A maintenance plan member.</strong> She takes their name and address and books the visit. If you told her members go first, say so in her instructions and she will tell the caller you will confirm a priority time.</li>
        <li><strong>"What does a new system cost?"</strong> She gives the range you gave her, if you gave one, and explains that a replacement needs a visit to size the home. Then she books the estimate. She does not guess at tonnage or price.</li>
        <li><strong>A smell of gas or a carbon monoxide alarm.</strong> She says exactly what you instructed her to say for that call and nothing else, and sends you the message as urgent.</li>
        <li><strong>A builder, a property manager or a parts house.</strong> She takes the message with the job address and who to call back.</li>
      </ul>`,
    },
    {
      h2: 'The value of a caller is not the service fee',
      html: `<p>A no-cool call looks like one diagnostic fee. Work it through with your own figures and it is more than that. Some of those visits turn into a repair. Some turn into a replacement quote. A share of the people you help in July sign up for your maintenance plan and are still paying it years later, and they call you, not a stranger, when the system finally needs replacing.</p>
      <p>So when you count what an unanswered call costs, use the value of a customer, not the value of a visit. Take the calls you missed in your last busy week, mark the ones from numbers you did not know, and multiply by what a new customer is worth to you over a few years. The <a href="/missed-call-cost">calculator</a> on our missed call guide runs the numbers in your browser.</p>`,
    },
    {
      h2: 'Choosing a plan for a heating and cooling company',
      html: `<p><strong>Booked</strong> suits most HVAC companies because the work is scheduled visits to homes. Flo books on your Google, Apple or Outlook calendar, leaves room for the drive from one house to the next, and keeps bookings inside the service area you set. During a rush you can text her to change your hours or move an appointment, and the calendar follows.</p>
      <p><strong><a href="/answer">Flo Answer</a></strong> is the better choice if a dispatcher or you decide every visit. She answers, takes the details and texts you the recap with the recording. You place the job.</p>
      <p><strong><a href="/never-miss">Never-Miss</a></strong> is for the owner who mostly answers and wants a text sent to anyone who does not get through. It has no voice and no calendar.</p>
      <p>The two voice plans come with a free trial. See <a href="/pricing">pricing</a> for the current terms.</p>`,
    },
    {
      h2: 'What Flo leaves to a technician',
      html: `<p>Flo does not troubleshoot equipment, read error codes, tell anyone whether a system is safe to run, or dispatch a technician. She will not promise an arrival window you did not give her. She does not sell a system or take a deposit.</p>
      <p>If a caller asks about a brand, a warranty or a rebate you have not told her about, she takes the question as a message. Every call is recorded, the caller is told, and you get the recording.</p>`,
    },
    {
      h2: 'Before the next heat wave',
      html: `<p>Set her up in a quiet week. Sign up online, forward your business line, and tell her your hours, your area, what you service and how you want an urgent call handled. Your customers keep the number that is on the sticker on their furnace.</p>
      <p>You can hear her answer as your company in a couple of minutes with the <a href="/demo">demo</a>. Flo works for any small business; heating and cooling is one of many.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
      { who: 'Caller', text: 'Our air conditioner is running but the house keeps getting warmer.' },
      { who: 'Flo', text: 'Sorry to hear that. Is air coming out of the vents, and is the thermostat set to cool?' },
      { who: 'Caller', text: 'Air is coming out, it is just not cold.' },
      { who: 'Flo', text: 'Thanks. What is the address, so I can check when a technician can be there?' },
      { who: 'Caller', text: '88 Orchard Court.' },
      { who: 'Flo', text: 'I have today at 4 or tomorrow at 9. Which works?' },
      { who: 'Caller', text: 'Today at 4, please.' },
      { who: 'sys', text: 'Booked on the calendar. Text to the customer: Company ABC: you\'re booked for today at 4:00 PM at 88 Orchard Court.' },
    ],
  },
  faq: [
    { q: 'Can Flo keep up when everyone calls on the first hot day?', a: 'She answers each call as it comes instead of sending callers to voicemail, and books or takes a message on each one. How much calling is included in your plan is shown before you sign up.' },
    { q: 'How does Flo handle a gas smell or a carbon monoxide alarm?', a: 'She says what you told her to say for that situation, word for word, and sends you the message marked urgent. She does not add safety advice of her own.' },
    { q: 'Does she know which callers are on my maintenance plan?', a: 'She does not look up your customer list. She asks the caller, notes that they said they are a member, and books or passes the message so you can confirm.' },
    { q: 'Can she book tune-ups weeks in advance?', a: 'Yes, on Booked. She books any open time on your calendar, texts the customer a confirmation, and texts a reminder before the visit.' },
    { q: 'What if a job runs long and I cannot make the next visit?', a: 'On Booked you can text Flo to move an appointment, the same way you would text an assistant. On Flo Answer you make the change yourself.' },
  ],
};
