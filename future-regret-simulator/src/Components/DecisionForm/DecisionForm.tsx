// ============================================================
// DecisionForm – collects decision data with sliders
// Fields: title, description, horizon, risk, confidence, resources
// ============================================================

import { useState } from 'react';
import type { Decision } from '../../types';

interface DecisionFormProps {
  onSubmit: (decision: Decision) => void;
}

const HORIZON_OPTIONS = [
  { value: 1, label: '1 Year' },
  { value: 5, label: '5 Years' },
  { value: 10, label: '10 Years' },
];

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
    <div className="form-field">
      <div className="slider-header">
        <label htmlFor={id} className="form-label">
          {label}
        </label>
        <span className="slider-value">{value}/10</span>
      </div>
      <p className="form-hint">{description}</p>
      <input
        id={id}
        type="range"
        min={1}
        max={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider"
      />
      <div className="slider-ticks">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
      </div>
    </div>
  );
}

export default function DecisionForm({ onSubmit }: DecisionFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [horizon, setHorizon] = useState(5);
  const [riskTolerance, setRiskTolerance] = useState(5);
  const [confidence, setConfidence] = useState(5);
  const [resources, setResources] = useState(5);
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!title.trim()) e.title = 'Please enter a decision title.';
    if (!description.trim()) e.description = 'Please describe your decision.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), description: description.trim(), horizon, riskTolerance, confidence, resources });
  };

  return (
    <form className="decision-form" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <h2 className="form-section-title">Your Decision</h2>
        <p className="form-section-subtitle">
          Describe the decision you want to explore. Be as specific as possible.
        </p>
      </div>

      {/* Title */}
      <div className="form-field">
        <label htmlFor="decision-title" className="form-label">
          Decision Title <span className="required">*</span>
        </label>
        <input
          id="decision-title"
          type="text"
          className={`form-input ${errors.title ? 'form-input--error' : ''}`}
          placeholder='e.g. "Should I quit my job and start freelancing?"'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      {/* Description */}
      <div className="form-field">
        <label htmlFor="decision-desc" className="form-label">
          Decision Description <span className="required">*</span>
        </label>
        <textarea
          id="decision-desc"
          className={`form-textarea ${errors.description ? 'form-input--error' : ''}`}
          placeholder="Provide context — what's driving this decision? What are your concerns?"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={600}
        />
        {errors.description && <span className="form-error">{errors.description}</span>}
      </div>

      {/* Time Horizon */}
      <div className="form-field">
        <label className="form-label">Time Horizon</label>
        <div className="horizon-options" role="group" aria-label="Time horizon">
          {HORIZON_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              id={`horizon-${opt.value}`}
              className={`horizon-btn ${horizon === opt.value ? 'horizon-btn--active' : ''}`}
              onClick={() => setHorizon(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="form-divider" />
      <h3 className="form-section-title form-section-title--sm">Context Factors</h3>

      {/* Sliders */}
      <SliderField
        id="risk-slider"
        label="Risk Tolerance"
        description="How comfortable are you with uncertainty and potential loss?"
        value={riskTolerance}
        onChange={setRiskTolerance}
      />
      <SliderField
        id="confidence-slider"
        label="Confidence Level"
        description="How confident are you in your abilities to execute this decision?"
        value={confidence}
        onChange={setConfidence}
      />
      <SliderField
        id="resources-slider"
        label="Available Resources"
        description="How well-resourced are you? (finances, time, support network)"
        value={resources}
        onChange={setResources}
      />

      <button id="simulate-btn" type="submit" className="btn btn--primary btn--lg btn--full">
        <span>Generate My Futures</span>
        <span className="btn-icon">→</span>
      </button>
    </form>
  );
}
