import { Chess } from 'chess.js';
import { THEMES } from '../puzzles/themes.js';
import { loadTheme } from '../puzzles/loader.js';
import { startPuzzle, checkMove } from '../puzzles/puzzle.js';
import { loadProgram, saveProgram, recordPuzzle, nextPuzzle, nextFailed, themeRating } from '../puzzles/progress.js';
import { recordEvent, loadToday } from '../program/events.js';
import { XP } from '../program/day.js';
import { createBoard } from './board.js';
import { describeSan, toCzechSan } from '../chess/notation.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CREDIT = '<p class="credit">Úlohy: lichess.org (CC0)</p>';

/** Zahraje UCI tah; u proměny bez znaku doplní dámu. */
function play(chess, uci) {
  const piece = chess.get(uci.slice(0, 2));
  const promo = uci[4] ?? (piece?.type === 'p' && /[18]$/.test(uci.slice(2, 4)) ? 'q' : undefined);
  return chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: promo });
}

/** Seznam témat s ratingem (čistá funkce). */
export function renderThemeList(state) {
  const items = THEMES.map((t) => `<li><a class="lesson-link" href="#ulohy/${t.id}">${esc(t.title)}<span class="mastery">${themeRating(state, t.id)}</span></a></li>`).join('');
  return `<h2 class="page-title">Úlohy</h2>
<p class="hint">Taktické úlohy podle témat. Číslo vpravo je tvůj rating v tématu — roste, když úlohy řešíš bez nápovědy.</p>
<ul class="lesson-list">${items}</ul>${CREDIT}`;
}

