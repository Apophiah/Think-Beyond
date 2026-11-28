// ============================================================
// Simulator Page – two-step workflow:
//   Step 1: DecisionForm
//   Step 2: Timeline + FutureCards + ReflectionForm + Letter
// ============================================================

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import DecisionForm from '../../Components/DecisionForm/DecisionForm';
import FutureCard from '../../Components/FutureCard/FutureCard';
import Timeline from '../../Components/Timeline/Timeline';
import ReflectionForm from '../../Components/ReflectionForm/ReflectionForm';
import FutureLetter from '../../Components/FutureLetter/FutureLetter';
import { Icon } from '../../Components/Icons/Icons';
import { generateFutures, generateFutureLetter } from '../../Utils/futureGenerator';
import { saveSimulation, updateReflection } from '../../Utils/storage';
import { PATH_ORDER, horizonLabel } from '../../Utils/paths';
import type { Decision, Futures, Reflection, FutureType, Simulation } from '../../types';

const EMPTY_REFLECTION: Reflection = { scariest: '', realistic: '', chosen: '', notes: '' };

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}

export default function Simulator() {
  const [decision, setDecision] = useState<Decision | null>(null);
  const [futures, setFutures] = useState<Futures | null>(null);
  const [reflection, setReflection] = useState<Reflection | null>(null);
  const [editing, setEditing] = useState(true);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState(false);
  const [highlight, setHighlight] = useState<FutureType | null>(null);
  // Bumped on each generation so cards & reflection remount (fresh flip/animation state)
  const [runId, setRunId] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Clear the timeline highlight after the pulse animation
  useEffect(() => {
    if (!highlight) return;
    const t = setTimeout(() => setHighlight(null), 1600);
    return () => clearTimeout(t);
  }, [highlight]);

  // Move focus to the results heading so screen-reader users hear the new step
  useEffect(() => {
    if (!editing) headingRef.current?.focus({ preventScroll: true });
  }, [editing, runId]);

  // Step 1 → 2: generate futures
  const handleDecisionSubmit = (d: Decision) => {
    setDecision(d);
    setFutures(generateFutures(d));
    setReflection(null);
    setSavedId(null);
    setSaveError(false);
    setEditing(false);
    setRunId((n) => n + 1);
    scrollToTop();
  };

  // Reflection saved → letter appears; persist if the simulation is already saved
  const handleReflectionSave = (r: Reflection) => {
    setReflection(r);
    if (savedId) updateReflection(savedId, r);
    requestAnimationFrame(() =>
      document.querySelector('.future-letter')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      }),
    );
  };

  // Persist to localStorage
  const handleSaveSimulation = () => {
    if (!decision || !futures || savedId) return;
    const simulation: Simulation = {
      id: `sim-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      decision,
      futures,
      reflection: reflection ?? EMPTY_REFLECTION,
    };
    if (saveSimulation(simulation)) setSavedId(simulation.id);
    else setSaveError(true);
  };

  const resetAll = () => {
    setDecision(null);
    setFutures(null);
    setReflection(null);
    setSavedId(null);
    setSaveError(false);
    setEditing(true);
    setRunId((n) => n + 1);
    scrollToTop();
  };

  // ── Step 1: Form ──────────────────────────────────────────
  if (editing || !decision || !futures) {
    return (
      <main className="simulator-page container" id="main" key="form">
        <div className="page-header">
          <p className="eyebrow">Step 1 of 2</p>
          <h1 className="page-title">{decision ? 'Edit your decision' : 'New simulation'}</h1>
          <p className="page-subtitle">Describe your decision and we'll generate four possible futures.</p>
        </div>

        <div className="simulator-layout">
          <DecisionForm key={runId} initial={decision} onSubmit={handleDecisionSubmit} />

          <aside className="simulator-sidebar">
            <div className="info-card glass">
              <h2 className="info-card__title">How it works</h2>
              <ol className="info-list">
                <li>Describe your decision honestly</li>
                <li>Adjust the context sliders</li>
                <li>We generate 4 future paths</li>
                <li>Reflect on what surfaces</li>
                <li>Save your simulation</li>
              </ol>
            </div>
            <div className="info-card info-card--accent">
              <Icon name="sparkles" size={22} />
              <p>High confidence and resources make success stories stronger; low resources make failure harsher.</p>
            </div>
            {decision && (
              <button type="button" className="btn btn--ghost btn--full" onClick={() => setEditing(false)}>
                <Icon name="arrow-left" size={18} /> Back to current results
              </button>
            )}
          </aside>
        </div>
      </main>
    );
  }

  // ── Step 2: Results ───────────────────────────────────────
  const chosen = reflection?.chosen as FutureType | undefined;
  const letter = chosen ? generateFutureLetter(decision, chosen) : '';

  return (
    <main className="simulator-page container" id="main" key="results">
      <div className="page-header page-header--row">
        <div>
          <p className="eyebrow">Step 2 of 2</p>
          <h1 className="page-title" tabIndex={-1} ref={headingRef}>
            Your four futures
          </h1>
          <p className="page-subtitle">
            Each path is a plausible version of your next {decision.horizon} {decision.horizon === 1 ? 'year' : 'years'}.
          </p>
        </div>
        <button id="back-form-btn" type="button" className="btn btn--ghost btn--sm" onClick={() => setEditing(true)}>
          <Icon name="edit" size={16} /> Edit decision
        </button>
      </div>

      {/* Decision summary */}
      <div className="decision-summary glass" data-reveal>
        <span className="decision-summary__label">Simulating</span>
        <span className="decision-summary__title">“{decision.title}”</span>
        <div className="tag-list">
          <span className="tag">{horizonLabel(decision.horizon)}</span>
          <span className="tag">Risk {decision.riskTolerance}/10</span>
          <span className="tag">Confidence {decision.confidence}/10</span>
          <span className="tag">Resources {decision.resources}/10</span>
        </div>
      </div>

      <section className="results-section" aria-label="Decision timeline">
        <Timeline decisionTitle={decision.title} futures={futures} onBranchClick={setHighlight} />
      </section>

      <section className="results-section" aria-labelledby="paths-heading" key={`cards-${runId}`}>
        <h2 className="section-heading" id="paths-heading">
          Explore each path
        </h2>
        <p className="section-hint">Flip a card to read the full story.</p>
        <div className="future-cards-grid">
          {PATH_ORDER.map((type, i) => (
            <FutureCard key={type} future={futures[type]} type={type} index={i} highlighted={highlight === type} />
          ))}
        </div>
      </section>

      <section className="results-section">
        <ReflectionForm key={`reflect-${runId}`} initial={reflection ?? {}} onSave={handleReflectionSave} />
      </section>

      {letter && chosen && (
        <section className="results-section">
          <FutureLetter letter={letter} chosen={chosen} />
        </section>
      )}

      <section className="results-section results-actions" aria-label="Simulation actions">
        <button
          id="save-simulation-btn"
          type="button"
          className={`btn btn--primary btn--lg ${savedId ? 'btn--success' : ''}`}
          onClick={handleSaveSimulation}
          disabled={!!savedId}
        >
          <Icon name={savedId ? 'check' : 'bookmark'} size={20} />
          {savedId ? 'Simulation saved' : 'Save simulation'}
        </button>
        <Link id="view-history-btn-sim" to="/history" className="btn btn--ghost btn--lg">
          <Icon name="clock" size={20} /> View history
        </Link>
        <button id="new-simulation-btn" type="button" className="btn btn--outline btn--lg" onClick={resetAll}>
          <Icon name="plus" size={20} /> Start new simulation
        </button>
        <p className="results-actions__status" role="status">
          {saveError
            ? 'Could not save — your browser storage may be full or disabled.'
            : savedId
              ? reflection
                ? 'Saved to this browser. Later reflection changes are saved automatically.'
                : 'Saved to this browser. Reflect above and it will be added to this simulation.'
              : ''}
        </p>
      </section>
    </main>
  );
}
