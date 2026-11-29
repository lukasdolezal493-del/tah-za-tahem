import { expect, test } from 'vitest';
import { draftLine } from '../scripts/draft-core.mjs';

test('prodlouží linii do daného tahu hráče a skončí jeho tahem', async () => {
  const seq = { w: ['g1f3', 'f1c4', 'e1g1', 'd2d3'], b: ['b8c6', 'f8c5', 'g8f6', 'd7d6'] };
  const moves = await draftLine({
    prefix: ['e4', 'e5'], color: 'w', untilLearnerMove: 4,
    learnerMove: async () => seq.w.shift(), opponentMove: async () => seq.b.shift(),
  });
  expect(moves).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O']);
});

test('soupeř bez tahu → linie končí posledním tahem hráče', async () => {
  const moves = await draftLine({ prefix: ['e4'], color: 'b', untilLearnerMove: 5, learnerMove: async () => 'e7e5', opponentMove: async () => null });
  expect(moves).toEqual(['e4', 'e5']);
});
