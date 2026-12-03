// Vzhled šachovnice a figurek. Kromě výchozích se odemykají ve sbírce (Cesta slávy).
export const BOARD_SKINS = ['pergamen', 'ocel', 'kovarna', 'tmave-drevo', 'mramor'];
export const PIECE_SETS = ['standard', 'bronz', 'stribro', 'zlato', 'legenda'];
export const VZHLED_KEY = 'tzt-vzhled-v1';

// světlé / tmavé pole / rám — pro náhledy ve sbírce (musí sedět s board-skins.css, hlídá test)
export const SKIN_COLORS = {
  pergamen: ['#e6d3a6', '#7a5a36', '#6b4a1e'],
  ocel: ['#8a8577', '#3b3a37', '#3a3a40'],
  kovarna: ['#6e6a63', '#26252a', '#8e1a12'],
  'tmave-drevo': ['#c8a86e', '#5e3b1e', '#8a6a2e'],
  mramor: ['#ece8e1', '#7d8a90', '#b8b2a4'],
};

const defaultStorage = () => {
  try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
};

function read(storage) {
  try {
    const v = JSON.parse(storage?.getItem(VZHLED_KEY) ?? 'null');
    return v && typeof v === 'object' ? v : {};
  } catch {
    return {};
  }
}

/** Uložený skin šachovnice, jinak 'pergamen'. Nikdy nevyhodí výjimku. */
export function loadBoardSkin(storage = defaultStorage()) {
  const b = read(storage).board;
  return BOARD_SKINS.includes(b) ? b : 'pergamen';
}

/** Uložená sada figurek, jinak 'standard'. */
export function loadPieceSet(storage = defaultStorage()) {
  const p = read(storage).pieces;
  return PIECE_SETS.includes(p) ? p : 'standard';
}

/** Uloží výběr ({ board } nebo { pieces }), ostatní zachová. */
export function saveLook(change, storage = defaultStorage()) {
  try {
    storage?.setItem(VZHLED_KEY, JSON.stringify({ ...read(storage), ...change }));
  } catch { /* plné nebo zakázané úložiště */ }
}
