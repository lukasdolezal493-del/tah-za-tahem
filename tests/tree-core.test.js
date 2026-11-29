import { expect, test } from 'vitest';
import { analyseTree } from '../scripts/tree-core.mjs';
import { createExplorer } from '../scripts/lichess.mjs';
import { parseLine } from '../src/lessons/schema.js';
import { toEpd } from '../src/openings/lookup.js';

// Lekce za bílé: 1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 + past 2… d6 3. d4
const lessonA = { id: 'a', color: 'w', lines: [
  { id: 'h', type: 'hlavni', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6' },
  { id: 'p', type: 'past', moves: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5' },
] };
const lessonB = { id: 'b', color: 'w', lines: [
  { id: 'h', type: 'hlavni', moves: 'e4 e5 Nf3 Nc6 d4 Nxd4 Nxd4 exd4 Qxd4 c5' },
] };

const fenAfter = (moves) => parseLine(moves).fens.at(-1);

/** Falešné statistiky: epd → seznam [san, podíl]. */
function fakeStats(table) {
  const calls = [];
  const fn = async (fen) => {
    calls.push(fen);
    const rows = table[toEpd(fen)] ?? [];
    return { total: 1000, moves: rows.map(([uci, share]) => ({ uci, san: uci, share })) };
  };
  fn.calls = calls;
  return fn;
}

test('najde častou odpověď, která v lekci chybí; vzácnou ne', async () => {
  const stats = fakeStats({
    [toEpd(fenAfter('e4'))]: [['e7e5', 0.6], ['c7c5', 0.2]],
    [toEpd(fenAfter('e4 e5 Nf3'))]: [['b8c6', 0.6], ['d7d6', 0.1], ['g8f6', 0.3], ['f7f6', 0.04]],
  });
  const r = await analyseTree({ lessons: [lessonA], color: 'w', stats, optionKey: 'bile-e5/skotska' });
  const sans = r.missing.map((m) => m.uci);
  expect(sans).toContain('g8f6');
  expect(sans).not.toContain('f7f6'); // 4 % < 5 %
  expect(sans).not.toContain('c7c5'); // první tah soupeře se nehlásí
  expect(sans).not.toContain('b8c6'); // je ve stromu
  const nf6 = r.missing.find((m) => m.uci === 'g8f6');
  expect(nf6).toMatchObject({ owner: 'a', share: 0.3, pathShare: 1 });
  expect(r.stats[toEpd(fenAfter('e4 e5 Nf3'))].moves.g8f6).toBe(0.3);
});

test('nejvýš 4 nové větve na pozici, ty nejčastější', async () => {
  const stats = fakeStats({
    [toEpd(fenAfter('e4 e5 Nf3'))]: [['b8c6', 0.3], ['g8f6', 0.15], ['d7d6', 0.1], ['f7f6', 0.1], ['d7d5', 0.09], ['b8a6', 0.08], ['h7h6', 0.06]],
  });
  const r = await analyseTree({ lessons: [lessonA], color: 'w', stats, optionKey: 'x' });
  const at = r.missing.filter((m) => m.fen === fenAfter('e4 e5 Nf3')).map((m) => m.uci);
  expect(at).toEqual(['g8f6', 'f7f6', 'd7d5', 'b8a6']); // d7d6 je ve stromu (past), h7h6 je pátý
});

test('pozice, kam vede < 2 % partií, se neprochází; větve se hledají i ve větvích', async () => {
  const stats = fakeStats({
    [toEpd(fenAfter('e4 e5 Nf3'))]: [['b8c6', 0.9], ['d7d6', 0.01]],
    [toEpd(fenAfter('e4 e5 Nf3 Nc6 d4'))]: [['e5d4', 0.7], ['c6d4', 0.2], ['d7d6', 0.1]],
    [toEpd(fenAfter('e4 e5 Nf3 d6 d4'))]: [['c8g4', 0.5], ['e5d4', 0.5]],
  });
  const r = await analyseTree({ lessons: [lessonA, lessonB], color: 'w', stats, optionKey: 'bile-e5/skotska' });
  expect(r.missing.find((m) => m.uci === 'd7d6' && m.fen === fenAfter('e4 e5 Nf3 Nc6 d4'))).toMatchObject({ pathShare: 0.9 });
  // větev 2… d6 má cestu 1 % → její pozice se ani nedotazuje
  expect(stats.calls.map(toEpd)).not.toContain(toEpd(fenAfter('e4 e5 Nf3 d6 d4')));
});

test('pozice sdílená dvěma lekcemi patří možnosti', async () => {
  const stats = fakeStats({
    [toEpd(fenAfter('e4 e5 Nf3'))]: [['b8c6', 0.9]],
    [toEpd(fenAfter('e4 e5 Nf3 Nc6 d4'))]: [['e5d4', 0.5], ['c6d4', 0.2], ['f8b4', 0.2]],
  });
  const r = await analyseTree({ lessons: [lessonA, lessonB], color: 'w', stats, optionKey: 'bile-e5/skotska' });
  expect(r.missing.find((m) => m.uci === 'f8b4').owner).toBe('option:bile-e5/skotska');
  expect(r.linesPerLesson).toEqual({ a: 2, b: 1 });
});

test('po 6. tahu hráče se už větve nehledají', async () => {
  const long = { id: 'l', color: 'w', lines: [{ id: 'h', type: 'hlavni', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6' }] };
  // soupeř hraje vždy tah z lekce (podíl 1)
  const p = parseLine(long.lines[0].moves);
  const table = {};
  p.uci.forEach((u, i) => { table[toEpd(p.fens[i])] = [[u, 1]]; });
  const stats = fakeStats(table);
  await analyseTree({ lessons: [long], color: 'w', stats, optionKey: 'x' });
  // odpověď na 6. tah bílého (6. e5) se ještě zjišťuje, na 7. tah (7. De2) už ne
  expect(stats.calls.map(toEpd)).toContain(toEpd(fenAfter('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5')));
  expect(stats.calls.map(toEpd)).not.toContain(toEpd(fenAfter('e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2')));
});

// --- lichess ---
const okBody = { white: 50, draws: 10, black: 40, moves: [{ uci: 'e7e5', san: 'e5', white: 30, draws: 5, black: 25 }, { uci: 'c7c5', san: 'c5', white: 20, draws: 5, black: 15 }] };
const res = (status, body = okBody) => ({ ok: status === 200, status, json: async () => body });
const fs = (token) => ({ exists: () => token !== null, read: () => token });

test('explorer: podíly tahů, cache, token jen v hlavičce', async () => {
  const seen = [];
  const ex = createExplorer({ token: fs('lip_TAJNE'), fetch: async (url, opts) => { seen.push({ url, opts }); return res(200); }, sleep: async () => {} });
  const s = await ex.stats(fenAfter('e4'));
  expect(s.total).toBe(100);
  expect(s.moves[0]).toEqual({ uci: 'e7e5', san: 'e5', share: 0.6 });
  await ex.stats(fenAfter('e4'));
  expect(seen).toHaveLength(1);
  expect(seen[0].url).not.toContain('lip_');
  expect(seen[0].opts.headers.Authorization).toBe('Bearer lip_TAJNE');
  expect(seen[0].url).toContain('ratings=1000,1200,1400,1600');
  expect(seen[0].url).toContain('speeds=rapid,blitz');
});

test('explorer: chybějící token, 401 a 429 česky, bez úniku tokenu', async () => {
  await expect(createExplorer({ token: fs(null), fetch: async () => res(200) }).stats('x')).rejects.toThrow(/Chybí token/);
  const e401 = createExplorer({ token: fs('lip_TAJNE'), fetch: async () => res(401) });
  await expect(e401.stats(fenAfter('e4'))).rejects.toThrow(/token odmítl/);
  await e401.stats(fenAfter('e4')).catch((e) => expect(e.message).not.toContain('lip_'));
  const waits = [];
  let n = 0;
  const e429 = createExplorer({ token: fs('lip_X'), fetch: async () => res(++n <= 2 ? 429 : 200), sleep: async (ms) => { waits.push(ms); } });
  expect((await e429.stats(fenAfter('e4'))).total).toBe(100);
  expect(waits.filter((w) => w === 60000)).toHaveLength(2);
  let m = 0;
  const always429 = createExplorer({ token: fs('lip_X'), fetch: async () => { m++; return res(429); }, sleep: async () => {} });
  await expect(always429.stats(fenAfter('e4'))).rejects.toThrow(/příliš mnoho dotazů/);
  expect(m).toBe(4); // 1 + 3 opakování
});

import { normalizeUci } from '../scripts/lichess.mjs';
test('rošáda z lichess (král bere věž) → běžné UCI', () => {
  expect(normalizeUci('e8h8', 'O-O')).toBe('e8g8');
  expect(normalizeUci('e1a1', 'O-O-O')).toBe('e1c1');
  expect(normalizeUci('e1h1', 'Kxh1')).toBe('e1h1');
});
