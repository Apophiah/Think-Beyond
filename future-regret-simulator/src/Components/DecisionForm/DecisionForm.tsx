// ============================================================
// DecisionForm – collects decision data with sliders
// Fields: title, description, horizon, risk, confidence, resources
// ============================================================

import { useState } from 'react';
import type { Decision } from '../../types';
import { Icon } from '../Icons/Icons';

interface DecisionFormProps {
  /** Pre-fill the form (used when the user goes back to edit) */
  initial?: Decision | null;
  onSubmit: (decision: Decision) => void;
}

const HORIZON_OPTIONS = [
  { value: 1, label: '1 Year', hint: 'Short term' },
  { value: 5, label: '5 Years', hint: 'Mid term' },
  { value: 10, label: '10 Years', hint: 'Long term' },
];

const TITLE_MAX = 120;
const DESC_MAX = 600;

/** Describe a 1–10 value in words for screen readers and the badge */
function level(v: number): string {
  if (v <= 3) return 'Low';
  if (v <= 7) return 'Medium';
  return 'High';
}

function SliderField({
  id,
  label,
  description,
  value,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="form-field slider-field">
      <div className="slider-header">
        <label htmlFor={id} className="form-label">
          {label}
        </label>
        <span className="slider-value" aria-hidden="true">
          {value}
          <small>/10 · {level(value)}</small>
        </span>
      </div>
      <p className="form-hint" id={`${id}-hint`}>
        {description}
      </p>
      <input
        id={id}
        type="range"
        min={1}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider"
        aria-describedby={`${id}-hint`}
        aria-valuetext={`${value} out of 10, ${level(value)}`}
        style={{ '--fill': `${((value - 1) / 9) * 100}%` } as React.CSSProperties}
      />
      <div className="slider-ticks" aria-hidden="true">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
      </div>
    </div>
  );
}

export default function DecisionForm({ initial, onSubmit }: DecisionFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [horizon, setHorizon] = useState(initial?.horizon ?? 5);
  const [riskTolerance, setRiskTolerance] = useState(initial?.riskTolerance ?? 5);
  const [confidence, setConfidence] = useState(initial?.confidence ?? 5);
  const [resources, setResources] = useState(initial?.resources ?? 5);
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!title.trim()) e.title = 'Please enter a decision title.';
    if (!description.trim()) e.description = 'Please describe your decision.';
    setErrors(e);
    // Move focus to the first invalid field
    if (e.title) document.getElementById('decision-title')?.focus();
    else if (e.description) document.getElementById('decision-desc')?.focus();
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), description: description.trim(), horizon, riskTolerance, confidence, resources });
  };

  return (
    <form className="decision-form glass" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <h2 className="form-section-title">Your decision</h2>
        <p className="form-section-subtitle">Describe the decision you want to explore. Be as specific as possible.</p>
      </div>

      {/* Title */}
      <div className="form-field">
        <label htmlFor="decision-title" className="form-label">
          Decision title <span className="required" aria-hidden="true">*</span>
        </label>
        <input
          id="decision-title"
          type="text"
          className={`form-input ${errors.title ? 'form-input--error' : ''}`}
          placeholder='e.g. "Should I quit my job and start freelancing?"'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
          }}
          maxLength={TITLE_MAX}
          required
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? 'decision-title-error' : undefined}
        />
        <div className="form-meta">
          {errors.title ? (
            <span className="form-error" id="decision-title-error" role="alert">
              {errors.title}
            </span>
          ) : (
            <span />
          )}
          <span className="form-count">
            {title.length}/{TITLE_MAX}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="form-field">
        <label htmlFor="decision-desc" className="form-label">
          Decision description <span className="required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="decision-desc"
          className={`form-textarea ${errors.description ? 'form-input--error' : ''}`}
          placeholder="Provide context — what's driving this decision? What are your concerns?"
          rows={4}
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
          }}
          maxLength={DESC_MAX}
          required
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? 'decision-desc-error' : undefined}
        />
        <div className="form-meta">
          {errors.description ? (
            <span className="form-error" id="decision-desc-error" role="alert">
              {errors.description}
            </span>
          ) : (
            <span />
          )}
          <span className="form-count">
            {description.length}/{DESC_MAX}
          </span>
        </div>
      </div>

      {/* Time Horizon */}
      <fieldset className="form-field">
        <legend className="form-label">Time horizon</legend>
        <div className="horizon-options">
          {HORIZON_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              id={`horizon-${opt.value}`}
              className={`horizon-btn ${horizon === opt.value ? 'horizon-btn--active' : ''}`}
              onClick={() => setHorizon(opt.value)}
              aria-pressed={horizon === opt.value}
            >
              <strong>{opt.label}</strong>
              <small>{opt.hint}</small>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="form-divider" />
      <h3 className="form-section-title form-section-title--sm">Context factors</h3>

      <SliderField
        id="risk-slider"
        label="Risk tolerance"
        description="How comfortable are you with uncertainty and potential loss?"
        value={riskTolerance}
        onChange={setRiskTolerance}
      />
      <SliderField
        id="confidence-slider"
        label="Confidence level"
        description="How confident are you in your ability to execute this decision?"
        value={confidence}
        onChange={setConfidence}
      />
      <SliderField
        id="resources-slider"
        label="Available resources"
        description="How well-resourced are you? (finances, time, support network)"
        value={resources}
        onChange={setResources}
      />

      <button id="simulate-btn" type="submit" className="btn btn--primary btn--lg btn--full">
        <Icon name="sparkles" size={20} />
        <span>Generate my futures</span>
        <Icon name="arrow-right" size={20} />
      </button>
    </form>
  );
}
