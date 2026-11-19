import { Header, Footer } from './Sections.jsx';
import { contact } from '../data/contact.js';
import { cvMeta, profile, experience, skills, education } from '../data/cv.js';

// One CV section: the title sits in the left column, the content in the right.
function CvSection({ id, title, children }) {
  return (
    <section className="cv-section" aria-labelledby={id}>
      <h2 id={id} className="cv-section-title">{title}</h2>
      <div className="cv-section-body">{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <>
      <Header page="cv" />
      <main id="main" className="cv-page page-width">
        <div className="cv-hero">
          <div>
            <p className="eyebrow">CURRICULUM VITAE</p>
            <h1>{cvMeta.name}<span className="purple">.</span></h1>
            <p className="cv-location">{cvMeta.location}</p>
            <ul className="cv-contact">
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.linkedin} target="_blank" rel="noopener">{contact.linkedinLabel}</a></li>
            </ul>
          </div>
          <a className="button primary cv-download" href={contact.cvPdf} download>
            Download PDF CV <span aria-hidden="true">↓</span>
          </a>
        </div>

        <CvSection id="cv-profile" title="Profile">
          <p className="cv-profile">{profile}</p>
        </CvSection>

        <CvSection id="cv-experience" title="Experience">
          {experience.map((job) => (
            <article className="cv-entry" key={job.role}>
              <header className="cv-entry-head">
                <h3>{job.role}</h3>
                <p className="cv-entry-meta">
                  {[job.org, job.place].filter(Boolean).join(' · ')}
                  <span className="cv-dates">{job.dates}</span>
                </p>
              </header>
              <ul className="cv-bullets">
                {job.bullets.map((b) => (
                  <li key={b.lead}><strong>{b.lead}</strong> {b.text}</li>
                ))}
              </ul>
            </article>
          ))}
        </CvSection>

        <CvSection id="cv-skills" title="Skills & tools">
          <dl className="cv-skills">
            {skills.map((s) => (
              <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>
            ))}
          </dl>
        </CvSection>

        <CvSection id="cv-education" title="Education">
          {education.map((e) => (
            <article className="cv-entry" key={e.degree}>
              <header className="cv-entry-head">
                <h3>{e.degree}</h3>
                <p className="cv-entry-meta">
                  {e.school}
                  <span className="cv-dates">{e.dates}</span>
                </p>
              </header>
              {e.note && <p className="cv-note">{e.note}</p>}
            </article>
          ))}
        </CvSection>

        <div className="cv-end">
          <a className="text-link" href="/#work">See the work behind the CV <span aria-hidden="true">→</span></a>
          <a className="button secondary" href={contact.cvPdf} download>Download PDF CV <span aria-hidden="true">↓</span></a>
        </div>
      </main>
      <Footer page="cv" />
    </>
  );
}
