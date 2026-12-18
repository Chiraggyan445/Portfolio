'use client';
import { useState } from 'react';
import { projects, filters } from '@/lib/data';
import ProjectArt from './ProjectArt';

export default function Projects() {
  const [active, setActive] = useState('all');

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(([key, label]) => (
          <button key={key} id={`f-${key}`} data-f={key} aria-pressed={active === key} onClick={() => setActive(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid" id="grid">
        {projects.map(p => {
          const hide = active !== 'all' && !p.f.includes(active);
          const cls = ['card', p.big && 'big', hide && 'hide'].filter(Boolean).join(' ');
          return (
            <article key={p.n} className={cls} data-f={p.f.join(' ')}>
              <div className="art" data-sp="" style={p.bg ? { background: p.bg } : undefined}>
                {p.img
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={p.img} alt={`${p.n} logo`} className={p.contain ? 'contain' : ''} />
                  : <ProjectArt bg={p.art[0]} fg={p.art[1]} acc={p.art[2]} label={p.art[3]} shape={p.art[4]} />}
                {p.url
                  ? <span className="live"><i></i>Live</span>
                  : <span className="live cook">Cooking 🍳</span>}
              </div>
              <div className="body">
                <h3>{p.n}</h3>
                <p>{p.d}</p>
                <div className="tags">{p.t.map(x => <span key={x}>{x}</span>)}</div>
                <div className="go">
                  {p.url
                    ? <a href={p.url} target="_blank" rel="noopener">{p.lbl} ↗</a>
                    : <span className="soon">Demo dropping soon</span>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
