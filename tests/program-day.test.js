import { describe, expect, test } from 'vitest';
import { STAGES } from '../src/program/stages.js';
import {
  dayKey, dayNumber, normalizeProgram, ensureDay, setPartieStatus, applyEvent, taskProgress, displayStreak,
} from '../src/program/day.js';

const T0 = new Date(2026, 10, 30, 10, 0).getTime(); // 30. 11. 2026 10:00 místního času
const fresh = () => normalizeProgram({});
const today = (s = fresh(), key = '2026-11-30', o = { hasRepertoire: true }) => ensureDay(s, key, o);
const drill = (s, n = 1) => { for (let i = 0; i < n; i++) s = applyEvent(s, { type: 'drill-line' }, T0); return s; };
const puz = (s, n = 1, extra = {}) => {
  for (let i = 0; i < n; i++) s = applyEvent(s, { type: 'puzzle', theme: s.day.theme, id: 'p' + i + Math.random(), solved: false, clean: true, firstSeen: true, ...extra }, T0);
  return s;
};

describe('stupně', () => {
  test('7 stupňů, první = Nic nevisí', () => {
    expect(STAGES).toHaveLength(7);
    expect(STAGES[0]).toMatchObject({ n: 1, title: 'Nic nevisí', elo: 900, themes: ['hangingPiece', 'mateIn1'] });
    expect(STAGES[6].themes).toEqual(['defensiveMove', 'endgame']);
  });
});

describe('den', () => {
  test('dayKey = místní datum, dayNumber po sobě jdoucí', () => {
    expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
    expect(dayNumber('2026-12-01') - dayNumber('2026-11-30')).toBe(1);
  });
  test('nový den: téma stupně, úkoly, prevTaskAt', () => {
    const s = today({ ...fresh(), lastTaskAt: 123 });
    expect(STAGES[0].themes).toContain(s.day.theme);
    expect(s.day.prevTaskAt).toBe(123);
    expect(s.day.tasks).toEqual({ zahajeni: 'zahajeni', ulohy: 'ulohy', partie: 'nezjisteno' });
    expect(today(s)).toBe(s); // stejný den = beze změny
  });
  test('témata se střídají po dnech', () => {
    expect(today(fresh(), '2026-11-30').day.theme).not.toBe(today(fresh(), '2026-12-01').day.theme);
  });
  test('bez repertoáru je Zahájení nahrazeno', () => {
    expect(today(fresh(), '2026-11-30', { hasRepertoire: false }).day.tasks.zahajeni).toBe('nahrada');
  });
  test('přelom půlnoci: včerejší pokrok se nepočítá (Review 1)', () => {
    let s = drill(today(fresh(), '2026-11-29'), 2);
    s = ensureDay(s, '2026-11-30', { hasRepertoire: true });
    expect(s.day.drillLines).toBe(0);
    expect(s.day.date).toBe('2026-11-30');
  });
});

describe('úkoly a body', () => {
  test('3 linie drilu → Zahájení +20, 4. nic (Review 3)', () => {
    let s = drill(today(), 3);
    expect(s.xp).toBe(20);
    expect(taskProgress(s)[0]).toMatchObject({ id: 'zahajeni', done: true, count: 3, target: 3 });
    s = drill(s);
    expect(s.xp).toBe(20);
    expect(s.lastTaskAt).toBe(T0);
  });
  test('6 úloh v tématu dne → Úlohy +20; jiné téma se do úkolu nepočítá', () => {
    let s = today();
    s = applyEvent(s, { type: 'puzzle', theme: 'fork', id: 'x', solved: false, clean: true, firstSeen: true }, T0);
    expect(s.day.puzzles).toBe(0);
    s = puz(s, 6);
    expect(taskProgress(s)[1]).toMatchObject({ id: 'ulohy', done: true, count: 6, target: 6 });
    expect(s.xp).toBe(20);
    s = puz(s, 1);
    expect(s.xp).toBe(20);
  });
  test('body za úlohu: napoprvé a bez nápovědy 10, jinak 0', () => {
    expect(puz(today(), 1, { solved: true, clean: true, firstSeen: true }).xp).toBe(10);
    expect(puz(today(), 1, { solved: true, clean: false, firstSeen: true }).xp).toBe(0);
    expect(puz(today(), 1, { solved: true, clean: true, firstSeen: false }).xp).toBe(0);
  });
  test('náhrady: po 6 úlohách další 3 splní náhradu', () => {
    let s = setPartieStatus(today(fresh(), '2026-11-30', { hasRepertoire: false }), 'nahrada');
    s = puz(s, 9);
    const p = taskProgress(s);
    expect(p.map((t) => t.done)).toEqual([true, true, false]);
    expect(p[0]).toMatchObject({ label: '3 úlohy navíc', count: 3, target: 3 });
    s = puz(s, 3);
    expect(taskProgress(s).every((t) => t.done)).toBe(true);
  });
  test('partie: stará nebo bez endTime nepočítá, nová ano, podruhé nic', () => {
    let s = setPartieStatus(today({ ...fresh(), lastTaskAt: 1_000_000 }), 'partie');
    s = applyEvent(s, { type: 'game', id: 'g0', endTime: 900 }, T0);
    s = applyEvent(s, { type: 'game', id: 'g1' }, T0);
    expect(taskProgress(s)[2].done).toBe(false);
    s = applyEvent(s, { type: 'game', id: 'g2', endTime: 2000 }, T0);
    expect(taskProgress(s)[2].done).toBe(true);
    expect(s.analysedGames).toEqual(['g2']);
    const xp = s.xp;
    s = applyEvent(s, { type: 'game', id: 'g3', endTime: 3000 }, T0);
    expect(s.xp).toBe(xp);
  });
  test('setPartieStatus jen jednou za den', () => {
    const s = setPartieStatus(setPartieStatus(today(), 'nahrada'), 'partie');
    expect(s.day.tasks.partie).toBe('nahrada');
  });
  test('plný den: bonus 30 jednou', () => {
    let s = setPartieStatus(today(), 'nahrada');
    s = puz(drill(s, 3), 9);
    expect(s.xp).toBe(20 * 3 + 30);
    expect(s.day.full).toBe(true);
    s = puz(s, 3);
    expect(s.xp).toBe(90);
  });
});

