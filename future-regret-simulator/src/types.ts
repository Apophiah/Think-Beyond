// ============================================================
// Shared type definitions for the Future Regret Simulator
// ============================================================

export interface Decision {
  title: string;
  description: string;
  horizon: number; // 1, 5, or 10 years
  riskTolerance: number; // 1–10
  confidence: number; // 1–10
  resources: number; // 1–10
}

export interface Future {
  title: string;
  story: string;
  emotion: string;
  score: number; // 0–100
}

export interface Futures {
  success: Future;
  failure: Future;
  regret: Future;
  unexpected: Future;
}

export interface Reflection {
  scariest: string;   // 'success' | 'failure' | 'regret' | 'unexpected'
  realistic: string;
  chosen: string;
  notes: string;
}

export interface Simulation {
  id: string;
  createdAt: string;
  decision: Decision;
  futures: Futures;
  reflection: Reflection;
}

export type FutureType = 'success' | 'failure' | 'regret' | 'unexpected';
