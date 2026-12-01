// Central site data: navigation, organisation details, social links, shared content.
// Edit here once and every page, component and schema picks it up.

export const SITE_NAME = 'Govern AI Aussie';
export const SITE_TAGLINE = 'Responsible AI. Confident Business.';
export const DEFAULT_DESCRIPTION =
  'Practical AI governance, risk assessments and responsible AI implementation for Australian businesses.';

export const NAV: [string, string][] = [
  ['/', 'Home'],
  ['/services/', 'Services'],
  ['/industries/', 'Industries'],
  ['/australian-ai-regulations/', 'Australian AI Rules'],
  ['/readiness-checker/', 'Readiness Checker'],
  ['/insights/', 'Insights'],
  ['/about/', 'About'],
];

// Labels used to build breadcrumbs from URL segments.
export const SECTION_LABELS: Record<string, string> = {
  services: 'Services',
  industries: 'Industries',
  'australian-ai-regulations': 'Australian AI Rules',
  'readiness-checker': 'Readiness Checker',
  insights: 'Insights',
  about: 'About',
  contact: 'Contact',
  privacy: 'Privacy',
  'thank-you': 'Thank you',
  glossary: 'Glossary',
  'automated-decision-scope-check': 'Scope check',
};

export function getCrumbs(pathname: string, currentLabel?: string): { name: string; url: string }[] {
  const parts = pathname.split('/').filter(Boolean);
  const crumbs = [{ name: 'Home', url: '/' }];
  let acc = '/';
  parts.forEach((p, i) => {
    acc += p + '/';
    const isLast = i === parts.length - 1;
    crumbs.push({ name: (isLast && currentLabel) || SECTION_LABELS[p] || p.replace(/-/g, ' '), url: acc });
  });
  return crumbs;
}

// Markets served. Australia is the primary market; the others are organisations that serve Australian
// customers or handle Australian personal information. Keep in step with the About page.
export const AREA_SERVED = [
  { name: 'Australia', code: 'AU' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'United States', code: 'US' },
  { name: 'Singapore', code: 'SG' },
  { name: 'Sri Lanka', code: 'LK' },
];

export const DIGIRATINA = {
  name: 'Digiratina Technology Solutions',
  url: 'https://www.digiratina.com/',
  address: {
    streetAddress: '3 Shenton Way, #19-02, Shenton House',
    addressLocality: 'Singapore',
    postalCode: '068805',
    addressCountry: 'SG',
  },
};

// Approved Digiratina social media profiles.
export const SOCIAL = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/digiratina/', icon: 'linkedin' },
  { name: 'Facebook', url: 'https://www.facebook.com/digiratina', icon: 'facebook' },
  { name: 'Instagram', url: 'https://www.instagram.com/digiratinatech/', icon: 'instagram' },
  { name: 'X', url: 'https://x.com/digiratina', icon: 'x' },
] as const;

export type ArticleMeta = { url: string; tag: string; title: string; summary: string; date: string; readMins: number; featured?: boolean };

// Newest first. `featured` articles appear on the homepage.
export const ARTICLES: ArticleMeta[] = [
  {
    url: '/insights/nist-ai-rmf-vs-iso-42001/',
    tag: 'Standards explained',
    title: 'NIST AI RMF vs ISO/IEC 42001: which AI governance framework suits your organisation?',
    summary: 'How the NIST AI Risk Management Framework and ISO/IEC 42001 differ, when each fits, and how to use them together.',
    date: '2026-11-30',
    readMins: 6,
  },
  {
    url: '/insights/app-1-7-automated-decision-privacy-policy/',
    tag: 'Privacy & regulation',
    title: 'APP 1.7 explained: what your privacy policy must say about automated decisions',
    summary: 'The three things your privacy policy will need to cover from 10 December 2026, when they apply, and how to prepare the wording.',
    date: '2026-11-06',
    readMins: 4,
    featured: true,
  },
  {
    url: '/insights/shadow-ai-staff-generative-ai/',
    tag: 'AI governance',
    title: 'Shadow AI: how to manage staff use of generative AI tools',
    summary: 'Many employees already use generative AI tools at work. This guide explains how to manage the risks without stopping useful work.',
    date: '2026-11-06',
    readMins: 3,
    featured: true,
  },
  {
    url: '/insights/how-to-build-an-ai-register/',
    tag: 'Practical guide',
    title: 'How to build an AI register: a practical guide',
    summary: 'The fields to capture, who should own it and how to keep it current. It is the foundation for most other governance controls.',
    date: '2026-11-06',
    readMins: 3,
  },
  {
    url: '/insights/ai-policy-essentials/',
    tag: 'Practical guide',
    title: 'AI policy essentials: what an Australian business AI policy should cover',
    summary: 'The ten sections a practical AI policy should include, and how to keep it concise and easy to follow.',
    date: '2026-11-06',
    readMins: 3,
  },
  {
    url: '/insights/ai-vendor-due-diligence-questions/',
    tag: 'Practical guide',
    title: 'AI vendor due diligence: 12 questions to ask before you buy',
    summary: 'What to ask AI suppliers about data, security, accuracy and accountability before you sign a contract.',
    date: '2026-11-06',
    readMins: 3,
  },
  {
    url: '/insights/december-2026-automated-decisions/',
    tag: 'Regulatory update',
    title: 'Australia’s December 2026 automated decision-making changes',
    summary: 'An overview of the Privacy Act changes starting 10 December 2026: what is changing, who is affected and how to prepare.',
    date: '2026-10-30',
    readMins: 4,
    featured: true,
  },
  {
    url: '/insights/ai-governance-checklist/',
    tag: 'Practical guide',
    title: 'AI governance checklist for Australian businesses',
    summary: 'A pragmatic starting point for inventory, risk, privacy, oversight and supplier controls.',
    date: '2026-10-30',
    readMins: 3,
  },
  {
    url: '/insights/iso-42001-australia/',
    tag: 'Standards explained',
    title: 'ISO/IEC 42001 and Australian AI guidance',
    summary: 'What the AI management system standard covers, when it is worth pursuing and how it relates to Australian law.',
    date: '2026-10-30',
    readMins: 3,
  },
];

