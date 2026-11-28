// ============================================================
// AI client – talks to /api/futures (our own serverless function).
// The API key lives on the server; the browser never sees it.
// Every call has a timeout and throws AIError so callers can fall
// back to the offline template engine.
// ============================================================

import type { Decision, Future, Futures, FutureType, Insights } from '../types';

export class AIError extends Error {
  code: string;
  constructor(message: string, code = 'error') {
    super(message);
    this.code = code;
  }
}

async function post<T>(body: unknown, timeoutMs: number): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch('/api/futures', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      // 404 = no serverless function (e.g. static hosting) → treat as not configured
      const code = res.status === 404 ? 'not_configured' : (data.code ?? 'error');
      throw new AIError(data.error ?? `Request failed (${res.status})`, code);
    }
    if (data.code === 'not_configured') throw new AIError(data.error, 'not_configured');
    return data as T;
  } catch (err) {
    if (err instanceof AIError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new AIError('The AI took too long to answer.', 'timeout');
    }
    throw new AIError('Could not reach the AI service. Check your connection.', 'network');
  } finally {
    clearTimeout(timer);
  }
}

/** Personalised futures + insights written by Claude from what the person typed */
export function generateFuturesAI(decision: Decision) {
  return post<{ futures: Futures; insights: Insights }>({ action: 'futures', decision }, 75_000);
}

/** "Dear Present Me…" letter from the chosen future */
export async function generateLetterAI(decision: Decision, chosen: FutureType, future: Future, notes: string) {
  const { letter } = await post<{ letter: string }>({ action: 'letter', decision, chosen, future, notes }, 60_000);
  return letter;
}

/** Friendly explanation shown when we fall back to offline mode */
export function fallbackReason(err: unknown): string {
  const code = err instanceof AIError ? err.code : 'error';
  switch (code) {
    case 'not_configured':
      return 'AI isn’t switched on for this site yet, so these futures come from the built-in story engine.';
    case 'rate_limited':
      return 'You’ve run a lot of simulations in a short time, so these come from the built-in story engine. Try AI again in a few minutes.';
    case 'timeout':
    case 'network':
    case 'upstream_busy':
      return 'The AI couldn’t be reached just now, so these come from the built-in story engine. You can try again.';
    default:
      return 'The AI couldn’t answer this one, so these come from the built-in story engine.';
  }
}
