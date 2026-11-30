const DIGITS = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];

/** Římské číslo pro stupně (1–39); jinak číslo tak, jak je. */
export function roman(n) {
  if (!Number.isInteger(n) || n < 1 || n > 39) return String(n);
  let out = '';
  let rest = n;
  for (const [v, s] of DIGITS) while (rest >= v) { out += s; rest -= v; }
  return out;
}
