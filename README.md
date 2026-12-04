# Whitelab website

Static site for whitelab.work — Home, Studio and four project pages (Client 01–04), designed in Figma (page "Website – Home v4").

## Structure
- `index.html`, `studio.html`, `client-01…04.html` — generated pages
- `assets/site.css`, `assets/pages.css`, `assets/site.js` — styles and behaviour (clocks, menu, accordion, form, copy email)
- `assets/img/` — project images (WebP)
- `src/build.mjs` — page templates and content. Edit content here, then run `node src/build.mjs` to regenerate the HTML.

## Start a Project form
Set `FORM_ENDPOINT` at the top of `assets/site.js` to a form service URL to receive briefs. While it is empty, Send opens an email with the brief filled in.

## Hosting
Plain static files, no build step needed to deploy (GitHub Pages or Cloudflare Pages, root folder).
