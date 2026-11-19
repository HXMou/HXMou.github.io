import { useRef } from 'react';
import OrbitCanvas from './OrbitCanvas.jsx';
import { lenses } from '../data/records.js';

const lensKeys = Object.keys(lenses);

// Hero section: intro copy on the left, the "three lenses" board on the right.
// The board combines the p5 canvas, an HTML core label and an accessible tab list
// (arrow keys, Home and End move between tabs).
export default function Hero({ lens, onLensChange, onExploreLens }) {
  const tabRefs = useRef({});

  const onTabKey = (e, key) => {
    let i = lensKeys.indexOf(key);
    if (e.key === 'ArrowRight') i = (i + 1) % lensKeys.length;
    else if (e.key === 'ArrowLeft') i = (i + lensKeys.length - 1) % lensKeys.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = lensKeys.length - 1;
    else return;
    e.preventDefault();
    onLensChange(lensKeys[i]);
    tabRefs.current[lensKeys[i]]?.focus();
  };

  return (
    <section className="hero page-width" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> IRIS MOU <span className="eyebrow-divider">/</span> CORK, IRELAND</p>
        <h1 id="hero-title">Making sense<br />of <em>complexity.</em></h1>
        <p className="hero-description">I bring an operations background and a computer science foundation to the questions behind the numbers.</p>
        <p className="hero-sub">Exploring opportunities in data, business and operational analysis.</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#about">A little about me <span aria-hidden="true">→</span></a>
        </div>
        <div className="hero-footnote"><span>Operations experience</span><i aria-hidden="true">·</i><span>Analytical thinking</span><i aria-hidden="true">·</i><span>Curiosity, always</span></div>
      </div>

      <div className="question-board" aria-label="Explore my three career interests">
        <div className="board-top"><span>ONE BACKGROUND. THREE LENSES.</span></div>
        <div className="board-visual">
          <OrbitCanvas lens={lens} />
          <div className="core" aria-hidden="true"><span>ASK BETTER</span><strong>questions.</strong><span className="core-plus">+</span></div>
        </div>
        <div className="lens-tabs" role="tablist" aria-label="Career lens">
          {lensKeys.map((key) => (
            <button
              key={key}
              id={`lens-${key}`}
              ref={(el) => (tabRefs.current[key] = el)}
              role="tab"
              aria-controls="lens-panel"
              aria-selected={lens === key}
              tabIndex={lens === key ? 0 : -1}
              onClick={() => onLensChange(key)}
              onKeyDown={(e) => onTabKey(e, key)}
            >
              <span>{lenses[key].label}</span>
            </button>
          ))}
        </div>
        <div className="lens-panel" id="lens-panel" role="tabpanel" aria-labelledby={`lens-${lens}`} tabIndex={0}>
          <p>{lenses[lens].description}</p>
          <a href="#work" onClick={onExploreLens}>Explore this lens <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
