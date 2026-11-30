import { beforeEach, describe, expect, test, vi } from 'vitest';

const boardHooks = {};
vi.mock('../src/ui/board.js', () => ({
  createBoard: (_el, hooks) => {
    Object.assign(boardHooks, hooks);
    return { setPosition() {}, setOrientation(c) { boardHooks.orientation = c; }, flip() {}, clearArrows() {}, showArrow() {}, markSquare() {}, clearMarks() {} };
  },
}));

const { mountExam } = await import('../src/ui/exam-view.js');
const { renderPath, mountPath } = await import('../src/ui/path-view.js');
const { renderToday } = await import('../src/ui/today-view.js');
const { clearThemeCache } = await import('../src/puzzles/loader.js');
const { NICK_KEY } = await import('../src/games/chesscom.js');
const { normalizeProgram, ensureDay } = await import('../src/program/day.js');

const KEY = 'tzt-program-v1';
const DATE = new Date(2026, 10, 30, 12);
const mem = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const read = (s) => JSON.parse(s.getItem(KEY));
const flush = () => new Promise((r) => setTimeout(r, 5));
// mat jedním tahem: Va8#
const P = (id, rating = 900) => ({ id, fen: '7k/6pp/8/8/8/8/8/RR4K1 w - - 0 1', moves: ['a1a8'], rating, first: 'h7h6' });
const POOL = Array.from({ length: 12 }, (_, i) => P('p' + i, 850 + i * 10));
const fetchPools = vi.fn(async () => ({ ok: true, json: async () => POOL }));
const ready = (o = {}) => mem({ [KEY]: JSON.stringify({ startedOn: '2026-11-01', stageDays: 3, ...o }) });

beforeEach(() => { clearThemeCache(); });

describe('zkouška', () => {
  test('10 úloh, 8+ správně → stupeň 2, +200', async () => {
    const s = ready();
    const el = document.createElement('div');
    mountExam(el, { storage: s, fetchFn: fetchPools, delay: 0, date: DATE });
    await flush();
    expect(el.textContent).toContain('úloha 1/10');
    expect(el.querySelector('[data-action="puzzle-hint"]')).toBeNull();
    for (let i = 0; i < 10; i++) {
      boardHooks.onMove(i < 8 ? 'a1a8' : 'a1a2');
      if (i < 9) el.querySelector('[data-action="exam-next"]').click();
      await flush();
    }
    expect(el.textContent).toContain('Stupeň 1 splněn');
    expect(el.textContent).toContain('+200');
    expect(el.textContent).not.toContain('úloha 1/10');
    expect(el.querySelector('#exam-progress').textContent).toContain('Hotovo');
    expect(read(s).stage).toBe(2);
    expect(read(s).examRun).toBeNull();
  });
  test('7/10 → nesplněno, zítra znovu', async () => {
    const s = ready();
    const el = document.createElement('div');
    mountExam(el, { storage: s, fetchFn: fetchPools, delay: 0, date: DATE });
    await flush();
    for (let i = 0; i < 10; i++) {
      boardHooks.onMove(i < 7 ? 'a1a8' : 'a1a2');
      if (i < 9) el.querySelector('[data-action="exam-next"]').click();
      await flush();
    }
    expect(el.textContent).toContain('7/10');
    expect(el.textContent).toContain('zítra');
    expect(read(s).stage).toBe(1);
  });
  test('zavření uprostřed → pokračuje na další úloze (Review 1)', async () => {
    const s = ready();
    const el = document.createElement('div');
    mountExam(el, { storage: s, fetchFn: fetchPools, delay: 0, date: DATE });
    await flush();
    boardHooks.onMove('a1a8');
    el.querySelector('[data-action="exam-next"]').click();
    await flush();
    boardHooks.onMove('a1a8');
    const el2 = document.createElement('div');
    mountExam(el2, { storage: s, fetchFn: fetchPools, delay: 0, date: DATE });
    await flush();
    expect(el2.textContent).toContain('úloha 3/10');
    expect(el2.textContent).toContain('správně 2');
  });
  test('druhý pokus týž den nejde (Review 2)', async () => {
    const s = ready({ examTries: '2026-11-30' });
    const el = document.createElement('div');
    mountExam(el, { storage: s, fetchFn: fetchPools, delay: 0, date: DATE });
    await flush();
    expect(el.textContent).toContain('zítra');
    expect(el.querySelector('a[href="#cesta"]')).toBeTruthy();
  });
  test('chyba načtení úloh → hláška, nespadne', async () => {
    const el = document.createElement('div');
    mountExam(el, { storage: ready(), fetchFn: async () => { throw new Error('offline'); }, delay: 0, date: DATE });
    await flush();
    expect(el.textContent).toContain('nepodařilo načíst');
  });
});

