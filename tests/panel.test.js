import { describe, expect, test } from 'vitest';
import { renderPanel } from '../src/ui/panel.js';

const base = { review: null, loading: false, engineError: false, opening: null };
const hruba = {
  status: 'ok', moveSan: 'Dg4', grade: 'hruba', label: 'Hrubá chyba', scoreAfter: '−8,0',
  bestMoveSan: 'Jf3', bestMoveUci: 'g1f3', bestLine: '2. Jf3 Jc6 3. Sb5 a6', bestLineUci: ['g1f3', 'b8c6', 'f1b5', 'a7a6'],
  sentence: 'Hrubá chyba: tímto tahem přicházíš o výhodu (hodnocení −8,0). Lepší bylo Jf3 — pokračování: 2. Jf3 Jc6 3. Sb5 a6.',
};

describe('renderPanel', () => {
  test('počítá', () => expect(renderPanel({ ...base, loading: true })).toContain('Počítám'));
  test('engine selhal', () => expect(renderPanel({ ...base, engineError: true })).toContain('nepodařilo načíst'));
  test('hrubá chyba ukáže známku a tlačítko ukázky', () => {
    const html = renderPanel({ ...base, review: hruba });
    expect(html).toContain('Hrubá chyba');
    expect(html).toContain('data-action="show-line"');
    expect(html).toContain('grade-hruba');
  });
  test('mat', () => {
    const html = renderPanel({ ...base, review: { status: 'mat', moveSan: 'Dxf7#', bestMoveSan: null, bestLine: '', bestLineUci: [], sentence: 'Mat! Partie skončila.' } });
    expect(html).toContain('Mat!');
    expect(html).not.toContain('data-action="show-line"');
  });
  test('název zahájení', () => {
    expect(renderPanel({ ...base, opening: { eco: 'C44', nameCz: 'Skotská hra' } })).toContain('Skotská hra');
  });
  test('prázdný stav vyzve k tahu', () => expect(renderPanel(base)).toContain('Zahraj tah'));
  test('konec partie matem místo výzvy k tahu', () => {
    const html = renderPanel({ ...base, gameOver: 'mat' });
    expect(html).toContain('Partie je u konce — mat.');
    expect(html).not.toContain('Zahraj tah');
  });
  test('konec partie patem', () => expect(renderPanel({ ...base, gameOver: 'pat' })).toContain('Partie je u konce — pat.'));
  test('důvody, lepší tah a slovníček', () => {
    const html = renderPanel({ ...base, review: { ...hruba, reasons: ['Nechal jsi nekrytou dámu na g4 — soupeř ji vezme.'], better: 'Lepší bylo Jf3 — drží pozici lépe.', terms: [{ term: 'Nekrytá figura', text: 'Figura, kterou…' }] } });
    expect(html).toContain('<li>Nechal jsi nekrytou dámu na g4 — soupeř ji vezme.</li>');
    expect(html).toContain('class="better"');
    expect(html).toContain('Co to znamená?');
    expect(html).toContain('Nekrytá figura');
  });
  test('u chyby se neopakuje název známky ve větě', () => {
    const html = renderPanel({ ...base, review: { ...hruba, sentence: 'Hrubá chyba.', reasons: [], better: null, terms: [] } });
    expect(html.match(/Hrubá chyba/g)).toHaveLength(1);
  });
  test('bez pojmů žádný slovníček', () => {
    expect(renderPanel({ ...base, review: { ...hruba, reasons: [], better: null, terms: [] } })).not.toContain('Co to znamená?');
  });
  test('escapuje HTML', () => {
    expect(renderPanel({ ...base, opening: { eco: 'X', nameCz: '<b>x</b>' } })).not.toContain('<b>x</b>');
  });
});
