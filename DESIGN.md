# HAPEXE — Design file

The single source of truth for how the HAPEXE website looks. Update this file whenever a design decision changes.

Direction: **product-grade, Raycast-like** — crisp "window" surfaces, keyboard-first interactions, a working command palette — in **both light and dark mode**. Depth comes from borders, inner highlights and shadows, never gradients.

## Principles

1. **Professional, not decorative.** Every element must help a buyer understand the offer, the price or the next step.
2. **Two equal themes.** Light (white first) and dark are both first-class. Every colour is a token; never hard-code a colour that should change with the theme.
3. **Orange is for action.** Orange marks buttons, active states and small highlights — never large background areas.
4. **Specific copy.** Headlines say what is offered (services, price, terms), not slogans.
5. **Real content only.** No invented testimonials, ratings or client logos. Figures and case-study results must be real before launch.
6. **Works without JS.** Content is never hidden behind JavaScript. JS-only controls (theme toggle, Ctrl K hint) are hidden when JS is off.

## Theme

- `data-theme="light" | "dark"` on `<html>`, set by an inline script in `<head>` before paint (no flash).
- Order: saved choice (`localStorage['hapexe-theme']`) → system setting (`prefers-color-scheme`). Without a saved choice the site follows live system changes.
- Without JS, `@media (prefers-color-scheme: dark)` applies the dark tokens.
- Header toggle: moon icon in light mode, sun icon in dark mode; `aria-label` says what it switches to.

## Colour tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#0B0C0E` | Page background |
| `--bg-2` | `#F7F6F3` | `#101114` | Alternate sections, footer |
| `--surface` | `#FFFFFF` | `#15161A` | Windows, tiles, form |
| `--surface-2` | `#F3F2EE` | `#1D1E23` | Active rows, keycaps, icon tiles |
| `--border` | `#E6E4DF` | `#26272D` | Dividers, window borders |
| `--border-strong` | `#D4D1CA` | `#35363D` | Inputs, secondary buttons |
| `--ink` | `#16181D` | `#F4F4F5` | Headings, key text |
| `--text` | `#3D4048` | `#C3C5CB` | Body text |
| `--muted` | `#6B6E76` | `#8A8D95` | Secondary text, labels |
| `--orange` | `#F4511E` | `#F4511E` | Brand accent (matches logo): primary buttons, active states |
| `--orange-hover` | `#D9430F` | `#FF6A3A` | Button hover |
| `--orange-text` | `#D9430F` | `#FF7D4F` | Orange text (contrast-safe per theme) |
| `--orange-soft` | `#FDF0EB` | `#2A1912` | Tick backgrounds, selected chips |
| `--hi` | white 70% | white 6% | 1px inner top highlight on windows |

No gradients anywhere — text, backgrounds, overlays or shadows.

## Typography

- **Headings:** Inter Tight, weight 600 (logo wordmark 700, letter-spacing 0.08em).
- **Body and UI:** Inter, weights 400 / 500 / 600.
- Both from Google Fonts. No display, novelty or italic-serif accent fonts.

| Style | Size | Line height | Tracking |
|---|---|---|---|
| H1 (hero) | 2.1rem → 3.25rem (fluid) | 1.12 | −0.02em |
| H2 (section) | 1.75rem → 2.4rem (fluid) | 1.15 | −0.02em |
| H3 | 1.0625rem – 1.375rem | 1.3 | −0.02em |
| Body | 1rem | 1.6 | 0 |
| Small / labels | 0.75rem – 0.875rem | 1.5 | 0 |
| Prices | 1.75rem – 2.25rem, tabular numbers | 1.1 | −0.02em |

Display sizes stay restrained: nothing larger than 3.25rem.

## Layout

- Content width: 1200px max, 24px side margin (16px on phones). Header height 68px.
- Breakpoints: 1080px, 900px (single column, mobile menu), 600px (phone).
- Radius: 7px buttons/inputs/keycaps, 12px tiles and cards, 16px windows. Logo mark is a full circle.

## Components

- **Window surface (`.window`):** `--surface` fill, 1px `--border`, inner top highlight (`inset 0 1px 0 var(--hi)`) and layered shadow. Used for the palette, service tiles, featured plan, plan builder, board and contact form. No traffic-light dots or URL bars.
- **Keycaps (`.kbd`):** small `--surface-2` keys with a 1px bottom shadow. Used for Ctrl/Cmd K, Enter, Esc, ↑↓. Shows "Cmd" on Mac, "Ctrl" elsewhere.
- **Header:** sticky, logo, five links, "Request Ctrl K" hint, theme toggle, orange "Book a call".
- **Logo:** HAPEXE mark inside a white circle with a 1px border (white in both themes), then the "HAPEXE" wordmark.
- **Buttons:** primary = orange fill, white text; secondary = surface with border. Height 38 / 44 / 52px.
- **Icons:** line icons (inline SVG sprite, `currentColor`). Never emoji or Unicode symbols as icons.
- **Hero gallery:** two rows of 4:3 work photos drifting right to left (64s and 80s loops), pure CSS, pauses on hover, static under reduced motion.
- **Command palette (Studio section):** a real, working palette. Search field, "Popular requests" list (fixed 312px height so the window never resizes while filtering), footer with status and keycap hints. Type to filter (titles + category keywords, e.g. "shop", "tiktok"), ↑/↓ to move, Enter to add, Esc to clear, Ctrl/Cmd K from anywhere focuses it. Self-types example requests until the visitor interacts. Tilts from 16° flat as it scrolls in, slight pointer tilt; no motion under reduced motion.
- **Services (bento):** six tiles on a 6-column grid — wide/normal/half spans so rows are never three identical cards. Each tile: icon tile, title, one line, three ticks, "From $X / month". Lifts 3px on hover.
- **Request board:** queued / in progress / delivered columns, cards move with a FLIP animation while in view.
- **Pricing:** plans stacked as horizontal rows; the recommended plan is a window with an orange left border and a plain "Recommended" label. Monthly/quarterly toggle. Custom plan builder with chips.
- **Forms:** labels above fields, 44px inputs, orange focus ring, inline error message.

## Imagery

- Real photography only (currently Unsplash, stored in `assets/img/`). No illustrations or SVG drawings as sample images.
- Replace stock photos with HAPEXE's own work before launch.

## Banned patterns

- Tracked uppercase eyebrow labels with a dash
- Pill badges, "spots left" pulse dots, tilted or spinning stickers
- Gradients of any kind (including Raycast-style glow backgrounds)
- Fake browser/window chrome (traffic-light dots, URL bar)
- Three identical cards in a row
- Emoji or Unicode glyphs as icons
- Slogan headlines that don't say what is offered
- Quirky display fonts or italic-serif accent words
- Fake testimonials, ratings, avatars or client logos
- Oversized display type
- Loading screens, custom cursors, magnetic buttons, rotating words

## Files

- `index.html` — page content; inline head script sets the theme
- `css/style.css` — all styles; light and dark tokens at the top match this file
- `js/main.js` — enhancements (theme toggle, palette, board, horizontal work scroll, pricing toggle, builder, FAQ, form). The page is fully usable without it.
- `assets/img/` — photos, `logo-mark.png`, `favicon.png`
- `HAPEXE-LOGO.png` — original logo file
