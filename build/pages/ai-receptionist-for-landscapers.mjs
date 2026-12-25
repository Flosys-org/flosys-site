export default {
  slug: 'ai-receptionist-for-landscapers',
  kind: 'trade',
  plan: 'never_miss',
  updated: '2026-12-25',
  title: 'AI receptionist for landscapers and lawn care | Flosys',
  description: 'You cannot hear a phone over a mower. Flo texts back every caller you miss as your landscaping business and sends you one summary of what they want.',
  eyebrow: 'For landscapers',
  h1: 'An AI receptionist for landscapers and lawn care',
  lede: 'Most of your day is spent next to an engine with ear protection on. Flo makes sure the person who called about a quote hears from your business within seconds, by text, while you finish the yard.',
  sections: [
    {
      h2: 'Ear protection on, mower running',
      html: `<p>A landscaper misses calls for a simple reason: you cannot hear them. Between the mower, the trimmer and the blower, the phone could ring all morning in the truck cab and you would find out at lunch. Even when you feel it buzz, your gloves are full of mulch.</p>
      <p>The calls come in waves that follow the season. The first warm weekend of spring, when everyone looks at their yard for the first time in months. The weeks when leaves come down. A dry spell that kills a lawn, or a storm that drops limbs. In colder places, the first snow, if you plow.</p>
      <p>Those are exactly the weeks you are working sunrise to dark, so the busiest phone and the busiest crew land on the same days.</p>`,
    },
    {
      h2: 'Quotes, weekly customers and "can you come Saturday"',
      html: `<ul>
        <li><strong>A new customer wanting weekly mowing.</strong> Flo asks for the address and what they want done, tells them the services you offer and the areas you cover, and passes it on for a quote. If you gave her a range for a standard lot, she shares it as a range.</li>
        <li><strong>A one-off cleanup or a mulch job.</strong> She gets the size of the job in the caller's words and when they would like it done.</li>
        <li><strong>A design or an install.</strong> Patios, beds, sod, irrigation. She notes what they have in mind and that it will need a visit, which you arrange.</li>
        <li><strong>An existing customer.</strong> "Skip us this week", "the gate will be locked", "you missed the back strip." She takes it down so it reaches you before the crew pulls up, not after.</li>
        <li><strong>A storm cleanup.</strong> A limb on a fence or across a driveway. She follows your instructions for urgent jobs and flags the message.</li>
        <li><strong>A homeowners association or a commercial property.</strong> She takes the property, the contact and what they want bid. Those are the contracts that fill a route.</li>
      </ul>
      <p>On <a href="/never-miss">Never-Miss</a> all of this happens by text. On <a href="/answer">Flo Answer</a> and <a href="/booked">Booked</a> she does it by voice.</p>`,
    },
    {
      h2: 'A weekly customer is a season of invoices',
      html: `<p>The mistake in valuing a landscaping call is pricing it as one mow. A new weekly customer is every visit from now until the grass stops growing, and with luck the cleanup in fall and the same again next year. An install job is a single large invoice. A commercial contract is a fixed line in your month.</p>
      <p>Try it with your own numbers. Say you charge $X a visit and a customer stays for a full season: multiply your visit price by the visits in your season, and that is what one new weekly customer is worth before any extras. Now look at how many unknown numbers you missed in your busiest spring week.</p>
      <p>If you want it added up for you, use the calculator in our <a href="/missed-call-cost">guide to what a missed call costs</a>. Enter the season value rather than the single visit as your average job.</p>`,
    },
    {
      h2: 'Why a text back is often enough for lawn and landscape work',
      html: `<p>Landscaping calls are rarely emergencies. The caller wants a quote this week, not a truck this hour, and most are happy to text. That is why <strong>Never-Miss</strong> is where many landscapers start. Your phone rings as it does now. If you do not pick up, the caller hears a short recorded line and gets a text from your business within seconds. Flo answers their questions by text from what you have told her, and you get one summary. There is no AI voice on the call and no calendar.</p>
      <p><strong>Flo Answer</strong> is the step up when you want callers to reach a voice. She answers, takes the message and texts you a recap with the recording. Useful if many of your customers are older homeowners who would rather talk than text.</p>
      <p><strong>Booked</strong> fits a company that sells scheduled visits, such as estimates or consultations at fixed times. She books them on your calendar inside your service area, with drive time between properties, and texts the customer a confirmation and a reminder.</p>
      <p><a href="/pricing">Pricing</a> lists the three together.</p>`,
    },
    {
      h2: 'What Flo will not do for a landscaping business',
      html: `<p>Flo does not price a yard she cannot see. She shares only the ranges you gave her. She does not promise a day for the crew, change your route, or tell a caller what is wrong with their lawn or tree. She does not take payment or collect card numbers.</p>
      <p>She is honest about what she is. The first text names your business and says it is Flo, and the caller can reply STOP at any time. A caller whose phone cannot receive a text is asked to leave a message instead, and you get it.</p>`,
    },
    {
      h2: 'A job for a rain day',
      html: `<p>Setup is a good rain-day job. Sign up online, keep the number that is on your trailer, and tell Flo your services, your service area, the months you work and anything you do not do. Then go back to work.</p>
      <p>The <a href="/demo">demo</a> on this page shows you the text your callers would get, as your own business. Flosys works for any small business that misses calls, and landscaping is one of the clearest examples.</p>`,
    },
  ],
  sample: {
    kind: 'text',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Hi, this is Flo with Company ABC. Sorry we missed your call. What can we help with? Reply STOP to opt out.' },
      { who: 'Caller', text: 'Hi. Looking for someone to mow weekly and do a spring cleanup. Do you come out to Westfield?' },
      { who: 'Flo', text: 'Yes, Westfield is in our service area. We do weekly mowing and spring cleanups. What is the address, so the owner can quote it?' },
      { who: 'Caller', text: '31 Linden Way. The back yard is pretty overgrown.' },
      { who: 'Flo', text: 'Thanks. When would you like the cleanup done, and is this the best number for the quote?' },
      { who: 'Caller', text: 'In the next two weeks. Yes, text or call this number.' },
      { who: 'Flo', text: 'Got it. The owner will get back to you with a quote for weekly mowing and a spring cleanup at 31 Linden Way.' },
      { who: 'sys', text: 'One summary texted to the owner' },
    ],
  },
  faq: [
    { q: 'Do my callers know they are texting with Flo and not with me?', a: 'Yes. The first text says it is Flo with your business name. She answers from what you told her about your services and area, and passes everything else to you.' },
    { q: 'Can Flo quote a lawn by text?', a: 'She can share a price range you gave her, for example for a standard lot. She does not set a price for a specific yard. She collects the address and the work wanted so you can quote it.' },
    { q: 'What happens in winter when I am not mowing?', a: 'Tell Flo your season and what you offer in the off months, such as snow clearing or nothing at all. She tells callers what you told her, and takes requests for spring.' },
    { q: 'I mostly get texts already. Why would I need this?', a: 'The texts you get are from people who chose to text. Never-Miss covers the ones who called, got no answer and would otherwise try another company. They get a text from your business before they have dialed the next one.' },
    { q: 'Does the number on my trailer and yard signs stay the same?', a: 'Yes. Callers dial the same number as before. You set up forwarding once and Flo texts you the steps for your phone company.' },
  ],
};
