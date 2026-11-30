// Pokrok v tréninkovém programu (localStorage 'tzt-program-v1'). Tady jen část úloh; cizí klíče se zachovají.
const KEY = 'tzt-program-v1';
export const START_RATING = 800;
const K = 32;

const defaultStorage = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
};
const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const strList = (a) => (Array.isArray(a) ? a.filter((x) => typeof x === 'string') : []);

export function loadProgram(storage = defaultStorage()) {
  let data = {};
  try {
    const d = JSON.parse(storage?.getItem(KEY) ?? '{}');
    if (isObj(d)) data = d;
  } catch { /* poškozená data → výchozí */ }
  const p = isObj(data.puzzles) ? data.puzzles : {};
  const ratings = {};
  if (isObj(p.ratings)) for (const [k, v] of Object.entries(p.ratings)) if (Number.isFinite(v)) ratings[k] = v;
  return { ...data, puzzles: { ...p, ratings, solved: strList(p.solved), failed: strList(p.failed) } };
}

export function saveProgram(state, storage = defaultStorage()) {
  try {
    storage?.setItem(KEY, JSON.stringify(state));
  } catch { /* plné nebo zakázané úložiště */ }
}

export const themeRating = (state, theme) => state.puzzles.ratings[theme] ?? START_RATING;

/**
 * Zapíše výsledek úlohy. clean = bez nápovědy a bez zobrazeného řešení → jen pak se mění rating.
 * Vyřešená (i s nápovědou) → solved; nevyřešená → failed.
 */
export function recordPuzzle(state, theme, puzzle, { solved, clean }) {
  const pz = state.puzzles;
  const ratings = { ...pz.ratings };
  if (clean) {
    const r = themeRating(state, theme);
    const expected = 1 / (1 + 10 ** ((puzzle.rating - r) / 400));
    ratings[theme] = Math.round(r + K * ((solved ? 1 : 0) - expected));
  }
  const without = (list) => list.filter((id) => id !== puzzle.id);
  return {
    ...state,
    puzzles: {
      ...pz,
      ratings,
      solved: solved ? [...without(pz.solved), puzzle.id] : pz.solved,
      failed: solved ? without(pz.failed) : [...without(pz.failed), puzzle.id],
    },
  };
}

/** Další úloha: neviděná nejblíž ratingu tématu; když nejsou, nejbližší nevyřešená; jinak null. */
export function nextPuzzle(pool, state, theme) {
  const r = themeRating(state, theme);
  const solved = new Set(state.puzzles.solved);
  const failed = new Set(state.puzzles.failed);
  const closest = (list) => list.reduce((best, p) => (!best || Math.abs(p.rating - r) < Math.abs(best.rating - r) ? p : best), null);
  return closest(pool.filter((p) => !solved.has(p.id) && !failed.has(p.id))) ?? closest(pool.filter((p) => failed.has(p.id)));
}

/** Nevyřešená úloha z poolu tématu nejblíž ratingu (opakování chyb v tréninku dne), jinak null. */
export function nextFailed(pool, state, theme) {
  const r = themeRating(state, theme);
  const failed = new Set(state.puzzles.failed);
  return pool.filter((p) => failed.has(p.id)).reduce((best, p) => (!best || Math.abs(p.rating - r) < Math.abs(best.rating - r) ? p : best), null);
}
