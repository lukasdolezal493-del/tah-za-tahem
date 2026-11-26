// Opakování podle Leitnera: co umíš, vrací se za delší dobu; co pleteš, hned.
export const INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];
const KEY = 'tzt-srs-v1';
const DAY = 86400000;
const MAX_BOX = INTERVALS_DAYS.length - 1;

const defaultStorage = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null; // prohlížeč úložiště zakázal
  }
};
const clampBox = (b) => (Number.isInteger(b) ? Math.min(MAX_BOX, Math.max(0, b)) : 0);

/** Pokrok { 'lekce:linie': { box, due } }. Chybějící nebo poškozená data → {}. */
export function loadProgress(storage = defaultStorage()) {
  try {
    const data = JSON.parse(storage?.getItem(KEY) ?? '{}');
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
    const out = {};
    for (const [k, v] of Object.entries(data)) {
      if (!v || typeof v !== 'object') continue;
      out[k] = { box: clampBox(v.box), due: Number.isFinite(v.due) ? v.due : 0 };
    }
    return out;
  } catch {
    return {};
  }
}

export function saveProgress(progress, storage = defaultStorage()) {
  try {
    storage?.setItem(KEY, JSON.stringify(progress));
  } catch {
    // plné nebo zakázané úložiště — pokrok se jen neuloží
  }
}

/** Zapíše výsledek drilu: ok → +1, near → −1, fail → 0. Vrací nový objekt. */
export function recordResult(progress, key, result, now = Date.now()) {
  const box0 = progress[key]?.box ?? 0;
  let box = box0;
  if (result === 'ok') box = Math.min(MAX_BOX, box0 + 1);
  else if (result === 'near') box = Math.max(0, box0 - 1);
  else box = 0;
  return { ...progress, [key]: { box, due: now + INTERVALS_DAYS[box] * DAY } };
}

/** Další linie k procvičení: nehraná → nejstarší splatná → nejbližší termín. */
export function pickNext(progress, keys, now = Date.now()) {
  const fresh = keys.find((k) => !progress[k]);
  if (fresh) return fresh;
  return [...keys].sort((a, b) => progress[a].due - progress[b].due)[0];
}

/** Jak dobře je lekce zvládnutá (0–100 %). */
export function lessonMastery(progress, keys) {
  if (!keys.length) return 0;
  const sum = keys.reduce((s, k) => s + (progress[k]?.box ?? 0), 0);
  return Math.round((sum / (keys.length * MAX_BOX)) * 100);
}
