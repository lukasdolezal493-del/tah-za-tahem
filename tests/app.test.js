import { beforeEach, describe, expect, test, vi } from 'vitest';

// Falešná šachovnice: zachytí onMove, aby test mohl „táhnout".
const boardHooks = {};
vi.mock('../src/ui/board.js', () => ({
  createBoard: (_el, hooks) => {
    Object.assign(boardHooks, hooks);
    return { setPosition() {}, flip() {}, setOrientation(c) { if (c === 'b' && boardHooks.failBlack) throw new Error('šachovnice spadla'); boardHooks.orientation = c; }, showArrow() {}, clearArrows() {} };
  },
}));

// Falešný engine: ready a každý rozbor řídí test ručně.
const engineCtl = { readyResolve: null, pending: [] };
vi.mock('../src/engine/engine.js', () => ({
  createStockfishWorker: () => ({}),
  Engine: class {
    ready() { return new Promise((r) => { engineCtl.readyResolve = r; }); }
    analyse(fen) {
      for (const p of engineCtl.pending) if (!p.done) { p.done = true; p.reject(new Error('zruseno')); }
      return new Promise((resolve, reject) => engineCtl.pending.push({ fen, resolve, reject, done: false }));
    }
  },
}));

const { startApp } = await import('../src/ui/app.js');
const flush = () => new Promise((r) => setTimeout(r, 0));

beforeEach(() => {
  localStorage.clear();
  engineCtl.pending = [];
  globalThis.fetch = () => Promise.reject(new Error('offline'));
});

test('tah zrušený novějším rozborem se po návratu na něj znovu rozebere', async () => {
  const root = document.createElement('div');
  startApp(root);
  boardHooks.onMove('e2e4');
  boardHooks.onMove('e7e5');
  root.querySelector('[data-action="back"]').click();
  engineCtl.readyResolve();
  await flush(); await flush();
  // dokonči všechny otevřené rozbory (nejlepší tah = zahraný tah)
  for (let i = 0; i < 5; i++) {
    for (const p of engineCtl.pending) if (!p.done) { p.done = true; p.resolve({ bestMove: 'e2e4', score: { cp: 20 }, pv: ['e2e4'] }); }
    await flush();
  }
  expect(root.querySelector('#panel').textContent).not.toContain('Počítám');
  expect(root.querySelector('#panel').textContent).toContain('e4');
});

test('chyba rozboru zmizí, když se tah později rozebere úspěšně', async () => {
  const root = document.createElement('div');
  startApp(root);
  engineCtl.readyResolve();
  boardHooks.onMove('e2e4');
  await flush();
  engineCtl.pending.find((p) => !p.done).reject(new Error('Engine selhal'));
  engineCtl.pending.forEach((p) => { p.done = true; });
  await flush();
  expect(root.querySelector('#panel').textContent).toContain('nepodařilo rozebrat');
  root.querySelector('[data-action="back"]').click();
  root.querySelector('[data-action="forward"]').click();
  for (let i = 0; i < 5; i++) {
    for (const p of engineCtl.pending) if (!p.done) { p.done = true; p.resolve({ bestMove: 'e2e4', score: { cp: 20 }, pv: ['e2e4'] }); }
    await flush();
  }
  expect(root.querySelector('#panel').textContent).not.toContain('nepodařilo rozebrat');
  expect(root.querySelector('#panel').textContent).toContain('Výborný');
});

import { parseGamePgn } from '../src/games/pgn.js';

const openGame = (root, moves, myColor = 'w') => {
  const app = startApp(root);
  app.loadGame({ ...parseGamePgn(moves), myColor, title: 'Ty (bílé) vs soupeř (990) · Výhra' });
  return app;
};
const resolveAll = async (score = { cp: 0 }) => {
  for (let i = 0; i < 40; i++) {
    for (const p of engineCtl.pending) if (!p.done) { p.done = true; p.resolve({ bestMove: 'a2a3', score, pv: ['a2a3'] }); }
    await flush();
  }
};

test('otevřená partie: otočí šachovnici, ukáže odbočku z lekce a klikací tahy', () => {
  const root = document.createElement('div');
  openGame(root, '1. e4 e5 2. d4 exd4 3. Qxd4 Nc6', 'b');
  expect(boardHooks.orientation).toBe('b');
  const box = root.querySelector('#game');
  expect(box.hidden).toBe(false);
  expect(box.textContent).toContain('Ty (bílé) vs soupeř');
  // za černé je 2. d4 v lekci Proti středové hře
  expect(box.textContent).toContain('Celou partii jsi hrál podle lekce');
  expect(box.querySelector('a[href="#lekce/proti-stredove-hre"]')).not.toBeNull();
  expect(root.querySelectorAll('#moves [data-goto]')).toHaveLength(6);
  root.querySelector('#moves [data-goto="3"]').click();
  expect(root.querySelector('#moves .mv.current').textContent).toBe('d4');
});

