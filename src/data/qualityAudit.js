// Content for the Quality Audit case study (/projects/quality-audit/).
// Source: my own case-story notes. Internal identifiers, ticket and appeal IDs,
// seller details, colleague names and internal tool names are left out for
// public use. Figures are from my own records and are not independently verified.

export const meta = {
  eyebrow: 'OPERATIONS IMPROVEMENT · QUALITY AUDIT',
  title: ['From process compliance', 'outcome accuracy'],
  lead: 'After AI-assisted auditing arrived, my team kept failing audits on cases they had resolved correctly. I turned that frustration into evidence, took it three levels up in six days, and turned the answer into steps the team could use.',
  role: 'Selling Partner Support (KYC) · initiator and driver',
  period: 'Sep – Nov 2026 · in progress',
  stakeholders: '27-person support team, 2 partner support teams, supervisor, manager, Quality Programs lead',
};

export const stats = [
  { value: '27', label: 'teammates’ feedback consolidated into one problem statement' },
  { value: '2', label: 'partner teams backed the issue the day I raised it' },
  { value: '3 / 3', label: 'test tickets returned the same answer the procedure already gave' },
  { value: '13', label: 'affected cases collected as evidence' },
  { value: '3', label: 'escalation levels reached: supervisor, manager, Quality' },
  { value: '6 days', label: 'from formal escalation to a Quality response' },
];

export const problem = {
  heading: 'Right answer. Failed audit.',
  points: [
    'Weekly audits per specialist rose from 2 to 3–4 after AI-assisted auditing was introduced, and failure rates went up.',
    'Many defects were procedural: the specialist gave the correct outcome but was marked down for skipping a step whose result was already known.',
    'Appeals were slow and inconsistent, and a team of 27 was losing confidence in the audit process.',
  ],
  insight: 'The audit measured whether every step was followed, not whether the seller got the right answer.',
};

// Process map: how the issue moved from a hunch to an agreed mechanism.
export const steps = [
  { key: 'prove', date: 'Sep', phase: 'Prove it', action: 'Raised 3 test tickets on a recurring case type and tracked every reply.', outcome: 'All 3 matched the existing procedure. The audited step added waiting time but never changed the outcome.' },
  { key: 'raise', date: '12 Nov', phase: 'Raise it', action: 'Named the high failure rate and unclear defect comments at a cross-team forum.', outcome: 'Two partner teams reported the same problem on the spot. It became a cross-team issue.' },
  { key: 'structure', date: '16–20 Nov', phase: 'Structure it', action: 'Consolidated feedback from 27 teammates, collected 13 cases, found 4 root causes and mapped impact across 5 areas.', outcome: 'Scattered frustration became one evidence-based problem statement.' },
  { key: 'escalate', date: '20 Nov', phase: 'Escalate it', action: 'Sent my manager a structured escalation: summary, impact table, root causes, 4 requests, procedure extracts and case evidence.', outcome: 'The issue entered management follow-up.' },
  { key: 'align', date: '23–24 Nov', phase: 'Align', action: 'Walked my supervisor, who was asked to fact-check, through the reasoning, the team’s concerns and my position.', outcome: 'He agreed in writing the same day and recommended outcome-first auditing and KYC training for auditors.' },
  { key: 'cross', date: '25 Nov', phase: 'Go cross-functional', action: 'My manager brought in the Quality Programs lead and asked for an escalation route.', outcome: 'The issue moved from team level into the Quality organisation.' },
  { key: 'land', date: '26 Nov', phase: 'Land it', action: 'Turned Quality’s reply into a point-by-point action guide for the team, and sent Quality the evidence packs it asked for the same day.', outcome: 'A decision on paper became steps the frontline can follow.' },
];

// Mind map: the problem at the centre, four branches around it.
export const mindMap = {
  centre: ['Correct outcomes,', 'failed audits'],
  branches: [
    { key: 'evidence', label: 'Evidence', items: ['3 / 3 test tickets', '13 affected cases', '27 teammates’ feedback', '2 partner teams'] },
    { key: 'impact', label: 'Impact', items: ['Seller experience', 'Team efficiency', 'Quality metrics', 'Compliance', 'Team morale'] },
    { key: 'asks', label: 'Requests', items: ['Judge the outcome', 'Judge on info at the time', 'KYC context for auditors', 'Calibration & appeal times', 'Clarify one procedure'] },
    { key: 'results', label: 'Results so far', items: ['Clear dispute route', 'Calibration trigger', 'Procedure review agreed', 'Team action guide'] },
  ],
};

// status: done | partial | watching | open
export const requests = [
  { ask: 'Add an outcome-based dimension to the audit', response: 'New dispute criteria now accept “process gap outside the specialist’s control” and “conflicting or unclear guidance” as valid reasons.', status: 'done', next: 'Mechanism in place. Team guided to use these reasons.' },
  { ask: 'Judge handling on the information available at the time', response: 'Evidence from the time of contact is now a valid dispute reason.', status: 'done', next: 'Mechanism in place. Team guided to attach it.' },
  { ask: 'Give auditors KYC context through training or expert input', response: 'Auditors are trained before covering KYC, and further review layers catch errors.', status: 'partial', next: 'Partly addressed. Watching dispute outcomes.' },
  { ask: 'Regular calibration and a defined appeal time', response: 'Supervisor decisions now have a target time and written reasons. Repeated accepted disputes on one audit point trigger auditor calibration.', status: 'watching', next: 'Monitoring. Team disputing consistently so the trigger can be reached.' },
  { ask: 'Clarify the procedure behind one recurring defect', response: 'Quality agreed to review the cases and asked for detailed evidence.', status: 'watching', next: 'Evidence sent the same day. Awaiting review.' },
  { ask: 'Higher weekly audit volume (2 → 3–4)', response: 'No response yet.', status: 'open', next: 'Open. Possible follow-up.' },
];

export const statusLabel = { done: 'In place', partial: 'Partly addressed', watching: 'Monitoring', open: 'Open' };

export const abilities = [
  { title: 'Spot the pattern', text: 'Saw that individual audit failures shared one cause instead of treating each as bad luck.' },
  { title: 'Prove it cheaply', text: 'Used three test tickets to show the audited step never changed the outcome, before asking anyone to change anything.' },
  { title: 'Build a coalition', text: 'Brought partner teams and 27 colleagues behind one problem statement.' },
  { title: 'Escalate with structure', text: 'Gave decision-makers root causes, impact and specific requests, not complaints.' },
  { title: 'Influence without authority', text: 'Aligned my supervisor before he replied, and kept the issue moving across three levels.' },
  { title: 'Close the loop', text: 'Turned the response into a team guide and delivered requested evidence the same day.' },
];

export const boundaries =
  'This is an ongoing workplace improvement, written up from my own notes. Ticket, appeal and case identifiers, seller information, colleague names and internal tool names are removed. Figures and outcomes are reported from my records and cannot be independently checked here. Some requests are still open.';
