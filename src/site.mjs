// Site-wide settings and navigation. Edit here, then run `npm run build`.

export const site = {
  name: 'HAPEXE',
  // Public address of the site, without a trailing slash. Used for canonical
  // links, the sitemap and social sharing. Change it when a custom domain is set.
  url: 'https://juditho16.github.io/hapexe',
  email: 'hello@hapexe.com',
  hours: 'Monday to Friday, 9am to 6pm',
  replyTime: 'one working day',
  // Where the consultation and contact forms are sent. Paste the form address
  // from a form service (for example Formspree or Web3Forms) to receive
  // requests directly. While this is empty, the forms open the visitor's email
  // app with the request filled in, addressed to `email` above.
  formEndpoint: '',
  // One line saying what the company is, shown in the bar above the header.
  strapline: 'Websites, web applications and digital advertising for growing businesses',
  tagline: 'Websites, web applications and digital advertising, with video editing and graphic design from the same team.',
  social: [
    // Add real profile links here and they appear in the footer, e.g.
    // { label: 'Instagram', href: 'https://instagram.com/yourhandle' },
  ],
};

// The two tiers of service, in the order they are shown everywhere: the three
// core services HAPEXE leads with, then the creative services offered
// alongside them. Which tier a service belongs to is set by `tier` in
// src/content/services.mjs.
export const serviceTiers = [
  { id: 'core', tier: 'main', title: 'Core services', text: 'What we are hired for most: getting your business found online, giving it the systems to take bookings and orders, and bringing customers to both.' },
  { id: 'creative', tier: 'side', title: 'Creative services', text: 'Video and design from the same team, on their own or in support of your website, applications and adverts.' },
];

export const whyLinks = [
  { href: 'why-hapexe/', title: 'Why HAPEXE', text: 'One team for your website, web applications and advertising.' },
  { href: 'how-it-works/', title: 'How it works', text: 'From free consultation to delivered work, step by step.' },
  { href: 'compare/', title: 'Compare your options', text: 'HAPEXE next to hiring, freelancers and agencies.' },
  { href: 'work/', title: 'What we deliver', text: 'The files and results you receive for each service.' },
];

export const resourceLinks = [
  { href: 'resources/', title: 'Guides', text: 'Practical articles on websites, web applications and advertising.' },
  { href: 'faq/', title: 'Frequently asked questions', text: 'Consultations, working together, ownership and terms.' },
  { href: 'tools/service-finder/', title: 'Service finder', text: 'Answer three questions and see where to start.' },
];

export const companyLinks = [
  { href: 'company/about/', title: 'About HAPEXE', text: 'Who we are and how we work.' },
  { href: 'company/careers/', title: 'Careers', text: 'Work with us as a designer, editor, developer or marketer.' },
  { href: 'company/contact/', title: 'Contact', text: 'Email us or send a message.' },
];

export const legalLinks = [
  { href: 'legal/privacy/', title: 'Privacy policy' },
  { href: 'legal/terms/', title: 'Terms of use' },
  { href: 'legal/cookies/', title: 'Cookie notice' },
];
