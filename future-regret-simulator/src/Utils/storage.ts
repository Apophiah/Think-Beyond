// ============================================================
// Storage utility – all LocalStorage operations for the app
// Key: 'future-regret-simulator'
// ============================================================

import type { Simulation, Reflection } from '../types';
import { PATH_ORDER } from './paths';

const STORAGE_KEY = 'future-regret-simulator';

const EMPTY_REFLECTION: Reflection = { scariest: '', realistic: '', chosen: '', notes: '' };

/** Light runtime check so one malformed entry can't crash the History page */
function isSimulation(value: unknown): value is Simulation {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<Simulation>;
  return (
    typeof v.id === 'string' &&
    typeof v.createdAt === 'string' &&
    !!v.decision &&
    typeof v.decision.title === 'string' &&
    !!v.futures &&
    PATH_ORDER.every((t) => {
      const f = v.futures?.[t];
      return !!f && typeof f.title === 'string' && typeof f.score === 'number';
    })
  );
}

function write(simulations: Simulation[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(simulations));
}

/** Read all simulations; returns [] on empty or corrupt data */
export function getSimulations(): Simulation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('Stored value is not an array');
    // Keep valid entries, fill in a missing reflection, drop anything broken
    return parsed
      .filter(isSimulation)
      .map((s) => ({ ...s, reflection: { ...EMPTY_REFLECTION, ...s.reflection } }));
  } catch (err) {
    console.warn('Corrupted localStorage — resetting:', err);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable (e.g. private mode) */
    }
    return [];
  }
}

/** Prepend a new simulation (newest first). Returns false if it could not be saved. */
export function saveSimulation(simulation: Simulation): boolean {
  try {
    write([simulation, ...getSimulations()]);
    return true;
  } catch (err) {
    console.error('Failed to save simulation:', err);
    return false;
  }
}

/** Remove a single simulation by id */
export function deleteSimulation(id: string): void {
  try {
    write(getSimulations().filter((s) => s.id !== id));
  } catch (err) {
    console.error('Failed to delete simulation:', err);
  }
}

/** Wipe all simulations */
export function deleteAllSimulations(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to delete all simulations:', err);
  }
}

/** Update only the reflection object of an existing simulation */
export function updateReflection(id: string, reflection: Reflection): void {
  try {
    const simulations = getSimulations();
    const idx = simulations.findIndex((s) => s.id === id);
    if (idx !== -1) {
      simulations[idx] = { ...simulations[idx], reflection };
      write(simulations);
    }
  } catch (err) {
    console.error('Failed to update reflection:', err);
  }
}

/** Merge changes (e.g. reflection + letter) into a saved simulation */
export function updateSimulation(id: string, patch: Partial<Omit<Simulation, 'id'>>): void {
  try {
    const simulations = getSimulations();
    const idx = simulations.findIndex((s) => s.id === id);
    if (idx !== -1) {
      simulations[idx] = { ...simulations[idx], ...patch };
      write(simulations);
    }
  } catch (err) {
    console.error('Failed to update simulation:', err);
  }
}
