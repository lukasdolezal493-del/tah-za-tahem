import { expect, test } from 'vitest';
import { Chess } from 'chess.js';
import { checkLine } from '../scripts/verify-core.mjs';

const line = { id: 'x', type: 'hlavni', name: 'x', moves: 'e4 e5 Nf3 Nc6' };
const fenAfter = (...san) => { const c = new Chess(); san.forEach((m) => c.move(m)); return c.fen(); };

test('dobrá linie → bez problémů', async () => {
  const evaluate = async () => ({ bestMove: 'xxxx', score: { cp: 20 } });
  expect(await checkLine({ line, learner: 'w', evaluate })).toEqual([]);
});

test('Lukyho tah s velkým poklesem → problém', async () => {
  const bad = fenAfter('e4', 'e5', 'Nf3');
  const evaluate = async (fen) => ({ bestMove: 'xxxx', score: { cp: fen === bad ? -400 : 20 } });
  const p = await checkLine({ line, learner: 'w', evaluate });
  expect(p).toHaveLength(1);
  expect(p[0].ply).toBe(3);
  expect(p[0].san).toBe('Nf3');
});

test('špatný tah soupeře se nehlásí', async () => {
  // po špatném tahu soupeře je bílý trvale lépe (+9)
  const better = new Set([fenAfter('e4', 'e5'), fenAfter('e4', 'e5', 'Nf3'), fenAfter('e4', 'e5', 'Nf3', 'Nc6')]);
  const evaluate = async (fen) => ({ bestMove: 'xxxx', score: { cp: better.has(fen) ? 900 : 20 } });
  expect(await checkLine({ line, learner: 'w', evaluate })).toEqual([]);
});

test('nejlepší tah se nehodnotí', async () => {
  const evaluate = async (fen) => ({ bestMove: fen === new Chess().fen() ? 'e2e4' : 'xxxx', score: { cp: fen === fenAfter('e4') ? -900 : 20 } });
  expect(await checkLine({ line, learner: 'w', evaluate })).toEqual([]);
});
