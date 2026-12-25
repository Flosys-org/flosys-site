import { plan, money } from '../lib.mjs';
const price = (id) => `<span data-pf="${id}.monthly">${money(plan(id).monthly)}</span> a month`;

export default {
  slug: 'flosys-vs-voicemail',
  kind: 'compare',
  plan: 'never_miss',
  updated: '2026-12-25',
  title: 'Voicemail vs a text back vs an AI that answers | Flosys',
  description: 'An honest comparison of voicemail, a missed-call text back and an AI receptionist: what the caller gets, what you get, and when voicemail is fine.',
  eyebrow: 'Comparison',
  h1: 'Voicemail vs a missed-call text back vs an AI that answers',
  lede: 'Voicemail is free and it works for some businesses. Here is how to tell whether yours is one of them, and what the two alternatives actually change.',
  sections: [
    {
      h2: 'What the caller experiences',
      html: `<p>Start from the caller's side, because that is where the decision is made.</p>
      <ul>
        <li><strong>Voicemail.</strong> The phone rings several times. A greeting plays. The caller is asked to speak after the tone, with no idea when anyone will hear it. Some do. Many callers hang up rather than leave a message, especially when they are calling a business for the first time and have other names on the screen.</li>
        <li><strong>A missed-call text back.</strong> The phone rings, a short recorded line says the business will text, and a text arrives within seconds. The caller can reply when it suits them, in a few words, without waiting on hold. They now have a thread with your business on their phone.</li>
        <li><strong>An AI that answers.</strong> The call is picked up. The caller says what they need out loud and gets an answer: your hours, whether you do that kind of work, a time on your calendar if you allow booking. It feels like reaching a front desk.</li>
      </ul>
      <p>None of these is a person who knows the caller by name. But the second and third give the caller something immediately, and the first asks them to wait.</p>`,
    },
    {
      h2: 'What you get as the owner',
      html: `<ul>
        <li><strong>Voicemail</strong> gives you a recording to listen to, if one was left. You find out what the caller wanted by playing it, often more than once to catch the number. Callers who hung up leave only a line in your call log.</li>
        <li><strong>A text back</strong> gives you a written conversation and, with Flo, one summary of it: who it was, what they asked, what they were told. Nothing to transcribe.</li>
        <li><strong>An AI that answers</strong> gives you a recap of every call by text, with the recording, and on a booking plan an appointment already on your calendar.</li>
      </ul>`,
    },
    {
      h2: 'Side by side',
      html: `<div class="panel glass compare-wrap">
        <table class="compare">
          <thead><tr><th scope="col"><span class="sr">What happens</span></th><th scope="col">Voicemail</th><th scope="col">Text back</th><th scope="col">AI answers</th></tr></thead>
          <tbody>
            <tr><th scope="row">Caller gets a reply</th><td>When you call back</td><td>Within seconds, by text</td><td>At once, by voice</td></tr>
            <tr><th scope="row">Caller has to</th><td>Leave a message and wait</td><td>Reply to a text</td><td>Say what they need</td></tr>
            <tr><th scope="row">Can answer a question</th><td>No</td><td>Yes, from your facts</td><td>Yes, from your facts</td></tr>
            <tr><th scope="row">Can book an appointment</th><td>No</td><td>No</td><td>On a booking plan</td></tr>
            <tr><th scope="row">What you receive</th><td>A recording, if left</td><td>One written summary</td><td>A recap and the recording</td></tr>
            <tr><th scope="row">Callers who never speak</th><td>Lost unless you call back</td><td>Still get the text</td><td>Not applicable: the call is answered</td></tr>
            <tr><th scope="row">Cost</th><td>Included with your phone</td><td>A monthly fee</td><td>A higher monthly fee</td></tr>
          </tbody>
        </table>
      </div>
      <p>The last row is the honest one. Voicemail costs nothing. The other two only make sense if the callers you are losing are worth more than the fee. Our <a href="/missed-call-cost">missed call cost</a> page helps you work that out with your own numbers.</p>`,
    },
    {
      h2: 'When plain voicemail is still fine',
      html: `<p>You may not need anything else if one of these describes you.</p>
      <ul>
        <li><strong>It is a personal line.</strong> Friends and family will leave a message or text you themselves.</li>
        <li><strong>Your callers already know you.</strong> A bookkeeper with twenty long-standing clients, or a wholesaler whose customers have an account, will get the voicemail. Those callers are not shopping.</li>
        <li><strong>Your callers always leave messages.</strong> Check before you assume. Compare last week's missed calls with last week's voicemails. If nearly every missed call has a message beside it, voicemail is doing its job.</li>
        <li><strong>You call back quickly and reliably.</strong> If you return every missed call within a few minutes during the day, the gap a tool would fill is small.</li>
      </ul>
      <p>If instead your call log shows a column of missed numbers with no messages, those are the callers voicemail is not catching.</p>`,
    },
    {
      h2: 'What neither alternative does',
      html: `<p>A text back does not speak. A caller who cannot or will not text, or who is calling from a landline, gets less from it. An AI receptionist does speak, but it answers from what you have written down about your business. Give it thin facts and it will take a lot of messages. When Flo is unsure, on a bad line or an unusual question, she takes a message instead of guessing. That is deliberate, and it means some calls still end with you calling back.</p>
      <p>Neither one does the work, and neither one replaces a quick, friendly call back from the owner when a customer wants that.</p>`,
    },
    {
      h2: 'The three Flosys plans, as answers to voicemail',
      html: `<p>Flo is the AI receptionist from Flosys. Each plan is a step up from the beep.</p>
      <ul>
        <li><strong><a href="/never-miss">Never-Miss</a>, ${price('never_miss')}.</strong> Replaces the beep with a text. The caller you missed hears a short recorded line and gets a text within seconds. Flo carries the text conversation and you get one summary. No AI voice on the call, no calendar.</li>
        <li><strong><a href="/answer">Flo Answer</a>, ${price('answer')}.</strong> Replaces the beep with an answer. Flo picks up by voice, on every call or only the ones you miss, answers from your business facts, takes the message and texts you a recap with the recording.</li>
        <li><strong><a href="/booked">Booked</a>, ${price('book')}.</strong> Replaces the beep with an appointment. Everything in Flo Answer, plus booking on your Google, Apple or Outlook calendar, with confirmation and reminder texts to the customer.</li>
      </ul>
      <p>All three work on the number you already have, by call forwarding. There is no setup fee when you sign up online, it is month to month, and Flo Answer and Booked start with a free trial: see <a href="/pricing">pricing</a>. If you are not sure the problem is real for you, do the voicemail check above first. If you want to see the difference, the <a href="/demo">demo</a> lets you call Flo as your own business and hang up to get the text.</p>`,
    },
  ],
  sample: {
    kind: 'text',
    business: 'Company ABC',
    lines: [
      { who: 'sys', text: 'Missed call · the caller did not leave a voicemail' },
      { who: 'Flo', text: 'Hi, this is Flo with Company ABC. Sorry we missed your call. What can we help with? Reply STOP to opt out.' },
      { who: 'Caller', text: 'Was calling to ask if you do gift cards' },
      { who: 'Flo', text: 'Yes, we sell gift cards in any amount at the front counter. We are open today until 6.' },
      { who: 'Caller', text: 'Great, I will come by after work' },
      { who: 'Flo', text: 'See you then. If anything changes you can text this number.' },
      { who: 'sys', text: 'One summary texted to the owner' },
    ],
  },
  faq: [
    { q: 'Do callers really not leave voicemails?', a: 'Many do not, in most owners\' experience, especially first-time callers who have other businesses to try. We do not quote a percentage because it varies by business. Compare your own missed calls with your own voicemails for one week and you will know.' },
    { q: 'Can I keep my voicemail and add Flo?', a: 'Flo works by call forwarding, so a call you forward goes to her instead of to voicemail. If you forward only missed calls, you still answer when you can, and Flo takes the calls that would have gone to voicemail.' },
    { q: 'Is a text back annoying to callers?', a: 'It is one text, sent because they called you, and it tells them how to opt out. Most callers find it more convenient than leaving a message. If a caller replies STOP, the texts stop.' },
    { q: 'What if a caller wants to leave a voice message anyway?', a: 'On Flo Answer and Booked the caller simply tells Flo, and she takes the message and sends it to you with the recording. That is a voicemail you can read.' },
  ],
};
