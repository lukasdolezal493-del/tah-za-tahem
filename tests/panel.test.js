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

describe('jak potrestat chybu soupeře', () => {
  const souper = { ...hruba, punishSan: 'Jxe5', punishLine: '9. Jxe5 Sxe5 10. Dh5', punishLineUci: ['f3e5', 'g7e5', 'd1h5'] };
  test('chyba soupeře v partii → trest a tlačítko', () => {
    const html = renderPanel({ ...base, review: souper, mine: false });
    expect(html).toContain('Jak to potrestat');
    expect(html).toContain('Jxe5');
    expect(html).toContain('9. Jxe5 Sxe5 10. Dh5');
    expect(html).toContain('data-action="show-punish"');
    expect(html.indexOf('Jak to potrestat')).toBeLessThan(html.indexOf('data-action="show-line"'));
  });
  test('trest využitý / nevyužitý', () => {
    expect(renderPanel({ ...base, review: souper, mine: false, nextPlayed: 'Jxe5' })).toContain('Přesně tohle jsi zahrál');
    expect(renderPanel({ ...base, review: souper, mine: false, nextPlayed: 'Sxd7+', nextReview: { grade: 'hruba' } })).toContain('Ty jsi zahrál Sxd7+ — tuhle šanci jsi nevyužil');
    expect(renderPanel({ ...base, review: souper, mine: false, nextPlayed: 'Dh5', nextReview: { grade: 'vyborny' } })).toContain('Ty jsi zahrál Dh5 — taky dobře');
    const unknown = renderPanel({ ...base, review: souper, mine: false, nextPlayed: 'Dh5', nextReview: null });
    expect(unknown).not.toContain('nevyužil');
    expect(unknown).not.toContain('taky dobře');
  });
  test('nepřesnost → bez trestu', () => {
    expect(renderPanel({ ...base, review: { ...souper, grade: 'nepresnost', label: 'Nepřesnost' }, mine: false })).not.toContain('Jak to potrestat');
  });
  test('vlastní chyba → bez trestu; volná hra → s trestem', () => {
    expect(renderPanel({ ...base, review: souper, mine: true })).not.toContain('Jak to potrestat');
    expect(renderPanel({ ...base, review: souper, mine: null })).toContain('Jak to potrestat');
  });
});
