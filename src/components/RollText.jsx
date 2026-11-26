import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Character "roll" reveal, adapted from the "Collection / 128" title effect on
// madewithgsap.com/effects. Each character is rendered twice, one copy stacked
// under the other inside a clipped line. On mount every character slides up to
// its lower copy, in random order. Screen readers get the plain text.
export default function RollText({ text, className = '', as: Tag = 'span' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const chars = ref.current.querySelectorAll(':scope > .roll-char');
    const tween = gsap.to(chars, {
      yPercent: -100,
      delay: 0.3,
      duration: 1,
      ease: 'expo.inOut',
      stagger: { each: 0.034, from: 'random' },
      // Hide the copies that rolled out, so no descender peeks in from above.
      onComplete: () => chars.forEach((c) => { c.firstElementChild.style.visibility = 'hidden'; }),
    });
    return () => {
      tween.revert();
      chars.forEach((c) => { c.firstElementChild.style.visibility = ''; });
    };
  }, [text]);

  return (
    <Tag className={`roll-text ${className}`} aria-label={text}>
      <span ref={ref} className="roll-line" aria-hidden="true">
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
