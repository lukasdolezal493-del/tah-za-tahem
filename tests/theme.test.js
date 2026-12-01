import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

describe('vzhled Válečná kronika', () => {
  it('tmavá barva lišty prohlížeče v index.html i manifestu', () => {
    expect(read('index.html')).toContain('<meta name="theme-color" content="#120a06"');
    const m = JSON.parse(read('public/manifest.webmanifest'));
    expect(m.theme_color).toBe('#120a06');
    expect(m.background_color).toBe('#120a06');
  });
  it('písma jsou v appce, ne z Googlu', () => {
    const main = read('src/main.js');
    expect(main).toMatch(/@fontsource\/grenze-gotisch/);
    expect(main).toMatch(/@fontsource\/cinzel/);
    expect(main).toMatch(/@fontsource\/crimson-pro/);
    const css = read('src/style.css');
    expect(css).not.toContain('fonts.googleapis.com');
    expect(css).toContain('--gold: #e8c66a');
  });
});

describe('šachovnice a drobnosti po kontrole', () => {
  const skins = read('src/board-skins.css');
  const css = read('src/style.css');
  it('souřadnice nejsou v Cinzelu (zkomolil by a–h na kapitálky)', () => {
    const rule = skins.match(/\.coordinates \.coordinate \{[^}]*\}/)[0];
    expect(rule).not.toContain('Cinzel');
  });
  it('kroužek nápovědy a šipka info mají světlý ostrý obrys', () => {
    expect(skins).toMatch(/marker-circle-primary[^}]*drop-shadow\(0 0 0\.5px #e6d3a6\)/);
    expect(skins).toMatch(/\.arrow-info \{[^}]*drop-shadow\(0 0 0\.5px #e6d3a6\) drop-shadow\(0 0 0\.5px #e6d3a6\)/);
  });
  it('CSS nemění velikost šachovnice (knihovna kreslí v pixelech podle šířky, zmenšení uřízne kraj)', () => {
    const rule = skins.match(/\.cm-chessboard \{[^}]*\}/)[0];
    expect(rule).not.toMatch(/width|height|margin|padding/);
  });
  it('tlačítka úkolů na Dnes nejsou drobná', () => {
    expect(css).not.toMatch(/\.task \.btn \{[^}]*font-size: 0\.75rem/);
  });
});

it('efekt braní v Bitvě nepřetéká přes šachovnici (mobil necuká do strany)', () => {
  expect(read('src/style.css')).toMatch(/\.battle-board-wrap \{[^}]*overflow: hidden/);
});
