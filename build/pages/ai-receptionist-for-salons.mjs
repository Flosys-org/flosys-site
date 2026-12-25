export default {
  slug: 'ai-receptionist-for-salons',
  kind: 'trade',
  plan: 'answer',
  updated: '2026-12-25',
  title: 'AI receptionist for salons and barbershops | Flosys',
  description: 'Flo answers the salon phone while your hands are in a client\'s hair, tells callers your hours and services, and texts you who wants an appointment.',
  eyebrow: 'For salons and barbershops',
  h1: 'An AI receptionist for salons and barbershops',
  lede: 'You cannot put down the scissors in the middle of a cut, and the client in your chair should not have to listen to you take a booking. Flo answers the phone so you can stay with the person in front of you.',
  sections: [
    {
      h2: 'Hands in a client\'s hair, phone ringing at the front',
      html: `<p>A salon or a barbershop is a room full of people whose hands are busy. Color is processing on a timer, a fade is half done, someone is at the shampoo bowl. When the phone rings at the front desk, answering it means leaving a client mid-service with foils in, and every stylist in the room waits to see who gives in.</p>
      <p>The ringing is worst when the chairs are fullest. Saturday mornings. The lunch hour. Late afternoon as people leave work and remember they need a cut before the weekend. The weeks before proms, weddings, the winter holidays and the start of school.</p>
      <p>Someone calling for an appointment has usually already decided to book today. If nobody answers, they open a booking app or call the shop down the street.</p>`,
    },
    {
      h2: 'New clients, regulars, walk-ins and running late',
      html: `<ul>
        <li><strong>A new client asking for an appointment.</strong> Flo asks what service they want, who they would like to see if they have a preference, and the days that suit them. On <a href="/answer">Flo Answer</a> she takes that as a message and you confirm the time from your book.</li>
        <li><strong>A regular rebooking.</strong> Same handling, with their usual stylist or barber noted, so the right person calls or texts them back.</li>
        <li><strong>"Do you take walk-ins?"</strong> She answers from what you told her: yes, no, or only on certain days.</li>
        <li><strong>"How much is a cut and color?"</strong> She gives the prices or ranges on your list. For anything that depends on hair length or a consultation, she says so and takes their details.</li>
        <li><strong>"I am running ten minutes late" or "I need to cancel."</strong> She takes the name and the appointment time and you get the message right away, which is the difference between an empty chair and one you can fill.</li>
        <li><strong>Hours, parking, which services you offer.</strong> Answered on the spot. These are the calls that pull you from the chair for nothing.</li>
        <li><strong>A product rep or the landlord.</strong> Message taken.</li>
      </ul>`,
    },
    {
      h2: 'A standing appointment every six weeks',
      html: `<p>The value of a new salon client is not the first visit. A client who likes their cut comes back on a rhythm, every few weeks for a barber, every six or eight for color, and often for years. They buy product. They send their friends and book their wedding party with you.</p>
      <p>Do the multiplication for your own chair. Say your average ticket is $X and a regular comes eight times a year: eight times your ticket is one year of that client, before tips, retail or referrals. Then ask how many of last Saturday's unanswered calls were people who had never been in.</p>
      <p>If you would like the weekly and yearly totals, the calculator in our <a href="/missed-call-cost">missed call guide</a> uses whatever figures you give it. Put a year of visits in as the job value, not a single cut.</p>`,
    },
    {
      h2: 'Flo and the booking app you already use',
      html: `<p>This is the part to read carefully. Flo books on the calendar you connect, which means a Google, Apple or Outlook calendar. She does not book into salon booking apps. If your shop runs on its own booking system, with a column for each stylist, do not expect Flo to write appointments into it.</p>
      <p>For that reason <strong>Flo Answer</strong> is our suggestion for most salons and barbershops. She answers every call or only the missed ones, deals with the questions that do not need you, and takes appointment requests as messages. You get a text recap with the recording and place the client in your own book between services.</p>
      <p><strong><a href="/never-miss">Never-Miss</a></strong> may fit even better if your clients prefer texting. A missed caller gets a text from your shop within seconds, Flo answers by text from your prices and hours, and you get one summary. There is no voice on the call.</p>
      <p><strong><a href="/booked">Booked</a></strong> is a real option for a solo stylist or a one-chair barber who keeps appointments on a single Google, Apple or Outlook calendar. Then she books the client, texts the confirmation and sends a reminder before the appointment.</p>
      <p>All three are on the <a href="/pricing">pricing page</a>.</p>`,
    },
    {
      h2: 'What Flo leaves to the stylist',
      html: `<p>Flo does not recommend a color, judge what a correction will take, or give advice about hair or skin. She does not quote beyond your price list. She does not take deposits, sell gift cards or handle card details.</p>
      <p>She does not know your clients' history or which stylist is free unless that is on the calendar she books from. When she is not sure, she takes the message. Calls are recorded and callers are told.</p>`,
    },
    {
      h2: 'Starting on a quiet Tuesday',
      html: `<p>Sign up online and forward the shop number to Flo. Give her your hours, your service list with prices, your walk-in policy, your cancellation policy and the names of the people who work there. Clients keep calling the number on your window.</p>
      <p>You can hear her answer as your shop with the <a href="/demo">demo</a> on this page. Flosys is not only for salons. It serves any small business that would rather not let the phone ring out.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
      { who: 'Caller', text: 'Hi, I would like to book a cut and highlights. Do you have anything Friday?' },
      { who: 'Flo', text: 'I can take your request and the salon will confirm a time with you. Is there a stylist you would like to see?' },
      { who: 'Caller', text: 'I have not been in before, so anyone.' },
      { who: 'Flo', text: 'Welcome. The price for highlights depends on your hair, so the stylist will confirm it with you. What time on Friday suits you, and may I have your name?' },
      { who: 'Caller', text: 'After 2. It is Elena.' },
      { who: 'Flo', text: 'Thank you, Elena. Is this the best number to confirm your appointment?' },
      { who: 'Caller', text: 'Yes.' },
      { who: 'sys', text: 'Recap texted to the owner, with the recording: Elena, new client, wants a cut and highlights Friday after 2, no stylist preference. Confirm at this number.' },
    ],
  },
  faq: [
    { q: 'Does Flo book into my salon booking software?', a: 'No. On Booked she books on a Google, Apple or Outlook calendar. If your appointments live in a salon booking app, use Flo Answer or Never-Miss: she takes the request and you place it in your own book.' },
    { q: 'Can she book with a specific stylist or barber?', a: 'She asks who the client wants and puts it in the message. Booking each person\'s own column is something you do in your system. A solo stylist with one calendar can have Flo book directly on Booked.' },
    { q: 'How does Flo handle price questions for color?', a: 'She reads from the price list you gave her and gives ranges where you gave ranges. If the price depends on length or a consultation, she says that and takes the client\'s details.' },
    { q: 'What happens when a client calls to cancel?', a: 'She takes their name and appointment time and you get the message straight away, so you can offer the slot to someone else. She does not remove appointments from a booking app.' },
    { q: 'Will she answer when the shop is closed?', a: 'Yes. On Flo Answer she picks up outside your hours, tells callers when you are open and takes appointment requests, so Monday starts with a list instead of a voicemail box.' },
  ],
};