describe('série', () => {
  const withStreak = (length, lastDay, freezes = 0) => ({ ...fresh(), streak: { length, lastDay, freezes } });
  test('první splněný úkol založí sérii, včera → +1', () => {
    expect(drill(today(), 3).streak).toMatchObject({ length: 1, lastDay: '2026-11-30' });
    expect(drill(today(withStreak(4, '2026-11-29')), 3).streak.length).toBe(5);
  });
  test('zkrácený den stačí, druhý úkol stejný den sérii nezvedá', () => {
    let s = drill(today(withStreak(4, '2026-11-29')), 3);
    s = puz(s, 6);
    expect(s.streak.length).toBe(5);
  });
  test('mezera se zmražením / bez (Review 2)', () => {
    expect(drill(today(withStreak(10, '2026-11-27', 2)), 3).streak).toMatchObject({ length: 11, freezes: 0 });
    expect(drill(today(withStreak(10, '2026-11-26', 2)), 3).streak).toMatchObject({ length: 1, freezes: 2 });
  });
  test('každý 7. den +1 zmražení, max 2', () => {
    expect(drill(today(withStreak(6, '2026-11-29', 0)), 3).streak).toMatchObject({ length: 7, freezes: 1 });
    expect(drill(today(withStreak(13, '2026-11-29', 2)), 3).streak.freezes).toBe(2);
  });
  test('displayStreak: přerušená série = 0, zmražení drží', () => {
    expect(displayStreak(withStreak(5, '2026-11-29'), '2026-11-30')).toEqual({ length: 5, freezes: 0, broken: false });
    expect(displayStreak(withStreak(5, '2026-11-27', 1), '2026-11-30')).toEqual({ length: 0, freezes: 1, broken: true });
    expect(displayStreak(withStreak(5, '2026-11-28', 1), '2026-11-30')).toEqual({ length: 5, freezes: 1, broken: false });
    expect(displayStreak(fresh(), '2026-11-30')).toEqual({ length: 0, freezes: 0, broken: false });
  });
});

describe('normalizeProgram', () => {
  test('stav z etapy 1 (Review 4)', () => {
    const p = { ratings: { fork: 900 }, solved: ['a'], failed: [] };
    const s = normalizeProgram({ puzzles: p, budouci: 1 });
    expect(s.puzzles).toEqual(p);
    expect(s.budouci).toBe(1);
    expect(s).toMatchObject({ xp: 0, stage: 1, streak: { length: 0, lastDay: null, freezes: 0 }, lastTaskAt: 0, analysedGames: [], day: null });
  });
  test('nesmysly → výchozí', () => {
    const s = normalizeProgram({ xp: 'x', stage: 99, streak: 5, lastTaskAt: 'a', analysedGames: 'b', day: { date: 3 } });
    expect(s).toMatchObject({ xp: 0, stage: 1, streak: { length: 0, lastDay: null, freezes: 0 }, lastTaskAt: 0, analysedGames: [], day: null });
    expect(normalizeProgram(null).xp).toBe(0);
  });
});

describe('opravy z kontroly', () => {
  test('poškozený den → výchozí (Important 4)', () => {
    const bad = normalizeProgram({ day: { date: '2026-11-30', theme: 'fork', tasks: { zahajeni: 'x', ulohy: 'ulohy', partie: 'partie' }, done: 5 } });
    expect(bad.day).toBeNull();
    const fix = normalizeProgram({ day: { date: '2026-11-30', theme: 'fork', tasks: { zahajeni: 'zahajeni', ulohy: 'ulohy', partie: 'nezjisteno' }, done: 5, drillLines: 'a', puzzles: -1 } });
    expect(fix.day).toMatchObject({ done: [], drillLines: 0, puzzles: 0 });
    expect(() => applyEvent(fix, { type: 'drill-line' }, T0)).not.toThrow();
  });
  test('opakování chyb se splní jen v režimu dne', () => {
    let s = today();
    s = applyEvent(s, { type: 'puzzle', theme: s.day.theme, id: 'a', solved: true, clean: true, firstSeen: true }, T0);
    expect(s.day.repeatDone).toBe(false);
    expect(s.day.puzzles).toBe(1);
    s = applyEvent(s, { type: 'puzzle', theme: s.day.theme, id: 'b', solved: true, clean: true, firstSeen: true, day: true }, T0);
    expect(s.day.repeatDone).toBe(true);
  });
});
