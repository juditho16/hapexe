import { site, serviceTiers } from '../site.mjs';
import { services, mainServices, sideServices } from '../content/services.mjs';
import { industries } from '../content/industries.mjs';
import { articles } from '../content/articles.mjs';
import { faqGroups } from '../content/faqs.mjs';
import { icon, photo, arrowLink, sectionHead, faqList, faqSchema } from '../lib.mjs';

export const howSteps = [
  { title: 'Free consultation', text: 'A 30-minute call about your business, your customers and what you want to improve.' },
  { title: 'Written proposal', text: 'A clear scope, timeline and price for the services you choose. Nothing starts until you agree.' },
  { title: 'Onboarding', text: 'You meet your account lead, and we collect brand files, access and your first requests.' },
  { title: 'Delivery and review', text: 'Work arrives on schedule, you ask for changes, and you get a progress update every week.' },
];

/** The services as one row of links on the bottom edge of the opening section: the three core services first and larger, the two creative services after them and quieter. */
const serviceStrip = (root) => `
<nav class="svc-strip" aria-label="Our services">
  ${services.map((s) => `<a${s.tier === 'side' ? ' class="svc-strip__side"' : ''} href="${root}services/${s.slug}/">${icon(s.icon)}<span>${s.short}</span></a>`).join('')}
</nav>`;

/** The booking bar near the end of the home page. It hands its choices to the consultation form. */
const bookingBar = (root) => `
<form class="booking" action="${root}consultation/" method="get" aria-label="Start a consultation request">
  <label class="booking__field">
    <span>Service</span>
    <select name="service">
      <option value="">Not sure yet</option>
      ${serviceTiers
        .map((group) => `<optgroup label="${group.title}">${services.filter((s) => s.tier === group.tier).map((s) => `<option value="${s.slug}">${s.name}</option>`).join('')}</optgroup>`)
        .join('')}
    </select>
  </label>
  <label class="booking__field">
    <span>Your industry</span>
    <select name="industry">
      <option value="">Select an industry</option>
      ${industries.map((i) => `<option value="${i.slug}">${i.name}</option>`).join('')}
      <option value="other">Another industry</option>
    </select>
  </label>
  <label class="booking__field">
    <span>Preferred date</span>
    <input type="date" name="date" data-min-today />
  </label>
  <button class="btn btn--gold booking__submit" type="submit">Book free consultation</button>
</form>`;

const galleryRow = (root, names, cls = '') => {
  const set = names.map((name) => photo(root, name, '', { sizes: '320px' })).join('');
  return `<div class="marquee__row${cls}"><div class="marquee__track"><div class="marquee__set">${set}</div><div class="marquee__set">${set}</div></div></div>`;
};

