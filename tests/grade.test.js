import { describe, expect, test } from 'vitest';
import { winPercent, gradeMove, formatScore } from '../src/engine/grade.js';

describe('winPercent', () => {
  test('vyrovnaná pozice = 50 %', () => expect(winPercent({ cp: 0 })).toBe(50));
  test('+1 pěšec ≈ 59,1 %', () => expect(winPercent({ cp: 100 })).toBeCloseTo(59.1, 1));
  test('−1 pěšec ≈ 40,9 %', () => expect(winPercent({ cp: -100 })).toBeCloseTo(40.9, 1));
  test('mat pro bílého = 100 %', () => expect(winPercent({ mate: 3 })).toBe(100));
  test('mat pro černého = 0 %', () => expect(winPercent({ mate: -2 })).toBe(0));
});

describe('gradeMove', () => {
  test('bílý pustí výhodu na −4 → hrubá chyba', () => {
    const r = gradeMove({ before: { cp: 30 }, after: { cp: -400 }, mover: 'w', isBest: false });
    expect(r.grade).toBe('hruba');
    expect(r.label).toBe('Hrubá chyba');
  });
  test('černý pustí 1,5 pěšce → chyba', () => {
    const r = gradeMove({ before: { cp: 0 }, after: { cp: 150 }, mover: 'b', isBest: false });
    expect(r.drop).toBeCloseTo(13.5, 0);
    expect(r.grade).toBe('chyba');
  });
  test('zahozený vynucený mat → hrubá chyba', () => {
    const r = gradeMove({ before: { mate: 2 }, after: { cp: 300 }, mover: 'w', isBest: false });
    expect(r.grade).toBe('hruba');
  });
  test('nejlepší tah → výborný', () => {
    const r = gradeMove({ before: { cp: 20 }, after: { cp: -10 }, mover: 'w', isBest: true });
    expect(r.grade).toBe('vyborny');
    expect(r.label).toBe('Výborný tah');
  });
  test('malý pokles → dobrý', () => {
    expect(gradeMove({ before: { cp: 20 }, after: { cp: 0 }, mover: 'w', isBest: false }).grade).toBe('dobry');
  });
  test('pokles 5–10 → nepřesnost', () => {
    expect(gradeMove({ before: { cp: 0 }, after: { cp: -100 }, mover: 'w', isBest: false }).grade).toBe('nepresnost');
  });
  test('zlepšení se nepočítá jako záporný pokles', () => {
    expect(gradeMove({ before: { cp: 0 }, after: { cp: 100 }, mover: 'w', isBest: false }).drop).toBe(0);
  });
});

describe('formatScore', () => {
  test.each([
    [{ cp: 80 }, '+0,8'],
    [{ cp: -150 }, '−1,5'],
    [{ cp: 0 }, '0,0'],
    [{ mate: 3 }, 'bílý dá mat za 3'],
    [{ mate: -3 }, 'černý dá mat za 3'],
  ])('%o → %s', (s, txt) => expect(formatScore(s)).toBe(txt));
});
