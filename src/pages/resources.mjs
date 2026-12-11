import { site } from '../site.mjs';
import { services, serviceBySlug } from '../content/services.mjs';
import { articles } from '../content/articles.mjs';
import { faqGroups } from '../content/faqs.mjs';
import { icon, photo, arrowLink, consultButton, pageHero, sectionHead, faqList, ctaBand, faqSchema, breadcrumbSchema, breadcrumb, formatDate } from '../lib.mjs';
import { guideFeature } from './home.mjs';

const hubTrail = [{ label: 'Resources', path: 'resources/' }];

/* ---------- Guides ---------- */

export const resourcesIndex = {
  path: 'resources/',
  title: 'Guides on websites, web applications, advertising, video and design',
  description:
    'Practical guides for business owners: launching a website, choosing between a website and a web application, opening an online store, reading ad reports, filming video, branding and briefing a team.',
  schema: [breadcrumbSchema(hubTrail)],
  render: (root) => `
${pageHero(root, {
  trail: hubTrail,
  title: 'Guides for business owners',
  intro: 'Short, practical articles written by the people who do this work every day. Use them whether or not you work with us.',
})}
<section class="section section--tight-top">
  <div class="container">
    ${guideFeature(root, articles.slice(0, 4))}
    <ul class="guides__more">
      ${articles
        .slice(4)
        .map(
          (a) => `
      <li><a class="guide guide--row" href="${root}resources/${a.slug}/">
        <span class="guide__img">${photo(root, a.image, '', { sizes: '180px' })}</span>
        <span><span class="guide__meta">${a.category} <span aria-hidden="true">/</span> ${a.minutes} minute read</span><span class="guide__title">${a.title}</span></span>
      </a></li>`
        )
        .join('')}
    </ul>
  </div>
</section>
<section class="section section--sand">
  <div class="container">
    ${sectionHead({ title: 'More ways to get an answer' })}
    <ul class="link-rows">
      <li><a href="${root}faq/"><span class="link-rows__name">Frequently asked questions</span><span class="link-rows__text">Consultations, working together, ownership and terms.</span>${icon('arrow')}</a></li>
      <li><a href="${root}tools/service-finder/"><span class="link-rows__name">Service finder</span><span class="link-rows__text">Three questions to see which services fit your goal.</span>${icon('arrow')}</a></li>
      <li><a href="${root}consultation/"><span class="link-rows__name">Free consultation</span><span class="link-rows__text">Ask us directly in a 30-minute call.</span>${icon('arrow')}</a></li>
    </ul>
  </div>
</section>
${ctaBand(root)}`,
};

