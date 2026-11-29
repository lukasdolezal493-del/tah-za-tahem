import { expect, test } from 'vitest';
import { loadChoice, saveChoice, defaultChoice, selectedLessons, CHOICE_KEY } from '../src/repertoire/choice.js';
import { SLOTS } from '../src/lessons/slots.js';
import { LESSONS } from '../src/lessons/index.js';
import { validateLesson } from '../src/lessons/schema.js';

const mem = (init) => { const m = { ...init }; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, m }; };

test('výchozí výběr: v každém slotu s možnostmi první možnost, zbytkové sloty ne', () => {
  const d = defaultChoice();
  expect(d['bile-e5']).toBe('skotska');
  expect(d['cerne-d4']).toBe('d5');
  expect('bile-ostatni' in d).toBe(false);
});

test('nic uloženo → výchozí, saved=false', () => {
  expect(loadChoice(mem({}))).toEqual({ choice: defaultChoice(), saved: false });
});

test('neplatné hodnoty → výchozí pro slot, neznámý slot zahozen, null zůstane', () => {
  const s = mem({ [CHOICE_KEY]: JSON.stringify({ 'bile-e5': 'neexistuje', foo: 1, 'cerne-d4': null }) });
  const { choice, saved } = loadChoice(s);
  expect(saved).toBe(true);
  expect(choice['bile-e5']).toBe('skotska');
  expect(choice['cerne-d4']).toBeNull();
  expect('foo' in choice).toBe(false);
});

test('poškozená data → výchozí', () => {
  expect(loadChoice(mem({ [CHOICE_KEY]: 'nesmysl{' })).choice).toEqual(defaultChoice());
  expect(loadChoice(mem({ [CHOICE_KEY]: '[1,2]' })).saved).toBe(false);
});

test('uložení a výběr lekcí', () => {
  const s = mem({});
  saveChoice({ ...defaultChoice(), 'cerne-e4': null }, s);
  const { choice } = loadChoice(s);
  const sel = selectedLessons(LESSONS, choice);
  expect(sel.some((l) => l.slot === 'cerne-e4')).toBe(false);
  expect(sel.some((l) => l.id === 'skotska')).toBe(true);
  expect(sel).toHaveLength(LESSONS.length - 6);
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
