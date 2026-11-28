// ============================================================
// Timeline – CSS-only animated decision tree.
//   Decision
//   ├─ Success
//   ├─ Failure
//   ├─ Regret
//   └─ Unexpected
// The stem and branches "draw" in when scrolled into view.
// Each branch is clickable → scrolls to its FutureCard.
// ============================================================

import type { Futures, FutureType } from '../../types';
import { PATH_META, PATH_ORDER } from '../../Utils/paths';
import { Icon, PathIcon } from '../Icons/Icons';

interface TimelineProps {
  decisionTitle: string;
  futures: Futures;
  onBranchClick: (type: FutureType) => void;
}

export default function Timeline({ decisionTitle, futures, onBranchClick }: TimelineProps) {
  const handleClick = (type: FutureType) => {
    onBranchClick(type);
    const el = document.getElementById(`future-card-${type}`);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    // Move keyboard focus to the card's first button for continuity
    el.querySelector<HTMLButtonElement>('.future-card__front button')?.focus({ preventScroll: true });
  };

  return (
    <div className="timeline glass" data-reveal>
      <div className="timeline__root">
        <div className="timeline__root-node">
          <Icon name="target" size={28} />
        </div>
        <p className="timeline__root-label">{decisionTitle}</p>
      </div>

      <div className="timeline__stem" aria-hidden="true" />

      <ul className="timeline__branches" aria-label="Four possible futures – select one to jump to it">
        {PATH_ORDER.map((type, i) => {
          const future = futures[type];
          return (
            <li key={type} className={`timeline__item tone--${type}`} style={{ '--i': i } as React.CSSProperties}>
              <span className="timeline__connector" aria-hidden="true" />
              <button
                type="button"
                id={`timeline-branch-${type}`}
                className="timeline__branch"
                onClick={() => handleClick(type)}
              >
                <span className="timeline__branch-node">
                  <PathIcon type={type} size={20} />
                </span>
                <span className="timeline__branch-content">
                  <span className="timeline__branch-type">{PATH_META[type].short}</span>
                  <span className="timeline__branch-title">{future.title}</span>
                  <span className="timeline__branch-emotion">{future.emotion}</span>
                </span>
                <span className="timeline__branch-score">
                  <span className="sr-only">Score </span>
                  {future.score}
                  <small aria-hidden="true">/100</small>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
