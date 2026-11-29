const API = 'https://api.chess.com/pub/player/';
export const NICK_KEY = 'tzt-chesscom-user';

const DRAWS = new Set(['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient']);

/** 'Scotch-Game-Classical-Variation-5.Nxc6-bxc6' → 'Scotch Game Classical Variation' */
export function openingFromEcoUrl(url) {
  const slug = String(url ?? '').split('/openings/')[1];
  if (!slug) return '';
  const words = [];
  for (const w of slug.split('-')) {
    if (/\d/.test(w)) break;
    words.push(w);
  }
  return words.join(' ');
}

function resultFor(me) {
  if (me.result === 'win') return 'vyhra';
  if (DRAWS.has(me.result)) return 'remiza';
  return 'prohra';
}

/** Partie z archivu chess.com → to, co ukazuje seznam. null = není klasický šach. */
export function normalizeGame(raw, nick) {
  if (raw.rules !== 'chess' || !raw.pgn) return null;
  // partie bez jediného tahu (opuštěná hned na začátku) nemá co rozebírat
  const movetext = raw.pgn.replace(/\[[^\]]*\]\s*/g, '').trim();
  if (!/^1\./.test(movetext)) return null;
  const n = nick.toLowerCase();
  const myColor = raw.white?.username?.toLowerCase() === n ? 'w' : raw.black?.username?.toLowerCase() === n ? 'b' : null;
  if (!myColor) return null;
  const me = myColor === 'w' ? raw.white : raw.black;
  const opp = myColor === 'w' ? raw.black : raw.white;
  return {
    id: raw.uuid || raw.url,
    url: raw.url,
    pgn: raw.pgn,
    myColor,
    opponent: opp.username,
    opponentElo: opp.rating,
    myElo: me.rating,
    result: resultFor(me),
    timeClass: raw.time_class,
    endTime: raw.end_time,
    opening: openingFromEcoUrl(raw.eco),
  };
}

async function getJson(fetchFn, url, nick) {
  let res;
  try {
    res = await fetchFn(url);
  } catch {
    throw new Error('Nepovedlo se spojit s chess.com. Jsi online?');
  }
  if (res.status === 404) throw new Error(`Hráče „${nick}“ na chess.com nevidím. Zkontroluj přezdívku.`);
  if (!res.ok) throw new Error('Chess.com teď neodpovídá. Zkus to za chvíli.');
  return res.json();
}

/**
 * Poslední partie hráče, od nejnovější.
 * `from` = kolik nejnovějších měsíců už bylo načteno (pro „Načíst starší“).
 * @returns {Promise<{games: object[], next: number|null}>} next = hodnota `from` pro další dávku
 */
export async function fetchGames(nick, { fetch: fetchFn = globalThis.fetch, from = 0, min = 30 } = {}) {
  const clean = String(nick ?? '').trim();
  if (!clean) throw new Error('Napiš svou přezdívku z chess.com.');
  const base = API + encodeURIComponent(clean.toLowerCase());
  const { archives = [] } = await getJson(fetchFn, base + '/games/archives', clean);
  const months = [...archives].reverse();
  const games = [];
  let i = from;
  while (i < months.length && games.length < min) {
    const data = await getJson(fetchFn, months[i], clean);
    const list = (data.games ?? []).map((g) => normalizeGame(g, clean)).filter(Boolean);
    games.push(...list.sort((a, b) => b.endTime - a.endTime));
    i++;
  }
  return { games, next: i < months.length ? i : null };
}
