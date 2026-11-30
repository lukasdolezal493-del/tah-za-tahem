import { describe, expect, test } from 'vitest';
import { Chess } from 'chess.js';
import { reviewMove } from '../src/analysis/review.js';

const START = new Chess().fen();
const fenAfter = (fen, uci) => {
  const c = new Chess(fen);
  c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  return c.fen();
};
const fenOf = (...san) => {
  const c = new Chess();
  san.forEach((m) => c.move(m));
  return c.fen();
};

/** Falešný engine: vrací připravené výsledky podle FEN, počítá volání. */
function fakeEngine(table) {
  return {
    calls: [],
    async analyse(fen) {
      this.calls.push(fen);
      const r = table[fen];
      if (!r) throw new Error('neznámá pozice v testu: ' + fen);
      return r;
    },
  };
}

describe('reviewMove', () => {
  test('nejlepší tah → výborný', async () => {
    const eng = fakeEngine({ [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv: ['e2e4', 'e7e5'] } });
    const r = await reviewMove(eng, START, 'e2e4');
    expect(r.status).toBe('ok');
    expect(r.grade).toBe('vyborny');
    expect(r.moveSan).toBe('e4');
    expect(r.sentence).toContain('nejlepší');
  });

  test('visící dáma → hrubá chyba s lepším tahem a variantou', async () => {
    const before = fenOf('e4', 'e5');
    const after = fenAfter(before, 'd1g4');
    const eng = fakeEngine({
      [before]: { bestMove: 'g1f3', score: { cp: 20 }, pv: ['g1f3', 'b8c6', 'f1b5', 'a7a6'] },
      [after]: { bestMove: 'd7d5', score: { cp: -800 }, pv: ['d7d5'] },
    });
    const r = await reviewMove(eng, before, 'd1g4');
    expect(r.grade).toBe('hruba');
    expect(r.moveSan).toBe('Dg4');
    expect(r.bestMoveSan).toBe('Jf3');
    expect(r.bestLine).toBe('2. Jf3 Jc6 3. Sb5 a6');
    expect(r.better).toContain('Lepší bylo Jf3');
    expect(r.sentence).toBe('Hrubá chyba.');
    expect(r.better).toContain('2. Jf3 Jc6 3. Sb5 a6');
    expect(r.scoreAfter).toBe('−8,0');
  });

  test('mat → status mat bez lepšího tahu a bez druhého rozboru', async () => {
    const before = fenOf('e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6');
    const eng = fakeEngine({ [before]: { bestMove: 'h5f7', score: { mate: 1 }, pv: ['h5f7'] } });
    const r = await reviewMove(eng, before, 'h5f7');
    expect(r.status).toBe('mat');
    expect(r.bestMoveSan).toBeNull();
    expect(r.moveSan).toBe('Dxf7#');
  });

  test('pat → status pat', async () => {
    const before = 'k7/8/2Q5/8/8/8/8/7K w - - 0 1';
    const eng = fakeEngine({ [before]: { bestMove: 'c6c7', score: { cp: 900 }, pv: ['c6c7'] } });
    const r = await reviewMove(eng, before, 'c6b6');
    expect(r.status).toBe('pat');
    expect(r.bestMoveSan).toBeNull();
  });

  test('proměna pěšce', async () => {
    const before = '8/P7/8/8/8/8/8/k6K w - - 0 1';
    const eng = fakeEngine({ [before]: { bestMove: 'a7a8q', score: { mate: 5 }, pv: ['a7a8q'] } });
    const r = await reviewMove(eng, before, 'a7a8q');
    expect(r.moveSan.startsWith('a8=D')).toBe(true);
  });

  test('varianta se ořízne na 10 půltahů', async () => {
    const pv = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5', 'a7a6', 'b5a4', 'g8f6', 'e1g1', 'f8e7', 'f1e1', 'b7b5', 'a4b3', 'd7d6'];
    const eng = fakeEngine({ [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv } });
    const r = await reviewMove(eng, START, 'e2e4');
    expect(r.bestLineUci).toHaveLength(10);
  });
});

test('dobrý tah zmíní i nejpřesnější tah', async () => {
  const after = fenAfter(START, 'd2d4');
  const eng = fakeEngine({
    [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv: ['e2e4'] },
    [after]: { bestMove: 'd7d5', score: { cp: -20 }, pv: ['d7d5'] },
  });
  const r = await reviewMove(eng, START, 'd2d4');
  expect(r.grade).toBe('dobry');
  expect(r.sentence).toContain('Nejpřesnější bylo e4');
});

test('po nejlepším tahu se počet tahů do matu sníží', async () => {
  const before = '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1';
  const eng = fakeEngine({ [before]: { bestMove: 'a1a8', score: { mate: 1 }, pv: ['a1a8'] } });
  const r = await reviewMove(eng, before, 'a1a8');
  expect(r.status).toBe('mat');
});

