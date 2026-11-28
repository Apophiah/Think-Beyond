// ============================================================
// Home Page – hero with an animated "branching futures" graphic,
// feature cards, how-it-works steps and a closing call to action
// ============================================================

import { Link } from 'react-router-dom';
import { Icon, PathIcon, type IconName } from '../../Components/Icons/Icons';
import { PATH_META, PATH_ORDER } from '../../Utils/paths';
import { getSimulations } from '../../Utils/storage';

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'sparkles', title: 'Personal AI futures', text: 'Describe your real situation and AI writes four futures about you, with milestones along the way.' },
  { icon: 'chart', title: 'Insights & next steps', text: 'See what matters most, practical next steps and warning signs, plus a 0–100 score for each path.' },
  { icon: 'mail', title: 'Future-self letters', text: 'Pick the future you would choose and receive a letter from that you.' },
  { icon: 'lock', title: 'No account needed', text: 'Saved simulations stay in your browser. Download or print any result. Works offline too.' },
];

const STEPS = [
  { title: 'Describe your situation', text: 'A decision you face, or simply where you are now, plus a time horizon of 1–10 years.' },
  { title: 'Explore four futures', text: 'Success, failure, regret and the unexpected, each with a story, milestones and a score.' },
  { title: 'Reflect & save', text: 'Name what scares you, what feels real and what you would choose.' },
];

/** Decorative SVG: one decision branching into four glowing futures */
function BranchArt() {
  // End points for each branch (viewBox 0 0 400 360)
  const ends = [
    { x: 330, y: 60 },
    { x: 350, y: 150 },
    { x: 340, y: 240 },
    { x: 300, y: 320 },
  ];
  return (
    <div className="branch-art" aria-hidden="true">
      <svg viewBox="0 0 400 360" className="branch-art__svg">
        <defs>
          <radialGradient id="ba-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        {PATH_ORDER.map((type, i) => {
          const e = ends[i];
          const d = `M70 190 C 170 190, 200 ${e.y}, ${e.x} ${e.y}`;
          return (
            <g key={type} className={`branch-art__path branch-art__path--${type}`} style={{ '--i': i } as React.CSSProperties}>
              <path d={d} className="branch-art__line" pathLength={1} />
              <circle r="3.5" className="branch-art__spark">
                <animateMotion dur={`${3.2 + i * 0.4}s`} repeatCount="indefinite" path={d} />
              </circle>
              <circle cx={e.x} cy={e.y} r="16" className="branch-art__halo" />
              <circle cx={e.x} cy={e.y} r="8" className="branch-art__node" />
            </g>
          );
        })}
        <circle cx="70" cy="190" r="30" className="branch-art__pulse" />
        <circle cx="70" cy="190" r="18" fill="url(#ba-core)" className="branch-art__core" />
      </svg>
      {/* Floating labels sit on top of the SVG */}
      {PATH_ORDER.map((type, i) => (
        <span key={type} className={`branch-art__label branch-art__label--${i} tone--${type}`}>
          <PathIcon type={type} size={16} />
          {PATH_META[type].short}
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  // Read once on render – cheap, synchronous and always fresh on navigation
  const savedCount = getSimulations().length;

  return (
    <main className="home-page" id="main">
      <section className="hero container">
        <div className="hero__copy">
          <p className="eyebrow hero__in" style={{ '--d': 0 } as React.CSSProperties}>
            <span className="eyebrow__dot" /> Future simulation engine
          </p>
          <h1 className="hero__title hero__in" style={{ '--d': 1 } as React.CSSProperties}>
            Future Regret <span className="gradient-text">Simulator</span>
          </h1>
          <p className="hero__subtitle hero__in" style={{ '--d': 2 } as React.CSSProperties}>
            Explore possible futures before making major decisions, or just ask where you could be in five years. Four paths, written for you.
          </p>
          <div className="hero__actions hero__in" style={{ '--d': 3 } as React.CSSProperties}>
            <Link id="start-simulation-btn" to="/simulator" className="btn btn--primary btn--xl">
              Start Simulation <Icon name="arrow-right" size={20} />
            </Link>
            <Link id="view-history-btn" to="/history" className="btn btn--ghost btn--xl">
              <Icon name="clock" size={20} /> View History
              {savedCount > 0 && <span className="count-badge">{savedCount}</span>}
            </Link>
          </div>
          <dl className="hero__stats hero__in" style={{ '--d': 4 } as React.CSSProperties}>
            <div>
              <dt>Future paths</dt>
              <dd>4</dd>
            </div>
            <div>
              <dt>Time to results</dt>
              <dd>~30s</dd>
            </div>
            <div>
              <dt>Time horizons</dt>
              <dd>4</dd>
            </div>
          </dl>
        </div>
        <BranchArt />
      </section>

      <section className="container section" aria-labelledby="paths-heading">
        <div className="section__head" data-reveal>
          <p className="eyebrow">The four paths</p>
          <h2 id="paths-heading" className="section__title">Every decision has more than one ending</h2>
        </div>
        <div className="path-grid">
          {PATH_ORDER.map((type, i) => (
            <article
              key={type}
              className={`path-tile tone--${type}`}
              data-reveal
              style={{ '--d': i } as React.CSSProperties}
            >
              <span className="path-tile__icon">
                <PathIcon type={type} size={26} />
              </span>
              <h3>{PATH_META[type].label}</h3>
              <p>{PATH_META[type].blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" aria-labelledby="features-heading">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Why use it</p>
          <h2 id="features-heading" className="section__title">Think it through before you leap</h2>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f, i) => (
            <article key={f.title} className="feature-card glass" data-reveal style={{ '--d': i } as React.CSSProperties}>
              <span className="feature-card__icon">
                <Icon name={f.icon} size={24} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section" aria-labelledby="steps-heading">
        <div className="section__head" data-reveal>
          <p className="eyebrow">How it works</p>
          <h2 id="steps-heading" className="section__title">Three steps to a clearer head</h2>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="steps__item" data-reveal style={{ '--d': i } as React.CSSProperties}>
              <span className="steps__num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container section">
        <div className="cta-band glass" data-reveal>
          <div>
            <h2>Your future self is waiting to hear from you.</h2>
            <p>It takes about two minutes. Nothing is uploaded anywhere.</p>
          </div>
          <Link to="/simulator" className="btn btn--primary btn--lg">
            Run a simulation <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
