// ============================================================
// History Page – loads all saved simulations from localStorage
// Supports: view (modal), delete, delete all
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { getSimulations, deleteSimulation, deleteAllSimulations } from '../../utils/storage';
import FutureCard from '../../components/FutureCard/FutureCard';
import { useRouter } from '../../utils/router';
import type { Simulation, FutureType } from '../../types';

const HORIZON_LABEL: Record<number, string> = {
  1: '1 Year',
  5: '5 Years',
  10: '10 Years',
};

export default function History() {
  const { navigate } = useRouter();
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [viewing, setViewing] = useState<Simulation | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);

  // Load simulations on mount
  const load = useCallback(() => {
    setSimulations(getSimulations());
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleDelete = (id: string) => {
    deleteSimulation(id);
    if (viewing?.id === id) setViewing(null);
    load();
  };

  const handleDeleteAll = () => {
    deleteAllSimulations();
    setSimulations([]);
    setViewing(null);
    setConfirmAll(false);
  };

  // ── Empty state ───────────────────────────────────────────
  if (simulations.length === 0) {
    return (
      <main className="history-page">
        <div className="page-header">
          <button
            id="back-home-history-btn"
            className="btn btn--ghost btn--sm"
            onClick={() => navigate('/')}
          >
            ← Back
          </button>
          <h1 className="page-title">Simulation History</h1>
        </div>
        <div className="empty-state">
          <span className="empty-state__icon">🌌</span>
          <h2>No simulations yet</h2>
          <p>Run your first simulation to start exploring possible futures.</p>
          <button
            id="go-simulate-btn"
            className="btn btn--primary btn--lg"
            onClick={() => navigate('/simulator')}
          >
            Start Simulation →
          </button>
        </div>
      </main>
    );
  }

  // ── Simulation list ───────────────────────────────────────
  return (
    <main className="history-page">
      {/* Header */}
      <div className="page-header">
        <button
          id="back-home-history-btn"
          className="btn btn--ghost btn--sm"
          onClick={() => navigate('/')}
        >
          ← Back
        </button>
        <div>
          <h1 className="page-title">Simulation History</h1>
          <p className="page-subtitle">
            {simulations.length} simulation{simulations.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        <div className="history-header-actions">
          <button
            id="new-sim-history-btn"
            className="btn btn--primary btn--sm"
            onClick={() => navigate('/simulator')}
          >
            + New Simulation
          </button>
          {!confirmAll ? (
            <button
              id="delete-all-btn"
              className="btn btn--danger btn--sm"
              onClick={() => setConfirmAll(true)}
            >
              Delete All
            </button>
          ) : (
            <div className="confirm-strip">
              <span>Are you sure?</span>
              <button
                id="confirm-delete-all-btn"
                className="btn btn--danger btn--sm"
                onClick={handleDeleteAll}
              >
                Yes, Delete All
              </button>
              <button
                id="cancel-delete-all-btn"
                className="btn btn--ghost btn--sm"
                onClick={() => setConfirmAll(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Card grid */}
      <div className="history-grid">
        {simulations.map((sim) => (
          <div key={sim.id} className="history-card">
            <div className="history-card__body">
              <div className="history-card__meta">
                <span className="tag">{HORIZON_LABEL[sim.decision.horizon] ?? `${sim.decision.horizon}yr`}</span>
                <span className="tag">Risk {sim.decision.riskTolerance}/10</span>
                <span className="tag">Confidence {sim.decision.confidence}/10</span>
              </div>
              <h3 className="history-card__title">"{sim.decision.title}"</h3>
              <p className="history-card__date">
                {new Date(sim.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
              {sim.decision.description && (
                <p className="history-card__desc">
                  {sim.decision.description.length > 100
                    ? sim.decision.description.slice(0, 98) + '…'
                    : sim.decision.description}
                </p>
              )}

              {/* Outcome score mini bar */}
              <div className="history-card__scores">
                {(['success', 'failure', 'regret', 'unexpected'] as FutureType[]).map((t) => (
                  <div key={t} className={`history-score history-score--${t}`}>
                    <span className="history-score__label">{t.slice(0, 4)}</span>
                    <span className="history-score__value">{sim.futures[t].score}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="history-card__actions">
              <button
                id={`view-sim-${sim.id}`}
                className="btn btn--primary btn--sm"
                onClick={() => setViewing(sim)}
              >
                View
              </button>
              <button
                id={`delete-sim-${sim.id}`}
                className="btn btn--danger btn--sm"
                onClick={() => handleDelete(sim.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {viewing && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Simulation details"
          onClick={(e) => { if (e.target === e.currentTarget) setViewing(null); }}
        >
          <div className="modal">
            <div className="modal__header">
              <div>
                <h2 className="modal__title">"{viewing.decision.title}"</h2>
                <p className="modal__date">
                  Simulated on{' '}
                  {new Date(viewing.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'long', day: 'numeric',
                  })}
                </p>
              </div>
              <button
                id="close-modal-btn"
                className="btn btn--ghost btn--sm modal__close"
                onClick={() => setViewing(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal__body">
              {/* Decision details */}
              <div className="modal-section">
                <h3 className="modal-section__heading">Decision</h3>
                <p className="modal-section__text">{viewing.decision.description}</p>
                <div className="decision-summary__tags" style={{ marginTop: '0.75rem' }}>
                  <span className="tag">{HORIZON_LABEL[viewing.decision.horizon]}</span>
                  <span className="tag">Risk {viewing.decision.riskTolerance}/10</span>
                  <span className="tag">Confidence {viewing.decision.confidence}/10</span>
                  <span className="tag">Resources {viewing.decision.resources}/10</span>
                </div>
              </div>

              {/* Futures */}
              <div className="modal-section">
                <h3 className="modal-section__heading">Four Futures</h3>
                <div className="future-cards-grid">
                  {(['success', 'failure', 'regret', 'unexpected'] as FutureType[]).map(
                    (type) => (
                      <FutureCard
                        key={type}
                        future={viewing.futures[type]}
                        type={type}
                      />
                    )
                  )}
                </div>
              </div>

              {/* Reflection */}
              {(viewing.reflection.scariest || viewing.reflection.chosen) && (
                <div className="modal-section">
                  <h3 className="modal-section__heading">Reflection</h3>
                  <div className="reflection-summary">
                    {viewing.reflection.scariest && (
                      <div className="reflection-item">
                        <span className="reflection-item__q">Scariest path:</span>
                        <span className={`reflection-item__a path-pill--${viewing.reflection.scariest}`}>
                          {viewing.reflection.scariest}
                        </span>
                      </div>
                    )}
                    {viewing.reflection.realistic && (
                      <div className="reflection-item">
                        <span className="reflection-item__q">Most realistic:</span>
                        <span className={`reflection-item__a path-pill--${viewing.reflection.realistic}`}>
                          {viewing.reflection.realistic}
                        </span>
                      </div>
                    )}
                    {viewing.reflection.chosen && (
                      <div className="reflection-item">
                        <span className="reflection-item__q">Would choose:</span>
                        <span className={`reflection-item__a path-pill--${viewing.reflection.chosen}`}>
                          {viewing.reflection.chosen}
                        </span>
                      </div>
                    )}
                    {viewing.reflection.notes && (
                      <div className="reflection-notes">
                        <span className="reflection-item__q">Notes:</span>
                        <p>{viewing.reflection.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="modal__footer">
              <button
                id={`delete-modal-sim-${viewing.id}`}
                className="btn btn--danger btn--sm"
                onClick={() => handleDelete(viewing.id)}
              >
                Delete Simulation
              </button>
              <button
                id="close-modal-footer-btn"
                className="btn btn--ghost btn--sm"
                onClick={() => setViewing(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
