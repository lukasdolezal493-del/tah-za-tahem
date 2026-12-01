import { describe, expect, test } from 'vitest';
import { chooseMove, botMove, LEVELS } from '../src/battle/bot.js';

const seq = (...xs) => { let i = 0; return () => xs[i++ % xs.length]; };
const CANDS = [
  { uci: 'e2e4', score: { cp: 40 } },
  { uci: 'd2d4', score: { cp: 30 } },
  { uci: 'g2g4', score: { cp: -300 } },
];
const lv = (id) => LEVELS.find((l) => l.id === id);

describe('výběr tahu počítače', () => {
  test('pět úrovní se jmény a rostoucím ELO', () => {
    expect(LEVELS.map((l) => l.name)).toEqual(['Panoš', 'Zbrojnoš', 'Rytíř', 'Velitel', 'Král']);
    expect(LEVELS.map((l) => l.elo)).toEqual([600, 750, 900, 1200, 1500]);
  });
  test('Král hraje nejlepší tah, i když se náhoda snaží', () => {
    for (const r of [0, 0.3, 0.6, 0.99]) expect(chooseMove(CANDS, lv(5), () => r)).not.toBe('g2g4');
  });
  test('Panoš občas udělá „lidskou“ chybu — ale jen z kandidátů', () => {
    // první náhoda < blunder → chyba, druhá vybere poslední kandidát
    expect(chooseMove(CANDS, lv(1), seq(0, 0.99))).toBe('g2g4');
    for (const r of [0, 0.2, 0.5, 0.8, 0.99]) expect(CANDS.map((c) => c.uci)).toContain(chooseMove(CANDS, lv(1), () => r));
  });
  test('bez chyby vybírá podle síly tahu', () => {
    // náhoda nad hranicí chyby → vážený výběr; nejmenší náhoda = nejlepší tah
    expect(chooseMove(CANDS, lv(3), seq(0.99, 0))).toBe('e2e4');
  });
  test('mat jedním tahem Rytíř vždycky zahraje', () => {
    const c = [{ uci: 'h5f7', score: { mate: 1 } }, { uci: 'a2a3', score: { cp: 0 } }];
    for (const r of [0, 0.5, 0.99]) expect(chooseMove(c, lv(3), () => r)).toBe('h5f7');
  });
  test('jediný kandidát', () => {
    expect(chooseMove([{ uci: 'e1g1', score: { cp: 0 } }], lv(1), () => 0.5)).toBe('e1g1');
  });
  test('botMove se ptá enginu s parametry úrovně', async () => {
    const calls = [];
    const engine = { candidates: async (fen, o) => { calls.push([fen, o]); return CANDS; } };
    const m = await botMove(engine, 'FEN', lv(5), () => 0.5);
    expect(m).toBe('e2e4');
    expect(calls[0][1]).toMatchObject({ multipv: lv(5).multipv, depth: lv(5).depth, movetimeMs: lv(5).movetimeMs });
  });
});
