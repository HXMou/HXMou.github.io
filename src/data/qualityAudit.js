// Content for the Quality Audit case study (/projects/quality-audit/).
// Structure and wording follow the "Quality Audit Process Diagram" design.
// For public use, internal ticket, tool and team names are replaced with plain
// descriptions, and colleague quotes are summarised. Figures come from my own
// records and are not independently verified.

export const meta = {
  eyebrow: 'OPERATIONAL PROCESS · KYC QUALITY AUDIT · SEP–NOV 2026',
  title: ['From “process compliance”', 'to “outcome accuracy”'],
  lead: 'How I turned scattered team frustration into evidence, took it through three escalation levels in 6 days, and gave the frontline something they could act on the same day.',
};

// tone: 'teal' (default) or 'accent' (magenta, for the headline result)
export const stats = [
  { value: '27', label: 'voices consolidated' },
  { value: '13', label: 'cases as evidence' },
  { value: '4', label: 'root causes' },
  { value: '3', label: 'escalation levels' },
  { value: '6 days', label: 'escalation to Quality reply', tone: 'accent' },
];

// "The process, step by step": one column per stage, one row per question.
export const stages = [
  {
    date: 'Mid Sep', name: 'Notice',
    asked: 'Are we being failed on outcomes, or on steps?',
    did: 'Raised 3 test tickets on a recurring account-access error; tracked every reply.',
    told: 'Resolver teams',
    changed: '3 of 3 replies matched the procedure: the step adds waiting, not accuracy.',
  },
  {
    date: '12 Nov', name: 'Test',
    asked: 'Is this just my team, or a pattern?',
    did: 'Flagged the high failure rate and unclear defect comments at a cross-team forum.',
    told: '2 partner support teams',
    changed: 'Both partner teams agreed the same day. Now a cross-team issue.',
  },
  {
    date: '16–20 Nov', name: 'Structure',
    asked: 'Can frustration become a case someone can act on?',
    did: 'Gathered feedback from 27 peers, 13 cases, 4 root causes, 5 impact areas.',
    told: '27-member support team',
    changed: 'A structured, evidence-based problem statement.',
  },
  {
    date: '20–25 Nov', name: 'Escalate',
    asked: 'Right people, right order, no surprises?',
    did: 'Emailed my manager: 4 requests + appendices. Called my supervisor before he replied.',
    told: 'Manager → Supervisor → Quality Programs',
    changed: 'Supervisor agreed in writing. Quality engaged.',
  },
  {
    date: '26 Nov', name: 'Land',
    asked: 'Is a decision done before the frontline can use it?',
    did: 'Turned Quality’s reply into a point-by-point team guide; sent the evidence packs Quality asked for.',
    told: '27 peers + Quality lead',
    changed: 'Dispute route and calibration trigger confirmed. Procedure review committed.',
  },
];

// "Process map: who joined, and when". Lanes top to bottom; nodes sit on a lane
// at a column. Edges: 'me' = solid magenta (I pushed it), 'others' = dashed teal.
export const lanes = ['Partner teams', 'Support team (27)', 'Me', 'Supervisor', 'Manager', 'Quality lead'];
export const ME_LANE = 2;

export const mapNodes = {
  notice:   { lane: 2, col: 0, date: 'Mid Sep', text: ['3 tickets:', 'step ≠ outcome'] },
  forum:    { lane: 2, col: 1, date: '12 Nov', text: ['Raise at', 'the forum'] },
  partners: { lane: 0, col: 1, date: 'Same day', text: ['2 teams agree'] },
  build:    { lane: 2, col: 2, date: '16–20 Nov', text: ['13 cases,', '4 root causes'] },
  team:     { lane: 1, col: 2, date: 'Feedback in', text: ['27 members'] },
  email:    { lane: 2, col: 3, date: '20 Nov', text: ['Escalation', 'email'] },
  mgr1:     { lane: 4, col: 3, date: '20 Nov', text: ['Takes it into', 'follow-up'] },
  mgr2:     { lane: 4, col: 4, date: '23 Nov', text: ['Brings in my', 'supervisor to verify'] },
  align:    { lane: 2, col: 5, date: '24 Nov', text: ['Align call with', 'supervisor'] },
  sv:       { lane: 3, col: 5, date: '24 Nov', text: ['Agrees', 'in writing'] },
  mgr3:     { lane: 4, col: 6, date: '25 Nov', text: ['Loops in', 'Quality lead'] },
  quality:  { lane: 5, col: 6, date: '26 Nov', text: ['Dispute route,', 'procedure review'], strong: true },
  land:     { lane: 2, col: 6, date: '26 Nov', text: ['Team guide +', 'evidence packs'] },
  guide:    { lane: 1, col: 6, date: '26 Nov', text: ['Gets action', 'guide'] },
};

