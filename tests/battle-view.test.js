import { beforeEach, describe, expect, test, vi } from 'vitest';

const boardHooks = {};
vi.mock('../src/ui/board.js', () => ({
  createBoard: (_el, hooks) => {
    Object.assign(boardHooks, hooks);
    boardHooks.orientation = hooks.orientation;
    boardHooks.destroyed = 0;
    return { destroy() { boardHooks.destroyed++; }, setPosition(fen) { boardHooks.fen = fen; }, setOrientation(c) { boardHooks.orientation = c; }, flip() {}, clearArrows() {}, showArrow() {}, markSquare() {}, clearMarks() {} };
  },
}));
const fxCalls = [];
vi.mock('../src/ui/battle-fx.js', () => ({ captureFx: (...a) => fxCalls.push(a) }));

const { mountBattle } = await import('../src/ui/battle-view.js');
const { BATTLE_KEY } = await import('../src/battle/store.js');

const mem = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const slots = (s) => JSON.parse(s.getItem(BATTLE_KEY) ?? '{}');
const flush = async () => { for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0)); };

/** Falešný engine: každý dotaz čeká, dokud ho test nevyřeší tahem. */
function fakeEngine({ fail = false } = {}) {
  const e = {
    asked: [],
    ready: () => (fail ? Promise.reject(new Error('x')) : Promise.resolve()),
    candidates: (fen) => new Promise((resolve) => e.asked.push({ fen, resolve })),
    answer: (uci) => e.asked.shift().resolve([{ uci, score: { cp: 0 } }]),
    terminate: vi.fn(),
  };
  return e;
}
const click = (el, sel) => { const b = el.querySelector(sel); if (!b) throw new Error('není ' + sel); b.click(); };

function startPc(opts = {}) {
  const el = document.createElement('div');
  const storage = opts.storage ?? mem();
  const engine = fakeEngine(opts);
  const onAnalyse = vi.fn();
  const cleanup = mountBattle(el, { storage, createEngine: () => engine, onAnalyse, delay: () => 0, flipDelay: () => 0 });
  return { el, storage, engine, onAnalyse, cleanup };
}

beforeEach(() => { fxCalls.length = 0; });

