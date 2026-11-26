import { describe, expect, test } from 'vitest';
import { Chess } from 'chess.js';
import { explainMove } from '../src/analysis/explain.js';
import { GLOSSARY } from '../src/analysis/glossary.js';

const fenOf = (...san) => { const c = new Chess(); san.forEach((m) => c.move(m)); return c.fen(); };
const START = new Chess().fen();
const base = { afterPv: [], afterScore: { cp: 0 }, bestLineUci: [], bestScore: { cp: 0 }, grade: 'chyba', history: [] };

describe('GLOSSARY', () => {
  test('obsahuje všechny pojmy', () => {
    for (const k of ['nekryta', 'vidlicka', 'vazba', 'mat', 'vyvoj', 'rosada', 'tempo', 'stred']) {
      expect(GLOSSARY[k].term.length).toBeGreaterThan(2);
      expect(GLOSSARY[k].text.length).toBeGreaterThan(20);
    }
  });
});

describe('proč byl tah horší', () => {
  test('přehlédnutý mat má přednost', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('f3', 'e5'), moveUci: 'g2g4', afterPv: ['d8h4'], afterScore: { mate: -1 }, grade: 'hruba', bestLineUci: ['e2e4'] });
    expect(r.reasons[0]).toContain('Přehlédl jsi mat');
    expect(r.reasons[0]).toContain('Dh4#');
    expect(r.terms).toContain('mat');
  });

  test('nekrytá dáma', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'd5'), moveUci: 'd1g4', afterPv: ['c8g4'], afterScore: { cp: -900 }, grade: 'hruba' });
    expect(r.reasons[0]).toContain('Nechal jsi nekrytou dámu na g4');
    expect(r.terms).toContain('nekryta');
  });

  test('jezdec za pěšce: nekrytý jezdec na e5', () => {
    const r = explainMove({ ...base, fenBefore: 'rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3', moveUci: 'f3e5', afterPv: ['d6e5'], afterScore: { cp: -200 }, grade: 'hruba' });
    expect(r.reasons[0]).toBe('Nechal jsi nekrytého jezdce na e5 — soupeř ho vezme.');
  });

  test('rovná výměna (jezdec za jezdce) se nehlásí jako chyba v materiálu', () => {
    const r = explainMove({ ...base, fenBefore: '4k3/8/3p4/4n3/8/5N2/8/4K3 w - - 0 30', moveUci: 'f3e5', afterPv: ['d6e5'], afterScore: { cp: 0 }, grade: 'nepresnost' });
    expect(r.reasons.join(' ')).not.toContain('nekryt');
    expect(r.reasons.join(' ')).not.toContain('materiál');
  });

  test('ztráta jednoho pěšce se jako ztráta materiálu nehlásí', () => {
    // bílý zahraje a3, černý vezme pěšce e4 jezdcem
    const r = explainMove({ ...base, fenBefore: 'rnbqkb1r/pppppppp/5n2/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 30', moveUci: 'a2a3', afterPv: ['f6e4', 'g1f3', 'e4f6'], afterScore: { cp: -100 }, grade: 'chyba' });
    expect(r.reasons.join(' ')).not.toContain('materiál');
  });

  test('ztráta materiálu ve variantě (krytý jezdec napadený pěšcem)', () => {
    const r = explainMove({ ...base, fenBefore: '4k3/8/3p4/4N3/3P4/8/7P/4K3 w - - 0 30', moveUci: 'h2h3', afterPv: ['d6e5', 'd4e5'], afterScore: { cp: -200 }, grade: 'chyba' });
    expect(r.reasons[0]).toBe('Po 30… dxe5 31. dxe5 přijdeš o materiál (zhruba 2 pěšce).');
  });

  test('soupeřova vidlička', () => {
    const r = explainMove({ ...base, fenBefore: '4k3/8/8/8/1n6/8/7P/R3K3 w - - 0 1', moveUci: 'h2h3', afterPv: ['b4c2'], afterScore: { cp: -500 }, grade: 'hruba' });
    expect(r.reasons[0]).toContain('Jc2');
    expect(r.reasons[0]).toContain('jezdec napadne najednou krále a věž');
    expect(r.terms).toContain('vidlicka');
  });

  test('vazba vzniklá tahem', () => {
    const r = explainMove({ ...base, fenBefore: '4k3/8/8/8/1b6/8/3N4/3K4 w - - 0 20', moveUci: 'd1e1', grade: 'nepresnost' });
    expect(r.reasons[0]).toContain('jezdec na d2 je teď přivázaný ke králi');
    expect(r.terms).toContain('vazba');
  });

  test('prázdná varianta soupeře nespadne', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'e5', 'Nf3', 'Nc6'), moveUci: 'd2d3', bestLineUci: ['f1b5', 'a7a6'] });
    expect(r.reasons).toEqual([]);
    expect(r.better).toContain('Lepší bylo Sb5');
  });

  test('nejvýš 3 důvody', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('f3', 'e5'), moveUci: 'g2g4', afterPv: ['d8h4'], afterScore: { mate: -1 }, grade: 'hruba' });
    expect(r.reasons.length).toBeLessThanOrEqual(3);
  });
});

