// ============================================================
// Home Page – animated hero with grid, orbs, feature pills
// Imports: src/styles/home.css
// ============================================================

import { useEffect, useRef } from 'react';
import { useRouter } from '../../Utils/router';
import '../../styles/home.css';

export default function Home() {
  const { navigate } = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    // Trigger entrance animation
    requestAnimationFrame(() => hero.classList.add('hero--visible'));
  }, []);

  return (
    <main className="home-page">
      {/* Animated background grid */}
      <div className="home-grid" aria-hidden="true" />

      {/* Floating orbs */}
      <div className="orb orb--1" aria-hidden="true" />
      <div className="orb orb--2" aria-hidden="true" />
      <div className="orb orb--3" aria-hidden="true" />

      <div className="home-hero" ref={heroRef}>
        {/* Badge */}
        <div className="home-badge">
          <span className="home-badge__dot" />
          Future Simulation Engine
        </div>

        {/* Title */}
        <h1 className="home-title">
          Future Regret
          <span className="home-title--accent"> Simulator</span>
        </h1>

        {/* Subtitle */}
        <p className="home-subtitle">
          Explore possible futures before making major decisions.
          <br />
          Four paths. One choice. Infinite clarity.
        </p>

        {/* Feature pills */}
        <div className="home-features" aria-label="Key features">
          {[
            { icon: '🧠', text: 'Scenario Generation' },
            { icon: '📊', text: 'Outcome Scoring' },
            { icon: '✉️', text: 'Future Self Letters' },
            { icon: '🔒', text: 'Private & Local' },
          ].map((f) => (
            <div key={f.text} className="home-feature-pill">
              <span>{f.icon}</span>
              <span>{f.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="home-actions">
          <button
            id="start-simulation-btn"
            className="btn btn--primary btn--xl"
            onClick={() => navigate('/simulator')}
          >
            <span>Start Simulation</span>
            <span className="btn-icon">→</span>
          </button>
          <button
            id="view-history-btn"
            className="btn btn--ghost btn--xl"
            onClick={() => navigate('/history')}
          >
            View History
          </button>
        </div>

        {/* Stats strip */}
        <div className="home-stats">
          {[
            { label: 'Future Paths', value: '4' },
            { label: 'Templates', value: '64+' },
            { label: 'Horizons', value: '3' },
          ].map((s) => (
            <div key={s.label} className="home-stat">
              <span className="home-stat__value">{s.value}</span>
              <span className="home-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint dot */}
      <div className="scroll-hint" aria-hidden="true">
        <div className="scroll-hint__dot" />
      </div>
    </main>
  );
}
