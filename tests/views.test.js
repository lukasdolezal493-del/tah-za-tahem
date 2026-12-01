import { describe, expect, test } from 'vitest';
import { renderLessonList, renderLesson } from '../src/ui/lessons-view.js';
import { renderDrillPanel } from '../src/ui/drill-view.js';
import { renderNav } from '../src/ui/nav.js';
import { LESSONS, getLesson } from '../src/lessons/index.js';

describe('renderNav', () => {
  test('čtyři záložky, aktivní zvýrazněná', () => {
    const html = renderNav('lekce');
    expect(html).toContain('href="#rozbor"');
    expect(html).toContain('href="#lekce"');
    expect(html).toContain('href="#dril"');
    expect(html).toContain('href="#partie"');
    expect(html).toMatch(/class="tab active"[^>]*href="#lekce"|href="#lekce"[^>]*class="tab active"/);
  });
  test('sedm záložek, každá s ikonou a textem', () => {
    const html = renderNav('dnes');
    expect(html.match(/class="tab[ "]/g)).toHaveLength(7);
    expect(html.match(/class="tab-ic"/g)).toHaveLength(7);
    for (const [ic, tx] of [['⚑', 'Dnes'], ['⚖', 'Rozbor'], ['♟', 'Partie'], ['❦', 'Lekce'], ['⚔', 'Dril'], ['✠', 'Úlohy'], ['♜', 'Bitva']]) {
      expect(html).toContain(ic);
      expect(html).toContain('<span class="tab-tx">' + tx + '</span>');
    }
  });
});

test('#bitva je známá záložka', async () => {
  const { parseHash } = await import('../src/ui/nav.js');
  expect(parseHash('#bitva').view).toBe('bitva');
});

describe('renderLessonList', () => {
  test('skupiny a mastery', () => {
    const html = renderLessonList(LESSONS, { 'skotska:hlavni': { box: 5, due: 0 } }, '#lekce/');
    expect(html).toContain('Za bílé');
    expect(html).toContain('Za černé proti 1. e4');
    expect(html).toContain('Za černé proti 1. d4');
    expect(html).toContain('href="#lekce/skotska"');
    expect(html).toContain('Skotská hra');
    expect(html).toContain(Math.round(100 / getLesson('skotska').lines.length) + ' %'); // 1 linie skotské na max
  });
  test('prefix odkazu pro dril', () => {
    expect(renderLessonList(LESSONS, {}, '#dril/')).toContain('href="#dril/proti-italske"');
  });
});

describe('renderLesson', () => {
  const l = getLesson('skotska');
  test('úvod, plán, linie, komentář a tlačítka', () => {
    const html = renderLesson(l, { lineId: 'hlavni', ply: 5 });
    expect(html).toContain(l.intro);
    expect(html).toContain('<li>' + l.plan[0]);
    expect(html).toContain('data-line="past-jf6"');
    expect(html).toContain('Tah d4 je srdce skotské');
    expect(html).toContain('class="mv current"');
    expect(html).toContain('href="#dril/skotska"');
    expect(html).toContain('data-action="lesson-next"');
  });
  test('zápis linie česky', () => {
    const html = renderLesson(l, { lineId: 'hlavni', ply: 0 });
    expect(html).toContain('Jf3');
    expect(html).toContain('Jxd4');
    expect(html).not.toContain('Nf3');
  });
  test('neznámá linie → hlavní', () => {
    expect(renderLesson(l, { lineId: 'neni', ply: 0 })).toContain('Hlavní linie');
  });
});

describe('renderDrillPanel', () => {
  const base = { lessonTitle: 'Skotská hra', lineName: 'Hlavní linie', lineType: 'hlavni', color: 'w', status: 'your-turn', feedback: null, result: null, mastery: 0 };
  test('na tahu', () => {
    const html = renderDrillPanel(base);
    expect(html).toContain('Jsi na tahu');
    expect(html).toContain('bílými');
  });
  test('chyba s ukázaným tahem', () => {
    const html = renderDrillPanel({ ...base, feedback: { kind: 'wrong', playedSan: 'Sc4', expectedSan: 'Jf3', expectedWords: 'jezdec na f3' } });
    expect(html).toContain('V lekci hrajeme Jf3 (jezdec na f3)');
  });
  test('chyba bez ukázaného tahu', () => {
    expect(renderDrillPanel({ ...base, feedback: { kind: 'wrong', playedSan: 'Sc4' } })).toContain('Zkus to ještě jednou');
  });
  test('past má upozornění', () => {
    expect(renderDrillPanel({ ...base, lineType: 'past' })).toContain('Soupeř udělá chybu');
  });
  test('konec s výsledkem a další linií', () => {
    const html = renderDrillPanel({ ...base, status: 'done', result: 'ok', mastery: 40 });
    expect(html).toContain('Bez chyby');
    expect(html).toContain('data-action="drill-next"');
    expect(html).toContain('40 %');
  });
  test('tah soupeře slovy', () => {
    expect(renderDrillPanel({ ...base, feedback: { kind: 'opponent', san: 'Jf3' } })).toContain('Soupeř zahrál Jf3 (jezdec na f3).');
  });
  test('tah soupeře s komentářem', () => {
    expect(renderDrillPanel({ ...base, feedback: { kind: 'opponent', san: 'Sc4', comment: 'Míří na f7.' } })).toContain('Soupeř zahrál Sc4 (střelec na c4). Míří na f7.');
  });
  test('komentář k vlastnímu tahu zůstane i po tahu soupeře', () => {
    const html = renderDrillPanel({ ...base, feedback: { kind: 'opponent', san: 'e5', prevComment: 'Útočíš na střed.' } });
    expect(html).toContain('Útočíš na střed.');
    expect(html).toContain('Soupeř zahrál e5');
  });
  test('chyba ukáže i proč', () => {
    expect(renderDrillPanel({ ...base, feedback: { kind: 'wrong', playedSan: 'Sc4', expectedSan: 'Jf3', expectedWords: 'jezdec na f3', why: 'Jezdec útočí na e5.' } })).toContain('Proč: Jezdec útočí na e5.');
  });
  test('tah z jiné linie', () => {
    expect(renderDrillPanel({ ...base, feedback: { kind: 'sibling', playedSan: 'Se7', expectedSan: 'Jbd7', expectedWords: 'jezdec na d7' } })).toContain('Dobrý tah z jiné linie této lekce. V téhle linii ale hrajeme Jbd7');
  });
  test('komentář k tahu', () => {
    expect(renderDrillPanel({ ...base, feedback: { kind: 'ok', comment: 'Srdce <b>' } })).toContain('Srdce &lt;b&gt;');
  });
});

test('lekce: šipky ◀ ▶ a komentář jsou před zápisem tahů a bublinami linií (mobil bez rolování)', async () => {
  const { renderLesson } = await import('../src/ui/lessons-view.js');
  const { getLesson } = await import('../src/lessons/index.js');
  const html = renderLesson(getLesson('skotska'), { lineId: 'hlavni', ply: 0 });
  const at = (s) => html.indexOf(s);
  expect(at('lesson-next')).toBeGreaterThan(at('lesson-board'));
  expect(at('lesson-next')).toBeLessThan(at('class="comment"'));
  expect(at('class="comment"')).toBeLessThan(at('moves-list'));
  expect(at('moves-list')).toBeLessThan(at('class="chips"'));
});
