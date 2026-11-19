import { useEffect, useRef } from 'react';
import { createOrbitSketch } from '../sketches/orbitSketch.js';

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// Mounts one p5 instance for the component's lifetime. The active lens is
// passed through a ref so switching tabs never rebuilds the canvas.
export default function OrbitCanvas({ lens }) {
  const hostRef = useRef(null);
  const stateRef = useRef({ lens, reducedMotion: prefersReducedMotion() });
  const instanceRef = useRef(null);

  useEffect(() => {
    stateRef.current.lens = lens;
    instanceRef.current?.redraw(); // repaint even when the loop is paused
  }, [lens]);

  useEffect(() => {
    const host = hostRef.current;
    let instance = null;
    let cancelled = false;
    const cleanups = [];

    // p5 loads after the page content has rendered, in its own chunk.
    import('../sketches/p5-lite.js').then(({ default: P5 }) => {
      if (cancelled) return;
      instance = new P5(createOrbitSketch(() => stateRef.current), host);
      instanceRef.current = instance;
      cleanups.push(...observe(instance));
    });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      instance?.remove();
      instanceRef.current = null;
    };
  }, []);

  function observe(instance) {
    const host = hostRef.current;

    const resize = new ResizeObserver(() => instance.resize?.());
    resize.observe(host);

    // Stop drawing when the hero is off screen to save battery.
    const visible = new IntersectionObserver(([entry]) => {
      if (stateRef.current.reducedMotion) return;
      if (entry.isIntersecting) instance.loop();
      else instance.noLoop();
    });
    visible.observe(host);

    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotion = (e) => {
      stateRef.current.reducedMotion = e.matches;
      if (e.matches) { instance.noLoop(); instance.redraw(); } else instance.loop();
    };
    motion?.addEventListener('change', onMotion);

    return [
      () => resize.disconnect(),
      () => visible.disconnect(),
      () => motion?.removeEventListener('change', onMotion),
    ];
  }

  return <div className="orbit-canvas" ref={hostRef} aria-hidden="true" />;
}
