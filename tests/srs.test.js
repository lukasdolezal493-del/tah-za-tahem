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
