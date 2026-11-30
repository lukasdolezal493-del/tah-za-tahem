import { describe, expect, test } from 'vitest';
import { loadChoice, saveChoice, defaultChoice, selectedLessons, CHOICE_KEY } from '../src/repertoire/choice.js';
import { SLOTS } from '../src/lessons/slots.js';
import { LESSONS } from '../src/lessons/index.js';
import { validateLesson } from '../src/lessons/schema.js';

const mem = (init) => { const m = { ...init }; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, m }; };

test('výchozí výběr: v každém slotu s možnostmi všechny možnosti, zbytkové sloty ne', () => {
  const d = defaultChoice();
  expect(d['bile-e5']).toContain('skotska');
  expect(d['bile-e5']).toHaveLength(SLOTS.find((s) => s.id === 'bile-e5').options.length);
  expect(d['cerne-d4']).toEqual(['d5']);
  expect('bile-ostatni' in d).toBe(false);
});

test('starý formát (řetězec / null) se převede, ostatní sloty výchozí', () => {
  const s = mem({ [CHOICE_KEY]: JSON.stringify({ 'bile-e5': 'skotska', 'cerne-e4': null }) });
  const { choice, saved } = loadChoice(s);
  expect(saved).toBe(true);
  expect(choice['bile-e5']).toEqual(['skotska']);
  expect(choice['cerne-e4']).toEqual([]);
  expect(choice['cerne-d4']).toEqual(['d5']);
});

test('pole: neplatné id se zahodí, duplicity pryč, jen neplatné → výchozí, prázdné zůstane', () => {
  const s = mem({ [CHOICE_KEY]: JSON.stringify({ 'bile-e5': ['skotska', 'nic', 'skotska'], 'bile-c5': ['nic'], 'cerne-d4': [], 'bile-e6': 5 }) });
  const { choice } = loadChoice(s);
  expect(choice['bile-e5']).toEqual(['skotska']);
  expect(choice['bile-c5']).toEqual(['c3']);
  expect(choice['cerne-d4']).toEqual([]);
  expect(choice['bile-e6']).toEqual(['e5']);
});

test('nic uloženo → výchozí, saved=false', () => {
  expect(loadChoice(mem({}))).toEqual({ choice: defaultChoice(), saved: false });
});

test('neplatné hodnoty → výchozí pro slot, neznámý slot zahozen, null = nehraju', () => {
  const s = mem({ [CHOICE_KEY]: JSON.stringify({ 'bile-e5': 'neexistuje', foo: 1, 'cerne-d4': null }) });
  const { choice, saved } = loadChoice(s);
  expect(saved).toBe(true);
  expect(choice['bile-e5']).toEqual(defaultChoice()['bile-e5']);
  expect(choice['cerne-d4']).toEqual([]);
  expect('foo' in choice).toBe(false);
});

test('poškozená data → výchozí', () => {
  expect(loadChoice(mem({ [CHOICE_KEY]: 'nesmysl{' })).choice).toEqual(defaultChoice());
  expect(loadChoice(mem({ [CHOICE_KEY]: '[1,2]' })).saved).toBe(false);
});

test('uložení a výběr lekcí', () => {
  const s = mem({});
  saveChoice({ ...defaultChoice(), 'cerne-e4': [] }, s);
  const { choice } = loadChoice(s);
  const sel = selectedLessons(LESSONS, choice);
  expect(sel.some((l) => l.slot === 'cerne-e4')).toBe(false);
  expect(sel.some((l) => l.id === 'skotska')).toBe(true);
  expect(sel).toHaveLength(LESSONS.filter((l) => l.slot !== 'cerne-e4' && !['jobava', 'kid'].includes(l.option)).length);
  expect(sel.some((l) => ['jobava-london', 'kralovska-indicka'].includes(l.id))).toBe(false);
});

test('každá lekce má platný slot, možnost a záchranný plán', () => {
  for (const l of LESSONS) expect(validateLesson(l), l.id).toEqual([]);
  const bad = { ...LESSONS[0], slot: 'nic', fallback: [] };
  const errs = validateLesson(bad);
  expect(errs.some((e) => e.includes('slot'))).toBe(true);
  expect(errs.some((e) => e.includes('fallback'))).toBe(true);
});

test('linie typu větev projde validací', () => {
  const l = { ...LESSONS[0], lines: [...LESSONS[0].lines, { id: 'v-test', type: 'vetev', name: 'Větev', moves: 'e4 e5 Nf3 Nf6 Nxe5 d6' }] };
  expect(validateLesson(l)).toEqual([]);
});

test('zbytkové sloty mají plán, všechny možnosti taky', () => {
  for (const s of SLOTS) {
    if (!s.options.length) expect(s.fallback.length).toBeGreaterThanOrEqual(2);
    for (const o of s.options) expect(o.fallback.length).toBeGreaterThanOrEqual(2);
  }
});

describe('nové možnosti do budoucna (defaultOff)', () => {
  test('výchozí výběr je nezaškrtne', () => {
    const d = defaultChoice();
    expect(d['bile-d4']).toEqual([]);
    expect(d['cerne-e4']).toEqual(['e5']);
    expect(d['cerne-d4']).toEqual(['d5']);
  });
  test('uložený výběr bez nového slotu → nový slot nezaškrtnutý, staré beze změny', () => {
    const saved = { 'bile-e5': ['skotska', 'stredova', 'strelcova'], 'cerne-e4': ['e5'], 'cerne-d4': ['d5'] };
    const { choice } = loadChoice(mem({ [CHOICE_KEY]: JSON.stringify(saved) }));
    expect(choice['bile-d4']).toEqual([]);
    expect(choice['cerne-e4']).toEqual(['e5']);
    expect(choice['cerne-d4']).toEqual(['d5']);
    expect(choice['bile-e5']).toEqual(['skotska', 'stredova', 'strelcova']);
  });
  test('zaškrtnuté se uloží a načte', () => {
    const s = mem({});
    saveChoice({ ...defaultChoice(), 'bile-d4': ['jobava'], 'cerne-e4': ['e5', 'c6'], 'cerne-d4': ['kid'] }, s);
    const { choice } = loadChoice(s);
    expect(choice['bile-d4']).toEqual(['jobava']);
    expect(choice['cerne-e4']).toEqual(['e5', 'c6']);
    expect(choice['cerne-d4']).toEqual(['kid']);
  });
});
