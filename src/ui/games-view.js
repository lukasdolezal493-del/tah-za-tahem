import { fetchGames, NICK_KEY } from '../games/chesscom.js';
import { parseGamePgn } from '../games/pgn.js';
import { findOpening } from '../openings/lookup.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const RESULT = { vyhra: 'Výhra', prohra: 'Prohra', remiza: 'Remíza' };
const TIME = { rapid: 'rapid', blitz: 'blitz', bullet: 'bullet', daily: 'korespondenčně' };

export function formatDate(unixSec) {
  const d = new Date(unixSec * 1000);
  return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
}

/** Název do hlavičky rozboru: „Ty (bílé) vs soupeř (990) · Výhra · 28. 11. 2026“ */
export function gameTitle(g) {
  const color = g.myColor === 'w' ? 'bílé' : 'černé';
  const parts = [`Ty (${color}) vs ${g.opponent}${g.opponentElo ? ` (${g.opponentElo})` : ''}`];
  if (g.result) parts.push(RESULT[g.result]);
  if (g.endTime) parts.push(formatDate(g.endTime));
  return parts.join(' · ');
}

/** Stránka Partie (čistá funkce). */
export function renderGamesPage({ nick = '', games = [], loading = false, error = '', next = null, loaded = false, pasteError = '' }) {
  const rows = games.map((g, i) => `
    <li><button type="button" class="game-row" data-game="${i}">
      <span class="g-color g-${g.myColor}" title="${g.myColor === 'w' ? 'Hrál jsi bílými' : 'Hrál jsi černými'}"></span>
      <span class="g-main"><strong>${esc(g.opponent)}</strong> <small>(${esc(g.opponentElo)})</small><br><small class="g-meta">${esc(g.openingCz || g.opening || '')}</small></span>
      <span class="g-side"><span class="g-res g-res-${g.result}">${RESULT[g.result]}</span><br><small class="g-meta">${formatDate(g.endTime)} · ${esc(TIME[g.timeClass] ?? g.timeClass)}</small></span>
    </button></li>`).join('');
  let list = '';
  if (loading && !games.length) list = '<p class="loading">Stahuju partie z chess.com…</p>';
  else if (loaded && !games.length && !error) list = '<p class="hint">Žádné partie jsem nenašel.</p>';
  else if (games.length) list = `<ul class="game-list">${rows}</ul>`;
  const more = next !== null && games.length
    ? `<button type="button" class="btn" data-action="more"${loading ? ' disabled' : ''}>${loading ? 'Stahuju…' : 'Načíst starší'}</button>` : '';
  return `
    <h2 class="page-title">Partie</h2>
    <p class="hint">Vyber dohranou partii z chess.com a projdeš ji tah po tahu. Ukážu ti, kde jsi opustil plán z lekce, a najdu tahy, které partii rozhodly.</p>
    <form class="nick-form" data-form="nick">
      <label for="nick">Tvoje přezdívka na chess.com</label>
      <div class="nick-row">
        <input id="nick" name="nick" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(nick)}">
        <button type="submit" class="btn btn-primary"${loading ? ' disabled' : ''}>Načíst partie</button>
      </div>
    </form>
    ${error ? `<p class="error">${esc(error)}</p>` : ''}
    ${list}
    <div class="controls">${more}</div>
    <details class="paste"${pasteError ? ' open' : ''}>
      <summary>Vložit zápis partie ručně (PGN)</summary>
      <p class="hint">Na chess.com otevři partii → Sdílet → PGN → Kopírovat. Pak to vlož sem.</p>
      <form data-form="pgn">
        <textarea name="pgn" rows="6" placeholder="1. e4 e5 2. Nf3 Nc6 …"></textarea>
        <fieldset class="color-pick"><legend>Hrál jsem za</legend>
          <label><input type="radio" name="color" value="w" checked> bílé</label>
          <label><input type="radio" name="color" value="b"> černé</label>
        </fieldset>
        ${pasteError ? `<p class="error">${esc(pasteError)}</p>` : ''}
        <button type="submit" class="btn btn-primary">Rozebrat partii</button>
      </form>
    </details>`;
}

