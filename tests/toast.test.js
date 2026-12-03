// @vitest-environment jsdom
import { describe, expect, test } from 'vitest';
import { normalizeProgram, ensureDay, applyEvent, taskNotes } from '../src/program/day.js';
import { showToast } from '../src/ui/toast.js';

const fresh = () => ensureDay(normalizeProgram({}), '2026-12-03');
const drill = (s) => applyEvent(s, { type: 'drill-line' }, 1);

describe('oznámení denních úkolů', () => {
  test('posun v zahájení hlásí 1/3 a 2/3', () => {
    const a = fresh(); const b = drill(a); const c = drill(b);
    expect(taskNotes(a, b)).toEqual([{ kind: 'progress', task: 'zahajeni', head: 'Zahájení', icon: 'sword', count: 1, target: 3, text: 'První meč ze tří' }]);
    expect(taskNotes(b, c)[0].text).toBe('Druhý meč ze tří');
  });
  test('třetí linie = splněno, další linie už nic nehlásí', () => {
    let s = drill(drill(fresh()));
    const done = drill(s);
    const n = taskNotes(s, done);
    expect(n).toHaveLength(1);
    expect(n[0].kind).toBe('done');
    expect(n[0].head).toBe('Zahájení');
    expect(n[0].text).toContain('Splněno');
    expect(taskNotes(done, drill(done))).toEqual([]);
  });
  test('úlohy dne hlásí 6/6 jako splněno', () => {
    let s = fresh();
    for (let i = 0; i < 5; i++) s = applyEvent(s, { type: 'puzzle', theme: s.day.theme }, 1);
    const n = taskNotes(s, applyEvent(s, { type: 'puzzle', theme: s.day.theme }, 1));
    expect(n.map((x) => x.kind)).toEqual(['done']);
    expect(n[0].head).toBe('Úlohy dne');
    expect(n[0].icon).toBe('shield');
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
  test('úlohy: pátý štít ze šesti', () => {
    let s = fresh();
    for (let i = 0; i < 4; i++) s = applyEvent(s, { type: 'puzzle', theme: s.day.theme }, 1);
    expect(taskNotes(s, applyEvent(s, { type: 'puzzle', theme: s.day.theme }, 1))[0].text).toBe('Pátý štít ze šesti');
  });
  test('plaketa: 2 ze 3 = dva zlaté meče a jeden prázdný', () => {
    const el = showToast({ kind: 'progress', task: 'x', head: 'Zahájení', icon: 'sword', count: 2, target: 3, text: 'Druhý meč ze tří' }, { ms: 50 });
    expect([...el.querySelectorAll('.toast-ic')].map((i) => i.getAttribute('class'))).toEqual(['toast-ic on', 'toast-ic on new', 'toast-ic off']);
    expect(el.querySelector('.toast-head').textContent).toBe('Zahájení');
    el.remove();
  });
  test('oznámení o odměně: náhled uvnitř má vlastní třídu a odkaz vede do Sbírky', async () => {
    const { rewardNote } = await import('../src/program/day.js');
    const { REWARDS } = await import('../src/program/rewards.js');
    const el = showToast(rewardNote(REWARDS[2]), { ms: 50 });
    expect(el.className).toBe('toast toast-reward');
    expect(el.getAttribute('href')).toBe('#sbirka');
    expect(el.querySelector('.toast-reward-prev .rw-pieces')).not.toBe(null);
    el.remove();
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
