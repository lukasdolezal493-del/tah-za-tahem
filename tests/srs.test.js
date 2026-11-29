import { describe, expect, test } from 'vitest';
import { INTERVALS_DAYS, loadProgress, saveProgress, recordResult, pickNext, lessonMastery } from '../src/drill/srs.js';

const DAY = 86400000;
const memStorage = (init = {}) => {
  const data = { ...init };
  return { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); }, data };
};

test('intervaly', () => expect(INTERVALS_DAYS).toEqual([0, 1, 3, 7, 14, 30]));

describe('načtení a uložení', () => {
  test('prázdné úložiště → {}', () => expect(loadProgress(memStorage())).toEqual({}));
  test('poškozený JSON → {}', () => expect(loadProgress(memStorage({ 'tzt-srs-v1': '{nejson' }))).toEqual({}));
  test('jiný typ než objekt → {}', () => expect(loadProgress(memStorage({ 'tzt-srs-v1': '[1,2]' }))).toEqual({}));
  test('uložit a načíst', () => {
    const s = memStorage();
    saveProgress({ 'a:b': { box: 2, due: 5 } }, s);
    expect(loadProgress(s)).toEqual({ 'a:b': { box: 2, due: 5 } });
  });
});

describe('recordResult', () => {
  const now = 1_000_000;
  test('ok → přihrádka +1 a termín podle intervalu', () => {
    const p = recordResult({}, 'k', 'ok', now);
    expect(p.k).toEqual({ box: 1, due: now + 1 * DAY });
  });
  test('ok nad 5 nejde', () => {
    expect(recordResult({ k: { box: 5, due: 0 } }, 'k', 'ok', now).k.box).toBe(5);
  });
  test('near → −1, ne pod 0', () => {
    expect(recordResult({ k: { box: 3, due: 0 } }, 'k', 'near', now).k).toEqual({ box: 2, due: now + 3 * DAY });
    expect(recordResult({}, 'k', 'near', now).k.box).toBe(0);
  });
  test('fail → 0 a hned znovu', () => {
    expect(recordResult({ k: { box: 4, due: 0 } }, 'k', 'fail', now).k).toEqual({ box: 0, due: now });
  });
  test('nemění původní objekt', () => {
    const p = { k: { box: 1, due: 0 } };
    recordResult(p, 'k', 'ok', now);
    expect(p.k.box).toBe(1);
  });
});

describe('pickNext', () => {
  const now = 10 * DAY;
  test('nejdřív nikdy nehrané', () => {
    expect(pickNext({ a: { box: 1, due: 0 } }, ['a', 'b'], now)).toBe('b');
  });
  test('pak nejstarší splatné', () => {
    expect(pickNext({ a: { box: 1, due: 5 * DAY }, b: { box: 1, due: 2 * DAY } }, ['a', 'b'], now)).toBe('b');
  });
  test('když nic není splatné, nejbližší termín', () => {
    expect(pickNext({ a: { box: 3, due: 20 * DAY }, b: { box: 3, due: 15 * DAY } }, ['a', 'b'], now)).toBe('b');
  });
});

test('lessonMastery', () => {
  expect(lessonMastery({}, ['a', 'b'])).toBe(0);
  expect(lessonMastery({ a: { box: 5, due: 0 }, b: { box: 0, due: 0 } }, ['a', 'b'])).toBe(50);
  expect(lessonMastery({}, [])).toBe(0);
});

describe('úložiště — odolnost', () => {
  test('úložiště, které při čtení vyhodí chybu → {}', () => {
    const bad = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } };
    expect(loadProgress(bad)).toEqual({});
    expect(() => saveProgress({}, bad)).not.toThrow();
  });
  test('nesmyslné hodnoty se opraví', () => {
    const s = memStorage({ 'tzt-srs-v1': JSON.stringify({ a: { box: 'x', due: null }, b: { box: 9, due: 5 }, c: 7 }) });
    const p = loadProgress(s);
    expect(p.a).toEqual({ box: 0, due: 0 });
    expect(p.b).toEqual({ box: 5, due: 5 });
    expect(p.c).toBeUndefined();
  });
});

