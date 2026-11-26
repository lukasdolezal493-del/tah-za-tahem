import { beforeEach, expect, test, vi } from 'vitest';

// Falešná šachovnice: zachytí onMove, aby test mohl „táhnout".
const boardHooks = {};
vi.mock('../src/ui/board.js', () => ({
  createBoard: (_el, hooks) => {
    Object.assign(boardHooks, hooks);
    return { setPosition() {}, flip() {}, showArrow() {}, clearArrows() {} };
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
