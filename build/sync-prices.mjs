// THE WEBSITE'S NUMBERS FOLLOW THE PRICE SHEET (27 Dec 2026).
//   node build/sync-prices.mjs            reads HQ's public price list and rewrites build/prices.json when a number moved
//   node build/sync-prices.mjs --check    writes nothing; exit 1 when build/prices.json is behind the price sheet
// Run every hour by .github/workflows/prices.yml, which then rebuilds the pages, runs the tests and commits.
// Only NUMBERS come from the sheet (monthly price, setup fee, free trial days and minutes, and the free-trial sentence
// HQ writes from them). The words on the pages stay in build/prices.mjs and build/content. A plan that is closed for
// online sign-up is not in the list: its last numbers are kept (the page hides a closed plan when it opens).
// An answer that cannot be trusted (no answer, no plan, a price that is not a positive number) changes nothing.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const SOURCE = 'https://hq.flosys.org/api/public/prices';
const FILE = fileURLToPath(new URL('./prices.json', import.meta.url));
const n = (v) => (v == null || v === '' ? 0 : Number(v));

/** PURE. The stored numbers with the list's numbers laid over them. Throws on a list that cannot be trusted. */
export function merge(stored, list) {
  if (!list || list.ok !== true || !Array.isArray(list.self_serve)) throw new Error('the price list did not answer in the shape expected');
  const plans = JSON.parse(JSON.stringify(stored.plans ?? {}));
  const moved = [];
  for (const p of list.self_serve) {
    if (!p || !(p.id in plans)) continue;                       // a plan this site has no page for
    const next = { monthly: n(p.monthly), setup: n(p.setup), free_days: n(p.free_days), free_minutes: n(p.free_minutes), free_line: n(p.free_days) > 0 && p.free_line ? String(p.free_line) : null };
    if (!Number.isFinite(next.monthly) || next.monthly <= 0 || next.monthly > 100000) throw new Error(`${p.id}: ${p.monthly} is not a price`);
    for (const k of ['setup', 'free_days', 'free_minutes']) if (!Number.isFinite(next[k]) || next[k] < 0) throw new Error(`${p.id}: ${k} is not a number`);
    for (const k of Object.keys(next)) if (plans[p.id][k] !== next[k]) moved.push(`${p.id} ${k}: ${plans[p.id][k]} -> ${next[k]}`);
    plans[p.id] = next;
  }
  return { plans, moved };
}

async function main() {
  const check = process.argv.includes('--check');
  const stored = JSON.parse(readFileSync(FILE, 'utf8'));
  let list;
  try {
    const r = await fetch(SOURCE, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    list = await r.json();
  } catch (e) {
    console.log(`price list not read (${e.message}); build/prices.json is left as it is`);
    process.exit(check ? 1 : 0);
  }
  const { plans, moved } = merge(stored, list);
  if (!moved.length) { console.log('build/prices.json matches the price sheet'); return; }
  console.log(moved.join('\n'));
  if (check) { console.log('build/prices.json is behind the price sheet'); process.exit(1); }
  writeFileSync(FILE, JSON.stringify({ source: SOURCE, synced_at: new Date().toISOString(), plans }, null, 2) + '\n');
  console.log('wrote build/prices.json — now run: node build/build.mjs');
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main().catch((e) => { console.error(`sync-prices: ${e.message}`); process.exit(1); });
