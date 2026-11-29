import { expect, test } from 'vitest';
import { fetchGames, normalizeGame, openingFromEcoUrl } from '../src/games/chesscom.js';

const raw = (o = {}) => ({
  url: 'https://www.chess.com/game/live/1', uuid: 'u' + (o.end ?? 1), pgn: '1. e4 e5', rules: 'chess', time_class: 'rapid', end_time: o.end ?? 1,
  eco: 'https://www.chess.com/openings/Scotch-Game-Classical-Variation-5.Nxc6-bxc6',
  white: { username: o.w ?? 'Luky', rating: 950, result: o.wr ?? 'win' },
  black: { username: o.b ?? 'soupeř', rating: 990, result: o.br ?? 'resigned' },
  ...o.extra,
});

function fakeFetch(routes) {
  const calls = [];
  const fn = async (url) => {
    calls.push(url);
    if (!(url in routes)) return { ok: false, status: 404, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => routes[url] };
  };
  fn.calls = calls;
  return fn;
}

test('název zahájení z odkazu chess.com', () => {
  expect(openingFromEcoUrl('https://www.chess.com/openings/Scotch-Game-Classical-Variation-5.Nxc6-bxc6')).toBe('Scotch Game Classical Variation');
  expect(openingFromEcoUrl('https://www.chess.com/openings/Kings-Pawn-Opening-1...e5')).toBe('Kings Pawn Opening');
  expect(openingFromEcoUrl(undefined)).toBe('');
});

test('výsledek a barva z pohledu hráče (bez ohledu na velká písmena)', () => {
  expect(normalizeGame(raw(), 'luky')).toMatchObject({ myColor: 'w', result: 'vyhra', opponent: 'soupeř', opponentElo: 990, myElo: 950 });
  expect(normalizeGame(raw({ w: 'x', b: 'LUKY', wr: 'win', br: 'checkmated' }), 'luky')).toMatchObject({ myColor: 'b', result: 'prohra' });
  expect(normalizeGame(raw({ wr: 'repetition', br: 'repetition' }), 'luky').result).toBe('remiza');
  expect(normalizeGame(raw({ wr: 'timeout' }), 'luky').result).toBe('prohra');
  expect(normalizeGame(raw({ extra: { rules: 'chess960' } }), 'luky')).toBeNull();
});

test('stahuje od nejnovějšího měsíce, dokud nemá dost partií', async () => {
  const base = 'https://api.chess.com/pub/player/luky';
  const f = fakeFetch({
    [base + '/games/archives']: { archives: ['m1', 'm2', 'm3'] },
    m3: { games: [raw({ end: 30 }), raw({ end: 31 })] },
    m2: { games: [raw({ end: 20 })] },
    m1: { games: [raw({ end: 10 })] },
  });
  const r = await fetchGames(' Luky ', { fetch: f, min: 3 });
  expect(r.games.map((g) => g.endTime)).toEqual([31, 30, 20]);
  expect(r.next).toBe(2);
  const r2 = await fetchGames('Luky', { fetch: f, from: r.next, min: 3 });
  expect(r2.games.map((g) => g.endTime)).toEqual([10]);
  expect(r2.next).toBeNull();
});

test('chyby jsou česky', async () => {
  await expect(fetchGames('nikdo', { fetch: fakeFetch({}) })).rejects.toThrow(/nevidím/);
  await expect(fetchGames('', { fetch: fakeFetch({}) })).rejects.toThrow(/přezdívku/);
  await expect(fetchGames('x', { fetch: async () => { throw new TypeError('offline'); } })).rejects.toThrow(/online/);
  const f500 = async () => ({ ok: false, status: 500, json: async () => ({}) });
  await expect(fetchGames('x', { fetch: f500 })).rejects.toThrow(/neodpovídá/);
});

test('hráč bez partií = prázdný seznam', async () => {
  const f = fakeFetch({ 'https://api.chess.com/pub/player/novy/games/archives': { archives: [] } });
  expect(await fetchGames('novy', { fetch: f })).toEqual({ games: [], next: null });
});

test('partie bez jediného tahu se do seznamu nedostane', () => {
  expect(normalizeGame(raw({ extra: { pgn: '[Event "Live Chess"]\n[Result "0-1"]\n\n0-1' } }), 'luky')).toBeNull();
  expect(normalizeGame(raw({ extra: { pgn: '[Event "x"]\n\n1. e4 {[%clk 0:09:58]} 0-1' } }), 'luky')).not.toBeNull();
});
