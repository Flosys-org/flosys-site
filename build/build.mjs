#!/usr/bin/env node
// flosys.org generator. Plain node, no dependencies.
//   node build/build.mjs          writes every generated file into the repo root
//   node build/build.mjs --check  writes nothing; fails (exit 1) when a committed file is stale
// GitHub Pages serves the committed output: there is no CI build. Edit build/, run this, commit both.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { shell, footer, urlOf, SITE, legalPage, legalBodyOf } from './lib.mjs';
import { articlePage, guidesHub, guidesBlock, validateArticle } from './article.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const CHECK = process.argv.includes('--check');

// Hand-kept legal pages: only their footer is stamped (between the two markers). Their SMS sections are
// carrier-registered wording and are never touched by this script.
const LEGAL = ['terms.html', 'privacy.html', 'refund.html'];
const F_OPEN = '<!-- build:footer -->', F_CLOSE = '<!-- /build:footer -->';
// Written by the app repo (hq-app/scripts/site-legal-pages.mjs): their legal text is never written or edited here.
// Only this site's shell (head, header, footer, scripts) is re-stamped around that text, so they follow the site's look.
const FOREIGN = ['policies.html', 'client-agreement.html'];

const load = async (dir) => {
  const out = [];
  for (const f of readdirSync(join(HERE, dir)).filter((n) => n.endsWith('.mjs')).sort()) {
    const mod = await import(pathToFileURL(join(HERE, dir, f)).href);
    const v = mod.default;
    if (!v) throw new Error(`${dir}/${f}: needs a default export`);
    for (const one of Array.isArray(v) ? v : [v]) out.push({ ...one, _file: `${dir}/${f}` });
  }
  return out;
};

const articles = (await load('pages')).sort((a, b) => a.slug.localeCompare(b.slug));
articles.forEach((a) => validateArticle(a, a._file));
const core = await load('content');
const pages = [...core, guidesHub(articles), ...articles.map((a) => articlePage(a, articles))];

// ---- checks every page must pass ----
const seen = new Map(), titles = new Map();
for (const p of pages) {
  if (seen.has(p.slug)) throw new Error(`two pages share the slug "${p.slug}"`);
  seen.set(p.slug, p);
  if (FOREIGN.includes(`${p.slug}.html`) || LEGAL.includes(`${p.slug}.html`)) throw new Error(`"${p.slug}" is a hand-kept or app-generated page`);
  if (p.index === false) continue;
  if (!p.title || p.title.length > 60) throw new Error(`${p.slug}: title must be 1 to 60 characters (${(p.title || '').length})`);
  if (!p.description || p.description.length > 155) throw new Error(`${p.slug}: description must be 1 to 155 characters (${(p.description || '').length})`);
  if (titles.has(p.title)) throw new Error(`${p.slug} and ${titles.get(p.title)} share a title`);
  titles.set(p.title, p.slug);
}

const ctx = { guidesBlock: guidesBlock(articles) };
const out = new Map();
for (const p of pages) out.set(`${p.slug}.html`, p.raw || shell(p, p.body(ctx)));

for (const f of LEGAL) {
  const src = readFileSync(join(ROOT, f), 'utf8');
  const a = src.indexOf(F_OPEN), b = src.indexOf(F_CLOSE);
  if (a < 0 || b < a) throw new Error(`${f}: footer markers not found`);
  out.set(f, src.slice(0, a + F_OPEN.length) + '\n' + footer() + '\n' + src.slice(b));
}

for (const f of FOREIGN) {
  const body = legalBodyOf(readFileSync(join(ROOT, f), 'utf8'));
  if (body == null) throw new Error(`${f}: legal:body markers not found. Write it again from the app repo: node hq-app/scripts/site-legal-pages.mjs <this checkout>`);
  out.set(f, legalPage(f.replace(/\.html$/, ''), body));
}

const inMap = pages.filter((p) => p.index !== false && p.sitemap !== false).sort((a, b) => (a.slug === 'index' ? -1 : b.slug === 'index' ? 1 : a.slug.localeCompare(b.slug)));
out.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${inMap.map((p) => `  <url><loc>${urlOf(p.slug)}</loc><lastmod>${p.updated}</lastmod></url>`).join('\n')}
</urlset>
`);
out.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

let stale = 0;
for (const [name, text] of out) {
  const file = join(ROOT, name);
  const had = existsSync(file) ? readFileSync(file, 'utf8') : null;
  if (had === text) continue;
  stale++;
  if (CHECK) console.error(`stale: ${name}`);
  else { writeFileSync(file, text); console.log(`wrote ${name}`); }
}
if (CHECK && stale) { console.error(`\n${stale} file(s) are stale. Run: node build/build.mjs`); process.exit(1); }
console.log(CHECK ? `ok: ${out.size} generated files are up to date` : `${out.size} files generated, ${stale} changed`);
