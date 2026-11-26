import { Chess } from 'chess.js';

export const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
/** Název figury ve 4. pádě (koho/co). */
export const PIECE_NAME = { p: 'pěšce', n: 'jezdce', b: 'střelce', r: 'věž', q: 'dámu', k: 'krále' };
/** Název figury v 1. pádě (kdo/co). */
export const PIECE_NAME_1 = { p: 'pěšec', n: 'jezdec', b: 'střelec', r: 'věž', q: 'dáma', k: 'král' };

const other = (c) => (c === 'w' ? 'b' : 'w');

function pieces(chess, color) {
  const out = [];
  for (const row of chess.board()) for (const sq of row) if (sq && (!color || sq.color === color)) out.push(sq);
  return out;
}

function playUci(chess, uci) {
  try {
    return chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  } catch {
    return null;
  }
}

/** Materiál bílý − černý. */
export function materialBalance(fen) {
  return pieces(new Chess(fen)).reduce((s, p) => s + (p.color === 'w' ? 1 : -1) * VALUE[p.type], 0);
}

/** Změna materiálu po variantě (max `plies` půltahů) z pohledu strany na tahu. */
export function materialSwing(fen, uciLine, plies = 4) {
  const chess = new Chess(fen);
  const side = chess.turn();
  const before = materialBalance(fen);
  for (const uci of uciLine.slice(0, plies)) if (!playUci(chess, uci)) break;
  const diff = materialBalance(chess.fen()) - before;
  return side === 'w' ? diff : -diff;
}

/** Figury (bez pěšců a krále), které soupeř napadá a nejsou kryté nebo je napadá levnější figura. */
export function hangingPieces(fen, color) {
  const chess = new Chess(fen);
  const out = [];
  for (const p of pieces(chess, color)) {
    if (p.type === 'k' || p.type === 'p') continue;
    const att = chess.attackers(p.square, other(color));
    if (!att.length) continue;
    const def = chess.attackers(p.square, color);
    const minAtt = Math.min(...att.map((s) => VALUE[chess.get(s).type] || 100));
    if (!def.length || minAtt < VALUE[p.type]) out.push({ square: p.square, type: p.type });
  }
  return out.sort((a, b) => VALUE[b.type] - VALUE[a.type]);
}

/** Po tahu napadá táhnoucí figura ≥ 2 cíle (figury za ≥ 3 nebo krále)? */
export function forkAfter(fen, uci) {
  const chess = new Chess(fen);
  const move = playUci(chess, uci);
  if (!move) return null;
  const opp = other(move.color);
  const forkerValue = VALUE[chess.get(move.to).type] || 0;
  // figuru, která vidličku dělá, nesmí jít vzít zadarmo nebo levnější figurou
  const oppAtt = chess.attackers(move.to, opp);
  if (oppAtt.length) {
    const def = chess.attackers(move.to, move.color);
    const minAtt = Math.min(...oppAtt.map((s) => VALUE[chess.get(s).type] || 100));
    if (!def.length || minAtt < forkerValue) return null;
  }
  const targets = [];
  for (const p of pieces(chess, opp)) {
    if (p.type !== 'k' && VALUE[p.type] < 3) continue;
    if (!chess.attackers(p.square, move.color).includes(move.to)) continue;
    // cíl se počítá, jen když je to král, je nekrytý, nebo je dražší než útočník
    const defended = chess.attackers(p.square, opp).length > 0;
    if (p.type === 'k' || !defended || VALUE[p.type] > forkerValue) targets.push({ square: p.square, type: p.type });
  }
  if (targets.length < 2) return null;
  const rank = (t) => (t.type === 'k' ? 100 : VALUE[t.type]);
  targets.sort((a, b) => rank(b) - rank(a));
  const piece = chess.get(move.to);
  return { square: move.to, type: piece.type, targets };
}

/** Absolutní vazby: figury barvy `color`, jejichž odchod by odkryl krále. */
export function pinsAgainst(fen, color) {
  const chess = new Chess(fen);
  const [king] = chess.findPiece({ type: 'k', color });
  if (!king) return [];
  const before = new Set(chess.attackers(king, other(color)));
  const out = [];
  for (const p of pieces(chess, color)) {
    if (p.type === 'k') continue;
    const c = new Chess(fen);
    c.remove(p.square);
    const by = c.attackers(king, other(color)).find((s) => !before.has(s));
    if (by) out.push({ square: p.square, type: p.type, by });
  }
  return out;
}
