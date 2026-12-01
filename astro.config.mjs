import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set PUBLIC_SITE_URL in Vercel (Project Settings → Environment Variables) to the live HTTPS domain.
const site = (process.env.PUBLIC_SITE_URL || 'https://www.govern-ai-aussie.com').replace(/\/$/, '');
if (!process.env.PUBLIC_SITE_URL) console.warn(`PUBLIC_SITE_URL is not set; canonical URLs, sitemap and schema use ${site}`);

// Date each page's content last changed meaningfully (YYYY-MM-DD).
// Update the entry when you edit a page, so search engines see an accurate <lastmod>.
// Pages not listed here are published without a lastmod rather than with a misleading one.
const LAST_MODIFIED = {
  '/': '2026-11-06',
  '/services/': '2026-11-06',
  '/industries/': '2026-11-06',
  '/australian-ai-regulations/': '2026-11-06',
  '/automated-decision-scope-check/': '2026-11-06',
  '/readiness-checker/': '2026-11-06',
  '/insights/': '2026-11-06',
  '/glossary/': '2026-11-06',
  '/about/': '2026-11-30',
  '/contact/': '2026-11-06',
  '/privacy/': '2026-11-30',
  '/insights/app-1-7-automated-decision-privacy-policy/': '2026-11-06',
  '/insights/shadow-ai-staff-generative-ai/': '2026-11-06',
  '/insights/how-to-build-an-ai-register/': '2026-11-06',
  '/insights/ai-policy-essentials/': '2026-11-06',
  '/insights/ai-vendor-due-diligence-questions/': '2026-11-06',
  '/insights/december-2026-automated-decisions/': '2026-11-06',
  '/insights/ai-governance-checklist/': '2026-11-06',
  '/insights/iso-42001-australia/': '2026-11-06',
  '/insights/nist-ai-rmf-vs-iso-42001/': '2026-11-30',
};

export default defineConfig({
  site,
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/contact/thank-you/') && !page.includes('/404'),
      serialize(item) {
        const date = LAST_MODIFIED[new URL(item.url).pathname];
        if (date) item.lastmod = new Date(`${date}T00:00:00Z`).toISOString();
        return item;
      },
    }),
  ],
});
