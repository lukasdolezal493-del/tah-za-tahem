// Počítač v Bitvě: z několika nejlepších tahů Stockfishe vybere jeden podle úrovně,
// aby slabší úrovně chybovaly „lidsky“ (horší, ale pořád rozumný tah), ne náhodně.
import { LEVELS } from './levels.js';

export { LEVELS };

const MATE = 100000;
/** Skóre (z pohledu strany na tahu) jako jedno číslo; mat = velké číslo, rychlejší mat lepší. */
const toCp = (s) => (s?.mate !== undefined ? (s.mate > 0 ? MATE - s.mate * 100 : -MATE - s.mate * 100) : s?.cp ?? 0);

/** Vybere tah z kandidátů [{ uci, score }] (seřazených od nejlepšího). */
export function chooseMove(cands, level, rand = Math.random) {
  if (!cands.length) return null;
  if (cands.length === 1) return cands[0].uci;
  if (level.id >= 3 && cands[0].score?.mate > 0) return cands[0].uci;
  if (rand() < level.blunder) return cands[Math.min(cands.length - 1, Math.floor(rand() * cands.length))].uci;
  const best = toCp(cands[0].score);
  const weights = cands.map((c) => Math.exp(-Math.max(0, best - toCp(c.score)) / Math.max(1, level.temperature)));
  let r = rand() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < cands.length; i++) {
    r -= weights[i];
    if (r < 0) return cands[i].uci;
  }
  return cands[0].uci;
}

/** Zeptá se enginu a vybere tah počítače pro danou úroveň. */
export async function botMove(engine, fen, level, rand = Math.random) {
  const cands = await engine.candidates(fen, { multipv: level.multipv, depth: level.depth, movetimeMs: level.movetimeMs });
  return chooseMove(cands, level, rand);
}
