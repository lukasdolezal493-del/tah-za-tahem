// @vitest-environment jsdom
import fs from 'node:fs';
import { describe, expect, test, vi } from 'vitest';
import { REWARDS, unlockByStreak, nextReward, normalizeCollection, isUnlocked } from '../src/program/rewards.js';
import { normalizeProgram, ensureDay, applyEvent, taskNotes } from '../src/program/day.js';
import { makeBackup, restoreBackup, backupName, BEFORE_RESTORE_KEY } from '../src/program/backup.js';
import { SKIN_COLORS, BOARD_SKINS, PIECE_SETS, loadPieceSet, loadBoardSkin, saveLook, VZHLED_KEY } from '../src/ui/board-skin.js';
import { renderGlory } from '../src/ui/glory.js';
import { renderCollection, mountCollection } from '../src/ui/collection-view.js';
import { renderToday } from '../src/ui/today-view.js';
import { recolor, SETS } from '../scripts/build-pieces.mjs';

const mem = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m }; };
const withStreak = (length, unlocked = {}) => ({ ...normalizeProgram({ collection: { unlocked } }), streak: { length, lastDay: '2026-12-03', freezes: 0 } });

describe('odměny za sérii', () => {
  test('milníky rostou a každá odměna má vzhled', () => {
    const days = REWARDS.map((r) => r.days);
    expect(days).toEqual([...days].sort((a, b) => a - b));
    for (const r of REWARDS) expect(r.kind === 'board' ? BOARD_SKINS : PIECE_SETS).toContain(r.id);
  });
  test('série 10 odemkne Ocel, Kovárnu a Bronzovou armádu najednou', () => {
    const r = unlockByStreak(withStreak(10), '2026-12-03');
    expect(r.unlocked.map((x) => x.id)).toEqual(['ocel', 'kovarna', 'bronz']);
    expect(r.state.collection.unlocked.bronz).toBe('2026-12-03');
    expect(unlockByStreak(r.state, '2026-12-04').unlocked).toEqual([]);
  });
  test('přerušená série odměny nebere; další cíl je první chybějící', () => {
    const s = withStreak(1, { ocel: '2026-12-01', kovarna: '2026-12-02' });
    expect(nextReward(s, 1)).toEqual({ reward: REWARDS[2], left: 9 });
    expect(isUnlocked(s, 'kovarna')).toBe(true);
    expect(isUnlocked(s, 'zlato')).toBe(false);
    expect(isUnlocked(s, 'pergamen')).toBe(true);
  });
  test('neznámá a poškozená data ve sbírce se zahodí', () => {
    expect(normalizeCollection({ unlocked: { ocel: '2026-12-01', hack: '2026-12-01', zlato: 'včera' } })).toEqual({ unlocked: { ocel: '2026-12-01' } });
    expect(normalizeCollection('x')).toEqual({ unlocked: {} });
  });
  test('splněný úkol, který dotáhne sérii na 3 dny, odemkne Ocel a ohlásí ji', () => {
    let s = ensureDay(normalizeProgram({ streak: { length: 2, lastDay: '2026-12-02', freezes: 0 } }), '2026-12-03');
    s = applyEvent(applyEvent(s, { type: 'drill-line' }, 1), { type: 'drill-line' }, 1);
    const after = applyEvent(s, { type: 'drill-line' }, 1);
    expect(after.streak.length).toBe(3);
    expect(after.collection.unlocked.ocel).toBe('2026-12-03');
    const n = taskNotes(s, after).find((x) => x.kind === 'reward');
    expect(n).toMatchObject({ reward: 'ocel', href: '#sbirka', head: '3 dny v řadě!' });
  });
});

describe('osa Cesta slávy', () => {
  test('ukazuje odpočet k další odměně a stav medailonů', () => {
    const html = renderGlory(withStreak(8, { ocel: '2026-12-01', kovarna: '2026-12-02' }), 8);
    expect(html).toContain('Za <b>2 dny</b> v řadě získáš: <strong>Bronzová armáda</strong>');
    expect(html.match(/gl-owned/g)).toHaveLength(2);
    expect(html.match(/gl-item gl-next/g)).toHaveLength(1);
    expect(html.match(/gl-locked/g)).toHaveLength(5);
    expect(html).toContain('cm/pieces/bronz.svg#wq');
  });
  test('celá sbírka', () => {
    const all = Object.fromEntries(REWARDS.map((r) => [r.id, '2026-12-03']));
    expect(renderGlory(withStreak(100, all), 100)).toContain('Máš celou sbírku');
  });
  test('Dnes obsahuje osu', () => {
    const html = renderToday({ streak: { length: 1, freezes: 0 }, xp: 0, dayXp: 0, stage: { n: 1, title: 'X' }, tasks: [], glory: '<section class="glory"></section>' });
    expect(html).toContain('class="glory"');
  });
});

