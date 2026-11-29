import { SLOTS, getOption } from '../lessons/slots.js';

export const CHOICE_KEY = 'tzt-repertoar-v1';

const defaultStorage = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
};

/** Sloty, ve kterých se dá vybírat (zbytkové nemají možnosti). */
export const choosableSlots = () => SLOTS.filter((s) => s.options.length);

/** Výchozí výběr: v každém slotu první možnost. */
export function defaultChoice() {
  return Object.fromEntries(choosableSlots().map((s) => [s.id, s.options[0].id]));
}

/**
 * Načte výběr. Neplatné / chybějící sloty dostanou výchozí možnost, null („nehraju“) zůstává.
 * @returns {{ choice: Record<string, string|null>, saved: boolean }}
 */
export function loadChoice(storage = defaultStorage()) {
  const choice = defaultChoice();
  let raw = null;
  try {
    raw = JSON.parse(storage?.getItem(CHOICE_KEY) ?? 'null');
  } catch {
    raw = null;
  }
  const saved = !!raw && typeof raw === 'object' && !Array.isArray(raw);
  if (saved) {
    for (const s of choosableSlots()) {
      const v = raw[s.id];
      if (v === null) choice[s.id] = null;
      else if (typeof v === 'string' && getOption(s.id, v)) choice[s.id] = v;
    }
  }
  return { choice, saved };
}

export function saveChoice(choice, storage = defaultStorage()) {
  try {
    storage?.setItem(CHOICE_KEY, JSON.stringify(choice));
  } catch {
    // plné nebo zakázané úložiště
  }
}

/** Lekce, které patří k vybraným možnostem. */
export function selectedLessons(lessons, choice) {
  return lessons.filter((l) => choice[l.slot] && choice[l.slot] === l.option);
}