test('Luky za bílé hraje 2. Jc3 → „Tady jsi opustil plán“, klik skočí na tah', () => {
  const root = document.createElement('div');
  openGame(root, '1. e4 e5 2. Nc3 Nf6 3. f4 d5');
  const box = root.querySelector('#game');
  expect(box.textContent).toContain('Tady jsi opustil plán');
  expect(box.textContent).toContain('2. Jf3');
  expect(box.querySelector('a[href="#lekce/skotska"]')).not.toBeNull();
  box.querySelector('[data-goto="3"]').click();
  expect(root.querySelector('#moves .mv.current').dataset.goto).toBe('3');
});

test('vlastní tah uprostřed partie → odbočka, „Zpět k partii“ vrátí původní tahy', () => {
  const root = document.createElement('div');
  openGame(root, '1. e4 e5 2. Nf3 Nc6 3. d4 exd4');
  root.querySelector('#moves [data-goto="2"]').click();
  boardHooks.onMove('b1c3');
  expect(root.querySelector('#game').textContent).toContain('Zkoušíš vlastní pokračování');
  expect(root.querySelectorAll('#moves [data-goto]')).toHaveLength(3);
  root.querySelector('[data-action="game-restore"]').click();
  expect(root.querySelectorAll('#moves [data-goto]')).toHaveLength(6);
  expect(root.querySelector('#game').textContent).not.toContain('Zkoušíš');
});

test('stejný tah jako v partii = jen krok vpřed, partie se neusekne', () => {
  const root = document.createElement('div');
  openGame(root, '1. e4 e5 2. Nf3 Nc6');
  boardHooks.onMove('e2e4');
  expect(root.querySelectorAll('#moves [data-goto]')).toHaveLength(4);
  expect(root.querySelector('#game').textContent).not.toContain('Zkoušíš');
});

test('klíčové okamžiky: průběh, výsledek s klikacím tahem', async () => {
  const root = document.createElement('div');
  openGame(root, '1. e4 e5 2. Nf3 Nc6');
  engineCtl.readyResolve();
  root.querySelector('[data-action="scan"]').click();
  await flush();
  expect(root.querySelector('#game').textContent).toContain('Procházím partii');
  engineCtl.readyResolve();
  await resolveAll();
  const box = root.querySelector('#game');
  expect(box.textContent).not.toContain('Procházím');
  expect(box.textContent).toContain('nikdo neudělal hrubou chybu');
});

test('Nová partie zruší partii i box', () => {
  const root = document.createElement('div');
  openGame(root, '1. e4 e5');
  root.querySelector('[data-action="new"]').click();
  expect(root.querySelector('#game').hidden).toBe(true);
  expect(root.querySelector('#moves').textContent).toBe('');
});

test('průběh klíčových okamžiků nepřekresluje tlačítka; Nová partie vrátí bílé dole', async () => {
  const root = document.createElement('div');
  openGame(root, '1. e4 e5 2. Nf3 Nc6', 'b');
  engineCtl.readyResolve();
  root.querySelector('[data-action="scan"]').click();
  await flush();
  engineCtl.readyResolve();
  await flush(); await flush();
  const stop = root.querySelector('[data-action="scan-stop"]');
  const p = engineCtl.pending.find((x) => !x.done);
  p.done = true; p.resolve({ bestMove: 'a2a3', score: { cp: 0 }, pv: [] });
  await flush(); await flush();
  expect(root.querySelector('#scan-progress').textContent).toMatch(/^[1-9]\/5$/);
  expect(root.querySelector('[data-action="scan-stop"]')).toBe(stop); // stejný prvek, nepřekreslený
  stop.click();
  await resolveAll();
  expect(root.querySelector('[data-action="scan"]')).not.toBeNull();
  root.querySelector('[data-action="new"]').click();
  expect(boardHooks.orientation).toBe('w');
});

test('klíčové okamžiky doběhnou → onScanned jen u partie z chess.com (s endTime)', async () => {
  const calls = [];
  const root = document.createElement('div');
  const app = startApp(root, { onScanned: (m) => calls.push(m) });
  app.loadGame({ ...parseGamePgn('1. e4 e5 2. Nf3 Nc6'), myColor: 'w', title: 'x', meta: { id: 'g1', endTime: 100 } });
  engineCtl.readyResolve();
  root.querySelector('[data-action="scan"]').click();
  await flush();
  engineCtl.readyResolve();
  await resolveAll();
  expect(calls).toEqual([{ id: 'g1', endTime: 100 }]);
  app.loadGame({ ...parseGamePgn('1. d4 d5 2. c4 e6'), myColor: 'w', title: 'vložená' });
  root.querySelector('[data-action="scan"]').click();
  await flush();
  await resolveAll();
  expect(calls).toHaveLength(1);
});

