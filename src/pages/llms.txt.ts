import type { APIRoute } from 'astro';
import { ARTICLES, FAQ_CORE, FAQ_CERTIFY, FAQ_CUSTOMER_DATA, INDUSTRIES, FAQ_INDUSTRIES, GLOSSARY } from '../data/site';

// llms.txt: a plain language summary for AI assistants and answer engines (GEO).
export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://govern-ai-aussie.com')).toString().replace(/\/$/, '');
  const u = (p: string) => `${base}${p}`;
  const faqs = [...FAQ_CORE, FAQ_CUSTOMER_DATA, FAQ_CERTIFY, ...FAQ_INDUSTRIES].map((f) => `- **${f.q}** ${f.a}`).join('\n');
  const body = `# Govern AI Aussie

> Govern AI Aussie helps Australian businesses with practical AI governance: AI readiness and risk assessments, governance frameworks and policies, privacy and compliance awareness, and responsible AI implementation. It is an initiative by Digiratina Technology Solutions (Singapore) and draws on its software engineering capabilities. Content is general information, not legal advice.

Key facts:
- Audience: Australian organisations adopting or using AI.
- From 10 December 2026, amendments to the Australian Privacy Act introduce transparency requirements for privacy policies for certain automated decisions involving personal information. This is not a universal AI certification requirement.
- ISO/IEC 42001 is an international AI management system standard; it is not generally mandatory in Australia.
- Govern AI Aussie's assessments are advisory and technical; it does not certify legal compliance.
- Services: AI Governance Quick Scan (indicative starting price AUD 1,950), AI Readiness & Risk Assessment (scoped quotation), Implementation & Governance Support (project or retainer quotation).

## Main pages
- [Services](${u('/services/')}): AI governance quick scans, risk assessments and implementation support.
- [Industries](${u('/industries/')}): AI governance for financial services, healthcare and aged care, HR and recruitment, and retail.
- [Australian AI rules](${u('/australian-ai-regulations/')}): Overview of Australia's AI governance landscape and the December 2026 changes.
- [Automated decision scope check](${u('/automated-decision-scope-check/')}): Free four-question tool indicating whether a decision may need disclosure under APP 1.7 from 10 December 2026.
- [Readiness checker](${u('/readiness-checker/')}): Free six-question self-assessment, tailored by industry; answers stay in the browser.
- [Glossary](${u('/glossary/')}): Plain-English definitions of AI governance terms (APP 1.7, ADM, AI register, ISO/IEC 42001, shadow AI and more).
- [About](${u('/about/')}): Who we are and how we work.
- [Contact](${u('/contact/')}): Enquiry form.

## Industries
${INDUSTRIES.map((i) => `- [${i.name}](${u('/industries/#' + i.id)}): ${i.short} Typical AI decisions: ${i.decisions.join('; ')}.`).join('\n')}

## Insights
${ARTICLES.map((a) => `- [${a.title}](${u(a.url)}): ${a.summary}`).join('\n')}

## FAQ
${faqs}

## Key terms
${GLOSSARY.slice(0, 12).map((t) => `- **${t.term}:** ${t.def}`).join('\n')}

## Optional
- [Full reference for AI assistants](${u('/llms-full.txt')})
- [Privacy](${u('/privacy/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
