/**
 * Score = { cp?: number, mate?: number }, vždy z pohledu bílého.
 */

const LABELS = {
  vyborny: 'Výborný tah',
  dobry: 'Dobrý tah',
  nepresnost: 'Nepřesnost',
  chyba: 'Chyba',
  hruba: 'Hrubá chyba',
};

/** Šance bílého na výhru v procentech (vzorec jako lichess). */
export function winPercent(score) {
  if (score.mate !== undefined) return score.mate > 0 ? 100 : 0;
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * score.cp)) - 1);
}

/** Známka tahu podle poklesu šance hráče, který táhl. */
export function gradeMove({ before, after, mover, isBest }) {
  const sign = mover === 'w' ? 1 : -1;
  const own = (s) => (sign === 1 ? winPercent(s) : 100 - winPercent(s));
  const drop = Math.max(0, own(before) - own(after));
  let grade;
  if (isBest) grade = 'vyborny';
  else if (drop < 5) grade = 'dobry';
  else if (drop < 10) grade = 'nepresnost';
  else if (drop < 20) grade = 'chyba';
  else grade = 'hruba';
  return { grade, label: LABELS[grade], drop };
}

/** Hodnocení pro člověka: +0,8 / −1,5 / mat za 3. */
export function formatScore(score) {
  if (score.mate !== undefined) {
    return score.mate > 0 ? `bílý dá mat za ${score.mate}` : `černý dá mat za ${-score.mate}`;
  }
  const v = Math.round(score.cp / 10) / 10;
  if (v === 0) return '0,0';
  const txt = Math.abs(v).toFixed(1).replace('.', ',');
  return (v > 0 ? '+' : '−') + txt;
}
