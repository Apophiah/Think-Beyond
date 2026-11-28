// ============================================================
// LoadingFutures – shown while the AI writes the four futures.
// Rotating status lines + four pulsing path nodes.
// ============================================================

import { useEffect, useState } from 'react';
import { PATH_ORDER } from '../../Utils/paths';
import { PathIcon } from '../Icons/Icons';

const LINES = [
  'Reading your situation…',
  'Mapping the paths ahead…',
  'Imagining where success could take you…',
  'Facing the harder outcomes honestly…',
  'Looking for the unexpected detours…',
  'Writing your four futures…',
];

export default function LoadingFutures({ title }: { title: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % LINES.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="loading-futures glass" role="status" aria-live="polite">
      <div className="loading-futures__orbit" aria-hidden="true">
        <span className="loading-futures__core" />
        {PATH_ORDER.map((t, n) => (
          <span key={t} className={`loading-futures__node tone--${t}`} style={{ '--i': n } as React.CSSProperties}>
            <PathIcon type={t} size={18} />
          </span>
        ))}
      </div>
      <p className="loading-futures__title">“{title}”</p>
      <p className="loading-futures__line" key={i}>
        {LINES[i]}
      </p>
      <p className="loading-futures__hint">This usually takes 15–40 seconds.</p>
    </div>
  );
}