describe('vzhled', () => {
  test('barvy náhledů sedí s board-skins.css', () => {
    const css = fs.readFileSync('src/board-skins.css', 'utf8');
    for (const [id, [light, dark, frame]] of Object.entries(SKIN_COLORS)) {
      expect(css).toContain(`.cm-chessboard.skin-${id} { --skin-frame: ${frame}; }`);
      expect(css).toContain(`.cm-chessboard.skin-${id} .board .square.white { fill: ${light}; }`);
      expect(css).toContain(`.cm-chessboard.skin-${id} .board .square.black { fill: ${dark}; }`);
    }
  });
  test('sady figurek existují a jsou přebarvené', () => {
    for (const id of PIECE_SETS) {
      const svg = fs.readFileSync(`public/cm/pieces/${id}.svg`, 'utf8');
      for (const p of ['wk', 'wq', 'wr', 'wb', 'wn', 'wp', 'bk', 'bq', 'br', 'bb', 'bn', 'bp']) expect(svg).toContain(`id="${p}"`);
      if (id !== 'standard') {
        expect(svg).toContain(`url(#${id}-w)`);
        expect(svg).toContain(`url(#${id}-b)`);
        expect(svg).toBe(recolor(fs.readFileSync(`public/cm/pieces/${SETS[id].src}.svg`, 'utf8'), id, SETS[id]));
      }
    }
  });
  test('výběr figurek se uloží a šachovnice zůstane', () => {
    const s = mem({ [VZHLED_KEY]: JSON.stringify({ board: 'ocel' }) });
    saveLook({ pieces: 'zlato' }, s);
    expect(loadPieceSet(s)).toBe('zlato');
    expect(loadBoardSkin(s)).toBe('ocel');
    expect(loadPieceSet(mem({ [VZHLED_KEY]: '{"pieces":"hack"}' }))).toBe('standard');
  });
});

describe('sbírka', () => {
  test('zamčené jsou s podmínkou, odemčené s datem, výchozí aktivní', () => {
    const html = renderCollection({ unlocked: { ocel: '2026-12-03' }, board: 'pergamen', pieces: 'standard' });
    expect(html).toContain('Získáno 3. 12. 2026');
    expect(html).toContain('🔒︎ 30 dní v řadě');
    expect(html.match(/✓ Používáš/g)).toHaveLength(2);
    expect(html).toContain('data-id="ocel"');
    expect(html).not.toContain('data-id="zlato"');
  });
  test('klik na odemčenou šachovnici ji zapne i na otevřených šachovnicích; figurky obnoví stránku', () => {
    document.body.innerHTML = '<div class="cm-chessboard skin-pergamen"></div><main id="c"></main>';
    const s = mem({ 'tzt-program-v1': JSON.stringify({ collection: { unlocked: { ocel: '2026-12-03', bronz: '2026-12-03' } } }) });
    const reload = vi.fn();
    const c = document.getElementById('c');
    mountCollection(c, { storage: s, reload });
    c.querySelector('[data-id="ocel"]').click();
    expect(loadBoardSkin(s)).toBe('ocel');
    expect(document.querySelector('.cm-chessboard').className).toBe('cm-chessboard skin-ocel');
    expect(reload).not.toHaveBeenCalled();
    c.querySelector('[data-id="bronz"]').click();
    expect(loadPieceSet(s)).toBe('bronz');
    expect(reload).toHaveBeenCalledOnce();
  });
});

describe('záloha', () => {
  test('stažení a obnova přenese data, původní stav se odloží', () => {
    const a = mem({ 'tzt-program-v1': '{"xp":120}', 'tzt-srs-v1': '{"a":1}', cizi: 'x' });
    const file = makeBackup(a, new Date(2026, 11, 3));
    expect(JSON.parse(file).data).toEqual({ 'tzt-program-v1': '{"xp":120}', 'tzt-srs-v1': '{"a":1}' });
    const b = mem({ 'tzt-program-v1': '{"xp":5}' });
    expect(restoreBackup(b, file)).toMatchObject({ ok: true, count: 2 });
    expect(b.getItem('tzt-program-v1')).toBe('{"xp":120}');
    expect(JSON.parse(b.getItem(BEFORE_RESTORE_KEY)).data['tzt-program-v1']).toBe('{"xp":5}');
    expect(backupName(new Date(2026, 11, 3))).toBe('tah-za-tahem-zaloha-2026-12-03.json');
  });
  test('obnova nahradí všechno: co v záloze chybí, smaže', () => {
    const file = makeBackup(mem({ 'tzt-program-v1': '{"xp":1}' }));
    const b = mem({ 'tzt-program-v1': '{"xp":5}', 'tzt-repertoar-v1': '{}' });
    restoreBackup(b, file);
    expect(b.getItem('tzt-repertoar-v1')).toBe(null);
  });
  test('když se uprostřed obnovy nevejde, vrátí se původní stav', () => {
    const b = mem({ 'tzt-program-v1': '{"xp":5}', 'tzt-srs-v1': 'puvodni' });
    const set = b.setItem; let n = 0;
    b.setItem = (k, v) => { if (++n === 2) throw new Error('plno'); set(k, v); };
    const r = restoreBackup(b, JSON.stringify({ app: 'tah-za-tahem', data: { 'tzt-program-v1': '{"xp":99}', 'tzt-srs-v1': 'nove' } }));
    expect(r.ok).toBe(false);
    expect(b.getItem('tzt-program-v1')).toBe('{"xp":5}');
    expect(b.getItem('tzt-srs-v1')).toBe('puvodni');
  });
  test('cizí nebo rozbitý soubor nic nepřepíše', () => {
    const b = mem({ 'tzt-program-v1': '{"xp":5}' });
    expect(restoreBackup(b, 'nesmysl').ok).toBe(false);
    expect(restoreBackup(b, '{"app":"jina","data":{}}').ok).toBe(false);
    expect(restoreBackup(b, '{"app":"tah-za-tahem","data":{"evil":"x"}}').ok).toBe(false);
    expect(b.getItem('tzt-program-v1')).toBe('{"xp":5}');
  });
});
