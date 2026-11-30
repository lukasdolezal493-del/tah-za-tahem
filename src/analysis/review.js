import { Chess } from 'chess.js';
import { gradeMove, formatScore } from '../engine/grade.js';
import { toCzechSan, uciLineToCzechSan, formatLine, describeSan } from '../chess/notation.js';
import { explainMove } from './explain.js';
import { GLOSSARY } from './glossary.js';

const MAX_PLIES = 10;
/** Pokles šance menší než tohle (v procentních bodech) = tahy jsou prakticky rovnocenné. */
const EQUAL_DROP = 2;

/** Po nejlepším tahu je vynucený mat o tah blíž. */
function mateCloser(score, mover) {
  if (score.mate === undefined) return score;
  if (mover === 'w' && score.mate > 1) return { mate: score.mate - 1 };
  if (mover === 'b' && score.mate < -1) return { mate: score.mate + 1 };
  return score;
}

/**
 * Rozbor jednoho tahu.
 * @returns {Promise<{status:'ok'|'mat'|'pat', moveSan:string, grade?:string, label?:string,
 *   scoreAfter?:string, bestMoveSan:string|null, bestMoveUci:string|null, bestLine:string,
 *   bestLineUci:string[], sentence:string}>}
 */
export async function reviewMove(engine, fenBefore, moveUci, { history = [] } = {}) {
  const chess = new Chess(fenBefore);
  const mover = chess.turn();
  const move = chess.move({ from: moveUci.slice(0, 2), to: moveUci.slice(2, 4), promotion: moveUci[4] });
  const moveSan = toCzechSan(move.san);
  const fenAfter = chess.fen();

  if (chess.isCheckmate()) {
    return { status: 'mat', moveSan, bestMoveSan: null, bestMoveUci: null, bestLine: '', bestLineUci: [], sentence: 'Mat! Partie skončila.', reasons: [], better: null, terms: [] };
  }
  if (chess.isStalemate()) {
    return {
      status: 'pat', moveSan, bestMoveSan: null, bestMoveUci: null, bestLine: '', bestLineUci: [],
      sentence: 'Pat — remíza. Soupeř nemá žádný tah, ale není v šachu.', reasons: [], better: null, terms: [],
    };
  }

  const before = await engine.analyse(fenBefore);
  const isBest = moveUci === before.bestMove;
  const after = isBest ? { score: mateCloser(before.score, mover), pv: before.pv.slice(1) } : await engine.analyse(fenAfter);

  const graded = gradeMove({ before: before.score, after: after.score, mover, isBest });
  const equal = !isBest && graded.drop < EQUAL_DROP;
  const grade = equal ? 'vyborny' : graded.grade;
  const label = equal ? 'Výborný tah' : graded.label;
  const bestLineUci = before.pv.slice(0, MAX_PLIES);
  const bestLineSan = uciLineToCzechSan(fenBefore, bestLineUci);
  const bestLine = formatLine(fenBefore, bestLineSan);
  const bestMoveSan = before.bestMove ? uciLineToCzechSan(fenBefore, [before.bestMove])[0] ?? null : null;
  const scoreAfter = formatScore(after.score);

  const bestWords = bestMoveSan ? `${bestMoveSan} (${describeSan(bestMoveSan)})` : '';
  let sentence;
  if (equal) sentence = `Výborně. Stejně dobrý je i ${bestWords}.`;
  else if (grade === 'vyborny') sentence = 'Dobře. Tohle je nejlepší tah.';
  else if (grade === 'dobry') sentence = `Dobře. Tohle je jeden z dobrých tahů. Nejpřesnější bylo ${bestWords}.`;
  else sentence = `${label}.`;

  const ex = equal ? { reasons: [], better: null, terms: [] } : explainMove({ fenBefore, moveUci, afterPv: after.pv ?? [], afterScore: after.score, bestLineUci, bestScore: before.score, grade, history });
  const terms = [...ex.terms, 'zapis'].map((k) => GLOSSARY[k]).filter(Boolean);
  // jak chybu potrestat: nejlepší odpověď druhé strany v pozici po chybě
  const bad = !equal && ['nepresnost', 'chyba', 'hruba'].includes(grade);
  const afterLine = after.pv?.length ? after.pv : after.bestMove ? [after.bestMove] : [];
  const punishLineUci = bad ? afterLine.slice(0, MAX_PLIES) : [];
  const punishSans = punishLineUci.length ? uciLineToCzechSan(fenAfter, punishLineUci) : [];
  const punishSan = punishSans[0] ?? null;
  const punishLine = punishSans.length ? formatLine(fenAfter, punishSans) : '';

  return {
    status: 'ok', moveSan, grade, label, scoreAfter, bestMoveSan, bestMoveUci: before.bestMove, bestLine, bestLineUci, sentence,
    reasons: ex.reasons, better: grade === 'dobry' ? null : ex.better, terms,
    punishSan, punishLine, punishLineUci: punishLineUci.slice(0, punishSans.length),
  };
}
