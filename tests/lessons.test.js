import { describe, expect, test } from 'vitest';
import { parseLine, validateLesson } from '../src/lessons/schema.js';
import { LESSONS, getLesson } from '../src/lessons/index.js';

const sample = () => ({
  id: 'vzor', title: 'Vzor', group: 'bile', color: 'w', intro: 'Úvod.', plan: ['Bod.'],
  slot: 'bile-e5', option: 'skotska', fallback: ['Jedna.', 'Dvě.'],
  lines: [{ id: 'h', type: 'hlavni', name: 'Hlavní', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', comments: { 5: 'Komentář.' } }],
});

describe('parseLine', () => {
  test('převede SAN na UCI a pozice', () => {
    const r = parseLine('e4 e5 Nf3');
    expect(r.uci).toEqual(['e2e4', 'e7e5', 'g1f3']);
    expect(r.fens).toHaveLength(4);
  });
  test('překlep vyhodí chybu s číslem tahu', () => {
    expect(() => parseLine('e4 e5 Nf9')).toThrow('Neplatný tah 3: Nf9');
  });
  test('rošáda', () => {
    expect(parseLine('e4 e5 Nf3 Nc6 Bc4 Bc5 O-O').uci.at(-1)).toBe('e1g1');
  });
});

describe('validateLesson', () => {
  test('vzorová lekce je v pořádku', () => expect(validateLesson(sample())).toEqual([]));
  test('rozbitá lekce: bez hlavní, 2× špatný komentář, duplicitní id = 4 chyby', () => {
    const l = sample();
    l.lines[0].type = 'odbocka';
    l.lines[0].comments = { 99: 'x' };
    l.lines.push({ ...l.lines[0] });
    expect(validateLesson(l)).toHaveLength(4);
  });
  test('neplatný tah a krátká linie', () => {
    const l = sample();
    l.lines.push({ id: 'p', type: 'past', name: 'P', moves: 'e4 e5 Qh9' });
    l.lines.push({ id: 'k', type: 'odbocka', name: 'K', moves: 'e4 e5' });
    const errs = validateLesson(l);
    expect(errs.join(' ')).toContain('Neplatný tah 3');
    expect(errs.join(' ')).toContain('krátká');
  });
  test('chybějící pole', () => {
    expect(validateLesson({ id: 'x' }).length).toBeGreaterThan(0);
  });
});

describe('všechny lekce', () => {
  test('existují a projdou validací', () => {
    expect(LESSONS.length).toBeGreaterThan(0);
    for (const l of LESSONS) expect(validateLesson(l), l.id).toEqual([]);
  });
  test('id jsou unikátní a getLesson funguje', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    expect(getLesson(LESSONS[0].id)).toBe(LESSONS[0]);
    expect(getLesson('neexistuje')).toBeNull();
  });
});
