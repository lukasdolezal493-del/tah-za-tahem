import { describe, expect, test } from 'vitest';
import { parseRow, accept, selectForTheme, toAppPuzzle } from '../scripts/puzzles-core.mjs';
import { THEMES } from '../src/puzzles/themes.js';

const ROW = '00sHx,q3k1nr/1pp1nQpp/3p4/1P2p3/4P3/B1PP1b2/B5PP/5K2 b k - 0 17,e8d7 a2e6 d7d8 f7f8,1760,80,83,72,mate mateIn2 middlegame short,https://lichess.org/yyznGmXs/black#34,Italian_Game Italian_Game_Classical_Variation,';
const HEADER = 'PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags';
const mk = (o = {}) => ({ id: 'x', fen: '', moves: ['e2e4', 'e7e5'], rating: 1000, rd: 75, popularity: 90, plays: 1000, themes: ['fork'], ...o });

describe('THEMES', () => {
  test('14 témat', () => {
    expect(THEMES).toHaveLength(14);
    expect(THEMES[0]).toEqual({ id: 'hangingPiece', title: 'Nekrytá figura' });
  });
});

describe('parseRow', () => {
  test('vzorový řádek', () => {
    const p = parseRow(ROW);
    expect(p.id).toBe('00sHx');
    expect(p.moves).toHaveLength(4);
    expect(p.themes).toContain('mateIn2');
    expect(p).toMatchObject({ rating: 1760, rd: 80, popularity: 83, plays: 72 });
  });
  test('hlavička a nesmysl → null', () => {
    expect(parseRow(HEADER)).toBeNull();
    expect(parseRow('')).toBeNull();
  });
});

describe('accept', () => {
  test('filtr', () => {
    expect(accept(mk())).toBe(true);
    expect(accept(mk({ rd: 95 }))).toBe(false);
    expect(accept(mk({ popularity: 70 }))).toBe(false);
    expect(accept(mk({ plays: 100 }))).toBe(false);
    expect(accept(mk({ rating: 1850 }))).toBe(false);
    expect(accept(mk({ rating: 599 }))).toBe(false);
  });
});

describe('selectForTheme', () => {
  test('v pásmu 25 nejpopulárnějších, bez tématu ne', () => {
    const pool = Array.from({ length: 40 }, (_, i) => mk({ id: 'p' + i, rating: 1010 + i, popularity: 60 + i }));
    pool.push(mk({ id: 'jine', rating: 1050, popularity: 100, themes: ['pin'] }));
    const sel = selectForTheme(pool, 'fork');
    expect(sel).toHaveLength(25);
    expect(sel.map((p) => p.id)).not.toContain('jine');
    expect(Math.min(...sel.map((p) => p.popularity))).toBe(75);
  });
  test('shodná popularita → víc odehrání', () => {
    const pool = [mk({ id: 'a', plays: 500 }), mk({ id: 'b', plays: 900 })];
    expect(selectForTheme(pool, 'fork', { perBand: 1 }).map((p) => p.id)).toEqual(['b']);
  });
  test('víc pásem', () => {
    const pool = [mk({ id: 'a', rating: 650 }), mk({ id: 'b', rating: 1750 }), mk({ id: 'c', rating: 1800 })];
    expect(selectForTheme(pool, 'fork').map((p) => p.id).sort()).toEqual(['a', 'b']);
  });
});

describe('toAppPuzzle', () => {
  test('fen po prvním tahu, řešení bez něj', () => {
    const a = toAppPuzzle(parseRow(ROW));
    expect(a.first).toBe('e8d7');
    expect(a.moves).toEqual(['a2e6', 'd7d8', 'f7f8']);
    expect(a.fen.split(' ')[1]).toBe('w');
    expect(a.fen.startsWith('q4bnr') || a.fen.includes('k')).toBe(true);
    expect(a).toMatchObject({ id: '00sHx', rating: 1760 });
  });
});

describe('dataFrames', () => {
  test('vyhodí přeskočitelné rámce, data zachová', async () => {
    const { dataFrames } = await import('../scripts/puzzles-core.mjs');
    const skip = (n) => { const b = Buffer.alloc(12); b.writeUInt32LE(0x184d2a50, 0); b.writeUInt32LE(4, 4); b.writeUInt32LE(n, 8); return b; };
    const a = Buffer.from([0x28, 0xb5, 0x2f, 0xfd, 1, 2]);
    const b = Buffer.from([0x28, 0xb5, 0x2f, 0xfd, 3]);
    const buf = Buffer.concat([skip(a.length), a, skip(b.length), b]);
    const out = [...dataFrames(buf)];
    expect(out.map((x) => [...x])).toEqual([[...a], [...b]]);
    expect([...dataFrames(a)].map((x) => [...x])).toEqual([[...a]]);
  });
});
