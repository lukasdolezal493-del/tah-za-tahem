import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { findOpening, toEpd } from '../src/openings/lookup.js';
import { translateOpening } from '../src/openings/cz-names.js';

const db = JSON.parse(readFileSync('public/openings.json', 'utf8'));
const history = (...san) => {
  const c = new Chess();
  const fens = [c.fen()];
  san.forEach((m) => { c.move(m); fens.push(c.fen()); });
  return fens;
};

describe('findOpening (skutečná databáze)', () => {
  test('1. e4', () => {
    expect(findOpening(db, history('e4')).nameCz).toBe('Zahájení královým pěšcem');
  });
  test('skotská', () => {
    const r = findOpening(db, history('e4', 'e5', 'Nf3', 'Nc6', 'd4'));
    expect(r.nameCz).toContain('Skotská hra');
    expect(r.eco).toBe('C44');
  });
  test('královský gambit', () => {
    expect(findOpening(db, history('e4', 'e5', 'f4')).nameCz).toContain('Královský gambit');
  });
  test('tah mimo databázi → poslední známé zahájení', () => {
    expect(findOpening(db, history('e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'h5')).nameCz).toContain('Skotská hra');
  });
  test('výchozí pozice → null', () => {
    expect(findOpening(db, history())).toBeNull();
  });
});

describe('findOpening (malá db)', () => {
  test('bere nejpozdější pozici v historii', () => {
    const h = history('e4', 'e5');
    const small = { [toEpd(h[1])]: { eco: 'B00', name: "King's Pawn Game" }, [toEpd(h[2])]: { eco: 'C20', name: "King's Pawn Game" } };
    expect(findOpening(small, h).eco).toBe('C20');
  });
});

describe('translateOpening', () => {
  test.each([
    ['Scotch Game', 'Skotská hra'],
    ['Sicilian Defense: Alapin Variation', 'Sicilská obrana: Alapinova varianta'],
    ['French Defense: Advance Variation', 'Francouzská obrana: postupová varianta'],
    ["Queen's Gambit Declined", 'Odmítnutý dámský gambit'],
    ['Italian Game: Giuoco Piano', 'Italská hra: Giuoco piano (klidná italská hra)'],
    ['Nimzo-Larsen Attack', 'Nimzo-Larsen Attack'],
    ["King's Knight Opening: Normal Variation", 'Zahájení královským jezdcem: normální varianta'],
  ])('%s → %s', (en, cz) => expect(translateOpening(en)).toBe(cz));
});