export type FaqItem = { q: string; a: string };

export const FAQ_CORE: FaqItem[] = [
  {
    q: 'Does every Australian business need AI certification by December 2026?',
    a: 'No. The December changes concern specified disclosures in privacy policies for certain automated decisions; they do not create a universal AI certification requirement.',
  },
  {
    q: 'What does an AI governance assessment cover?',
    a: 'Typically an AI inventory, data handling, privacy and security risks, decision oversight, supplier controls, accountability and monitoring.',
  },
  {
    q: 'Is ISO/IEC 42001 mandatory in Australia?',
    a: 'Not generally. It is an international AI management system standard that can support good governance; applicable laws and contractual requirements must be considered separately.',
  },
];

export const FAQ_WHAT_IS: FaqItem = {
  q: 'What is AI governance?',
  a: 'AI governance is the set of policies, roles, processes and controls an organisation uses to make sure its use of AI is safe, lawful, fair and accountable. In practice it covers knowing where AI is used, assessing risks, protecting personal information, keeping people involved in important decisions and monitoring systems over time.',
};

export const FAQ_OVERSEAS: FaqItem = {
  q: 'Does the Australian Privacy Act apply to organisations outside Australia?',
  a: 'It can. The Privacy Act can apply to an organisation outside Australia that has an Australian link, for example because it carries on business in Australia and collects or holds personal information there. Organisations in the United Kingdom, United States, Singapore, Sri Lanka or elsewhere that serve Australian customers should check whether it applies to them.',
};

export const FAQ_CUSTOMER_DATA: FaqItem = {
  q: 'Can we use AI tools that process customer information?',
  a: 'That depends on the data, the tool, the intended use, contracts, privacy obligations and security safeguards. Review these before deployment.',
};

export const FAQ_CERTIFY: FaqItem = {
  q: 'Can Govern AI Aussie certify legal compliance?',
  a: 'No. Our assessments are advisory and technical. Where legal opinions or specialist certification are needed, qualified independent professionals should be engaged.',
};

export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ---------- Industries ----------
// General information only. Have an Australian-qualified lawyer review before launch.
export type Industry = {
  id: string;
  name: string;
  short: string;
  icon: 'bank' | 'health' | 'people' | 'cart';
  intro: string;
  decisions: string[];
  considerations: string[];
  help: string[];
};

