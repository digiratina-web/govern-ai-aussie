# SEO, GEO and analytics guide

How search, AI discoverability and measurement are set up on this site, and what to do each month.

## 1. Environment variables (Vercel → Project Settings → Environment Variables)

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `PUBLIC_SITE_URL` | **Yes, before launch** | `https://www.example.com.au` | Canonical URLs, sitemap, robots.txt, structured data, social images |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | value from Search Console "HTML tag" | Adds `google-site-verification` meta tag |
| `PUBLIC_BING_SITE_VERIFICATION` | Optional | value from Bing "Meta tag" | Adds `msvalidate.01` meta tag |
| `PUBLIC_GTM_ID` | Optional (preferred) | `GTM-XXXXXXX` | Loads Google Tag Manager |
| `PUBLIC_GA4_ID` | Optional | `G-XXXXXXXXXX` | Loads GA4 directly. Ignored when `PUBLIC_GTM_ID` is set |

Nothing loads unless the variable is set, and invalid ID formats are ignored. Redeploy after changing variables. When GTM or GA4 is enabled, the privacy page automatically switches to the analytics wording.

## 2. Conversion events

Pushed to `window.dataLayer`, or sent with `gtag('event')` when GA4 is loaded directly:

| Event | Where | Use as |
|---|---|---|
| `generate_lead` | `/contact/thank-you/` (only reached after a successful Web3Forms submission) | **Primary conversion** |
| `contact_form_submit` | Contact form submit | Secondary or diagnostic |
| `scope_check_complete` | Scope check result (`result`: likely, possible or unlikely) | Engagement |
| `readiness_check_complete` | Readiness checker result (`score`, `level`, `industry`) | Engagement |

In GA4 (Admin → Events), mark `generate_lead` as a key event. With GTM, create a Custom Event trigger for each event name and a GA4 Event tag.

## 3. Google Search Console checklist

