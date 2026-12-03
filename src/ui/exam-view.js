import { Chess } from 'chess.js';
import { STAGES } from '../program/stages.js';
import { examStatus, selectExamPuzzles, startExam, recordExamAnswer, finishExam, EXAM } from '../program/exam.js';
import { dayKey } from '../program/day.js';
import { loadToday, recordEvent, selectedMasteries } from '../program/events.js';
import { loadProgram, saveProgram, recordPuzzle } from '../puzzles/progress.js';
import { loadTheme } from '../puzzles/loader.js';
import { startPuzzle, checkMove } from '../puzzles/puzzle.js';
import { createBoard } from './board.js';
import { showToast } from './toast.js';
import { roman } from './roman.js';
import { toCzechSan, describeSan } from '../chess/notation.js';
import { reasonText } from './path-view.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const play = (chess, uci) => {
  const piece = chess.get(uci.slice(0, 2));
  const promo = uci[4] ?? (piece?.type === 'p' && /[18]$/.test(uci.slice(2, 4)) ? 'q' : undefined);
  return chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: promo });
};

/** Zkouška stupně: 10 úloh bez nápovědy, ≥ 8 správně. Rozdělaná zkouška pokračuje (týž den). */
export function mountExam(container, { storage, fetchFn, delay = 400, date = new Date() } = {}) {
  const key = dayKey(date);
  let alive = true;
  let timers = [];
  let board = null;
  let puzzles = [];
  let pz = null;
  let ply = 0;
  let phase = 'loading'; // loading | play | opponent | answered | result | blocked | error
  let msg = '';
  const later = (fn) => timers.push(setTimeout(fn, delay));
  const state = () => loadToday({ storage, date, quiet: true });
  const run = () => state().examRun;

  const back = '<a class="back" href="#cesta">← Cesta</a>';
  const show = (html) => { container.innerHTML = `${back}${html}`; };

  function frame(stage) {
    show(`<h2 class="page-title">Zkouška: stupeň ${stage.n} — ${esc(stage.title)}</h2>
<div class="lesson-play"><div id="exam-board" class="board"></div>
<div class="lesson-side panel"><p class="hint" id="exam-progress"></p><div id="exam-msg"></div><div id="exam-actions" class="puzzle-actions"></div>
<p class="credit">Úlohy: lichess.org (CC0)</p></div></div>`);
  }

  const fenNow = () => {
    const c = new Chess(pz.fen);
    for (const m of pz.moves.slice(0, ply)) play(c, m);
    return c.fen();
  };

  function render() {
    const r = run();
    const done = r ? r.results.length : 0;
    const correct = r ? r.results.filter(Boolean).length : 0;
    const p = container.querySelector('#exam-progress');
    if (p && phase === 'result') p.textContent = 'Hotovo — zkouška je vyhodnocená.';
    else if (p) p.textContent = `úloha ${Math.min(done + (phase === 'answered' ? 0 : 1), EXAM.count)}/${EXAM.count} · správně ${correct} · potřebuješ ${EXAM.pass}`;
    const m = container.querySelector('#exam-msg');
    const a = container.querySelector('#exam-actions');
    if (!m) return;
    const side = startPuzzle(pz).orientation === 'w' ? 'bílými' : 'černými';
    if (phase === 'play') m.innerHTML = `${msg}<p class="turn">Jsi na tahu — hraješ ${side}. Nápověda ve zkoušce není.</p>`;
    else if (phase === 'opponent') m.innerHTML = `${msg}<p class="turn">Soupeř odpovídá…</p>`;
    else m.innerHTML = msg;
    a.innerHTML = phase === 'answered' ? '<button type="button" class="btn btn-primary" data-action="exam-next">Další úloha</button>' : '';
  }

  /** Zapíše odpověď (rating, body, výsledek zkoušky); po 10. úloze vyhodnotí. */
  function answer(correct) {
    const before = loadProgram(storage);
    const firstSeen = !before.puzzles.solved.includes(pz.id) && !before.puzzles.failed.includes(pz.id);
    saveProgram(recordPuzzle(before, pz.theme, pz, { solved: correct, clean: true }), storage);
    recordEvent({ type: 'puzzle', theme: pz.theme, id: pz.id, solved: correct, clean: true, firstSeen }, { storage, date });
    let s = recordExamAnswer(state(), correct);
    if (s.examRun.results.length >= s.examRun.ids.length) {
      const stage = STAGES[s.stage - 1];
      const res = finishExam(s, key);
      saveProgram(res.state, storage);
      phase = 'result';
      const next = STAGES[res.state.stage - 1];
      const head = correct ? '<p class="fb fb-ok">Správně!</p>' : '<p class="fb fb-wrong">Špatně.</p>';
      if (res.passed) {
        if (next.n !== stage.n) showToast({ kind: 'full', task: 'stupen', head: `Stupeň ${roman(next.n)}: ${next.title}`, text: `⚔ Postup! +${EXAM.xp} b.`, href: '#cesta' });
        msg = `${head}<div class="exam-result exam-pass"><h3>Stupeň ${stage.n} splněn! 🎉</h3><p>Správně ${res.correct}/${EXAM.count} · ⭐ +${EXAM.xp} bodů.</p>
${next.n !== stage.n ? `<p>Nový stupeň ${next.n}: <strong>${esc(next.title)}</strong> (~${next.elo}).</p>` : '<p>Prošel jsi celou cestu!</p>'}
<a class="btn btn-primary" href="#dnes">Na dnešní trénink</a></div>`;
      } else {
        msg = `${head}<div class="exam-result"><h3>Tentokrát ne</h3><p>Správně ${res.correct}/${EXAM.count}, potřebuješ ${EXAM.pass}. Trénuj dál a zkus to zítra.</p>
<a class="btn btn-primary" href="#dnes">Na dnešní trénink</a></div>`;
      }
      render();
      return;
    }
    saveProgram(s, storage);
    phase = 'answered';
    if (correct) msg = '<p class="fb fb-ok">Správně!</p>';
    else {
      const c = new Chess(fenNow());
      const san = toCzechSan(play(c, pz.moves[ply]).san);
      msg = `<p class="fb fb-wrong">Špatně. Správně bylo ${esc(san)} (${esc(describeSan(san))}).</p>`;
    }
    render();
  }

  function onMove(uci) {
    if (phase !== 'play') return;
    const r = checkMove(pz, ply, uci);
    if (r.result === 'spatne') { board.setPosition(fenNow(), false); answer(false); return; }
    if (r.result === 'vyreseno') {
      const c = new Chess(fenNow());
      play(c, uci);
      board.setPosition(c.fen(), false);
      answer(true);
      return;
    }
    ply += 1;
    board.setPosition(fenNow(), false);
    board.clearArrows();
    phase = 'opponent';
    msg = '<p class="fb fb-ok">Správně, pokračuj…</p>';
    render();
    later(() => {
      if (!alive) return;
      ply += 1;
      board.setPosition(fenNow());
      board.showArrow(r.reply, 'info');
      phase = 'play';
      render();
    });
  }

  function startPuzzleAt(i) {
    pz = puzzles[i];
    ply = 0;
    msg = '';
    phase = 'play';
    const s = startPuzzle(pz);
    if (!board) board = createBoard(container.querySelector('#exam-board'), { getFen: fenNow, canMove: () => phase === 'play', onMove, orientation: s.orientation });
    else { board.setOrientation(s.orientation); board.setPosition(fenNow(), false); }
    board.showArrow(s.first, 'info');
    render();
  }

  async function begin() {
    let s = state();
    const stage = STAGES[s.stage - 1];
    if (!s.examRun || s.examRun.date !== key) {
      const st = examStatus(s, key, { masteries: selectedMasteries(storage) });
      if (!st.canStart) {
        phase = 'blocked';
        show(`<h2 class="page-title">Zkouška</h2><p class="fb fb-info">${esc(reasonText(st))}</p><a class="btn btn-primary" href="#cesta">Zpět na Cestu</a>`);
        return;
      }
    }
    frame(stage);
    const m = container.querySelector('#exam-msg');
    m.innerHTML = '<p class="loading">Připravuju zkoušku…</p>';
    let pools;
    try {
      const lists = await Promise.all(stage.themes.map((t) => loadTheme(t, fetchFn)));
      pools = Object.fromEntries(stage.themes.map((t, i) => [t, lists[i]]));
    } catch {
      if (!alive) return;
      phase = 'error';
      m.innerHTML = '<p class="fb fb-wrong">Úlohy se nepodařilo načíst. Zkus to znovu s internetem.</p>';
      return;
    }
    if (!alive) return;
    s = state();
    if (!s.examRun || s.examRun.date !== key) {
      const sel = selectExamPuzzles(pools, s);
      if (sel.length < EXAM.count) {
        phase = 'error';
        m.innerHTML = '<p class="fb fb-wrong">Na zkoušku se nepodařilo připravit dost úloh. Zkus to později.</p>';
        return;
      }
      s = startExam(s, key, sel);
      saveProgram(s, storage);
      puzzles = sel;
    } else {
      const byId = new Map(Object.values(pools).flat().map((p) => [p.id, p]));
      if (s.examRun.stage !== s.stage || s.examRun.ids.some((id) => !byId.has(id))) {
        // úlohy se mezitím změnily (nová verze appky) → zkoušku zahodit a pokus vrátit
        saveProgram({ ...s, examRun: null, examTries: null }, storage);
        phase = 'error';
        m.innerHTML = '<p class="fb fb-info">Úlohy v appce se mezitím aktualizovaly. Pokus se ti nepočítá — začni zkoušku znovu.</p><a class="btn btn-primary" href="#cesta">Zpět na Cestu</a>';
        return;
      }
      puzzles = s.examRun.ids.map((id, i) => ({ ...byId.get(id), theme: s.examRun.themes[i] }));
    }
    startPuzzleAt(s.examRun.results.length);
  }

  container.onclick = (e) => {
    if (e.target.closest('[data-action="exam-next"]') && phase === 'answered') {
      const r = run();
      if (r) startPuzzleAt(r.results.length);
    }
  };
  begin();
  return () => { alive = false; timers.forEach(clearTimeout); container.onclick = null; };
}
