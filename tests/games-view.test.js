import { expect, test } from 'vitest';
import { renderGamesPage, createGamesView, gameTitle } from '../src/ui/games-view.js';
import { renderGameBox } from '../src/ui/game-box.js';

const g = { id: '1', myColor: 'b', opponent: '<b>zlý</b>', opponentElo: 990, result: 'prohra', timeClass: 'rapid', endTime: 1764337585, opening: 'Scotch Game', pgn: '1. e4 e5 2. Nf3 Nc6' };

test('seznam partií: soupeř (escapovaný), výsledek, tempo, datum', () => {
  const html = renderGamesPage({ games: [g], loaded: true, next: 3 });
  expect(html).toContain('&lt;b&gt;zlý&lt;/b&gt;');
  expect(html).not.toContain('<b>zlý</b>');
  expect(html).toContain('Prohra');
  expect(html).toContain('rapid');
  expect(html).toContain('28. 11. 2025');
  expect(html).toContain('data-action="more"');
});

test('stavy stránky: stahuju, chyba, prázdno', () => {
  expect(renderGamesPage({ loading: true })).toContain('Stahuju partie');
  expect(renderGamesPage({ error: 'Hráče „x“ nevidím', loaded: true })).toContain('Hráče „x“ nevidím');
  expect(renderGamesPage({ loaded: true })).toContain('Žádné partie');
});

test('název partie', () => {
  expect(gameTitle({ myColor: 'w', opponent: 'x', opponentElo: 900, result: 'vyhra', endTime: 1764337585 })).toBe('Ty (bílé) vs x (900) · Výhra · 28. 11. 2025');
});

function memStorage(init = {}) {
  const m = { ...init };
  return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, m };
}
const flush = () => new Promise((r) => setTimeout(r, 0));

test('zapamatovaná přezdívka se po otevření hned načte, výběr partie zavolá onOpen', async () => {
  const opened = [];
  const fetch = async (url) => ({
    ok: true, status: 200,
    json: async () => (url.endsWith('/archives') ? { archives: ['m1'] } : { games: [{ ...g, rules: 'chess', end_time: 1, url: 'u', white: { username: 'Soupeř', rating: 990, result: 'win' }, black: { username: 'Luky', rating: 950, result: 'resigned' } }] }),
  });
  const view = createGamesView({ onOpen: (x) => opened.push(x), fetch, storage: memStorage({ 'tzt-chesscom-user': 'luky' }) });
  const el = document.createElement('div');
  view.mount(el);
  await flush(); await flush();
  const row = el.querySelector('[data-game="0"]');
  expect(row).not.toBeNull();
  row.click();
  expect(opened[0]).toMatchObject({ myColor: 'b', sanEn: ['e4', 'e5', 'Nf3', 'Nc6'] });
  expect(opened[0].title).toContain('Ty (černé) vs Soupeř (990)');
});

test('vložené PGN: barva podle přezdívky v hlavičce, chyba česky', () => {
  const opened = [];
  const storage = memStorage({ 'tzt-chesscom-user': 'luky' });
  const view = createGamesView({ onOpen: (x) => opened.push(x), fetch: async () => { throw new Error('x'); }, storage });
  view.state.loaded = true; // nestahovat
  const el = document.createElement('div');
  view.mount(el);
  const form = el.querySelector('form[data-form="pgn"]');
  form.querySelector('[name="pgn"]').value = 'nesmysl';
  form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(el.textContent).toContain('nedá přečíst');
  const form2 = el.querySelector('form[data-form="pgn"]');
  form2.querySelector('[name="pgn"]').value = '[White "Soupeř"]\n[Black "Luky"]\n[WhiteElo "1000"]\n\n1. e4 e5 *';
  form2.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
  expect(opened[0].myColor).toBe('b');
  expect(opened[0].title).toBe('Ty (černé) vs Soupeř (1000)');
});

test('box partie: soupeř odbočil bez lekce, klíčové okamžiky s kým a známkou', () => {
  const fen = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
  const game = {
    title: 'T', myColor: 'w',
    deviation: { status: 'odbocka', ply: 2, by: 'souper', played: '1… g6', expected: [], lesson: null },
    moments: [{ ply: 2, mover: 'b', drop: 30, grade: 'hruba' }, { ply: 3, mover: 'w', drop: 12, grade: 'chyba' }],
  };
  const html = renderGameBox(game, 0, (ply) => (ply === 2 ? '1… g6' : '2. d4'));
  expect(html).toContain('lekci zatím nemáme');
  expect(html).toContain('data-goto="2"');
  expect(html).toMatch(/1… g6<\/button> <span class="km km-hruba">hrubá chyba<\/span> <small>\(soupeř\)/);
  expect(html).toMatch(/2\. d4<\/button> <span class="km km-chyba">chyba<\/span> <small>\(tvůj tah\)/);
  expect(renderGameBox({ ...game, moments: null, scan: { done: 3, total: 40 } }, 0, () => '')).toContain('3/40');
  expect(renderGameBox({ ...game, moments: null }, 0, () => '')).toContain('data-action="scan"');
  void fen;
});

test('box: soupeř odbočil z více lekcí najednou', () => {
  const d = { status: 'odbocka', ply: 3, by: 'souper', played: '2. e3', expected: [{ label: '2. c4', lesson: { id: 'odmitnuty-damsky-gambit', title: 'ODG' } }], lesson: null, lessons: [{ id: 'odmitnuty-damsky-gambit', title: 'ODG' }, { id: 'proti-londynskemu', title: 'Londýn' }] };
  const html = renderGameBox({ title: 'T', myColor: 'b', deviation: d, moments: [] }, 0, () => '');
  expect(html).toContain('Soupeř odbočil z tvých lekcí');
  expect(html).not.toContain('lekci zatím nemáme');
  expect(html).toContain('href="#lekce/proti-londynskemu"');
});

test('box: četnost a záchranný plán u odbočky soupeře, mimo repertoár', () => {
  const d = { status: 'odbocka', ply: 3, by: 'souper', played: '2. Jc3', expected: [], lesson: null, lessons: [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }], share: 0.12, fallback: ['Plán jedna.', 'Plán dva.'] };
  const html = renderGameBox({ title: 'T', myColor: 'b', deviation: d, moments: [] }, 0, () => '');
  expect(html).toContain('hraje to 12 % soupeřů tvé úrovně');
  expect(html).toContain('<li>Plán jedna.</li>');
  const m = renderGameBox({ title: 'T', myColor: 'b', deviation: { status: 'mimo-repertoar', slot: { id: 'cerne-d4', title: 'Za černé proti 1. d4' } }, moments: [] }, 0, () => '');
  expect(m).toContain('nemáš v repertoáru');
  expect(m).toContain('href="#repertoar"');
});
