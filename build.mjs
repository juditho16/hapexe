// Builds the website: turns the content and templates in src/ into the HTML
// pages, sitemap.xml and robots.txt that sit in this folder and are published
// as they are. Run with `npm run build` (or `node build.mjs`).

import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from './src/site.mjs';
import { layout } from './src/layout.mjs';
import { home } from './src/pages/home.mjs';
import { servicesIndex, servicePages } from './src/pages/services.mjs';
import { industriesIndex, industryPages } from './src/pages/industries.mjs';
import { whyPage, howPage, comparePage, workPage } from './src/pages/why.mjs';
import { resourcesIndex, articlePages, faqPage, finderPage } from './src/pages/resources.mjs';
import { consultationPage, aboutPage, careersPage, contactPage } from './src/pages/company.mjs';
import { legalPages, notFoundPage } from './src/pages/legal.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const MANIFEST = join(ROOT, 'src', '.built-files.json');

const pages = [
  home,
  servicesIndex, ...servicePages,
  industriesIndex, ...industryPages,
  whyPage, howPage, comparePage, workPage,
  resourcesIndex, ...articlePages, faqPage, finderPage,
  consultationPage, aboutPage, careersPage, contactPage,
  ...legalPages,
  notFoundPage,
];

const year = new Date().getFullYear();
const today = new Date().toISOString().slice(0, 10);
const written = [];

function write(file, content) {
  const target = join(ROOT, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
  written.push(file);
}

const seen = new Set();
for (const page of pages) {
  const file = page.file || `${page.path}index.html`;
  if (seen.has(file)) throw new Error(`Two pages write to ${file}`);
  seen.add(file);
  write(file, layout(page, { year }));
}

const indexed = pages.filter((p) => !p.noindex);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    indexed.map((p) => `  <url><loc>${site.url}/${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    `\n</urlset>\n`
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

// Remove pages written by an earlier build that no longer exist (for example
// after a service or guide is renamed), then any folders left empty.
const previous = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : [];
for (const file of previous.filter((f) => !written.includes(f))) {
  rmSync(join(ROOT, file), { force: true });
  let folder = dirname(join(ROOT, file));
  while (folder !== ROOT && existsSync(folder) && readdirSync(folder).length === 0) {
    rmSync(folder, { recursive: true });
    folder = dirname(folder);
  }
}
writeFileSync(MANIFEST, JSON.stringify(written, null, 2) + '\n');

// Every internal link must point at a page that exists.
const paths = new Set(pages.map((p) => p.path));
let broken = 0;
for (const page of pages) {
  const html = readFileSync(join(ROOT, page.file || `${page.path}index.html`), 'utf8');
  const base = new URL(page.path, 'https://site.invalid/');
  for (const [, href] of html.matchAll(/<(?:a|form)\b[^>]*?\s(?:href|action)="([^"#?]*)[^"]*"/g)) {
    if (!href || /^(mailto:|tel:|https?:)/.test(href)) continue;
    const target = new URL(href, base).pathname.slice(1);
    if (!paths.has(target)) {
      console.error(`Broken link on /${page.path}: ${href}`);
      broken++;
    }
  }
}
if (broken) process.exit(1);

console.log(`Built ${pages.length} pages, sitemap.xml and robots.txt`);
