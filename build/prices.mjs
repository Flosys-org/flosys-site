// THE ONE FILE WHERE THE SITE'S FALLBACK PRICES LIVE.
// The live source is HQ's public price list (GET https://hq.flosys.org/api/public/prices, field `self_serve`);
// assets/demo.js corrects every page from it. These values are what a page shows with no script, and what the
// JSON-LD carries. When the price sheet changes: edit here, run `node build/build.mjs`, commit both.
// Never put a usage allowance or an extra-usage rate here: they are shown at sign-up, not on the site.
export const SHEET_DATE = '2026-12-25';

export const PLANS = [
  {
    id: 'never_miss', slug: 'never-miss', label: 'Never-Miss', monthly: 79, setup: 0,
    free_days: 0, free_minutes: 0, free_line: null,
    one_line: 'Never-Miss texts back every missed call.',
    pill: 'Texts back',
    does: [
      'A caller you miss hears a short recorded line and gets a text from your business within seconds',
      'Flo carries the text conversation from what she knows about your business',
      'You get one summary of each conversation, by text',
      'Works on the number your customers already call',
    ],
  },
  {
    id: 'answer', slug: 'answer', label: 'Flo Answer', monthly: 149, setup: 0,
    free_days: 7, free_minutes: 60,
    free_line: 'Free trial: 7 days or 60 minutes of calls, whichever comes first.',
    one_line: 'Flo Answer answers every missed call and takes the message.',
    pill: 'Answers by voice',
    does: [
      'Flo answers by voice, every call or only the ones you miss. You choose.',
      'Answers questions from your own business facts: hours, services, prices, service area',
      'Takes the message: who called, what they need, how to reach them',
      'Texts you a recap of every call, with the recording',
    ],
  },
  {
    id: 'book', slug: 'booked', label: 'Booked', monthly: 399, setup: 0,
    free_days: 7, free_minutes: 150,
    free_line: 'Free trial: 7 days or 150 minutes of calls, whichever comes first.',
    one_line: 'Booked answers and books the job.',
    pill: 'Answers and books',
    does: [
      'Everything in Flo Answer',
      'Books appointments on the calendar you already use: Google, Apple or Outlook',
      'Texts your customers their confirmations and reminders',
      'Can transfer a caller to you',
      'Text Flo like an assistant to change your hours or prices, or to move an appointment',
    ],
  },
];

export const plan = (id) => PLANS.find((p) => p.id === id);
export const money = (n) => '$' + Number(n).toLocaleString('en-US');
export const SIGNUP = 'https://portal.flosys.org/start';
export const signupUrl = (id) => (id ? `${SIGNUP}?plan=${id}` : SIGNUP);
