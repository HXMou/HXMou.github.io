// CV content, transcribed from the PDF in public/cv/Iris_Mou_CV.pdf.
// Update both together so the web page and the download stay in step.
// In bullets, the `lead` text is shown in bold before the rest of the sentence.

export const cvMeta = {
  name: 'Iris Mou',
  location: 'Cork, Ireland · Open to Dublin relocation',
};

export const profile =
  'Amazon merchant-support and KYC operations specialist with 2+ years investigating sensitive account issues, assessing evidence and coordinating cross-team escalations. Identified systemic user-facing defects, translated 300+ audit findings into team guidance and reduced recurring knowledge-channel questions from 14 to 3 per month over three months. Rated Exceeds High Bar in the 2026 review; combines risk-aware communication with analytical and technical foundations.';

export const experience = [
  {
    role: 'Selling Partner Support Specialist (KYC)',
    org: 'Amazon',
    place: 'Cork, Ireland',
    dates: 'Apr 2024 – Present',
    bullets: [
      { lead: 'Identified and helped resolve a user-facing KYC email failure:', text: 'compared seller screenshots with actual sender details, traced bounced replies to a do-not-reply configuration, and presented corroborating cases to a Risk & Compliance Operations manager; the owning team corrected the issue.' },
      { lead: 'Advanced a systemic verification escalation:', text: 'personally raised 38 tickets about recurring secondary-user access failures, brought evidence to leadership discussions and technical roundtables, and clarified the pattern and merchant impact for investigating teams.' },
      { lead: 'Reduced repeated support questions:', text: 'as team SME, co-created a KYC knowledge channel with a senior investigator, coordinated focused huddles and coached peers; monthly questions fell from 14 initially to 3 by the final presentation, three months later.' },
      { lead: 'Turned audit findings into practical guidance:', text: 'analysed 300+ defect cases and auditor feedback, identified repeat documentation and SOP-interpretation gaps, and delivered a best-practice report and team presentation.' },
      { lead: 'Managed sensitive merchant interactions:', text: 'investigated complex verification and account issues via chat, phone and email; explained policy-based outcomes, documented evidence and routed cases requiring specialist review.' },
      { lead: 'Investigated operational friction:', text: 'compared chat handling time by skill and issue type against targets, reviewed outlier cases and shared case-handling techniques with teammates.' },
    ],
  },
  {
    role: 'KYC Investigation Specialist – Selected Rotation',
    org: 'Amazon RCO',
    place: 'Cork, Ireland',
    dates: 'Jul 2025 – Sep 2025',
    bullets: [
      { lead: 'Made evidence-based verification decisions:', text: 'reviewed merchant identity and business records against KYC procedures, documented rationale and handled sensitive personal and business information.' },
      { lead: 'Investigated third-party data discrepancies:', text: 'compared seller submissions with Trulioo records, assembled supporting evidence and escalated recurring mismatches or cases where official records could not be accessed.' },
      { lead: 'Supported defensible escalations:', text: 'prepared structured investigation notes and case handoffs for specialist review, preserving the evidence trail and decision context.' },
    ],
  },
  {
    role: 'IT Laboratory Demonstrator',
    org: 'University College Cork',
    dates: 'Sep 2022 – Apr 2023',
    bullets: [
      { lead: 'Delivered hands-on technical guidance', text: 'to a postgraduate cohort of approximately 32 students in programming, web development and interactive-media labs; diagnosed errors and explained solutions during practical sessions.' },
      { lead: 'Adapted coaching to individual needs:', text: 'broke down unfamiliar technical problems into actionable steps and guided students toward independently debugging and completing exercises.' },
    ],
  },
];

export const skills = [
  { group: 'Support & risk', items: 'Complex merchant cases, sensitive communication, escalation triage, evidence gathering, KYC verification, peer coaching.' },
  { group: 'Analysis & operations', items: 'Root-cause investigation, issue-pattern detection, audit-defect analysis, operational reporting, knowledge management, cross-functional coordination.' },
  { group: 'Technical', items: 'Advanced Excel, SQL (degree/training), API & JSON reading, Python.' },
  { group: 'Languages', items: 'Mandarin (native), English (professional working).' },
];

export const education = [
  { degree: 'MSc Interactive Media (2:1)', school: 'University College Cork', dates: '2021 – 2023', note: 'VR thesis (Unity, Blender)' },
  { degree: 'BSc Computer Science (First Class Honours)', school: 'National University of Ireland, Maynooth', dates: '2020 – 2021' },
  { degree: 'BE Network Engineering (GPA 3.33)', school: 'Chengdu University of Information Technology', dates: '2017 – 2021' },
];
