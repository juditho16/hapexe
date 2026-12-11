import { industries } from '../content/industries.mjs';
import { serviceBySlug } from '../content/services.mjs';
import { icon, photo, arrowLink, pageHero, sectionHead, faqList, ctaBand, faqSchema, breadcrumbSchema } from '../lib.mjs';
import { industryTiles } from './home.mjs';

const hubTrail = [{ label: 'Industries', path: 'industries/' }];

export const industriesIndex = {
  path: 'industries/',
  title: 'Industries we work with',
  description:
    'Websites, web applications and digital advertising for restaurants, retail and e-commerce, beauty and wellness, fitness, real estate and hospitality businesses.',
  schema: [breadcrumbSchema(hubTrail)],
  render: (root) => `
${pageHero(root, {
  trail: hubTrail,
  title: 'Websites, web applications and advertising shaped around your industry',
  intro: 'Every industry wins customers differently. Choose yours to see the problems we are usually asked to solve and the services that solve them.',
})}
<section class="section section--tight-top">
  <div class="container">
    ${industryTiles(root, industries)}
    <p class="note">Your industry is not listed? We work with many kinds of business. <a href="${root}consultation/?industry=other">Tell us about yours</a> in a free consultation.</p>
  </div>
</section>
${ctaBand(root)}`,
};

export const industryPages = industries.map((i) => {
  const trail = [...hubTrail, { label: i.name, path: `industries/${i.slug}/` }];
  const query = `?industry=${i.slug}`;
  return {
    path: `industries/${i.slug}/`,
    title: i.title,
    description: `${i.title}. ${i.summary} See how HAPEXE helps and book a free consultation.`,
    schema: [breadcrumbSchema(trail), faqSchema(i.faqs)],
    render: (root) => `
${pageHero(root, {
  trail,
  title: i.title,
  intro: i.intro,
  image: i.image,
  alt: i.name,
  actions: `<a class="btn btn--primary" href="#how-we-help">See how we help</a>`,
})}

<section class="section section--tight-top">
  <div class="container">
    ${sectionHead({ title: 'The problems we are asked to solve', text: `What owners and managers in ${i.name.toLowerCase()} most often tell us in a first conversation.` })}
    <ul class="benefits benefits--plain">
      ${i.challenges.map((c, n) => `<li><span class="benefits__n" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span><h3>${c.title}</h3><p>${c.text}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--sand" id="how-we-help">
  <div class="container split split--top">
    <div class="split__copy">
      <h2>How we help</h2>
      <p class="lead">A plan usually combines two or three of these. We recommend where to start in your consultation.</p>
      <div class="split__media split__media--inline frame frame--left">${photo(root, i.image2, '')}</div>
    </div>
    <ul class="help-list">
      ${i.helps
        .map((h) => {
          const s = serviceBySlug[h.service];
          return `
      <li>
        ${icon(s.icon)}
        <div>
          <h3>${h.title}</h3>
          <p>${h.text}</p>
          ${arrowLink(`${root}services/${s.slug}/`, s.name)}
        </div>
      </li>`;
        })
        .join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="container faq-split">
    <div>
      <h2>Questions we hear in ${i.name.toLowerCase()}</h2>
      <p class="lead">More answers are on our <a href="${root}faq/">frequently asked questions</a> page.</p>
    </div>
    ${faqList(root, i.faqs)}
  </div>
</section>

${ctaBand(root, { title: `Tell us about your business. The consultation is free.`, query })}`,
  };
});
