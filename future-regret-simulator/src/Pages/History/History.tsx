// ============================================================
// History Page – loads all saved simulations from localStorage
// Supports: view (modal dialog), delete, delete all
// ============================================================

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSimulations, deleteSimulation, deleteAllSimulations } from '../../Utils/storage';
import { generateFutureLetter } from '../../Utils/futureGenerator';
import { PATH_META, PATH_ORDER, formatDate, horizonLabel } from '../../Utils/paths';
import FutureCard from '../../Components/FutureCard/FutureCard';
import FutureLetter from '../../Components/FutureLetter/FutureLetter';
import InsightsPanel from '../../Components/InsightsPanel/InsightsPanel';
import { downloadText, simulationToMarkdown, slugify } from '../../Utils/exportText';
import { Icon, PathIcon } from '../../Components/Icons/Icons';
import type { FutureType, Simulation } from '../../types';

const isPath = (v: string): v is FutureType => PATH_ORDER.includes(v as FutureType);

/** Small pill showing which path the user picked for a reflection question */
function PathPill({ value }: { value: string }) {
  if (!isPath(value)) return null;
  return (
    <span className={`path-pill tone--${value}`}>
      <PathIcon type={value} size={14} /> {PATH_META[value].short}
    </span>
  );
}

/** Full-detail modal built on the native <dialog> (focus trap + Escape for free) */
function SimulationDialog({
  sim,
  onClose,
  onDelete,
}: {
  sim: Simulation;
  onClose: () => void;
  onDelete: (id: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, []);

  const r = sim.reflection;
  const chosen = isPath(r.chosen) ? r.chosen : null;

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => {
        // Click on the backdrop (outside the panel) closes the dialog
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="modal__panel">
        <header className="modal__header">
          <div>
            <p className="eyebrow">Simulated {formatDate(sim.createdAt)}</p>
            <h2 className="modal__title" id="modal-title">
              “{sim.decision.title}”
            </h2>
          </div>
          <button
            id="close-modal-btn"
            type="button"
            className="icon-btn"
            onClick={() => ref.current?.close()}
            aria-label="Close details"
            autoFocus
          >
            <Icon name="x" size={20} />
          </button>
        </header>

        <div className="modal__body">
          <section className="modal-section">
            <h3 className="modal-section__heading">{sim.decision.mode === 'life' ? 'Situation' : 'Decision'}</h3>
            {sim.decision.description && <p className="modal-section__text">{sim.decision.description}</p>}
            {sim.decision.situation && <p className="modal-section__text">{sim.decision.situation}</p>}
            <div className="tag-list">
              <span className={`source-badge source-badge--${sim.source ?? 'offline'}`}>
                {sim.source === 'ai' ? 'Personalised by AI' : 'Built-in story engine'}
              </span>
              <span className="tag">{horizonLabel(sim.decision.horizon)}</span>
              {sim.decision.age && <span className="tag">Age {sim.decision.age}</span>}
              <span className="tag">Risk {sim.decision.riskTolerance}/10</span>
              <span className="tag">Confidence {sim.decision.confidence}/10</span>
              <span className="tag">Resources {sim.decision.resources}/10</span>
            </div>
          </section>

          <section className="modal-section">
            <h3 className="modal-section__heading">Four futures</h3>
            <div className="future-cards-grid future-cards-grid--compact">
              {PATH_ORDER.map((type, i) => (
                <FutureCard key={type} future={sim.futures[type]} type={type} index={i} />
              ))}
            </div>
          </section>

          {sim.insights && (
            <section className="modal-section">
              <InsightsPanel insights={sim.insights} />
            </section>
          )}

          <section className="modal-section">
            <h3 className="modal-section__heading">Reflection</h3>
            {r.scariest || r.realistic || r.chosen ? (
              <dl className="reflection-summary">
                <div className="reflection-item">
                  <dt>Scariest path</dt>
                  <dd><PathPill value={r.scariest} /></dd>
                </div>
                <div className="reflection-item">
                  <dt>Most realistic</dt>
                  <dd><PathPill value={r.realistic} /></dd>
                </div>
                <div className="reflection-item">
                  <dt>Would choose</dt>
                  <dd><PathPill value={r.chosen} /></dd>
                </div>
                {r.notes && (
                  <div className="reflection-item reflection-item--notes">
                    <dt>Notes</dt>
                    <dd>{r.notes}</dd>
                  </div>
                )}
              </dl>
            ) : (
              <p className="modal-section__text muted">No reflection was saved for this simulation.</p>
            )}
          </section>

          {chosen && (
            <section className="modal-section">
              <FutureLetter letter={sim.letter || generateFutureLetter(sim.decision, chosen)} chosen={chosen} />
            </section>
          )}
        </div>

        <footer className="modal__footer">
          <button
            id={`delete-modal-sim-${sim.id}`}
            type="button"
            className="btn btn--danger btn--sm"
            onClick={() => onDelete(sim.id)}
          >
            <Icon name="trash" size={16} /> Delete simulation
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm modal__download"
            onClick={() => downloadText(`future-${slugify(sim.decision.title)}.md`, simulationToMarkdown(sim))}
          >
            <Icon name="download" size={16} /> Download
          </button>
          <button id="close-modal-footer-btn" type="button" className="btn btn--ghost btn--sm" onClick={() => ref.current?.close()}>
            Close
          </button>
        </footer>
      </div>
    </dialog>
  );
}

export default function History() {
  // Lazy initial read – no effect needed
  const [simulations, setSimulations] = useState<Simulation[]>(getSimulations);
  const [viewing, setViewing] = useState<Simulation | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const handleDelete = (id: string) => {
    const title = simulations.find((s) => s.id === id)?.decision.title;
    deleteSimulation(id);
    if (viewing?.id === id) setViewing(null);
    setConfirmId(null);
    setSimulations(getSimulations());
    setStatus(`Deleted “${title ?? 'simulation'}”.`);
  };

  const handleDeleteAll = () => {
    deleteAllSimulations();
    setSimulations([]);
    setViewing(null);
    setConfirmAll(false);
    setStatus('All simulations deleted.');
  };

  return (
    <main className="history-page container" id="main">
      <div className="page-header page-header--row">
        <div>
          <p className="eyebrow">Saved in this browser</p>
          <h1 className="page-title">Simulation history</h1>
          <p className="page-subtitle">
            {simulations.length === 0
              ? 'Nothing here yet.'
              : `${simulations.length} simulation${simulations.length !== 1 ? 's' : ''} saved`}
          </p>
        </div>
        {simulations.length > 0 && (
          <div className="history-header-actions">
            <Link id="new-sim-history-btn" to="/simulator" className="btn btn--primary btn--sm">
              <Icon name="plus" size={16} /> New simulation
            </Link>
            {!confirmAll ? (
              <button id="delete-all-btn" type="button" className="btn btn--danger btn--sm" onClick={() => setConfirmAll(true)}>
                <Icon name="trash" size={16} /> Delete all
              </button>
            ) : (
              <div className="confirm-strip" role="group" aria-label="Confirm delete all">
                <span>Delete all {simulations.length}?</span>
                <button id="confirm-delete-all-btn" type="button" className="btn btn--danger btn--sm" onClick={handleDeleteAll}>
                  Yes, delete all
                </button>
                <button id="cancel-delete-all-btn" type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmAll(false)}>
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <p className="sr-only" role="status">
        {status}
      </p>

      {simulations.length === 0 ? (
        <div className="empty-state glass" data-reveal>
          <span className="empty-state__icon">
            <Icon name="compass" size={44} />
          </span>
          <h2>No simulations yet</h2>
          <p>Run your first simulation to start exploring possible futures.</p>
          <Link id="go-simulate-btn" to="/simulator" className="btn btn--primary btn--lg">
            Start simulation <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      ) : (
        <ul className="history-grid">
          {simulations.map((sim, i) => (
            <li key={sim.id} className="history-card glass" data-reveal style={{ '--d': i % 6 } as React.CSSProperties}>
              <div className="history-card__body">
                <div className="tag-list">
                  {sim.source === 'ai' && (
                    <span className="source-badge source-badge--ai">
                      <Icon name="sparkles" size={12} /> AI
                    </span>
                  )}
                  <span className="tag">{horizonLabel(sim.decision.horizon)}</span>
                  <span className="tag">Risk {sim.decision.riskTolerance}/10</span>
                  <span className="tag">Confidence {sim.decision.confidence}/10</span>
                </div>
                <h2 className="history-card__title">“{sim.decision.title}”</h2>
                <p className="history-card__date">
                  <Icon name="clock" size={14} /> {formatDate(sim.createdAt, true)}
                </p>
                {(sim.decision.situation || sim.decision.description) && (
                  <p className="history-card__desc">{sim.decision.situation || sim.decision.description}</p>
                )}

                {/* Mini score bars */}
                <div className="history-card__scores" aria-label="Outcome scores">
                  {PATH_ORDER.map((t) => (
                    <div key={t} className={`history-score tone--${t}`}>
                      <span className="history-score__label">
                        <PathIcon type={t} size={13} /> {PATH_META[t].short}
                      </span>
                      <span className="history-score__bar" aria-hidden="true">
                        <span style={{ width: `${sim.futures[t].score}%` }} />
                      </span>
                      <span className="history-score__value">{sim.futures[t].score}</span>
                    </div>
                  ))}
                </div>
                {isPath(sim.reflection.chosen) && (
                  <p className="history-card__chosen">
                    Would choose <PathPill value={sim.reflection.chosen} />
                  </p>
                )}
              </div>

              <div className="history-card__actions">
                {confirmId === sim.id ? (
                  <>
                    <span className="history-card__confirm">Delete this?</span>
                    <button type="button" className="btn btn--danger btn--sm" onClick={() => handleDelete(sim.id)}>
                      Yes, delete
                    </button>
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmId(null)}>
                      Keep
                    </button>
                  </>
                ) : (
                  <>
                    <button id={`view-sim-${sim.id}`} type="button" className="btn btn--primary btn--sm" onClick={() => setViewing(sim)}>
                      <Icon name="eye" size={16} /> View
                    </button>
                    <button
                      id={`delete-sim-${sim.id}`}
                      type="button"
                      className="btn btn--ghost btn--sm btn--danger-ghost"
                      onClick={() => setConfirmId(sim.id)}
                      aria-label={`Delete “${sim.decision.title}”`}
                    >
                      <Icon name="trash" size={16} /> Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {viewing && (
        <SimulationDialog key={viewing.id} sim={viewing} onClose={() => setViewing(null)} onDelete={handleDelete} />
      )}
    </main>
  );
}
