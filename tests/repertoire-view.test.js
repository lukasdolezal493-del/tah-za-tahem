import { expect, test } from 'vitest';
import { renderRepertoire, createRepertoireView } from '../src/ui/repertoire-view.js';
import { renderLessonList, renderLesson, renderNoRepertoire } from '../src/ui/lessons-view.js';
import { SLOTS } from '../src/lessons/slots.js';
import { defaultChoice, CHOICE_KEY } from '../src/repertoire/choice.js';
import { LESSONS, getLesson } from '../src/lessons/index.js';
import { parseLine } from '../src/lessons/schema.js';
import { toEpd } from '../src/openings/lookup.js';

const mem = (init = {}) => { const m = { ...init }; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, m }; };

test('obrazovka repertoáru: zaškrtávátka, zaškrtnuté možnosti, prázdný slot = nehraješ', () => {
  const html = renderRepertoire(SLOTS, { ...defaultChoice(), 'cerne-d4': [] });
  expect(html).toContain('Za bílé: 1. e4 e5');
  expect(html).not.toContain('cokoliv jiného');
  expect(html).toMatch(/type="checkbox" name="bile-e5" value="skotska" checked/);
  expect(html).not.toMatch(/name="cerne-d4" value="d5" checked/);
  expect((html.match(/tohle nehraješ/g) ?? []).length).toBe(2); // cerne-d4 + nový bile-d4 (defaultOff)
  expect(html).not.toContain('type="radio"');
});

test('uložení formuláře: odškrtnutý slot = [], zavolá onSaved a ukáže „nehraješ“', () => {
  const storage = mem();
  let saved = null;
  const view = createRepertoireView({ storage, onSaved: (c) => { saved = c; } });
  const el = document.createElement('div');
  view.mount(el);
  el.querySelector('input[name="cerne-d4"][value="d5"]').checked = false;
  el.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(JSON.parse(storage.m[CHOICE_KEY])['cerne-d4']).toEqual([]);
  expect(saved['bile-e5']).toContain('skotska');
  expect(el.innerHTML).toContain('Uloženo.');
  expect(el.innerHTML).toContain('tohle nehraješ');
});

test('seznam lekcí podle slotů jen z vybraných lekcí', () => {
  const html = renderLessonList(LESSONS.filter((l) => l.slot !== 'cerne-d4'), {}, '#lekce/');
  expect(html).toContain('Za bílé: 1. e4 e5');
  expect(html).not.toContain('Za černé proti 1. d4');
});

test('prázdný repertoár → výzva s odkazem', () => {
  expect(renderNoRepertoire()).toContain('href="#repertoar"');
});

test('lekce: čip Větev, četnost tahu soupeře a záchranný plán', () => {
  const base = getLesson('skotska');
  const lesson = { ...base, lines: [...base.lines, { id: 'v-jf6', type: 'vetev', name: 'Větev: 2… Jf6', moves: 'e4 e5 Nf3 Nf6 Nxe5 d6' }] };
  const p = parseLine('e4 e5 Nf3 Nf6');
  const stats = { [toEpd(p.fens[3])]: { total: 100, moves: { g8f6: 0.12 } } };
  const html = renderLesson(lesson, { lineId: 'v-jf6', ply: 4 }, stats);
  expect(html).toContain('Větev: 2… Jf6');
  expect(html).toContain('Tenhle tah hraje 12 % soupeřů tvé úrovně');
  expect(html).toContain('Když soupeř zahraje něco jiného');
  expect(html).toContain(`<li>${base.fallback[0]}</li>`);
  // tah hráče → žádná četnost
  expect(renderLesson(lesson, { lineId: 'v-jf6', ply: 3 }, stats)).not.toContain('soupeřů tvé úrovně');
});

test('odškrtnutí posledního políčka hned ukáže „nehraješ“, zaškrtnutí ji schová', () => {
  const view = createRepertoireView({ storage: mem() });
  const el = document.createElement('div');
  view.mount(el);
  const box = el.querySelector('input[name="cerne-d4"][value="d5"]');
  box.checked = false;
  box.dispatchEvent(new Event('change', { bubbles: true }));
  expect(box.closest('.rep-slot').textContent).toContain('tohle nehraješ');
  box.checked = true;
  box.dispatchEvent(new Event('change', { bubbles: true }));
  expect(box.closest('.rep-slot').textContent).not.toContain('tohle nehraješ');
});

test('nové možnosti jsou v repertoáru, ale nezaškrtnuté', async () => {
  const { renderRepertoire } = await import('../src/ui/repertoire-view.js');
  const { SLOTS } = await import('../src/lessons/slots.js');
  const { defaultChoice } = await import('../src/repertoire/choice.js');
  const html = renderRepertoire(SLOTS, defaultChoice());
  for (const v of ['jobava', 'c6', 'kid']) {
    expect(html).toMatch(new RegExp(`value="${v}"(?! checked)>`));
  }
  expect(html).toContain('Za bílé: 1. d4');
  expect(html).toMatch(/value="e5" checked/);
});