export const INDUSTRIES: Industry[] = [
  {
    id: 'financial-services',
    name: 'Financial services & lending',
    short: 'Credit, fraud, insurance and collections decisions that affect access to financial services.',
    icon: 'bank',
    intro:
      'Lenders, banks, insurers and super funds often rely on models and rules engines for decisions that directly affect customers. These are among the use cases most likely to need a closer look as new transparency requirements for automated decisions take effect in December 2026.',
    decisions: [
      'Credit and loan approvals, limits and pricing',
      'Fraud and anti-money laundering alerts that block or delay transactions',
      'Insurance underwriting, premium pricing and claims triage',
      'Hardship, collections and account closure decisions',
    ],
    considerations: [
      'Privacy Act obligations, including disclosure of relevant automated decisions from 10 December 2026',
      'Existing responsible lending, insurance and consumer protection obligations',
      'Regulator expectations on AI governance, operational risk and information security such as those of ASIC and APRA',
      'Explainability for customers, complaints handling and external dispute resolution',
    ],
    help: [
      'Inventory of models and rules engines that make or support customer decisions',
      'Mapping which decisions may need to be disclosed in your privacy policy',
      'Controls for human review, overrides and model monitoring',
      'Reporting on AI use for the board and risk committee',
    ],
  },
  {
    id: 'healthcare-aged-care',
    name: 'Healthcare & aged care',
    short: 'AI used with health information, triage and care planning needs particular care.',
    icon: 'health',
    intro:
      'Health information is sensitive information under the Privacy Act, so AI tools in clinics, hospitals, allied health and aged care need careful governance. This includes AI scribes, triage, scheduling and care planning tools.',
    decisions: [
      'Triage, prioritisation and appointment scheduling',
      'Clinical documentation, AI scribes and summarisation',
      'Care planning, risk alerts and resident monitoring',
      'Support for eligibility, funding and service allocation decisions',
    ],
    considerations: [
      'Stricter handling rules for sensitive health information and patient consent',
      'Professional obligations when practitioners use AI (see Ahpra guidance)',
      'Some AI software may be regulated as a medical device by the TGA',
      'Aged care quality, safety and record keeping expectations',
    ],
    help: [
      'Review of AI tools and vendors handling patient or resident data',
      'Clinical safety and human oversight checkpoints',
      'Updates to consent processes, transparency and privacy notices',
      'Staff guidance on approved and prohibited AI use',
    ],
  },
  {
    id: 'hr-recruitment',
    name: 'HR & recruitment',
    short: 'Screening, assessment and rostering tools that affect people’s employment.',
    icon: 'people',
    intro:
      'Recruiters and employers increasingly use AI to screen CVs, score interviews and manage rosters. Decisions about who gets hired, shortlisted or scheduled can significantly affect individuals, and candidate information may not be covered by the employee records exemption.',
    decisions: [
      'CV screening, ranking and shortlisting',
      'Online assessments and automated scoring of video interviews',
      'Rostering, shift allocation and performance analytics',
      'Workforce monitoring and productivity tools',
    ],
    considerations: [
      'Privacy obligations for job applicants and contractors',
      'Anti-discrimination and fair work obligations when tools may embed bias',
      'Transparency with candidates about how AI is used',
      'Vendor accountability for third-party HR platforms',
    ],
    help: [
      'Review of screening and assessment tools for bias and fairness',
      'Clear information for candidates and updated privacy notices',
      'Human review points before adverse hiring decisions',
      'Due diligence questions for HR technology vendors',
    ],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & e-commerce',
    short: 'Personalisation, pricing, fraud and account decisions that affect many customers.',
    icon: 'cart',
    intro:
      'Retailers use AI for personalisation, dynamic pricing, loyalty, fraud prevention and customer service. When automated systems refuse orders, suspend accounts or change what customers are offered, governance and transparency matter.',
    decisions: [
      'Fraud screening, order cancellation and account suspension',
      'Dynamic pricing, offers and loyalty tiering',
      'Returns and refund eligibility',
      'Customer service chatbots and automated complaint handling',
    ],
    considerations: [
      'Privacy Act obligations for customer data, profiling and direct marketing',
      'Australian Consumer Law, including avoiding misleading conduct in automated offers and chatbots',
      'Transparency where automated decisions significantly affect customers',
      'Security of customer data shared with AI vendors',
    ],
    help: [
      'Mapping the AI your customers interact with and the decisions it drives',
      'Chatbot accuracy, escalation and disclosure controls',
      'Updates to your privacy policy and customer notices',
      'A practical AI usage policy for marketing and customer experience teams',
    ],
  },
];

export const FAQ_INDUSTRIES: FaqItem[] = [
  {
    q: 'Do the December 2026 changes apply to every business in these industries?',
    a: 'No. They apply to organisations covered by the Privacy Act that use computer programs to make, or substantially and directly support, decisions that could reasonably be expected to significantly affect individuals’ rights or interests using personal information. Whether a specific decision is in scope needs case-by-case assessment.',
  },
  {
    q: 'Our AI tools come from a vendor. Are we still responsible?',
    a: 'Generally, yes. Using a product from another company does not remove an organisation’s own privacy and governance responsibilities. Vendor due diligence, contract terms and ongoing monitoring are important parts of AI governance.',
  },
  {
    q: 'What if my industry is not listed?',
    a: 'These are common examples, not an exhaustive list. Education, government services, utilities, telecommunications, real estate and professional services can also use AI in ways that affect people. Contact us to discuss your situation.',
  },
];

