export default {
  slug: 'ai-receptionist-for-auto-repair',
  kind: 'trade',
  plan: 'answer',
  updated: '2026-12-25',
  title: 'AI receptionist for auto repair shops | Flosys',
  description: 'Flo answers the shop phone while you are under a lift, takes the year, make, model and the problem, and texts you each message with the recording.',
  eyebrow: 'For auto repair shops',
  h1: 'An AI receptionist for auto repair shops',
  lede: 'The shop phone rings on the counter while everyone who could answer it is under a car. Flo picks up, gets the vehicle and the complaint, and leaves you a message you can price from.',
  sections: [
    {
      h2: 'Under a lift with oil on your hands',
      html: `<p>In a small shop the person who answers the phone is also the person doing the brake job. When it rings you have a choice between wiping your hands, walking to the counter and losing your place, or letting it go. Do the first one a dozen times a day and nothing gets finished. Do the second and you never learn who called.</p>
      <p>Shop owners will recognize the peaks. Monday morning, when every problem from the weekend arrives at once. The first hour of any day, with drop-offs at the counter and the phone going. Late afternoon, when customers call to ask whether the car is ready. The week before a holiday, when people want it checked before a long drive. The first cold morning, when batteries give up.</p>
      <p>A driver whose car is making a noise calls two or three shops. The one that takes their details gets the car.</p>`,
    },
    {
      h2: 'What comes through a shop phone in a day',
      html: `<ul>
        <li><strong>"My car is making a grinding noise."</strong> Flo asks the year, make and model, what the car is doing and when it started, and how to reach the caller. You get a message you can call back on with a rough idea already in mind.</li>
        <li><strong>"How much for front brakes?"</strong> If you gave her a range for common jobs, she gives it and says the final price depends on the vehicle and what you find. Otherwise she takes the vehicle details so you can quote it properly.</li>
        <li><strong>"Is my car ready?"</strong> She does not have your work orders, so she does not guess. She takes the name and vehicle and tells the caller you will let them know. That alone saves you a walk to the counter.</li>
        <li><strong>"Can I bring it in tomorrow?"</strong> On <a href="/answer">Flo Answer</a> she takes the request and you confirm the time. On <a href="/booked">Booked</a> she books a drop-off on your calendar and texts the customer a confirmation.</li>
        <li><strong>An oil change, an inspection, tires.</strong> She tells callers which of these you do, your hours and whether you take walk-ins, from the facts you gave her.</li>
        <li><strong>A breakdown or a tow.</strong> She tells the caller what you told her to say, such as whether you tow or who to call, and sends you the message as urgent.</li>
        <li><strong>A parts supplier or a warranty company.</strong> She writes down the part, the price they quoted and the callback number, so you are not phoning around to find out who rang.</li>
      </ul>`,
    },
    {
      h2: 'One car is worth more than one repair order',
      html: `<p>Shops live on repeat customers. Someone who brings you a brake job and is treated fairly brings the same car back for years, then the next car, then their kid's car. So the value of a first-time caller is not this repair order. It is every repair order after it.</p>
      <p>Work it out for your own shop. Look at your average repair order. Then look at how many times a regular customer visits in a year, and how many years they stay. Multiply those and you have what a new customer is worth, which is the number to hold against each unknown caller you missed last Monday.</p>
      <p>There is a calculator on the <a href="/missed-call-cost">missed call cost page</a>. For the average job, try it once with a single repair order and once with a year of visits, and compare.</p>`,
    },
    {
      h2: 'Which plan fits a repair shop',
      html: `<p>Most shops already keep their schedule in a shop management system or on a whiteboard, and bay time depends on parts and on what the last job turned into. For that reason we suggest <strong>Flo Answer</strong> for a typical shop. She answers every call or only the ones the counter misses, answers the routine questions, takes the message with the vehicle details, and texts you a recap with the recording. You keep control of the bays. She does not book or transfer on this plan.</p>
      <p><strong>Booked</strong> fits a shop that takes appointments on a Google, Apple or Outlook calendar, for example fixed drop-off slots or oil change times. She books them, texts the customer a confirmation and a reminder, and can transfer a caller to you. She books on that calendar only. She does not write into shop management software.</p>
      <p><strong><a href="/never-miss">Never-Miss</a></strong> covers the phone with a text: anyone you miss gets a message from the shop within seconds, and Flo answers by text.</p>
      <p>The <a href="/pricing">pricing page</a> has the details.</p>`,
    },
    {
      h2: 'What Flo cannot tell a driver',
      html: `<p>Flo does not diagnose a car from a description, and she does not tell anyone whether it is safe to drive. She does not look up repair status, parts availability or warranty coverage. She does not approve work on your behalf or take a card over the phone.</p>
      <p>She gives prices only as the ranges you set. A question she cannot answer from your facts is written down and sent to you, with the recording, and the caller is told someone from the shop will follow up.</p>`,
    },
    {
      h2: 'Putting her on the shop line',
      html: `<p>You sign up online and forward the shop number, either all calls or just the ones nobody picks up. Tell Flo your hours, the makes you work on and the ones you do not, whether you offer loaners or a shuttle, and what to say about towing. Callers are told the call is recorded.</p>
      <p>Use the <a href="/demo">demo</a> to call her as your shop before you decide. Auto repair is one kind of business Flo answers for; Flosys is open to any small business.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
      { who: 'Caller', text: 'My brakes are squealing and the pedal feels soft. Can you look at it this week?' },
      { who: 'Flo', text: 'We do brake work. I will take the details so the shop can call you with a time. What is the year, make and model?' },
      { who: 'Caller', text: 'A 2016 Honda Accord.' },
      { who: 'Flo', text: 'Thanks. How long has it been doing that, and what is your name?' },
      { who: 'Caller', text: 'About a week. It is Priya.' },
      { who: 'Flo', text: 'Thank you, Priya. Is this the best number to reach you, and is there a day that suits you?' },
      { who: 'Caller', text: 'This number. Wednesday or Thursday.' },
      { who: 'sys', text: 'Recap texted to the owner, with the recording: Priya, 2016 Honda Accord, brakes squealing and soft pedal for about a week. Wants to bring it in Wednesday or Thursday.' },
    ],
  },
  faq: [
    { q: 'Can Flo tell a customer whether their car is ready?', a: 'No. She does not see your work orders. She takes the customer\'s name and vehicle and lets you know they asked, so you can reply when you are at a stopping point.' },
    { q: 'Does Flo connect to my shop management software?', a: 'No. On Booked she books on a Google, Apple or Outlook calendar. If your shop schedule lives in other software, Flo Answer is the better fit: she takes the message and you put the car on the schedule.' },
    { q: 'Will she quote repair prices?', a: 'Only the ranges you gave her, for jobs like an oil change or a brake service, and she says the final price depends on the vehicle. She does not estimate a repair from a description.' },
    { q: 'Can the counter phone ring first, with Flo as backup?', a: 'Yes. You can have her answer only the calls nobody picks up, or every call. Many shops start with missed calls only.' },
    { q: 'What does she do when someone is broken down on the road?', a: 'She says what you told her to say about towing and takes the location and vehicle. The message goes to you marked urgent. She does not arrange a tow herself.' },
  ],
};
