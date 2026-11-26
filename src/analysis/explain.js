import { Chess } from 'chess.js';
import { VALUE, PIECE_NAME, PIECE_NAME_1, materialSwing, hangingPieces, forkAfter, pinsAgainst } from './detect.js';
import { uciLineToCzechSan, formatLine } from '../chess/notation.js';

const FEMININE = { r: true, q: true };
const MAX_REASONS = 3;
const OPENING_LAST_MOVE = 10;
const BAD_GRADES = new Set(['nepresnost', 'chyba', 'hruba']);

/** „nekrytého jezdce" / „nekrytou dámu" */
const nekryty4 = (t) => (FEMININE[t] ? 'nekrytou ' : t === 'p' ? 'nekrytého ' : 'nekrytého ') + PIECE_NAME[t];
/** „přivázaný" / „přivázaná" */
const privazany = (t) => (FEMININE[t] ? 'přivázaná' : 'přivázaný');

/** „krále a věž", „dámu, věž a střelce" */
function joinTargets(targets) {
  const names = targets.map((t) => PIECE_NAME[t.type]);
  if (names.length <= 1) return names.join('');
  return names.slice(0, -1).join(', ') + ' a ' + names[names.length - 1];
}

/** Materiál slovy: „dámu", „věž", „figuru", „pěšce", „2 pěšce", „5 pěšců". */
function materialWords(n) {
  if (n >= 8) return 'dámu';
  if (n >= 5) return 'věž';
  if (n >= 3) return 'figuru';
  if (n === 1) return 'pěšce';
  return `${n} ${n <= 4 ? 'pěšce' : 'pěšců'}`;
}

function play(fen, uci) {
  const c = new Chess(fen);
  try {
    const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    return { chess: c, move: m };
  } catch {
    return null;
  }
}

/** Mat ve variantě pro danou barvu: kladné číslo tahů, nebo null. */
function mateFor(score, color) {
  if (score?.mate === undefined) return null;
  if (color === 'w' && score.mate > 0) return score.mate;
  if (color === 'b' && score.mate < 0) return -score.mate;
  return null;
}

function openingPrinciple({ chess, move, fenBefore, history, moveNumber }) {
  const player = move.color;
  const before = new Chess(fenBefore);
  if (move.piece === 'q' && moveNumber < 6 && !move.captured) {
    return { text: 'Brzký výpad dámou — soupeř ji bude vyhánět a přitom vyvíjet své figury (získá tempo).', terms: ['tempo', 'vyvoj'] };
  }
  if (move.piece === 'k' && !move.flags.includes('k') && !move.flags.includes('q')) {
    const rights = before.getCastlingRights(player);
    if (rights.k || rights.q) {
      return { text: 'Pohybem krále jsi přišel o rošádu — král zůstane ve středu, kde je zranitelný.', terms: ['rosada'] };
    }
  }
  if (moveNumber <= 8 && !move.captured && move.piece !== 'p' && history.some((u) => u.slice(2, 4) === move.from)) {
    return { text: 'Táhneš stejnou figurou podruhé, zatímco ostatní stojí doma. Nejdřív vyvíjej další figury.', terms: ['vyvoj'] };
  }
  if (move.piece === 'p' && move.from[0] === 'f' && moveNumber <= 8) {
    return { text: 'Pohyb pěšcem f oslabuje krále — otevře se k němu diagonála.', terms: [] };
  }
  if (move.piece === 'p' && 'abgh'.includes(move.from[0]) && moveNumber <= 6) {
    const home = player === 'w' ? ['b1', 'g1', 'c1', 'f1'] : ['b8', 'g8', 'c8', 'f8'];
    const undeveloped = home.filter((sq) => {
      const p = chess.get(sq);
      return p && p.color === player && (p.type === 'n' || p.type === 'b');
    }).length;
    if (undeveloped >= 3) {
      return { text: 'Okrajové tahy pěšcem zdržují vývoj — přednost má jezdec, střelec a boj o střed.', terms: ['vyvoj', 'stred'] };
    }
  }
  return null;
}

/**
 * Vysvětlí, proč byl tah horší a co přináší lepší tah.
 * Skóre (afterScore, bestScore) jsou z pohledu bílého.
 */
