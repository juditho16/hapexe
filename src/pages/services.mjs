import { site, serviceTiers } from '../site.mjs';
import { services, serviceBySlug, mainServices, sideServices } from '../content/services.mjs';
import { industries } from '../content/industries.mjs';
import { articles } from '../content/articles.mjs';
import {
  icon, photo, arrowLink, pageHero, sectionHead, checkList, stepList, faqList, ctaBand,
  faqSchema, breadcrumbSchema,
} from '../lib.mjs';

const hubTrail = [{ label: 'Services', path: 'services/' }];
const [core, creative] = serviceTiers;

export const servicesIndex = {
  path: 'services/',
  title: 'Services: website development, web applications and digital advertising',
  description:
    'Three core services from one team: website development, web application development (online booking, point of sale, e-commerce) and digital advertising. Video editing and graphic design are available alongside.',
  schema: [breadcrumbSchema(hubTrail)],
  render: (root) => `
${pageHero(root, {
  trail: hubTrail,
  title: 'Website development, web applications and digital advertising',
  intro: 'These are the three services we lead with. Choose one or combine them; each includes planning, revisions and one account lead who coordinates the work. Video editing and graphic design are available from the same team.',
  image: 'team-focus',
  alt: 'Two designers reviewing work on a screen',
  actions: `<a class="btn btn--primary" href="${root}tools/service-finder/">Find the right service</a>`,
})}
<section class="section section--tight-top" id="${core.id}">
  <div class="container">
    ${sectionHead({ title: core.title, text: core.text })}
    <div class="svc-main">
      ${mainServices
        .map(
          (s, n) => `
      <article class="split${n % 2 ? ' split--flip' : ''}">
        <a class="split__media frame${n % 2 ? '' : ' frame--left'}" href="${root}services/${s.slug}/" tabindex="-1" aria-hidden="true">${photo(root, s.image, '')}</a>
        <div class="split__copy">
          <span class="svc-main__n" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span>
          <h3 class="svc-main__name"><a href="${root}services/${s.slug}/">${s.name}</a></h3>
          <p class="lead">${s.summary}</p>
          ${checkList(s.included.slice(0, 6), 'checks--two')}
          <div class="actions">${arrowLink(`${root}services/${s.slug}/`, `About ${s.short.toLowerCase()}`)}</div>
        </div>
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>
<section class="section section--sand" id="${creative.id}">
  <div class="container">
    ${sectionHead({ title: creative.title, text: creative.text })}
    <div class="svc-pairs">
      ${sideServices
        .map(
          (s) => `
      <article class="svc-card">
        <a class="svc-card__img" href="${root}services/${s.slug}/" tabindex="-1" aria-hidden="true">${photo(root, s.image, '', { sizes: '(min-width: 900px) 46vw, 100vw' })}</a>
        <div class="svc-card__body">
          <h3><a href="${root}services/${s.slug}/">${s.name}</a></h3>
          <p>${s.summary}</p>
          ${checkList(s.included.slice(0, 4))}
          ${arrowLink(`${root}services/${s.slug}/`, `About ${s.short.toLowerCase()}`)}
        </div>
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>
<section class="section section--navy">
  <div class="container band">
    <div>
      <h2>Not sure which service you need?</h2>
      <p>Answer three short questions and see where we would suggest starting. It takes about a minute.</p>
    </div>
    <a class="btn btn--gold" href="${root}tools/service-finder/">Use the service finder</a>
  </div>
</section>
${ctaBand(root)}`,
};

export const servicePages = services.map((s) => {
  const trail = [...hubTrail, { label: s.name, path: `services/${s.slug}/` }];
  const usedBy = industries.filter((i) => i.helps.some((h) => h.service === s.slug));
  const guide = articles.find((a) => a.service === s.slug);
  const query = `?service=${s.slug}`;
  return {
    path: `services/${s.slug}/`,
    title: s.name,
    description: `${s.name} from HAPEXE. ${s.summary} Book a free consultation.`,
    schema: [
      breadcrumbSchema(trail),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.name,
        description: s.summary,
        provider: { '@type': 'Organization', name: site.name, url: site.url + '/' },
        url: `${site.url}/services/${s.slug}/`,
      },
      faqSchema(s.faqs),
    ],
    render: (root) => `
${pageHero(root, {
  trail,
  title: s.title,
  intro: s.intro,
  image: s.image,
  alt: s.name,
  actions: `<a class="btn btn--primary" href="#included">See what is included</a>`,
})}

<section class="section section--tight-top">
  <div class="container">
    ${sectionHead({ title: 'What you get' })}
    <ul class="benefits">
      ${s.benefits.map((b) => `<li>${icon(b.icon)}<h3>${b.title}</h3><p>${b.text}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    ${sectionHead({ title: 'How it works', text: 'The same four stages every time, so you always know where things stand.' })}
    ${stepList(s.steps)}
  </div>
</section>

<section class="section" id="included">
  <div class="container split split--flip">
    <div class="split__media frame">${photo(root, s.image2, '')}</div>
    <div class="split__copy">
      <h2>What is included</h2>
      <p class="lead">The exact scope is agreed in your proposal. These are the things clients most often ask us to cover.</p>
      ${checkList(s.included, 'checks--two')}
    </div>
  </div>
</section>

${
  usedBy.length
    ? `
<section class="section section--sand">
  <div class="container">
    ${sectionHead({ title: `${s.short} for your industry`, text: 'See how this service is used alongside others in businesses like yours.' })}
    <ul class="link-rows">
      ${usedBy
        .map((i) => {
          const help = i.helps.find((h) => h.service === s.slug);
          return `<li><a href="${root}industries/${i.slug}/"><span class="link-rows__name">${i.name}</span><span class="link-rows__text">${help.title}</span>${icon('arrow')}</a></li>`;
        })
        .join('')}
    </ul>
  </div>
</section>`
    : ''
}

<section class="section">
  <div class="container faq-split">
    <div>
      <h2>Questions about ${s.short.toLowerCase()}</h2>
      <p class="lead">If yours is not answered here, ask it in the consultation.</p>
      ${guide ? arrowLink(`${root}resources/${guide.slug}/`, "Read the related guide") : ''}
    </div>
    ${faqList(root, s.faqs)}
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    ${sectionHead({ title: 'Often combined with' })}
    <ul class="link-rows">
      ${s.related
        .map((slug) => serviceBySlug[slug])
        .map((r) => `<li><a href="${root}services/${r.slug}/"><span class="link-rows__name">${r.name}</span><span class="link-rows__text">${r.summary}</span>${icon('arrow')}</a></li>`)
        .join('')}
    </ul>
  </div>
</section>

${ctaBand(root, { title: `Talk to us about ${s.short.toLowerCase()}. The consultation is free.`, image: 'team-laptops', alt: 'Three colleagues talking over a laptop', query })}`,
  };
});
