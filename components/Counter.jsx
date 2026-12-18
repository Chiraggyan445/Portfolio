'use client';
import { useEffect, useRef } from 'react';

/* Counts up from 0 to `n` (ease-out cubic, 1.1s) the first time it is 60% visible. */
export default function Counter({ n, suffix = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let raf;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting || still) return;
      io.unobserve(el);
      let t0 = null;
      const step = t => {
        t0 ??= t;
        const k = Math.min((t - t0) / 1100, 1);
        el.textContent = Math.round(n * (1 - (1 - k) ** 3)) + suffix;
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }), { threshold: .6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n, suffix]);

  return <b ref={ref}>{n}{suffix}</b>;
}
