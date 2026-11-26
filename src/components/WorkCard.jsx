// Renders one work record. Projects get a large card linking to their case study;
// experience records get a smaller card that opens the detail dialog.

const Tags = ({ skills }) => (
  <div className="card-tags">{skills.map((s) => <span key={s}>{s}</span>)}</div>
);

function ProjectVisual({ record }) {
  if (record.visual === 'audit') {
    // A miniature of the case study's process map: the issue climbing three levels.
    const levels = ['Quality', 'Manager', 'Supervisor', 'Team'];
    return (
      <div className="project-card-visual audit-visual">
        <span className="project-visual-label">3 LEVELS · 6 DAYS</span>
        <ol className="audit-ladder">
          {levels.map((l, i) => <li key={l} style={{ '--step': i }}><i aria-hidden="true" />{l}</li>)}
        </ol>
        <p>13 cases. 27 voices.<br />One structured escalation.</p>
      </div>
    );
  }
  if (record.visual === 'iwave') {
    return (
      <div className="project-card-visual iwave-visual">
        <img src="projects/iwave/overview.png" alt="Scene overview of the i-WAVE Unity prototype" loading="lazy" />
        <p>Analyse → Design → Build → Evaluate</p>
      </div>
    );
  }
  return (
    <div className="project-card-visual">
      <span className="project-visual-label">2025 / TWO LENSES ON FRAUD</span>
      <div><small>LARGEST VALUE · CREDIT TRANSFERS</small><strong>€83.34m</strong><span className="project-mini-bar"><i style={{ width: '93%' }} /></span></div>
      <div><small>MOST TRANSACTIONS · CARD PAYMENTS</small><strong>428,997</strong><span className="project-mini-bar volume"><i style={{ width: '95%' }} /></span></div>
      <p>Different units. Separate scales.<br />One comparable source.</p>
    </div>
  );
}

function ExperienceArt({ record }) {
  return (
    <div className={`card-art ${record.art === 'risk' ? 'risk' : ''}`} aria-hidden="true">
      <span className="art-label">{record.label}</span>
      {record.art === 'cases' ? (
        <div className="art-case">
          <div className="case-sheet"><i /><i /><i /><b>?</b></div>
          <div className="case-sheet"><i /><i /><i /><b>↗</b></div>
        </div>
      ) : (
        <div className="art-stamp"><strong>KYC</strong><small>REVIEW &amp; RECORD</small></div>
      )}
    </div>
  );
}

export default function WorkCard({ record, onOpen }) {
  if (record.kind === 'project') {
    return (
      <article className={`work-card project-card ${record.visual === 'iwave' ? 'iwave-card' : ''}`}>
        <div className="project-card-copy">
          <div className="card-meta">{record.label} / {record.metaSuffix}</div>
          <h3>{record.title}<span className="purple">.</span></h3>
          <p>{record.summary}</p>
          <Tags skills={record.skills} />
          <p className="project-stage">{record.stage}</p>
          <a className="button primary" href={record.url}>{record.cta}</a>
        </div>
        <ProjectVisual record={record} />
      </article>
    );
  }
  return (
    <article className="work-card">
      <ExperienceArt record={record} />
      <div className="card-content">
        <div className="card-meta">PROFESSIONAL EXPERIENCE</div>
        <h3>{record.title}</h3>
        <p>{record.summary}</p>
        <Tags skills={record.skills} />
        <div className="card-bottom">
          <span>{record.company} · {record.date}</span>
          <button onClick={() => onOpen(record.id)}>Read experience</button>
        </div>
      </div>
    </article>
  );
}
