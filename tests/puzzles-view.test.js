import { beforeEach, describe, expect, test, vi } from 'vitest';

const boardHooks = {};
const calls = { arrows: [], marks: [], boards: 0, orient: [] };
vi.mock('../src/ui/board.js', () => ({
  createBoard: (_el, hooks) => {
    calls.boards += 1;
    Object.assign(boardHooks, hooks);
    return {
      setPosition() {}, setOrientation(c) { boardHooks.orientation = c; calls.orient.push(c); }, flip() {}, clearArrows() {},
      showArrow(uci) { calls.arrows.push(uci); },
      markSquare(sq) { calls.marks.push(sq); }, clearMarks() {},
    };
  },
}));

const { renderThemeList, mountPuzzles } = await import('../src/ui/puzzles-view.js');
const { loadTheme, clearThemeCache } = await import('../src/puzzles/loader.js');
const { loadProgram } = await import('../src/puzzles/progress.js');
const { THEMES } = await import('../src/puzzles/themes.js');

const flush = () => new Promise((r) => setTimeout(r, 5));
const KEY = 'tzt-program-v1';
const mem = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
// bílý: 1. Dxe8+?? ne — dvoutahová úloha s proměnou: e8=D, soupeř Kh6, Dh8+
const P2 = { id: 'pr', fen: '8/4P1k1/8/8/8/8/8/K7 w - - 0 1', moves: ['e7e8q', 'g7h6', 'e8h8'], rating: 800, first: 'g8g7' };
const PB = { id: 'bl', fen: 'r5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', moves: ['a8a1'], rating: 900, first: 'g2g3' };
const okFetch = (pool) => vi.fn(async () => ({ ok: true, json: async () => pool }));

let el;
beforeEach(() => {
  clearThemeCache();
  calls.arrows = []; calls.marks = []; calls.boards = 0; calls.orient = [];
  el = document.createElement('div');
});

describe('renderThemeList', () => {
  test('14 témat s ratingem a zdroj', () => {
    const s = loadProgram(mem());
    s.puzzles.ratings.fork = 912;
    const html = renderThemeList(s);
    for (const t of THEMES) expect(html).toContain(t.title);
    expect(html).toContain('href="#ulohy/fork"');
    expect(html).toContain('912');
    expect(html).toContain('Úlohy: lichess.org (CC0)');
  });
});

describe('loadTheme', () => {
  test('URL a cache v paměti', async () => {
    const f = okFetch([P2]);
    expect(await loadTheme('fork', f)).toEqual([P2]);
    await loadTheme('fork', f);
    expect(f).toHaveBeenCalledTimes(1);
    expect(f.mock.calls[0][0]).toMatch(/puzzles\/fork\.json$/);
  });
  test('404 → chyba', async () => {
    await expect(loadTheme('pin', async () => ({ ok: false, status: 404 }))).rejects.toThrow();
  });
});

