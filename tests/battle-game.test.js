import { describe, expect, test } from 'vitest';
import { newBattle, playMove, undo, resign, turn, isBotTurn, toReview, replay, RESULT_TEXT } from '../src/battle/game.js';
import { Chess } from 'chess.js';

/** Zahraje tahy v SAN (pohodlnější zápis testů) a vrátí { battle, capture } posledního tahu. */
function play(b, sans) {
  let last = { battle: b, capture: null };
  for (const san of sans) {
    const c = replay(last.battle);
    const m = c.move(san);
    last = playMove(last.battle, m.from + m.to + (m.promotion ?? ''));
  }
  return last;
}

describe('stav bitvy', () => {
  test('tah se přidá a původní stav se nezmění', () => {
    const b = newBattle({ mode: 'pc', myColor: 'w', level: 3 });
    const { battle, capture } = playMove(b, 'e2e4');
    expect(battle.uci).toEqual(['e2e4']);
    expect(capture).toBeNull();
    expect(b.uci).toEqual([]);
    expect(turn(battle)).toBe('b');
  });
  test('braní vrátí pole, sebranou figuru a útočníka', () => {
    const { capture } = play(newBattle({ mode: 'duo', myColor: 'w' }), ['e4', 'd5', 'exd5']);
    expect(capture).toEqual({ square: 'd5', piece: 'p', by: 'p' });
  });
  test('mimochodem: pole sebraného pěšce, ne cílové pole', () => {
    const { capture } = play(newBattle({ mode: 'duo', myColor: 'w' }), ['e4', 'a6', 'e5', 'd5', 'exd6']);
    expect(capture).toEqual({ square: 'd5', piece: 'p', by: 'p' });
  });
  test('proměna s braním', () => {
    const { battle, capture } = play(newBattle({ mode: 'duo', myColor: 'w' }), ['a4', 'h5', 'a5', 'h4', 'a6', 'h3', 'axb7', 'hxg2', 'bxa8=Q']);
    expect(capture).toEqual({ square: 'a8', piece: 'r', by: 'p' });
    expect(replay(battle).get('a8')).toEqual({ type: 'q', color: 'w' });
  });
  test('nelegální tah hodí chybu', () => {
    expect(() => playMove(newBattle({ mode: 'duo', myColor: 'w' }), 'e2e5')).toThrow();
  });
  test('mat ukončí partii', () => {
    const { battle } = play(newBattle({ mode: 'duo', myColor: 'w' }), ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'Nf6', 'Qxf7#']);
    expect(battle.result).toEqual({ type: 'mate', winner: 'w' });
    expect(RESULT_TEXT(battle)).toBe('Mat! Vyhrávají bílé.');
    expect(() => playMove(battle, 'a7a6')).toThrow();
  });
  test('mat proti počítači z pohledu hráče', () => {
    const { battle } = play(newBattle({ mode: 'pc', myColor: 'w', level: 1 }), ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'Nf6', 'Qxf7#']);
    expect(RESULT_TEXT(battle)).toBe('Mat! Vyhrál jsi.');
  });
  test('pat a remíza jsou remízy', () => {
    // nejkratší známý pat (Sam Loyd, 10 tahů)
    const { battle } = play(newBattle({ mode: 'duo', myColor: 'w' }), ['e3', 'a5', 'Qh5', 'Ra6', 'Qxa5', 'h5', 'h4', 'Rah6', 'Qxc7', 'f6', 'Qxd7+', 'Kf7', 'Qxb7', 'Qd3', 'Qxb8', 'Qh7', 'Qxc8', 'Kg6', 'Qe6']);
    expect(battle.result).toEqual({ type: 'stalemate', winner: null });
    expect(RESULT_TEXT(battle)).toBe('Pat — remíza.');
  });
  test('vrátit tah proti počítači: zpět na tah hráče', () => {
    const b = newBattle({ mode: 'pc', myColor: 'w', level: 3 });
    expect(undo(play(b, ['e4', 'e5']).battle).uci).toEqual([]);
    expect(undo(play(b, ['e4']).battle).uci).toEqual([]);
    expect(undo(play(b, ['e4', 'e5', 'Nf3', 'Nc6']).battle).uci).toEqual(['e2e4', 'e7e5']);
  });
  test('vrátit tah ve dvou: jeden půltah', () => {
    expect(undo(play(newBattle({ mode: 'duo', myColor: 'w' }), ['e4', 'e5']).battle).uci).toEqual(['e2e4']);
  });
  test('vrácení zruší konec partie, ale ne vzdání', () => {
    const { battle } = play(newBattle({ mode: 'duo', myColor: 'w' }), ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'Nf6', 'Qxf7#']);
    expect(undo(battle).result).toBeNull();
    const r = resign(play(newBattle({ mode: 'pc', myColor: 'w', level: 2 }), ['e4']).battle, 'w');
    expect(r.result).toEqual({ type: 'resign', winner: 'b' });
    expect(RESULT_TEXT(r)).toBe('Vzdal jsi.');
    expect(undo(r)).toBe(r);
  });
  test('na tahu je počítač', () => {
    const b = newBattle({ mode: 'pc', myColor: 'b', level: 3 });
    expect(isBotTurn(b)).toBe(true);
    expect(isBotTurn(playMove(b, 'e2e4').battle)).toBe(false);
    expect(isBotTurn(newBattle({ mode: 'duo', myColor: 'w' }))).toBe(false);
  });
  test('podklad pro rozbor', () => {
    const { battle } = play(newBattle({ mode: 'pc', myColor: 'b', level: 3 }), ['e4', 'e5', 'Nf3']);
    const r = toReview(battle);
    expect(r.fens).toHaveLength(4);
    expect(r.uci).toEqual(['e2e4', 'e7e5', 'g1f3']);
    expect(r.sanEn[0]).toBe('e4');
    expect(r.myColor).toBe('b');
    expect(r.title).toContain('Bitva');
    expect(new Chess(r.fens[3]).turn()).toBe('b');
  });
});
