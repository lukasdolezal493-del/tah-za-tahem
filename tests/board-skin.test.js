import { describe, it, expect } from 'vitest';
import { BOARD_SKINS, VZHLED_KEY, loadBoardSkin } from '../src/ui/board-skin.js';

const mem = (init) => {
  const m = new Map(Object.entries(init ?? {}));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), map: m };
};

describe('loadBoardSkin', () => {
  it('nabídka skinů a klíč', () => {
    expect(BOARD_SKINS).toEqual(['pergamen', 'ocel', 'kovarna', 'tmave-drevo', 'mramor']);
    expect(VZHLED_KEY).toBe('tzt-vzhled-v1');
  });
  it('výchozí je pergamen', () => {
    expect(loadBoardSkin(mem())).toBe('pergamen');
  });
  it('uložený platný skin', () => {
    expect(loadBoardSkin(mem({ [VZHLED_KEY]: '{"board":"ocel"}' }))).toBe('ocel');
  });
  it('neznámý skin, rozbitý JSON, chybějící úložiště → pergamen', () => {
    expect(loadBoardSkin(mem({ [VZHLED_KEY]: '{"board":"xyz"}' }))).toBe('pergamen');
    expect(loadBoardSkin(mem({ [VZHLED_KEY]: '{rozbité' }))).toBe('pergamen');
    expect(loadBoardSkin(mem({ [VZHLED_KEY]: 'null' }))).toBe('pergamen');
    expect(loadBoardSkin(null)).toBe('pergamen');
    expect(loadBoardSkin({ getItem: () => { throw new Error('zakázáno'); } })).toBe('pergamen');
  });
  it('načtení nemaže cizí klíče', () => {
    const s = mem({ [VZHLED_KEY]: '{"board":"ocel","figury":"x"}' });
    loadBoardSkin(s);
    expect(s.map.get(VZHLED_KEY)).toBe('{"board":"ocel","figury":"x"}');
  });
});