describe('mountPuzzles', () => {
  test('průchod úlohou: správně → odpověď → vyřešeno', async () => {
    const storage = mem();
    mountPuzzles(el, { theme: 'fork', storage, fetchFn: okFetch([P2]), delay: 0 });
    await flush();
    expect(calls.arrows).toContain('g8g7'); // první tah soupeře šipkou
    expect(boardHooks.orientation).toBe('w');
    expect(boardHooks.canMove()).toBe(true);
    // pořadí na mobilu: šachovnice → zpráva → tlačítka
    const html = el.innerHTML;
    expect(html.indexOf('puzzle-board')).toBeLessThan(html.indexOf('puzzle-msg'));
    expect(html.indexOf('puzzle-msg')).toBeLessThan(html.indexOf('puzzle-actions'));
    boardHooks.onMove('e7e8q');
    expect(el.textContent).toContain('Správně!');
    await flush();
    expect(calls.arrows).toContain('g7h6');
    boardHooks.onMove('e8h8');
    expect(el.textContent).toContain('Vyřešeno! Rating +');
    expect(el.querySelector('[data-action="puzzle-next"]')).toBeTruthy();
    expect(boardHooks.canMove()).toBe(false);
    expect(JSON.parse(storage.getItem(KEY)).puzzles.solved).toEqual(['pr']);
    expect(el.textContent).toContain('Úlohy: lichess.org (CC0)');
  });
  test('černý na tahu → otočená šachovnice', async () => {
    mountPuzzles(el, { theme: 'fork', storage: mem(), fetchFn: okFetch([PB]), delay: 0 });
    await flush();
    expect(boardHooks.orientation).toBe('b');
    expect(el.textContent).toContain('černými');
  });
  test('špatný tah → hláška, Ukázat řešení', async () => {
    const storage = mem();
    mountPuzzles(el, { theme: 'fork', storage, fetchFn: okFetch([P2]), delay: 0 });
    await flush();
    boardHooks.onMove('a1b1');
    expect(el.textContent).toContain('Tohle není ono.');
    expect(boardHooks.canMove()).toBe(false);
    expect(JSON.parse(storage.getItem(KEY)).puzzles.failed).toEqual(['pr']);
    el.querySelector('[data-action="puzzle-solution"]').click();
    await flush(); await flush();
    expect(el.textContent).toContain('Řešení: e8=D (pěšec na e8, proměna v dámu)');
    expect(calls.arrows).toContain('e7e8q');
  });
  test('nápověda zvýrazní pole, rating se nezmění', async () => {
    const storage = mem();
    mountPuzzles(el, { theme: 'fork', storage, fetchFn: okFetch([P2]), delay: 0 });
    await new Promise((r) => setTimeout(r, 450)); // ochrana proti dvojkliku
    el.querySelector('[data-action="puzzle-hint"]').click();
    expect(calls.marks).toContain('e7');
    boardHooks.onMove('e7e8q'); await flush(); boardHooks.onMove('e8h8');
    expect(el.textContent).toContain('s nápovědou');
    expect(JSON.parse(storage.getItem(KEY)).puzzles.ratings.fork).toBeUndefined();
  });
  test('chyba načtení → hláška a Zkusit znovu', async () => {
    const fetchFn = vi.fn(async () => { throw new Error('offline'); });
    mountPuzzles(el, { theme: 'fork', storage: mem(), fetchFn, delay: 0 });
    await flush();
    expect(el.textContent).toContain('Úlohy se nepodařilo načíst. Zkus to znovu s internetem.');
    fetchFn.mockImplementation(async () => ({ ok: true, json: async () => [P2] }));
    el.querySelector('[data-action="puzzle-retry"]').click();
    await flush();
    expect(el.textContent).toContain('Jsi na tahu');
  });
  test('vše vyřešené → hláška', async () => {
    const storage = mem();
    storage.setItem(KEY, JSON.stringify({ puzzles: { solved: ['pr'] } }));
    mountPuzzles(el, { theme: 'fork', storage, fetchFn: okFetch([P2]), delay: 0 });
    await flush();
    expect(el.textContent).toContain('všechny úlohy');
  });
  test('neznámé téma → seznam', () => {
    mountPuzzles(el, { theme: null, storage: mem(), fetchFn: okFetch([]) });
    expect(el.textContent).toContain('Vidlička');
  });
});

describe('závody a opakované úlohy', () => {
  test('přepnutí tématu před načtením → stará úloha nepřepíše novou', async () => {
    let resolve;
    const slow = () => new Promise((r) => { resolve = r; });
    const stop = mountPuzzles(el, { theme: 'fork', storage: mem(), fetchFn: slow, delay: 0 });
    await flush(); // načítání vidličky běží
    stop();
    mountPuzzles(el, { theme: 'pin', storage: mem(), fetchFn: okFetch([PB]), delay: 0 });
    await flush();
    expect(boardHooks.orientation).toBe('b');
    resolve({ ok: true, json: async () => [P2] });
    await flush(); await flush();
    expect(boardHooks.orientation).toBe('b');
    expect(calls.boards).toBe(1);
  });
  test('jedna šachovnice pro všechny úlohy, otočení se mění', async () => {
    mountPuzzles(el, { theme: 'fork', storage: mem(), fetchFn: okFetch([P2, PB]), delay: 0 });
    await flush();
    boardHooks.onMove('a1b1'); // špatně → další
    el.querySelector('[data-action="puzzle-next"]').click();
    await flush();
    expect(calls.boards).toBe(1);
    expect(boardHooks.orientation).toBe('b');
  });
  test('dvojklik na Další úloha nezapne nápovědu', async () => {
    mountPuzzles(el, { theme: 'fork', storage: mem(), fetchFn: okFetch([P2, PB]), delay: 0 });
    await flush();
    boardHooks.onMove('a1b1');
    el.querySelector('[data-action="puzzle-next"]').click();
    await flush();
    el.querySelector('[data-action="puzzle-hint"]').click();
    expect(calls.marks).toEqual([]);
  });
});
