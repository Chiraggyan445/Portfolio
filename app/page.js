/* eslint-disable @next/next/no-img-element */
import { stack, vibes, jobs, responsibilities, wsTags, skills } from '@/lib/data';
import Effects from '@/components/Effects';
import Typing from '@/components/Typing';
import Counter from '@/components/Counter';
import Projects from '@/components/Projects';
import CopyButton from '@/components/CopyButton';
import ScrollFx from '@/components/ScrollFx';

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M4 12.5l5 5L20 6.5" /></svg>
);

/* The list is rendered twice so the -50% translate loops seamlessly. */
const Marquee = ({ items, id }) => (
  <div className="track" id={id}>
    {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
  </div>
);

export default function Home() {
  return (
    <>
      <Effects />
      <ScrollFx />

      <nav id="nav">
        <a className="logo" href="#top"><i>CG</i>chirag.dev</a>
        <div className="links">
          <a href="#about">About</a><a href="#work">Experience</a><a href="#wantosolve">WantoSolve</a><a href="#projects">Projects</a><a href="#skills">Skills</a>
        </div>
        <a className="btn" href="#contact">Let&apos;s talk <span className="arrow">→</span></a>
      </nav>

      <header className="hero band" id="top" data-sp="exit">
        <div className="wrap">
          <div>
            <span className="hi"><span className="dot"></span>Open to cool projects &amp; roles</span>
            <h1><span className="ln"><span>hey, i&apos;m</span></span><span className="ln"><span>Chirag.</span></span></h1>
            <div className="role">I&apos;m a <Typing /><span className="caret"></span></div>
            <p className="lead">I build full-stack products end to end — AI-powered recruitment platforms, booking and invoicing systems, ERPs and REST APIs — with React, Next.js, Node, Laravel and a strong base in ML and generative AI.</p>
            <div className="cta">
              <a className="btn" href="#projects">See my work <span className="arrow">→</span></a>
              <a className="btn alt" href="#contact">Say hi 👋</a>
            </div>
            <div className="meta">
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></svg>Pune, India</span>
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>Ex Full Stack Dev @ Zepcruit</span>
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 2l2.6 6.6L21 9.3l-5 4.4 1.5 6.8L12 17l-5.5 3.5L8 13.7 3 9.3l6.4-.7z" /></svg>Founder @ WantoSolve</span>
            </div>
          </div>
          <div className="pic" id="pic">
            <svg className="badge" viewBox="0 0 140 140" aria-hidden="true">
              <circle cx="70" cy="70" r="66" fill="#d6ff3d" stroke="#111010" strokeWidth="3" />
              <defs><path id="c" d="M70,70 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" /></defs>
              <text><textPath href="#c">BUILD · SOLVE · GROW · BUILD · SOLVE · GROW ·</textPath></text>
              <path d="M70 52l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#ff3b2f" stroke="#111010" strokeWidth="2" />
            </svg>
            <div className="frame"><img src="/assets/img/chirag.jpg" alt="Portrait of Chirag Gyanchandani" /></div>
            <span className="stk s1">⚛ React + Next.js</span>
            <span className="stk w s2">🤖 AI / LLMs</span>
            <span className="stk k s3">Node · Express</span>
            <span className="stk w s4">MCA &apos;26 🎓</span>
          </div>
        </div>
      </header>

      <div className="mq" aria-hidden="true" data-sp=""><Marquee id="mq1" items={stack} /></div>
      <div className="mq l" aria-hidden="true" data-sp=""><Marquee id="mq2" items={vibes} /></div>

      <section className="about band" id="about">
        <div className="wrap">
          <div className="rv">
            <span className="kick">about me</span>
            <h2>Shipping real products, <em>not just side quests.</em></h2>
            <p className="lead" style={{ marginTop: 22 }}>Full Stack Developer with hands-on experience building full-stack business applications, AI-enabled recruitment workflows and REST APIs. I build role-based dashboards, booking and invoicing systems, database-driven apps, API integrations and deployment workflows.</p>
            <p className="lead">Under the hood there&apos;s a strong foundation in data science, machine learning and generative AI — so the products I build can think a little, too. Most recently I built AI recruitment workflows at Zepcruit, and I turn business problems into software at my studio, WantoSolve.</p>
          </div>
          <div className="stats rv">
            <div className="stat"><Counter n={8} /><span>products built, from ERPs to food delivery</span></div>
            <div className="stat"><Counter n={3} /><span>live sites you can click right now</span></div>
            <div className="stat"><Counter n={60} suffix="+" /><span>tools, frameworks &amp; APIs in the kit</span></div>
            <div className="stat"><b>MCA</b><span>MIT ADT University, 2024–26</span></div>
          </div>
        </div>
      </section>

      <section className="exp band" id="work">
        <div className="wrap">
          <div className="head rv">
            <div><span className="kick">experience</span><h2>Where I&apos;ve been building.</h2></div>
            <p className="lead" style={{ maxWidth: '40ch', margin: 0 }}>From an internship shipping a food-delivery platform to running my own software studio.</p>
          </div>
          <div className="jobs" id="jobs">
            {jobs.map(j => (
              <article className="job rv" key={j.t}>
                <div>
                  <div className="when">{j.w}</div>
                  <h3>{j.t}</h3>
                  <div className="co">{j.c}</div>
                  {j.now && <span className="now"><span className="dot"></span>Current</span>}
                </div>
                <div>
                  <ul>{j.b.map(x => <li key={x}>{x}</li>)}</ul>
                  <div className="tags">{j.k.map(x => <span key={x}>{x}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ws band" id="wantosolve">
        <div className="wrap">
          <div className="rv">
            <span className="kick">my studio</span>
            <div className="motto" data-sp="enter"><span>BUILD.</span><span>SOLVE.</span><span>GROW.</span></div>
            <h3 style={{ fontSize: 'clamp(22px,2.6vw,30px)' }}>WantoSolve — Software Engineering &amp; Digital Solutions</h3>
            <p style={{ fontWeight: 700, margin: '8px 0 16px' }}>Founder / Software Developer</p>
            <p className="lead">A problem-first software studio building innovative software applications, AI-powered solutions and business automation systems. I turn business requirements into working digital products through full-stack development, software architecture, API integrations, database design and AI-driven implementations.</p>
            <div className="tags" id="wstags" style={{ marginBottom: 26 }}>{wsTags.map(x => <span key={x}>{x}</span>)}</div>
            <a className="btn" href="https://wantosolve.site" target="_blank" rel="noopener">Visit wantosolve.site <span className="arrow">→</span></a>
          </div>
          <div className="resp rv" id="resp">
            {responsibilities.map(x => <div key={x}><Check /><span>{x}</span></div>)}
          </div>
        </div>
      </section>

      <section className="proj band" id="projects">
        <div className="wrap">
          <div className="head rv">
            <div><span className="kick">selected work</span><h2>Things I&apos;ve shipped.</h2></div>
            <p className="lead" style={{ maxWidth: '42ch', margin: 0 }}>Tap a filter, hover a card, click the live ones.</p>
          </div>
          <Projects />
        </div>
      </section>

      <section className="skills band" id="skills">
        <div className="wrap">
          <div className="rv">
            <span className="kick" style={{ background: 'var(--blk)', color: 'var(--lime)' }}>tech stack</span><h2>The toolkit.</h2>
            <p className="lead" style={{ marginTop: 18 }}>Frontend to backend, databases to deployment, regression to LLMs.</p>
          </div>
          <div className="board" id="board">
            {skills.map(([h, a]) => (
              <div className="grp rv" key={h}>
                <h3>{h}</h3>
                <div className="chips">{a.map(x => <span key={x}>{x}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="edu band" id="edu">
        <div className="wrap">
          <div className="rv">
            <span className="kick">education</span>
            <h2>Learning, on repeat.</h2>
            <div className="steps" data-sp="enter">
              <div className="step"><b>2024 – 2026</b><h3>Master of Computer Applications (MCA)</h3><p>MIT ADT University, Pune</p></div>
              <div className="step"><b>2021 – 2024</b><h3>Bachelor of Computer Applications (BCA)</h3><p>Vishwakarma University, Pune</p></div>
            </div>
          </div>
          <div className="rv">
            <span className="kick" style={{ background: 'var(--lime)' }}>certifications</span>
            <h2>Levelled up.</h2>
            <div className="cert"><div className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="12" cy="9" r="6" /><path d="M8.5 14L7 22l5-3 5 3-1.5-8" /></svg></div><div><h3>Full Stack Data Science &amp; AI</h3><p>Naresh IT · 2025</p></div></div>
            <div className="cert"><div className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /></svg></div><div><h3>Full Stack Development</h3><p>Naresh IT · 2024</p></div></div>
          </div>
        </div>
      </section>

      <section className="contact band" id="contact">
        <div className="wrap">
          <h2 className="rv" data-sp="enter">Got an idea? <span>Let&apos;s build it.</span></h2>
          <p className="lead">Hiring, collaborating, or have a business problem that needs software — my inbox is open.</p>
          <div className="rows">
            <div className="row"><small>Email</small><a href="mailto:chiraggyanchandani03@gmail.com">chiraggyanchandani03@gmail.com</a><CopyButton value="chiraggyanchandani03@gmail.com">Copy email</CopyButton></div>
            <div className="row"><small>Phone</small><a href="tel:+919325146732">+91 93251 46732</a><CopyButton value="+91 9325146732">Copy number</CopyButton></div>
            <div className="row"><small>Studio</small><a href="https://wantosolve.site" target="_blank" rel="noopener">wantosolve.site ↗</a><span style={{ color: '#b3ada6', fontSize: 15 }}>Based in Pune, Maharashtra, India</span></div>
          </div>
        </div>
      </section>
      <footer><span><b>Chirag Gyanchandani</b> · Full Stack Developer &amp; AI/ML Engineer</span><span>Built with code &amp; caffeine in Pune ✦</span></footer>
    </>
  );
}
