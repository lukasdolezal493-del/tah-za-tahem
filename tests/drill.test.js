import { describe, expect, test } from 'vitest';
import { createDrill } from '../src/drill/drill.js';

const lesson = (color, lines) => ({ id: 'l', title: 'L', group: color === 'w' ? 'bile' : 'cerne-e4', color, intro: '', plan: [], lines });
const scotch = { id: 'h', type: 'hlavni', name: 'H', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', comments: { 5: 'Srdce skotské.' } };

describe('dril za bílé', () => {
  test('celá linie bez chyby → ok', () => {
    const d = createDrill(lesson('w', [scotch]), scotch);
    expect(d.opponentMove()).toBeNull(); // bílý (Luky) je na tahu
    expect(d.tryMove('e2e4').ok).toBe(true);
    expect(d.opponentMove().san).toBe('e5');
    expect(d.tryMove('g1f3').ok).toBe(true);
    expect(d.opponentMove().san).toBe('Jc6');
    const r = d.tryMove('d2d4');
    expect(r.ok).toBe(true);
    expect(r.comment).toBe('Srdce skotské.');
    d.opponentMove();
    d.tryMove('f3d4');
    expect(d.state.done).toBe(true);
    expect(d.result()).toBe('ok');
  });

  test('špatný tah: nepostoupí, po 2. chybě ukáže správný tah česky', () => {
    const d = createDrill(lesson('w', [scotch]), scotch);
    d.tryMove('e2e4'); d.opponentMove();
    const r1 = d.tryMove('f1c4');
    expect(r1.ok).toBe(false);
    expect(r1.expectedSan).toBeUndefined();
    expect(d.state.ply).toBe(2);
    const r2 = d.tryMove('b1c3');
    expect(r2.expectedSan).toBe('Jf3');
    expect(r2.expectedWords).toBe('jezdec na f3');
    expect(d.tryMove('g1f3').ok).toBe(true);
    expect(d.result()).toBe('fail');
  });

  test('neplatný tah se nepočítá jako chyba', () => {
    const d = createDrill(lesson('w', [scotch]), scotch);
    const r = d.tryMove('e2e5');
    expect(r.illegal).toBe(true);
    expect(d.state.mistakes).toBe(0);
  });

  test('alternativa z lekce → near', () => {
    const line = { ...scotch, alternatives: { 3: ['Bc4'] } };
    const d = createDrill(lesson('w', [line]), line);
    d.tryMove('e2e4'); d.opponentMove();
    const r = d.tryMove('f1c4');
    expect(r.near).toBe(true);
    expect(r.expectedSan).toBe('Jf3');
    d.tryMove('g1f3'); d.opponentMove(); d.tryMove('d2d4'); d.opponentMove(); d.tryMove('f3d4');
    expect(d.result()).toBe('near');
  });
});

describe('dril za černé', () => {
  const italian = { id: 'h', type: 'hlavni', name: 'H', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6' };
  test('appka táhne první, rošáda soupeře projde', () => {
    const d = createDrill(lesson('b', [italian]), italian);
    expect(d.opponentMove().san).toBe('e4');
    expect(d.tryMove('e7e5').ok).toBe(true);
    d.opponentMove(); d.tryMove('b8c6'); d.opponentMove(); d.tryMove('f8c5');
    expect(d.opponentMove().san).toBe('O-O');
    expect(d.tryMove('g8f6').ok).toBe(true);
    expect(d.state.done).toBe(true);
  });

  test('past: soupeř zahraje chybu, Luky musí trestat', () => {
    const trap = { id: 'p', type: 'past', name: 'P', moves: 'e4 e5 Qh5 Nc6 Bc4 g6 Qxe5+ Nxe5' };
    const d = createDrill(lesson('b', [trap]), trap);
    d.opponentMove(); d.tryMove('e7e5'); d.opponentMove(); d.tryMove('b8c6'); d.opponentMove(); d.tryMove('g7g6');
    expect(d.opponentMove().san).toBe('Dxe5+');
    expect(d.tryMove('c6e5').ok).toBe(true);
    expect(d.result()).toBe('ok');
  });

  test('tah mimo pořadí (Luky není na tahu) se ignoruje', () => {
    const d = createDrill(lesson('b', [italian]), italian);
    expect(d.tryMove('e7e5').ok).toBe(false);
    expect(d.state.mistakes).toBe(0);
  });
});

describe('opravy po kontrole', () => {
  test('tah z jiné linie stejné lekce není chyba', () => {
    const main = { id: 'h', type: 'hlavni', name: 'H', moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7' };
    const trap = { id: 'p', type: 'past', name: 'P', moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5' };
    const l = lesson('b', [main, trap]);
    const d = createDrill(l, trap);
    for (let i = 0; i < 3; i++) { d.opponentMove(); d.tryMove(['d7d5', 'e7e6', 'g8f6'][i]); }
    d.opponentMove(); // Sg5
    const r = d.tryMove('f8e7'); // tah z hlavní linie
    expect(r.ok).toBe(false);
    expect(r.sibling).toBe(true);
    expect(r.expectedSan).toBe('Jbd7');
    expect(d.state.mistakes).toBe(0);
    expect(d.state.nearMisses).toBe(0);
    d.tryMove('b8d7');
    expect(d.result()).toBe('ok');
  });

  test('odhalení správného tahu přidá i komentář „proč"', () => {
    const line = { id: 'h', type: 'hlavni', name: 'H', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', comments: { 3: 'Jezdec útočí na e5.' } };
    const d = createDrill(lesson('w', [line]), line);
    d.tryMove('e2e4'); d.opponentMove();
    d.tryMove('f1c4');
    const r = d.tryMove('b1c3');
    expect(r.why).toBe('Jezdec útočí na e5.');
  });
});
