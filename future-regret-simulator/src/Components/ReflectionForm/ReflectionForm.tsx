// ============================================================
// ReflectionForm – captures the user's reflections on the
// four generated futures and saves them
// ============================================================

import { useState } from 'react';
import type { Reflection, FutureType } from '../../types';

interface ReflectionFormProps {
  initial?: Partial<Reflection>;
  onSave: (reflection: Reflection) => void;
}

const FUTURE_OPTIONS: { value: FutureType; label: string; icon: string }[] = [
  { value: 'success',    label: 'Success Path',    icon: '🚀' },
  { value: 'failure',    label: 'Failure Path',    icon: '⚡' },
  { value: 'regret',     label: 'Regret Path',     icon: '🌒' },
  { value: 'unexpected', label: 'Unexpected Path', icon: '🌀' },
];

function PathSelector({
  id,
  question,
  value,
  onChange,
}: {
  id: string;
  question: string;
  value: string;
  onChange: (v: FutureType) => void;
}) {
  return (
    <div className="form-field">
      <label className="form-label">{question}</label>
      <div className="path-selector" role="group" id={id}>
        {FUTURE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            id={`${id}-${opt.value}`}
            className={`path-option path-option--${opt.value} ${
              value === opt.value ? 'path-option--active' : ''
            }`}
            onClick={() => onChange(opt.value)}
          >
            <span className="path-option__icon">{opt.icon}</span>
            <span className="path-option__label">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ReflectionForm({ initial = {}, onSave }: ReflectionFormProps) {
  const [scariest, setScariest] = useState<FutureType | ''>(
    (initial.scariest as FutureType) ?? ''
  );
  const [realistic, setRealistic] = useState<FutureType | ''>(
    (initial.realistic as FutureType) ?? ''
  );
  const [chosen, setChosen] = useState<FutureType | ''>(
    (initial.chosen as FutureType) ?? ''
  );
  const [notes, setNotes] = useState(initial.notes ?? '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scariest || !realistic || !chosen) return;
    onSave({ scariest, realistic, chosen, notes });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const isComplete = scariest && realistic && chosen;

  return (
    <form className="reflection-form" onSubmit={handleSave}>
      <div className="form-section">
        <h2 className="form-section-title">Your Reflection</h2>
        <p className="form-section-subtitle">
          Take a moment. These questions reveal more than you might expect.
        </p>
      </div>

      <PathSelector
        id="reflection-scariest"
        question="Which future scares you the most?"
        value={scariest}
        onChange={setScariest}
      />

      <PathSelector
        id="reflection-realistic"
        question="Which future feels most realistic?"
        value={realistic}
        onChange={setRealistic}
      />

      <PathSelector
        id="reflection-chosen"
        question="Which future would you choose if you could?"
        value={chosen}
        onChange={setChosen}
      />

      {/* Optional notes */}
      <div className="form-field">
        <label htmlFor="reflection-notes" className="form-label">
          Personal Notes{' '}
          <span className="form-label--optional">(optional)</span>
        </label>
        <textarea
          id="reflection-notes"
          className="form-textarea"
          placeholder="Write anything this simulation surfaced for you…"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={1000}
        />
      </div>

      <button
        id="save-reflection-btn"
        type="submit"
        className={`btn btn--primary btn--lg ${!isComplete ? 'btn--disabled' : ''}`}
        disabled={!isComplete}
      >
        {saved ? '✓ Reflection Saved' : 'Save Reflection'}
      </button>
    </form>
  );
}
