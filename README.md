# Govern AI Aussie — Astro site

## Development
`npm install` then `npm run dev`.

o
## Build and deploy
Set `PUBLIC_SITE_URL` to your real HTTPS domain, then run `npm run build`. The site is hosted on Vercel and deploys from the GitHub repository (settings in `vercel.json`: build command `npm run build`, output directory `dist`). **Do not deploy the source ZIP as a manual upload.**and

## Contact form
The contact form submits to Web3Forms (`https://api.web3forms.com/submit`) with the form name `govern-ai-aussie-contact` and a honeypot. See `WEB3FORMS-SETUP.txt`. In the Web3Forms dashboard, confirm the recipient is `info@digiratina.com` and that verification is complete. Test a real submission and confirm the visitor reaches the thank-you page.

## Launch checks
- Set the actual domain in `PUBLIC_SITE_URL`; placeholder `https://example.com` must not be used for launch.
- Review the Digiratina Singapore address and relationship wording.
- Confirm privacy notice, data collection, and any retention obligations with relevant advisers.
- Validate Australian regulatory statements with an Australian-qualified lawyer and review periodically.
- Confirm brand name, trademark, domain and logo rights.
- Run Lighthouse mobile tests and check all links, forms and structured data.
- Submit the sitemap to Google Search Console.

Content is general information, not legal advice. The readiness checker is not a legal compliance certification.


## Branding and social links
The approved kangaroo motif is included in `public/kangaroo-mark.png` and displayed in the header/footer, with `public/favicon.png` as the favicon. Digiratina LinkedIn, Facebook, Instagram and X links are defined once in `src/data/site.ts` (`SOCIAL`) and rendered by `src/components/SocialLinks.astro` in the footer of every page and on the About and Contact pages. Check these links periodically.


## Project structure
- `src/styles/global.css` — all shared styles and design tokens (colours are WCAG AA checked).
- `src/data/site.ts` — navigation, social links, articles list and shared FAQs.
- `src/components/` — Header, Footer, SocialLinks, PageHero (with breadcrumbs) and Faq (emits FAQPage schema).
- `src/layouts/Base.astro` — SEO meta, Open Graph, JSON-LD (@graph: Organization/ProfessionalService, WebSite, WebPage, BreadcrumbList).
- `src/layouts/Article.astro` — shared layout for insight articles (Article schema, related articles).
- `src/pages/robots.txt.ts` and `src/pages/llms.txt.ts` — generated from `PUBLIC_SITE_URL`. Delete `public/robots.txt` if it still exists.
- Fonts are self-hosted via `@fontsource-variable` (no Google Fonts request).

## SEO / GEO
- Set `PUBLIC_SITE_URL` in Vercel → Project Settings → Environment Variables. The build prints a warning while it is unset.
- `/llms.txt` summarises the business for AI assistants and answer engines.
- The thank-you and 404 pages are `noindex` and excluded from the sitemap.
- Validate structured data with Google's Rich Results Test after launch.

## SEO, analytics and Search Console
See `SEO.md` for environment variables (site URL, Search Console, Bing, GTM/GA4), conversion events, the keyword map and the monthly optimisation routine.