test('nejlepší tah s matem za 3 → po tahu mat za 2', async () => {
  const eng = fakeEngine({ [START]: { bestMove: 'e2e4', score: { mate: 3 }, pv: ['e2e4'] } });
  const r = await reviewMove(eng, START, 'e2e4');
  expect(r.scoreAfter).toBe('bílý dá mat za 2');
});

describe('vysvětlení v rozboru', () => {
  test('visící dáma → důvod, lepší tah a slovníček', async () => {
    const before = fenOf('e4', 'd5');
    const after = fenAfter(before, 'd1g4');
    const eng = fakeEngine({
      [before]: { bestMove: 'e4d5', score: { cp: 30 }, pv: ['e4d5', 'd8d5'] },
      [after]: { bestMove: 'c8g4', score: { cp: -900 }, pv: ['c8g4'] },
    });
    const r = await reviewMove(eng, before, 'd1g4', { history: ['e2e4', 'd7d5'] });
    expect(r.reasons[0]).toContain('nekrytou dámu');
    expect(r.better).toContain('Lepší bylo exd5');
    expect(r.terms[0].term).toBe('Nekrytá figura');
    expect(r.sentence).toBe('Hrubá chyba.');
  });

  test('výborný tah: žádné důvody ani lepší tah', async () => {
    const eng = fakeEngine({ [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv: ['e2e4'] } });
    const r = await reviewMove(eng, START, 'e2e4');
    expect(r.reasons).toEqual([]);
    expect(r.better).toBeNull();
    expect(r.terms.map((x) => x.term)).toEqual(['Zápis tahů']);
  });
});

describe('rovnocenné tahy', () => {
  test('tah skoro stejně dobrý jako nejlepší → výborný, „stejně dobrý je i"', async () => {
    const after = fenAfter(START, 'd2d4');
    const eng = fakeEngine({
      [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv: ['e2e4'] },
      [after]: { bestMove: 'd7d5', score: { cp: 26 }, pv: ['d7d5'] },
    });
    const r = await reviewMove(eng, START, 'd2d4');
    expect(r.grade).toBe('vyborny');
    expect(r.sentence).toBe('Výborně. Stejně dobrý je i e4 (pěšec na e4).');
    expect(r.better).toBeNull();
  });

  test('dobrý tah uvede lepší tah i slovy', async () => {
    const after = fenAfter(START, 'd2d4');
    const eng = fakeEngine({
      [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv: ['e2e4'] },
      [after]: { bestMove: 'd7d5', score: { cp: -20 }, pv: ['d7d5'] },
    });
    const r = await reviewMove(eng, START, 'd2d4');
    expect(r.grade).toBe('dobry');
    expect(r.sentence).toContain('Nejpřesnější bylo e4 (pěšec na e4)');
  });

  test('v pojmech je vždy vysvětlení zápisu tahů', async () => {
    const eng = fakeEngine({ [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv: ['e2e4'] } });
    const r = await reviewMove(eng, START, 'e2e4');
    expect(r.terms.map((t) => t.term)).toContain('Zápis tahů');
  });
});

describe('trest chyby', () => {
  test('chyba → nejlepší odpověď soupeře a pokračování z pozice po chybě', async () => {
    const before = fenOf('e4', 'e5');
    const after = fenAfter(before, 'd1g4');
    const eng = fakeEngine({
      [before]: { bestMove: 'g1f3', score: { cp: 20 }, pv: ['g1f3', 'b8c6'] },
      [after]: { bestMove: 'd7d5', score: { cp: -800 }, pv: ['d7d5', 'g4d1', 'c8g4'] },
    });
    const r = await reviewMove(eng, before, 'd1g4');
    expect(r.punishSan).toBe('d5');
    expect(r.punishLineUci).toEqual(['d7d5', 'g4d1', 'c8g4']);
    expect(r.punishLine).toBe('2… d5 3. Dd1 Sg4');
  });
  test('dobrý tah → žádný trest', async () => {
    const eng = fakeEngine({ [START]: { bestMove: 'e2e4', score: { cp: 30 }, pv: ['e2e4', 'e7e5'] } });
    const r = await reviewMove(eng, START, 'e2e4');
    expect(r.punishSan ?? null).toBeNull();
  });
});

test('trest i bez varianty (jen bestMove)', async () => {
  const before = fenOf('e4', 'e5');
  const after = fenAfter(before, 'd1g4');
  const eng = fakeEngine({
    [before]: { bestMove: 'g1f3', score: { cp: 20 }, pv: ['g1f3'] },
    [after]: { bestMove: 'd7d5', score: { cp: -800 }, pv: [] },
  });
  const r = await reviewMove(eng, before, 'd1g4');
  expect(r.punishSan).toBe('d5');
});
