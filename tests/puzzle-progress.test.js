import { describe, expect, test } from 'vitest';
import { loadProgram, saveProgram, recordPuzzle, nextPuzzle, themeRating } from '../src/puzzles/progress.js';

const KEY = 'tzt-program-v1';
const mem = (init) => { const m = new Map(init ? [[KEY, init]] : []); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), m }; };
const fresh = () => loadProgram(mem());
const pz = (id, rating) => ({ id, rating, fen: '', moves: [], first: '' });

describe('loadProgram', () => {
  test('výchozí stav', () => {
    expect(fresh().puzzles).toEqual({ ratings: {}, solved: [], failed: [] });
    expect(themeRating(fresh(), 'fork')).toBe(800);
  });
  test('poškozená data → výchozí, cizí klíče zachované', () => {
    expect(loadProgram(mem('nejson{')).puzzles).toEqual({ ratings: {}, solved: [], failed: [] });
    const s = loadProgram(mem(JSON.stringify({ xp: 50, puzzles: { ratings: 'x', solved: 5 } })));
    expect(s.xp).toBe(50);
    expect(s.puzzles).toEqual({ ratings: {}, solved: [], failed: [] });
    expect(loadProgram(mem(JSON.stringify({ streak: 3 }))).streak).toBe(3);
    expect(themeRating(loadProgram(mem(JSON.stringify({ puzzles: { ratings: { fork: 'x', pin: 950 } } }))), 'fork')).toBe(800);
  });
  test('uložení a načtení', () => {
    const st = mem(JSON.stringify({ xp: 7 }));
    const s = recordPuzzle(loadProgram(st), 'fork', pz('a', 800), { solved: true, clean: true });
    saveProgram(s, st);
    const back = loadProgram(st);
    expect(back.xp).toBe(7);
    expect(back.puzzles.solved).toEqual(['a']);
    expect(themeRating(back, 'fork')).toBe(816);
  });
});

describe('recordPuzzle', () => {
  test('Elo K=32', () => {
    expect(themeRating(recordPuzzle(fresh(), 'fork', pz('a', 800), { solved: true, clean: true }), 'fork')).toBe(816);
    const f = recordPuzzle(fresh(), 'fork', pz('a', 800), { solved: false, clean: true });
    expect(themeRating(f, 'fork')).toBe(784);
    expect(f.puzzles.failed).toEqual(['a']);
  });
  test('nápověda → rating beze změny, vyřešená', () => {
    const s = recordPuzzle(fresh(), 'fork', pz('a', 800), { solved: true, clean: false });
    expect(themeRating(s, 'fork')).toBe(800);
    expect(s.puzzles.solved).toEqual(['a']);
  });
  test('ukázané řešení bez tahu → rating beze změny, mezi nevyřešené', () => {
    const s = recordPuzzle(fresh(), 'fork', pz('a', 800), { solved: false, clean: false });
    expect(themeRating(s, 'fork')).toBe(800);
    expect(s.puzzles.failed).toEqual(['a']);
  });
  test('vyřešení dřív nevyřešené ji vyřadí z failed, bez duplicit', () => {
    let s = recordPuzzle(fresh(), 'fork', pz('a', 800), { solved: false, clean: true });
    s = recordPuzzle(s, 'fork', pz('a', 800), { solved: false, clean: true });
    expect(s.puzzles.failed).toEqual(['a']);
    s = recordPuzzle(s, 'fork', pz('a', 800), { solved: true, clean: true });
    expect(s.puzzles.failed).toEqual([]);
    expect(s.puzzles.solved).toEqual(['a']);
  });
  test('nemění původní stav', () => {
    const s = fresh();
    recordPuzzle(s, 'fork', pz('a', 800), { solved: true, clean: true });
    expect(s.puzzles.solved).toEqual([]);
  });
});

describe('nextPuzzle', () => {
  const pool = [pz('a', 600), pz('b', 790), pz('c', 830), pz('d', 1200)];
  test('neviděná nejblíž ratingu', () => {
    expect(nextPuzzle(pool, fresh(), 'fork').id).toBe('b');
  });
  test('viděné přeskočí', () => {
    const s = recordPuzzle(fresh(), 'fork', pz('b', 790), { solved: true, clean: false });
    expect(nextPuzzle(pool, s, 'fork').id).toBe('c');
  });
  test('vše viděné → nejbližší nevyřešená', () => {
    let s = fresh();
    s = recordPuzzle(s, 'fork', pz('a', 600), { solved: false, clean: false });
    s = recordPuzzle(s, 'fork', pz('d', 1200), { solved: false, clean: false });
    for (const id of ['b', 'c']) s = recordPuzzle(s, 'fork', pz(id, 800), { solved: true, clean: false });
    expect(nextPuzzle(pool, s, 'fork').id).toBe('a');
  });
  test('vše vyřešené nebo prázdné → null', () => {
    expect(nextPuzzle([], fresh(), 'fork')).toBeNull();
    let s = fresh();
    for (const p of pool) s = recordPuzzle(s, 'fork', p, { solved: true, clean: false });
    expect(nextPuzzle(pool, s, 'fork')).toBeNull();
  });
});
