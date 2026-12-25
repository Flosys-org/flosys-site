export default {
  slug: 'ai-receptionist-for-electricians',
  kind: 'trade',
  plan: 'answer',
  updated: '2026-12-25',
  title: 'AI receptionist for electricians | Flosys',
  description: 'Flo answers your electrical calls while you are in a panel, tells the service call from the remodel quote, and texts you each message with the recording.',
  eyebrow: 'For electricians',
  h1: 'An AI receptionist for electricians',
  lede: 'You do not take a call with your hands in a live panel. Flo picks up as your business, finds out what the caller needs, and sends you a clear message you can act on when the cover is back on.',
  sections: [
    {
      h2: 'A phone and a live panel do not mix',
      html: `<p>Electrical work is one of the few jobs where answering the phone is not just inconvenient but a bad idea. You are on a ladder pulling wire through a ceiling, in a crawl space, or working a panel with the main off and a homeowner waiting for the lights to come back. The phone buzzes in your pocket and stays there.</p>
      <p>Electricians tend to get calls in clusters: after a storm, on the first evenings of the year when everyone runs space heaters, in the weeks before the holidays when people want outlets and lighting done, and from general contractors early in the morning lining up the day.</p>
      <p>Many of those callers are comparing two or three electricians for the same job. The one who responds first usually gets the walk-through.</p>`,
    },
    {
      h2: 'Service calls, quotes and contractors: who is on the line',
      html: `<ul>
        <li><strong>Half the house has no power.</strong> Flo asks what went out, whether a breaker tripped and the address. She follows your instructions for urgent calls, takes the details and marks the message urgent.</li>
        <li><strong>A burning smell, sparks or a hot outlet.</strong> She says only what you told her to say in that case, for example to call the fire department if there is smoke, and gets the message to you at once. She does not tell a caller whether something is safe.</li>
        <li><strong>A panel upgrade, a car charger, a generator hookup.</strong> These are quotes. She collects the address, what the caller wants, the age of the home if they know it, and when they hope to have it done. You call back with enough to decide whether it needs a site visit.</li>
        <li><strong>"What do you charge to add an outlet?"</strong> If you gave her a range, she shares it and says the price depends on the wiring. With no range on file she says you will quote it.</li>
        <li><strong>A general contractor or a builder.</strong> She takes the job address, the phase they are at and the date they need you. Those calls are repeat work, and they get the same recap as a homeowner.</li>
        <li><strong>An inspector or the utility.</strong> She takes the message exactly, with the permit or job address if they give one.</li>
      </ul>`,
    },
    {
      h2: 'A missed quote call and a missed service call are different losses',
      html: `<p>For an electrician the sum has two parts, and it helps to do them separately. A missed service call is one visit, and you know what your typical service ticket is. A missed quote call might have been a panel upgrade or a whole-house rewire, and one of those can be worth many service tickets.</p>
      <p>Then there is the contractor who tried you once, got voicemail, and gave the next three houses to someone who picked up. That loss never shows in your call log at all.</p>
      <p>Go through last month's missed calls and sort them into those two piles as best you can. Put your own average against each. If you would rather not do it on paper, the <a href="/missed-call-cost">missed call guide</a> has a calculator that uses only the numbers you type in.</p>`,
    },
    {
      h2: 'Why most electricians start with Flo Answer',
      html: `<p>A lot of electrical work is quoted before it is scheduled, and you want to hear the job before you commit a day to it. <strong><a href="/answer">Flo Answer</a></strong> matches that. She answers every call, or only the ones you miss, answers the basics from your own facts, takes a full message and texts you a recap with the recording. You decide what gets a visit and when. She does not book and does not transfer on this plan.</p>
      <p><strong><a href="/booked">Booked</a></strong> makes sense if a good share of your work is standard service calls you are happy to have placed on your calendar without talking first. She books inside your service area, allows for drive time between addresses, and can transfer a caller to you.</p>
      <p><strong><a href="/never-miss">Never-Miss</a></strong> sends a text within seconds to anyone you miss and carries the conversation by text. It suits an electrician who answers most calls and wants the rest caught.</p>
      <p><a href="/pricing">Compare the three here</a>.</p>`,
    },
    {
      h2: 'Things Flo will not say to your callers',
      html: `<p>Flo does not diagnose electrical faults, tell anyone to reset, open or touch anything unless you gave her that exact instruction, or judge whether a home is safe. She does not interpret code, promise that a job will pass inspection, or price work you have not given her a range for.</p>
      <p>She also does not pretend. If the caller asks whether you are licensed for a kind of work and you have not told her, she takes the question and you answer it.</p>`,
    },
    {
      h2: 'Getting started',
      html: `<p>Sign-up is online. You keep your number and forward it to Flo, on every call or only when you do not answer. Give her your hours, the towns you work in, the work you take, and your instructions for urgent calls. Callers hear that the call is recorded.</p>
      <p>Try her on your own business with the <a href="/demo">demo</a> first. Flosys is built for small businesses of every kind, and an electrical shop is one example.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
      { who: 'Caller', text: 'We just bought an electric car and need a charger put in the garage.' },
      { who: 'Flo', text: 'We do install car chargers. I will take the details so the electrician can call you with a quote. Who am I speaking with?' },
      { who: 'Caller', text: 'Marcus.' },
      { who: 'Flo', text: 'Thanks, Marcus. What is the address, and do you know where your electrical panel is?' },
      { who: 'Caller', text: '15 Kestrel Drive. The panel is in the garage, on the same wall.' },
      { who: 'Flo', text: 'That helps. Is this the best number to reach you, and when would you like it done?' },
      { who: 'Caller', text: 'This number. In the next couple of weeks.' },
      { who: 'sys', text: 'Recap texted to the owner, with the recording: Marcus, 15 Kestrel Drive, wants a quote for a car charger. Panel is in the garage on the same wall. Wants it done within two weeks.' },
    ],
  },
  faq: [
    { q: 'Can Flo tell an emergency from a routine electrical call?', a: 'She goes by what you told her counts as urgent, such as no power, a burning smell or sparking. Those messages are marked urgent. Everything else is taken as a normal message.' },
    { q: 'Will she give callers advice about a tripped breaker?', a: 'No, unless you gave her a specific line to say. She does not walk callers through anything in a panel. She takes the details and gets them to you.' },
    { q: 'How much detail is in the message I get?', a: 'Who called, the address, what they need in their own words, how to reach them, and the recording of the call. If you want her to always ask something, like the age of the home, tell her and she will.' },
    { q: 'Can I have Flo answer only when I am on a job?', a: 'Yes. You choose whether she takes every call or only the calls you do not pick up. Your phone rings first and she answers the ones you miss.' },
  ],
};
