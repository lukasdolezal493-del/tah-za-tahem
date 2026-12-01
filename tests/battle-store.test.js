import { expect, test } from 'vitest';
import { loadBattles, saveBattle, saveSettings, BATTLE_KEY } from '../src/battle/store.js';
import { newBattle, playMove } from '../src/battle/game.js';

const mem = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const DEF = { pc: null, duo: null, settings: { flip: true, sound: true } };

test('uložené bitvy se načtou zpět', () => {
  const s = mem();
  const pc = playMove(newBattle({ mode: 'pc', myColor: 'w', level: 3 }), 'e2e4').battle;
  const duo = playMove(newBattle({ mode: 'duo' }), 'd2d4').battle;
  saveBattle('pc', pc, s);
  saveBattle('duo', duo, s);
  expect(loadBattles(s)).toEqual({ pc, duo, settings: DEF.settings });
});
test('poškozená data → výchozí stav, nespadne', () => {
  expect(loadBattles(mem({ [BATTLE_KEY]: '{nesmysl' }))).toEqual(DEF);
  expect(loadBattles(mem())).toEqual(DEF);
});
test('nehratelný slot se zahodí, druhý zůstane', () => {
  const duo = playMove(newBattle({ mode: 'duo' }), 'd2d4').battle;
  const s = mem({ [BATTLE_KEY]: JSON.stringify({ pc: { v: 1, mode: 'pc', myColor: 'w', level: 3, uci: ['e2e5'], result: null }, duo }) });
  expect(loadBattles(s)).toEqual({ pc: null, duo, settings: DEF.settings });
});
test('nastavení nezmění sloty', () => {
  const s = mem();
  const pc = newBattle({ mode: 'pc', myColor: 'b', level: 1 });
  saveBattle('pc', pc, s);
  saveSettings({ sound: false }, s);
  expect(loadBattles(s)).toEqual({ pc, duo: null, settings: { flip: true, sound: false } });
});
test('plné úložiště nespadne', () => {
  const s = { getItem: () => null, setItem: () => { throw new Error('quota'); } };
  expect(() => saveBattle('pc', newBattle({ mode: 'pc', level: 2 }), s)).not.toThrow();
});
