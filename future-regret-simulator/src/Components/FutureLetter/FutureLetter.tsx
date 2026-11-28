// ============================================================
// FutureLetter – "Dear Present Me…" letter, styled as paper.
// Paragraphs fade in one after another.
// ============================================================

import type { FutureType } from '../../types';
import { PATH_META } from '../../Utils/paths';
import { Icon } from '../Icons/Icons';

interface FutureLetterProps {
  letter: string;
  chosen: FutureType;
}

export default function FutureLetter({ letter, chosen }: FutureLetterProps) {
  const paragraphs = letter.split(/\n{2,}/);
  return (
    <article className={`future-letter tone--${chosen}`} data-reveal aria-labelledby="future-letter-title">
      <header className="future-letter__header">
        <span className="future-letter__icon">
          <Icon name="mail" size={24} />
        </span>
        <div>
          <h2 className="future-letter__title" id="future-letter-title">
            A letter from your future self
          </h2>
          <p className="future-letter__meta">Written from the {PATH_META[chosen].label.toLowerCase()}</p>
        </div>
      </header>
      <div className="future-letter__body">
        {paragraphs.map((p, i) => (
          <p key={i} style={{ '--d': i } as React.CSSProperties}>
            {p.split('\n').map((line, j, arr) => (
              <span key={j}>
                {line}
                {j < arr.length - 1 && <br />}
              </span>
            ))}
          </p>
        ))}
      </div>
    </article>
  );
}