export function explainMove({ fenBefore, moveUci, afterPv = [], afterScore, bestLineUci = [], bestScore, grade, history = [] }) {
  const played = play(fenBefore, moveUci);
  if (!played) return { reasons: [], better: null, terms: [] };
  const { chess, move } = played;
  const player = move.color;
  const opponent = player === 'w' ? 'b' : 'w';
  const fenAfter = chess.fen();
  const moveNumber = Number(fenBefore.split(' ')[5]) || 1;
  const reasons = [];
  const terms = [];
  const add = (text, t = []) => {
    if (reasons.length < MAX_REASONS) {
      reasons.push(text);
      terms.push(...t);
    }
  };

  if (grade !== 'vyborny' && grade !== 'dobry') {
    // 1. přehlédnutý mat
    const oppMate = mateFor(afterScore, opponent);
    if (oppMate !== null && afterPv.length) {
      const line = formatLine(fenAfter, uciLineToCzechSan(fenAfter, afterPv.slice(0, 3)));
      add(`Přehlédl jsi mat — soupeř dá mat za ${oppMate} (${line}).`, ['mat']);
    }

    // 2. soupeřova vidlička
    const reply = afterPv[0];
    const fork = reply ? forkAfter(fenAfter, reply) : null;
    if (fork && oppMate === null) {
      const san = uciLineToCzechSan(fenAfter, [reply])[0];
      add(`Soupeř zahraje ${san} a jeho ${PIECE_NAME_1[fork.type]} napadne najednou ${joinTargets(fork.targets)} — tomu se říká vidlička.`, ['vidlicka']);
    }

    // 3. nekrytá figura (nikdo ji nekryje)
    const loss = -materialSwing(fenBefore, [moveUci, ...afterPv], 5);
    const hangingBefore = new Set(hangingPieces(fenBefore, player).map((h) => h.square + h.type));
    const undefended = hangingPieces(fenAfter, player).filter((h) => {
      if (hangingBefore.has(h.square + h.type) && h.square !== move.to) return false;
      return chess.attackers(h.square, player).length === 0;
    });
    let materialExplained = false;
    if (undefended.length && afterPv.length && loss >= 2) {
      const h = undefended[0];
      add(`Nechal jsi ${nekryty4(h.type)} na ${h.square} — soupeř ji vezme.`.replace('ji vezme', FEMININE[h.type] ? 'ji vezme' : 'ho vezme'), ['nekryta']);
      materialExplained = true;
    }

    // 4. nová vazba
    const pinnedBefore = new Set(pinsAgainst(fenBefore, player).map((p) => p.square));
    const newPin = pinsAgainst(fenAfter, player).find((p) => !pinnedBefore.has(p.square));
    if (newPin) {
      add(`Tvůj ${PIECE_NAME_1[newPin.type]} na ${newPin.square} je teď ${privazany(newPin.type)} ke králi (vazba) — nesmí se pohnout.`
        .replace('Tvůj věž', 'Tvoje věž').replace('Tvůj dáma', 'Tvoje dáma'), ['vazba']);
    }

    // 5. ztráta materiálu ve variantě
    if (!materialExplained && oppMate === null && !fork && afterPv.length && loss >= 2) {
      const line = formatLine(fenAfter, uciLineToCzechSan(fenAfter, afterPv.slice(0, 3)));
      add(`Po ${line} přijdeš o materiál (zhruba ${materialWords(loss)}).`);
    }

    // 6. zásady zahájení
    if (BAD_GRADES.has(grade) && moveNumber <= OPENING_LAST_MOVE) {
      const p = openingPrinciple({ chess, move, fenBefore, history, moveNumber });
      if (p) add(p.text, p.terms);
    }
  }

  // co přináší lepší tah
  let better = null;
  const best = bestLineUci[0];
  if (best && grade !== 'vyborny' && best !== moveUci) {
    const san = uciLineToCzechSan(fenBefore, [best])[0];
    const myMate = mateFor(bestScore, player);
    const gain = materialSwing(fenBefore, bestLineUci, 4);
    const bestFork = forkAfter(fenBefore, best);
    let why;
    if (myMate !== null && myMate <= 3) {
      why = `vede k matu za ${myMate}`;
      terms.push('mat');
    } else if (bestFork) {
      why = `${PIECE_NAME_1[bestFork.type]} napadne najednou ${joinTargets(bestFork.targets)} (vidlička)`;
      terms.push('vidlicka');
    } else if (gain >= 2 || (gain >= 1 && bestLineUci.length <= 2)) {
      why = `získáš ${materialWords(gain)}`;
    } else {
      why = 'drží pozici lépe';
    }
    const line = formatLine(fenBefore, uciLineToCzechSan(fenBefore, bestLineUci));
    better = `Lepší bylo ${san} — ${why}.` + (bestLineUci.length > 1 ? ` Pokračování: ${line}.` : '');
  }

  return { reasons, better, terms: [...new Set(terms)] };
}
