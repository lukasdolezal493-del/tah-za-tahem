import { expect, test } from 'vitest';
import { findDeviation, moveLabel } from '../src/games/repertoire.js';
import { parseLine } from '../src/lessons/schema.js';
import { LESSONS } from '../src/lessons/index.js';

const game = (moves) => {
  const p = parseLine(moves);
  return { fens: p.fens, uci: p.uci, sanEn: p.san };
};
const white = LESSONS.filter((l) => l.color === 'w');
const black = LESSONS.filter((l) => l.color === 'b');

test('číslo tahu česky', () => {
  const g = game('e4 e5 Nf3');
  expect(moveLabel(g.fens[2], 'Nf3')).toBe('2. Jf3');
  expect(moveLabel(g.fens[1], 'e5')).toBe('1… e5');
});

test('Luky za bílé zahraje 2. Jc3 → odbočil on, nabídne všechny tři cesty repertoáru', () => {
  const r = findDeviation(white, { ...game('e4 e5 Nc3 Nf6 f4'), myColor: 'w' });
  expect(r).toMatchObject({ status: 'odbocka', ply: 3, by: 'ja', played: '2. Jc3' });
  expect(r.expected).toEqual([
    { label: '2. Jf3', lesson: { id: 'skotska', title: 'Skotská hra' } },
    { label: '2. d4', lesson: { id: 'stredova-hra', title: 'Středová hra' } },
    { label: '2. Sc4', lesson: { id: 'strelcova-hra', title: 'Střelcová hra' } },
  ]);
});

test('víc možností ve slotu: 2. d4 i 2. Sc4 jsou podle plánu', () => {
  const choice = { ...defaultChoice() };
  const mine = selectedLessons(white, choice);
  expect(findDeviation(mine, { ...game('e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6'), myColor: 'w' }, { choice }).status).toBe('podle-planu');
  expect(findDeviation(mine, { ...game('e4 e5 Bc4 Nf6 d3 Bc5'), myColor: 'w' }, { choice }).status).toBe('podle-planu');
});

test('jen skotská zaškrtnutá → 2. Sc4 je odbočka, záchranný plán skotské', () => {
  const choice = { ...defaultChoice(), 'bile-e5': ['skotska'] };
  const r = findDeviation(selectedLessons(white, choice), { ...game('e4 e5 Bc4 Nf6'), myColor: 'w' }, { choice });
  expect(r).toMatchObject({ status: 'odbocka', by: 'ja', played: '2. Sc4' });
});

test('odbočka soupeře ve střelcové hře → záchranný plán střelcové hry, ne skotské', () => {
  const r = findDeviation(white, { ...game('e4 e5 Bc4 Nf6 d3 a5'), myColor: 'w' }, { choice: defaultChoice() });
  expect(r).toMatchObject({ status: 'odbocka', by: 'souper' });
  expect(r.fallback).toEqual(LESSONS.find((l) => l.id === 'strelcova-hra').fallback);
});

test('soupeř 1… g6 proti bílým → odbočil soupeř, žádná konkrétní lekce', () => {
  const r = findDeviation(white, { ...game('e4 g6 d4 Bg7'), myColor: 'w' });
  expect(r).toMatchObject({ status: 'odbocka', ply: 2, by: 'souper', played: '1… g6', lesson: null });
});

test('Luky za černé, soupeř 1. g4 → odbočil soupeř hned prvním tahem', () => {
  const r = findDeviation(black, { ...game('g4 e5 Bg2 d5'), myColor: 'b' });
  expect(r).toMatchObject({ status: 'odbocka', ply: 1, by: 'souper', lesson: null });
});

test('celá hlavní linie skotské a dál → podle plánu až do konce lekce', () => {
  const line = white.find((l) => l.id === 'skotska').lines.find((l) => l.type === 'hlavni').moves;
  const n = line.split(' ').length;
  const r = findDeviation(white, { ...game(line + ' a6'), myColor: 'w' });
  expect(r).toMatchObject({ status: 'podle-planu', reason: 'konec-lekce', ply: n, lesson: { id: 'skotska' } });
});

test('partie kratší než lekce → podle plánu do konce partie', () => {
  const r = findDeviation(white, { ...game('e4 e5 Nf3 Nc6 d4'), myColor: 'w' });
  expect(r).toMatchObject({ status: 'podle-planu', reason: 'konec-partie', ply: 5, lesson: { id: 'skotska' } });
});

test('přehozené pořadí tahů, které vede do stejné pozice, není odbočka', () => {
  const lesson = { id: 'l', title: 'L', color: 'b', lines: [{ id: 'h', type: 'hlavni', moves: 'd4 d5 Bf4 Nf6 Nf3 e6 e3 c5' }] };
  const r = findDeviation([lesson], { ...game('d4 d5 Nf3 Nf6 Bf4 e6 e3 c5'), myColor: 'b' });
  expect(r).toMatchObject({ status: 'podle-planu', reason: 'konec-partie' });
  const r2 = findDeviation([lesson], { ...game('d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6'), myColor: 'b' });
  expect(r2).toMatchObject({ status: 'odbocka', ply: 8, by: 'ja', played: '4… Sd6', expected: [{ label: '4… c5' }] });
  const r3 = findDeviation([lesson], { ...game('d4 d5 c4 e6 Nc3 Nf6'), myColor: 'b' });
  expect(r3).toMatchObject({ status: 'odbocka', ply: 3, by: 'souper', played: '2. c4' });
});

