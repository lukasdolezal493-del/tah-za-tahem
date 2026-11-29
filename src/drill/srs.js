import { parseLine } from '../lessons/schema.js';
import { toEpd } from '../openings/lookup.js';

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

/**
 * Další linie k procvičení.
 * Bez vah: nehraná → nejstarší splatná → nejbližší termín (jako dřív).
 * S vahami: mezi nehranými a splatnými losuje úměrně váze (častá odpověď soupeře = častěji);
 * když nic není splatné, nejbližší termín.
 */
export function pickNext(progress, keys, now = Date.now(), { weights = null, rand = Math.random } = {}) {
  if (!weights) {
    const fresh = keys.find((k) => !progress[k]);
    if (fresh) return fresh;
    return [...keys].sort((a, b) => progress[a].due - progress[b].due)[0];
  }
  const ready = keys.filter((k) => !progress[k] || progress[k].due <= now);
  if (!ready.length) return [...keys].sort((a, b) => progress[a].due - progress[b].due)[0];
  const base = (k) => (Number.isFinite(weights[k]) && weights[k] > 0 ? weights[k] : 1);
  // co pleteš (box 0–1), má přednost: váha × potřeba opakování
  const w = (k) => base(k) * (progress[k] ? (REPEAT_BOOST[progress[k].box] ?? 1) : 1);
  const total = ready.reduce((sum, k) => sum + w(k), 0);
  let x = rand() * total;
  for (const k of ready) {
    x -= w(k);
    if (x < 0) return k;
  }
  return ready.at(-1);
}

/** Násobek váhy podle boxu: chybně zahraná linie (box 0) se vrací výrazně častěji. */
const REPEAT_BOOST = [6, 2];

/** Minimální váha linie, ať se vzácná past občas taky objeví. */
const MIN_WEIGHT = 0.02;

/**
 * Jak často na linii v partii narazíš: součin podílů tahů soupeře po cestě až po tah,
 * kterým se linie oddělí od ostatních linií lekce (dál už se nesčítá — jinak by dlouhé
 * hlavní linie vycházely nejvzácnější). První tah soupeře se nepočítá — ten určuje slot.
 * Chybějící údaj = 1.
 */
export function lineWeight(lesson, line, stats = {}) {
  const own = rawWeight(lesson, line, stats);
  if (line.type !== 'hlavni') return own;
  // hlavní linie je jádro lekce — nikdy vzácnější než nejčastější jiná linie
  return Math.max(own, ...(lesson.lines ?? []).filter((o) => o !== line && o.id !== line.id).map((o) => rawWeight(lesson, o, stats)));
}

const parsed = new Map();
const parseCached = (moves) => {
  if (!parsed.has(moves)) parsed.set(moves, parseLine(moves));
  return parsed.get(moves);
};

function rawWeight(lesson, line, stats) {
  const { san, uci, fens } = parseCached(line.moves);
  let split = 0; // index tahu, kterým se linie liší od všech ostatních
  for (const o of lesson.lines ?? []) {
    if (o === line || o.id === line.id) continue;
    const os = parseCached(o.moves).san;
    let k = 0;
    while (k < san.length && os[k] === san[k]) k++;
    split = Math.max(split, k);
  }
  let w = 1;
  let firstOpponent = true;
  uci.forEach((u, i) => {
    if (i > split || fens[i].split(' ')[1] === lesson.color) return;
    if (firstOpponent) { firstOpponent = false; return; }
    const share = stats[toEpd(fens[i])]?.moves?.[u];
    if (share !== undefined) w *= share;
  });
  return Math.max(MIN_WEIGHT, w);
}

/** Jak dobře je lekce zvládnutá (0–100 %). */
export function lessonMastery(progress, keys) {
  if (!keys.length) return 0;
  const sum = keys.reduce((s, k) => s + (progress[k]?.box ?? 0), 0);
  return Math.round((sum / (keys.length * MAX_BOX)) * 100);
}
