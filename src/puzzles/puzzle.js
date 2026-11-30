import { Chess } from 'chess.js';

/** Začátek úlohy: pozice po prvním tahu soupeře, šachovnice otočená ke straně na tahu. */
export function startPuzzle(p) {
  return { fen: p.fen, orientation: p.fen.split(' ')[1] === 'b' ? 'b' : 'w', first: p.first };
}

/** 'e7e8' u proměny = 'e7e8q' (dáma). */
function normalize(chess, uci) {
  if (uci.length !== 4) return uci;
  const piece = chess.get(uci.slice(0, 2));
  const rank = uci[3];
  return piece?.type === 'p' && (rank === '8' || rank === '1') ? uci + 'q' : uci;
}

const play = (chess, uci) => chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });

/**
 * Kontrola tahu hráče. solvedPlies = kolik půltahů řešení už padlo.
 * Poslední tah řešení: platí i jakýkoliv jiný mat.
 */
export function checkMove(p, solvedPlies, uci) {
  const chess = new Chess(p.fen);
  for (const m of p.moves.slice(0, solvedPlies)) play(chess, m);
  const move = normalize(chess, uci);
  const last = solvedPlies + 1 >= p.moves.length;
  if (move === p.moves[solvedPlies]) {
    return last ? { result: 'vyreseno' } : { result: 'spravne', reply: p.moves[solvedPlies + 1] };
  }
  if (last) {
    try {
      play(chess, move);
      if (chess.isCheckmate()) return { result: 'vyreseno' };
    } catch { /* nelegální tah */ }
  }
  return { result: 'spatne' };
}
