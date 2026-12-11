import { site } from '../site.mjs';
import { services } from '../content/services.mjs';
import { industries } from '../content/industries.mjs';
import { faqGroups } from '../content/faqs.mjs';
import { icon, photo, arrowLink, pageHero, sectionHead, checkList, faqList, ctaBand, faqSchema, breadcrumbSchema, breadcrumb } from '../lib.mjs';

/* ---------- Shared form pieces ---------- */

const field = (label, control, { hint = '', optional = false } = {}) =>
  `<label class="field"><span class="field__label">${label}${optional ? ' <span class="field__opt">optional</span>' : ''}</span>${control}${hint ? `<span class="field__hint">${hint}</span>` : ''}</label>`;

const formShell = (kind, subject, inner, done) => `
<form class="form" data-form="${kind}" data-endpoint="${site.formEndpoint}" data-email="${site.email}" data-subject="${subject}"
  action="mailto:${site.email}?subject=${encodeURIComponent(subject)}" method="post" enctype="text/plain">
  <div class="form__fields">
    ${inner}
    <p class="visually-hidden" aria-hidden="true"><label>Leave this field empty <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" /></label></p>
    <p class="form__error" role="alert" hidden></p>
  </div>
  <div class="form__done" hidden tabindex="-1">
    ${icon('check-circle')}
    <h2>${done}</h2>
    <p data-done-text></p>
  </div>
</form>`;

const consent = (root) =>
  `<p class="form__consent">We use your details only to reply to this request. See our <a href="${root}legal/privacy/">privacy policy</a>.</p>`;

/* ---------- Consultation ---------- */

const consultTrail = [{ label: 'Book a free consultation', path: 'consultation/' }];

export const consultationPage = {
  path: 'consultation/',
  title: 'Book a free consultation',
  description:
    'Book a free 30-minute consultation with HAPEXE about a website, a web application, digital advertising, video editing or graphic design. We reply within one working day.',
  schema: [breadcrumbSchema(consultTrail), faqSchema(faqGroups[0].items)],
  render: (root) => `
<section class="consult">
  <div class="container consult__grid">
    <div class="consult__copy">
      ${breadcrumb(root, consultTrail)}
      <h1>Book a free consultation</h1>
      <p class="lead">Choose the services you are interested in and a date that suits you. We reply within ${site.replyTime} to confirm a time.</p>
      <h2 class="consult__sub">What to expect</h2>
      ${checkList([
        'A 30-minute conversation by video or phone',
        'Questions about your business, customers and goals',
        'A recommendation on which services would help most, and which you do not need yet',
        'A written proposal afterwards, with scope, timeline and price',
      ])}
      <h2 class="consult__sub">What happens next</h2>
      <ol class="mini-steps">
        <li><span aria-hidden="true">01</span>You send this request.</li>
        <li><span aria-hidden="true">02</span>We reply within ${site.replyTime} to confirm a time.</li>
        <li><span aria-hidden="true">03</span>We talk, and you receive a written proposal.</li>
      </ol>
      <div class="consult__media">${photo(root, 'meet-boardroom', 'A team meeting around a table', { sizes: '(min-width: 900px) 40vw, 100vw' })}</div>
    </div>

    <div class="consult__form">
      ${formShell(
        'consultation',
        'Free consultation request',
        `
      <fieldset class="form__group">
        <legend>Which services are you interested in?</legend>
        <div class="choices">
          ${services.map((s) => `<label class="choice"><input type="checkbox" name="Services" value="${s.name}" data-slug="${s.slug}" /><span>${s.short}</span></label>`).join('')}
          <label class="choice"><input type="checkbox" name="Services" value="Not sure yet" data-slug="unsure" /><span>Not sure yet</span></label>
        </div>
      </fieldset>
      <div class="form__row">
        ${field('Full name', '<input type="text" name="Name" autocomplete="name" required />')}
        ${field('Work email', '<input type="email" name="Email" autocomplete="email" required />')}
      </div>
      <div class="form__row">
        ${field('Business name', '<input type="text" name="Business" autocomplete="organization" required />')}
        ${field('Phone', '<input type="tel" name="Phone" autocomplete="tel" />', { optional: true })}
      </div>
      <div class="form__row">
        ${field(
          'Industry',
          `<select name="Industry"><option value="">Select an industry</option>${industries
            .map((i) => `<option value="${i.name}" data-slug="${i.slug}">${i.name}</option>`)
            .join('')}<option value="Another industry" data-slug="other">Another industry</option></select>`
        )}
        ${field('Website or social media link', '<input type="text" name="Website" inputmode="url" autocomplete="url" />', { optional: true })}
      </div>
      <div class="form__row">
        ${field('Preferred date', '<input type="date" name="Preferred date" data-min-today />', { optional: true })}
        ${field(
          'Preferred time',
          '<select name="Preferred time"><option>No preference</option><option>Morning, 9am to 12pm</option><option>Afternoon, 12pm to 3pm</option><option>Late afternoon, 3pm to 6pm</option></select>'
        )}
      </div>
      <fieldset class="form__group">
        <legend>How would you like to talk?</legend>
        <div class="choices">
          <label class="choice"><input type="radio" name="Meeting" value="Video call" checked /><span>Video call</span></label>
          <label class="choice"><input type="radio" name="Meeting" value="Phone call" /><span>Phone call</span></label>
        </div>
      </fieldset>
      ${field('What would you like to achieve?', '<textarea name="Goals" rows="4"></textarea>', { optional: true, hint: 'A sentence or two is enough.' })}
      <button class="btn btn--gold btn--block" type="submit">Request my free consultation</button>
      ${consent(root)}`,
        'Thank you. Your request is on its way.'
      )}
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container faq-split">
    <div>
      <h2>Questions about the consultation</h2>
      ${arrowLink(`${root}faq/`, 'All frequently asked questions')}
    </div>
    ${faqList(root, faqGroups[0].items)}
  </div>
</section>`,
};

