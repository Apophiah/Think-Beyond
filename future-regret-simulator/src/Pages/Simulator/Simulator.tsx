// ============================================================
// Simulator Page – three phases:
//   form    → DecisionForm
//   loading → AI writes personalised futures (falls back offline)
//   results → Timeline + FutureCards + Insights + Reflection + Letter
// ============================================================

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import DecisionForm from '../../Components/DecisionForm/DecisionForm';
import FutureCard from '../../Components/FutureCard/FutureCard';
import Timeline from '../../Components/Timeline/Timeline';
import ReflectionForm from '../../Components/ReflectionForm/ReflectionForm';
import FutureLetter from '../../Components/FutureLetter/FutureLetter';
import InsightsPanel from '../../Components/InsightsPanel/InsightsPanel';
import LoadingFutures from '../../Components/LoadingFutures/LoadingFutures';
import { Icon } from '../../Components/Icons/Icons';
import { generateFutures, generateFutureLetter, buildLocalInsights } from '../../Utils/futureGenerator';
import { generateFuturesAI, generateLetterAI, fallbackReason } from '../../Utils/aiClient';
import { saveSimulation, updateSimulation } from '../../Utils/storage';
import { PATH_ORDER, horizonLabel } from '../../Utils/paths';
import { downloadText, simulationToMarkdown, slugify } from '../../Utils/exportText';
import type {
  Decision,
  Futures,
  FutureSource,
  FutureType,
  Insights,
  Reflection,
  Simulation,
} from '../../types';

type Phase = 'form' | 'loading' | 'results';
const EMPTY_REFLECTION: Reflection = { scariest: '', realistic: '', chosen: '', notes: '' };
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollToTop = () => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });

