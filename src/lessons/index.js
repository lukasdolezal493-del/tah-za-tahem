import skotska from './data/skotska.js';

/** Všechny lekce v pořadí, v jakém se ukazují. */
export const LESSONS = [skotska];

export function getLesson(id) {
  return LESSONS.find((l) => l.id === id) ?? null;
}
