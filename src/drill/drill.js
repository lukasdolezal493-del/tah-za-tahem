import { Chess } from 'chess.js';
import { parseLine } from '../lessons/schema.js';
import { toCzechSan, describeSan } from '../chess/notation.js';

const REVEAL_AFTER = 2;

/**
 * Dril jedné linie lekce. Luky hraje barvu lekce, appka soupeře.
 * Stav: { ply (0 = před 1. tahem), fen, done, mistakes, nearMisses }.
 */
export function createDrill(lesson, line) {
  const { san, uci, fens } = parseLine(line.moves);
  const learner = lesson.color;
  const state = { ply: 0, fen: fens[0], done: san.length === 0, mistakes: 0, nearMisses: 0 };
  let triesHere = 0;

  const turn = () => state.fen.split(' ')[1];
  const advance = () => {
    state.ply += 1;
    state.fen = fens[state.ply];
    state.done = state.ply >= san.length;
    triesHere = 0;
  };
  const commentFor = (ply1) => line.comments?.[ply1];

  return {
    state,
    learner,
    /** Tah soupeře (appka) — null, když je na tahu Luky nebo je konec. */
    opponentMove() {
      if (state.done || turn() === learner) return null;
      const i = state.ply;
      advance();
      return { uci: uci[i], san: toCzechSan(san[i]), comment: commentFor(i + 1) };
    },
    /** Lukyho pokus. */
    tryMove(moveUci) {
      if (state.done || turn() !== learner) return { ok: false };
      const i = state.ply;
      if (moveUci === uci[i]) {
        advance();
        return { ok: true, san: toCzechSan(san[i]), comment: commentFor(i + 1) };
      }
      const chess = new Chess(state.fen);
      let mv;
      try {
        mv = chess.move({ from: moveUci.slice(0, 2), to: moveUci.slice(2, 4), promotion: moveUci[4] });
      } catch {
        mv = null;
      }
      if (!mv) return { ok: false, illegal: true };
      const near = (line.alternatives?.[i + 1] ?? []).includes(mv.san);
      if (near) state.nearMisses += 1;
      else state.mistakes += 1;
      triesHere += 1;
      const expected = toCzechSan(san[i]);
      const reveal = near || triesHere >= REVEAL_AFTER;
      return {
        ok: false,
        near,
        playedSan: toCzechSan(mv.san),
        ...(reveal ? { expectedSan: expected, expectedWords: describeSan(expected) } : {}),
      };
    },
    /** Výsledek pro opakování: ok / near / fail. */
    result() {
      if (state.mistakes > 0) return 'fail';
      return state.nearMisses > 0 ? 'near' : 'ok';
    },
  };
}
