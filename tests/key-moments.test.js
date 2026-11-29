import { expect, test } from 'vitest';
import { analyseGame, pickKeyMoments } from '../src/games/key-moments.js';
import { parseLine } from '../src/lessons/schema.js';

const fensOf = (n) => parseLine('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6'.split(' ').slice(0, n).join(' ')).fens;

test('vybere největší propady, seřadí je podle tahu a pozná, kdo táhl', () => {
  const fens = fensOf(6);
  // ply1 bílý ok, ply2 černý −300 (hrubá), ply3 bílý vrací −250 (hrubá), ply4 malý, ply5 bílý −120 (chyba)
  const scores = [{ cp: 20 }, { cp: 20 }, { cp: 320 }, { cp: 70 }, { cp: 90 }, { cp: -30 }, { cp: -30 }];
  const k = pickKeyMoments(scores, fens);
  expect(k.map((m) => m.ply)).toEqual([2, 3, 5]);
  expect(k.map((m) => m.mover)).toEqual(['b', 'w', 'w']);
  expect(k[0].grade).toBe('hruba');
  expect(k[2].grade).toBe('chyba');
});

test('maximálně 5 okamžiků, ty nejhorší', () => {
  const fens = fensOf(10);
  const scores = [{ cp: 0 }];
  for (let i = 1; i <= 10; i++) scores.push({ cp: i % 2 ? -400 * i : 400 * i }); // každý tah propad
  const k = pickKeyMoments(scores, fens, { max: 5 });
  expect(k).toHaveLength(5);
  expect(k.map((m) => m.ply)).toEqual([6, 7, 8, 9, 10]);
});

test('vyrovnaná partie = žádné klíčové okamžiky', () => {
  const fens = fensOf(4);
  expect(pickKeyMoments([{ cp: 10 }, { cp: 20 }, { cp: 0 }, { cp: 15 }, { cp: 5 }], fens)).toEqual([]);
});

test('mat ve hře: konečná pozice se nepočítá enginem, propad hráče, který dostal mat', async () => {
  const p = parseLine('f3 e5 g4 Qh4');
  const calls = [];
  const engine = { analyse: async (fen) => { calls.push(fen); return { score: { cp: 0 } }; } };
  const progress = [];
  const scores = await analyseGame(engine, p.fens, { onProgress: (d, t) => progress.push(`${d}/${t}`) });
  expect(calls).toHaveLength(4);
  expect(scores.at(-1)).toEqual({ cp: -10000 });
  expect(progress.at(-1)).toBe('5/5');
  const k = pickKeyMoments(scores, p.fens);
  expect(k).toEqual([]); // matující tah černého není propad černého; propad bílého (2. g4) falešný engine neviděl
});

test('zrušení zastaví rozbor', async () => {
  const signal = { cancelled: false };
  const engine = { analyse: async () => { signal.cancelled = true; return { score: { cp: 0 } }; } };
  await expect(analyseGame(engine, fensOf(4), { signal })).rejects.toThrow('zruseno');
});
