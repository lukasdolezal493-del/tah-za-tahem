import { describe, expect, test } from 'vitest';
import { normalizeProgram, ensureDay, applyEvent } from '../src/program/day.js';
import { EXAM, examStatus, selectExamPuzzles, startExam, recordExamAnswer, finishExam } from '../src/program/exam.js';

const K = '2026-11-30';
const base = (o = {}) => ensureDay(normalizeProgram({ startedOn: '2026-11-01', ...o }), K, { hasRepertoire: true });
const pz = (id, rating) => ({ id, rating, fen: '', moves: [], first: '' });

describe('normalizace a tréninkové dny', () => {
  test('starý stav z etapy 2 → startedOn dnes, stageDays 0 (Review 4)', () => {
    const s = ensureDay(normalizeProgram({ xp: 50, streak: { length: 2, lastDay: '2026-11-29', freezes: 0 } }), K);
    expect(s).toMatchObject({ startedOn: K, stageDays: 0, passed: {}, examTries: null, examRun: null, xp: 50 });
  });
  test('první splněný úkol dne přidá tréninkový den, druhý ne', () => {
    let s = base();
    for (let i = 0; i < 3; i++) s = applyEvent(s, { type: 'drill-line' }, 1);
    expect(s.stageDays).toBe(1);
    for (let i = 0; i < 6; i++) s = applyEvent(s, { type: 'puzzle', theme: s.day.theme, id: 'p' + i, solved: false, clean: true, firstSeen: false }, 1);
    expect(s.stageDays).toBe(1);
  });
  test('rozdělaná zkouška ze včerejška propadne', () => {
    const s = ensureDay(normalizeProgram({ startedOn: '2026-11-01', examRun: { date: '2026-11-29', stage: 1, ids: ['a'], themes: ['mateIn1'], results: [true] } }), K);
    expect(s.examRun).toBeNull();
  });
});

describe('examStatus', () => {
  test('málo tréninků → nejde, kolik chybí', () => {
    expect(examStatus(base({ stageDays: 1 }), K)).toMatchObject({ canStart: false, reason: 'malo-dni', daysNeeded: 2 });
  });
  test('3 tréninky → jde', () => {
    expect(examStatus(base({ stageDays: 3 }), K).canStart).toBe(true);
  });
  test('prvních 7 dní programu jde hned', () => {
    expect(examStatus(base({ startedOn: '2026-11-25', stageDays: 0 }), K).canStart).toBe(true);
    expect(examStatus(base({ startedOn: '2026-11-23', stageDays: 0 }), K).canStart).toBe(false);
  });
  test('jednou denně (Review 2)', () => {
    expect(examStatus(base({ stageDays: 5, examTries: K }), K)).toMatchObject({ canStart: false, reason: 'dnes-uz' });
  });
  test('rozdělaná zkouška dnes → pokračovat (Review 1)', () => {
    const s = base({ stageDays: 5, examTries: K, examRun: { date: K, stage: 1, ids: ['a', 'b'], themes: ['mateIn1', 'hangingPiece'], results: [true] } });
    expect(examStatus(s, K)).toMatchObject({ canStart: false, reason: 'probiha' });
  });
  test('Navíc: stupeň 3 = 2 lekce ≥ 60 %, stupeň 5 = všechny', () => {
    const s3 = base({ stage: 3, stageDays: 5 });
    expect(examStatus(s3, K, { masteries: [70, 40] })).toMatchObject({ canStart: false, reason: 'navic' });
    expect(examStatus(s3, K, { masteries: [70, 60, 10] }).canStart).toBe(true);
    const s5 = base({ stage: 5, stageDays: 5 });
    expect(examStatus(s5, K, { masteries: [70, 59] }).canStart).toBe(false);
    expect(examStatus(s5, K, { masteries: [70, 60] }).canStart).toBe(true);
    expect(examStatus(s5, K, { masteries: [] }).canStart).toBe(false);
  });
  test('všech 7 stupňů hotových (Review 3)', () => {
    const s = base({ stage: 7, passed: { 7: '2026-11-20' } });
    expect(examStatus(s, K)).toMatchObject({ canStart: false, reason: 'hotovo' });
  });
});

