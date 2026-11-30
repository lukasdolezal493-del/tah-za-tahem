// Vzhled šachovnice. Ostatní skiny jsou budoucí odměny ve sbírce (etapa 4); zatím bez přepínače.
export const BOARD_SKINS = ['pergamen', 'ocel', 'kovarna', 'tmave-drevo'];
export const VZHLED_KEY = 'tzt-vzhled-v1';

const defaultStorage = () => (typeof localStorage !== 'undefined' ? localStorage : null);

/** Uložený skin šachovnice, jinak 'pergamen'. Nikdy nevyhodí výjimku. */
export function loadBoardSkin(storage = defaultStorage()) {
  try {
    const board = JSON.parse(storage?.getItem(VZHLED_KEY) ?? 'null')?.board;
    return BOARD_SKINS.includes(board) ? board : 'pergamen';
  } catch {
    return 'pergamen';
  }
}
