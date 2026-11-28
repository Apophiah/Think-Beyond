// ============================================================
// InsightsPanel – practical takeaways that go with the futures:
// a short summary, what matters most, next steps, warning signs.
// ============================================================

import type { Insights } from '../../types';
import { Icon, type IconName } from '../Icons/Icons';

const GROUPS: { key: keyof Omit<Insights, 'summary'>; title: string; icon: IconName; tone: string }[] = [
  { key: 'keyFactors', title: 'What matters most', icon: 'target', tone: 'unexpected' },
  { key: 'nextSteps', title: 'Next steps you can take', icon: 'check', tone: 'success' },
  { key: 'warningSigns', title: 'Warning signs to watch', icon: 'bolt', tone: 'regret' },
];

export default function InsightsPanel({ insights }: { insights: Insights }) {
  return (
    <div className="insights glass" data-reveal>
      <div className="insights__head">
        <span className="insights__icon">
          <Icon name="sparkles" size={22} />
        </span>
        <div>
          <h2 className="section-heading">Insights for you</h2>
          {insights.summary && <p className="insights__summary">{insights.summary}</p>}
        </div>
      </div>
      <div className="insights__grid">
        {GROUPS.map((g, i) =>
          insights[g.key].length ? (
            <section
              key={g.key}
              className={`insights__group tone--${g.tone}`}
              style={{ '--d': i } as React.CSSProperties}
            >
              <h3>
                <Icon name={g.icon} size={18} /> {g.title}
              </h3>
              <ul>
                {insights[g.key].map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null,
        )}
      </div>
      <p className="insights__disclaimer">
        For reflection only, not professional advice. For health, legal or money decisions, talk to a qualified
        person.
      </p>
    </div>
  );
}