/** Obrazovka úloh: bez tématu seznam, s tématem řešení úloh. */
export function mountPuzzles(container, { theme, storage, fetchFn, delay = 400, day = false } = {}) {
  container.onclick = null;
  const meta = THEMES.find((t) => t.id === theme);
  if (!meta) {
    container.innerHTML = renderThemeList(loadProgram(storage));
    return () => {};
  }

  let timers = [];
  let board = null;
  let pz = null; // aktuální úloha
  let ply = 0; // kolik půltahů řešení už padlo
  let phase = 'loading'; // loading | error | empty | play | opponent | solved | wrong | solution
  let hinted = false;
  let msg = '';
  let endFen = null; // pozice po matu jiným tahem, než je v řešení
  let alive = true; // obrazovka ještě nebyla opuštěna
  let loadId = 0; // platí jen poslední načtení
  let startedAt = 0; // čas startu úlohy (ochrana proti dvojkliku)
  const later = (fn, ms = delay) => timers.push(setTimeout(fn, ms));
  const stopTimers = () => { timers.forEach(clearTimeout); timers = []; };

  container.innerHTML = `${day ? '<a class="back" href="#dnes">← Zpět na Dnes</a>' : '<a class="back" href="#ulohy">← Všechna témata</a>'}
<div class="lesson-play"><div id="puzzle-board" class="board"></div>
<div class="lesson-side panel"><h2 class="lesson-title">${esc(meta.title)}</h2>
<div id="puzzle-msg" class="puzzle-msg"></div><div id="puzzle-actions" class="puzzle-actions"></div>
<p class="hint" id="puzzle-rating"></p>${CREDIT}</div></div>`;
  const $ = (id) => container.querySelector('#' + id);

  const fenNow = () => {
    if (endFen) return endFen;
    const chess = new Chess(pz.fen);
    for (const m of pz.moves.slice(0, ply)) play(chess, m);
    return chess.fen();
  };
  const side = () => (startPuzzle(pz).orientation === 'w' ? 'bílými' : 'černými');
  const btn = (action, label, primary = false) => `<button type="button" class="btn${primary ? ' btn-primary' : ''}" data-action="${action}">${label}</button>`;

  function render() {
    let text = msg;
    let actions = '';
    if (phase === 'loading') text = '<p class="loading">Načítám úlohy…</p>';
    else if (phase === 'error') {
      text = '<p class="fb fb-wrong">Úlohy se nepodařilo načíst. Zkus to znovu s internetem.</p>';
      actions = btn('puzzle-retry', 'Zkusit znovu', true);
    } else if (phase === 'empty') text = '<p class="fb fb-ok">V tomhle tématu máš všechny úlohy vyřešené. Skvělá práce!</p>';
    else if (phase === 'play') {
      text = `${msg}<p class="turn">Jsi na tahu — hraješ ${side()}. Najdi nejlepší tah.</p>`;
      actions = hinted ? '' : btn('puzzle-hint', 'Nápověda');
    } else if (phase === 'opponent') text = `${msg}<p class="turn">Soupeř odpovídá…</p>`;
    else if (phase === 'wrong') actions = btn('puzzle-solution', 'Ukázat řešení') + btn('puzzle-next', 'Další úloha', true);
    else actions = btn('puzzle-next', 'Další úloha', true); // solved, solution
    $('puzzle-msg').innerHTML = text;
    $('puzzle-actions').innerHTML = actions;
    const r = themeRating(loadProgram(storage), theme);
    $('puzzle-rating').textContent = phase === 'loading' || phase === 'error' ? '' : `Tvůj rating v tématu: ${r}${pz ? ` · úloha ${pz.rating}` : ''}${day ? ` · dnes dohráno ${loadToday({ storage }).day.puzzles}` : ''}`;
  }

  /** Zapíše výsledek, vrátí změnu ratingu. */
  let xpGain = 0;
  function record(solved, clean) {
    const before = loadProgram(storage);
    const firstSeen = !before.puzzles.solved.includes(pz.id) && !before.puzzles.failed.includes(pz.id);
    const after = recordPuzzle(before, theme, pz, { solved, clean });
    saveProgram(after, storage);
    recordEvent({ type: 'puzzle', theme, id: pz.id, solved, clean, firstSeen, day }, { storage });
    xpGain = solved && clean && firstSeen ? XP.puzzle : 0;
    return themeRating(after, theme) - themeRating(before, theme);
  }

  function onMove(uci) {
    if (phase !== 'play') return;
    board.clearMarks();
    const r = checkMove(pz, ply, uci);
    if (r.result === 'spatne') {
      const d = record(false, !hinted);
      phase = 'wrong';
      msg = `<p class="fb fb-wrong">Tohle není ono.${d ? ` (${d})` : ''}</p>`;
      board.setPosition(fenNow(), false);
    } else if (r.result === 'vyreseno') {
      const chess = new Chess(fenNow());
      play(chess, uci);
      endFen = chess.fen();
      const d = record(true, !hinted);
      phase = 'solved';
      msg = hinted
        ? '<p class="fb fb-ok">Vyřešeno s nápovědou — rating se nemění.</p>'
        : `<p class="fb fb-ok">Vyřešeno! Rating +${d}${xpGain ? ` · ⭐ +${xpGain} bodů` : ''}</p>`;
      board.setPosition(endFen, false);
      board.clearArrows();
    } else {
      ply += 1;
      board.setPosition(fenNow(), false);
      board.clearArrows();
      phase = 'opponent';
      msg = '<p class="fb fb-ok">Správně!</p>';
      later(() => {
        ply += 1;
        board.setPosition(fenNow());
        board.showArrow(r.reply, 'info');
        phase = 'play';
        render();
      });
    }
    render();
  }

  function showSolution() {
    phase = 'solution';
    const chess = new Chess(fenNow());
    const rest = pz.moves.slice(ply);
    const sans = rest.map((m) => toCzechSan(play(chess, m).san));
    msg = `<p class="fb fb-info">Řešení: ${sans.map((s) => `${esc(s)} (${esc(describeSan(s))})`).join(', ')}</p>`;
    render();
    rest.forEach((m, i) => later(() => {
      ply += 1;
      board.setPosition(fenNow());
      board.showArrow(m, 'success');
    }, delay * 1.5 * (i + 1)));
  }

  function startNext(pool) {
    const st = loadProgram(storage);
    if (day && loadToday({ storage }).day.theme !== theme) {
      // obrazovka zůstala otevřená přes půlnoc: nový den má jiné téma
      phase = 'empty';
      $('puzzle-msg').innerHTML = '<p class="fb fb-info">Začal nový den s novým tématem.</p>';
      $('puzzle-actions').innerHTML = '<a class="btn btn-primary" href="#dnes">Na dnešní trénink</a>';
      return;
    }
    // trénink dne: první úloha = dřív nevyřešená (opakování chyb)
    pz = (day && !loadToday({ storage }).day.repeatDone && nextFailed(pool, st, theme)) || nextPuzzle(pool, st, theme);
    if (!pz) { phase = 'empty'; render(); return; }
    ply = 0; hinted = false; msg = ''; endFen = null; phase = 'play';
    const s = startPuzzle(pz);
    startedAt = Date.now();
    if (!board) {
      board = createBoard($('puzzle-board'), {
        getFen: fenNow,
        canMove: () => phase === 'play',
        onMove,
        orientation: s.orientation,
      });
    } else {
      board.clearMarks();
      board.setOrientation(s.orientation);
      board.setPosition(fenNow(), false);
    }
    board.showArrow(s.first, 'info');
    render();
  }

  function load() {
    stopTimers();
    pz = null;
    phase = 'loading';
    render();
    const id = ++loadId;
    loadTheme(theme, fetchFn)
      .then((pool) => { if (alive && id === loadId) startNext(pool); })
      .catch(() => { if (alive && id === loadId) { phase = 'error'; render(); } });
  }

  container.onclick = (e) => {
    const a = e.target.closest('[data-action]')?.dataset.action;
    if (a === 'puzzle-retry' || a === 'puzzle-next') load();
    else if (a === 'puzzle-solution' && phase === 'wrong') showSolution();
    else if (a === 'puzzle-hint' && phase === 'play' && Date.now() - startedAt > 400) {
      hinted = true;
      board.markSquare(pz.moves[ply].slice(0, 2));
      render();
    }
  };
  load();
  return () => { alive = false; stopTimers(); };
}
