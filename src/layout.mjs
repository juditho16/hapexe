// The page shell: <head>, header with menus, footer. Every page goes through layout().

import { site, serviceTiers, whyLinks, resourceLinks, companyLinks, legalLinks } from './site.mjs';
import { services } from './content/services.mjs';
import { industries } from './content/industries.mjs';
import { articles } from './content/articles.mjs';
import { esc, icon, photo, jsonLd } from './lib.mjs';

const stroke = (d, extra = '') =>
  `<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d
    .split('|')
    .map((p) => `<path d="${p}"/>`)
    .join('')}${extra}</g>`;

const ICONS = {
  arrow: stroke('M5 12h14|M13 6l6 6-6 6'),
  check: stroke('M5 12.5l4.5 4.5L19 7.5'),
  chevron: stroke('M6 9l6 6 6-6'),
  menu: stroke('M4 7h16|M4 12h16|M4 17h16'),
  close: stroke('M6 6l12 12|M18 6L6 18'),
  mail: stroke('M3 6h18v12H3z|M3 7l9 6 9-6'),
  clock: stroke('M12 7v5l3 2', '<circle cx="12" cy="12" r="9"/>'),
  calendar: stroke('M4 6h16v14H4z|M4 10h16|M8 3v4|M16 3v4'),
  social: stroke('M4 5h16v11H10l-4 3.5V16H4z|M8.5 10.5h7'),
  brand: stroke('M12 3l6.5 6.5L14 19h-4L5.5 9.5z|M10 19v2h4v-2', '<circle cx="12" cy="11" r="1.8"/>'),
  video: stroke('M3 6h18v12H3z|M10 9.5l5 2.5-5 2.5z'),
  web: stroke('M3 4h18v13H3z|M8 21h8|M12 17v4|M9.5 9L8 10.5 9.5 12|M14.5 9l1.5 1.5-1.5 1.5'),
  shop: stroke('M5 8h14l-1.2 12H6.2z|M9 8a3 3 0 016 0'),
  app: stroke('M3 4h18v16H3z|M3 9h18|M9 9v11|M13 13h4|M13 16.5h4'),
  card: stroke('M3 6h18v12H3z|M3 10.5h18|M7 15h4'),
  ads: stroke('M4 17l5-5 4 4 7-8|M15 8h5v5'),
  layers: stroke('M12 3l9 5-9 5-9-5z|M3 12.5l9 5 9-5|M3 17l9 5 9-5'),
  chat: stroke('M4 5h16v11H9l-5 4z'),
  chart: stroke('M5 20V11|M11 20V4|M17 20v-7|M2 20h20'),
  pencil: stroke('M4 20l1-4L16 5l3 3L8 19z|M14 7l3 3'),
  book: stroke('M5 4h14v16H5z|M9 4v16|M12 8h4'),
  'check-circle': stroke('M8 12.5l2.8 2.8L16 9.5', '<circle cx="12" cy="12" r="9"/>'),
  film: stroke('M3 4h18v16H3z|M7 4v16|M17 4v16|M3 9h4|M3 15h4|M17 9h4|M17 15h4'),
  target: stroke('', '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  bolt: stroke('M13 3L5 14h6l-1 7 8-11h-6z'),
  search: stroke('M20 20l-4.5-4.5', '<circle cx="11" cy="11" r="6"/>'),
  shield: stroke('M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z'),
  user: stroke('M4 21c0-4 3.6-6 8-6s8 2 8 6', '<circle cx="12" cy="8" r="4"/>'),
  doc: stroke('M6 3h9l4 4v14H6z|M14 3v5h5|M9 13h6|M9 17h6'),
};

const sprite =
  '<svg class="sprite" width="0" height="0" aria-hidden="true">' +
  Object.entries(ICONS)
    .map(([name, body]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${body.replace('<path d=""/>', '')}</symbol>`)
    .join('') +
  '</svg>';

const logo = (root, cls = '') => `
<a class="logo${cls ? ' ' + cls : ''}" href="${root || './'}" aria-label="${site.name} home">
  <span class="logo__mark"><img src="${root}assets/img/logo-mark.png" width="29" height="40" alt="" /></span>
  <span class="logo__word">${site.name}</span>
</a>`;

/** The five header menus, built from the content so they never go out of date. */
function menus(root) {
  const link = (href, title, text) =>
    `<li><a class="mega__link" href="${root}${href}"><span class="mega__title">${title}</span>${text ? `<span class="mega__text">${text}</span>` : ''}</a></li>`;
  const column = (title, items, cls = '') =>
    `<div class="mega__col${cls ? ' ' + cls : ''}"><p class="mega__heading">${title}</p><ul>${items.join('')}</ul></div>`;
  const promo = ({ image, alt, title, text, href, label }) => `
    <div class="mega__promo">
      ${photo(root, image, alt, { sizes: '320px' })}
      <div><p class="mega__promo-title">${title}</p><p>${text}</p>
      <a class="arrow-link" href="${root}${href}">${label}${icon('arrow')}</a></div>
    </div>`;
  const howPromo = promo({
    image: 'team-laptops', alt: 'Three colleagues talking over a laptop',
    title: 'How working with us goes', text: 'Four stages, from a first conversation to delivered work.',
    href: 'how-it-works/', label: 'See how it works',
  });
  const briefPromo = promo({
    image: 'shop-card', alt: 'A person paying online with a card at a laptop',
    title: 'Website or web application?', text: 'How to tell which one your business needs.',
    href: 'resources/website-or-web-application/', label: 'Read the guide',
  });
  const faqPromo = promo({
    image: 'meet-consult', alt: 'Two people talking across a table',
    title: 'Questions before you get in touch?', text: 'Working together, ownership and terms, answered plainly.',
    href: 'faq/', label: 'Read the answers',
  });

  return [
    {
      id: 'services', label: 'Services', href: 'services/',
      panel:
        serviceTiers
          .map((group) =>
            column(
              group.title,
              services.filter((s) => s.tier === group.tier).map((s) => link(`services/${s.slug}/`, s.name, s.summary)),
              group.tier === 'main' ? 'mega__col--core' : ''
            )
          )
          .join('') +
        promo({
          image: 'web-wireframe', alt: 'A website wireframe drawn on a tablet',
          title: 'Not sure where to start?', text: 'Answer three questions and see which services fit.',
          href: 'tools/service-finder/', label: 'Use the service finder',
        }),
      mobile: [['All services', 'services/'], ...services.map((s) => [s.name, `services/${s.slug}/`])],
    },
    {
      id: 'industries', label: 'Industries', href: 'industries/',
      panel:
        column('Industries we work with', industries.map((i) => link(`industries/${i.slug}/`, i.name, i.summary)), 'mega__col--wide') +
        briefPromo,
      mobile: [['All industries', 'industries/'], ...industries.map((i) => [i.name, `industries/${i.slug}/`])],
    },
    {
      id: 'why', label: 'Why HAPEXE', href: 'why-hapexe/',
      panel: column('Why clients choose us', whyLinks.map((l) => link(l.href, l.title, l.text)), 'mega__col--wide') + faqPromo,
      mobile: whyLinks.map((l) => [l.title, l.href]),
    },
    {
      id: 'resources', label: 'Resources', href: 'resources/',
      panel:
        column('Learn', resourceLinks.map((l) => link(l.href, l.title, l.text))) +
        column('Latest guides', articles.slice(0, 4).map((a) => link(`resources/${a.slug}/`, a.title, '')), 'mega__col--guides') +
        promo({
          image: 'web-code', alt: 'Code on a laptop screen',
          title: 'Website launch checklist', text: 'Twenty things to check before a new site goes live.',
          href: 'resources/website-launch-checklist/', label: 'Read the checklist',
        }),
      mobile: [...resourceLinks.map((l) => [l.title, l.href])],
    },
    {
      id: 'company', label: 'Company', href: 'company/about/',
      panel: column('Company', companyLinks.map((l) => link(l.href, l.title, l.text)), 'mega__col--wide') + howPromo,
      mobile: companyLinks.map((l) => [l.title, l.href]),
    },
  ];
}

const sectionOf = (path) =>
  path.startsWith('services/') ? 'services'
  : path.startsWith('industries/') ? 'industries'
  : /^(why-hapexe|how-it-works|compare|work)\//.test(path) ? 'why'
  : /^(resources|faq|tools)\//.test(path) ? 'resources'
  : path.startsWith('company/') ? 'company'
  : '';

function header(root, path) {
  const current = sectionOf(path);
  const items = menus(root);
  return `
<div class="topbar">
  <div class="container topbar__inner">
    <p>${site.strapline}</p>
    <p class="topbar__contact"><span>${site.hours}</span><a href="mailto:${site.email}">${icon('mail')}${site.email}</a></p>
  </div>
</div>
<header class="header" id="header">
  <div class="container header__inner">
    ${logo(root)}
    <nav class="nav" aria-label="Main">
      <ul class="nav__list">
        ${items
          .map(
            (item) => `
        <li class="nav__item">
          <a class="nav__link" href="${root}${item.href}"${current === item.id ? ' aria-current="true"' : ''}>${item.label}${icon('chevron')}</a>
          <div class="mega"><div class="container mega__inner">${item.panel}</div></div>
        </li>`
          )
          .join('')}
      </ul>
    </nav>
    <div class="header__actions">
      <a class="btn btn--gold btn--sm header__cta" href="${root}consultation/">Book a free consultation</a>
      <details class="mnav">
        <summary aria-label="Menu">${icon('menu', 'mnav__open')}${icon('close', 'mnav__close')}</summary>
        <nav class="mnav__panel" aria-label="Mobile">
          ${items
            .map(
              (item) => `
          <details class="mnav__group">
            <summary>${item.label}${icon('chevron')}</summary>
            <ul>${item.mobile.map(([label, href]) => `<li><a href="${root}${href}">${label}</a></li>`).join('')}</ul>
          </details>`
            )
            .join('')}
          <a class="btn btn--gold" href="${root}consultation/">Book a free consultation</a>
          <a class="mnav__mail" href="mailto:${site.email}">${icon('mail')}${site.email}</a>
        </nav>
      </details>
    </div>
  </div>
</header>`;
}

function footer(root, year) {
  const column = (title, links) =>
    `<div class="footer__col"><h2>${title}</h2><ul>${links.map(([label, href]) => `<li><a href="${root}${href}">${label}</a></li>`).join('')}</ul></div>`;
  const social = site.social.length
    ? `<ul class="footer__social">${site.social.map((s) => `<li><a href="${esc(s.href)}" rel="noopener">${s.label}</a></li>`).join('')}</ul>`
    : '';
  return `
<footer class="footer">
  <div class="container footer__top">
    <div class="footer__brand">
      ${logo(root, 'logo--light')}
      <p>${site.tagline}</p>
      <p class="footer__contact"><a href="mailto:${site.email}">${site.email}</a><span>${site.hours}</span></p>
      ${social}
    </div>
    <div class="footer__cols">
      ${column('Services', services.map((s) => [s.name, `services/${s.slug}/`]))}
      ${column('Industries', industries.map((i) => [i.name, `industries/${i.slug}/`]))}
      ${column('Why HAPEXE', whyLinks.map((l) => [l.title, l.href]))}
      ${column('Resources', [...resourceLinks.map((l) => [l.title, l.href])])}
      ${column('Company', [...companyLinks.map((l) => [l.title.replace(' HAPEXE', ' us'), l.href]), ['Book a free consultation', 'consultation/']])}
    </div>
  </div>
  <div class="container footer__bottom">
    <p>&copy; ${year} ${site.name}. All rights reserved.</p>
    <ul>${legalLinks.map((l) => `<li><a href="${root}${l.href}">${l.title}</a></li>`).join('')}</ul>
  </div>
</footer>`;
}

export function layout(page, { year }) {
  const depth = page.path === '' ? 0 : page.path.split('/').filter(Boolean).length;
  // The "page not found" page can be shown at any address, so it uses full links.
  const root = page.absolute ? `${site.url}/` : '../'.repeat(depth);
  const canonical = `${site.url}/${page.path}`;
  const title = page.fullTitle || `${page.title} | ${site.name}`;
  const body = page.render(root);
  const schema = (page.schema || []).map(jsonLd).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}" />
${page.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonical}" />`}
<meta property="og:type" content="${page.ogType || 'website'}" />
<meta property="og:site_name" content="${site.name}" />
<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${site.url}/assets/img/share.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#0c1a2e" />
<link rel="icon" type="image/png" href="${root}assets/img/favicon.png" />
<link rel="preload" href="${root}assets/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="${root}assets/fonts/newsreader-var.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="${root}css/site.css" />
${schema}
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ''}>
<a class="skip" href="#main">Skip to main content</a>
${sprite}
${header(root, page.path)}
<main id="main">
${body}
</main>
${footer(root, year)}
<script src="${root}js/site.js" defer></script>
</body>
</html>
`;
}
