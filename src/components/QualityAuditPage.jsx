import { useState } from 'react';
import { Header, Footer } from './Sections.jsx';
import { meta, stats, problem, steps, mindMap, requests, statusLabel, abilities, boundaries } from '../data/qualityAudit.js';

// ---------- Process map ----------
// A swimlane map: each step sits in the lane of the person or group it involved,
// so the line shows the issue climbing from the team to Quality and back.
const LANES = ['Quality team', 'Manager', 'Supervisor', 'Partner teams', 'Me & my team'];
const STEP_LANE = { prove: 4, raise: 3, structure: 4, escalate: 1, align: 2, cross: 0, land: 4 };

function ProcessMap({ active, onSelect }) {
  const W = 1120, laneH = 62, top = 10, left = 150, colW = (W - left - 30) / steps.length;
  const H = top + LANES.length * laneH + 10;
  const pos = steps.map((s, i) => [left + colW * (i + 0.5), top + laneH * (STEP_LANE[s.key] + 0.5)]);
  const path = pos.map(([x, y], i) => (i ? `H ${x - 0} V ${y}` : `M ${x} ${y}`)).join(' ');

  const onKey = (e, i) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(i); }
    if (e.key === 'ArrowRight') onSelect(Math.min(i + 1, steps.length - 1));
    if (e.key === 'ArrowLeft') onSelect(Math.max(i - 1, 0));
  };

  return (
    <svg className="qa-process-svg" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Process map: select a step to see what I did">
      {LANES.map((lane, i) => (
        <g key={lane}>
          <rect x="0" y={top + i * laneH} width={W} height={laneH} className={i % 2 ? 'lane lane-alt' : 'lane'} />
          <text x="16" y={top + i * laneH + laneH / 2} className="lane-label" dominantBaseline="middle">{lane}</text>
        </g>
      ))}
      <path d={path} className="qa-route" />
      {pos.map(([x, y], i) => (
        <g
          key={steps[i].key}
          className={`qa-node ${i === active ? 'is-active' : ''}`}
          transform={`translate(${x} ${y})`}
          tabIndex={0}
          role="button"
          aria-pressed={i === active}
          aria-label={`Step ${i + 1}: ${steps[i].phase}, ${steps[i].date}`}
          onClick={() => onSelect(i)}
          onKeyDown={(e) => onKey(e, i)}
        >
          <circle r="17" />
          <text className="qa-node-num" dominantBaseline="central" textAnchor="middle">{i + 1}</text>
          <text className="qa-node-label" y="-26" textAnchor="middle">{steps[i].phase}</text>
          <text className="qa-node-date" y="34" textAnchor="middle">{steps[i].date}</text>
        </g>
      ))}
    </svg>
  );
}

// ---------- Mind map ----------
const BRANCH_POS = {
  evidence: { x: 330, y: 110, side: -1 },
  impact: { x: 670, y: 105, side: 1 },
  asks: { x: 330, y: 430, side: -1 },
  results: { x: 670, y: 435, side: 1 },
};

