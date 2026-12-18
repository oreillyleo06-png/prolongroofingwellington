# Prolong Roofing website

prolongroofing.co.nz. Built with Vite, React and TanStack Router, and hosted on Netlify.

## How it builds

`npm run build` does three things:

1. Builds the site's JavaScript and CSS into `dist/`.
2. Builds a server copy of the pages into `dist-ssr/`.
3. Runs `scripts/prerender.mjs`, which writes every page as real HTML (`dist/index.html`, `dist/gutter-cleaning.html`, and so on), plus `sitemap.xml` and `404.html`.

Because every page is real HTML, Google and AI search tools can read the whole site without running JavaScript.

## Where to change things

- Business details (phone number, address, service areas): `src/content/site.ts`
- Services: `src/content/services.ts`
- FAQs (these also feed the FAQ schema): `src/content/faqs.ts`
- Page titles, descriptions and schema: `src/content/seo.ts`
- Gutter cleaning photos and testimonial: `src/content/gutter.ts`

When you add a new page, also add it to `pages` in `src/content/seo.ts`. That gives it a title and description, and puts it in the sitemap.

## Quote form

The quote form is sent through Netlify Forms (the form is called `quote`). In Netlify, form detection must be turned on under **Forms**. Set up the email notification there so enquiries reach Darryl.

## Don't edit this in Lovable

The project has moved on from Lovable's setup. Changes made in Lovable could undo the pre-rendering.
