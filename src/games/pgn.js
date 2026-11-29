import { Chess } from 'chess.js';

const BAD = 'Tenhle zápis partie se nedá přečíst. Zkopíruj na chess.com celý zápis (PGN) a vlož ho znovu.';

/** Zápis partie (PGN) → hlavičky, tahy (anglická SAN), UCI a pozice (fens[0] = výchozí). */
export function parseGamePgn(pgn) {
  const text = String(pgn ?? '').trim();
  if (!text) throw new Error(BAD);
  const chess = new Chess();
  try {
    chess.loadPgn(text);
  } catch {
    throw new Error(BAD);
  }
  const headers = chess.getHeaders();
  const moves = chess.history({ verbose: true });
  if (!moves.length) throw new Error(BAD);
  const fens = [moves[0].before, ...moves.map((m) => m.after)];
  return {
    headers,
    sanEn: moves.map((m) => m.san),
    uci: moves.map((m) => m.from + m.to + (m.promotion ?? '')),
    fens,
  };
}
