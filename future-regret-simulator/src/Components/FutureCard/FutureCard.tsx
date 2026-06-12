// ============================================================
// FutureCard – displays one future scenario with icon,
// emotion badge, story, and outcome score bar
// ============================================================

import { useRef } from 'react';
import type { Future, FutureType } from '../../types';

const CONFIG: Record<
  FutureType,
  { label: string; icon: string; colorVar: string; glowVar: string; className: string }
> = {
  success: {
    label: 'Success Path',
    icon: '🚀',
    colorVar: '--success',
    glowVar: '--success-glow',
    className: 'future-card--success',
  },
  failure: {
    label: 'Failure Path',
    icon: '⚡',
    colorVar: '--failure',
    glowVar: '--failure-glow',
    className: 'future-card--failure',
  },
  regret: {
    label: 'Regret Path',
    icon: '🌒',
    colorVar: '--regret',
    glowVar: '--regret-glow',
    className: 'future-card--regret',
  },
  unexpected: {
    label: 'Unexpected Path',
    icon: '🌀',
    colorVar: '--unexpected',
    glowVar: '--unexpected-glow',
    className: 'future-card--unexpected',
  },
};

interface FutureCardProps {
  future: Future;
  type: FutureType;
}

export default function FutureCard({ future, type }: FutureCardProps) {
  const cfg = CONFIG[type];
  const cardRef = useRef<HTMLDivElement>(null);

  // Subtle parallax tilt on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
  };

  return (
    <div
      id={`future-card-${type}`}
      ref={cardRef}
      className={`future-card ${cfg.className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Header */}
      <div className="future-card__header">
        <span className="future-card__icon">{cfg.icon}</span>
        <div>
          <span className="future-card__type-label">{cfg.label}</span>
          <h3 className="future-card__title">{future.title}</h3>
        </div>
        <span className="future-card__emotion-badge">{future.emotion}</span>
      </div>

      {/* Story */}
      <p className="future-card__story">{future.story}</p>

      {/* Outcome score */}
      <div className="future-card__score">
        <div className="future-card__score-label">
          <span>Outcome Score</span>
          <span className="future-card__score-value">{future.score}/100</span>
        </div>
        <div className="future-card__score-track">
          <div
            className="future-card__score-fill"
            style={{ width: `${future.score}%` }}
          />
        </div>
      </div>
    </div>
  );
}