/**
 * Záložka Partie. Stav (seznam) zůstává mezi návštěvami.
 * onOpen({ fens, uci, sanEn, myColor, title }) se zavolá po výběru partie.
 */
export function createGamesView({ onOpen, fetch: fetchFn = (...a) => globalThis.fetch(...a), getDb = () => null, storage = globalThis.localStorage }) {
  let nick = '';
  try { nick = storage?.getItem(NICK_KEY) ?? ''; } catch { /* soukromý režim */ }
  const state = { nick, games: [], loading: false, error: '', next: null, loaded: false, pasteError: '' };
  let el = null;

  const render = () => {
    if (!el) return;
    state.games = withOpenings(state.games);
    el.innerHTML = renderGamesPage(state);
  };

  /** České názvy zahájení (až když je databáze načtená; každou partii jen jednou). */
  function withOpenings(games) {
    const db = getDb();
    if (!db) return games;
    return games.map((g) => {
      if (g.openingCz !== undefined) return g;
      try {
        const p = parseGamePgn(g.pgn);
        return { ...g, openingCz: findOpening(db, p.fens.slice(0, 31))?.nameCz ?? null };
      } catch {
        return { ...g, openingCz: null };
      }
    });
  }

  async function load(more) {
    if (state.loading) return;
    state.loading = true;
    state.error = '';
    if (!more) { state.games = []; state.next = null; state.loaded = false; }
    render();
    try {
      const r = await fetchGames(state.nick, { fetch: fetchFn, from: more ? state.next : 0 });
      const seen = new Set(state.games.map((g) => g.id));
      state.games = state.games.concat(r.games.filter((g) => !seen.has(g.id)));
      state.next = r.next;
      try { storage?.setItem(NICK_KEY, state.nick.trim()); } catch { /* nic */ }
    } catch (e) {
      state.error = e.message;
    } finally {
      state.loading = false;
      state.loaded = true;
      render();
    }
  }

  function open(game) {
    try {
      const p = parseGamePgn(game.pgn);
      onOpen({ ...p, myColor: game.myColor, title: gameTitle(game), meta: { id: game.id, endTime: game.endTime } });
    } catch (e) {
      state.error = e.message;
      render();
    }
  }

  function openPasted(form) {
    try {
      const p = parseGamePgn(form.querySelector('[name="pgn"]').value);
      const h = p.headers;
      const n = state.nick.toLowerCase();
      let myColor = form.querySelector('input[name="color"]:checked')?.value === 'b' ? 'b' : 'w';
      if (n && h.White?.toLowerCase() === n) myColor = 'w';
      else if (n && h.Black?.toLowerCase() === n) myColor = 'b';
      const opp = myColor === 'w' ? h.Black : h.White;
      const oppElo = myColor === 'w' ? h.BlackElo : h.WhiteElo;
      state.pasteError = '';
      onOpen({
        ...p,
        myColor,
        title: gameTitle({ myColor, opponent: opp && opp !== '?' ? opp : 'soupeř', opponentElo: oppElo && oppElo !== '?' ? oppElo : '' }),
      });
    } catch (err) {
      state.pasteError = err.message;
      render();
    }
  }

  function onSubmit(e) {
    const form = e.target.closest('form');
    if (!form) return;
    e.preventDefault();
    if (form.dataset.form === 'nick') {
      state.nick = form.querySelector('[name="nick"]').value.trim();
      load(false);
    } else if (form.dataset.form === 'pgn') {
      openPasted(form);
    }
  }

  function onClick(e) {
    const row = e.target.closest('[data-game]');
    if (row) { open(state.games[Number(row.dataset.game)]); return; }
    if (e.target.closest('[data-action="more"]')) load(true);
  }

  return {
    mount(target) {
      el = target;
      el.onclick = onClick;
      el.onsubmit = onSubmit;
      render();
      if (state.nick && !state.loaded && !state.loading) load(false);
    },
    state,
  };
}