test('past z lekce zahraná soupeřem je pořád v plánu', () => {
  const lesson = LESSONS.find((l) => l.lines.some((x) => x.type === 'past'));
  const past = lesson.lines.find((x) => x.type === 'past');
  const r = findDeviation(LESSONS.filter((l) => l.color === lesson.color), { ...game(past.moves), myColor: lesson.color });
  expect(r.status).toBe('podle-planu');
});

test('žádné lekce pro barvu → bez lekce', () => {
  expect(findDeviation([], { ...game('e4 e5'), myColor: 'w' })).toMatchObject({ status: 'bez-lekce', fallback: expect.any(Array) });
});

test('soupeř odbočí, když jsou ve hře dvě lekce → seznam lekcí', () => {
  const r = findDeviation(black, { ...game('d4 d5 e3 Nc6'), myColor: 'b' });
  expect(r).toMatchObject({ status: 'odbocka', ply: 3, by: 'souper', lesson: null });
  expect(r.lessons.map((l) => l.id).sort()).toEqual(['odmitnuty-damsky-gambit', 'proti-londynskemu']);
});

test('partie skončí během hledání návratu do lekce → odbočka, ne „podle plánu“', () => {
  const lesson = { id: 'l', title: 'L', color: 'b', lines: [{ id: 'h', type: 'hlavni', moves: 'd4 d5 Bf4 Nf6 Nf3 e6 e3 c5' }] };
  // přehozené pořadí, ale partie končí přesně v pozici z lekce → návrat nelze potvrdit
  const r = findDeviation([lesson], { ...game('d4 d5 Nf3 Nf6 Bf4'), myColor: 'b' });
  expect(r).toMatchObject({ status: 'odbocka', ply: 3, by: 'souper' });
});

test('partie z vlastní pozice (FEN) → jiná pozice, ne „nemáme lekce“', () => {
  const fen = '8/P7/8/8/8/8/8/k6K w - - 0 1';
  expect(findDeviation(white, { fens: [fen, '8/8/8/8/8/8/8/k6K b - - 0 1'], uci: ['a7a8q'], sanEn: ['a8=Q'], myColor: 'w' })).toEqual({ status: 'jina-pozice' });
});

// --- Task 4: výběr repertoáru, četnost a záchranný plán ---
import { SLOTS, GENERAL_PRINCIPLES } from '../src/lessons/slots.js';
import { defaultChoice, selectedLessons } from '../src/repertoire/choice.js';
import { toEpd } from '../src/openings/lookup.js';

const optFallback = (slot, opt) => SLOTS.find((s) => s.id === slot).options.find((o) => o.id === opt).fallback;

test('soupeř 2. Jc3 proti 1… e5 (sdílená pozice) → plán možnosti 1… e5', () => {
  const r = findDeviation(black, { ...game('e4 e5 Nc3 Nf6'), myColor: 'b' });
  expect(r).toMatchObject({ status: 'odbocka', by: 'souper', lesson: null });
  expect(r.fallback).toEqual(optFallback('cerne-e4', 'e5'));
});

test('soupeř 1. c4 → plán zbytkového slotu za černé', () => {
  const r = findDeviation(black, { ...game('c4 e5 Nc3 Nf6'), myColor: 'b' });
  expect(r.fallback).toEqual(SLOTS.find((s) => s.id === 'cerne-ostatni').fallback);
});

test('odbočka soupeře v konkrétní lekci → plán té lekce', () => {
  const r = findDeviation(white, { ...game('e4 e5 Nf3 Nc6 d4 Bb4 c3'), myColor: 'w' });
  expect(r.lesson.id).toBe('skotska');
  expect(r.fallback).toEqual(white.find((l) => l.id === 'skotska').fallback);
});

test('slot, který hráč nehraje → mimo repertoár', () => {
  const choice = { ...defaultChoice(), 'cerne-d4': [] };
  const r = findDeviation(black.filter((l) => l.slot !== 'cerne-d4'), { ...game('d4 d5 c4 e6'), myColor: 'b' }, { choice });
  expect(r).toMatchObject({ status: 'mimo-repertoar', slot: { id: 'cerne-d4' } });
});

test('četnost tahu soupeře ze statistik', () => {
  const g = game('e4 e5 Nc3 Nf6');
  const stats = { [toEpd(g.fens[2])]: { total: 100, moves: { b1c3: 0.12 } } };
  expect(findDeviation(black, { ...g, myColor: 'b' }, { stats }).share).toBe(0.12);
  expect(findDeviation(black, { ...g, myColor: 'b' }).share).toBeUndefined();
});

test('obecné zásady existují', () => expect(GENERAL_PRINCIPLES.length).toBeGreaterThanOrEqual(3));

test('partie za bílé 1. d4 s nezaškrtnutým Jobava → mimo repertoár', async () => {
  const { slotForMoves } = await import('../src/lessons/slots.js');
  const { defaultChoice } = await import('../src/repertoire/choice.js');
  const { findDeviation: fd } = await import('../src/games/repertoire.js');
  expect(slotForMoves(['d4', 'd5', 'Nc3'], 'w').id).toBe('bile-d4');
  expect(slotForMoves(['c4', 'e5'], 'w').id).toBe('bile-ostatni');
  const { parseLine } = await import('../src/lessons/schema.js');
  const p = parseLine('d4 d5 Nc3 Nf6 Bf4');
  const game = { fens: p.fens, uci: p.uci, sanEn: p.san, myColor: 'w' };
  expect(fd([], game, { choice: defaultChoice() }).status).toBe('mimo-repertoar');
});
