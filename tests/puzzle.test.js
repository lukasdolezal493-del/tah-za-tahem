import { describe, expect, test } from 'vitest';
import { startPuzzle, checkMove } from '../src/puzzles/puzzle.js';

const twoMates = { id: 'm1', fen: '7k/6pp/8/8/8/8/8/RR4K1 w - - 0 1', moves: ['a1a8'], rating: 700, first: 'h7h6' };
const promo = { id: 'pr', fen: '8/4P1k1/8/8/8/8/8/K7 w - - 0 1', moves: ['e7e8q', 'g7h6', 'e8h8'], rating: 900, first: 'g8g7' };
const black = { id: 'bl', fen: 'r5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', moves: ['a8a1'], rating: 800, first: 'e1g1' };

describe('startPuzzle', () => {
  test('na tahu černý → otočená šachovnice', () => {
    expect(startPuzzle(black)).toEqual({ fen: black.fen, orientation: 'b', first: 'e1g1' });
  });
  test('na tahu bílý', () => {
    expect(startPuzzle(promo).orientation).toBe('w');
  });
});

describe('checkMove', () => {
  test('správný tah → odpověď soupeře', () => {
    expect(checkMove(promo, 0, 'e7e8q')).toEqual({ result: 'spravne', reply: 'g7h6' });
  });
  test('promoce bez znaku = dáma', () => {
    expect(checkMove(promo, 0, 'e7e8').result).toBe('spravne');
    expect(checkMove(promo, 0, 'e7e8n').result).toBe('spatne');
  });
  test('poslední tah → vyřešeno', () => {
    expect(checkMove(promo, 2, 'e8h8').result).toBe('vyreseno');
  });
  test('špatný tah', () => {
    expect(checkMove(promo, 2, 'e8e1').result).toBe('spatne');
    expect(checkMove(twoMates, 0, 'a1a2').result).toBe('spatne');
  });
  test('mat jedním tahem — každý mat platí', () => {
    expect(checkMove(twoMates, 0, 'a1a8').result).toBe('vyreseno');
    expect(checkMove(twoMates, 0, 'b1b8').result).toBe('vyreseno');
  });
  test('nelegální tah → špatně, nespadne', () => {
    expect(checkMove(twoMates, 0, 'a1h1').result).toBe('spatne');
  });
});