export const articlePages = articles.map((a) => {
  const trail = [...hubTrail, { label: a.title, path: `resources/${a.slug}/` }];
  const service = a.service ? serviceBySlug[a.service] : null;
  const others = articles.filter((o) => o.slug !== a.slug).slice(0, 3);
  return {
    path: `resources/${a.slug}/`,
    title: a.title,
    description: a.description,
    ogType: 'article',
    schema: [
      breadcrumbSchema(trail),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        dateModified: a.date,
        image: `${site.url}/assets/img/${a.image}.webp`,
        author: { '@type': 'Organization', name: site.name },
        publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/assets/img/logo-mark.png` } },
        mainEntityOfPage: `${site.url}/resources/${a.slug}/`,
      },
    ],
    render: (root) => `
<article class="article">
  <header class="article__head">
    <div class="container container--narrow">
      ${breadcrumb(root, [hubTrail[0], { label: a.category, path: '' }])}
      <h1>${a.title}</h1>
      <p class="lead">${a.description}</p>
      <p class="article__meta">By the ${site.name} team <span aria-hidden="true">/</span> <time datetime="${a.date}">${formatDate(a.date)}</time> <span aria-hidden="true">/</span> ${a.minutes} minute read</p>
    </div>
  </header>
  <div class="container container--narrow">
    <div class="article__img">${photo(root, a.image, '', { eager: true, sizes: '(min-width: 860px) 820px, 100vw' })}</div>
    <div class="prose">${a.body}</div>
    ${
      service
        ? `
    <aside class="article__aside">
      ${icon(service.icon)}
      <div>
        <h2>${service.name}</h2>
        <p>${service.summary}</p>
        <div class="actions">
          ${consultButton(root, { query: `?service=${service.slug}` })}
          ${arrowLink(`${root}services/${service.slug}/`, 'About this service')}
        </div>
      </div>
    </aside>`
        : `
    <aside class="article__aside">
      ${icon('chat')}
      <div>
        <h2>Prefer to talk it through?</h2>
        <p>Book a free 30-minute consultation about any of our services.</p>
        <div class="actions">${consultButton(root)}</div>
      </div>
    </aside>`
    }
  </div>
</article>
<section class="section section--sand">
  <div class="container">
    ${sectionHead({ title: 'More guides', link: arrowLink(`${root}resources/`, 'All guides') })}
    <ul class="link-rows">
      ${others.map((o) => `<li><a href="${root}resources/${o.slug}/"><span class="link-rows__name">${o.title}</span><span class="link-rows__text">${o.category}, ${o.minutes} minute read</span>${icon('arrow')}</a></li>`).join('')}
    </ul>
  </div>
</section>`,
  };
});

/* ---------- FAQ ---------- */

const faqTrail = [...hubTrail, { label: 'Frequently asked questions', path: 'faq/' }];

export const faqPage = {
  path: 'faq/',
  title: 'Frequently asked questions',
  description:
    'Answers about the free consultation, how HAPEXE works with clients, turnaround times, revisions, ownership of files and accounts, and terms.',
  schema: [breadcrumbSchema(faqTrail), faqSchema(faqGroups.flatMap((g) => g.items))],
  render: (root) => `
${pageHero(root, {
  trail: faqTrail,
  title: 'Frequently asked questions',
  intro: `Straight answers to what people ask before they get in touch. If yours is missing, email <a href="mailto:${site.email}">${site.email}</a>.`,
})}
<section class="section section--tight-top">
  <div class="container faq-groups">
    ${faqGroups
      .map(
        (group) => `
    <div class="faq-split">
      <h2>${group.title}</h2>
      ${faqList(root, group.items)}
    </div>`
      )
      .join('')}
    <div class="faq-split">
      <h2>Questions about a specific service</h2>
      <ul class="link-rows">
        ${services.map((s) => `<li><a href="${root}services/${s.slug}/"><span class="link-rows__name">${s.name}</span><span class="link-rows__text">${s.faqs.length} questions answered</span>${icon('arrow')}</a></li>`).join('')}
      </ul>
    </div>
  </div>
</section>
${ctaBand(root, { title: 'Still have a question? Ask it in a free consultation.' })}`,
};

/* ---------- Service finder ---------- */

const finderTrail = [...hubTrail, { label: 'Service finder', path: 'tools/service-finder/' }];

const choice = (type, name, value, label) =>
  `<label class="choice"><input type="${type}" name="${name}" value="${value}" /><span>${label}</span></label>`;

const startingPoints = [
  ['More people to find the business online', ['websites', 'advertising']],
  ['More enquiries, bookings or calls', ['web-applications', 'advertising']],
  ['More sales online', ['web-applications', 'advertising']],
  ['Less time spent on bookings, orders and stock', ['web-applications']],
  ['A more professional, consistent look', ['branding', 'websites']],
];

export const finderPage = {
  path: 'tools/service-finder/',
  title: 'Service finder: which service should you start with?',
  description:
    'Answer three questions about your goal and what you already have, and see which HAPEXE services we would suggest starting with.',
  schema: [breadcrumbSchema(finderTrail)],
  render: (root) => `
${pageHero(root, {
  trail: finderTrail,
  title: 'Find the right service to start with',
  intro: 'Answer three questions and we will suggest where to begin. It takes about a minute, and nothing is sent to us until you choose to book a consultation.',
})}
<section class="section section--tight-top">
  <div class="container finder-grid">
    <form class="finder" id="finder">
      <fieldset>
        <legend><span class="finder__n" aria-hidden="true">01</span>What do you most want to achieve?</legend>
        ${choice('radio', 'goal', 'found', 'More people to find us online')}
        ${choice('radio', 'goal', 'enquiries', 'More enquiries, bookings or calls')}
        ${choice('radio', 'goal', 'sales', 'More sales online')}
        ${choice('radio', 'goal', 'time', 'Less time spent handling bookings, orders or stock by hand')}
        ${choice('radio', 'goal', 'look', 'A more professional, consistent look')}
      </fieldset>
      <fieldset>
        <legend><span class="finder__n" aria-hidden="true">02</span>Which of these do you already have? Tick all that apply.</legend>
        ${choice('checkbox', 'have', 'brand', 'A logo and brand identity we are happy with')}
        ${choice('checkbox', 'have', 'website', 'A website we are happy with')}
        ${choice('checkbox', 'have', 'system', 'Online booking, an online store or a point of sale that works well')}
        ${choice('checkbox', 'have', 'ads', 'Paid adverts running now')}
      </fieldset>
      <fieldset>
        <legend><span class="finder__n" aria-hidden="true">03</span>How do customers mostly deal with you?</legend>
        ${choice('radio', 'model', 'products', 'They buy products')}
        ${choice('radio', 'model', 'bookings', 'They book appointments, tables, classes or rooms')}
        ${choice('radio', 'model', 'enquiries', 'They enquire first, then we quote or arrange things')}
      </fieldset>
      <button class="btn btn--primary" type="submit">Show my recommendation</button>
      <p class="form__error" id="finderError" role="alert" hidden>Please answer questions one and three.</p>
    </form>
    <div class="finder__result" id="finderResult" aria-live="polite" tabindex="-1">
      <h2>Common starting points</h2>
      <p>Your recommendation appears here once you answer the questions. Until then, these are the combinations we most often suggest.</p>
      <ul class="finder__table">
        ${startingPoints
          .map(
            ([goal, slugs]) =>
              `<li><span>${goal}</span><span>${slugs.map((slug) => `<a href="${root}services/${slug}/">${serviceBySlug[slug].name}</a>`).join(' and ')}</span></li>`
          )
          .join('')}
      </ul>
    </div>
  </div>
  <script type="application/json" id="finderData">${JSON.stringify(
    Object.fromEntries(services.map((s) => [s.slug, { name: s.name, summary: s.summary }]))
  )}</script>
</section>
${ctaBand(root, { title: 'Prefer to talk it through? The consultation is free.' })}`,
};
