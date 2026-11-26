import { useEffect, useMemo, useRef } from 'react';
import WorkCard from './WorkCard.jsx';
import { records, skills, typeOptions } from '../data/records.js';

// The "Explore the notebook" section: record-type toggle, search, type and skill filters,
// and the filtered card grid.

export const emptyFilters = { kind: 'all', type: 'all', skill: 'all', query: '' };

// A record is shown only when it passes every active filter.
const matches = (r, f) => {
  const q = f.query.trim().toLowerCase();
  return (
    (f.kind === 'all' || r.kind === f.kind) &&
    (f.type === 'all' || r.types.includes(f.type)) &&
    (f.skill === 'all' || r.skills.includes(f.skill)) &&
    (!q || [r.title, r.summary, r.label, ...r.skills].join(' ').toLowerCase().includes(q))
  );
};

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export default function WorkSection({ filters, setFilters, onOpen }) {
  const searchRef = useRef(null);
  const list = useMemo(() => records.filter((r) => matches(r, filters)), [filters]);
  const counts = useMemo(() => ({
    all: records.length,
    experience: records.filter((r) => r.kind === 'experience').length,
    project: records.filter((r) => r.kind === 'project').length,
  }), []);
  const update = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const reset = () => setFilters(emptyFilters);
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(emptyFilters);
  const e = list.filter((r) => r.kind === 'experience').length;
  const p = list.length - e;

  // "/" focuses search, as in the original site.
  useEffect(() => {
    const onKey = (ev) => {
      if (ev.key !== '/' || document.querySelector('dialog[open]')) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      ev.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="page-width">
        <div className="section-heading">
          <div><p className="eyebrow">01 / THE EVIDENCE</p><h2 id="work-title">Explore the notebook<span className="purple">.</span></h2></div>
          <p>Start with a skill or follow a question.<br /> Professional experience. Projects from question to delivery.</p>
        </div>

        <div className="work-toolbar">
          <div className="segmented" aria-label="Work record filter">
            {[['all', 'All work'], ['experience', 'Experience'], ['project', 'Projects']].map(([kind, label]) => (
              <button key={kind} className={filters.kind === kind ? 'active' : ''} aria-pressed={filters.kind === kind} onClick={() => update({ kind })}>
                {label} <span>{counts[kind]}</span>
              </button>
            ))}
          </div>
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input ref={searchRef} type="search" placeholder="Search the notebook" aria-label="Search portfolio" value={filters.query} onChange={(ev) => update({ query: ev.target.value })} />
            <kbd aria-hidden="true">/</kbd>
          </label>
        </div>

        <div className="filter-row">
          <label className="type-filter">
            <span>TYPE</span>
            <select aria-label="Filter by project type" value={filters.type} onChange={(ev) => update({ type: ev.target.value })}>
              {typeOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <div className="skill-filters" aria-label="Filter by skill">
            <span className="filter-caption">SKILL</span>
            {['all', ...skills].map((skill) => (
              <button key={skill} className={filters.skill === skill ? 'active' : ''} aria-pressed={filters.skill === skill} onClick={() => update({ skill })}>
                {skill === 'all' ? 'All' : skill}
              </button>
            ))}
          </div>
        </div>

        <div className="results-meta">
          <p role="status" aria-live="polite">{plural(e, 'experience record', 'experience records')} · {plural(p, 'project case study', 'project case studies')}</p>
          {isFiltered && <button className="text-link" onClick={reset}>Clear filters <span aria-hidden="true">×</span></button>}
        </div>

        {list.length ? (
          <div className="work-grid">{list.map((r) => <WorkCard key={r.id} record={r} onOpen={onOpen} />)}</div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">⌕</span>
            <h3>No matching records yet.</h3>
            <p>Try a broader type, skill or keyword to explore the available work.</p>
            <button className="button secondary" onClick={reset}>Reset filters</button>
          </div>
        )}

        <div className="evidence-note">
          <span className="note-mark" aria-hidden="true">i</span>
          <p><strong>A note on evidence.</strong> Experience records reflect my professional background. The Quality Audit case study is written from my own notes with internal details removed. The P0 case study presents checked public-source analysis and states its workbook limitations. The i-WAVE case study follows a research prototype from analysis through implementation and pilot evaluation.</p>
        </div>
      </div>
    </section>
  );
}
