import { describe, expect, test, vi } from 'vitest';
import { Engine } from '../src/engine/engine.js';

const BLACK_TO_MOVE = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';

/** Falešný worker, který mluví UCI. `respond(cmd, send)` řídí odpovědi na `go`. */
function fakeWorker({ silentReady = false, respond } = {}) {
  const w = {
    sent: [],
    onmessage: null,
    terminate() {},
    postMessage(cmd) {
      w.sent.push(cmd);
      const send = (line) => setTimeout(() => w.onmessage?.({ data: line }), 0);
      if (cmd === 'uci') send('uciok');
      else if (cmd === 'isready' && !silentReady) send('readyok');
      else if (cmd.startsWith('go')) respond?.(cmd, send, w);
      else if (cmd === 'stop') w.onStop?.(send);
    },
  };
  return w;
}

describe('Engine', () => {
  test('skóre se převede na pohled bílého', async () => {
    const w = fakeWorker({
      respond: (_, send) => {
        send('info depth 10 multipv 1 score cp 50 pv e7e5 g1f3');
        send('bestmove e7e5');
      },
    });
    const e = new Engine(() => w);
    await e.ready();
    const r = await e.analyse(BLACK_TO_MOVE);
    expect(r.score).toEqual({ cp: -50 });
    expect(r.bestMove).toBe('e7e5');
    expect(r.pv).toEqual(['e7e5', 'g1f3']);
  });

  test('nový rozbor zruší běžící', async () => {
    let calls = 0;
    const w = fakeWorker({
      respond: (_, send, worker) => {
        calls++;
        if (calls === 1) {
          worker.onStop = (s) => { worker.onStop = null; s('bestmove e2e4'); };
        } else {
          send('info depth 5 score cp 10 pv d2d4');
          send('bestmove d2d4');
        }
      },
    });
    const e = new Engine(() => w);
    await e.ready();
    const first = e.analyse('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    const second = e.analyse('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    await expect(first).rejects.toThrow('zruseno');
    expect(w.sent).toContain('stop');
    expect((await second).bestMove).toBe('d2d4');
  });

  test('ready() vyprší, když engine neodpoví', async () => {
    const e = new Engine(() => fakeWorker({ silentReady: true }));
    await expect(e.ready(100)).rejects.toThrow();
  });

  test('mat/pat: bestmove (none) → bestMove null', async () => {
    const w = fakeWorker({ respond: (_, send) => { send('info depth 0 score mate 0'); send('bestmove (none)'); } });
    const e = new Engine(() => w);
    await e.ready();
    const r = await e.analyse(BLACK_TO_MOVE);
    expect(r.bestMove).toBeNull();
  });
});

describe('Engine — selhání', () => {
  test('pád workeru během rozboru rozbor odmítne', async () => {
    const w = fakeWorker({ respond: () => {} });
    const e = new Engine(() => w);
    await e.ready();
    const p = e.analyse(BLACK_TO_MOVE);
    w.onerror(new Error('crash'));
    await expect(p).rejects.toThrow('selhal');
  });

  test('rozbor bez odpovědi vyprší', async () => {
    const w = fakeWorker({ respond: () => {} });
    const e = new Engine(() => w);
    await e.ready();
    await expect(e.analyse(BLACK_TO_MOVE, { movetimeMs: 10, timeoutMs: 50 })).rejects.toThrow('vypršel');
  });
});

describe('Engine — zbloudilé řádky a start', () => {
  test('info a bestmove starého rozboru po stop se ignorují', async () => {
    let calls = 0;
    const w = fakeWorker({
      respond: (_, send, worker) => {
        calls++;
        if (calls === 1) {
          worker.onStop = (s) => { worker.onStop = null; s('info depth 20 score cp 999 pv a2a3'); s('bestmove a2a3'); };
        } else {
          send('info depth 5 score cp 10 pv d2d4');
          send('bestmove d2d4');
        }
      },
    });
    const e = new Engine(() => w);
    await e.ready();
    const first = e.analyse('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    first.catch(() => {});
    const r = await e.analyse('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    expect(r.score).toEqual({ cp: 10 });
    expect(r.bestMove).toBe('d2d4');
  });

  test('ready() má výchozí limit 30 s', async () => {
    vi.useFakeTimers();
    const e = new Engine(() => fakeWorker({ silentReady: true }));
    let failed = false;
    e.ready().catch(() => { failed = true; });
    await vi.advanceTimersByTimeAsync(16000);
    expect(failed).toBe(false);
    await vi.advanceTimersByTimeAsync(20000);
    expect(failed).toBe(true);
    vi.useRealTimers();
  });
});

describe('Engine — paměť rozborů', () => {
  test('stejná pozice podruhé vrátí stejný výsledek bez nového výpočtu', async () => {
    let calls = 0;
    const w = fakeWorker({
      respond: (_, send) => {
        calls++;
        send(`info depth 10 score cp ${calls * 10} pv ${calls === 1 ? 'e7e5' : 'c7c5'}`);
        send(`bestmove ${calls === 1 ? 'e7e5' : 'c7c5'}`);
      },
    });
    const e = new Engine(() => w);
    await e.ready();
    const a = await e.analyse(BLACK_TO_MOVE);
    const b = await e.analyse(BLACK_TO_MOVE);
    expect(b).toEqual(a);
    expect(calls).toBe(1);
  });
});

describe('Engine pro hru počítače', () => {
  test('candidates vrátí několik tahů od nejlepšího', async () => {
    const w = fakeWorker({
      respond: (_, send) => {
        send('info depth 6 multipv 1 score cp 10 pv d2d4');
        send('info depth 8 multipv 2 score cp -20 pv g1f3');
        send('info depth 8 multipv 1 score cp 35 pv e2e4 e7e5');
        send('info depth 8 multipv 3 score mate -2 pv f2f3');
        send('bestmove e2e4');
      },
    });
    const e = new Engine(() => w);
    await e.ready();
    const c = await e.candidates('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', { multipv: 3, depth: 8, movetimeMs: 100 });
    expect(c).toEqual([
      { uci: 'e2e4', score: { cp: 35 } },
      { uci: 'g1f3', score: { cp: -20 } },
      { uci: 'f2f3', score: { mate: -2 } },
    ]);
    expect(w.sent).toContain('setoption name MultiPV value 3');
    expect(w.sent).toContain('go depth 8 movetime 100');
  });
  test('setOption pošle setoption', () => {
    const w = fakeWorker();
    new Engine(() => w).setOption('Skill Level', 5);
    expect(w.sent).toContain('setoption name Skill Level value 5');
  });
});

test('po selhání workeru ready() hned odmítne (nečeká 30 s)', async () => {
  const w = fakeWorker({ silentReady: true });
  const e = new Engine(() => w);
  w.onerror?.(new Error('worker spadl'));
  const t0 = Date.now();
  await expect(e.ready(60000)).rejects.toThrow();
  expect(Date.now() - t0).toBeLessThan(1000);
});
