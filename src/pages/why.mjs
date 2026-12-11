import { services } from '../content/services.mjs';
import { faqGroups } from '../content/faqs.mjs';
import { icon, photo, arrowLink, consultButton, pageHero, sectionHead, checkList, faqList, ctaBand, faqSchema, breadcrumbSchema } from '../lib.mjs';
import { howSteps } from './home.mjs';

/* ---------- Why HAPEXE ---------- */

const whyTrail = [{ label: 'Why HAPEXE', path: 'why-hapexe/' }];

export const whyPage = {
  path: 'why-hapexe/',
  title: 'Why HAPEXE: your website, web applications and advertising from one team',
  description:
    'Why businesses choose HAPEXE: one team that builds your website and web applications and runs your advertising, a single account lead, predictable delivery and full ownership of your code, files and accounts.',
  schema: [breadcrumbSchema(whyTrail)],
  render: (root) => `
${pageHero(root, {
  trail: whyTrail,
  title: 'One team for the work that usually takes three suppliers',
  intro: 'Most businesses buy these separately: a web developer for the site, a software company for the booking system or the till, an agency for the adverts. We replace that with one team, one plan and one person to call.',
  image: 'team-studio',
  alt: 'A team in a studio discussing a plan at a whiteboard',
  actions: `<a class="btn btn--primary" href="${root}compare/">Compare your options</a>`,
})}

<section class="section section--tight-top">
  <div class="container">
    ${sectionHead({ title: 'What is different about working with us' })}
    <ul class="benefits">
      <li>${icon('layers')}<h3>Built and promoted by the same team</h3><p>The people who build your website and web applications also run the adverts that send customers to them, so nothing is lost between suppliers.</p></li>
      <li>${icon('user')}<h3>One account lead</h3><p>A single person who knows your business, takes your requests and is responsible for the result.</p></li>
      <li>${icon('shield')}<h3>You own everything</h3><p>Code, websites, applications, customer data, design files and ad accounts are in your name from the first day.</p></li>
      <li>${icon('calendar')}<h3>No long-term contract</h3><p>Ongoing services run month to month. We keep clients by doing good work, not by tying them in.</p></li>
    </ul>
  </div>
</section>

<section class="section section--sand">
  <div class="container split">
    <div class="split__media frame frame--left">${photo(root, 'team-board', 'A team planning work on a whiteboard with sticky notes')}</div>
    <div class="split__copy">
      <h2>Dedicated service, not a ticket queue</h2>
      <p class="lead">You should never have to chase for an update or explain your business twice.</p>
      ${checkList([
        'A named account lead for your business',
        'A shared request list showing what is queued, in progress and delivered',
        'Builds planned in weekly milestones, with a working version to try at each one',
        'Smaller requests delivered within two to three working days',
        'A progress update every week',
        'Revisions included until you approve the work',
        'Plain-language reports on what was done and what it achieved',
      ])}
      <div class="actions">${arrowLink(`${root}how-it-works/`, 'See how it works step by step')}</div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split split--flip">
    <div class="split__media frame">${photo(root, 'web-code', 'Code on a laptop screen')}</div>
    <div class="split__copy">
      <h2>Specialists for each discipline</h2>
      <p class="lead">Your website is built by web developers, your booking system or point of sale by application developers, and your campaigns are run by an advertising specialist. Video editors and graphic designers supply the visuals. Your account lead brings the right people to each request.</p>
      <ul class="points">
        <li><h3>Consistent by design</h3><p>Everyone works from your branding kit and the same plan, so your website, applications and adverts look and sound like one business.</p></li>
        <li><h3>Cover when someone is away</h3><p>Your work does not stop for holidays or sickness, because it never depends on one person.</p></li>
      </ul>
      <div class="actions">${arrowLink(`${root}work/`, 'See what we deliver')}</div>
    </div>
  </div>
</section>

${ctaBand(root)}`,
};

/* ---------- How it works ---------- */

const howTrail = [...whyTrail, { label: 'How it works', path: 'how-it-works/' }];

