// ============================================================
// Path metadata – shared labels/order for the four futures
// ============================================================

import type { FutureType } from '../types';

export const PATH_ORDER: FutureType[] = ['success', 'failure', 'regret', 'unexpected'];

export const PATH_META: Record<FutureType, { label: string; short: string; blurb: string }> = {
  success: { label: 'Success Path', short: 'Success', blurb: 'Everything clicks.' },
  failure: { label: 'Failure Path', short: 'Failure', blurb: 'It falls apart.' },
  regret: { label: 'Regret Path', short: 'Regret', blurb: 'The what-if lingers.' },
  unexpected: { label: 'Unexpected Path', short: 'Unexpected', blurb: 'Life takes a detour.' },
};

export const HORIZON_LABEL: Record<number, string> = {
  1: '1 Year',
  3: '3 Years',
  5: '5 Years',
  10: '10 Years',
};

export function horizonLabel(h: number): string {
  return HORIZON_LABEL[h] ?? `${h} ${h === 1 ? 'Year' : 'Years'}`;
}

/** Format an ISO date for display; falls back gracefully on bad input */
export function formatDate(iso: string, withTime = false): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Unknown date';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
}
