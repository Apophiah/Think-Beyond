// ============================================================
// Storage utility – all LocalStorage operations for the app
// Key: 'future-regret-simulator'
// ============================================================

import type { Simulation, Reflection } from '../types';

const STORAGE_KEY = 'future-regret-simulator';

/** Read all simulations; returns [] on empty or corrupt data */
export function getSimulations(): Simulation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Simulation[];
  } catch (err) {
    console.warn('Corrupted localStorage — resetting:', err);
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

/** Prepend a new simulation (newest first) */
export function saveSimulation(simulation: Simulation): void {
  try {
    const simulations = getSimulations();
    simulations.unshift(simulation);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(simulations));
  } catch (err) {
    console.error('Failed to save simulation:', err);
  }
}

/** Remove a single simulation by id */
export function deleteSimulation(id: string): void {
  try {
    const simulations = getSimulations().filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(simulations));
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
      simulations[idx].reflection = reflection;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(simulations));
    }
  } catch (err) {
    console.error('Failed to update reflection:', err);
  }
}