// The home page explains first and asks last: what HAPEXE is, the three core
// services (then the two creative ones, visibly smaller),
// who does the work, how it runs, and only then the booking bar. The header
// button is the one booking action visible when the page opens.
export const home = {
  path: '',
  fullTitle: 'HAPEXE | Website development, web applications and digital advertising',
  title: 'HAPEXE: website development, web applications and digital advertising from one team',
  description:
    'HAPEXE builds websites and web applications such as online booking, point of sale and e-commerce, and runs digital advertising for growing businesses. Book a free consultation.',
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.name,
      url: site.url + '/',
      logo: site.url + '/assets/img/logo-mark.png',
      email: site.email,
      description: site.tagline,
    },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url + '/' },
    faqSchema(faqGroups[0].items),
  ],
  render: (root) => `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__copy">
      <h1>Websites, web applications and digital advertising, built and run by one team.</h1>
      <p class="lead">HAPEXE builds the website that gets your business found, the web applications that run it, such as online booking, point of sale and e-commerce, and the advertising that brings customers to both.</p>
      <div class="actions">
        <a class="btn btn--primary" href="${root}services/">Explore our services</a>
        ${arrowLink(`${root}how-it-works/`, 'How it works')}
      </div>
    </div>
    <div class="hero__media frame">${photo(root, 'team-laptops', 'Three colleagues reviewing work together on a laptop', { eager: true })}</div>
  </div>
  <div class="container">${serviceStrip(root)}</div>
</section>

<section class="facts" aria-label="How we work">
  <div class="container">
    <ul class="facts__list">
      <li>${icon('layers')}<div><strong>Built and promoted together</strong><span>Your website, applications and adverts follow one plan.</span></div></li>
      <li>${icon('user')}<div><strong>One account lead</strong><span>A single contact for everything we do for you.</span></div></li>
      <li>${icon('clock')}<div><strong>Weekly milestones</strong><span>You see working progress every week of a build.</span></div></li>
      <li>${icon('shield')}<div><strong>You own everything</strong><span>Code, accounts and data stay yours.</span></div></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="split__media frame frame--left">${photo(root, 'team-focus', 'Two designers reviewing work on a screen')}</div>
    <div class="split__copy">
      <h2>One team in place of a web developer, a software supplier and an advertising agency</h2>
      <p class="lead">A website, the system behind it and the adverts that send people to it are usually bought from three suppliers who never speak to each other. Ours sit in one team and work from one plan.</p>
      <ul class="points">
        <li><h3>One point of contact</h3><p>Your account lead knows your business and coordinates everyone working on it.</p></li>
        <li><h3>Everything connects</h3><p>Adverts lead to pages built to convert, and the bookings and orders arrive in the system we built for you.</p></li>
        <li><h3>Predictable delivery</h3><p>Builds are planned in weekly milestones, smaller requests are returned within two to three working days, and you get a progress update every week.</p></li>
      </ul>
      <div class="actions">
        ${arrowLink(`${root}why-hapexe/`, 'Why clients choose HAPEXE')}
        ${arrowLink(`${root}compare/`, 'Compare your options')}
      </div>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    ${sectionHead({
      title: 'Our three core services',
      text: 'Use one or combine them. Each is delivered by specialists and coordinated by your account lead.',
      link: arrowLink(`${root}services/`, 'All services'),
    })}
    <ul class="svc-list">
      ${mainServices
        .map(
          (s) => `
      <li>
        <a class="svc-row" href="${root}services/${s.slug}/">
          <span class="svc-row__thumb">${photo(root, s.image, '', { sizes: '200px' })}</span>
          <span class="svc-row__body"><span class="svc-row__name">${s.name}</span><span class="svc-row__text">${s.summary}</span></span>
          <span class="svc-row__more">Learn more${icon('arrow')}</span>
        </a>
      </li>`
        )
        .join('')}
    </ul>
    <div class="svc-also">
      <h3>Creative services from the same team</h3>
      <ul class="link-rows">
        ${sideServices
          .map((s) => `<li><a href="${root}services/${s.slug}/"><span class="link-rows__name">${s.name}</span><span class="link-rows__text">${s.summary}</span>${icon('arrow')}</a></li>`)
          .join('')}
      </ul>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true">
  ${galleryRow(root, ['web-design', 'shop-pos', 'ads-laptop', 'ind-restaurant', 'web-code', 'shop-card', 'video-timeline'])}
  ${galleryRow(root, ['web-wireframe', 'ads-dashboard', 'shop-open', 'ind-salon', 'social-apps', 'brand-pantone', 'ind-hotel'], ' marquee__row--slow')}
</div>

<section class="section section--navy">
  <div class="container">
    ${sectionHead({
      title: 'From first conversation to delivered work in four steps',
      text: 'You always know what happens next, what it will involve and who is responsible.',
      link: arrowLink(`${root}how-it-works/`, 'How it works in detail'),
    })}
    <ol class="flow">
      ${howSteps
        .map((step, i) => `<li><span class="flow__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${step.title}</h3><p>${step.text}</p></li>`)
        .join('')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead({
      title: 'Built around how your industry works',
      text: 'A restaurant, a salon and a shop take bookings, orders and payments in different ways. Our approach starts from yours.',
      link: arrowLink(`${root}industries/`, 'All industries'),
    })}
    ${industryTiles(root, industries)}
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    ${sectionHead({
      title: 'Guides for business owners',
      text: 'Practical advice you can use whether or not you work with us.',
      link: arrowLink(`${root}resources/`, 'All guides'),
    })}
    ${guideFeature(root, articles.slice(0, 4))}
  </div>
</section>

<section class="section">
  <div class="container faq-split">
    <div>
      <h2>Questions about getting started</h2>
      <p class="lead">What the first conversation covers, what it costs and what happens afterwards.</p>
      ${arrowLink(`${root}faq/`, 'All frequently asked questions')}
    </div>
    ${faqList(root, faqGroups[0].items)}
  </div>
</section>

<section class="section section--sand book" id="book">
  <div class="container">
    ${sectionHead({
      title: 'Ready to talk? Book a free consultation.',
      text: `Choose a service and a date that suits you. We reply within ${site.replyTime} to confirm a time. There is no charge and no obligation.`,
    })}
    ${bookingBar(root)}
  </div>
</section>`,
};

/** Rows of two industry tiles with alternating widths. */
export function industryTiles(root, list) {
  return `<ul class="tiles">${list
    .map(
      (i) => `
  <li class="tile">
    <a href="${root}industries/${i.slug}/">
      <span class="tile__img">${photo(root, i.image, '', { sizes: '(min-width: 900px) 58vw, 100vw' })}</span>
      <span class="tile__body"><span class="tile__name">${i.name}</span><span class="tile__text">${i.summary}</span></span>
      <span class="tile__more">${icon('arrow')}</span>
    </a>
  </li>`
    )
    .join('')}</ul>`;
}

/** One large guide next to a short list of others. */
export function guideFeature(root, list) {
  const [first, ...rest] = list;
  const meta = (a) => `<span class="guide__meta">${a.category} <span aria-hidden="true">/</span> ${a.minutes} minute read</span>`;
  return `
<div class="guides">
  <a class="guide guide--feature" href="${root}resources/${first.slug}/">
    <span class="guide__img">${photo(root, first.image, '', { sizes: '(min-width: 900px) 50vw, 100vw' })}</span>
    ${meta(first)}
    <span class="guide__title">${first.title}</span>
    <span class="guide__text">${first.description}</span>
  </a>
  <ul class="guides__list">
    ${rest
      .map(
        (a) => `
    <li><a class="guide guide--row" href="${root}resources/${a.slug}/">
      <span class="guide__img">${photo(root, a.image, '', { sizes: '180px' })}</span>
      <span>${meta(a)}<span class="guide__title">${a.title}</span></span>
    </a></li>`
      )
      .join('')}
  </ul>
</div>`;
}
