import { describe, expect, test, vi } from 'vitest';
import { renderToday, mountToday } from '../src/ui/today-view.js';
import { parseHash, renderNav } from '../src/ui/nav.js';
import { loadToday, recordEvent } from '../src/program/events.js';
import { NICK_KEY } from '../src/games/chesscom.js';

const KEY = 'tzt-program-v1';
const mem = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const read = (s) => JSON.parse(s.getItem(KEY));
const flush = () => new Promise((r) => setTimeout(r, 5));
const DATE = new Date(2026, 10, 30, 12);
const TASKS = [
  { id: 'zahajeni', kind: 'zahajeni', label: 'Zahájení: 3 linie z drilu', count: 2, target: 3, done: false },
  { id: 'ulohy', kind: 'ulohy', label: 'Úlohy: Nekrytá figura', count: 6, target: 6, done: true },
  { id: 'partie', kind: 'nahrada', label: '3 úlohy navíc', count: 0, target: 3, done: false },
];

describe('nav', () => {
  test('Dnes je první záložka a výchozí pohled', () => {
    expect(renderNav('dnes').indexOf('href="#dnes"')).toBeLessThan(renderNav('dnes').indexOf('href="#rozbor"'));
    expect(parseHash('').view).toBe('dnes');
    expect(parseHash('#nesmysl').view).toBe('dnes');
    expect(parseHash('#dnes/ulohy')).toEqual({ view: 'dnes', id: 'ulohy' });
  });
});

describe('renderToday', () => {
  test('série, body, úkoly s počty a odkazy', () => {
    const html = renderToday({ streak: { length: 5, freezes: 1, broken: false }, xp: 120, dayXp: 20, stage: { n: 1, title: 'Nic nevisí' }, tasks: TASKS, partieChecking: false });
    expect(html).toContain('5');
    expect(html).toContain('v řadě');
    expect(html).toContain('120');
    expect(html).toContain('2/3');
    expect(html).toContain('6/6');
    expect(html).toContain('href="#dril"');
    expect(html).toContain('href="#dnes/ulohy"');
    expect(html).toContain('3 úlohy navíc');
    expect(html).toContain('Nic nevisí');
    // Do boje = první nesplněný úkol (Zahájení)
    expect(html).toMatch(/class="btn btn-primary[^"]*" href="#dril"[^>]*>Do boje/);
  });
  test('Dnešní výprava a prapor stupně s římským číslem', () => {
    const html = renderToday({ streak: { length: 1, freezes: 0, broken: false }, xp: 0, dayXp: 0, stage: { n: 2, title: 'Vidličky', elo: 1000 }, stageInfo: 'Zkouška za 2 dny', tasks: TASKS, partieChecking: false });
    expect(html).toContain('<h2 class="page-title">Dnešní výprava</h2>');
    expect(html).toMatch(/<a class="stage-banner" href="#cesta"[^>]*>[\s\S]*?<b>II<\/b>[\s\S]*?Vidličky/);
    expect(html).toContain('Zkouška za 2 dny');
  });
  test('přerušená série a plný den', () => {
    const done = TASKS.map((t) => ({ ...t, done: true, count: t.target }));
    const html = renderToday({ streak: { length: 0, freezes: 0, broken: true }, xp: 90, dayXp: 90, stage: { n: 1, title: 'Nic nevisí' }, tasks: done, partieChecking: false });
    expect(html).toContain('Plný den! +30');
    expect(html).toContain('Série se přerušila');
    expect(html).not.toContain('>Do boje');
  });
  test('úkol Partie vede na Partie, při zjišťování bez tlačítka', () => {
    const t = [TASKS[0], TASKS[1], { id: 'partie', kind: 'partie', label: 'Partie: rozbor nové partie', count: 0, target: 1, done: false }];
    expect(renderToday({ streak: { length: 0, freezes: 0, broken: false }, xp: 0, dayXp: 0, stage: { n: 1, title: 'x' }, tasks: t, partieChecking: false })).toContain('href="#partie"');
    const c = renderToday({ streak: { length: 0, freezes: 0, broken: false }, xp: 0, dayXp: 0, stage: { n: 1, title: 'x' }, tasks: t, partieChecking: true });
    expect(c).toContain('Zjišťuji');
  });
});

describe('mountToday', () => {
  test('bez přezdívky → Partie nahrazena', async () => {
    const s = mem();
    const el = document.createElement('div');
    mountToday(el, { storage: s, fetchFn: vi.fn(), date: DATE });
    await flush();
    expect(read(s).day.tasks.partie).toBe('nahrada');
    expect(el.textContent).toContain('3 úlohy navíc');
  });
  test('nová partie na chess.com → úkol Partie', async () => {
    const s = mem({ [NICK_KEY]: 'hrac' });
    const game = { uuid: 'g1', url: 'u', rules: 'chess', pgn: '[White "hrac"]\n\n1. e4 e5 *', white: { username: 'hrac', rating: 900, result: 'win' }, black: { username: 'x', rating: 900, result: 'lose' }, time_class: 'rapid', end_time: 2_000_000_000 };
    const fetchFn = vi.fn(async (url) => ({ ok: true, status: 200, json: async () => (url.endsWith('/archives') ? { archives: ['m1'] } : { games: [game] }) }));
    const el = document.createElement('div');
    mountToday(el, { storage: s, fetchFn, date: DATE });
    expect(el.textContent).toContain('Zjišťuji');
    await flush();
    expect(read(s).day.tasks.partie).toBe('partie');
    expect(el.querySelector('a[href="#partie"]')).toBeTruthy();
  });
  test('síťová chyba → nahrazeno, nespadne', async () => {
    const s = mem({ [NICK_KEY]: 'hrac' });
    const el = document.createElement('div');
    mountToday(el, { storage: s, fetchFn: async () => { throw new Error('offline'); }, date: DATE });
    await flush();
    expect(read(s).day.tasks.partie).toBe('nahrada');
  });
  test('ukazuje skutečný pokrok', async () => {
    const s = mem();
    loadToday({ storage: s, date: DATE });
    recordEvent({ type: 'drill-line' }, { storage: s, date: DATE });
    const el = document.createElement('div');
    mountToday(el, { storage: s, fetchFn: vi.fn(), date: DATE });
    expect(el.textContent).toContain('1/3');
  });
});

describe('opravy z kontroly', () => {
  test('bez předaného storage čte přezdívku z localStorage (Critical 1)', async () => {
    localStorage.clear();
    localStorage.setItem(NICK_KEY, 'hrac');
    const fetchFn = vi.fn(async () => { throw new Error('offline'); });
    mountToday(document.createElement('div'), { fetchFn, date: DATE });
    await flush();
    expect(fetchFn).toHaveBeenCalled();
    localStorage.clear();
  });
  test('kontrola partie doběhne po půlnoci → dnešní pokrok zůstane (Important 2)', async () => {
    const s = mem({ [NICK_KEY]: 'hrac' });
    let fail;
    const fetchFn = () => new Promise((_, rej) => { fail = rej; });
    mountToday(document.createElement('div'), { storage: s, fetchFn, date: DATE });
    await flush();
    const NEXT = new Date(2026, 11, 1, 0, 5);
    recordEvent({ type: 'drill-line' }, { storage: s, date: NEXT });
    fail(new Error('pozdě'));
    await flush();
    expect(read(s).day.date).toBe('2026-12-01');
    expect(read(s).day.drillLines).toBe(1);
  });
});