const howDetail = [
  {
    more: 'We ask about your customers, what you have tried and what a good result looks like. You can ask anything about how we work. By the end you will know which services we would suggest and why.',
    you: 'Share your website and social media links, and tell us what you would like to be different in six months.',
  },
  {
    more: 'Within a few working days you receive a written proposal: what we will do, what you will receive, the timeline and the price. If it is not right, we adjust it. There is no obligation to accept.',
    you: 'Read it, ask questions and tell us what to change.',
  },
  {
    more: 'Your account lead sets up a shared request list and a shared folder, gathers logins and brand files, and agrees the first priorities with you. Access is always granted on accounts in your name.',
    you: 'Introduce the person who approves work, and send your logo, brand files and any existing content.',
  },
  {
    more: 'Requests are worked through in the order you set. Most arrive within two to three working days; larger projects are planned in weekly milestones. Each week you receive a short update on what was delivered and what is next.',
    you: 'Review the work, ask for changes and keep your request list in priority order.',
  },
];

export const howPage = {
  path: 'how-it-works/',
  title: 'How it works: from free consultation to delivered work',
  description:
    'The four stages of working with HAPEXE: a free consultation, a written proposal, onboarding with your account lead, then regular delivery and review.',
  schema: [breadcrumbSchema(howTrail), faqSchema(faqGroups[1].items)],
  render: (root) => `
${pageHero(root, {
  trail: howTrail,
  title: 'How it works: four stages from first conversation to delivered work',
  intro: 'No pitch, no pressure and no surprises. This is exactly what happens after you ask for a consultation.',
})}

<section class="section section--tight-top">
  <div class="container">
    <ol class="timeline">
      ${howSteps
        .map(
          (step, i) => `
      <li class="timeline__item">
        <span class="timeline__n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <div class="timeline__body">
          <h2>${step.title}</h2>
          <p class="lead">${step.text}</p>
          <p>${howDetail[i].more}</p>
          <p class="timeline__you"><strong>What we need from you:</strong> ${howDetail[i].you}</p>
        </div>
      </li>`
        )
        .join('')}
    </ol>
  </div>
</section>

<section class="section section--sand">
  <div class="container split">
    <div class="split__media frame frame--left">${photo(root, 'team-highfive', 'Two colleagues celebrating at a desk')}</div>
    <div class="split__copy">
      <h2>What a normal week looks like</h2>
      <p class="lead">Once you are set up, working with us takes very little of your time.</p>
      <ul class="points">
        <li><h3>Add requests when you think of them</h3><p>Send them to your account lead or add them to the shared list. There is no limit on how many you can queue.</p></li>
        <li><h3>Review work as it arrives</h3><p>You receive a link to each finished piece. Approve it or say what to change.</p></li>
        <li><h3>Read one weekly update</h3><p>A short summary of what was delivered, what is in progress and anything we need from you.</p></li>
      </ul>
    </div>
  </div>
</section>

<section class="section">
  <div class="container faq-split">
    <div>
      <h2>Questions about working together</h2>
      ${arrowLink(`${root}faq/`, 'All frequently asked questions')}
    </div>
    ${faqList(root, faqGroups[1].items)}
  </div>
</section>

${ctaBand(root, { title: 'Start with stage one. The consultation is free.' })}`,
};

/* ---------- Compare ---------- */

const compareTrail = [...whyTrail, { label: 'Compare your options', path: 'compare/' }];

const compareRows = [
  ['Skills covered', 'Websites, web applications, advertising, video and design in one team', 'One or two per person hired', 'One per freelancer', 'Varies; often split across departments'],
  ['Who coordinates the work', 'Your account lead', 'You or a manager', 'You, across several people', 'An account manager'],
  ['Getting started', 'After a free consultation and a short onboarding', 'After recruitment and notice periods', 'Quickly, one freelancer at a time', 'After a pitch and contract process'],
  ['Holidays and sickness', 'Covered by the team', 'Work pauses or others cover', 'Work pauses', 'Covered by the agency'],
  ['Commitment', 'Month to month', 'Employment contract', 'Per project', 'Often a fixed-term retainer'],
  ['Brand consistency', 'One team working from one set of guidelines', 'Good within the skills you hire', 'Depends on your briefing', 'Good within one agency'],
  ['Ownership of files and accounts', 'Yours', 'Yours', 'Depends on the agreement', 'Depends on the contract'],
];

