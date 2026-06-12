// ============================================================
// Simulator Page – two-step workflow:
//   Step 1: DecisionForm
//   Step 2: Timeline + FutureCards + ReflectionForm + Letter
// Imports: src/styles/simulator.css
// ============================================================

import { useState, useRef } from 'react';
import { useRouter } from '../../Utils/router';
import DecisionForm from '../../Components/DecisionForm/DecisionForm';
import FutureCard from '../../Components/FutureCard/FutureCard';
import Timeline from '../../Components/Timeline/Timeline';
import ReflectionForm from '../../Components/ReflectionForm/ReflectionForm';
import { generateFutures, generateFutureLetter } from '../../Utils/futureGenerator';
import { saveSimulation } from '../../Utils/storage';
import type { Decision, Futures, Reflection, FutureType, Simulation } from '../../types';
import '../../styles/simulator.css';

type Step = 'form' | 'results';

export default function Simulator() {
  const { navigate } = useRouter();
  const [step, setStep] = useState<Step>('form');
  const [decision, setDecision] = useState<Decision | null>(null);
  const [futures, setFutures] = useState<Futures | null>(null);
  const [reflection, setReflection] = useState<Reflection | null>(null);
  const [letter, setLetter] = useState<string>('');
  const [saved, setSaved] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Step 1 → 2: generate futures
  const handleDecisionSubmit = (d: Decision) => {
    const generated = generateFutures(d);
    setDecision(d);
    setFutures(generated);
    setStep('results');
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  // Reflection saved → generate letter
  const handleReflectionSave = (r: Reflection) => {
    setReflection(r);
    if (decision) {
      setLetter(generateFutureLetter(decision, r.chosen));
    }
  };

  // Persist to localStorage
  const handleSaveSimulation = () => {
    if (!decision || !futures) return;
    const simulation: Simulation = {
      id: `sim-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      decision,
      futures,
      reflection: reflection ?? { scariest: '', realistic: '', chosen: '', notes: '' },
    };
    saveSimulation(simulation);
    setSaved(true);
  };

  const resetAll = () => {
    setStep('form');
    setSaved(false);
    setLetter('');
    setReflection(null);
    setDecision(null);
    setFutures(null);
  };

  // ── Step 1: Form ──────────────────────────────────────────
  if (step === 'form') {
    return (
      <main className="simulator-page">
        <div className="page-header">
          <button id="back-home-btn" className="btn btn--ghost btn--sm" onClick={() => navigate('/')}>
            ← Back
          </button>
          <div>
            <h1 className="page-title">New Simulation</h1>
            <p className="page-subtitle">
              Describe your decision and we'll generate four possible futures.
            </p>
          </div>
        </div>

        <div className="simulator-layout">
          <div className="simulator-form-wrapper">
            <DecisionForm onSubmit={handleDecisionSubmit} />
          </div>

          <aside className="simulator-sidebar">
            <div className="info-card">
              <h3>How it works</h3>
              <ol className="info-list">
                <li>Describe your decision honestly</li>
                <li>Adjust the context sliders</li>
                <li>We generate 4 future paths</li>
                <li>Reflect on what surfaces</li>
                <li>Save your simulation</li>
              </ol>
            </div>
            <div className="info-card info-card--accent">
              <span className="info-card__icon">💡</span>
              <p>The more specific your description, the more resonant your futures will be.</p>
            </div>
          </aside>
        </div>
      </main>
    );
  }

  // ── Step 2: Results ───────────────────────────────────────
  return (
    <main className="simulator-page" ref={resultsRef}>
      <div className="page-header">
        <button
          id="back-form-btn"
          className="btn btn--ghost btn--sm"
          onClick={() => { setStep('form'); setSaved(false); setLetter(''); setReflection(null); }}
        >
          ← Edit Decision
        </button>
        <div>
          <h1 className="page-title">Your Four Futures</h1>
          <p className="page-subtitle">
            Each path is a plausible version of your next {decision?.horizon}{' '}
            {decision?.horizon === 1 ? 'year' : 'years'}.
          </p>
        </div>
      </div>

      {/* Decision summary */}
      {decision && (
        <div className="decision-summary">
          <span className="decision-summary__label">Simulating:</span>
          <span className="decision-summary__title">"{decision.title}"</span>
          <div className="decision-summary__tags">
            <span className="tag">{decision.horizon}yr horizon</span>
            <span className="tag">Risk {decision.riskTolerance}/10</span>
            <span className="tag">Confidence {decision.confidence}/10</span>
            <span className="tag">Resources {decision.resources}/10</span>
          </div>
        </div>
      )}

      {/* Timeline */}
      {futures && decision && (
        <section className="results-section">
          <Timeline decisionTitle={decision.title} futures={futures} onBranchClick={() => {}} />
        </section>
      )}

      {/* Four FutureCards */}
      {futures && (
        <section className="results-section">
          <h2 className="section-heading">Explore Each Path</h2>
          <div className="future-cards-grid">
            {(['success', 'failure', 'regret', 'unexpected'] as FutureType[]).map((type) => (
              <FutureCard key={type} future={futures[type]} type={type} />
            ))}
          </div>
        </section>
      )}

      {/* Reflection */}
      <section className="results-section">
        <ReflectionForm initial={reflection ?? {}} onSave={handleReflectionSave} />
      </section>

      {/* Letter from Future Self */}
      {letter && (
        <section className="results-section">
          <div className="future-letter">
            <div className="future-letter__header">
              <span className="future-letter__icon">✉️</span>
              <h2 className="future-letter__title">A Letter From Your Future Self</h2>
            </div>
            <pre className="future-letter__body">{letter}</pre>
          </div>
        </section>
      )}

      {/* Actions */}
      <section className="results-section results-actions">
        <button
          id="save-simulation-btn"
          className={`btn btn--primary btn--lg ${saved ? 'btn--success' : ''}`}
          onClick={handleSaveSimulation}
          disabled={saved}
        >
          {saved ? '✓ Simulation Saved' : 'Save Simulation'}
        </button>
        <button
          id="view-history-btn-sim"
          className="btn btn--ghost btn--lg"
          onClick={() => navigate('/history')}
        >
          View History
        </button>
        <button id="new-simulation-btn" className="btn btn--outline btn--lg" onClick={resetAll}>
          + Start New Simulation
        </button>
      </section>
    </main>
  );
}
