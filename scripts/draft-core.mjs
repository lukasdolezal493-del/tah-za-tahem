// Návrh pokračování linie: soupeř hraje nejčastější tah (lichess), hráč nejlepší (Stockfish).
import { Chess } from 'chess.js';

/**
 * @param {object} o
 * @param {string[]} o.prefix SAN od výchozí pozice (včetně tahu, kterým soupeř odbočil)
 * @param {'w'|'b'} o.color barva hráče
 * @param {number} o.untilLearnerMove kolik tahů hráče má linie mít celkem
 * @param {(fen: string) => Promise<string|null>} o.learnerMove UCI nejlepšího tahu hráče
 * @param {(fen: string) => Promise<string|null>} o.opponentMove UCI tahu soupeře (null = konec)
 * @returns {Promise<string[]>} SAN celé linie
 */
export async function draftLine({ prefix, color, untilLearnerMove, learnerMove, opponentMove }) {
  const c = new Chess();
  for (const m of prefix) c.move(m);
  const learnerCount = () => c.history({ verbose: true }).filter((m) => m.color === color).length;
  while (!c.isGameOver()) {
    const mine = c.turn() === color;
    if (mine && learnerCount() >= untilLearnerMove) break;
    const u = mine ? await learnerMove(c.fen()) : await opponentMove(c.fen());
    if (!u) break;
    c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  }
  // linie končí tahem hráče
  const h = c.history({ verbose: true });
  while (h.length && h.at(-1).color !== color) h.pop();
  return h.map((m) => m.san);
}
