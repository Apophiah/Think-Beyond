// ============================================================
// FutureCard – one future scenario as a flip card.
// Front: icon, title, emotion and an animated score ring.
// Back:  the full story and score bar.
// The hidden face is `inert` so keyboard/screen-reader users
// only ever reach the visible side.
// ============================================================

import { useState } from 'react';
import type { Future, FutureType } from '../../types';
import { PATH_META } from '../../Utils/paths';
import { Icon, PathIcon } from '../Icons/Icons';

interface FutureCardProps {
  future: Future;
  type: FutureType;
  /** Position in the grid – staggers the entrance animation */
  index?: number;
  /** Briefly glow (e.g. after a timeline branch was clicked) */
  highlighted?: boolean;
}

/** Circular SVG gauge for the 0–100 outcome score */
function ScoreRing({ score }: { score: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="score-ring" role="img" aria-label={`Outcome score ${score} out of 100`}>
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} className="score-ring__track" />
        <circle
          cx="32"
          cy="32"
          r={r}
          className="score-ring__fill"
          strokeDasharray={c}
          style={{ '--offset': c * (1 - score / 100), '--circ': c } as React.CSSProperties}
        />
      </svg>
      <span className="score-ring__value" aria-hidden="true">
        {score}
      </span>
    </div>
  );
}

export default function FutureCard({ future, type, index = 0, highlighted = false }: FutureCardProps) {
  const [flipped, setFlipped] = useState(false);
  const meta = PATH_META[type];
  const storyId = `future-story-${type}`;

  return (
    <article
      id={`future-card-${type}`}
      className={`future-card tone--${type} ${flipped ? 'is-flipped' : ''} ${highlighted ? 'is-highlighted' : ''}`}
      data-reveal
      style={{ '--d': index } as React.CSSProperties}
      aria-label={`${meta.label}: ${future.title}`}
    >
      <div className="future-card__inner">
        {/* ── Front ─────────────────────────────── */}
        <div className="future-card__face future-card__front" inert={flipped}>
          <div className="future-card__top">
            <span className="future-card__icon">
              <PathIcon type={type} size={26} />
            </span>
            <span className="future-card__emotion-badge">{future.emotion}</span>
          </div>
          <span className="future-card__type-label">{meta.label}</span>
          <h3 className="future-card__title">{future.title}</h3>
          <p className="future-card__teaser">{future.story}</p>
          <div className="future-card__bottom">
            <ScoreRing score={future.score} />
            <button
              type="button"
              className="btn btn--ghost btn--sm future-card__flip-btn"
              onClick={() => setFlipped(true)}
              aria-controls={storyId}
              aria-expanded={flipped}
            >
              Read the story <Icon name="flip" size={16} />
            </button>
          </div>
        </div>

        {/* ── Back ──────────────────────────────── */}
        <div className="future-card__face future-card__back" inert={!flipped} id={storyId}>
          <div className="future-card__back-head">
            <span className="future-card__icon future-card__icon--sm">
              <PathIcon type={type} size={18} />
            </span>
            <h3 className="future-card__title future-card__title--sm">{future.title}</h3>
          </div>
          <p className="future-card__story">{future.story}</p>
          {future.milestones && future.milestones.length > 0 && (
            <ol className="milestones" aria-label="Along the way">
              {future.milestones.map((m, i) => (
                <li key={i}>
                  <span className="milestones__when">{m.when}</span>
                  <span className="milestones__event">{m.event}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="future-card__score">
            <div className="future-card__score-label">
              <span>Outcome score</span>
              <span className="future-card__score-value">{future.score}/100</span>
            </div>
            <div className="future-card__score-track">
              <div className="future-card__score-fill" style={{ width: `${future.score}%` }} />
            </div>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm future-card__flip-btn"
            onClick={() => setFlipped(false)}
          >
            <Icon name="flip" size={16} /> Back to summary
          </button>
        </div>
      </div>
    </article>
  );
}
