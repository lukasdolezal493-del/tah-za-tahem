import { expect, test } from 'vitest';
import { coverageReport } from '../scripts/coverage-core.mjs';
import { LESSONS } from '../src/lessons/index.js';

const games = [
  { myColor: 'w', pgn: '1. e4 e5 2. d4 exd4 3. Qxd4 Nc6 *' },
  { myColor: 'b', pgn: '1. e4 e5 2. d4 exd4 3. Qxd4 Nc6 *' },
  { myColor: 'b', pgn: '1. g4 e5 2. Bg2 d5 *' },
];

test('pokrytí: odbočky podle barvy a nejčastější místa odbočení', () => {
  const r = coverageReport(games, LESSONS);
  expect(r.total).toBe(3);
  expect(r.byColor.w).toMatchObject({ n: 1, inBook6: 0 });
  expect(r.byColor.b.n).toBe(2);
  expect(r.byColor.b.inBook6).toBe(1); // středová hra podle lekce až do konce partie
  expect(r.topExits[0].key).toContain('2. d4');
});

test('nečitelná partie se přeskočí', () => {
  expect(coverageReport([{ myColor: 'w', pgn: 'nesmysl' }], LESSONS).total).toBe(0);
});
