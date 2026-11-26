import { describe, expect, test } from 'vitest';
import { Chess } from 'chess.js';
import { materialBalance, materialSwing, hangingPieces, forkAfter, pinsAgainst, VALUE, PIECE_NAME } from '../src/analysis/detect.js';

const fenOf = (...san) => { const c = new Chess(); san.forEach((m) => c.move(m)); return c.fen(); };

test('konstanty', () => {
  expect(VALUE).toEqual({ p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 });
  expect(PIECE_NAME.q).toBe('dámu');
});

describe('materiál', () => {
  test('výchozí pozice = 0', () => expect(materialBalance(new Chess().fen())).toBe(0));
  test('po 1.e4 d5 2.exd5 = +1', () => expect(materialBalance(fenOf('e4', 'd5', 'exd5'))).toBe(1));
  test('Jxe5 dxe5 = −2 pro bílého', () => {
    expect(materialSwing('rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3', ['f3e5', 'd6e5'])).toBe(-2);
  });
  test('z pohledu černého na tahu', () => {
    // černý bere pěšce e4 jezdcem zadarmo
    expect(materialSwing('rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1', ['f6e4'])).toBe(1);
  });
  test('proměna = +8', () => expect(materialSwing('8/P7/8/8/8/8/8/k6K w - - 0 1', ['a7a8q'])).toBe(8));
  test('rošáda a neplatný tah ve variantě nespadnou', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    expect(materialSwing(fen, ['e1g1', 'e8c8', 'zz99'])).toBe(0);
  });
  test('počítá nejvýš 4 půltahy', () => {
    const fen = fenOf('e4', 'd5');
    expect(materialSwing(fen, ['e4d5', 'd8d5', 'b1c3', 'd5a2', 'a1a2'], 4)).toBe(-1); // 5. půltah (Vxa2) se nepočítá
  });
});

describe('hangingPieces', () => {
  test('dáma na g4 napadená střelcem', () => {
    expect(hangingPieces(fenOf('e4', 'd5', 'Qg4'), 'w')).toEqual([{ square: 'g4', type: 'q' }]);
  });
  test('výchozí pozice nic', () => expect(hangingPieces(new Chess().fen(), 'w')).toEqual([]));
  test('krytý jezdec napadený pěšcem visí', () => {
    expect(hangingPieces('4k3/8/3p4/4N3/3P4/8/8/4K3 w - - 0 1', 'w')).toEqual([{ square: 'e5', type: 'n' }]);
  });
  test('krytý jezdec napadený jezdcem nevisí', () => {
    expect(hangingPieces('4k3/8/5n2/3N4/4P3/8/8/4K3 w - - 0 1', 'w')).toEqual([]);
  });
});

describe('forkAfter', () => {
  test('jezdec e6 napadne dámu c7 i věž g7', () => {
    // ověřeno v chess.js: e6 není napaden dámou, věží ani králem
    const f = forkAfter('4k3/2q3r1/8/8/3N4/8/8/4K3 w - - 0 1', 'd4e6');
    expect(f.type).toBe('n');
    expect(f.square).toBe('e6');
    expect(f.targets.map((t) => t.type)).toEqual(['q', 'r']);
  });
  test('napadení jedné figury není vidlička', () => {
    expect(forkAfter('4k3/2q5/8/8/3N4/8/8/4K3 w - - 0 1', 'd4e6')).toBeNull();
  });
  test('šach + věž je vidlička (král první)', () => {
    const f = forkAfter('r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', 'b5c7');
    expect(f.targets.map((x) => x.type)).toEqual(['k', 'r']);
  });
});

describe('pinsAgainst', () => {
  test('jezdec d2 přivázaný střelcem b4', () => {
    expect(pinsAgainst('4k3/8/8/8/1b6/8/3N4/4K3 w - - 0 1', 'w')).toEqual([{ square: 'd2', type: 'n', by: 'b4' }]);
  });
  test('jezdec na b4 neváže', () => {
    expect(pinsAgainst('4k3/8/8/8/1n6/8/3N4/4K3 w - - 0 1', 'w')).toEqual([]);
  });
});

describe('forkAfter — falešné vidličky', () => {
  test('kryté cíle napadené dámou nejsou vidlička', () => {
    // černá dáma bere d5, napadne jezdce c4 a střelce e4, oba kryté pěšci
    expect(forkAfter('3qk3/8/8/3P4/2N1B3/1P3P2/8/4K1n1 b - - 0 1', 'd8d5')).toBeNull();
  });
  test('jezdec, kterého lze vzít pěšcem, nedělá vidličku', () => {
    expect(forkAfter('4k3/1b1b4/1pp1p3/8/8/3N4/8/4K3 w - - 0 1', 'd3c5')).toBeNull();
  });
  test('jezdec napadající dražší figury je vidlička, i když jsou kryté', () => {
    const f = forkAfter('5k2/2q3r1/8/8/3N4/8/8/4K3 w - - 0 1', 'd4e6');
    expect(f.targets.map((x) => x.type)).toEqual(['k', 'q', 'r']);
  });
});