// --- dril vážený četností ---
import { lineWeight } from '../src/drill/srs.js';
import { parseLine } from '../src/lessons/schema.js';
import { toEpd } from '../src/openings/lookup.js';
import { getLesson } from '../src/lessons/index.js';

test('pickNext: nehrané linie losuje podle váhy', () => {
  const w = { a: 0.9, b: 0.1 };
  expect(pickNext({}, ['a', 'b'], 0, { weights: w, rand: () => 0.5 })).toBe('a');
  expect(pickNext({}, ['a', 'b'], 0, { weights: w, rand: () => 0.95 })).toBe('b');
});

test('pickNext: splatné a nehrané dohromady, nesplatné ne', () => {
  const p = { a: { box: 2, due: 100 }, b: { box: 1, due: 5 } };
  expect(pickNext(p, ['a', 'b', 'c'], 10, { weights: { a: 1, b: 0.5, c: 0.5 }, rand: () => 0.99 })).toBe('c');
  expect(pickNext(p, ['a', 'b', 'c'], 10, { weights: { a: 1, b: 0.5, c: 0.5 }, rand: () => 0 })).toBe('b');
  // nic splatného → nejbližší termín
  expect(pickNext(p, ['a', 'b'], 1, { weights: { a: 1, b: 1 }, rand: () => 0 })).toBe('b');
});

test('lineWeight: součin podílů tahů soupeře (bez prvního) do místa odbočení, chybějící = 1, minimum 0,02', () => {
  const lesson = { ...getLesson('skotska'), lines: [{ id: 'm', type: 'hlavni', moves: 'e4 e5 Nf3 Nc6' }] };
  const line = { id: 'x', type: 'vetev', moves: 'e4 e5 Nf3 Nf6 Nxe5 d6' };
  const p = parseLine(line.moves);
  expect(lineWeight(lesson, line, {})).toBe(1);
  const stats = { [toEpd(p.fens[1])]: { moves: { e7e5: 0.5 } }, [toEpd(p.fens[3])]: { moves: { g8f6: 0.3 } }, [toEpd(p.fens[5])]: { moves: { d7d6: 0.5 } } };
  // linie se od lekce odděluje tahem 2… Jf6 (index 3) — d6 za odbočkou se už nepočítá
  expect(lineWeight(lesson, line, stats)).toBeCloseTo(0.3);
  expect(lineWeight({ ...lesson, lines: [] }, line, stats)).toBe(1); // bez sourozenců: odbočka hned na začátku
  const rare = { [toEpd(p.fens[3])]: { moves: { g8f6: 0.001 } } };
  expect(lineWeight(lesson, line, rare)).toBe(0.02);
});

test('starý pokrok se dál počítá do zvládnutí lekce', () => {
  expect(lessonMastery({ 'skotska:hlavni': { box: 5, due: 0 } }, ['skotska:hlavni', 'skotska:nova'])).toBe(50);
});

import STATS from '../src/lessons/stats.json';
import { LESSONS } from '../src/lessons/index.js';

test('lineWeight: hlavní linie má aspoň takovou váhu jako kterákoli větev lekce', () => {
  for (const lesson of LESSONS) {
    const main = lesson.lines.find((l) => l.type === 'hlavni');
    const wMain = lineWeight(lesson, main, STATS);
    for (const l of lesson.lines.filter((x) => x.type === 'vetev')) {
      expect(wMain, `${lesson.id}/${l.id}`).toBeGreaterThanOrEqual(lineWeight(lesson, l, STATS) - 1e-9);
    }
  }
});

test('pickNext: chybně zahraná linie (box 0) má přednost před častou nehranou', () => {
  const p = { a: { box: 0, due: 0 } };
  const w = { a: 0.1, b: 0.5 };
  // a: 0,1 × 6 = 0,6 ; b: 0,5 → a vyhrává víc než polovinu losů
  expect(pickNext(p, ['a', 'b'], 10, { weights: w, rand: () => 0.5 })).toBe('a');
});
