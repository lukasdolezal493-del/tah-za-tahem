import { Chess } from 'chess.js';
import { Engine, createStockfishWorker } from '../engine/engine.js';
import { reviewMove } from '../analysis/review.js';
import { findOpening } from '../openings/lookup.js';
import { toCzechSan, formatLine } from '../chess/notation.js';
import { LESSONS } from '../lessons/index.js';
import { findDeviation } from '../games/repertoire.js';
import { loadChoice, selectedLessons } from '../repertoire/choice.js';
import STATS from '../lessons/stats.json';
import { analyseGame, pickKeyMoments } from '../games/key-moments.js';
import { renderPanel } from './panel.js';
import { renderGameBox, numbered } from './game-box.js';
import { createBoard } from './board.js';

const START = new Chess().fen();
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const LAYOUT = `
  <p class="view-hint">Táhni za obě barvy, já ti řeknu, jak to bylo. Svou partii z chess.com otevřeš v záložce Partie.</p>
  <main class="layout">
    <section class="board-wrap">
      <div id="board" class="board"></div>
      <div class="controls">
        <button type="button" class="btn" data-action="back">◀ Zpět</button>
        <button type="button" class="btn" data-action="forward">Vpřed ▶</button>
        <button type="button" class="btn" data-action="flip">Otočit</button>
        <button type="button" class="btn" data-action="new">Nová partie</button>
        <button type="button" class="btn" data-action="fen">Vložit pozici</button>
      </div>
      <p id="moves" class="moves"></p>
    </section>
    <section class="side">
      <div id="game" class="panel game-box" hidden></div>
      <div id="line" class="line" hidden></div>
      <div id="panel" class="panel"></div>
    </section>
  </main>`;

/** Rozbor. Vrací { loadGame } pro otevření partie z chess.com. */
const SAVE_KEY = 'tzt-rozbor-v1';
/** Sem se uloží původní rozbor, když ho obnova nezvládne — ať se nikdy neztratí. */
const BACKUP_KEY = 'tzt-rozbor-zaloha';
const defaultStorage = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
};

