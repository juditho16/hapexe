import { site } from '../site.mjs';
import { services } from '../content/services.mjs';
import { icon, pageHero, breadcrumbSchema } from '../lib.mjs';

const UPDATED = '10 December 2026';

const legalPage = ({ slug, title, description, intro, body }) => {
  const trail = [{ label: title, path: `legal/${slug}/` }];
  return {
    path: `legal/${slug}/`,
    title,
    description,
    schema: [breadcrumbSchema(trail)],
    render: (root) => `
${pageHero(root, { trail, title, intro, compact: true })}
<section class="section section--tight-top">
  <div class="container container--narrow">
    <div class="prose">
      <p class="prose__updated">Last updated: ${UPDATED}</p>
      ${body(root)}
    </div>
  </div>
</section>`,
  };
};

export const legalPages = [
  legalPage({
    slug: 'privacy',
    title: 'Privacy policy',
    description: 'How HAPEXE collects, uses and protects the personal information you send through this website.',
    intro: 'What we collect when you use this website, why we collect it and the choices you have.',
    body: (root) => `
<h2>Who we are</h2>
<p>This website is operated by ${site.name}. If you have a question about this policy or about your information, email <a href="mailto:${site.email}">${site.email}</a>.</p>
<h2>Information you give us</h2>
<p>When you request a consultation or send a message, we receive the details you enter: your name, email address, business name, and anything else you choose to include, such as a phone number, website address, preferred date or a description of what you need.</p>
<h2>How we use it</h2>
<ul>
<li>To reply to your request and arrange a consultation.</li>
<li>To prepare a proposal, if you ask for one.</li>
<li>To provide our services, if you become a client.</li>
</ul>
<p>We do not sell your information, and we do not add you to a marketing list unless you ask us to.</p>
<h2>Information collected automatically</h2>
<p>This website does not use analytics or advertising trackers and does not set cookies. Like every website, the company that hosts it keeps standard server logs, which include IP addresses and the pages requested, for security and reliability.</p>
<h2>Who we share it with</h2>
<p>Your details are seen by the ${site.name} team members who handle your request, and by the service providers we rely on to run our email and website. They may only use the information to provide those services to us.</p>
<h2>How long we keep it</h2>
<p>We keep enquiry details for as long as needed to respond and to maintain a record of our dealings with you. If you do not become a client, you can ask us to delete your enquiry at any time.</p>
<h2>Your choices</h2>
<p>You can ask to see the information we hold about you, to have it corrected or to have it deleted. Email <a href="mailto:${site.email}">${site.email}</a> and we will respond within a reasonable time. Depending on where you live, you may also have the right to complain to your local data protection authority.</p>
<h2>Changes to this policy</h2>
<p>If we change how we handle personal information, we will update this page and the date at the top. See also our <a href="${root}legal/cookies/">cookie notice</a>.</p>`,
  }),
  legalPage({
    slug: 'terms',
    title: 'Terms of use',
    description: 'The terms that apply when you use the HAPEXE website.',
    intro: 'The terms that apply when you use this website. Client work is covered by a separate written agreement.',
    body: (root) => `
<h2>Using this website</h2>
<p>This website is provided by ${site.name} to describe our services and to let you get in touch with us. By using it you agree to these terms. If you do not agree, please do not use the website.</p>
<h2>Information on the website</h2>
<p>We work to keep the information here accurate and current, but it is general information and not advice for your particular situation. Descriptions of services are summaries; the scope, timeline and price of any work are set out in a written proposal and agreement between you and ${site.name}.</p>
<h2>Consultations</h2>
<p>A consultation is free and carries no obligation for either side. Requesting one does not create a contract for services.</p>
<h2>Intellectual property</h2>
<p>The text, design and logo on this website belong to ${site.name} or are used with permission. You may share links to our pages and quote short passages with credit. Please do not copy substantial parts of the website without asking first.</p>
<h2>Links to other websites</h2>
<p>Where we link to other websites, we do so for convenience. We are not responsible for their content or for how they handle your information.</p>
<h2>Liability</h2>
<p>We provide this website as it is. To the extent the law allows, ${site.name} is not liable for loss arising from your use of the website or from reliance on its content. Nothing in these terms limits any rights you have that cannot be limited by law.</p>
<h2>Changes</h2>
<p>We may update these terms from time to time. The date at the top shows when they were last changed.</p>
<h2>Contact</h2>
<p>Questions about these terms can be sent to <a href="mailto:${site.email}">${site.email}</a>. Our <a href="${root}legal/privacy/">privacy policy</a> explains how we handle personal information.</p>`,
  }),
  legalPage({
    slug: 'cookies',
    title: 'Cookie notice',
    description: 'This website does not set cookies or use tracking technologies. This notice explains what that means.',
    intro: 'This website does not set cookies. Here is what that means in practice.',
    body: (root) => `
<h2>Cookies on this website</h2>
<p>Cookies are small files that websites store on your device. This website does not set any, which is why you were not shown a cookie banner.</p>
<h2>Analytics and advertising</h2>
<p>We do not use analytics tools, advertising pixels or social media trackers on this website. The fonts and images are served from the website itself, not from third parties.</p>
<h2>Forms</h2>
<p>When you send a consultation request or a message, the details you enter are sent to us so that we can reply. Nothing is stored in your browser afterwards.</p>
<h2>If this changes</h2>
<p>If we add a tool that uses cookies, we will update this notice first and, where the law requires it, ask for your consent. For more on how we handle personal information, see our <a href="${root}legal/privacy/">privacy policy</a>.</p>`,
  }),
];

export const notFoundPage = {
  path: '404.html',
  file: '404.html',
  absolute: true,
  noindex: true,
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  render: (root) => `
<section class="page-hero page-hero--plain">
  <div class="container">
    <h1>We could not find that page</h1>
    <p class="lead">The address may have changed, or the link you followed may be out of date. These pages should help you find what you were looking for.</p>
    <div class="actions">
      <a class="btn btn--primary" href="${root}">Go to the home page</a>
      <a class="btn btn--outline" href="${root}services/">See all services</a>
    </div>
    <ul class="link-rows link-rows--spaced">
      ${services.map((s) => `<li><a href="${root}services/${s.slug}/"><span class="link-rows__name">${s.name}</span><span class="link-rows__text">${s.summary}</span>${icon('arrow')}</a></li>`).join('')}
    </ul>
  </div>
</section>`,
};
