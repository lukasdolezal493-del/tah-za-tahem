import { describe, expect, test } from 'vitest';
import { toCzechSan, uciLineToCzechSan, formatLine } from '../src/chess/notation.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const AFTER_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';

describe('toCzechSan', () => {
  test.each([
    ['Nf3', 'Jf3'],
    ['Bxc4', 'Sxc4'],
    ['Qh5+', 'Dh5+'],
    ['Rae1', 'Vae1'],
    ['e8=Q#', 'e8=D#'],
    ['O-O', 'O-O'],
    ['exd5', 'exd5'],
    ['Kxb7', 'Kxb7'],
    ['bxa8=N', 'bxa8=J'],
  ])('%s → %s', (san, cz) => {
    expect(toCzechSan(san)).toBe(cz);
  });
});

describe('uciLineToCzechSan', () => {
  test('převede UCI variantu na české tahy', () => {
    expect(uciLineToCzechSan(START, ['e2e4', 'e7e5', 'g1f3'])).toEqual(['e4', 'e5', 'Jf3']);
  });
  test('neplatný tah ukončí seznam', () => {
    expect(uciLineToCzechSan(START, ['e2e4', 'e2e4'])).toEqual(['e4']);
  });
  test('proměna pěšce', () => {
    expect(uciLineToCzechSan('8/P7/8/8/8/8/8/k6K w - - 0 1', ['a7a8q'])).toEqual(['a8=D+']);
  });
});

describe('formatLine', () => {
  test('bílý na tahu', () => {
    expect(formatLine(START, ['e4', 'e5', 'Jf3'])).toBe('1. e4 e5 2. Jf3');
  });
  test('černý na tahu', () => {
    expect(formatLine(AFTER_E4, ['e5', 'Jf3'])).toBe('1… e5 2. Jf3');
  });
});

import { describeSan } from '../src/chess/notation.js';

describe('describeSan — tah slovy', () => {
  test.each([
    ['Je7', 'jezdec na e7'],
    ['exd5', 'pěšec bere na d5'],
    ['Sxg4', 'střelec bere na g4'],
    ['Vae1', 'věž na e1'],
    ['Dh4#', 'dáma na h4 (mat)'],
    ['Kf1', 'král na f1'],
    ['e4', 'pěšec na e4'],
    ['O-O', 'malá rošáda'],
    ['O-O-O+', 'velká rošáda (šach)'],
    ['a8=D+', 'pěšec na a8, proměna v dámu (šach)'],
  ])('%s → %s', (san, txt) => expect(describeSan(san)).toBe(txt));
});
