// The worked example for the article format (see build/README.md).
export default {
  slug: 'missed-call-cost',
  kind: 'guide',
  plan: 'never_miss',
  updated: '2026-12-25',
  title: 'What a missed call costs a small business | Flosys',
  description: 'Work out what missed calls cost your business with your own numbers: calls missed, new customers among them, your win rate and your average job value.',
  eyebrow: 'Guide',
  h1: 'What a missed call costs a small business',
  lede: 'There is no honest single figure for every business. There is a simple sum you can do with your own numbers, and it takes about five minutes.',
  scripts: ['/assets/calc.js'],
  sections: [
    {
      h2: 'The sum',
      html: `<p>A missed call costs you money only when three things are true: the caller was someone who wanted to buy, you would have won the work if you had answered, and they did not come back later. So the sum has four parts, and you already know most of them.</p>
      <p class="formula"><span>missed calls a week</span> × <span>share that were new customers</span> × <span>share you would have won</span> × <span>your average job value</span></p>
      <p>The answer is what the missed calls cost you in a week, before anything you get back by returning calls. Multiply by 52 and divide by 12 for a month.</p>
      <p>Nothing in that sum is an industry average. A hair salon, a law office and a plumber will get very different answers, and so will two plumbers. Use your own numbers.</p>`,
    },
    {
      h2: 'Do it with your numbers',
      html: `<div class="panel glass calc" data-calc>
        <div class="calc-grid">
          <label>Calls you miss in a week<input type="number" inputmode="decimal" min="0" step="1" name="missed" placeholder="calls"></label>
          <label>Of those, how many in 10 were new customers?<input type="number" inputmode="decimal" min="0" max="10" step="0.5" name="fresh" placeholder="out of 10"></label>
          <label>Of new customers who reach you, how many in 10 do you win?<input type="number" inputmode="decimal" min="0" max="10" step="0.5" name="won" placeholder="out of 10"></label>
          <label>Your average job or sale, in dollars<input type="number" inputmode="decimal" min="0" step="1" name="value" placeholder="$"></label>
        </div>
        <div class="calc-out" aria-live="polite">
          <p class="calc-empty">Fill in the four boxes to see your figure.</p>
          <dl class="calc-result" hidden>
            <div><dt>A week</dt><dd data-out="week"></dd></div>
            <div><dt>A month</dt><dd data-out="month"></dd></div>
            <div><dt>A year</dt><dd data-out="year"></dd></div>
          </dl>
          <p class="calc-note" hidden>That is <strong data-out="jobs"></strong> lost in a typical month. It is an estimate from your own inputs, not a promise of what any tool will win back.</p>
        </div>
        <noscript><p class="muted">The calculator needs JavaScript. The sum above works on paper too.</p></noscript>
      </div>
      <p>Nothing you type here is sent anywhere. The sum runs in your browser.</p>`,
    },
    {
      h2: 'Where to find each number',
      html: `<ul>
        <li><strong>Calls you miss.</strong> Your phone's recent calls list marks missed calls. Count one ordinary week. If your business line is with a phone company that has an online account, its call log shows the same thing. Count the calls that came in while you were closed as well: they are missed calls too.</li>
        <li><strong>How many were new customers.</strong> Go down that week's missed calls and mark the numbers you do not recognise and that are not obviously someone selling to you. You will not be exact. A rough count is enough.</li>
        <li><strong>How many you win.</strong> Think of the last ten new people who did reach you and asked about work. How many became jobs? That is your number out of ten.</li>
        <li><strong>Average job value.</strong> Add up your last ten or twenty invoices and divide. If a customer usually comes back, the first job understates what they are worth, so treat your answer as the low end.</li>
      </ul>`,
    },
    {
      h2: 'Why a missed caller often does not leave a voicemail',
      html: `<p>Think about what you do when you need something and the first place you call does not pick up. Most of us hang up and try the next result. Leaving a voicemail means waiting for a call back at a time we cannot predict, and the next business may simply answer.</p>
      <p>That is the part of the sum owners tend to underestimate. You see the missed calls that turned into voicemails, because those are the ones you returned. You do not see the caller who hung up after four rings and booked someone else, because nothing is left behind except a number in your call log.</p>
      <p>We are not going to put a percentage on that. It depends on what you sell, how urgent it is and how many alternatives your caller has. If you want to know for your own business, call back last week's missed numbers that left no message and ask. It is an uncomfortable half hour and the most useful research you can do.</p>`,
    },
    {
      h2: 'What the sum leaves out',
      html: `<ul>
        <li><strong>Repeat business.</strong> A new customer you lose is also every later job from that customer.</li>
        <li><strong>Your own time.</strong> Returning calls, and reaching voicemail in turn, takes time out of paid work.</li>
        <li><strong>The calls you do get back.</strong> Some missed callers wait for you. If you reliably return calls within the hour and most people pick up, your real loss is lower than the sum says. Be honest in both directions.</li>
      </ul>`,
    },
    {
      h2: 'What Flo does about it, plan by plan',
      html: `<p>Flo is an AI receptionist for small businesses, and there are three plans because there are three sensible answers to a missed call.</p>
      <ul>
        <li><strong><a href="/never-miss">Never-Miss</a></strong> texts back every call you miss. The caller hears a short recorded line and gets a text from your business within seconds, Flo carries the text conversation from what she knows about your business, and you get one summary. There is no AI voice on the call.</li>
        <li><strong><a href="/answer">Flo Answer</a></strong> picks up by voice, on every call or only the ones you miss. She answers questions from your own business facts, takes the message, and texts you a recap with the recording.</li>
        <li><strong><a href="/booked">Booked</a></strong> does everything in Flo Answer and also books the job on the calendar you already use, then texts your customer the confirmation and a reminder.</li>
      </ul>
      <p>Which one fits depends on your sum. If the figure above is small, a text back may be all you need. If each job is worth a lot and callers will not wait, having the call answered, or booked on the spot, is the better fit. You can <a href="/pricing">compare the three</a>, and you can test Flo on your own business with the demo on this page before you decide.</p>`,
    },
    {
      h2: 'What no tool will fix',
      html: `<p>A text back or an answered call keeps the conversation alive. It does not do the work, it does not make a poor fit into a good customer, and it cannot win back a caller who needed someone in the next ten minutes when nobody was free. Use the sum to decide whether the problem is big enough to be worth solving, and judge any tool, ours included, by what it changes in your own numbers after a month.</p>`,
    },
  ],
  sample: {
    kind: 'text',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Hi, this is Flo with Company ABC. Sorry we missed your call. What can we help with? Reply STOP to opt out.' },
      { who: 'Caller', text: 'Hi, do you do weekend appointments?' },
      { who: 'Flo', text: 'We are open Saturday from 9 to 2. What do you need done? I will pass it to the owner so they can set a time with you.' },
      { who: 'Caller', text: 'A quote for a fence repair. Saturday morning would be great.' },
      { who: 'Flo', text: 'Got it: a fence repair quote, Saturday morning preferred. The owner will get back to you at this number.' },
      { who: 'sys', text: 'One summary texted to the owner' },
    ],
  },
  faq: [
    { q: 'How do I count my missed calls?', a: 'Open the recent calls list on the phone your business line rings, and count the missed calls for one ordinary week, including the ones that came in while you were closed. Your phone company\'s online account usually shows the same log.' },
    { q: 'Is there an average cost of a missed call?', a: 'Not one that would mean anything for your business. The cost depends on how many of your missed callers were new customers, how many you would have won and what a job is worth to you. That is why this page gives you the sum rather than a figure.' },
    { q: 'Is a text back as good as answering the call?', a: 'Answering is better when you can. A text within seconds is the next best thing, because the caller has a reason to wait for you instead of trying the next business. That is the difference between Never-Miss, which texts back, and Flo Answer and Booked, which answer by voice.' },
    { q: 'Do I have to change my phone number to use Flo?', a: 'No. You keep the number your customers already call and forward it to Flo. She texts you the steps for your phone company and runs a test call.' },
  ],
};
