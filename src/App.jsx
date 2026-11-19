import { useCallback, useEffect, useState } from 'react';
import Hero from './components/Hero.jsx';
import WorkSection, { emptyFilters } from './components/WorkSection.jsx';
import DetailDialog from './components/DetailDialog.jsx';
import { Header, About, Toolkit, Closing, Footer } from './components/Sections.jsx';
import { records, lenses } from './data/records.js';

// "#work/<id>" deep-links to an experience record, as in the original site.
const recordFromHash = () => {
  const id = location.hash.startsWith('#work/') ? location.hash.slice(6) : null;
  return records.find((r) => r.id === id && r.kind === 'experience') ?? null;
};

// Top-level state lives here:
// - lens: the selected hero tab (Data / Business / Operations), shared with the p5 animation
// - filters: the work grid filters, which the hero and toolkit can also set
// - detail: the experience record open in the dialog, kept in sync with the URL hash
export default function App() {
  const [lens, setLens] = useState('data');
  const [filters, setFilters] = useState(emptyFilters);
  const [detail, setDetail] = useState(recordFromHash);

  useEffect(() => {
    const onHash = () => setDetail(recordFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openDetail = useCallback((id) => {
    if (location.hash === `#work/${id}`) setDetail(recordFromHash());
    else location.hash = `work/${id}`;
  }, []);

  const closeDetail = useCallback(() => {
    if (location.hash.startsWith('#work/')) history.replaceState(null, '', '#work');
    setDetail(null);
  }, []);

  return (
    <>
      <Header />
      <main id="main">
        <Hero
          lens={lens}
          onLensChange={setLens}
          onExploreLens={() => setFilters({ ...emptyFilters, type: lenses[lens].type })}
        />
        <WorkSection filters={filters} setFilters={setFilters} onOpen={openDetail} />
        <About />
        <Toolkit
          onPickSkill={(skill) => {
            setFilters({ ...emptyFilters, skill });
            location.hash = 'work';
          }}
        />
        <Closing />
      </main>
      <Footer />
      <DetailDialog record={detail} onClose={closeDetail} />
    </>
  );
}
