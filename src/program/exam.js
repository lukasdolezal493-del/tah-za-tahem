// Stupně a zkoušky: kdy jde zkoušet, výběr úloh, vyhodnocení a postup. Čisté funkce bez DOM.
import { STAGES } from './stages.js';
import { dayNumber } from './day.js';

export const EXAM = { count: 10, pass: 8, band: 100, minDays: 3, introDays: 7, xp: 200, mastery: 60 };
const LAST = STAGES.length;

/** Podmínka „Navíc“ stupně (dril lekcí). masteries = zvládnutí vybraných lekcí v %. */
export function extraRequirement(stage, masteries = []) {
  const good = masteries.filter((m) => m >= EXAM.mastery).length;
  if (stage === 3) return { ok: good >= 2, text: `Dril aspoň 2 lekcí na ${EXAM.mastery} % (máš ${good}).` };
  if (stage === 5) {
    return { ok: masteries.length > 0 && good === masteries.length, text: `Dril všech vybraných lekcí na ${EXAM.mastery} % (máš ${good} z ${masteries.length}).` };
  }
  return { ok: true, text: '' };
}

/**
 * Jde teď skládat zkoušku?
 * reason: 'hotovo' | 'probiha' | 'dnes-uz' | 'malo-dni' | 'navic' | null
 */
export function examStatus(state, key, { masteries = [] } = {}) {
  const extra = extraRequirement(state.stage, masteries);
  const intro = state.startedOn && dayNumber(key) - dayNumber(state.startedOn) < EXAM.introDays;
  const daysNeeded = intro ? 0 : Math.max(0, EXAM.minDays - state.stageDays);
  const out = (canStart, reason) => ({ canStart, reason, daysNeeded, extra, intro: !!intro });
  if (state.stage === LAST && state.passed[LAST]) return out(false, 'hotovo');
  if (state.examRun?.date === key) return out(false, 'probiha');
  if (daysNeeded > 0) return out(false, 'malo-dni');
  if (!extra.ok) return out(false, 'navic');
  if (state.examTries === key) return out(false, state.passed[state.stage - 1] === key ? 'novy-stupen' : 'dnes-uz');
  return out(true, null);
}

/**
 * Vybere úlohy zkoušky: témata stupně se střídají, přednost úlohy v pásmu elo ± 100, které hráč ještě neviděl,
 * pak viděné v pásmu, pak nejbližší mimo pásmo. pools = { [téma]: úlohy }.
 */
export function selectExamPuzzles(pools, state, rand = Math.random) {
  const { elo, themes } = STAGES[state.stage - 1];
  const seen = new Set([...(state.puzzles?.solved ?? []), ...(state.puzzles?.failed ?? [])]);
  const used = new Set();
  const inBand = (p) => Math.abs(p.rating - elo) <= EXAM.band;
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const out = [];
  for (let i = 0; i < EXAM.count; i++) {
    const theme = themes[i % themes.length];
    const pool = (pools[theme] ?? []).filter((p) => !used.has(p.id));
    const tiers = [
      pool.filter((p) => inBand(p) && !seen.has(p.id)),
      pool.filter((p) => inBand(p)),
      [...pool].sort((a, b) => Math.abs(a.rating - elo) - Math.abs(b.rating - elo)).slice(0, 1),
    ];
    const list = tiers.find((t) => t.length);
    if (!list) continue;
    const p = list === tiers[2] ? list[0] : pick(list);
    used.add(p.id);
    out.push({ ...p, theme });
  }
  return out;
}

/** Začátek zkoušky: pokus se počítá hned. */
export function startExam(state, key, puzzles) {
  return {
    ...state,
    examTries: key,
    examRun: { date: key, stage: state.stage, ids: puzzles.map((p) => p.id), themes: puzzles.map((p) => p.theme), results: [] },
  };
}

export function recordExamAnswer(state, correct) {
  return { ...state, examRun: { ...state.examRun, results: [...state.examRun.results, !!correct] } };
}

/** Vyhodnotí zkoušku: ≥ 8 správně = stupeň splněn, +200 bodů, další stupeň. */
export function finishExam(state, key) {
  const correct = state.examRun.results.filter(Boolean).length;
  const passed = correct >= EXAM.pass;
  let s = { ...state, examRun: null };
  if (passed) {
    const next = Math.min(s.stage + 1, LAST);
    const pz = s.puzzles ?? { ratings: {}, solved: [], failed: [] };
    const ratings = { ...pz.ratings };
    if (next !== s.stage) for (const t of STAGES[next - 1].themes) ratings[t] ??= STAGES[next - 1].elo - 100;
    s = {
      ...s,
      xp: s.xp + EXAM.xp,
      passed: { ...s.passed, [s.stage]: key },
      stage: next,
      stageDays: next !== s.stage ? 0 : s.stageDays,
      puzzles: { ...pz, ratings },
    };
  }
  return { state: s, passed, correct };
}
