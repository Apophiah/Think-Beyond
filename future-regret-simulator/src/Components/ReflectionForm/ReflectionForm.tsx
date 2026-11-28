// ============================================================
// ReflectionForm – captures the user's reflections on the
// four generated futures and saves them.
// Each question is a native radio group (keyboard-friendly).
// ============================================================

import { useEffect, useState } from 'react';
import type { Reflection, FutureType } from '../../types';
import { PATH_META, PATH_ORDER } from '../../Utils/paths';
import { Icon, PathIcon } from '../Icons/Icons';

interface ReflectionFormProps {
  initial?: Partial<Reflection>;
  onSave: (reflection: Reflection) => void;
}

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
    <fieldset className="form-field">
      <legend className="form-label">{question}</legend>
      <div className="path-selector" id={id}>
        {PATH_ORDER.map((type) => (
          <label key={type} id={`${id}-${type}`} className={`path-option tone--${type}`}>
            <input
              type="radio"
              name={id}
              value={type}
              checked={value === type}
              onChange={() => onChange(type)}
              className="sr-only"
            />
            <span className="path-option__icon">
              <PathIcon type={type} size={20} />
            </span>
            <span className="path-option__label">{PATH_META[type].short}</span>
            <span className="path-option__check" aria-hidden="true">
              <Icon name="check" size={14} />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const asPath = (v?: string): FutureType | '' => (PATH_ORDER.includes(v as FutureType) ? (v as FutureType) : '');

export default function ReflectionForm({ initial = {}, onSave }: ReflectionFormProps) {
  const [scariest, setScariest] = useState<FutureType | ''>(asPath(initial.scariest));
  const [realistic, setRealistic] = useState<FutureType | ''>(asPath(initial.realistic));
  const [chosen, setChosen] = useState<FutureType | ''>(asPath(initial.chosen));
  const [notes, setNotes] = useState(initial.notes ?? '');
  const [saved, setSaved] = useState(false);

  // Hide the "saved" confirmation after a few seconds
  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 3000);
    return () => clearTimeout(t);
  }, [saved]);

  const isComplete = !!(scariest && realistic && chosen);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scariest || !realistic || !chosen) return;
    onSave({ scariest, realistic, chosen, notes: notes.trim() });
    setSaved(true);
  };

  return (
    <form className="reflection-form glass" onSubmit={handleSave} data-reveal>
      <div className="form-section">
        <h2 className="form-section-title">Your reflection</h2>
        <p className="form-section-subtitle">Take a moment. These questions reveal more than you might expect.</p>
      </div>

      <PathSelector id="reflection-scariest" question="Which future scares you the most?" value={scariest} onChange={setScariest} />
      <PathSelector id="reflection-realistic" question="Which future feels most realistic?" value={realistic} onChange={setRealistic} />
      <PathSelector id="reflection-chosen" question="Which future would you choose if you could?" value={chosen} onChange={setChosen} />

      <div className="form-field">
        <label htmlFor="reflection-notes" className="form-label">
          Personal notes <span className="form-label--optional">(optional)</span>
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

      <div className="reflection-form__footer">
        <button
          id="save-reflection-btn"
          type="submit"
          className={`btn btn--primary btn--lg ${saved ? 'btn--success' : ''}`}
          disabled={!isComplete}
        >
          <Icon name={saved ? 'check' : 'mail'} size={20} />
          {saved ? 'Reflection saved' : 'Save reflection & get my letter'}
        </button>
        {!isComplete && <p className="form-hint">Answer all three questions to continue.</p>}
        <p className="sr-only" role="status">
          {saved ? 'Reflection saved. Your letter is ready below.' : ''}
        </p>
      </div>
    </form>
  );
}
