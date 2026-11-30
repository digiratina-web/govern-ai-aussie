# Govern AI Aussie: Project Instructions

Claude reads this file at the start of every session. Follow it strictly.

## 1. What this project is
Govern AI Aussie is a lead-generation website for an AI governance consultancy serving
Australian organisations. Tagline: "Responsible AI. Confident Business."
It is a Digiratina Technology Solutions (Singapore) company, its services are delivered by Digiratina, and it draws on Digiratina's engineering
expertise. It is NOT an independently certified Australian AI compliance authority, and the
site must never imply that it is.

- Primary market: Australia. Also supports organisations in the UK, US, Singapore and Sri Lanka
  that serve Australian customers or handle Australian personal information.
- Core topics: AI governance, AI risk assessment, AI policy, AI registers, automated
  decision-making under the Privacy Act (including the changes starting 10 December 2026),
  ISO/IEC 42001, shadow AI, AI vendor due diligence.
- Primary conversion: a successful contact form enquiry (event `generate_lead`).

## 2. Tech and hosting
- Astro 5 static site, deployed on Vercel from GitHub (config in vercel.json).
- Environment variables are set in Vercel (Project Settings, Environment Variables): PUBLIC_SITE_URL,
  PUBLIC_GOOGLE_SITE_VERIFICATION, PUBLIC_BING_SITE_VERIFICATION, PUBLIC_GTM_ID, PUBLIC_GA4_ID.
- Known documentation mismatch: README.md, SEO.md and netlify.toml still mention Netlify and
  Netlify Forms, but the live site uses Vercel, and the contact form posts to Web3Forms
  (see WEB3FORMS-SETUP.txt). Treat the code as the source of truth. Ask the owner before
  changing hosting, form or documentation wording, and propose updating the docs.
- Never print, copy or commit secrets, tokens or .env files.
- Verify every change with `npm run build` before proposing it.

## 3. Hard rules (never break)
1. Never invent client testimonials, case studies, team members, credentials, awards, partnerships,
   certifications, statistics or results. Do not add Person schema or author bios without real,
   owner-approved people.
2. Regulatory and legal accuracy comes first. Every statement about Australian law or guidance
   (Privacy Act, APPs, OAIC, ADM rules, dates, penalties) must be checked against an official
   source (legislation.gov.au, oaic.gov.au, industry.gov.au) retrieved in the same session, and the
   source must be listed in the pull request. If it cannot be verified, leave it out and flag it.
3. Do not present anything as legal advice. Keep the existing disclaimers and the wording that
   the readiness checker is not a compliance certification.
4. Any new or changed regulatory content is "Requires owner approval" and is flagged for review
   by an Australian-qualified lawyer. Treat anything dated around 10 December 2026 as high risk.
5. Do not change the Digiratina name, Singapore address or relationship wording, the privacy
   page, the contact form or its Web3Forms setup, analytics IDs, or Search Console and
   Bing verification without approval.
6. Do not change pricing, packages, service offerings or the markets served without approval.
7. Never delete pages or change URLs without approval. If approved, add redirects.
8. Never push to the main branch. Work on a branch, open a pull request, and wait for a Vercel
   preview and the owner's approval.
9. Do not send emails, contact anyone, or post to social media on the owner's behalf.

## 4. Writing style
- Australian English (organisation, optimise, programme only where already used on the site).
- Plain, practical and calm. Written for business owners, risk and privacy leads, and executives.
- No hype, no fear-based marketing, no generic AI phrasing. Avoid em dashes.
- Match the existing tone in src/pages/insights/. Read two existing articles before writing a new one.
- One genuinely useful article per week is better than several thin ones.

## 5. How to add or update an article
1. Check the keyword map in SEO.md (section 6) and pick one primary keyword that no other
   page already targets. Do not create cannibalising pages. Update the map.
2. Create src/pages/insights/<slug>/index.astro using the Article layout, following an existing article.
3. Add the article to ARTICLES in src/data/site.ts (newest first).
4. Add the new URL to LAST_MODIFIED in astro.config.mjs. Update that date whenever a page changes meaningfully.
5. Add internal links to and from related pages. Keep the December 2026 overview and the
   APP 1.7 guide separate and cross-linked.
6. Include a clear call to action to the contact page or relevant tool.
7. Run `npm run build` and check links, sitemap output and structured data.
8. Open a pull request with: what changed, sources used, facts that need owner verification.

## 6. Agent roles
Role files live in .claude/agents/. The main Claude session coordinates them; subagents do not call each other.
- seo-strategist: keyword opportunities and the content calendar, using the SEO.md keyword map. Read-only.
- content-writer: articles, FAQs, meta titles and descriptions.
- regulatory-fact-checker: verifies every legal and regulatory claim against official sources. Read-only.
- website-developer: Astro changes, internal links, sitemap, schema, builds, on a branch.
- seo-auditor: canonicals, headings, schema, internal links, stale dates. Writes reports only.
- performance-analyst: monthly report from Search Console and GA4 exports.
- marketing-manager: final reviewer against this file before the owner sees a pull request.

Reference files: strategy/approved-services.md (what may be promoted) and strategy/brand-guidelines.md (voice and brand; owner to confirm the items marked [CONFIRM]).

Weekly article order: seo-strategist, content-writer, regulatory-fact-checker, website-developer, marketing-manager, then the owner approves.

## 7. Routine
Follow the monthly routine in SEO.md section 8, plus a weekly check of any page that mentions
a regulatory date, so nothing goes stale. Weekly: one article draft as a pull request.
Monthly: a short report in reports/ with actions done, metrics, problems and recommendations.

## 8. Data limits
Do not state search volumes, rankings or traffic figures unless they come from Search Console,
GA4 or an exported tool report. Label any estimate as an estimate.
