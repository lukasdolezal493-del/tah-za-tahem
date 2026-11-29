import { expect, test } from 'vitest';
import { parseGamePgn } from '../src/games/pgn.js';

const PGN = `[Event "Live Chess"]
[Site "Chess.com"]
[White "hrac1"]
[Black "hrac2"]
[Result "1-0"]
[TimeControl "600"]

1. e4 {[%clk 0:09:58.1]} 1... e5 {[%clk 0:09:57.0]} 2. Nf3 {[%clk 0:09:50.2]} 2... Nc6 {[%clk 0:09:49.9]} 3. d4 {[%clk 0:09:40.0]} 3... exd4 4. Nxd4 1-0`;

test('přečte partii z chess.com i s časy v komentářích', () => {
  const g = parseGamePgn(PGN);
  expect(g.sanEn).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4']);
  expect(g.uci.slice(0, 3)).toEqual(['e2e4', 'e7e5', 'g1f3']);
  expect(g.fens).toHaveLength(8);
  expect(g.fens[0]).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  expect(g.headers.White).toBe('hrac1');
});

test('prázdný nebo nesmyslný zápis = česká chyba', () => {
  expect(() => parseGamePgn('')).toThrow(/nedá přečíst/);
  expect(() => parseGamePgn('1. e4 e5 2. Kxe8')).toThrow(/nedá přečíst/);
  expect(() => parseGamePgn('ahoj')).toThrow(/nedá přečíst/);
});

test('rošáda a proměna dávají správné UCI', () => {
  const g = parseGamePgn('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O');
  expect(g.uci.at(-1)).toBe('e1g1');
  const p = parseGamePgn('[SetUp "1"]\n[FEN "8/P7/8/8/8/8/8/k6K w - - 0 1"]\n\n1. a8=Q *');
  expect(p.uci).toEqual(['a7a8q']);
  expect(p.fens[0]).toBe('8/P7/8/8/8/8/8/k6K w - - 0 1');
});
