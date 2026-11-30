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

/** Výchozí výběr: v každém slotu všechny možnosti kromě těch „do budoucna“ (defaultOff). */
export function defaultChoice() {
  return Object.fromEntries(choosableSlots().map((s) => [s.id, s.options.filter((o) => !o.defaultOff).map((o) => o.id)]));
}

/**
 * Načte výběr: { [slotId]: optionId[] }, prázdné pole = slot nehraju.
 * Starý formát (řetězec / null) se převede. Neplatné id se zahodí; slot bez platné hodnoty dostane výchozí.
 * @returns {{ choice: Record<string, string[]>, saved: boolean }}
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
      let v = raw[s.id];
      if (v === null) v = [];
      else if (typeof v === 'string') v = [v];
      if (!Array.isArray(v)) continue;
      const ok = [...new Set(v.filter((id) => typeof id === 'string' && getOption(s.id, id)))];
      if (ok.length || !v.length) choice[s.id] = ok;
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
  return lessons.filter((l) => choice[l.slot]?.includes(l.option));
}
