// ============================================================
// DecisionForm – collects what the person wants to explore.
// Two modes: a specific decision, or "where will my life be in
// N years?". Fields: mode, title, description, current situation,
// age, time horizon and three self-assessment sliders.
// ============================================================

import { useState } from 'react';
import type { Decision, SimulationMode } from '../../types';
import { Icon } from '../Icons/Icons';

interface DecisionFormProps {
  /** Pre-fill the form (used when the user goes back to edit) */
  initial?: Decision | null;
  onSubmit: (decision: Decision) => void;
}

const HORIZON_OPTIONS = [
  { value: 1, label: '1 Year', hint: 'Short term' },
  { value: 3, label: '3 Years', hint: 'Near future' },
  { value: 5, label: '5 Years', hint: 'Mid term' },
  { value: 10, label: '10 Years', hint: 'Long term' },
];

const MODES: { value: SimulationMode; label: string; hint: string }[] = [
  { value: 'decision', label: 'A decision I’m facing', hint: 'e.g. change course, start a business, move abroad' },
  { value: 'life', label: 'My future in general', hint: 'Where could I be in a few years, from where I am now?' },
];

const TITLE_MAX = 120;
const DESC_MAX = 600;
const SITUATION_MAX = 2000;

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

/** Text input or textarea with label, hint, counter and error message */
function TextField({
  id,
  label,
  required,
  optional,
  hint,
  value,
  onChange,
  error,
  max,
  rows,
  placeholder,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  max: number;
  rows?: number;
  placeholder?: string;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const common = {
    id,
    value,
    maxLength: max,
    placeholder,
    required,
    'aria-invalid': !!error,
    'aria-describedby': describedBy,
  };
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="required" aria-hidden="true">*</span>}
        {optional && <span className="form-label--optional">(optional)</span>}
      </label>
      {hint && (
        <p className="form-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {rows ? (
        <textarea
          {...common}
          rows={rows}
          className={`form-textarea ${error ? 'form-input--error' : ''}`}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          {...common}
          type="text"
          className={`form-input ${error ? 'form-input--error' : ''}`}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      <div className="form-meta">
        {error ? (
          <span className="form-error" id={`${id}-error`} role="alert">
            {error}
          </span>
        ) : (
          <span />
        )}
        <span className="form-count">
          {value.length}/{max}
        </span>
      </div>
    </div>
  );
}

type Errors = { title?: string; description?: string; situation?: string };
const FIELD_ID: Record<keyof Errors, string> = {
  title: 'decision-title',
  description: 'decision-desc',
  situation: 'decision-situation',
};

export default function DecisionForm({ initial, onSubmit }: DecisionFormProps) {
  const [mode, setMode] = useState<SimulationMode>(initial?.mode ?? 'decision');
  const [title, setTitle] = useState(initial?.mode === 'life' ? '' : (initial?.title ?? ''));
  const [description, setDescription] = useState(initial?.description ?? '');
  const [situation, setSituation] = useState(initial?.situation ?? '');
  const [age, setAge] = useState(initial?.age ?? '');
  const [horizon, setHorizon] = useState(initial?.horizon ?? 5);
  const [riskTolerance, setRiskTolerance] = useState(initial?.riskTolerance ?? 5);
  const [confidence, setConfidence] = useState(initial?.confidence ?? 5);
  const [resources, setResources] = useState(initial?.resources ?? 5);
  const [errors, setErrors] = useState<Errors>({});

  const clearError = (k: keyof Errors) => {
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const validate = () => {
    const e: Errors = {};
    if (mode === 'decision') {
      if (!title.trim()) e.title = 'Please enter the decision you’re thinking about.';
      if (!description.trim()) e.description = 'Please add a little context about the decision.';
    } else if (situation.trim().length < 20) {
      e.situation = 'Tell us a bit more about where you are now (a few sentences).';
    }
    setErrors(e);
    // Move focus to the first invalid field
    const first = (Object.keys(FIELD_ID) as (keyof Errors)[]).find((k) => e[k]);
    if (first) document.getElementById(FIELD_ID[first])?.focus();
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const years = `${horizon} ${horizon === 1 ? 'year' : 'years'}`;
    onSubmit({
      mode,
      title: mode === 'life' ? `Where will I be in ${years}?` : title.trim(),
      description: description.trim(),
      situation: situation.trim(),
      age: age.replace(/\D/g, '').slice(0, 3),
      horizon,
      riskTolerance,
      confidence,
      resources,
    });
  };

  return (
    <form className="decision-form glass" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <h2 className="form-section-title">What do you want to explore?</h2>
        <p className="form-section-subtitle">
          The more honestly and specifically you describe your situation, the more personal your futures will be.
        </p>
      </div>

      {/* Mode */}
      <fieldset className="form-field">
        <legend className="sr-only">Type of simulation</legend>
        <div className="mode-toggle">
          {MODES.map((m) => (
            <label key={m.value} id={`mode-${m.value}`} className="mode-option">
              <input
                type="radio"
                name="mode"
                value={m.value}
                checked={mode === m.value}
                onChange={() => {
                  setMode(m.value);
                  setErrors({});
                }}
                className="sr-only"
              />
              <span className="mode-option__icon">
                <Icon name={m.value === 'life' ? 'compass' : 'target'} size={22} />
              </span>
              <span className="mode-option__text">
                <strong>{m.label}</strong>
                <small>{m.hint}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {mode === 'decision' && (
        <>
          <TextField
            id="decision-title"
            label="The decision"
            required
            value={title}
            onChange={(v) => {
              setTitle(v);
              clearError('title');
            }}
            error={errors.title}
            max={TITLE_MAX}
            placeholder='e.g. "Should I quit my job and start freelancing?"'
          />
          <TextField
            id="decision-desc"
            label="What makes it hard?"
            required
            hint="Your options, what’s pulling you each way, what worries you."
            value={description}
            onChange={(v) => {
              setDescription(v);
              clearError('description');
            }}
            error={errors.description}
            max={DESC_MAX}
            rows={3}
            placeholder="e.g. I have two years of savings and a few clients, but I’m scared of losing a stable income."
          />
        </>
      )}

      <TextField
        id="decision-situation"
        label="Your current situation"
        required={mode === 'life'}
        optional={mode === 'decision'}
        hint="Where you are now: studies or work, money, family, skills, where you live, what you want."
        value={situation}
        onChange={(v) => {
          setSituation(v);
          clearError('situation');
        }}
        error={errors.situation}
        max={SITUATION_MAX}
        rows={mode === 'life' ? 5 : 3}
        placeholder="e.g. I’m a 3rd-year IT student in Kigali. I build websites on the side, live with my family, have little savings and want to work in cybersecurity."
      />

      {mode === 'life' && (
        <TextField
          id="decision-goal"
          label="What are you hoping for?"
          optional
          value={description}
          onChange={setDescription}
          max={DESC_MAX}
          rows={2}
          placeholder="e.g. A stable job I enjoy, helping my family, maybe starting something of my own."
        />
      )}

      <div className="form-row">
        <div className="form-field form-field--age">
          <label htmlFor="decision-age" className="form-label">
            Age <span className="form-label--optional">(optional)</span>
          </label>
          <input
            id="decision-age"
            type="text"
            inputMode="numeric"
            className="form-input"
            value={age}
            onChange={(e) => setAge(e.target.value.replace(/\D/g, '').slice(0, 3))}
            placeholder="e.g. 22"
          />
        </div>

        <fieldset className="form-field form-field--grow">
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
      </div>

      <div className="form-divider" />
      <h3 className="form-section-title form-section-title--sm">How do you see yourself?</h3>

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
        description="How confident are you in your ability to make this work?"
        value={confidence}
        onChange={setConfidence}
      />
      <SliderField
        id="resources-slider"
        label="Available resources"
        description="How well-resourced are you? (money, time, support network)"
        value={resources}
        onChange={setResources}
      />

      <button id="simulate-btn" type="submit" className="btn btn--primary btn--lg btn--full">
        <Icon name="sparkles" size={20} />
        <span>Generate my futures</span>
        <Icon name="arrow-right" size={20} />
      </button>
      <p className="form-hint form-privacy">
        <Icon name="lock" size={14} /> What you type is sent to the AI only to write your futures. Saved
        simulations stay in this browser.
      </p>
    </form>
  );
}