describe('cesta', () => {
  const st = (o) => ensureDay(normalizeProgram({ startedOn: '2026-11-01', ...o }), '2026-11-30');
  test('stupně: hotové, aktuální, zamčené; tlačítko zkoušky', () => {
    const s = st({ stage: 2, stageDays: 3, passed: { 1: '2026-11-20' } });
    const html = renderPath({ state: s, status: { canStart: true, reason: null, daysNeeded: 0, extra: { ok: true, text: '' } }, realElo: 950 });
    expect(html).toContain('Nic nevisí');
    expect(html).toContain('Obrana a koncovky');
    expect(html).toContain('stage-done');
    expect(html).toContain('stage-current');
    expect((html.match(/stage-locked/g) ?? []).length).toBe(5);
    expect(html).toContain('href="#cesta/zkouska"');
    expect(html).toContain('950');
  });
  test('stupně s římským číslem, zamčené řetězem', () => {
    const s = st({ stage: 2, stageDays: 3, passed: { 1: '2026-11-20' } });
    const html = renderPath({ state: s, status: { canStart: false, reason: 'malo-dni', daysNeeded: 2, extra: { ok: true } } });
    expect(html).toContain('<span class="stage-num">I</span>');
    expect(html).toContain('<span class="stage-num">VII</span>');
    expect(html).toMatch(/stage-done"><span class="stage-mark">✓/);
    expect(html.split('<span class="stage-mark">⛓</span>').length - 1).toBe(5);
    expect(html).not.toContain('🔒');
  });
  test('důvody, proč zkouška nejde', () => {
    const s = st({ stage: 1, stageDays: 1 });
    expect(renderPath({ state: s, status: { canStart: false, reason: 'malo-dni', daysNeeded: 2, extra: { ok: true } }, realElo: null })).toContain('ještě 2');
    expect(renderPath({ state: s, status: { canStart: false, reason: 'dnes-uz', daysNeeded: 0, extra: { ok: true } } })).toContain('zítra');
    expect(renderPath({ state: s, status: { canStart: false, reason: 'navic', daysNeeded: 0, extra: { ok: false, text: 'Dril aspoň 2 lekcí' } } })).toContain('Dril aspoň 2 lekcí');
  });
  test('skutečné ELO z chess.com', async () => {
    const s = mem({ [NICK_KEY]: 'hrac' });
    const fetchFn = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ chess_rapid: { last: { rating: 912 } } }) }));
    const el = document.createElement('div');
    mountPath(el, { storage: s, fetchFn, date: DATE });
    await flush();
    expect(fetchFn.mock.calls[0][0]).toMatch(/\/stats$/);
    expect(el.textContent).toContain('912');
  });
});

describe('Dnes: karta stupně', () => {
  test('stupeň, tréninky a odkaz na Cestu', () => {
    const html = renderToday({
      streak: { length: 1, freezes: 0, broken: false }, xp: 0, dayXp: 0, stage: { n: 1, title: 'Nic nevisí', elo: 900 },
      stageInfo: 'Zkouška: za 2 tréninky', tasks: [], partieChecking: false,
    });
    expect(html).toContain('href="#cesta"');
    expect(html).toContain('Zkouška: za 2 tréninky');
  });
});

describe('opravy z kontroly (zkouška)', () => {
  test('rozdělaná zkouška s úlohou, která už neexistuje → pokus se vrátí (Important 1)', async () => {
    const s = ready({ examTries: '2026-11-30', examRun: { date: '2026-11-30', stage: 1, ids: ['zmizela', 'p1'], themes: ['mateIn1', 'hangingPiece'], results: [] } });
    const el = document.createElement('div');
    mountExam(el, { storage: s, fetchFn: fetchPools, delay: 0, date: DATE });
    await flush();
    expect(el.textContent).toContain('začni zkoušku znovu');
    expect(read(s).examRun).toBeNull();
    expect(read(s).examTries).toBeNull();
  });
  test('málo úloh → zkouška nezačne a pokus se nespotřebuje (Minor 3)', async () => {
    const s = ready();
    const few = vi.fn(async () => ({ ok: true, json: async () => [P('a'), P('b')] }));
    const el = document.createElement('div');
    mountExam(el, { storage: s, fetchFn: few, delay: 0, date: DATE });
    await flush();
    expect(el.textContent).toContain('nepodařilo');
    expect(read(s).examTries ?? null).toBeNull();
  });
});
