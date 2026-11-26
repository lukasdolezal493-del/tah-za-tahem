import { Chess } from 'chess.js';
import { gradeMove, formatScore } from '../engine/grade.js';
import { toCzechSan, uciLineToCzechSan, formatLine } from '../chess/notation.js';
import { explainMove } from './explain.js';
import { GLOSSARY } from './glossary.js';

const MAX_PLIES = 10;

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

  const { grade, label } = gradeMove({ before: before.score, after: after.score, mover, isBest });
  const bestLineUci = before.pv.slice(0, MAX_PLIES);
  const bestLineSan = uciLineToCzechSan(fenBefore, bestLineUci);
  const bestLine = formatLine(fenBefore, bestLineSan);
  const bestMoveSan = before.bestMove ? uciLineToCzechSan(fenBefore, [before.bestMove])[0] ?? null : null;
  const scoreAfter = formatScore(after.score);

  let sentence;
  if (grade === 'vyborny') sentence = 'Dobře. Tohle je nejlepší tah.';
  else if (grade === 'dobry') sentence = `Dobře. Tohle je jeden z dobrých tahů. Nejpřesnější bylo ${bestMoveSan}.`;
  else sentence = `${label}.`;

  const ex = explainMove({ fenBefore, moveUci, afterPv: after.pv ?? [], afterScore: after.score, bestLineUci, bestScore: before.score, grade, history });
  const terms = ex.terms.map((k) => GLOSSARY[k]).filter(Boolean);

  return {
    status: 'ok', moveSan, grade, label, scoreAfter, bestMoveSan, bestMoveUci: before.bestMove, bestLine, bestLineUci, sentence,
    reasons: ex.reasons, better: grade === 'dobry' ? null : ex.better, terms,
  };
}