// ---------- Glossary ----------
export type Term = { term: string; def: string; link?: [string, string] };

// Glossary terms: used by /glossary/, llms.txt and llms-full.txt
export const GLOSSARY: Term[] = [
  { term: 'AI governance', def: 'The policies, roles, processes and controls an organisation uses to make sure its use of AI is safe, lawful, ethical and aligned with its objectives.', link: ['/services/', 'Our AI governance services'] },
  { term: 'AI management system (AIMS)', def: 'A structured set of policies and processes for managing AI across an organisation. ISO/IEC 42001 sets out requirements for one.', link: ['/insights/iso-42001-australia/', 'ISO/IEC 42001 explained'] },
  { term: 'AI policy', def: 'An organisation’s rules for using AI. It usually covers approved tools, data handling, human oversight, accountability and incident reporting.', link: ['/insights/ai-policy-essentials/', 'AI policy essentials'] },
  { term: 'AI register (AI inventory)', def: 'A living list of the AI tools, models and automated decision systems an organisation uses, with an owner, purpose, data and risk rating for each.', link: ['/insights/how-to-build-an-ai-register/', 'How to build an AI register'] },
  { term: 'Algorithmic bias', def: 'Systematic errors in an AI system’s outputs that unfairly favour or disadvantage particular people or groups, often inherited from training data or design choices.' },
  { term: 'APP 1.7', def: 'A new part of Australian Privacy Principle 1, commencing 10 December 2026, requiring privacy policies to describe certain decisions made or substantially supported by computer programs using personal information.', link: ['/insights/app-1-7-automated-decision-privacy-policy/', 'APP 1.7 explained'] },
  { term: 'Australian Privacy Principles (APPs)', def: 'The 13 principles in the Privacy Act 1988 that govern how covered organisations and agencies collect, use, disclose, store and secure personal information.' },
  { term: 'Automated decision-making (ADM)', def: 'Using computer programs, such as rules engines, scoring models or AI, to make decisions, or to do things substantially and directly related to making them.', link: ['/automated-decision-scope-check/', 'Check if a decision is in scope'] },
  { term: 'Explainability', def: 'The ability to describe, in terms people can understand, why an AI system produced a particular output or decision.' },
  { term: 'Generative AI', def: 'AI that creates new content, such as text, images, audio or code, in response to prompts. Large language models are a common example.' },
  { term: 'Hallucination', def: 'When a generative AI system produces information that sounds plausible but is false or unsupported.' },
  { term: 'Human-in-the-loop', def: 'A design where a person reviews, approves or can override an AI system’s output before it takes effect. This does not automatically take a decision outside the privacy transparency rules.' },
  { term: 'ISO/IEC 42001', def: 'An international standard specifying requirements for establishing, maintaining and continually improving an AI management system. It is not generally mandatory in Australia.', link: ['/insights/iso-42001-australia/', 'Read more'] },
  { term: 'Large language model (LLM)', def: 'A type of AI model trained on large amounts of text to understand and generate language. Most AI chat assistants are built on one.' },
  { term: 'Model drift', def: 'A decline in an AI model’s performance over time as the data or conditions it sees in practice change from what it was trained on.' },
  { term: 'OAIC', def: 'The Office of the Australian Information Commissioner. It is the national regulator for privacy and freedom of information, which publishes guidance on AI and privacy.' },
  { term: 'Personal information', def: 'Information or an opinion about an identified individual, or an individual who is reasonably identifiable, whether true or not, and whether recorded or not.' },
  { term: 'Privacy impact assessment (PIA)', def: 'A systematic review of how a project or system affects individuals’ privacy, with recommendations to manage or reduce the risks.' },
  { term: 'Responsible AI', def: 'Designing, buying and using AI in ways that are safe, fair, transparent, accountable and respectful of people’s rights.' },
  { term: 'Sensitive information', def: 'A category of personal information given extra protection under the Privacy Act, including health, genetic and biometric information, racial or ethnic origin, and religious beliefs.' },
  { term: 'Shadow AI', def: 'Use of AI tools by staff without the organisation’s knowledge or approval.', link: ['/insights/shadow-ai-staff-generative-ai/', 'Managing shadow AI'] },
  { term: 'Vendor (third-party) AI risk', def: 'Risks that arise from AI products and services supplied by other companies, including data use, security, accuracy and accountability.', link: ['/insights/ai-vendor-due-diligence-questions/', 'Vendor due diligence questions'] },
];
