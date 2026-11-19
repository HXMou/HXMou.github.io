// Mostly static page sections: header, about, toolkit, closing and footer.
import { useState } from 'react';
import { intro, skills as evidencedSkills } from '../data/records.js';
import { contact } from '../data/contact.js';

// `page` marks the current page. On the CV page the section links point back to the homepage.
export function Header({ page = 'home' }) {
  const home = page === 'home' ? '' : '/';
  return (
    <header className="site-header">
      <a href={`${home}#home`} className="brand" aria-label="Iris Mou | Portfolio home">
        <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
        <span>Iris Mou |<br /><strong>Portfolio</strong></span>
      </a>
      <nav aria-label="Main navigation">
        <a href={`${home}#work`}>Explore work <span>↗</span></a>
        <a href={`${home}#about`}>About</a>
        <a href={`${home}#toolkit`}>Toolkit</a>
        <a href="/cv/" className="nav-cv" aria-current={page === 'cv' ? 'page' : undefined}>CV</a>
      </nav>
    </header>
  );
}

const timeline = [
  { date: 'APR 2024 — PRESENT', title: 'Selling Partner Support Specialist', place: 'Amazon · Cork, Ireland', tag: 'Operations & problem solving' },
  { date: 'JUL — SEP 2025 · SEASONAL ROLE', title: 'KYC Investigation Specialist', place: 'Amazon · Cork, Ireland', tag: 'Risk review & documentation' },
  { date: 'EDUCATION', title: 'Technology meets human experience', place: <>MSc Interactive Media · University College Cork<br />BSc Computer Science</>, tag: 'Technical foundation' },
];

export function About() {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(intro); setStatus('Introduction copied.'); }
    catch { setStatus(intro); }
  };
  return (
    <section className="about-section page-width" id="about" aria-labelledby="about-title">
      <div className="about-intro">
        <p className="eyebrow">02 / THE PERSON BEHIND THE WORK</p>
        <h2 id="about-title">From resolving cases<br />to understanding<br /><em>the bigger picture.</em></h2>
        <p>I work in selling partner support at Amazon, where I navigate merchant onboarding, identity verification, payment issues and account problems.</p>
        <p>That work has made me interested in what sits behind individual cases: recurring problems, clearer processes and the information teams need to make better decisions.</p>
        <p>With a BSc in Computer Science and an MSc in Interactive Media from University College Cork, I am building my next chapter in analysis.</p>
        <button className="text-link" onClick={copy}>Copy a short introduction <span aria-hidden="true">↗</span></button>
        <p className="copy-status" role="status">{status}</p>
      </div>
      <div className="background">
        <div className="background-title">A FEW POINTS OF CONTEXT <span aria-hidden="true">↙</span></div>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title}>
              <span className="timeline-dot" />
              <p className="timeline-date">{t.date}</p>
              <h3>{t.title}</h3>
              <p>{t.place}</p>
              <span className="timeline-tag">{t.tag}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const toolkit = [
  { title: 'Working with information', text: 'Excel and SQL for organising information, querying records and supporting operational analysis.', tools: ['Excel', 'SQL'], level: 'Used in an operational context' },
  { title: 'Understanding operations', text: 'Merchant support, KYC review, structured documentation and investigating complex cases.', tools: ['KYC', 'Documentation'], level: 'Professional experience' },
  { title: 'Building the next layer', text: 'Developing Python and Power BI skills through structured analytics learning. Project evidence is still to be added.', tools: ['Python', 'Power BI'], level: 'Currently developing', learning: true },
];

export function Toolkit({ onPickSkill }) {
  return (
    <section className="toolkit-section page-width" id="toolkit" aria-labelledby="toolkit-title">
      <div className="section-heading">
        <div><p className="eyebrow">03 / THE TOOLKIT</p><h2 id="toolkit-title">Skills with context<span className="purple">.</span></h2></div>
        <p>A tool is useful when it answers a question.<br /> Select a skill to find its current evidence.</p>
      </div>
      <div className="toolkit-grid">
        {toolkit.map((group, i) => (
          <article key={group.title}>
            <span className="toolkit-number">{String(i + 1).padStart(2, '0')}</span>
            <h3>{group.title}</h3>
            <p>{group.text}</p>
            <div className="tool-buttons">
              {group.tools.map((tool) =>
                // Only link a tool to the grid when a record actually uses it.
                evidencedSkills.includes(tool) ? (
                  <button key={tool} onClick={() => onPickSkill(tool)}>{tool} <span>↗</span></button>
                ) : (
                  <button key={tool} disabled title="Project evidence coming soon">{tool}</button>
                )
              )}
            </div>
            <span className={`skill-level ${group.learning ? 'learning' : ''}`}>{group.level}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Closing() {
  return (
      <section className="closing page-width">
        <p className="eyebrow">WHAT COMES NEXT</p>
        <h2>Good analysis starts<br />with a better question<span className="purple">.</span></h2>
        <p>Based in Cork. Exploring Data Analyst, Business Analyst<br />and Operational Analyst opportunities in Ireland and Europe.</p>
        <div className="contact-links" id="contact">
          <a className="button primary" href={`mailto:${contact.email}`}>Email me <span aria-hidden="true">↗</span></a>
          <a className="button secondary" href={contact.linkedin} target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="/cv/">View my CV <span aria-hidden="true">→</span></a>
        </div>
        <p className="contact-email">{contact.email}</p>
      </section>
  );
}

export function Footer({ page = 'home' }) {
  return (
    <footer className="page-width">
      <a href={page === 'home' ? '#home' : '/'} className="footer-brand">Iris Mou | Portfolio</a>
      <p>A portfolio in progress. Built on real work.</p>
      <nav className="footer-contact" aria-label="Contact">
        <a href={`mailto:${contact.email}`}>Email</a>
        <a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href={contact.cvPdf} download>CV (PDF)</a>
      </nav>
      <span className="private-label"><span aria-hidden="true">◈</span> Public portfolio</span>
    </footer>
  );
}
