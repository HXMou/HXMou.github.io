import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header, Footer } from './Sections.jsx';
import RollText from './RollText.jsx';
import {
  meta, stats, stages, lanes, ME_LANE, mapNodes, mapEdges, habits, levels,
  requests, statusLabel, shows, boundaries,
} from '../data/qualityAudit.js';

// ---------- "The process, step by step" ----------
const ROWS = [
  ['asked', 'I asked', 'accent'],
  ['did', 'I did'],
  ['told', 'I told'],
  ['changed', 'It changed', 'accent'],
];

gsap.registerPlugin(ScrollTrigger);

// "It changed" cells are flash cards: each starts face-down (stage name) and
// flips over to the result when the row scrolls into view, one after another.
function FlipCard({ stage, children }) {
  return (
    <div className="qa-flip">
      <div className="qa-flip-inner">
        <div className="qa-flip-result">{children}</div>
        <div className="qa-flip-cover" aria-hidden="true">
          <span>{stage}</span>
          <small>What changed?</small>
        </div>
      </div>
    </div>
  );
}

function StepTable() {
  const rowRef = useRef(null);

  useLayoutEffect(() => {
    const cards = rowRef.current.querySelectorAll('.qa-flip-inner');
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(cards, { rotateY: 180 }); // show the results straight away
      return () => gsap.set(cards, { clearProps: 'transform' });
    }
    const tween = gsap.to(cards, {
      rotateY: 180,
      duration: 0.9,
      ease: 'back.out(1.4)',
      stagger: 0.15,
      scrollTrigger: { trigger: rowRef.current, start: 'top 85%', once: true },
    });
    return () => { tween.scrollTrigger?.kill(); tween.revert(); };
  }, []);

  return (
    <>
      <table className="qa-steps">
        <thead>
          <tr>
            <td />
            {stages.map((s) => (
              <th key={s.name} scope="col"><span className="qa-date">{s.date}</span>{s.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([key, label, tone]) => (
            <tr key={key} className={`row-${key}`} ref={key === 'changed' ? rowRef : undefined}>
              <th scope="row" className={tone === 'accent' ? 'is-accent' : ''}>{label}</th>
              {stages.map((s) => (
                <td key={s.name}>
                  {key === 'changed' ? <FlipCard stage={s.name}>{s.changed}</FlipCard> : s[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {/* Small screens: one card per stage. */}
      <ol className="qa-step-cards">
        {stages.map((s) => (
          <li key={s.name}>
            <p className="qa-date">{s.date}</p>
            <h3>{s.name}</h3>
            <p className="qa-asked">{s.asked}</p>
            <p><b>I did</b> {s.did}</p>
            <p><b>I told</b> {s.told}</p>
            <p className="qa-changed">{s.changed}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

// ---------- "Process map: who joined, and when" ----------
const MAP = { W: 1080, labelW: 170, col0: 210, colGap: 122, top: 70, laneGap: 86, r: 7 };
const nodeXY = (n) => [MAP.col0 + n.col * MAP.colGap, MAP.top + n.lane * MAP.laneGap];

// Route an edge with right angles and stop it just short of the target dot.
function edgePath(a, b) {
  const [x1, y1] = nodeXY(a);
  const [x2, y2] = nodeXY(b);
  const pts = [[x1, y1]];
  if (x1 !== x2 && y1 !== y2) pts.push(y2 < y1 ? [x1, y2] : [x2, y1]); // go up first, or across first
  pts.push([x2, y2]);
  const [px, py] = pts[pts.length - 2];
  const len = Math.hypot(x2 - px, y2 - py) || 1;
  const gap = MAP.r + 3;
  pts[pts.length - 1] = [x2 - ((x2 - px) / len) * gap, y2 - ((y2 - py) / len) * gap];
  return 'M ' + pts.map((p) => p.join(' ')).join(' L ');
}

function ProcessMap() {
  const H = MAP.top + (lanes.length - 1) * MAP.laneGap + 40;
  return (
    <svg className="qa-map" viewBox={`0 0 ${MAP.W} ${H}`} role="img"
      aria-label="Process map. I raised the issue and pushed it through partner teams, my team, my manager, my supervisor and the Quality lead between mid September and 26 November.">
      <defs>
        {['me', 'others'].map((k) => (
          <marker key={k} id={`arrow-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" className={`arrow-${k}`} />
          </marker>
        ))}
      </defs>
      {lanes.map((lane, i) => {
        const y = MAP.top + i * MAP.laneGap;
        return (
          <g key={lane}>
            <line x1={MAP.labelW} x2={MAP.W - 10} y1={y} y2={y} className="qa-lane-line" />
            <text x="0" y={y} dominantBaseline="central" className={`qa-lane ${i === ME_LANE ? 'is-me' : ''}`}>{lane}</text>
          </g>
        );
      })}
      {mapEdges.map(([from, to, kind]) => (
        <path key={from + to} d={edgePath(mapNodes[from], mapNodes[to])} className={`qa-edge edge-${kind}`} markerEnd={`url(#arrow-${kind})`} />
      ))}
      {Object.entries(mapNodes).map(([id, n]) => {
        const [x, y] = nodeXY(n);
        return (
          <g key={id}>
            <circle cx={x} cy={y} r={MAP.r} className={`qa-dot ${n.lane === ME_LANE ? 'is-me' : ''} ${n.strong ? 'is-strong' : ''}`} />
            <text x={x + 14} y={y - 42} className="qa-map-label">
              <tspan className="qa-map-date">{n.date}</tspan>
              {n.text.map((t) => <tspan key={t} x={x + 14} dy="16">{t}</tspan>)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// The SVG wraps habit text over fixed lines; the list view rejoins a line that
// continues onto the next (ends with a comma, or the next starts lower-case).
const joinLines = (lines) => lines.reduce((out, line) => {
  const prev = out[out.length - 1];
  if (prev && (prev.endsWith(',') || /^[a-z]/.test(line))) out[out.length - 1] = `${prev} ${line}`;
  else out.push(line);
  return out;
}, []);

// ---------- "Mind map: how I worked the problem" ----------
function MindMap() {
  const cx = 500, cy = 300, rows = [120, 300, 480];
  return (
    <svg className="qa-mind" viewBox="0 0 1000 590" aria-hidden="true">
      {habits.map((h) => {
        const left = h.side === 'left';
        const dx = left ? 360 : 640;
        const dy = rows[(h.n - 1) % 3];
        const ex = left ? cx - 62 : cx + 62;
        const mid = (ex + dx) / 2;
        return (
          <g key={h.n} className={left ? 'side-left' : 'side-right'}>
            <path d={`M ${ex} ${cy} C ${mid} ${cy}, ${mid} ${dy}, ${dx} ${dy}`} className="qa-limb" />
            <circle cx={dx} cy={dy} r="6" className="qa-limb-dot" />
            <text x={left ? dx - 22 : dx + 22} y={dy - 46} textAnchor={left ? 'end' : 'start'} className="qa-habit-title">{h.n} · {h.title}</text>
            {h.lines.map((line, i) => (
              <text key={line} x={left ? dx - 22 : dx + 22} y={dy - 12 + i * 24} textAnchor={left ? 'end' : 'start'} className="qa-habit-line">{line}</text>
            ))}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="64" className="qa-hub" />
      <text x={cx} y={cy - 12} textAnchor="middle" dominantBaseline="central" className="qa-hub-text">My action</text>
      <text x={cx} y={cy + 14} textAnchor="middle" dominantBaseline="central" className="qa-hub-text">process</text>
    </svg>
  );
}

function Section({ id, title, sub, children, className = '' }) {
  return (
    <section className={`qa-sec ${className}`} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {sub && <p className="qa-sub">{sub}</p>}
      {children}
    </section>
  );
}

export default function QualityAuditPage() {
  return (
    <>
      <Header page="project" />
      <main id="main" className="qa-page">
        <div className="qa-sheet">
          <header className="qa-head">
            <p className="qa-eyebrow">{meta.eyebrow}</p>
            <h1>{meta.title[0]}<br />{meta.title[1]}</h1>
            <p className="qa-lead">{meta.lead}</p>
            <dl className="qa-stats">
              {stats.map((s) => (
                <div key={s.label} className={s.tone === 'accent' ? 'is-accent' : ''}><dt>{s.label}</dt><dd><RollText text={s.value} /></dd></div>
              ))}
            </dl>
          </header>

          <Section id="steps" title="The process, step by step" sub="What I asked myself, what I did, who I brought in, and what changed.">
            <StepTable />
          </Section>

          <Section id="map" title="Process map: who joined, and when" sub="It started with me raising it. Heavy line: I pushed it. Light line: others carried it on.">
            <p className="qa-scroll-hint" aria-hidden="true">Scroll sideways to see the whole map →</p>
            <div className="qa-scroll" tabIndex={0} aria-label="Process map, scrolls sideways on small screens"><ProcessMap /></div>
          </Section>

          <Section id="mind" title="Mind map: how I worked the problem" sub="Six habits behind the actions. Evidence first, then framing, then the right audience.">
            <MindMap />
            <ol className="qa-habits">
              {habits.map((h) => (
                <li key={h.n} className={h.side === 'left' ? 'side-left' : 'side-right'}>
                  <h3>{h.n} · {h.title}</h3>
                  <ul>{joinLines(h.lines).map((l) => <li key={l}>{l}</li>)}</ul>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="levels" title="How it escalated" sub="Bars show seniority; dates show when each joined. The Manager was first to receive the email.">
            <ol className="qa-levels">
              {levels.map((l) => (
                <li key={l.who} style={{ '--h': l.height }}>
                  <p className="qa-date">{l.date}</p>
                  <h3>{l.who}</h3>
                  <p>{l.text}</p>
                  <span className="qa-bar" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </Section>

          <Section id="requests" title="Where my 4 requests landed" sub="What I asked for, and what the Quality lead answered.">
            <div className="qa-req" role="table" aria-label="My requests and the Quality lead’s responses">
              <div className="qa-req-head" role="row">
                <span role="columnheader">My request</span><span aria-hidden="true" /><span role="columnheader" className="is-accent">Quality lead’s response</span>
              </div>
              {requests.map((r, i) => (
                <div key={r.ask} className={`qa-req-row ${i === 0 ? 'is-first' : ''} ${i === requests.length - 1 ? 'is-last' : ''}`} role="row">
                  <div className="qa-req-ask" role="cell"><p className="qa-req-num">REQUEST {i + 1}</p><h3>{r.ask}</h3></div>
                  <div className="qa-req-arrow" aria-hidden="true">{i === Math.floor(requests.length / 2) ? '→' : ''}</div>
                  <div className="qa-req-answer" role="cell"><span className={`qa-chip chip-${r.status}`}>{statusLabel[r.status]}</span><p>{r.response}</p></div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="shows" title="What this shows">
            <dl className="qa-shows">
              {shows.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.text}</dd></div>)}
            </dl>
          </Section>

          <footer className="qa-foot">
            <p className="qa-note"><b>A note on evidence.</b> {boundaries}</p>
            <div className="qa-end">
              <a className="text-link" href="/#work">Back to all work <span aria-hidden="true">↑</span></a>
              <a className="button primary" href="/cv/">View my CV <span aria-hidden="true">→</span></a>
            </div>
          </footer>
        </div>
      </main>
      <Footer page="project" />
    </>
  );
}
