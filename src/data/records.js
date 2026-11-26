// Single source of truth for the work grid. Add a record here and the
// cards, filter counts and search pick it up automatically.
export const records = [
  {
    id: 'quality-audit',
    kind: 'project',
    types: ['operations', 'business'],
    title: 'From process compliance to outcome accuracy',
    label: 'QUALITY AUDIT · OPERATIONS IMPROVEMENT',
    metaSuffix: 'PROBLEM TO PROGRESS',
    skills: ['Root-cause analysis', 'Escalation', 'Stakeholder management', 'Documentation'],
    summary:
      'Spotting that correctly resolved cases were failing audits, proving it with evidence, and taking it from my team to the Quality organisation in six days.',
    stage: 'Dispute route agreed · procedure review in progress',
    cta: 'Explore the case study',
    url: 'projects/quality-audit/',
    visual: 'audit',
  },
  {
    id: 'ireland-payment-fraud',
    kind: 'project',
    types: ['data'],
    title: 'When the numbers don’t add up',
    label: 'IRELAND PAYMENT FRAUD · P0',
    metaSuffix: 'CASE STUDY',
    skills: ['Excel', 'Power Query', 'Documentation'],
    summary:
      'Reconciling official payment fraud statistics, then comparing value and frequency across seven payment instruments.',
    stage: 'Analysis exhibit ready · workbook in progress',
    cta: 'Explore the case study',
    url: 'projects/ireland-payment-fraud/',
    visual: 'fraud',
  },
  {
    id: 'seller-operations',
    kind: 'experience',
    types: ['operations'],
    title: 'Solving complex seller operations cases',
    company: 'Amazon',
    date: 'April 2024 — present',
    label: 'OPERATIONS & PROBLEM SOLVING',
    skills: ['Excel', 'SQL', 'Documentation'],
    summary:
      'Merchant onboarding, identity verification, payment issues and account troubleshooting in selling partner support.',
    overview:
      'My current role brings together customer communication, investigation and the use of internal information to resolve complex merchant issues.',
    actions: [
      'Investigate seller onboarding, identity verification, payment and account issues across phone, chat and email.',
      'Use internal tools and operational information to understand cases and explain the next steps.',
      'Work with Excel and SQL in an operational context to organise information and investigate recurring issues.',
    ],
    perspective:
      'This experience is relevant to operational analysis: understanding a problem in context, working through incomplete information and communicating a practical next step.',
    evidence:
      'Professional experience summary based on my stated background. No employer documents, confidential case data or project results are included.',
    art: 'cases',
  },
  {
    id: 'kyc-investigations',
    kind: 'experience',
    types: ['operations'],
    title: 'Bringing structure to KYC investigations',
    company: 'Amazon',
    date: 'July — September 2025 · seasonal role',
    label: 'RISK REVIEW & DOCUMENTATION',
    skills: ['KYC', 'Documentation'],
    summary:
      'Suspicious activity review, enhanced due diligence and structured investigation documentation in a seasonal specialist role.',
    overview:
      'A seasonal KYC Investigation Specialist assignment focused on reviewing information, documenting findings and preparing cases for further evaluation.',
    actions: [
      'Review merchant documentation, beneficial ownership information and relevant external information following established procedures.',
      'Carry out suspicious activity reviews and enhanced due diligence checks.',
      'Prepare clear investigation annotations and evidence for escalation to the appropriate teams.',
    ],
    perspective:
      'This experience connects to operations and risk analysis through evidence review, consistent documentation and clear escalation decisions.',
    evidence:
      'Professional experience summary based on my stated background. The seasonal assignment ran from July to September 2025. No case files or invented performance results are shown.',
    art: 'risk',
  },
  {
    id: 'iwave',
    kind: 'project',
    types: ['business', 'research', 'operations'],
    title: 'i-WAVE: from an idea to a working VR experience',
    label: 'i-WAVE · MSc PROJECT',
    metaSuffix: 'ANALYSIS TO DELIVERY',
    skills: ['User analysis', 'Design', 'Implementation', 'Documentation'],
    summary:
      'Turning a research question into requirements, a designed user journey, an interactive Unity prototype and a structured pilot evaluation.',
    stage: 'Working research prototype · pilot evaluated',
    cta: 'Explore the project',
    url: 'projects/iwave/',
    visual: 'iwave',
  },
];

export const lenses = {
  data: {
    label: 'Data',
    description: 'Find patterns. Test assumptions. Make the story in the data clear.',
    type: 'data',
  },
  business: {
    label: 'Business',
    description: 'Understand the need. Define requirements. Turn a question into a working solution.',
    type: 'business',
  },
  operations: {
    label: 'Operations',
    description: 'Connect decisions to delivery. Build, test and improve how an experience works.',
    type: 'operations',
  },
};

export const typeOptions = [
  ['all', 'All types'],
  ['data', 'Data analysis'],
  ['business', 'Business & process'],
  ['operations', 'Operations & risk'],
  ['research', 'School & research'],
];

// Skill chips are derived from the records, so a chip never leads to an empty grid.
export const skills = [...new Set(records.flatMap((r) => r.skills))];

export const intro =
  'Iris Mou is based in Cork, Ireland, with operations and KYC investigation experience at Amazon, a BSc in Computer Science and an MSc in Interactive Media from University College Cork. Her portfolio connects analysis, design and implementation.';
