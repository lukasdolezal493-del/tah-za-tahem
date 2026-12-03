// @vitest-environment jsdom
import { describe, expect, test } from 'vitest';
import { normalizeProgram, ensureDay, applyEvent, taskNotes } from '../src/program/day.js';
import { showToast } from '../src/ui/toast.js';

const fresh = () => ensureDay(normalizeProgram({}), '2026-12-03');
const drill = (s) => applyEvent(s, { type: 'drill-line' }, 1);

describe('oznámení denních úkolů', () => {
  test('posun v zahájení hlásí 1/3 a 2/3', () => {
    const a = fresh(); const b = drill(a); const c = drill(b);
    expect(taskNotes(a, b)).toEqual([{ kind: 'progress', task: 'zahajeni', text: 'Zahájení: 1/3' }]);
    expect(taskNotes(b, c)[0].text).toBe('Zahájení: 2/3');
  });
  test('třetí linie = splněno, další linie už nic nehlásí', () => {
    let s = drill(drill(fresh()));
    const done = drill(s);
    const n = taskNotes(s, done);
    expect(n).toHaveLength(1);
    expect(n[0].kind).toBe('done');
    expect(n[0].text).toContain('Zahájení splněno');
    expect(taskNotes(done, drill(done))).toEqual([]);
  });
  test('úlohy dne hlásí 6/6 jako splněno', () => {
    let s = fresh();
    for (let i = 0; i < 5; i++) s = applyEvent(s, { type: 'puzzle', theme: s.day.theme }, 1);
    const n = taskNotes(s, applyEvent(s, { type: 'puzzle', theme: s.day.theme }, 1));
    expect(n.map((x) => x.kind)).toEqual(['done']);
    expect(n[0].text).toContain('Úlohy dne');
  });
  test('úloha mimo téma dne nic nehlásí', () => {
    const s = fresh();
    expect(taskNotes(s, applyEvent(s, { type: 'puzzle', theme: 'jine-tema' }, 1))).toEqual([]);
  });
  test('poslední úkol dne přidá oznámení o celém dni', () => {
    let s = fresh();
    s = { ...s, day: { ...s.day, tasks: { ...s.day.tasks, partie: 'nahrada' } } };
    for (let i = 0; i < 9; i++) s = applyEvent(s, { type: 'puzzle', theme: s.day.theme }, 1);
    s = drill(drill(s));
    const n = taskNotes(s, drill(s));
    expect(n.map((x) => x.kind)).toEqual(['done', 'full']);
  });
  test('bublina: splněný úkol je odkaz na Dnes, posun ne', () => {
    const a = showToast({ kind: 'done', text: 'x' }, { ms: 50 });
    const b = showToast({ kind: 'progress', text: 'y' }, { ms: 50 });
    expect(a.tagName).toBe('A');
    expect(a.getAttribute('href')).toBe('#dnes');
    expect(b.tagName).toBe('DIV');
    expect(document.querySelectorAll('#toasts .toast')).toHaveLength(2);
    showToast({ kind: 'progress', task: 'zahajeni', text: '1/3' }, { ms: 50 });
    showToast({ kind: 'progress', task: 'zahajeni', text: '2/3' }, { ms: 50 });
    expect([...document.querySelectorAll('#toasts .toast')].map((x) => x.textContent)).toEqual(['x', 'y', '2/3']);
  });
});
