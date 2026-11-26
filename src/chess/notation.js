import { Chess } from 'chess.js';

const PIECE_CZ = { K: 'K', Q: 'D', R: 'V', B: 'S', N: 'J' };

/** Převede anglickou SAN notaci (Nf3) na českou (Jf3). */
export function toCzechSan(san) {
  if (san.startsWith('O-O')) return san;
  let out = san.replace(/=([QRBN])/, (_, p) => '=' + PIECE_CZ[p]);
  if (PIECE_CZ[out[0]]) out = PIECE_CZ[out[0]] + out.slice(1);
  return out;
}

/** Přehraje UCI tahy z pozice a vrátí je v české notaci. Neplatný tah seznam ukončí. */
export function uciLineToCzechSan(fen, uciMoves) {
  const chess = new Chess(fen);
  const out = [];
  for (const uci of uciMoves) {
    let move;
    try {
      move = chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    } catch {
      break;
    }
    if (!move) break;
    out.push(toCzechSan(move.san));
  }
  return out;
}

/** Očísluje tahy: „1. e4 e5 2. Jf3", při černém na tahu začíná „1… e5". */
export function formatLine(fen, sanMoves) {
  const parts = fen.split(' ');
  let white = parts[1] === 'w';
  let num = Number(parts[5]) || 1;
  const out = [];
  sanMoves.forEach((san, i) => {
    if (white) out.push(`${num}. ${san}`);
    else if (i === 0) out.push(`${num}… ${san}`);
    else out.push(san);
    if (!white) num++;
    white = !white;
  });
  return out.join(' ');
}
