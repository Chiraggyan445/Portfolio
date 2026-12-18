'use client';
import { useEffect } from 'react';

/*
 * Scroll animations.
 *
 * 1. Scroll-linked: every [data-sp] element gets a live `--p` (0 → 1) that CSS
 *    turns into motion (see "scroll animations" in globals.css).
 *      data-sp="exit"    0 while the element's top is at the viewport top, 1 once it has scrolled fully past
 *      data-sp="enter"   0 when its top touches the viewport bottom, 1 when its top reaches 35% of the viewport
 *      data-sp (empty)   0 entering at the bottom, 1 leaving at the top
 * 2. Staggered reveals: items in REVEAL pop in one after another as they enter the viewport.
 *    Browsers without CSS scroll timelines also get the `.rv` section reveals this way.
 *
 * Everything is skipped under prefers-reduced-motion, so content just stays in place.
 */
const REVEAL = '.stats .stat, .resp > div, .grid .card, .cert, .rows .row, .step, .filters button';

export default function ScrollFx() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const root = document.documentElement;

    /* scroll-linked progress */
    const els = [...document.querySelectorAll('[data-sp]')];
    const clamp = v => Math.min(1, Math.max(0, v));
    let queued = false;
    const update = () => {
      queued = false;
      const vh = innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const mode = el.dataset.sp;
        const p = mode === 'exit' ? -r.top / r.height
          : mode === 'enter' ? (vh - r.top) / (vh * .65)
          : (vh - r.top) / (vh + r.height);
        el.style.setProperty('--p', clamp(p).toFixed(4));
      }
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();

    /* staggered reveals */
    const targets = [...document.querySelectorAll(REVEAL)];
    if (!CSS.supports('animation-timeline', 'view()')) targets.push(...document.querySelectorAll('.rv'));
    root.classList.add('sr-on');
    const io = new IntersectionObserver(entries => {
      let k = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.style.setProperty('--i', k++);
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(t => io.observe(t));

    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      io.disconnect();
      root.classList.remove('sr-on');
    };
  }, []);

  return null;
}
