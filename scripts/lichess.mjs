// Statistiky tahů z databáze lichess (hráči 1000–1600, rapid + blitz). Token se čte ze souboru a nikam se nevypisuje.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { toEpd } from '../src/openings/lookup.js';

export const TOKEN_PATH = process.env.LICHESS_TOKEN_FILE || join(homedir(), '.lichess-token.txt');
const API = 'https://explorer.lichess.ovh/lichess?variant=standard&speeds=rapid,blitz&ratings=1000,1200,1400,1600&moves=12&topGames=0&recentGames=0&fen=';
const WAIT_429 = 60000;
const RETRIES = 3;

/** Lichess píše rošádu jako „král bere vlastní věž“ (e1h1) — převod na běžné UCI (e1g1). */
const CASTLE = { e1h1: 'e1g1', e1a1: 'e1c1', e8h8: 'e8g8', e8a8: 'e8c8' };
export function normalizeUci(uci, san) {
  return san && san.startsWith('O-O') && CASTLE[uci] ? CASTLE[uci] : uci;
}
const normalizeEntry = (e) => ({ ...e, moves: e.moves.map((m) => ({ ...m, uci: normalizeUci(m.uci, m.san) })) });

const fileToken = (path) => ({ exists: () => existsSync(path), read: () => readFileSync(path, 'utf8').trim() });
// stockfish v Node přepisuje globální fetch → uložit si ho hned při načtení
const nativeFetch = globalThis.fetch;
const realSleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * @returns {{ stats(fen: string): Promise<{total: number, moves: {uci, san, share}[]}>, save(): void }}
 */
export function createExplorer({ token = fileToken(TOKEN_PATH), fetch: fetchFn = nativeFetch, sleep = realSleep, cachePath = null, minIntervalMs = 1000 } = {}) {
  const cache = cachePath && existsSync(cachePath) ? JSON.parse(readFileSync(cachePath, 'utf8')) : {};
  for (const k of Object.keys(cache)) cache[k] = normalizeEntry(cache[k]);
  let secret = null;
  let last = 0;

  async function request(fen) {
    if (secret === null) {
      if (!token.exists()) throw new Error(`Chybí token lichess v ${TOKEN_PATH}.`);
      secret = token.read();
    }
    for (let attempt = 0; attempt <= RETRIES; attempt++) {
      const wait = last + minIntervalMs - Date.now();
      if (wait > 0) await sleep(wait);
      last = Date.now();
      const res = await fetchFn(API + encodeURIComponent(fen), { headers: { Authorization: `Bearer ${secret}` } });
      if (res.status === 429) {
        if (attempt < RETRIES) await sleep(WAIT_429);
        continue;
      }
      if (res.status === 401) throw new Error('Lichess token odmítl (401). Vytvoř nový na lichess.org/account/oauth/token.');
      if (!res.ok) throw new Error(`Lichess vrátil chybu ${res.status}.`);
      return res.json();
    }
    throw new Error('Lichess hlásí příliš mnoho dotazů (429) ani po opakování. Zkus to za chvíli.');
  }

  return {
    async stats(fen) {
      const key = toEpd(fen);
      if (!cache[key]) {
        const j = await request(fen);
        const total = j.white + j.draws + j.black;
        cache[key] = {
          total,
          moves: (j.moves ?? []).map((m) => ({ uci: normalizeUci(m.uci, m.san), san: m.san, share: total ? Math.round(((m.white + m.draws + m.black) / total) * 10000) / 10000 : 0 })),
        };
      }
      return cache[key];
    },
    save() {
      if (!cachePath) return;
      mkdirSync(cachePath.replace(/[\\/][^\\/]+$/, ''), { recursive: true });
      writeFileSync(cachePath, JSON.stringify(cache));
    },
  };
}
