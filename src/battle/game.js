// Stav bitvy (hra proti PC nebo dva hráči na jednom zařízení). Čistá logika bez DOM, objekty se nemění.
import { Chess } from 'chess.js';
import { LEVELS } from './levels.js';

/** Nová bitva. mode 'pc' = proti počítači (level 1–5), 'duo' = dva hráči. */
export function newBattle({ mode, myColor = 'w', level = null }) {
  return { v: 1, mode, myColor: mode === 'duo' ? 'w' : myColor, level: mode === 'pc' ? level : null, uci: [], result: null };
}

const applyUci = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });

/** chess.js po všech tazích bitvy (nehratelný tah hodí chybu). */
export function replay(battle) {
  const c = new Chess();
  for (const u of battle.uci) applyUci(c, u);
  return c;
}

export const turn = (battle) => replay(battle).turn();

/** Je na tahu počítač? */
export function isBotTurn(battle) {
  return battle.mode === 'pc' && !battle.result && turn(battle) !== battle.myColor;
}

function resultOf(c) {
  if (c.isCheckmate()) return { type: 'mate', winner: c.turn() === 'w' ? 'b' : 'w' };
  if (c.isStalemate()) return { type: 'stalemate', winner: null };
  if (c.isInsufficientMaterial()) return { type: 'material', winner: null };
  if (c.isThreefoldRepetition()) return { type: 'repetition', winner: null };
  if (c.isDraw()) return { type: 'fifty', winner: null };
  return null;
}

/** Zahraje tah (uci). Vrací nový stav a info o braní: pole sebrané figury, její typ a typ útočníka. */
export function playMove(battle, uci) {
  if (battle.result) throw new Error('Partie skončila');
  const c = replay(battle);
  const m = applyUci(c, uci); // nelegální tah → chess.js hodí chybu
  let capture = null;
  if (m.captured) {
    const square = m.flags.includes('e') ? m.to[0] + m.from[1] : m.to;
    capture = { square, piece: m.captured, by: m.piece };
  }
  const full = m.from + m.to + (m.promotion ?? '');
  return { battle: { ...battle, uci: [...battle.uci, full], result: resultOf(c) }, capture };
}

/** Vrátit tah: proti PC zpět na tah hráče, ve dvou jeden půltah. Po vzdání nejde. */
export function undo(battle) {
  if (battle.result?.type === 'resign' || !battle.uci.length) return battle;
  const uci = battle.uci.slice(0, -1);
  if (battle.mode === 'pc') {
    // na tahu má být hráč: liché/sudé počty půltahů podle barvy
    while (uci.length && (uci.length % 2 === 0 ? 'w' : 'b') !== battle.myColor) uci.pop();
  }
  return { ...battle, uci, result: null };
}

/** Vzdání strany color. */
export function resign(battle, color) {
  if (battle.result) return battle;
  return { ...battle, result: { type: 'resign', winner: color === 'w' ? 'b' : 'w' } };
}

const COLOR_PLURAL = { w: 'bílé', b: 'černé' };

/** Česká věta o výsledku. */
export function RESULT_TEXT(battle) {
  const r = battle.result;
  if (!r) return '';
  if (r.type === 'stalemate') return 'Pat — remíza.';
  if (r.type === 'repetition') return 'Remíza opakováním.';
  if (r.type === 'material') return 'Remíza — nedostatek materiálu.';
  if (r.type === 'fifty') return 'Remíza — pravidlo 50 tahů.';
  if (battle.mode === 'pc') {
    const won = r.winner === battle.myColor;
    if (r.type === 'resign') return won ? 'Počítač se vzdal.' : 'Vzdal jsi.';
    return won ? 'Mat! Vyhrál jsi.' : 'Mat. Tentokrát vyhrál počítač.';
  }
  if (r.type === 'resign') return `${COLOR_PLURAL[r.loser ?? (r.winner === 'w' ? 'b' : 'w')][0].toUpperCase()}${COLOR_PLURAL[r.loser ?? (r.winner === 'w' ? 'b' : 'w')].slice(1)} se vzdaly.`;
  return `Mat! Vyhrávají ${COLOR_PLURAL[r.winner]}.`;
}

/** Podklad pro Rozbor (app.loadGame). */
export function toReview(battle) {
  const c = new Chess();
  const fens = [c.fen()];
  const sanEn = [];
  for (const u of battle.uci) {
    sanEn.push(applyUci(c, u).san);
    fens.push(c.fen());
  }
  const r = battle.result;
  let title;
  if (battle.mode === 'pc') {
    const name = LEVELS.find((l) => l.id === battle.level)?.name ?? 'Počítač';
    const res = !r ? 'Rozehraná' : r.winner == null ? 'Remíza' : r.winner === battle.myColor ? 'Výhra' : 'Prohra';
    title = `Bitva · ${name} · ${res}`;
  } else {
    const res = !r ? 'Rozehraná' : r.winner == null ? 'Remíza' : `Vyhrály ${COLOR_PLURAL[r.winner]}`;
    title = `Bitva 1v1 · ${res}`;
  }
  return { fens, uci: [...battle.uci], sanEn, myColor: battle.myColor, title };
}
