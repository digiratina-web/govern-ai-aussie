import type { APIRoute } from 'astro';
import { ARTICLES, FAQ_CORE, FAQ_CERTIFY, FAQ_CUSTOMER_DATA, FAQ_INDUSTRIES, FAQ_WHAT_IS, FAQ_OVERSEAS, INDUSTRIES, GLOSSARY, DIGIRATINA } from '../data/site';

// llms-full.txt: the fuller companion to llms.txt. Plain text that AI assistants and answer
// engines can read in one request: services, industries, FAQs, glossary and article summaries.
export const GET: APIRoute = ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const u = (p: string) => `${base}${p}`;
  const faqs = [FAQ_WHAT_IS, ...FAQ_CORE, FAQ_OVERSEAS, FAQ_CUSTOMER_DATA, FAQ_CERTIFY, ...FAQ_INDUSTRIES];

  const body = `# Govern AI Aussie: full reference

> Govern AI Aussie is an AI governance consultancy for Australian organisations. It is a ${DIGIRATINA.name} company (${DIGIRATINA.address.addressLocality}), and its services are delivered by ${DIGIRATINA.name}. It provides AI readiness and risk assessments, governance frameworks and policies, privacy and compliance awareness, and responsible AI implementation. Content is general information, not legal advice.

Website: ${u('/')}
Contact: ${u('/contact/')}

## The December 2026 change in brief
Since 10 December 2026, amendments to the Privacy Act 1988 (Cth) made by the Privacy and Other Legislation Amendment Act 2024 have added Australian Privacy Principles 1.7 to 1.9. Organisations and agencies covered by the Privacy Act (APP entities) must have privacy policies that describe certain automated decisions. In broad terms this applies where the entity has arranged for a computer program to make, or do something substantially and directly related to making, a decision that could reasonably be expected to significantly affect an individual's rights or interests, and personal information about the individual is used. The privacy policy must describe the kinds of personal information used and the kinds of decisions involved. It is not a universal AI certification requirement.
Free scope check: ${u('/automated-decision-scope-check/')}

## Services
- AI Governance Quick Scan: discovery session, high-level AI use inventory, key risk observations and a prioritised action summary. Indicative starting price AUD 1,950.
- AI Readiness & Risk Assessment: assessment of control gaps, risk register, governance roadmap and management briefing. Scoped quotation.
- Implementation & Governance Support: AI policies, approval workflows, testing and monitoring controls, team enablement. Project or retainer quotation.
More: ${u('/services/')}

## Industries
${INDUSTRIES.map((i) => `### ${i.name}
${i.intro}
AI decisions to look at: ${i.decisions.join('; ')}.
Key considerations: ${i.considerations.join('; ')}.
How Govern AI Aussie helps: ${i.help.join('; ')}.
Page: ${u('/industries/#' + i.id)}`).join('\n\n')}

## Frequently asked questions
${faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}

## Glossary
${GLOSSARY.map((t) => `- ${t.term}: ${t.def}`).join('\n')}
Page: ${u('/glossary/')}

## Articles
${ARTICLES.map((a) => `- ${a.title} (${a.date}): ${a.summary} ${u(a.url)}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
