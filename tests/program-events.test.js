import { beforeEach, describe, expect, test, vi } from 'vitest';

const boardHooks = {};
vi.mock('../src/ui/board.js', () => ({
  createBoard: (_el, hooks) => {
    Object.assign(boardHooks, hooks);
    return { setPosition() {}, setOrientation() {}, flip() {}, clearArrows() {}, showArrow() {}, markSquare() {}, clearMarks() {} };
  },
}));

const { recordEvent, loadToday } = await import('../src/program/events.js');
const { nextFailed } = await import('../src/puzzles/progress.js');
const { mountPuzzles } = await import('../src/ui/puzzles-view.js');
const { clearThemeCache } = await import('../src/puzzles/loader.js');
const { mountDrill } = await import('../src/ui/drill-view.js');
const { CHOICE_KEY } = await import('../src/repertoire/choice.js');

const KEY = 'tzt-program-v1';
const mem = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const read = (s) => JSON.parse(s.getItem(KEY));
const DATE = new Date(2026, 10, 30, 12);
const flush = () => new Promise((r) => setTimeout(r, 5));
// mateIn1: bílý, jediný tah řešení
const P = (id, rating = 800) => ({ id, fen: '7k/6pp/8/8/8/8/8/RR4K1 w - - 0 1', moves: ['a1a8'], rating, first: 'h7h6' });
const okFetch = (pool) => async () => ({ ok: true, json: async () => pool });

beforeEach(() => { clearThemeCache(); });

describe('events', () => {
  test('loadToday založí den a zachová úlohy z etapy 1', () => {
    const s = mem({ [KEY]: JSON.stringify({ puzzles: { ratings: { fork: 900 }, solved: ['a'], failed: [] } }) });
    const st = loadToday({ storage: s, date: DATE });
    expect(st.day.date).toBe('2026-11-30');
    expect(read(s).puzzles.ratings.fork).toBe(900);
    expect(read(s).day.date).toBe('2026-11-30');
  });
  test('recordEvent uloží pokrok', () => {
    const s = mem();
    recordEvent({ type: 'drill-line' }, { storage: s, date: DATE, now: 5 });
    expect(read(s).day.drillLines).toBe(1);
  });
  test('bez vybraného repertoáru je Zahájení nahrazeno', () => {
    const empty = { 'bile-e5': [], 'bile-c5': [], 'bile-e6': [], 'bile-c6': [], 'bile-d5': [], 'bile-d4': [], 'cerne-e4': [], 'cerne-d4': [] };
    const s = mem({ [CHOICE_KEY]: JSON.stringify(empty) });
    expect(loadToday({ storage: s, date: DATE }).day.tasks.zahajeni).toBe('nahrada');
    expect(loadToday({ storage: mem(), date: DATE }).day.tasks.zahajeni).toBe('zahajeni');
  });
});

describe('nextFailed', () => {
  test('nejbližší nevyřešená z tématu, jinak null', () => {
    const st = { puzzles: { ratings: {}, solved: [], failed: ['b', 'c'] } };
    expect(nextFailed([P('a', 800), P('b', 1200), P('c', 850)], st, 'fork').id).toBe('c');
    expect(nextFailed([P('a')], st, 'fork')).toBeNull();
  });
});

describe('úlohy hlásí pokrok dne', () => {
  test('úloha v tématu dne → čítač dne + body za první vyřešení', async () => {
    const s = mem();
    const theme = loadToday({ storage: s }).day.theme;
    const el = document.createElement('div');
    mountPuzzles(el, { theme, storage: s, fetchFn: okFetch([P('x')]), delay: 0 });
    await flush();
    boardHooks.onMove('a1a8');
    expect(read(s).day.puzzles).toBe(1);
    expect(read(s).xp).toBe(10);
    expect(el.textContent).toContain('Vyřešeno! Rating +');
    expect(el.textContent).toContain('⭐ +10 bodů');
  });
  test('režim dne: první úloha = dřív nevyřešená', async () => {
    const s = mem();
    const theme = loadToday({ storage: s }).day.theme;
    const st = read(s);
    st.puzzles = { ratings: {}, solved: [], failed: ['old'] };
    s.setItem(KEY, JSON.stringify(st));
    const el = document.createElement('div');
    mountPuzzles(el, { theme, storage: s, fetchFn: okFetch([P('new', 800), P('old', 1300)]), delay: 0, day: true });
    await flush();
    expect(el.textContent).toContain('úloha 1300');
  });
});

describe('dril hlásí dohranou linii', () => {
  test('po konci linie +1 linie dne', async () => {
    localStorage.clear();
    vi.useFakeTimers();
    const lesson = { id: 'tst', title: 'Test', color: 'w', group: 'bile', lines: [{ id: 'a', type: 'hlavni', name: 'A', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5', comments: {} }] };
    const el = document.createElement('div');
    mountDrill(el, lesson, {});
    for (const m of ['e2e4', 'g1f3', 'f1c4']) {
      boardHooks.onMove(m);
      vi.advanceTimersByTime(600);
    }
    vi.useRealTimers();
    expect(JSON.parse(localStorage.getItem(KEY)).day.drillLines).toBe(1);
  });
});

describe('úlohy dne po půlnoci', () => {
  test('téma už není téma dne → hláška o novém dni (Important 3)', async () => {
    const s = mem();
    const theme = loadToday({ storage: s }).day.theme;
    const other = theme === 'mateIn1' ? 'hangingPiece' : 'mateIn1';
    const el = document.createElement('div');
    mountPuzzles(el, { theme: other, storage: s, fetchFn: okFetch([P('x')]), delay: 0, day: true });
    await flush();
    expect(el.textContent).toContain('Začal nový den');
    expect(el.querySelector('a[href="#dnes"]')).toBeTruthy();
  });
});