export default function Simulator() {
  const [phase, setPhase] = useState<Phase>('form');
  const [decision, setDecision] = useState<Decision | null>(null);
  const [futures, setFutures] = useState<Futures | null>(null);
  const [insights, setInsights] = useState<Insights | null>(null);
  const [source, setSource] = useState<FutureSource>('offline');
  const [notice, setNotice] = useState('');
  const [reflection, setReflection] = useState<Reflection | null>(null);
  const [letter, setLetter] = useState('');
  const [letterLoading, setLetterLoading] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState(false);
  const [highlight, setHighlight] = useState<FutureType | null>(null);
  const [createdAt, setCreatedAt] = useState(() => new Date().toISOString());
  // Bumped on each generation so cards & reflection remount with fresh state
  const [runId, setRunId] = useState(0);
  const requestRef = useRef(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Clear the timeline highlight after the pulse animation
  useEffect(() => {
    if (!highlight) return;
    const t = setTimeout(() => setHighlight(null), 1600);
    return () => clearTimeout(t);
  }, [highlight]);

  // Move focus to the results heading so screen-reader users hear the new step
  useEffect(() => {
    if (phase === 'results') headingRef.current?.focus({ preventScroll: true });
  }, [phase, runId]);

  /** Ask the AI for personalised futures; fall back to the offline engine on any failure */
  const generate = async (d: Decision) => {
    const request = ++requestRef.current;
    setDecision(d);
    setReflection(null);
    setLetter('');
    setSavedId(null);
    setSaveError(false);
    setNotice('');
    setPhase('loading');
    scrollToTop();

    let result: { futures: Futures; insights: Insights; source: FutureSource; notice: string };
    try {
      const ai = await generateFuturesAI(d);
      result = { ...ai, source: 'ai', notice: '' };
    } catch (err) {
      result = {
        futures: generateFutures(d),
        insights: buildLocalInsights(d),
        source: 'offline',
        notice: fallbackReason(err),
      };
    }
    if (request !== requestRef.current) return; // cancelled or superseded

    setFutures(result.futures);
    setInsights(result.insights);
    setSource(result.source);
    setNotice(result.notice);
    setCreatedAt(new Date().toISOString());
    setRunId((n) => n + 1);
    setPhase('results');
    scrollToTop();
  };

  const cancelLoading = () => {
    requestRef.current++;
    setPhase(futures ? 'results' : 'form');
  };

  // Reflection saved → write the letter from the chosen future
  const handleReflectionSave = async (r: Reflection) => {
    if (!decision || !futures) return;
    setReflection(r);
    const chosen = r.chosen as FutureType;
    let text: string;
    if (source === 'ai') {
      setLetterLoading(true);
      setLetter('');
      try {
        text = await generateLetterAI(decision, chosen, futures[chosen], r.notes);
      } catch {
        text = generateFutureLetter(decision, chosen);
      } finally {
        setLetterLoading(false);
      }
    } else {
      text = generateFutureLetter(decision, chosen);
    }
    setLetter(text);
    if (savedId) updateSimulation(savedId, { reflection: r, letter: text });
    requestAnimationFrame(() =>
      document
        .querySelector('.future-letter')
        ?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }),
    );
  };

  /** The current results as a Simulation object (for saving / exporting) */
  const currentSimulation = (id = savedId ?? 'unsaved'): Simulation | null =>
    decision && futures
      ? {
          id,
          createdAt,
          decision,
          futures,
          reflection: reflection ?? EMPTY_REFLECTION,
          source,
          insights: insights ?? undefined,
          letter: letter || undefined,
        }
      : null;

  const handleSaveSimulation = () => {
    if (savedId) return;
    const sim = currentSimulation(`sim-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
    if (!sim) return;
    if (saveSimulation(sim)) setSavedId(sim.id);
    else setSaveError(true);
  };

  const handleDownload = () => {
    const sim = currentSimulation();
    if (sim) downloadText(`future-${slugify(sim.decision.title)}.md`, simulationToMarkdown(sim));
  };

  const resetAll = () => {
    requestRef.current++;
    setDecision(null);
    setFutures(null);
    setInsights(null);
    setReflection(null);
    setLetter('');
    setSavedId(null);
    setSaveError(false);
    setNotice('');
    setPhase('form');
    setRunId((n) => n + 1);
    scrollToTop();
  };

  // ── Loading ───────────────────────────────────────────────
  if (phase === 'loading' && decision) {
    return (
      <main className="simulator-page container" id="main" key="loading">
        <div className="page-header">
          <p className="eyebrow">Simulating</p>
          <h1 className="page-title">Looking ahead…</h1>
        </div>
        <LoadingFutures title={decision.title} />
        <div className="loading-actions">
          <button id="cancel-loading-btn" type="button" className="btn btn--ghost btn--sm" onClick={cancelLoading}>
            <Icon name="x" size={16} /> Cancel
          </button>
        </div>
      </main>
    );
  }

  // ── Form ──────────────────────────────────────────────────
  if (phase === 'form' || !decision || !futures) {
    return (
      <main className="simulator-page container" id="main" key="form">
        <div className="page-header">
          <p className="eyebrow">Step 1 of 2</p>
          <h1 className="page-title">{decision ? 'Edit your simulation' : 'New simulation'}</h1>
          <p className="page-subtitle">
            Describe a decision, or simply where you are in life, and see four ways the next few years could go.
          </p>
        </div>

        <div className="simulator-layout">
          <DecisionForm key={runId} initial={decision} onSubmit={generate} />

          <aside className="simulator-sidebar">
            <div className="info-card glass">
              <h2 className="info-card__title">How it works</h2>
              <ol className="info-list">
                <li>Describe your decision or situation</li>
                <li>Pick a time horizon and set the sliders</li>
                <li>AI writes 4 futures just for you</li>
                <li>Read the insights and reflect</li>
                <li>Get a letter from your future self</li>
              </ol>
            </div>
            <div className="info-card info-card--accent">
              <Icon name="sparkles" size={22} />
              <p>
                Mention real details like your studies, job, money, family and goals. The AI uses them to make each
                future specific to you.
              </p>
            </div>
            {futures && (
              <button type="button" className="btn btn--ghost btn--full" onClick={() => setPhase('results')}>
                <Icon name="arrow-left" size={18} /> Back to current results
              </button>
            )}
          </aside>
        </div>
      </main>
    );
  }

  // ── Results ───────────────────────────────────────────────
  const chosen = reflection?.chosen as FutureType | undefined;
  const years = `${decision.horizon} ${decision.horizon === 1 ? 'year' : 'years'}`;

  return (
    <main className="simulator-page container" id="main" key="results">
      <div className="page-header page-header--row">
        <div>
          <p className="eyebrow">Step 2 of 2</p>
          <h1 className="page-title" tabIndex={-1} ref={headingRef}>
            Your four futures
          </h1>
          <p className="page-subtitle">Each path is a plausible version of your next {years}.</p>
        </div>
        <div className="page-header__actions">
          <button id="back-form-btn" type="button" className="btn btn--ghost btn--sm" onClick={() => setPhase('form')}>
            <Icon name="edit" size={16} /> Edit
          </button>
          <button id="regenerate-btn" type="button" className="btn btn--ghost btn--sm" onClick={() => generate(decision)}>
            <Icon name="flip" size={16} /> Regenerate
          </button>
        </div>
      </div>

      {/* Decision summary */}
      <div className="decision-summary glass" data-reveal>
        <span className={`source-badge source-badge--${source}`}>
          <Icon name={source === 'ai' ? 'sparkles' : 'compass'} size={14} />
          {source === 'ai' ? 'Personalised by AI' : 'Built-in story engine'}
        </span>
        <span className="decision-summary__title">“{decision.title}”</span>
        <div className="tag-list">
          <span className="tag">{horizonLabel(decision.horizon)}</span>
          {decision.age && <span className="tag">Age {decision.age}</span>}
          <span className="tag">Risk {decision.riskTolerance}/10</span>
          <span className="tag">Confidence {decision.confidence}/10</span>
          <span className="tag">Resources {decision.resources}/10</span>
        </div>
        {decision.situation && <p className="decision-summary__situation">{decision.situation}</p>}
      </div>

      {notice && (
        <div className="notice" role="status">
          <Icon name="compass" size={18} />
          <p>{notice}</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => generate(decision)}>
            Try AI again
          </button>
        </div>
      )}

      <section className="results-section" aria-label="Decision timeline">
        <Timeline decisionTitle={decision.title} futures={futures} onBranchClick={setHighlight} />
      </section>

      <section className="results-section" aria-labelledby="paths-heading" key={`cards-${runId}`}>
        <h2 className="section-heading" id="paths-heading">
          Explore each path
        </h2>
        <p className="section-hint">
          Flip a card to read the full story{source === 'ai' ? ' and what happens along the way' : ''}.
        </p>
        <div className="future-cards-grid">
          {PATH_ORDER.map((type, i) => (
            <FutureCard key={type} future={futures[type]} type={type} index={i} highlighted={highlight === type} />
          ))}
        </div>
      </section>

      {insights && (
        <section className="results-section" key={`insights-${runId}`}>
          <InsightsPanel insights={insights} />
        </section>
      )}

      <section className="results-section">
        <ReflectionForm key={`reflect-${runId}`} initial={reflection ?? {}} onSave={handleReflectionSave} />
      </section>

      {letterLoading && (
        <section className="results-section">
          <div className="letter-loading glass" role="status">
            <Icon name="mail" size={22} />
            <p>Your future self is writing to you…</p>
          </div>
        </section>
      )}

      {letter && chosen && !letterLoading && (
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
        <button id="download-btn" type="button" className="btn btn--ghost btn--lg" onClick={handleDownload}>
          <Icon name="download" size={20} /> Download
        </button>
        <button id="print-btn" type="button" className="btn btn--ghost btn--lg" onClick={() => window.print()}>
          <Icon name="printer" size={20} /> Print / PDF
        </button>
        <Link id="view-history-btn-sim" to="/history" className="btn btn--ghost btn--lg">
          <Icon name="clock" size={20} /> History
        </Link>
        <button id="new-simulation-btn" type="button" className="btn btn--outline btn--lg" onClick={resetAll}>
          <Icon name="plus" size={20} /> New simulation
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
