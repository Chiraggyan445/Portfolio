'use client';
import { useEffect, useRef } from 'react';
import { roles } from '@/lib/data';

/* Typewriter that cycles through roles: deletes, types the next one, pauses. */
export default function Typing() {
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const el = ref.current;
    let r = 0, i = roles[0].length, del = true, timer;
    const tick = () => {
      if (del) { i--; if (i <= 0) { del = false; r = (r + 1) % roles.length; } }
      else { i++; if (i >= roles[r].length) { del = true; el.textContent = roles[r]; timer = setTimeout(tick, 1800); return; } }
      el.textContent = roles[r].slice(0, Math.max(i, 0)) || '\u00a0';
      timer = setTimeout(tick, del ? 40 : 75);
    };
    timer = setTimeout(tick, 2200);
    return () => clearTimeout(timer);
  }, []);

  return <b id="type" ref={ref}>{roles[0]}</b>;
}