export const comparePage = {
  path: 'compare/',
  title: 'Compare your options: HAPEXE, in-house hires, freelancers and agencies',
  description:
    'A fair comparison of four ways to get a website, web applications and advertising done: HAPEXE, hiring in-house, using freelancers or retaining a traditional agency.',
  schema: [breadcrumbSchema(compareTrail)],
  render: (root) => `
${pageHero(root, {
  trail: compareTrail,
  title: 'Four ways to get your website, applications and advertising done, compared',
  intro: 'There is no single right answer. This is an honest look at how HAPEXE compares with hiring in-house, using freelancers or retaining a traditional agency.',
})}

<section class="section section--tight-top">
  <div class="container">
    <div class="table-wrap" role="region" aria-label="Comparison table" tabindex="0">
      <table class="compare">
        <thead>
          <tr><th scope="col"><span class="visually-hidden">What is compared</span></th><th scope="col" class="compare__us">HAPEXE</th><th scope="col">In-house hire</th><th scope="col">Freelancers</th><th scope="col">Traditional agency</th></tr>
        </thead>
        <tbody>
          ${compareRows
            .map(([label, us, ...others]) => `<tr><th scope="row">${label}</th><td class="compare__us">${us}</td>${others.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    ${sectionHead({ title: 'When another option is the better choice', text: 'We would rather tell you now than after you have signed up.' })}
    <ul class="benefits benefits--plain">
      <li><span class="benefits__n" aria-hidden="true">01</span><h3>Hire in-house when one discipline is a full-time job</h3><p>If you need a developer or a designer on site every day, an employee who lives in your business is hard to beat.</p></li>
      <li><span class="benefits__n" aria-hidden="true">02</span><h3>Use a freelancer for a single, well-defined task</h3><p>For one landing page, one logo or one video with a clear brief, a good freelancer is simple and direct.</p></li>
      <li><span class="benefits__n" aria-hidden="true">03</span><h3>Retain an agency for very large campaigns</h3><p>National media buying, television production and large events call for an agency built for that scale.</p></li>
      <li><span class="benefits__n" aria-hidden="true">04</span><h3>Choose HAPEXE when you need several skills, steadily</h3><p>If you need a website, the applications behind it and advertising that keeps bringing customers, without building and managing a department, that is what we are for.</p></li>
    </ul>
  </div>
</section>

${ctaBand(root, { title: 'Not sure which option suits you? Ask us. The consultation is free.' })}`,
};

/* ---------- What we deliver ---------- */

const workTrail = [...whyTrail, { label: 'What we deliver', path: 'work/' }];

export const workPage = {
  path: 'work/',
  title: 'What we deliver for each service',
  description:
    'The finished work you receive from HAPEXE for websites, web applications, digital advertising, video editing and graphic design, and what you own afterwards.',
  schema: [breadcrumbSchema(workTrail)],
  render: (root) => `
${pageHero(root, {
  trail: workTrail,
  title: 'What you receive, service by service',
  intro: 'Clear deliverables make it easy to judge whether the work was done well. These are the things you can expect to hold in your hands, or see live, for each service.',
})}

${services
  .map(
    (s, n) => `
<section class="section${n % 2 ? ' section--sand' : ' section--tight-top'}">
  <div class="container split${n % 2 ? ' split--flip' : ''}">
    <div class="split__media frame${n % 2 ? '' : ' frame--left'}">${photo(root, s.image2, '')}</div>
    <div class="split__copy">
      <h2>${s.name}</h2>
      <p class="lead">${s.summary}</p>
      ${checkList(s.included.slice(0, 6), 'checks--two')}
      <div class="actions">${arrowLink(`${root}services/${s.slug}/`, `About ${s.short.toLowerCase()}`)}</div>
    </div>
  </div>
</section>`
  )
  .join('')}

<section class="section section--navy">
  <div class="container band">
    <div>
      <h2>Would you like to see examples from your industry?</h2>
      <p>Tell us what you are considering and we will bring relevant samples to your consultation.</p>
    </div>
    ${consultButton(root)}
  </div>
</section>`,
};