export function startApp(root, { onScanned = () => {}, storage = defaultStorage() } = {}) {
  root.innerHTML = LAYOUT;
  const $ = (id) => root.querySelector('#' + id);
  const state = { fens: [START], moves: [], idx: 0, line: null, engineError: false, db: null, game: null };
  let frozen = false; // po obnově ze zálohy (před reloadem) už rozbor nesmí přepsat obnovená data
  globalThis.addEventListener?.('tzt-obnova', () => { frozen = true; });
  let restoring = false; // během obnovy se neukládá (rozpracovaný stav by přepsal uložený rozbor)

  let engine;
  let engineReady = Promise.reject(new Error('engine'));
  engineReady.catch(() => {});
  try {
    engine = new Engine(createStockfishWorker);
    engineReady = engine.ready();
    engineReady.catch(() => { state.engineError = true; render(); });
  } catch {
    state.engineError = true;
  }
  // druhý engine jen na procházení celé partie, ať neruší rozbor tahu na obrazovce
  let scanEngine = null;
  let scanReady = null;
  let scrolledIdx = -1;

  function dropScanEngine() {
    try { scanEngine?.terminate(); } catch { /* nic */ }
    scanEngine = null;
    scanReady = null;
  }

  fetch(import.meta.env.BASE_URL + 'openings.json')
    .then((r) => r.json())
    .then((db) => { state.db = db; render(); })
    .catch(() => {});

  const board = createBoard($('board'), {
    getFen: () => state.fens[state.idx],
    canMove: () => !state.line,
    onMove: playMove,
  });

  function playMove(uci) {
    const fen = state.fens[state.idx];
    const chess = new Chess(fen);
    let move;
    try {
      move = chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    } catch {
      board.setPosition(fen, false);
      return;
    }
    const next = state.moves[state.idx];
    if (next && next.uci === uci) {
      // stejný tah jako v partii = jen krok vpřed
      goTo(state.idx + 1);
      return;
    }
    if (state.game && !state.game.branched && state.idx < state.moves.length) {
      state.game.branched = { fens: state.fens, moves: state.moves, idx: state.idx };
    }
    state.fens = state.fens.slice(0, state.idx + 1).concat(chess.fen());
    state.moves = state.moves.slice(0, state.idx).concat({ uci, san: toCzechSan(move.san), review: null, loading: false });
    state.idx++;
    board.setPosition(chess.fen(), false);
    board.clearArrows();
    analyse(state.idx);
    render();
    save();
  }

  async function analyse(i) {
    const entry = state.moves[i - 1];
    if (!entry || entry.review || entry.loading || state.engineError) return;
    entry.loading = true;
    entry.error = false;
    const fens = state.fens;
    const history = state.moves.slice(0, i - 1).map((m) => m.uci);
    try {
      await engineReady;
      entry.review = await reviewMove(engine, fens[i - 1], entry.uci, { history });
    } catch (e) {
      if (e.message !== 'zruseno') entry.error = true;
    } finally {
      entry.loading = false;
      render();
      save();
    }
    // rozbor zrušil novější tah, ale tenhle tah je zrovna na obrazovce → rozebrat znovu
    if (!entry.review && !entry.error && state.moves[state.idx - 1] === entry) analyse(state.idx);
  }

  function goTo(idx) {
    state.idx = Math.max(0, Math.min(idx, state.fens.length - 1));
    state.line = null;
    board.setPosition(state.fens[state.idx]);
    board.clearArrows();
    analyse(state.idx);
    render();
    save();
  }

  function stopScan() {
    if (state.game?.signal) state.game.signal.cancelled = true;
  }

  function clearGame() {
    stopScan();
    if (state.game) board.setOrientation('w');
    state.game = null;
  }

  /** Otevře partii: tahy, pozice a moje barva. */
  function loadGame({ fens, uci, sanEn, myColor, title, meta = null }) {
    clearGame();
    state.fens = fens;
    state.moves = uci.map((u, i) => ({ uci: u, san: toCzechSan(sanEn[i]), review: null, loading: false }));
    const { choice } = loadChoice();
    const mine = selectedLessons(LESSONS, choice).filter((l) => l.color === myColor);
    const deviation = findDeviation(mine, { fens, uci, sanEn, myColor }, { stats: STATS, choice });
    state.game = { title, myColor, deviation, moments: null, scan: null, scanError: '', branched: null, fens, moves: state.moves, signal: null, meta };
    board.setOrientation(myColor);
    goTo(0);
  }

  async function scan() {
    const g = state.game;
    if (!g || g.scan) return;
    const signal = { cancelled: false };
    g.signal = signal;
    g.scanError = '';
    g.scan = { done: 0, total: g.fens.length };
    render();
    try {
      if (!scanEngine) {
        scanEngine = new Engine(createStockfishWorker);
        scanReady = scanEngine.ready();
      }
      await scanReady;
      if (signal.cancelled) throw new Error('zruseno');
      const scores = await analyseGame(scanEngine, g.fens, {
        signal,
        onProgress: (done, total) => {
          if (signal.cancelled) return;
          g.scan = { done, total };
          if (state.game !== g) return;
          // jen číslo průběhu, ať se tlačítka pod prstem nepřekreslují
          const p = root.querySelector('#scan-progress');
          if (p) p.textContent = `${done}/${total}`;
          else render();
        },
      });
      g.moments = pickKeyMoments(scores, g.fens);
      if (g.meta && Number.isFinite(g.meta.endTime)) onScanned(g.meta);
    } catch (e) {
      if (e.message !== 'zruseno') g.scanError = 'Partii se nepodařilo projít. Zkus to znovu.';
      if (e.message !== 'zruseno') dropScanEngine();
    } finally {
      g.scan = null;
      if (state.game === g) { render(); save(); }
    }
  }

  function restoreGame() {
    const g = state.game;
    if (!g?.branched) return;
    const b = g.branched;
    g.branched = null;
    state.fens = b.fens;
    state.moves = b.moves;
    goTo(b.idx);
  }

  /** Ukázka varianty: 'better' = lepší tah z pozice před tahem, 'punish' = trest z pozice po tahu. */
  function showLine(kind = 'better') {
    const entry = state.moves[state.idx - 1];
    const ucis = kind === 'punish' ? entry?.review?.punishLineUci : entry?.review?.bestLineUci;
    if (!ucis?.length) return;
    const fens = [state.fens[kind === 'punish' ? state.idx : state.idx - 1]];
    const c = new Chess(fens[0]);
    const sans = [];
    for (const u of ucis) {
      try {
        const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        sans.push(toCzechSan(m.san));
        fens.push(c.fen());
      } catch {
        break;
      }
    }
    state.line = { fens, ucis: ucis.slice(0, sans.length), sans, i: 0, kind };
    lineStep(0);
  }

  function lineStep(i) {
    const L = state.line;
    L.i = Math.max(0, Math.min(i, L.sans.length));
    board.setPosition(L.fens[L.i]);
    if (L.i < L.sans.length) board.showArrow(L.ucis[L.i], L.i === 0 ? 'success' : 'info');
    else board.clearArrows();
    render();
  }

  /** Zápis tahů; v partii jsou tahy klikací (skok na tah). */
  function renderMoves() {
    if (!state.game) {
      const sans = state.moves.map((m) => m.san);
      const played = formatLine(state.fens[0], sans.slice(0, state.idx));
      return esc(played + (state.idx < sans.length ? ' …' : ''));
    }
    return state.moves.map((m, i) => {
      const [, turn, , , , full] = state.fens[i].split(' ');
      const num = turn === 'w' ? `<span class="num">${full}.</span>` : (i === 0 ? `<span class="num">${full}…</span>` : '');
      const btn = `<button type="button" class="mv${i + 1 === state.idx ? ' current' : ''}" data-goto="${i + 1}">${esc(m.san)}</button>`;
      // číslo tahu + tah bílého + tah černého drží pohromadě na řádku
      const open = turn === 'w' || i === 0 ? '<span class="pair">' : '';
      const close = turn === 'b' || i === state.moves.length - 1 ? '</span>' : '';
      return open + num + btn + close;
    }).join(' ');
  }

  function render() {
    const entry = state.moves[state.idx - 1];
    const opening = state.db ? findOpening(state.db, state.fens.slice(0, state.idx + 1)) : null;
    if (entry?.error) {
      $('panel').innerHTML = '<p class="error">Tenhle tah se nepodařilo rozebrat.</p>';
    } else {
      const loading = !!entry && !entry.review && !state.engineError;
      const pos = new Chess(state.fens[state.idx]);
      const gameOver = pos.isCheckmate() ? 'mat' : pos.isStalemate() ? 'pat' : null;
      const mine = state.game && entry ? state.fens[state.idx - 1].split(' ')[1] === state.game.myColor : null;
      const nextPlayed = state.game && !state.game.branched ? state.moves[state.idx]?.san ?? null : null;
      const nextReview = nextPlayed ? state.moves[state.idx].review ?? null : null;
      if (nextPlayed && !nextReview && !state.moves[state.idx].error && !mine && ['chyba', 'hruba'].includes(entry?.review?.grade)) setTimeout(() => analyse(state.idx + 1), 0);
      $('panel').innerHTML = renderPanel({ review: entry?.review ?? null, loading, engineError: state.engineError, opening, gameOver, mine, nextPlayed, nextReview });
    }

    const movesEl = $('moves');
    movesEl.classList.toggle('moves-list', !!state.game);
    movesEl.innerHTML = renderMoves();
    // aktuální tah posunout do okénka se zápisem (jen okénko, ne celou stránku)
    const cur = scrolledIdx !== state.idx ? movesEl.querySelector('.mv.current') : null;
    scrolledIdx = state.idx;
    if (cur && (cur.offsetTop < movesEl.scrollTop || cur.offsetTop > movesEl.scrollTop + movesEl.clientHeight - cur.offsetHeight)) {
      movesEl.scrollTop = cur.offsetTop - movesEl.clientHeight / 2;
    }

    const gameEl = $('game');
    const g = state.game;
    gameEl.hidden = !g;
    gameEl.innerHTML = g ? renderGameBox(g, state.idx, (ply) => numbered(g.fens[ply - 1], g.moves[ply - 1].san)) : '';

    const lineEl = $('line');
    if (!state.line) {
      lineEl.hidden = true;
      lineEl.innerHTML = '';
      return;
    }
    const L = state.line;
    const shown = formatLine(L.fens[0], L.sans.slice(0, L.i));
    const next = L.i < L.sans.length ? `Další tah (šipka): <strong>${L.sans[L.i]}</strong>` : 'Konec ukázky.';
    lineEl.hidden = false;
    lineEl.innerHTML = `
      <div class="line-title">${L.kind === 'punish' ? 'Jak chybu potrestat' : 'Ukázka lepšího pokračování'}</div>
      <p class="line-moves">${shown || (L.kind === 'punish' ? '(pozice po chybě)' : '(pozice před tahem)')}</p>
      <p>${next}</p>
      <div class="controls">
        <button type="button" class="btn" data-action="line-prev">◀</button>
        <button type="button" class="btn btn-primary" data-action="line-next">▶</button>
        <button type="button" class="btn" data-action="line-exit">Zpět do partie</button>
      </div>`;
  }

  function loadFen() {
    const fen = window.prompt('Vlož pozici (FEN):');
    if (!fen) return;
    try {
      const c = new Chess(fen.trim());
      clearGame();
      state.fens = [c.fen()];
      state.moves = [];
      goTo(0);
    } catch {
      window.alert('Tahle pozice není platná. Zkontroluj zápis FEN.');
    }
  }

  const actions = {
    back: () => goTo(state.idx - 1),
    forward: () => goTo(state.idx + 1),
    flip: () => board.flip(),
    new: () => { clearGame(); state.fens = [START]; state.moves = []; goTo(0); },
    fen: loadFen,
    'show-line': () => showLine('better'),
    'show-punish': () => showLine('punish'),
    'line-next': () => lineStep(state.line.i + 1),
    'line-prev': () => lineStep(state.line.i - 1),
    'line-exit': () => goTo(state.idx),
    scan,
    'scan-stop': stopScan,
    'game-restore': restoreGame,
  };

  root.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-goto]');
    if (jump) {
      const ply = Number(jump.dataset.goto);
      // klik v boxu partie po vlastní odbočce → nejdřív zpět k partii
      if (state.game?.branched && jump.closest('#game')) restoreGame();
      goTo(ply);
      return;
    }
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (action && actions[action]) actions[action]();
  });

  /** Uloží rozbor (partie nebo volná hra, pozice, rozbory tahů, klíčové okamžiky), ať jde navázat po zavření appky. */
  function save() {
    if (restoring || frozen) return;
    try {
      const g = state.game;
      const base = g?.branched ?? { fens: state.fens, moves: state.moves, idx: state.idx };
      storage?.setItem(SAVE_KEY, JSON.stringify({
        v: 1,
        startFen: base.fens[0],
        uci: base.moves.map((m) => m.uci),
        reviews: base.moves.map((m) => m.review ?? null),
        idx: base.idx,
        game: g ? { title: g.title, myColor: g.myColor, meta: g.meta, moments: g.moments } : null,
      }));
    } catch { /* plné nebo zakázané úložiště — rozbor se jen neuloží */ }
  }

  /** Obnoví uložený rozbor. Když obnova selže, původní data se nejdřív zazálohují (tzt-rozbor-zaloha)
   *  a appka ukáže aspoň tahy bez partie — uložený rozbor se nikdy nepřepíše prázdnou šachovnicí. */
  function restore() {
    let raw = null;
    try { raw = storage?.getItem(SAVE_KEY) ?? null; } catch { return; }
    if (!raw) return;
    const backup = (why) => {
      try {
        const old = JSON.parse(storage.getItem(BACKUP_KEY) ?? 'null');
        if (old?.raw === raw) return;
        storage.setItem(BACKUP_KEY, JSON.stringify({ at: new Date().toISOString(), why: String(why?.message ?? why), raw }));
      } catch { /* úložiště nejde — nic víc nezmůžeme */ }
    };
    let d;
    try { d = JSON.parse(raw); } catch (e) { backup(e); return; }
    if (!d || d.v !== 1 || !Array.isArray(d.uci)) { backup('neznámý formát'); return; }
    if (!d.uci.length) return;
    restoring = true;
    try {
      let fens;
      let sanEn;
      try {
        const c = new Chess(d.startFen ?? START);
        fens = [c.fen()];
        sanEn = [];
        for (const u of d.uci) {
          const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
          sanEn.push(m.san);
          fens.push(c.fen());
        }
      } catch (e) {
        // tahy nejdou přehrát → prázdná šachovnice, ale data zůstanou v záloze
        backup(e);
        clearGame();
        state.fens = [START];
        state.moves = [];
        goTo(0);
        return;
      }
      const freePlay = () => {
        state.fens = fens;
        state.moves = d.uci.map((u, i) => ({ uci: u, san: toCzechSan(sanEn[i]), review: null, loading: false }));
      };
      if (d.game) {
        try {
          loadGame({ fens, uci: d.uci, sanEn, myColor: d.game.myColor === 'b' ? 'b' : 'w', title: String(d.game.title ?? ''), meta: d.game.meta ?? null });
          if (Array.isArray(d.game.moments)) state.game.moments = d.game.moments;
        } catch (e) {
          // partie nejde otevřít → aspoň tahy a rozbory jako volná hra
          backup(e);
          clearGame();
          freePlay();
        }
      } else {
        freePlay();
      }
      (Array.isArray(d.reviews) ? d.reviews : []).forEach((r, i) => {
        if (r && typeof r === 'object' && state.moves[i]) state.moves[i].review = r;
      });
      try {
        goTo(Number.isInteger(d.idx) ? d.idx : 0);
      } catch (e) {
        // nejde vykreslit (třeba rozbor ze starší verze) → zahodit jen hodnocení, tahy zůstanou
        backup(e);
        state.moves.forEach((m) => { m.review = null; });
        try { goTo(Number.isInteger(d.idx) ? d.idx : 0); } catch { /* zůstane, co jde */ }
      }
    } finally {
      restoring = false;
    }
  }

  restore();
  document.addEventListener?.('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
  render();
  return { loadGame, getDb: () => state.db };
}
