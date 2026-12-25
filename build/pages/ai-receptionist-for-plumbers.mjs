export default {
  slug: 'ai-receptionist-for-plumbers',
  kind: 'trade',
  plan: 'book',
  updated: '2026-12-25',
  title: 'AI receptionist for plumbers: calls answered | Flosys',
  description: 'Flo answers your plumbing calls while you are under a sink, takes the details of a leak or a clog, and can book the visit on your calendar.',
  eyebrow: 'For plumbers',
  h1: 'An AI receptionist for plumbers',
  lede: 'You cannot pick up with both hands on a wrench and water on the floor. Flo answers as your plumbing business, gets the details, and on Booked puts the visit on your calendar.',
  sections: [
    {
      h2: 'Why the phone rings when you are under a sink',
      html: `<p>Plumbing calls do not arrive on a schedule. Someone finds water under the kitchen cabinet before work, a water heater quits on a cold morning, a toilet backs up the evening before guests arrive. The caller wants a person now, and you are usually on your back in a crawl space, soldering, or driving between jobs with wet hands.</p>
      <p>Most plumbers know the pattern: early mornings, the hour after people get home, weekends, and the first hard cold snap of the year, when pipes that were fine all summer are not. Those are also the hours you are least able to stop and talk.</p>
      <p>A caller with water on the floor rarely leaves a voicemail and waits. They go down the list. That is the call Flo is for.</p>`,
    },
    {
      h2: 'The calls a plumbing business gets, and what Flo does with each',
      html: `<ul>
        <li><strong>An active leak or a burst pipe.</strong> Flo follows the instructions you gave her for urgent calls. She takes the address, what is leaking and a number to reach the caller, and sends you the message marked urgent. On <a href="/booked">Booked</a>, if you turned transfers on, she can put the caller through to your cell. She says only what you told her to say about shutting off water. She does not improvise advice.</li>
        <li><strong>No hot water.</strong> She asks whether the heater is gas or electric and how old it is if the caller knows, then takes the message or, on Booked, offers the open times on your calendar.</li>
        <li><strong>A clogged drain or a running toilet.</strong> Routine work. On Booked she books the visit and texts the customer the confirmation. On <a href="/answer">Flo Answer</a> she takes the message and you call back to set the time.</li>
        <li><strong>"How much to replace a water heater?"</strong> If you gave her a price range, she gives that range and says the final price depends on what you find. If you did not, she says you will quote it and takes the details. She never makes up a number.</li>
        <li><strong>A repipe or a remodel quote.</strong> She collects the address, the size of the job as the caller describes it and when they want it done, and passes it to you. Estimating is yours.</li>
        <li><strong>A landlord or a property manager.</strong> She takes the unit address, the tenant's contact and who is approving the work, so you are not chasing three people for one job.</li>
        <li><strong>A supplier or an inspector.</strong> She takes the message and you get it in the same recap as everything else.</li>
      </ul>`,
    },
    {
      h2: 'What one unanswered leak call is worth to you',
      html: `<p>Do the arithmetic with your own tickets. A drain call is one invoice. A water heater replacement is a much larger one. A repipe is larger again. Then there is the customer who calls you for the next ten years and gives your number to the neighbors, and the property manager who sends you every unit in the building once you have turned up on time twice.</p>
      <p>So the question is not what an average missed call costs. It is which of your missed calls were emergencies from people you had never worked for, because those are the ones that go to the next plumber and stay there. Count last week's missed calls, mark the numbers you did not recognize, and put your own job values against them. The <a href="/missed-call-cost">missed call calculator</a> does the sum for you.</p>`,
    },
    {
      h2: 'One truck or five: which plan fits a plumbing business',
      html: `<p><strong>Booked</strong> is the usual fit, because plumbing is appointments at other people's addresses. Flo books on the calendar you already use, allows for the drive between jobs, and only books inside the service area you set. An address across the county line does not land on your Tuesday: she takes the details for you to decide. You can also text Flo to move an appointment when a job runs long.</p>
      <p><strong>Flo Answer</strong> fits if you want to decide the order of every job yourself. Each caller reaches a voice, you get a recap with the recording, and you do the scheduling.</p>
      <p><strong><a href="/never-miss">Never-Miss</a></strong> fits the one-truck plumber who answers their own phone and only wants the missed ones caught. The caller gets a text from your business within seconds and Flo carries the conversation by text. There is no voice on that plan.</p>
      <p>Flo Answer and Booked both have a free trial, and the length is on the plan card below. <a href="/pricing">Pricing</a> has the three side by side.</p>`,
    },
    {
      h2: 'Where Flo stops',
      html: `<p>Flo does not diagnose a plumbing problem over the phone, tell a caller a repair is safe to leave, or send a crew. She does not quote beyond the ranges you gave her, and she does not take payment. If a caller asks something she does not know about your business, she says so and takes it as a message.</p>
      <p>Callers are told the call is recorded, and you get the recording with every recap, so you can hear exactly what was said before you call back.</p>`,
    },
    {
      h2: 'Setting it up between jobs',
      html: `<p>You sign up online and forward your existing business number to Flo, so customers keep dialing the number on your truck. You tell her your hours, your service area, the work you take and the work you do not, and what to do with an urgent call. You can try her as your own business first with the <a href="/demo">demo</a> on this page.</p>
      <p>Flosys serves any small business, not only plumbers. This page is simply how it works for one.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
      { who: 'Caller', text: 'My kitchen sink is backed up and the disposal is just humming.' },
      { who: 'Flo', text: 'I can get a plumber out for that. What is the address?' },
      { who: 'Caller', text: '412 Birch Lane.' },
      { who: 'Flo', text: 'That is inside our service area. What day works best for you?' },
      { who: 'Caller', text: 'Tomorrow if you can.' },
      { who: 'Flo', text: 'Tomorrow I have 11 in the morning or 2 in the afternoon. Which do you prefer?' },
      { who: 'Caller', text: '11.' },
      { who: 'sys', text: 'Booked on the calendar. Text to the customer: Company ABC: you\'re booked for tomorrow at 11:00 AM at 412 Birch Lane.' },
    ],
  },
  faq: [
    { q: 'What happens when someone calls my plumbing line at 2 in the morning?', a: 'Flo answers the same way she does at noon. She follows what you told her about after-hours calls: take the details and mark the message urgent, book the first opening the next day, or, on Booked with transfers turned on, put the caller through to your cell.' },
    { q: 'Will Flo tell a caller how to shut off their water?', a: 'Only if you told her what to say. She repeats your instruction and nothing more. She does not give her own advice about a leak, gas or anything else that could cause harm.' },
    { q: 'Can she quote a price for a water heater or a drain cleaning?', a: 'She gives the price ranges you entered, and says the final price depends on the job. If you gave her no range for that work, she says you will quote it and takes the caller\'s details.' },
    { q: 'I already use scheduling software for my plumbing jobs. Does Flo work with it?', a: 'Booked books on a Google, Apple or Outlook calendar. If your job software shows one of those calendars, the booking appears there. If it does not, Flo Answer is the simpler fit: she takes the message and you enter the job yourself.' },
    { q: 'Do I need a new number on my trucks and invoices?', a: 'No. You forward the number you already advertise to Flo. Customers keep calling the number they have.' },
  ],
};
