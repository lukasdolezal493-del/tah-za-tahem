import { expect, test } from 'vitest';
import { parseInfo, parseBestMove } from '../src/engine/uci.js';

test('parseInfo: cp a varianta', () => {
  expect(parseInfo('info depth 12 seldepth 18 multipv 1 score cp 34 nodes 1 pv e2e4 e7e5 g1f3')).toEqual({
    depth: 12, multipv: 1, score: { cp: 34 }, pv: ['e2e4', 'e7e5', 'g1f3'],
  });
});
test('parseInfo: mat', () => {
  expect(parseInfo('info depth 9 score mate -2 pv h7h8').score).toEqual({ mate: -2 });
});
test('parseInfo: bez skóre → null', () => {
  expect(parseInfo('info string NNUE evaluation using nn.bin')).toBeNull();
});
test('parseInfo: lowerbound/upperbound se ignoruje', () => {
  expect(parseInfo('info depth 10 score cp 20 upperbound nodes 5 pv e2e4')).toBeNull();
});
test('parseBestMove', () => {
  expect(parseBestMove('bestmove e2e4 ponder e7e5')).toBe('e2e4');
  expect(parseBestMove('bestmove (none)')).toBeNull();
  expect(parseBestMove('info depth 1')).toBeUndefined();
});
