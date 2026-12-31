// THE SITE'S PLANS: THE WORDS LIVE HERE, THE NUMBERS COME FROM THE PRICE SHEET.
// The source of every number is HQ's price sheet, through its public price list
// (GET https://hq.flosys.org/api/public/prices, field `self_serve`). Two things keep the site on it:
//   1. assets/demo.js corrects every page from that list the moment it opens;
//   2. build/sync-prices.mjs copies the list's numbers into build/prices.json every hour
//      (.github/workflows/prices.yml), rebuilds the pages and commits, so the page with no script, and the JSON-LD
//      search engines read, follow too.
// NEVER type a price, a setup fee or a free-trial length in this file or in a page: they are laid over the plans
// below from build/prices.json. Never put a usage allowance or an extra-usage rate here: they are shown at sign-up.
import { readFileSync } from 'node:fs';
const SHEET = JSON.parse(readFileSync(new URL('./prices.json', import.meta.url), 'utf8'));
export const SHEET_DATE = String(SHEET.synced_at).slice(0, 10);

const WORDS = [
  {
    id: 'never_miss', slug: 'never-miss', label: 'Never-Miss',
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
    id: 'answer', slug: 'answer', label: 'Flo Answer',
    one_line: 'Flo Answer answers every missed call and takes the message.',
    pill: 'Answers by voice',
    does: [
      'Flo answers by voice, every call or only the ones you miss. You choose.',
      'Answers questions from your own business facts: hours, services, prices, service area',
      'Takes the message: who called, what they need, how to reach them',
      'Texts back a caller who hangs up and carries on by text',
      'Texts you a recap of every call, with the recording',
    ],
  },
  {
    id: 'book', slug: 'booked', label: 'Booked',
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

export const PLANS = WORDS.map((p) => {
  const n = SHEET.plans[p.id];
  if (!n || !(Number(n.monthly) > 0)) throw new Error(`build/prices.json has no price for ${p.id}: run node build/sync-prices.mjs`);
  return { ...p, monthly: n.monthly, setup: n.setup ?? 0, free_days: n.free_days ?? 0, free_minutes: n.free_minutes ?? 0, free_line: n.free_line ?? null };
});

export const plan = (id) => PLANS.find((p) => p.id === id);
export const money = (n) => '$' + Number(n).toLocaleString('en-US');
export const SIGNUP = 'https://portal.flosys.org/start';
export const signupUrl = (id) => (id ? `${SIGNUP}?plan=${id}` : SIGNUP);