/* ---------- About ---------- */

const aboutTrail = [{ label: 'About HAPEXE', path: 'company/about/' }];

export const aboutPage = {
  path: 'company/about/',
  title: 'About HAPEXE',
  description:
    'HAPEXE builds websites and web applications and runs digital advertising for growing businesses, with video editing and graphic design from the same team.',
  schema: [breadcrumbSchema(aboutTrail)],
  render: (root) => `
${pageHero(root, {
  trail: aboutTrail,
  title: 'A web development and advertising team for businesses that would rather be running the business',
  intro: 'HAPEXE brings web developers, application developers and advertising specialists together in one team, with video editors and graphic designers alongside, so owners and managers have one place to go to get found, get booked and get paid online.',
  image: 'team-studio',
  alt: 'A team in a studio discussing a plan at a whiteboard',
  actions: `<a class="btn btn--primary" href="${root}services/">See our services</a>`,
})}

<section class="section section--tight-top">
  <div class="container narrow-block">
    <h2>What we do</h2>
    <p class="lead">We take on the digital work that growing businesses need but rarely have the people for.</p>
    <p>That means three things above all: building and maintaining websites, developing web applications such as online booking, point of sale and e-commerce, and running advertising on social media platforms. We also edit video and design branding kits, logos and banners. Each client has one account lead and a team of specialists behind them.</p>
    <p>We work with businesses in ${industries.slice(0, -1).map((i) => i.name.toLowerCase()).join(', ')} and ${industries.at(-1).name.toLowerCase()}, among others.</p>
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    ${sectionHead({ title: 'What we hold ourselves to' })}
    <ul class="benefits">
      <li>${icon('chat')}<h3>Plain language</h3><p>We explain what we are doing and why in words you would use yourself. Reports say what happened and what we will do next.</p></li>
      <li>${icon('shield')}<h3>Your work is yours</h3><p>Files, accounts, websites and data belong to you. If you ever leave, you take everything with you.</p></li>
      <li>${icon('check-circle')}<h3>Honest advice</h3><p>If you do not need a service yet, we say so. If another kind of supplier would suit you better, we say that too.</p></li>
      <li>${icon('clock')}<h3>Dependable delivery</h3><p>We agree what will be done and when, then keep to it and tell you early if anything changes.</p></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split split--flip">
    <div class="split__media frame">${photo(root, 'team-board', 'A team planning work on a whiteboard with sticky notes')}</div>
    <div class="split__copy">
      <h2>How we are organised</h2>
      <p class="lead">Every client works with an account lead, who draws on specialists in each discipline.</p>
      ${checkList(['Account leads', 'Web developers', 'Web application developers', 'Advertising specialists', 'Video editors', 'Brand and graphic designers'], 'checks--two')}
      <div class="actions">
        ${arrowLink(`${root}how-it-works/`, 'How it works')}
        ${arrowLink(`${root}company/careers/`, 'Work with us')}
      </div>
    </div>
  </div>
</section>

${ctaBand(root)}`,
};