describe('Bitva', () => {
  test('proti počítači: tah hráče a odpověď počítače se uloží', async () => {
    const t = startPc();
    click(t.el, '[data-level="3"]');
    click(t.el, '[data-color="w"]');
    click(t.el, '[data-action="pc-start"]');
    boardHooks.onMove('e2e4');
    await flush();
    expect(t.el.textContent).toContain('Počítač přemýšlí');
    t.engine.answer('e7e5');
    await flush();
    expect(slots(t.storage).pc.uci).toEqual(['e2e4', 'e7e5']);
    expect(t.el.textContent).toContain('Jsi na tahu');
  });

  test('pozdní tah počítače po vrácení tahu se nezahraje', async () => {
    const t = startPc();
    click(t.el, '[data-action="pc-start"]');
    boardHooks.onMove('e2e4');
    await flush();
    click(t.el, '[data-action="undo"]');
    t.engine.answer('e7e5');
    await flush();
    expect(slots(t.storage).pc.uci).toEqual([]);
  });

  test('uloženo na tahu počítače → po otevření počítač táhne', async () => {
    const storage = mem({ [BATTLE_KEY]: JSON.stringify({ pc: { v: 1, mode: 'pc', myColor: 'w', level: 2, uci: ['e2e4'], result: null } }) });
    const t = startPc({ storage });
    click(t.el, '[data-action="pc-continue"]');
    await flush();
    expect(t.engine.asked).toHaveLength(1);
    t.engine.answer('c7c5');
    await flush();
    expect(slots(storage).pc.uci).toEqual(['e2e4', 'c7c5']);
  });

  test('rozehraná partie: Pokračovat, nebo nová? — Nová smaže jen svůj slot', () => {
    const duo = { v: 1, mode: 'duo', myColor: 'w', level: null, uci: ['d2d4'], result: null };
    const storage = mem({ [BATTLE_KEY]: JSON.stringify({ pc: { v: 1, mode: 'pc', myColor: 'w', level: 2, uci: ['e2e4', 'e7e5'], result: null }, duo }) });
    const t = startPc({ storage });
    expect(t.el.textContent).toContain('Pokračovat, nebo nová?');
    click(t.el, '[data-action="pc-new"]');
    expect(slots(storage).pc).toBeNull();
    expect(slots(storage).duo).toEqual(duo);
    expect(t.el.querySelector('[data-action="pc-start"]')).not.toBeNull();
  });

  test('dva hráči: mat, výsledek a Rozebrat', async () => {
    const t = startPc();
    click(t.el, '[data-action="duo-start"]');
    for (const u of ['e2e4', 'e7e5', 'd1h5', 'b8c6', 'f1c4', 'g8f6', 'h5f7']) boardHooks.onMove(u);
    expect(t.el.textContent).toContain('Mat! Vyhrávají bílé.');
    click(t.el, '[data-action="analyse"]');
    expect(t.onAnalyse).toHaveBeenCalledTimes(1);
    expect(t.onAnalyse.mock.calls[0][0].uci).toHaveLength(7);
    expect(t.engine.asked).toHaveLength(0);
  });

  test('dva hráči: šachovnice se otáčí k hráči na tahu, jde vypnout', async () => {
    const t = startPc();
    click(t.el, '[data-action="duo-start"]');
    boardHooks.onMove('e2e4');
    await flush();
    expect(boardHooks.orientation).toBe('b');
    click(t.el, '[data-action="toggle-flip"]');
    await flush();
    expect(boardHooks.orientation).toBe('w');
    expect(slots(t.storage).settings.flip).toBe(false);
  });

  test('počítač se nespustí → hláška, dva hráči fungují', async () => {
    const t = startPc({ fail: true });
    click(t.el, '[data-action="pc-start"]');
    boardHooks.onMove('e2e4');
    await flush();
    expect(t.el.textContent).toContain('Počítač se nepodařilo spustit');
    click(t.el, '[data-action="leave"]');
    click(t.el, '[data-action="duo-start"]');
    boardHooks.onMove('e2e4');
    expect(slots(t.storage).duo.uci).toEqual(['e2e4']);
  });

  test('braní spustí efekt na poli sebrané figury (i mimochodem)', () => {
    const t = startPc();
    click(t.el, '[data-action="duo-start"]');
    for (const u of ['e2e4', 'a7a6', 'e4e5', 'd7d5', 'e5d6']) boardHooks.onMove(u);
    expect(fxCalls).toHaveLength(1);
    expect(fxCalls[0][1]).toBe('d5');
  });

  test('efekt braní se kreslí v orientaci, která je právě vidět', async () => {
    const t = startPc();
    click(t.el, '[data-action="duo-start"]');
    boardHooks.onMove('e2e4');
    await flush();
    boardHooks.onMove('d7d5');
    await flush();
    boardHooks.onMove('e4d5');
    expect(fxCalls[0][2]).toBe('w');
    await flush();
    expect(boardHooks.orientation).toBe('b');
  });

  test('zavření během přemýšlení počítače → žádný tah', async () => {
    const t = startPc();
    click(t.el, '[data-action="pc-start"]');
    boardHooks.onMove('e2e4');
    await flush();
    t.cleanup();
    t.engine.answer('e7e5');
    await flush();
    expect(slots(t.storage).pc.uci).toEqual(['e2e4']);
    expect(t.engine.terminate).toHaveBeenCalled();
  });

  test('vzdát se ptá na potvrzení', () => {
    const t = startPc();
    click(t.el, '[data-action="pc-start"]');
    click(t.el, '[data-action="resign"]');
    expect(slots(t.storage).pc.result).toBeNull();
    click(t.el, '[data-action="resign-yes"]');
    expect(t.el.textContent).toContain('Vzdal jsi.');
  });
});

describe('Bitva — po kontrole', () => {
  test('selhaný počítač se při dalším pokusu vytvoří znovu', async () => {
    const el = document.createElement('div');
    const engines = [];
    const make = () => {
      const fail = engines.length === 0;
      const e = { failed: fail, ready: () => (fail ? Promise.reject(new Error('x')) : Promise.resolve()), candidates: () => new Promise(() => {}), terminate: vi.fn() };
      engines.push(e);
      return e;
    };
    mountBattle(el, { storage: mem(), createEngine: make, delay: () => 0, flipDelay: () => 0 });
    click(el, '[data-action="pc-start"]');
    boardHooks.onMove('e2e4');
    await flush();
    expect(el.textContent).toContain('Počítač se nepodařilo spustit');
    click(el, '[data-action="leave"]');
    click(el, '[data-action="pc-continue"]');
    await flush();
    expect(engines).toHaveLength(2);
    expect(engines[0].terminate).toHaveBeenCalled();
    expect(el.textContent).toContain('Počítač přemýšlí');
  });

  test('stará šachovnice se uklidí', () => {
    const t = startPc();
    click(t.el, '[data-action="duo-start"]');
    click(t.el, '[data-action="leave"]');
    expect(boardHooks.destroyed).toBe(1);
    click(t.el, '[data-action="duo-continue"]');
    t.cleanup();
    expect(boardHooks.destroyed).toBe(1);
  });

  test('dva hráči: dokud se šachovnice neotočí, nejde táhnout', async () => {
    const t = startPc();
    click(t.el, '[data-action="duo-start"]');
    boardHooks.onMove('e2e4');
    expect(boardHooks.canMove()).toBe(false);
    await flush();
    expect(boardHooks.canMove()).toBe(true);
  });
});
