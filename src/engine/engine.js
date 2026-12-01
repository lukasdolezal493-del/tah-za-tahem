import { parseInfo, parseBestMove } from './uci.js';

/** Vytvoří Web Worker se Stockfishem (soubory v public/engine). */
export function createStockfishWorker() {
  return new Worker(import.meta.env.BASE_URL + 'engine/stockfish.js');
}

/** Obal nad Stockfishem: ready() a analyse(fen) vracející skóre z pohledu bílého. */
export class Engine {
  constructor(createWorker) {
    this.worker = createWorker();
    this.listeners = new Set();
    this.current = null;
    this.stale = 0;
    this.cache = new Map();
    this.worker.onmessage = (e) => {
      const line = typeof e.data === 'string' ? e.data : String(e.data);
      for (const l of [...this.listeners]) l(line);
      this.#onLine(line);
    };
    this.worker.onerror = (err) => {
      this.failed = err;
      for (const l of [...this.listeners]) l('__error__');
      this.#finish(new Error('Engine selhal'));
    };
  }

  #waitFor(cmd, expected, timeoutMs) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.listeners.delete(fn);
        reject(new Error('Engine neodpověděl'));
      }, timeoutMs);
      const fn = (line) => {
        if (line === '__error__') {
          clearTimeout(timer);
          this.listeners.delete(fn);
          reject(new Error('Engine se nepodařilo načíst'));
        } else if (line.startsWith(expected)) {
          clearTimeout(timer);
          this.listeners.delete(fn);
          resolve();
        }
      };
      this.listeners.add(fn);
      this.worker.postMessage(cmd);
    });
  }

  async ready(timeoutMs = 30000) {
    if (this.failed) throw new Error('Engine se nepodařilo načíst');
    if (!this.readyPromise) {
      this.readyPromise = (async () => {
        await this.#waitFor('uci', 'uciok', timeoutMs);
        await this.#waitFor('isready', 'readyok', timeoutMs);
      })();
      this.readyPromise.catch(() => { this.readyPromise = null; });
    }
    return this.readyPromise;
  }

  analyse(fen, { depth = 14, movetimeMs = 1500, timeoutMs = movetimeMs + 5000 } = {}) {
    if (this.failed) return Promise.reject(new Error('Engine selhal'));
    if (this.cache.has(fen)) return Promise.resolve(this.cache.get(fen));
    if (this.current) {
      this.#finish(new Error('zruseno'));
      this.stale++;
      this.worker.postMessage('stop');
    }
    const whiteToMove = fen.split(' ')[1] === 'w';
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.current?.timer !== timer) return;
        this.#finish(new Error('Rozbor vypršel'));
        this.stale++;
        this.worker.postMessage('stop');
      }, timeoutMs);
      this.current = { resolve, reject, whiteToMove, info: null, timer, fen, multi: null };
      this.worker.postMessage('position fen ' + fen);
      this.worker.postMessage(`go depth ${depth} movetime ${movetimeMs}`);
    });
  }

  /** Nastaví volbu enginu (setoption), např. Skill Level. */
  setOption(name, value) {
    this.worker.postMessage(`setoption name ${name} value ${value}`);
  }

  /**
   * Několik nejlepších tahů (MultiPV) pro hru počítače: [{ uci, score }] od nejlepšího,
   * skóre z pohledu strany na tahu. Necachuje (bot má vlastní instanci enginu).
   */
  candidates(fen, { multipv = 3, depth = 8, movetimeMs = 300, timeoutMs = movetimeMs + 5000 } = {}) {
    if (this.failed) return Promise.reject(new Error('Engine selhal'));
    if (this.current) {
      this.#finish(new Error('zruseno'));
      this.stale++;
      this.worker.postMessage('stop');
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (this.current?.timer !== timer) return;
        this.#finish(new Error('Rozbor vypršel'));
        this.stale++;
        this.worker.postMessage('stop');
      }, timeoutMs);
      this.current = { resolve, reject, whiteToMove: true, info: null, timer, fen: null, multi: new Map() };
      this.setOption('MultiPV', multipv);
      this.worker.postMessage('position fen ' + fen);
      this.worker.postMessage(`go depth ${depth} movetime ${movetimeMs}`);
    });
  }

  #onLine(line) {
    const best = parseBestMove(line);
    if (best !== undefined) {
      if (this.stale > 0) { this.stale--; return; }
      const cur = this.current;
      if (!cur) return;
      clearTimeout(cur.timer);
      this.current = null;
      if (cur.multi) {
        const list = [...cur.multi.entries()].sort((a, b) => a[0] - b[0]).map(([, i]) => ({ uci: i.pv[0], score: i.score })).filter((c) => c.uci);
        if (!list.length && best) list.push({ uci: best, score: { cp: 0 } });
        cur.resolve(list);
        return;
      }
      const raw = cur.info?.score ?? { cp: 0 };
      const flip = (v) => (cur.whiteToMove ? v : -v);
      const score = raw.mate !== undefined ? { mate: flip(raw.mate) } : { cp: flip(raw.cp) };
      const result = { bestMove: best, score, pv: cur.info?.pv ?? [] };
      this.cache.set(cur.fen, result);
      cur.resolve(result);
      return;
    }
    if (this.stale > 0 || !this.current) return;
    const info = parseInfo(line);
    if (info && this.current.multi) this.current.multi.set(info.multipv, info);
    else if (info && info.multipv === 1) this.current.info = info;
  }

  /** Ukončí běžící rozbor chybou. */
  #finish(err) {
    const cur = this.current;
    if (!cur) return;
    clearTimeout(cur.timer);
    this.current = null;
    cur.reject(err);
  }

  terminate() {
    this.worker.terminate();
  }
}
