// Small HTML helpers and the building blocks shared by several pages.

import { readFileSync } from 'node:fs';
import { site } from './site.mjs';

const images = JSON.parse(readFileSync(new URL('./images.json', import.meta.url), 'utf8'));

export const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const stripTags = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export const icon = (name, cls = '') =>
  `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

/** Responsive photo. `eager` is for the one image visible when the page opens. */
export function photo(root, name, alt, { sizes = '(min-width: 900px) 50vw, 100vw', eager = false, cls = '' } = {}) {
  const m = images[name];
  if (!m) throw new Error(`Unknown photo "${name}". Add it to src/images and run tools/optimize-images.py.`);
  const base = `${root}assets/img/${name}`;
  return (
    `<img${cls ? ` class="${cls}"` : ''} src="${base}-800.webp" srcset="${base}-800.webp ${m.w800}w, ${base}.webp ${m.w}w" ` +
    `sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}" ` +
    (eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"') +
    ' />'
  );
}

export const arrowLink = (href, label, cls = '') =>
  `<a class="arrow-link${cls ? ' ' + cls : ''}" href="${href}">${label}${icon('arrow')}</a>`;

export const consultButton = (root, { label = 'Book a free consultation', cls = 'btn--gold', query = '' } = {}) =>
  `<a class="btn ${cls}" href="${root}consultation/${query}">${label}</a>`;

export function breadcrumb(root, trail) {
  const items = [{ label: 'Home', path: '' }, ...trail];
  return (
    '<nav class="crumbs" aria-label="Breadcrumb"><ol>' +
    items
      .map((item, i) =>
        i === items.length - 1
          ? `<li aria-current="page">${item.label}</li>`
          : `<li><a href="${root + item.path || './'}">${item.label}</a></li>`
      )
      .join('') +
    '</ol></nav>'
  );
}

/** Top section of an inner page: breadcrumb, heading, intro, buttons and an optional photo. */
export function pageHero(root, { trail, title, intro, image, alt = '', actions = '', compact = false }) {
  const media = image
    ? `<div class="page-hero__media frame">${photo(root, image, alt, { eager: true })}</div>`
    : '';
  return `
<section class="page-hero${image ? '' : ' page-hero--plain'}${compact ? ' page-hero--compact' : ''}">
  <div class="container page-hero__grid">
    <div class="page-hero__copy">
      ${breadcrumb(root, trail)}
      <h1>${title}</h1>
      ${intro ? `<p class="lead">${intro}</p>` : ''}
      ${actions ? `<div class="actions">${actions}</div>` : ''}
    </div>
    ${media}
  </div>
</section>`;
}

export const sectionHead = ({ title, text = '', link = '', center = false, level = 2 }) => `
<div class="head${center ? ' head--center' : ''}${link ? ' head--split' : ''}">
  <div>
    <h${level}>${title}</h${level}>
    ${text ? `<p>${text}</p>` : ''}
  </div>
  ${link}
</div>`;

export const checkList = (items, cls = '') =>
  `<ul class="checks${cls ? ' ' + cls : ''}">${items.map((item) => `<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul>`;

export const stepList = (steps) =>
  `<ol class="steps">${steps
    .map(
      (step, i) =>
        `<li class="step"><span class="step__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${step.title}</h3><p>${step.text}</p></li>`
    )
    .join('')}</ol>`;

export const faqList = (root, items) =>
  `<div class="faq">${items
    .map(
      (item) =>
        `<details class="faq__item"><summary>${item.q}<span class="faq__mark" aria-hidden="true"></span></summary><div class="faq__a"><p>${item.a.replaceAll('{root}', root)}</p></div></details>`
    )
    .join('')}</div>`;

/** Closing call to action used at the bottom of most pages. */
export function ctaBand(root, { title = 'Tell us what you need. The consultation is free.', text, image = 'meet-consult', alt = 'Two people talking across a table with a laptop and notebook', query = '' } = {}) {
  return `
<section class="section section--tight-top">
  <div class="container">
    <div class="cta">
      <div class="cta__copy">
        <h2>${title}</h2>
        <p>${text || `Book a 30-minute call about the services you are interested in. We reply within ${site.replyTime} with a time to talk.`}</p>
        <div class="actions">
          ${consultButton(root, { query })}
          <a class="btn btn--on-dark" href="${root}services/">See all services</a>
        </div>
        <ul class="cta__facts">
          <li>${icon('check')}Free of charge</li>
          <li>${icon('check')}No obligation</li>
          <li>${icon('check')}A written proposal afterwards</li>
        </ul>
      </div>
      <div class="cta__media">${photo(root, image, alt, { sizes: '(min-width: 900px) 40vw, 100vw' })}</div>
    </div>
  </div>
</section>`;
}

export const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: stripTags(item.a.replaceAll('{root}', '')) },
  })),
});

export const breadcrumbSchema = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'Home', path: '' }, ...trail].map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: stripTags(item.label),
    item: `${site.url}/${item.path}`,
  })),
});

export const formatDate = (iso) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
