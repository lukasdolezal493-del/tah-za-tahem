import { Chess } from 'chess.js';
import { winPercent } from '../engine/grade.js';

/** Hodnocení konečné pozice bez enginu (mat / pat / remíza), jinak null. */
function terminalScore(fen) {
  const c = new Chess(fen);
  if (c.isCheckmate()) return { cp: c.turn() === 'w' ? -10000 : 10000 };
  if (c.isDraw() || c.isStalemate()) return { cp: 0 };
  return null;
}

/**
 * Projde všechny pozice partie rychlým rozborem.
 * @param {{analyse: Function}} engine samostatný engine (ať neruší rozbor tahu na obrazovce)
 * @param {string[]} fens
 * @param {{onProgress?: (done:number, total:number)=>void, signal?: {cancelled:boolean}}} opts
 * @returns {Promise<object[]>} skóre z pohledu bílého pro každou pozici
 */
export async function analyseGame(engine, fens, { onProgress, signal, depth = 10, movetimeMs = 400 } = {}) {
  const scores = [];
  for (let i = 0; i < fens.length; i++) {
    if (signal?.cancelled) throw new Error('zruseno');
    const t = terminalScore(fens[i]);
    scores.push(t ?? (await engine.analyse(fens[i], { depth, movetimeMs })).score);
    onProgress?.(i + 1, fens.length);
  }
  return scores;
}

/**
 * Tahy, kterými se partie rozhodla: největší pokles šance hráče, který táhl.
 * @returns {{ply:number, mover:'w'|'b', drop:number, grade:'chyba'|'hruba'}[]} seřazené podle tahu
 */
export function pickKeyMoments(scores, fens, { max = 5, minDrop = 10 } = {}) {
  const out = [];
  for (let ply = 1; ply < scores.length; ply++) {
    const mover = fens[ply - 1].split(' ')[1];
    const own = (s) => (mover === 'w' ? winPercent(s) : 100 - winPercent(s));
    const drop = own(scores[ply - 1]) - own(scores[ply]);
    if (drop >= minDrop) out.push({ ply, mover, drop, grade: drop >= 20 ? 'hruba' : 'chyba' });
  }
  return out.sort((a, b) => b.drop - a.drop).slice(0, max).sort((a, b) => a.ply - b.ply);
}
