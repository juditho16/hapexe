# HAPEXE — Design file

The single source of truth for how the HAPEXE website looks. Update this file whenever a design decision changes.

Direction: **an established, premium service business** — the structure of a large B2B marketing site (many pages, clear menus, one repeated call to action) with the calm, rich look of a luxury hotel group: deep navy, warm ivory, brass detail, serif headings and real photography.

## Principles

1. **Explain first, ask last.** The first screen of every page says what the page is about; on the home page that means what HAPEXE is and its three core services. "Book a free consultation" appears once in the header and once at the end of the page, never repeated side by side. Buttons at the top of a page lead to information (services, how it works), not to booking. No prices, plans or packages appear anywhere on the site.
2. **Specific copy.** Headlines say what is offered. No slogans.
3. **Three core services lead; two creative services follow.** The core services are website development, web application development (online booking, point of sale, e-commerce) and digital advertising on social media platforms, always in that order. Video editing and graphic design and branding are creative services: always listed after the core three and always visibly smaller (quieter cell, smaller row, second section). The five are never presented as equals, and social media management is not a service.
4. **Real content only.** No invented testimonials, ratings, client names, logos, figures or team members.
5. **Works without JavaScript.** Content, menus (mobile menu and FAQs use `<details>`), links and forms all work with scripts off.
6. **No gradients.** Depth comes from solid colour, hairlines and one soft shadow.
7. **Light first.** Ivory and sand carry the pages. Navy is used for the top bar, one band per page, the closing call to action and the footer.

## Colour

| Token | Value | Use |
|---|---|---|
| `--navy-950` | `#081220` | Top bar, footer |
| `--navy-900` | `#0C1A2E` | Navy bands, closing call to action, dark buttons, selected choices |
| `--navy-700` | `#1D3557` | Dark button hover |
| `--ivory` | `#FBF9F5` | Page background |
| `--sand` | `#F3EEE5` | Page headers, alternate sections, menu promo |
| `--white` | `#FFFFFF` | Header, forms, panels |
| `--line` / `--line-strong` | `#E4DDD0` / `#CBC1AE` | Hairlines, input borders |
| `--ink` | `#0F1B2D` | Headings, key text |
| `--text` | `#3C4656` | Body text |
| `--muted` | `#636C7A` | Secondary text |
| `--brass` | `#B08D4C` | Decorative lines: photo frames, link underlines, panel top borders |
| `--brass-text` | `#86621F` | Brass used as text or icons on light backgrounds (passes contrast) |
| `--brass-light` | `#DCC08A` | Brass on navy |
| `--gold` / `--gold-hover` | `#C9A45C` / `#D8B872` | The consultation button, with navy text |

What the colours mean: **navy** for trust and depth, **ivory** for calm and space, **brass** for craft. Gold is reserved for the consultation button so the main action is always the same colour; other buttons are navy or outlined.

The logo keeps its original black and orange and always sits inside a white circle.

## Typography

- **Headings (H1, H2, large names and numerals):** Newsreader, weight 500. A professional text serif; never italic, never mixed into sans headlines as an accent.
- **Everything else:** Inter, weights 400 / 500 / 600.
- Both are self-hosted variable fonts in `assets/fonts/` (no third-party font requests).

| Style | Size | Line height |
|---|---|---|
| H1 home | 2.125rem → 3.375rem (fluid) | 1.1 |
| H1 inner pages | 2rem → 3rem (fluid) | 1.1 |
| H2 | 1.75rem → 2.5rem (fluid) | 1.15 |
| H3 | 1.0625rem – 1.1875rem, Inter 600 | 1.35 |
| Lead paragraph | 1.125rem | 1.6 |
| Body | 1rem | 1.65 |
| Small | 0.8125rem – 0.875rem | 1.5 |

## Layout

- Content width 1200px, 24px side margin (18px on phones). Header 76px (66px on phones), sticky; the top bar scrolls away.
- Breakpoints: 1040px (menus collapse into the mobile menu), 900px (two-column blocks stack), 640px (phone).
- Corners are nearly square: 3px on buttons and inputs, 0 on photos and panels.
- Sections alternate ivory and sand. Lists are separated by hairlines rather than boxed into cards.

## Components

- **Top bar:** navy strip with one line saying what the company is, opening hours and email.
- **Header:** logo, five menus (Services, Industries, Why HAPEXE, Resources, Company), gold consultation button. Each menu opens a full-width panel with titled columns and a photo promo (in Services, the core column is wider with serif names, the creative column is plain); it opens on hover or keyboard focus and closes with Escape. Each menu label is also a link to that section's main page.
- **Mobile menu:** a `<details>` panel with one collapsible group per menu.
- **Service strip (home):** one row of icon links on the bottom edge of the opening section. The three core services come first in wide white cells; the two creative services follow in narrower sand cells with lighter text.
- **Core service blocks (services page):** one large photo-and-copy block per core service, numbered 01–03 and alternating sides. Creative services sit below in a two-up row of smaller cards.
- **Home service list:** photo rows for the three core services, then two plain link rows under “Creative services from the same team”.
- **Booking bar (end of home):** Service, Industry, Preferred date and a button. It passes the choices to the consultation form.
- **Photo frame (`.frame`):** photo with a 1px brass outline offset 18px behind it.
- **Service rows, link rows:** thumbnail or serif name, one line of text, arrow. Hairline between rows.
- **Benefit grid:** two columns separated by hairlines, brass line icon or serif numeral.
- **Steps / flow / timeline:** serif brass numerals 01–04.
- **Industry tiles:** rows of two photos with alternating widths (7/5, then 5/7).
- **FAQ:** `<details>` with a brass plus that becomes a minus.
- **Closing call to action:** navy panel with heading, gold button, three ticked facts and a photo.
- **Forms:** white panel with a brass top border, labels above fields, 48px inputs, choice buttons that turn navy when selected.
- **Icons:** one inline SVG sprite of 24px line icons using `currentColor`. Never emoji or text symbols.
- **Motion:** only the photo strip on the home page (pure CSS, pauses on hover) and small hover transitions. All motion stops under "reduce motion".

## Imagery

- Real photography only (currently Unsplash). Originals live in `src/images/`; run `npm run images` to produce the web versions in `assets/img/`.
- Replace stock photos with HAPEXE's own work and people before launch where possible.

## Not used on this site

- Prices, plans or packages
- Gradients of any kind
- Invented testimonials, ratings, client logos, case-study figures or team portraits
- Tracked uppercase eyebrow labels, pill badges, stickers
- Three identical cards in a row
- Emoji or text symbols as icons
- Fake browser windows around mock-ups
- Slogan headlines, novelty fonts, italic accent words, oversized type
- Loading screens, custom cursors, scroll-triggered reveals that hide content

## Files

See `README.md` for how the site is built and edited.