describe('selectExamPuzzles', () => {
  const pools = {
    hangingPiece: [pz('h1', 850), pz('h2', 900), pz('h3', 950), pz('h4', 1200), pz('h5', 880), pz('h6', 920)],
    mateIn1: [pz('m1', 810), pz('m2', 990), pz('m3', 905), pz('m4', 700), pz('m5', 860), pz('m6', 940)],
  };
  test('10 úloh, střídavě témata, v pásmu ±100, bez opakování', () => {
    const sel = selectExamPuzzles(pools, base(), () => 0);
    expect(sel).toHaveLength(EXAM.count);
    expect(sel.map((p) => p.theme).slice(0, 4)).toEqual(['hangingPiece', 'mateIn1', 'hangingPiece', 'mateIn1']);
    expect(new Set(sel.map((p) => p.id)).size).toBe(10);
    const inBand = sel.filter((p) => p.rating >= 800 && p.rating <= 1000);
    expect(inBand.length).toBe(10);
  });
  test('neviděné mají přednost', () => {
    const s = base({ puzzles: { ratings: {}, solved: ['h1', 'h2'], failed: [] } });
    const sel = selectExamPuzzles(pools, s, () => 0);
    expect(sel.slice(0, 6).map((p) => p.id)).not.toContain('h1');
  });
  test('málo úloh v pásmu → doplní mimo pásmo, pořád 10 (Review 5)', () => {
    const small = { hangingPiece: [pz('a', 900), pz('b', 1500), pz('c', 400), pz('d', 1300), pz('e', 600), pz('f', 1700)], mateIn1: pools.mateIn1 };
    expect(selectExamPuzzles(small, base(), () => 0)).toHaveLength(10);
  });
});

describe('průběh zkoušky', () => {
  const run = (answers, o = {}) => {
    let s = startExam(base({ stageDays: 3, ...o }), K, Array.from({ length: 10 }, (_, i) => ({ id: 'x' + i, theme: 'mateIn1' })));
    for (const a of answers) s = recordExamAnswer(s, a);
    return finishExam(s, K);
  };
  test('start zapíše pokus', () => {
    const s = startExam(base(), K, [{ id: 'a', theme: 'mateIn1' }]);
    expect(s.examTries).toBe(K);
    expect(s.examRun).toMatchObject({ date: K, stage: 1, ids: ['a'], themes: ['mateIn1'], results: [] });
  });
  test('8/10 → další stupeň, +200, nová témata s ratingem elo−100', () => {
    const r = run([true, true, true, true, true, true, true, true, false, false]);
    expect(r.passed).toBe(true);
    expect(r.correct).toBe(8);
    expect(r.state.stage).toBe(2);
    expect(r.state.xp).toBe(200);
    expect(r.state.passed[1]).toBe(K);
    expect(r.state.stageDays).toBe(0);
    expect(r.state.examRun).toBeNull();
    expect(r.state.puzzles.ratings.fork).toBe(900);
  });
  test('7/10 → zůstává', () => {
    const r = run([true, true, true, true, true, true, true, false, false, false]);
    expect(r.passed).toBe(false);
    expect(r.state.stage).toBe(1);
    expect(r.state.xp).toBe(0);
    expect(r.state.examRun).toBeNull();
  });
  test('stupeň 7 splněn → zůstane 7, cesta hotová (Review 3)', () => {
    const r = run(Array(10).fill(true), { stage: 7 });
    expect(r.state.stage).toBe(7);
    expect(r.state.passed[7]).toBe(K);
  });
  test('rating existujícího tématu se nepřepíše', () => {
    const r = run(Array(10).fill(true), { puzzles: { ratings: { mateIn1: 1000 }, solved: [], failed: [] } });
    expect(r.state.puzzles.ratings.mateIn1).toBe(1000);
  });
});

describe('opravy z kontroly', () => {
  test('po složení: mimo úvodní týden „málo dní“, v něm „nový stupeň“ (Important 2)', () => {
    const out = base({ stage: 2, stageDays: 0, passed: { 1: K }, examTries: K });
    expect(examStatus(out, K).reason).toBe('malo-dni');
    const intro = base({ startedOn: '2026-11-28', stage: 2, stageDays: 0, passed: { 1: K }, examTries: K });
    expect(examStatus(intro, K).reason).toBe('novy-stupen');
  });
  test('dokončená zkouška v úložišti se zahodí (Minor 4)', () => {
    const s = normalizeProgram({ examRun: { date: K, stage: 1, ids: ['a'], themes: ['mateIn1'], results: [true] } });
    expect(s.examRun).toBeNull();
  });
});