1. Set `PUBLIC_SITE_URL` and deploy on the live domain over HTTPS.
2. In Search Console, add a **Domain property** (DNS TXT record, recommended) or a **URL-prefix property** (HTML tag: set `PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploy).
3. Submit `https://YOUR-DOMAIN/sitemap-index.xml` under **Sitemaps**.
4. Use **URL Inspection** on `/`, `/services/`, `/industries/` and `/insights/app-1-7-automated-decision-privacy-policy/`, then request indexing.
5. After one to two weeks, check **Pages** (indexing), **Enhancements** (breadcrumbs) and **Core Web Vitals**.
6. Confirm `/contact/thank-you/` and `/404` show as "Excluded by noindex". This is expected.
7. Link Search Console to GA4 (GA4 Admin → Product links).

## 4. Bing Webmaster Tools checklist

1. Import the site from Search Console (fastest), or verify with `PUBLIC_BING_SITE_VERIFICATION`.
2. Submit the sitemap. Bing also powers Copilot and some ChatGPT search results.

## 5. Technical setup (already implemented)

- **Canonical** on every indexable page. noindex pages (thank-you, 404) have no canonical.
- **robots.txt** is generated from `PUBLIC_SITE_URL`. It allows all crawlers and explicitly allows search and AI crawlers (Googlebot and Bingbot via `*`, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot and others). No page is disallowed; the thank-you page uses noindex instead, so crawlers can see it.
- **Sitemap** (`@astrojs/sitemap`) excludes noindex pages and uses accurate `lastmod` dates from `LAST_MODIFIED` in `astro.config.mjs`. **Update that date when you meaningfully edit a page.**
- **hreflang** is not used: there is one English version of each page, so hreflang adds nothing. Add it only if separate regional versions are created.
- **Structured data** (JSON-LD `@graph` in `src/layouts/Base.astro`):
  - Organization and ProfessionalService, including services, markets served and the parent company.
  - WebSite, WebPage, AboutPage and ContactPage, plus BreadcrumbList.
  - BlogPosting for articles, with keywords and citations.
  - Service and OfferCatalog on Services and Industries; WebApplication on both tools.
  - DefinedTermSet on the Glossary; ItemList on Insights and Industries.
  - FAQPage where FAQs are visible. Google now shows FAQ rich results mainly for government and health sites, but the markup is valid and helps other search and AI engines.
- **No Person schema** is used because no team profiles are published. Add Person schema with real names and credentials when author bios exist; it strengthens E-E-A-T.
- **llms.txt** and **llms-full.txt** are plain-text summaries for AI assistants. They are optional and are **not** a Google ranking factor; Google uses the normal HTML pages.
- **Performance:** static HTML, self-hosted fonts with preload, responsive WebP images, small scoped JavaScript, and long-cache headers for `/_astro/*` in `vercel.json`. Lighthouse mobile scores 98 to 100 on performance, with CLS of 0.

## 6. Keyword map (one primary topic per page, to avoid cannibalisation)

| Page | Search intent | Primary keyword | Secondary keywords |
|---|---|---|---|
| `/` | Commercial | AI governance Australia | AI governance consultancy, responsible AI, December 2026 privacy changes |
| `/services/` | Commercial | AI governance services | AI risk assessment, AI governance consulting, AI readiness assessment, AI policy development |
| `/industries/` | Commercial | AI governance by industry | AI in financial services, AI in healthcare Australia, AI recruitment compliance, retail AI governance |
| `/australian-ai-regulations/` | Informational | Australian AI regulations | AI laws Australia, Privacy Act AI, Australian AI requirements 2026 |
| `/automated-decision-scope-check/` | Tool | automated decision-making Privacy Act check | APP 1.7 scope, ADM disclosure check |
| `/readiness-checker/` | Tool | AI governance readiness assessment | AI maturity assessment, AI readiness checklist |
| `/insights/december-2026-automated-decisions/` | Informational (overview) | Privacy Act changes December 2026 | automated decision-making Australia, POLA Act 2024 |
| `/insights/app-1-7-automated-decision-privacy-policy/` | Informational (how-to) | APP 1.7 privacy policy | automated decision disclosure wording |
| `/insights/ai-governance-checklist/` | Informational | AI governance checklist | AI governance framework Australia, responsible AI checklist |
| `/insights/how-to-build-an-ai-register/` | Informational | AI register | AI inventory, AI use case register |
| `/insights/ai-policy-essentials/` | Informational | AI policy for business | what an AI policy should include, AI acceptable use policy, AI governance policy |
| `/insights/shadow-ai-staff-generative-ai/` | Informational | shadow AI | ChatGPT use at work, generative AI policy for staff |
| `/insights/ai-vendor-due-diligence-questions/` | Informational | AI vendor due diligence | AI procurement checklist, third-party AI risk |
| `/insights/iso-42001-australia/` | Informational | ISO 42001 Australia | ISO 42001 certification, AI management system |
| `/insights/nist-ai-rmf-vs-iso-42001/` | Informational (comparison) | NIST AI RMF vs ISO 42001 | NIST AI Risk Management Framework Australia, ISO 42001 vs NIST AI RMF, AI risk management framework, choosing an AI governance framework |
| `/glossary/` | Informational | AI governance glossary | AI governance terms, ADM definition |
| `/about/` | Navigational | Govern AI Aussie | Digiratina AI governance |
| `/contact/` | Transactional | contact AI governance consultant | book AI governance consultation |

The December 2026 overview and the APP 1.7 guide are intentionally different: one explains *what changed*, the other explains *how to write the privacy policy*. Keep them cross-linked and do not merge their topics.

## 7. Content ideas (topic clusters to add next)

- **Automated decisions cluster:** an ADM inventory template; "human in the loop" and APP 1.7; worked examples by industry.
- **Generative AI cluster:** AI scribes in healthcare; using Copilot and ChatGPT Enterprise safely; privacy impact assessments for generative AI.
- **Standards cluster:** NIST AI RMF compared with ISO/IEC 42001; Australia's AI guidance explained.
- **International:** "Does the Australian Privacy Act apply to my overseas business?" (UK, US, Singapore, Sri Lanka). Only create country pages if there is genuinely different content for each country.
- **Trust:** team bios with real credentials, and case studies or testimonials once real, approved examples exist.

## 8. Monthly routine

1. **Search Console:** review queries with impressions but low click-through rate, and improve those titles and descriptions. Check that no important page has dropped out of the index.
2. **GA4:** review `generate_lead` counts and conversion rate by landing page.
3. **Content:** publish or refresh one or two articles, and update `LAST_MODIFIED` and the article `modified` date.
4. **Regulatory check:** review OAIC and legislation updates, and amend affected pages, including the dates on `/australian-ai-regulations/`.
5. **Technical:** run Lighthouse (mobile) on the homepage and one article, check for broken links, and make sure `npm run build` passes.
6. **AI visibility:** ask ChatGPT, Perplexity and Google AI Overviews the questions answered on the site, such as "What is APP 1.7?" or "Does every Australian business need AI certification by December 2026?". Check whether the site is cited, and strengthen pages that are not.