function MindMap() {
  const [focus, setFocus] = useState(null);
  const cx = 500, cy = 270;
  return (
    <svg className="qa-mind-svg" viewBox="0 0 1000 560" aria-hidden="true" onMouseLeave={() => setFocus(null)}>
      {mindMap.branches.map((b) => {
        const p = BRANCH_POS[b.key];
        const dim = focus && focus !== b.key ? ' is-dim' : '';
        const itemX = p.x + p.side * 130;
        const startY = p.y - ((b.items.length - 1) * 34) / 2;
        return (
          <g key={b.key} className={`qa-branch branch-${b.key}${dim}`} onMouseEnter={() => setFocus(b.key)}>
            <path d={`M ${cx} ${cy} C ${(cx + p.x) / 2} ${cy}, ${(cx + p.x) / 2} ${p.y}, ${p.x} ${p.y}`} className="qa-limb" />
            {b.items.map((item, i) => {
              const y = startY + i * 34;
              const w = item.length * 6.8 + 24; // approximate width of 13px Arial
              const x = p.side > 0 ? itemX - 18 : itemX - w + 18;
              return (
                <g key={item}>
                  <path d={`M ${p.x} ${p.y} C ${(p.x + itemX) / 2} ${p.y}, ${(p.x + itemX) / 2} ${y}, ${p.side > 0 ? x : x + w} ${y}`} className="qa-twig" />
                  <rect x={x} y={y - 13} width={w} height="26" rx="13" className="qa-leaf" />
                  <text x={x + w / 2} y={y} dominantBaseline="central" textAnchor="middle" className="qa-leaf-text">{item}</text>
                </g>
              );
            })}
            <rect x={p.x - 70} y={p.y - 20} width="140" height="40" rx="8" className="qa-branch-box" />
            <text x={p.x} y={p.y} dominantBaseline="central" textAnchor="middle" className="qa-branch-text">{b.label}</text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="88" className="qa-centre" />
      {mindMap.centre.map((line, i) => (
        <text key={line} x={cx} y={cy - 12 + i * 26} textAnchor="middle" dominantBaseline="central" className="qa-centre-text">{line}</text>
      ))}
    </svg>
  );
}

export default function QualityAuditPage() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <>
      <Header page="project" />
      <main id="main" className="qa-page">
        {/* Hero */}
        <section className="qa-hero page-width">
          <div>
            <p className="eyebrow">{meta.eyebrow}</p>
            <h1>{meta.title[0]}<br />to <em>{meta.title[1]}.</em></h1>
            <p className="qa-lead">{meta.lead}</p>
          </div>
          <dl className="qa-facts">
            <div><dt>Role</dt><dd>{meta.role}</dd></div>
            <div><dt>Period</dt><dd>{meta.period}</dd></div>
            <div><dt>Stakeholders</dt><dd>{meta.stakeholders}</dd></div>
          </dl>
        </section>

        <nav className="qa-nav page-width" aria-label="Case study sections">
          <a href="#problem">Problem</a><a href="#process">Process map</a><a href="#mindmap">Mind map</a><a href="#requests">Requests</a><a href="#ability">What it shows</a>
        </nav>

        {/* Numbers */}
        <section className="qa-stats page-width" aria-label="Impact in numbers">
          {stats.map((s) => (
            <div key={s.label} className="qa-stat"><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
        </section>

        {/* Problem */}
        <section className="qa-section page-width qa-problem" id="problem">
          <div>
            <p className="eyebrow">01 / THE PROBLEM</p>
            <h2>{problem.heading}</h2>
          </div>
          <div>
            <ul className="qa-points">{problem.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="qa-insight"><span aria-hidden="true">→</span> {problem.insight}</p>
          </div>
        </section>

        {/* Process map */}
        <section className="qa-section qa-process" id="process">
          <div className="page-width">
            <div className="qa-section-head">
              <p className="eyebrow">02 / PROCESS MAP</p>
              <h2>From one team’s hunch<br />to a Quality decision<span className="purple">.</span></h2>
              <p className="qa-hint">Each step sits in the lane of who it involved. Select a step to see what I did and what moved.</p>
            </div>
            <div className="qa-process-frame">
              <ProcessMap active={active} onSelect={setActive} />
            </div>
            <div className="qa-step-detail" aria-live="polite">
              <p className="qa-step-meta">STEP {active + 1} OF {steps.length} · {step.date.toUpperCase()}</p>
              <h3>{step.phase}</h3>
              <div className="qa-step-cols">
                <div><h4>What I did</h4><p>{step.action}</p></div>
                <div><h4>What moved</h4><p>{step.outcome}</p></div>
              </div>
              <div className="qa-step-controls">
                <button className="button secondary" disabled={active === 0} onClick={() => setActive(active - 1)}>← Previous</button>
                <button className="button secondary" disabled={active === steps.length - 1} onClick={() => setActive(active + 1)}>Next →</button>
              </div>
            </div>
            {/* Readable version for small screens and screen readers */}
            <ol className="qa-step-list">
              {steps.map((s, i) => (
                <li key={s.key}>
                  <p className="qa-step-meta">{i + 1} · {s.date.toUpperCase()} · {LANES[STEP_LANE[s.key]].toUpperCase()}</p>
                  <h3>{s.phase}</h3>
                  <p><strong>What I did:</strong> {s.action}</p>
                  <p><strong>What moved:</strong> {s.outcome}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Mind map */}
        <section className="qa-section page-width qa-mind" id="mindmap">
          <div className="qa-section-head">
            <p className="eyebrow">03 / MIND MAP</p>
            <h2>How the case was built<span className="purple">.</span></h2>
            <p className="qa-hint">The problem in the centre; the evidence, impact, requests and results around it.</p>
          </div>
          <div className="qa-mind-frame"><MindMap /></div>
          <div className="qa-mind-list">
            <p className="sr-only">{mindMap.centre.join(' ')}</p>
            {mindMap.branches.map((b) => (
              <div key={b.key} className={`branch-${b.key}`}>
                <h3>{b.label}</h3>
                <ul>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* Requests */}
        <section className="qa-section page-width" id="requests">
          <div className="qa-section-head">
            <p className="eyebrow">04 / WHAT I ASKED FOR, AND WHERE IT STANDS</p>
            <h2>Specific requests,<br />tracked to an answer<span className="purple">.</span></h2>
          </div>
          <ol className="qa-requests">
            {requests.map((r, i) => (
              <li key={r.ask}>
                <span className="qa-req-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="qa-req-ask"><h3>{r.ask}</h3><p>{r.response}</p></div>
                <div className="qa-req-status"><span className={`qa-chip chip-${r.status}`}>{statusLabel[r.status]}</span><p>{r.next}</p></div>
              </li>
            ))}
          </ol>
        </section>

        {/* Ability */}
        <section className="qa-section qa-ability" id="ability">
          <div className="page-width">
            <div className="qa-section-head">
              <p className="eyebrow">05 / WHAT THIS SHOWS</p>
              <h2>Point out the problem.<br /><em>Push the progress.</em></h2>
            </div>
            <div className="qa-ability-grid">
              {abilities.map((a, i) => (
                <article key={a.title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{a.title}</h3><p>{a.text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-width qa-boundary">
          <div className="evidence-note"><span className="note-mark" aria-hidden="true">i</span><p><strong>A note on evidence.</strong> {boundaries}</p></div>
          <div className="qa-end">
            <a className="text-link" href="/#work">Back to all work <span aria-hidden="true">↑</span></a>
            <a className="button primary" href="/cv/">View my CV <span aria-hidden="true">→</span></a>
          </div>
        </section>
      </main>
      <Footer page="project" />
    </>
  );
}
