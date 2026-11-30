// Čisté funkce pro výběr taktických úloh z databáze lichess (CC0).
import { Chess } from 'chess.js';

export const FILTER = { minRating: 600, maxRating: 1799, maxRd: 89, minPopularity: 80, minPlays: 300 };
export const BANDS = { perBand: 25, from: 600, to: 1800, step: 100 };

/** Řádek CSV lichess → úloha, hlavička/nesmysl → null. */
export function parseRow(line) {
  const c = String(line || '').split(',');
  if (c.length < 8) return null;
  const rating = Number(c[3]);
  if (!c[0] || !c[1] || !Number.isFinite(rating) || c[3] === '') return null;
  return {
    id: c[0], fen: c[1], moves: c[2].split(' ').filter(Boolean), rating,
    rd: Number(c[4]), popularity: Number(c[5]), plays: Number(c[6]),
    themes: c[7].split(' ').filter(Boolean),
  };
}

/** Filtr kvality a obtížnosti. */
export function accept(p) {
  return p.rating >= FILTER.minRating && p.rating <= FILTER.maxRating && p.rd <= FILTER.maxRd
    && p.popularity >= FILTER.minPopularity && p.plays >= FILTER.minPlays && p.moves.length >= 2;
}

/** Lepší úloha dřív: popularita, pak počet odehrání. */
export const better = (a, b) => b.popularity - a.popularity || b.plays - a.plays;

export const bandOf = (rating, { from, step } = BANDS) => Math.floor((rating - from) / step);

/** Pro téma vybere z každého pásma obtížnosti perBand nejlepších úloh. */
export function selectForTheme(puzzles, theme, opts = {}) {
  const { perBand, from, to, step } = { ...BANDS, ...opts };
  const bands = new Map();
  for (const p of puzzles) {
    if (!p.themes.includes(theme) || p.rating < from || p.rating >= to) continue;
    const b = bandOf(p.rating, { from, step });
    if (!bands.has(b)) bands.set(b, []);
    bands.get(b).push(p);
  }
  return [...bands.values()].flatMap((list) => list.sort(better).slice(0, perBand));
}

/** Úloha pro appku: pozice po prvním tahu soupeře, řešení bez něj. */
export function toAppPuzzle(p) {
  const chess = new Chess(p.fen);
  const [first, ...moves] = p.moves;
  chess.move({ from: first.slice(0, 2), to: first.slice(2, 4), promotion: first[4] });
  return { id: p.id, fen: chess.fen(), moves, rating: p.rating, first };
}

/** Ověří, že všechny tahy řešení jsou legální. */
export function isLegal(app) {
  try {
    const chess = new Chess(app.fen);
    for (const m of app.moves) chess.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
    return true;
  } catch { return false; }
}

/**
 * Soubor ve formátu pzstd: před každým zstd rámcem je „přeskočitelný“ rámec se 4 bajty = velikost dalšího rámce.
 * Vestavěný rozbalovač Node přeskočitelné rámce neumí → vrátí jen datové rámce za sebou.
 */
export function* dataFrames(buf) {
  let i = 0;
  while (i < buf.length) {
    const magic = buf.readUInt32LE(i);
    if ((magic & 0xfffffff0) >>> 0 === 0x184d2a50) {
      const size = buf.readUInt32LE(i + 4);
      if (size === 4) {
        const next = buf.readUInt32LE(i + 8);
        i += 12;
        yield buf.subarray(i, i + next);
        i += next;
      } else i += 8 + size;
    } else {
      yield buf.subarray(i);
      return;
    }
  }
}
