'use client';
import { useEffect } from 'react';

/*
 * Page-wide effects, ported from the original main.js:
 * scroll progress bar, sticky-nav colour swap, and (on fine pointers only)
 * the trailing cursor, 3D card tilt, magnetic buttons and hero photo parallax.
 * Renders the #prog bar and #cur cursor itself.
 */
export default function Effects() {
  useEffect(() => {
    const $ = s => document.querySelector(s);
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const nav = $('#nav'), prog = $('#prog'), hero = $('#top');
    const off = [];
    const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); off.push(() => el.removeEventListener(ev, fn, opt)); };

    /* nav + progress */
    const onScroll = () => {
      const h = document.documentElement;
      prog.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
      nav.classList.toggle('stuck', h.scrollTop > hero.offsetHeight - 70);
    };
    on(window, 'scroll', onScroll, { passive: true });
    onScroll();

    /* fine pointer fx: cursor, tilt, magnetic, parallax */
    let raf;
    if (matchMedia('(hover:hover) and (pointer:fine)').matches && !still) {
      const cur = $('#cur');
      let x = 0, y = 0, cx = 0, cy = 0;
      on(window, 'pointermove', e => { x = e.clientX; y = e.clientY; });
      const loop = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop); };
      loop();
      on(document, 'pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.card,.stk')));

      document.querySelectorAll('.card').forEach(c => {
        on(c, 'pointermove', e => {
          const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
          c.style.transform = `perspective(900px) rotateX(${-py * 7}deg) rotateY(${px * 7}deg) translateY(-6px)`;
        });
        on(c, 'pointerleave', () => { c.style.transform = ''; });
      });

      document.querySelectorAll('.btn').forEach(b => {
        on(b, 'pointermove', e => {
          const r = b.getBoundingClientRect();
          b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .25}px`;
        });
        on(b, 'pointerleave', () => { b.style.translate = ''; });
      });

      const pic = $('#pic');
      on(hero, 'pointermove', e => {
        const r = hero.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        pic.style.transform = `translate(${px * -18}px,${py * -14}px)`;
      });
    }

    return () => { off.forEach(f => f()); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div id="prog"></div>
      <div id="cur"></div>
    </>
  );
}