describe('zásady zahájení', () => {
  test('brzký výpad dámou', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'e5'), moveUci: 'd1h5', grade: 'nepresnost', afterPv: ['b8c6'] });
    expect(r.reasons.join(' ')).toContain('Brzký výpad dámou');
    expect(r.terms).toEqual(expect.arrayContaining(['tempo', 'vyvoj']));
  });
  test('ztráta rošády tahem krále', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'e5'), moveUci: 'e1e2', grade: 'chyba' });
    expect(r.reasons.join(' ')).toContain('přišel o rošádu');
    expect(r.terms).toContain('rosada');
  });
  test('pěšec f oslabuje krále', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'e5'), moveUci: 'f2f3', grade: 'nepresnost' });
    expect(r.reasons.join(' ')).toContain('pěšcem f');
  });
  test('okrajový pěšec zdržuje vývoj', () => {
    const r = explainMove({ ...base, fenBefore: START, moveUci: 'h2h4', grade: 'nepresnost' });
    expect(r.reasons.join(' ')).toContain('Okrajové tahy');
    expect(r.terms).toEqual(expect.arrayContaining(['vyvoj', 'stred']));
  });
  test('stejná figura podruhé', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('Nf3', 'd5'), moveUci: 'f3g5', grade: 'nepresnost', history: ['g1f3', 'd7d5'] });
    expect(r.reasons.join(' ')).toContain('stejnou figurou podruhé');
  });
  test('u dobrého tahu se zásady nehlásí', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'e5'), moveUci: 'd1h5', grade: 'dobry' });
    expect(r.reasons).toEqual([]);
  });
  test('po 10. tahu se zásady nehlásí', () => {
    const fen = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 11';
    const r = explainMove({ ...base, fenBefore: fen, moveUci: 'd1h5', grade: 'nepresnost' });
    expect(r.reasons).toEqual([]);
  });
});

describe('co přináší lepší tah', () => {
  test('mat', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('f3', 'e5', 'g4'), moveUci: 'b8c6', bestLineUci: ['d8h4'], bestScore: { mate: -1 } });
    expect(r.better).toContain('Lepší bylo Dh4#');
    expect(r.better).toContain('vede k matu');
  });
  test('zisk dámy', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'd5', 'Qg4'), moveUci: 'a7a6', bestLineUci: ['c8g4'], bestScore: { cp: -900 } });
    expect(r.better).toContain('Lepší bylo Sxg4 — získáš dámu');
  });
  test('vidlička', () => {
    const r = explainMove({ ...base, fenBefore: '4k3/2q3r1/8/8/3N4/8/7P/4K3 w - - 0 1', moveUci: 'h2h3', bestLineUci: ['d4e6'], bestScore: { cp: 500 } });
    expect(r.better).toContain('Lepší bylo Je6 — jezdec napadne najednou dámu a věž');
    expect(r.terms).toContain('vidlicka');
  });
  test('obecně + pokračování', () => {
    const r = explainMove({ ...base, fenBefore: fenOf('e4', 'e5', 'Nf3', 'Nc6'), moveUci: 'd2d3', bestLineUci: ['f1b5', 'a7a6'] });
    expect(r.better).toBe('Lepší bylo Sb5 — drží pozici lépe. Pokračování: 3. Sb5 a6.');
  });
  test('u výborného tahu žádné „lepší"', () => {
    const r = explainMove({ ...base, fenBefore: START, moveUci: 'e2e4', bestLineUci: ['e2e4'], grade: 'vyborny' });
    expect(r.better).toBeNull();
  });
});
