// ============================================================
// Timeline – CSS-only vertical decision tree
// Shows four branches, each clickable → scrolls to FutureCard
// ============================================================

import type { Futures, FutureType } from '../../types';

interface TimelineProps {
  decisionTitle: string;
  futures: Futures;
  onBranchClick: (type: FutureType) => void;
}

const BRANCHES: {
  type: FutureType;
  icon: string;
  label: string;
  className: string;
}[] = [
  { type: 'success',    icon: '🚀', label: 'Success',    className: 'branch--success' },
  { type: 'failure',    icon: '⚡', label: 'Failure',    className: 'branch--failure' },
  { type: 'regret',     icon: '🌒', label: 'Regret',     className: 'branch--regret' },
  { type: 'unexpected', icon: '🌀', label: 'Unexpected', className: 'branch--unexpected' },
];

export default function Timeline({ decisionTitle, futures, onBranchClick }: TimelineProps) {
  const handleClick = (type: FutureType) => {
    onBranchClick(type);
    // Scroll to the matching FutureCard
    const el = document.getElementById(`future-card-${type}`);
    if (el) {
      const offset = 100;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="timeline" aria-label="Decision timeline">
      {/* Root node */}
      <div className="timeline__root">
        <div className="timeline__root-node">
          <span className="timeline__root-icon">🎯</span>
        </div>
        <p className="timeline__root-label" title={decisionTitle}>
          {decisionTitle.length > 40
            ? decisionTitle.slice(0, 38) + '…'
            : decisionTitle}
        </p>
      </div>

      {/* Vertical stem */}
      <div className="timeline__stem" />

      {/* Branches */}
      <div className="timeline__branches">
        {BRANCHES.map((b) => {
          const future = futures[b.type];
          return (
            <button
              key={b.type}
              id={`timeline-branch-${b.type}`}
              className={`timeline__branch ${b.className}`}
              onClick={() => handleClick(b.type)}
              aria-label={`View ${b.label} path: ${future.title}`}
            >
              <div className="timeline__branch-connector" />
              <div className="timeline__branch-node">
                <span className="timeline__branch-icon">{b.icon}</span>
              </div>
              <div className="timeline__branch-content">
                <span className="timeline__branch-type">{b.label}</span>
                <span className="timeline__branch-title">{future.title}</span>
                <span className="timeline__branch-emotion">{future.emotion}</span>
              </div>
              <div className="timeline__branch-score">
                <span>{future.score}</span>
                <span className="timeline__score-label">/ 100</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
