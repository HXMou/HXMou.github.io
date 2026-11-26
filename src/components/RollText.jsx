import { useCallback, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Character "roll" reveal, adapted from the "Collection / 128" title effect on
// madewithgsap.com/effects. Each character is rendered twice, one copy stacked
// under the other inside a clipped line, and slides up to its lower copy in
// random order. It plays once when the page opens and again on every mouse
// hover. Screen readers get the plain text.
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function RollText({ text, className = '', as: Tag = 'span' }) {
  const lineRef = useRef(null);
  const tweenRef = useRef(null);

  const roll = useCallback((delay = 0) => {
    if (reducedMotion() || !lineRef.current) return;
    if (tweenRef.current?.isActive()) return; // let a running roll finish
    const chars = lineRef.current.querySelectorAll(':scope > .roll-char');
    chars.forEach((c) => { c.firstElementChild.style.visibility = ''; });
    tweenRef.current = gsap.fromTo(chars, { yPercent: 0 }, {
      yPercent: -100,
      delay,
      duration: 1,
      ease: 'expo.inOut',
      stagger: { each: 0.034, from: 'random' },
      overwrite: true,
      // Hide the copies that rolled out, so no descender peeks in from above.
      onComplete: () => chars.forEach((c) => { c.firstElementChild.style.visibility = 'hidden'; }),
    });
  }, []);

  useLayoutEffect(() => {
    roll(0.3); // on page open
    return () => {
      tweenRef.current?.revert();
      tweenRef.current = null;
      lineRef.current?.querySelectorAll('.roll-char > span').forEach((s) => { s.style.visibility = ''; });
    };
  }, [text, roll]);

  return (
    <Tag className={`roll-text ${className}`} aria-label={text} onMouseEnter={() => roll(0)}>
      <span ref={lineRef} className="roll-line" aria-hidden="true">
        {[...text].map((ch, i) => (
          <span key={i} className="roll-char">
            <span>{ch === ' ' ? ' ' : ch}</span>
            <span>{ch === ' ' ? ' ' : ch}</span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