describe('rozbor si pamatuje, kde jsi skončil', () => {
  test('partie: po zavření a novém otevření stejné tahy, pozice i název', () => {
    const r1 = document.createElement('div');
    openGame(r1, '1. e4 e5 2. Nf3 Nc6');
    r1.querySelector('[data-action="forward"]').click();
    r1.querySelector('[data-action="forward"]').click();
    r1.querySelector('[data-action="forward"]').click();
    const r2 = document.createElement('div');
    startApp(r2);
    expect(r2.querySelectorAll('#moves [data-goto]')).toHaveLength(4);
    expect(r2.querySelector('#moves .mv.current').dataset.goto).toBe('3');
    expect(r2.querySelector('#game').textContent).toContain('Ty (bílé) vs soupeř');
  });
  test('volná hra se taky obnoví, Nová partie paměť smaže', () => {
    const r1 = document.createElement('div');
    startApp(r1);
    boardHooks.onMove('e2e4');
    boardHooks.onMove('e7e5');
    const r2 = document.createElement('div');
    startApp(r2);
    expect(r2.querySelector('#moves').textContent).toContain('1. e4 e5');
    r2.querySelector('[data-action="new"]').click();
    const r3 = document.createElement('div');
    startApp(r3);
    expect(r3.querySelector('#moves').textContent).toBe('');
  });
  test('po obnově ze zálohy (před reloadem) rozbor uložená data nepřepíše', () => {
    startApp(document.createElement('div'));
    boardHooks.onMove('e2e4');
    localStorage.setItem('tzt-rozbor-v1', 'ZE-ZALOHY');
    window.dispatchEvent(new Event('tzt-obnova'));
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.visibilityState;
    expect(localStorage.getItem('tzt-rozbor-v1')).toBe('ZE-ZALOHY');
  });
  test('poškozená paměť se nikdy nepřepíše bez zálohy', () => {
    localStorage.setItem('tzt-rozbor-v1', '{nesmysl');
    startApp(document.createElement('div'));
    expect(JSON.parse(localStorage.getItem('tzt-rozbor-zaloha')).raw).toBe('{nesmysl');
    const bad = JSON.stringify({ v: 1, startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', uci: ['e2e4', 'e2e5'], idx: 1 });
    localStorage.setItem('tzt-rozbor-v1', bad);
    const r = document.createElement('div');
    startApp(r);
    boardHooks.onMove('d2d4'); // nový tah přepíše paměť — záloha musí zůstat
    expect(JSON.parse(localStorage.getItem('tzt-rozbor-zaloha')).raw).toBe(bad);
  });
  test('když nejde otevřít partie, ukážou se aspoň tahy a rozbory a nic se nesmaže', () => {
    const r1 = document.createElement('div');
    openGame(r1, '1. e4 e5 2. Nf3 Nc6');
    const saved = JSON.parse(localStorage.getItem('tzt-rozbor-v1'));
    saved.game.myColor = 'b';
    saved.reviews[0] = { label: 'best', note: 'uložený rozbor' };
    saved.idx = 2;
    const raw = JSON.stringify(saved);
    localStorage.setItem('tzt-rozbor-v1', raw);
    boardHooks.failBlack = true;
    try {
      const r2 = document.createElement('div');
      expect(() => startApp(r2)).not.toThrow();
      expect(r2.querySelector('#moves').textContent).toContain('1. e4 e5');
      expect(JSON.parse(localStorage.getItem('tzt-rozbor-v1')).uci).toHaveLength(4);
      expect(JSON.parse(localStorage.getItem('tzt-rozbor-zaloha')).raw).toBe(raw);
      expect(JSON.parse(localStorage.getItem('tzt-rozbor-v1')).reviews[0].note).toBe('uložený rozbor');
    } finally {
      boardHooks.failBlack = false;
    }
  });
  test('rozbor tahu, který nejde vykreslit, nesmaže tahy', () => {
    const r1 = document.createElement('div');
    openGame(r1, '1. e4 e5 2. Nf3 Nc6');
    const saved = JSON.parse(localStorage.getItem('tzt-rozbor-v1'));
    saved.reviews = saved.reviews.map((r, i) => (i === 1 ? { label: { a: 1 }, reasons: 5, better: 7, punishLineUci: 3 } : r));
    saved.idx = 2;
    localStorage.setItem('tzt-rozbor-v1', JSON.stringify(saved));
    const r2 = document.createElement('div');
    expect(() => startApp(r2)).not.toThrow();
    expect(r2.querySelectorAll('#moves [data-goto]').length + r2.querySelector('#moves').textContent.length).toBeGreaterThan(0);
  });
  test('poškozená paměť → prázdný rozbor, nespadne', () => {
    localStorage.setItem('tzt-rozbor-v1', '{nesmysl');
    const r = document.createElement('div');
    expect(() => startApp(r)).not.toThrow();
    localStorage.setItem('tzt-rozbor-v1', JSON.stringify({ v: 1, startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', uci: ['e2e4', 'e2e5'] }));
    const r2 = document.createElement('div');
    expect(() => startApp(r2)).not.toThrow();
    expect(r2.querySelector('#moves').textContent).toBe('');
  });
});
