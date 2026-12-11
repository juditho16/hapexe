# HAPEXE website

A static website: plain HTML, CSS and a little JavaScript, with no framework. The pages are generated from the content in `src/` by a small build script, so the header, menus and footer are written once and every page stays consistent.

## View it

Open `index.html` in a browser (Chrome, Edge, Safari or Firefox). Every link works straight from the folder.

To preview it the way it runs online:

```
npm run serve
```

then open http://localhost:4173.

## Change it

1. Edit the content or templates in `src/` (see the table below).
2. Run `npm run build`.
3. Refresh the browser.

Requires Node.js 20 or newer. There is nothing to install.

Do not edit the `.html` files directly: they are rewritten on every build.

| To change | Edit |
|---|---|
| Email, opening hours, site address, social links, where forms are sent | `src/site.mjs` |
| A service (text, benefits, steps, questions) or add one. `tier: 'main'` makes it a core service, `tier: 'side'` a creative one | `src/content/services.mjs` |
| An industry, or add one | `src/content/industries.mjs` |
| A guide, or add one | `src/content/articles.mjs` |
| General questions and answers | `src/content/faqs.mjs` |
| Header menus and footer | `src/layout.mjs` |
| Page layouts | `src/pages/` |
| Colours, fonts, spacing | `css/site.css` (rules in `DESIGN.md`) |
| Form sending, service finder | `js/site.js` |

Adding a service, industry or guide creates its page and adds it to the menus, footer, sitemap and related pages automatically. The build stops with a message if any internal link points to a page that does not exist.

## Photos

Put the original `.jpg` in `src/images/`, then run:

```
npm run images
```

This needs Python with the Pillow package. It writes two optimised sizes of each photo to `assets/img/` and records their dimensions in `src/images.json`. Refer to a photo in the content by its file name without the extension.

## Forms

The consultation and contact forms have no server of their own.

- **Until a form address is set**, sending a form opens the visitor's email app with the request filled in, addressed to the email in `src/site.mjs`. The visitor has to press send.
- **To receive requests directly**, create a form with a form service (for example Formspree or Web3Forms), paste its address into `formEndpoint` in `src/site.mjs`, and rebuild. Then update `legal/privacy` in `src/pages/legal.mjs` to name that provider.

## Before going live

- Set `url` in `src/site.mjs` to the final address of the site.
- Check the privacy policy, terms and cookie notice with a legal adviser and add the company's registered details.
- If analytics or any other tracking is added later, update the cookie notice first.

## Publishing

The site is served by GitHub Pages from the root of the `main` branch. Build, commit the result and push.
