import type { APIRoute } from 'astro';

// Generated so the Sitemap line always uses the live domain (PUBLIC_SITE_URL).
// All public pages are open to search engines (Googlebot, Bingbot and others match "*")
// and to AI search and assistant crawlers. The thank-you and 404 pages are kept out of
// search results with a noindex meta tag rather than a Disallow, so crawlers can see it.
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',         // OpenAI
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',      // Anthropic
  'PerplexityBot', 'Perplexity-User',                  // Perplexity
  'Google-Extended',                                   // Google Gemini / AI training control
  'Applebot', 'Applebot-Extended',                     // Apple
  'Bingbot',                                           // Bing and Copilot
];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://govern-ai-aussie.com')).toString().replace(/\/$/, '');
  const body = `User-agent: *
Allow: /

# Search and AI assistant crawlers are welcome to read public pages.
${AI_CRAWLERS.map((ua) => `User-agent: ${ua}\nAllow: /`).join('\n\n')}

Sitemap: ${base}/sitemap-index.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
