// ============================================================
// Shared type definitions for the Future Regret Simulator
// (also imported by the serverless function in /api)
// ============================================================

/** "decision" = should I do X?  "life" = where will I be in N years? */
export type SimulationMode = 'decision' | 'life';

export interface Decision {
  /** Older saved simulations have no mode – treat as 'decision' */
  mode?: SimulationMode;
  title: string;
  description: string;
  /** The person's current situation, in their own words */
  situation?: string;
  /** Optional age, e.g. "22" */
  age?: string;
  horizon: number; // 1, 3, 5 or 10 years
  riskTolerance: number; // 1–10
  confidence: number; // 1–10
  resources: number; // 1–10
}

export interface Milestone {
  /** e.g. "Year 1", "Month 6" */
  when: string;
  event: string;
}

export interface Future {
  title: string;
  story: string;
  emotion: string;
  score: number; // 0–100
  /** Short timeline of what happens along this path (AI results) */
  milestones?: Milestone[];
}

export interface Futures {
  success: Future;
  failure: Future;
  regret: Future;
  unexpected: Future;
}

/** Practical takeaways that go with the four futures */
export interface Insights {
  summary: string;
  keyFactors: string[];
  nextSteps: string[];
  warningSigns: string[];
}

export interface Reflection {
  scariest: string; // 'success' | 'failure' | 'regret' | 'unexpected'
  realistic: string;
  chosen: string;
  notes: string;
}

/** Where the futures came from */
export type FutureSource = 'ai' | 'offline';

export interface Simulation {
  id: string;
  createdAt: string;
  decision: Decision;
  futures: Futures;
  reflection: Reflection;
  source?: FutureSource;
  insights?: Insights;
  /** Letter from the chosen future (saved so it doesn't change) */
  letter?: string;
}

export type FutureType = 'success' | 'failure' | 'regret' | 'unexpected';