/* ---------- Careers ---------- */

const careersTrail = [{ label: 'Careers', path: 'company/careers/' }];

export const careersPage = {
  path: 'company/careers/',
  title: 'Careers at HAPEXE',
  description:
    'Work with HAPEXE as a web developer, application developer, advertising specialist, video editor, designer or account lead. Send us your portfolio.',
  schema: [breadcrumbSchema(careersTrail)],
  render: (root) => `
${pageHero(root, {
  trail: careersTrail,
  title: 'Work with us',
  intro: 'We are always glad to hear from people who do excellent work in web development, advertising, video, design and client service.',
})}
<section class="section section--tight-top">
  <div class="container split split--top">
    <div class="split__copy">
      <h2>Who we like to hear from</h2>
      ${checkList(['Web developers', 'Web application developers', 'Advertising specialists', 'Video editors and motion designers', 'Brand and graphic designers', 'Account leads'])}
    </div>
    <div class="split__copy">
      <h2>How to introduce yourself</h2>
      <p class="lead">We do not list individual vacancies on this page. Send an introduction and we will keep it on file for when a suitable role opens.</p>
      <ol class="mini-steps">
        <li><span aria-hidden="true">01</span>Email <a href="mailto:${site.email}?subject=Careers">${site.email}</a> with the subject “Careers”.</li>
        <li><span aria-hidden="true">02</span>Include a link to your portfolio or three pieces of work you are proud of.</li>
        <li><span aria-hidden="true">03</span>Tell us which kind of work you want to do more of.</li>
      </ol>
      <div class="actions"><a class="btn btn--primary" href="mailto:${site.email}?subject=Careers">${icon('mail')}Email your introduction</a></div>
    </div>
  </div>
</section>`,
};

/* ---------- Contact ---------- */

const contactTrail = [{ label: 'Contact', path: 'company/contact/' }];

export const contactPage = {
  path: 'company/contact/',
  title: 'Contact HAPEXE',
  description: `Contact HAPEXE by email or send a message. We reply within one working day, ${site.hours}.`,
  schema: [breadcrumbSchema(contactTrail)],
  render: (root) => `
${pageHero(root, {
  trail: contactTrail,
  title: 'Contact us',
  intro: `Send a message and we will reply within ${site.replyTime}. To talk about a project, booking a free consultation is the quickest route.`,
  compact: true,
})}
<section class="section section--tight-top">
  <div class="container consult__grid">
    <div class="consult__copy">
      <ul class="contact-list">
        <li>${icon('mail')}<div><h2>Email</h2><p><a href="mailto:${site.email}">${site.email}</a></p></div></li>
        <li>${icon('clock')}<div><h2>Opening hours</h2><p>${site.hours}</p></div></li>
        <li>${icon('calendar')}<div><h2>New projects</h2><p><a href="${root}consultation/">Book a free consultation</a> and we will confirm a time within ${site.replyTime}.</p></div></li>
        <li>${icon('doc')}<div><h2>Quick answers</h2><p>Most common questions are covered in our <a href="${root}faq/">frequently asked questions</a>.</p></div></li>
      </ul>
    </div>
    <div class="consult__form">
      ${formShell(
        'contact',
        'Website enquiry',
        `
      <div class="form__row">
        ${field('Full name', '<input type="text" name="Name" autocomplete="name" required />')}
        ${field('Email', '<input type="email" name="Email" autocomplete="email" required />')}
      </div>
      ${field('Message', '<textarea name="Message" rows="6" required></textarea>')}
      <button class="btn btn--primary btn--block" type="submit">Send message</button>
      ${consent(root)}`,
        'Thank you. Your message is on its way.'
      )}
    </div>
  </div>
</section>`,
};