export const mapEdges = [
  ['notice', 'forum', 'me'], ['forum', 'build', 'me'], ['build', 'email', 'me'],
  ['email', 'align', 'me'], ['align', 'land', 'me'],
  ['partners', 'forum', 'others'], ['team', 'build', 'others'],
  ['email', 'mgr1', 'me'], ['mgr1', 'mgr2', 'others'], ['mgr2', 'sv', 'others'],
  ['align', 'sv', 'me'], ['sv', 'mgr3', 'others'], ['mgr3', 'quality', 'others'],
  ['land', 'guide', 'me'],
];

// "Mind map: how I worked the problem". Left branches teal, right magenta.
export const habits = [
  { n: 1, title: 'Gather evidence', side: 'left', lines: ['3 tickets: step adds wait, not accuracy', '13 affected cases collected', '27 team voices consolidated'] },
  { n: 2, title: 'Frame the problem', side: 'left', lines: ['4 root causes, 5 impact areas', 'Seller experience, efficiency,', 'metrics, compliance, morale'] },
  { n: 3, title: 'Make clear asks', side: 'left', lines: ['4 requests, each tied to a cause', 'Appendix: procedure extracts, ticket', 'proof, case list, KYC analysis'] },
  { n: 4, title: 'Build allies first', side: 'right', lines: ['Raise at the forum', '2 partner teams back it same day', 'Cross-team issue, not one voice'] },
  { n: 5, title: 'Escalate in order', side: 'right', lines: ['Manager → Supervisor → Quality lead', 'Align with my supervisor before his reply', 'No surprises at any level'] },
  { n: 6, title: 'Close the loop', side: 'right', lines: ['Team guide for 27 peers', 'Evidence packs for Quality', 'Track open items (audit volume)'] },
];

// "How it escalated": bar height shows seniority.
export const levels = [
  { date: '12 Nov', who: 'Peers', text: 'Cross-team forum. 2 teams back the issue.', height: 1 },
  { date: '23–24 Nov', who: 'Supervisor', text: 'Verifies appeals, then I walk through the reasoning. Recommends outcome-first audits.', height: 2 },
  { date: '20 Nov', who: 'Manager', text: 'Formal email. Senior owner: pulls in my supervisor, then Quality.', height: 3 },
  { date: '25–26 Nov', who: 'Quality Programs', text: 'Replies in 6 days: dispute route, calibration trigger, procedure review.', height: 4 },
];

// "Where my 4 requests landed". status: done | partial | watching
export const requests = [
  { ask: 'Add an outcome-based dimension to the audit', status: 'done', response: 'New dispute criteria make “process gap outside the specialist’s control” and “unclear guidance” valid override reasons.' },
  { ask: 'Assess handling against the information I had at the time', status: 'done', response: 'Evidence from the time of contact is now a valid override reason.' },
  { ask: 'Add KYC context to auditing: training or expert input', status: 'partial', response: 'Auditors are trained before covering KYC, and further review layers catch human error. Monitoring via dispute outcomes.' },
  { ask: 'Regular calibration and a defined appeal time', status: 'watching', response: 'Supervisor decisions now have a target time and written reasons. Repeated accepted disputes on one audit point trigger calibration.' },
];
export const statusLabel = { done: 'In place', partial: 'Partly', watching: 'Monitoring' };

export const shows = [
  { name: 'Dive Deep', text: 'Proof before opinion.' },
  { name: 'Earn Trust', text: 'Aligning before escalating.' },
  { name: 'Ownership', text: 'Carrying it to a usable result.' },
  { name: 'Influencing without authority', text: 'Moving four levels with evidence, not rank.' },
];

export const boundaries =
  'An ongoing workplace improvement, written up from my own notes. Ticket, appeal and case identifiers, seller information, colleague names and internal tool names are removed. Figures and outcomes are reported from my records and cannot be independently checked here. One further item, the higher weekly audit volume, is still open.';
