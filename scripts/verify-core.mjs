// Jádro ověření lekcí: najde tahy, které se Luky učí, a které jsou podle enginu chyba.
import { parseLine } from '../src/lessons/schema.js';
import { winPercent } from '../src/engine/grade.js';

export const MAX_DROP = 5;

/** Vrátí seznam problémů [{ply, san, problem}] pro tahy strany `learner`. */
export async function checkLine({ line, learner, evaluate }) {
  const { san, uci, fens } = parseLine(line.moves);
  const problems = [];
  for (let i = 0; i < san.length; i++) {
    const turn = fens[i].split(' ')[1];
    if (turn !== learner) continue;
    const before = await evaluate(fens[i]);
    if (before.bestMove === uci[i]) continue;
    const after = await evaluate(fens[i + 1]);
    const own = (s) => (learner === 'w' ? winPercent(s) : 100 - winPercent(s));
    const drop = own(before.score) - own(after.score);
    if (drop >= MAX_DROP) {
      problems.push({ ply: i + 1, san: san[i], problem: `pokles ${drop.toFixed(1)} %, engine chce ${before.bestMove}` });
    }
  }
  return problems;
}
