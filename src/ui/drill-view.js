import { createDrill } from '../drill/drill.js';
import { loadProgress, saveProgress, recordResult, pickNext, lessonMastery, lineWeight } from '../drill/srs.js';
import { createBoard } from './board.js';
import { lineKeys } from './lessons-view.js';
import { describeSan } from '../chess/notation.js';
import { recordEvent } from '../program/events.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RESULT_TEXT = {
  ok: 'Bez chyby! Tahle linie se ti vrátí za delší dobu.',
  near: 'Skoro — zahrál jsi jiný dobrý tah. Linie se vrátí brzy.',
  fail: 'Byly tam chyby. Linie se ti vrátí hned, ať ji vypiluješ.',
};

/** Panel drilu (čistá funkce). */
export function renderDrillPanel({ lessonTitle, lineName, lineType, color, status, feedback, result, mastery }) {
  const parts = [`<a class="back" href="#dril">← Vybrat jinou lekci</a>`,
    `<h2 class="lesson-title">${esc(lessonTitle)}</h2>`,
    `<p class="line-name">${esc(lineName)}</p>`];
  if (lineType === 'past') parts.push('<p class="trap-note">Pozor! Soupeř udělá chybu. Najdi, jak ji potrestat.</p>');
  if (feedback?.prevComment) parts.push(`<p class="fb fb-ok">${esc(feedback.prevComment)}</p>`);
  if (feedback?.kind === 'ok') parts.push(`<p class="fb fb-ok">Správně!${feedback.comment ? ' ' + esc(feedback.comment) : ''}</p>`);
  else if (feedback?.kind === 'opponent') {
    parts.push(`<p class="fb fb-info">Soupeř zahrál ${esc(feedback.san)} (${esc(describeSan(feedback.san))}).${feedback.comment ? ' ' + esc(feedback.comment) : ''}</p>`);
  }
  else if (feedback?.kind === 'illegal') parts.push('<p class="fb fb-info">Tenhle tah není podle pravidel možný.</p>');
  else if (feedback?.kind === 'sibling') {
    parts.push(`<p class="fb fb-info">${esc(feedback.playedSan)} — Dobrý tah z jiné linie této lekce. V téhle linii ale hrajeme ${esc(feedback.expectedSan)} (${esc(feedback.expectedWords)}).${feedback.why ? ' Proč: ' + esc(feedback.why) : ''}</p>`);
  } else if (feedback?.kind === 'wrong' || feedback?.kind === 'near') {
    const msg = feedback.expectedSan
      ? `V lekci hrajeme ${esc(feedback.expectedSan)} (${esc(feedback.expectedWords)}).${feedback.why ? ' Proč: ' + esc(feedback.why) : ''}`
      : 'V lekci se hraje jiný tah. Zkus to ještě jednou.';
    parts.push(`<p class="fb fb-wrong">${feedback.playedSan ? esc(feedback.playedSan) + ' — ' : ''}${msg}</p>`);
  }
  if (status === 'your-turn') parts.push(`<p class="turn">Jsi na tahu — hraješ ${color === 'w' ? 'bílými' : 'černými'}.</p>`);
  else if (status === 'opponent') parts.push('<p class="turn">Soupeř přemýšlí…</p>');
  else if (status === 'done') {
    parts.push(`<p class="result result-${esc(result)}">${RESULT_TEXT[result] ?? ''}</p>`);
    parts.push(`<p class="mastery-line">Lekci umíš na <strong>${mastery} %</strong>.</p>`);
    parts.push('<button type="button" class="btn btn-primary" data-action="drill-next">Další linie</button>');
  }
  return parts.join('\n');
}

/** Spustí dril lekce v kontejneru. */
export function mountDrill(container, lesson, stats = {}) {
  // častá odpověď soupeře se trénuje častěji
  const weights = Object.fromEntries(lesson.lines.map((l) => [`${lesson.id}:${l.id}`, lineWeight(lesson, l, stats)]));
  let progress = loadProgress();
  let drill;
  let line;
  let board;
  let feedback = null;
  let timer = null;

  container.innerHTML = '<div class="lesson-play"><div id="drill-board" class="board"></div><div id="drill-panel" class="lesson-side panel"></div></div>';
  const panel = container.querySelector('#drill-panel');

  const status = () => (drill.state.done ? 'done' : drill.state.fen.split(' ')[1] === lesson.color ? 'your-turn' : 'opponent');
  const render = () => {
    panel.innerHTML = renderDrillPanel({
      lessonTitle: lesson.title, lineName: line.name, lineType: line.type, color: lesson.color,
      status: status(), feedback, result: drill.state.done ? drill.result() : null,
      mastery: lessonMastery(progress, lineKeys(lesson)),
    });
  };

  function finishIfDone() {
    if (!drill.state.done) return;
    progress = recordResult(progress, `${lesson.id}:${line.id}`, drill.result());
    saveProgress(progress);
    recordEvent({ type: 'drill-line' });
  }

  function opponentTurn() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const mv = drill.opponentMove();
      if (mv) {
        board.setPosition(drill.state.fen);
        board.showArrow(mv.uci, 'info');
        const prevComment = feedback?.kind === 'ok' ? feedback.comment : undefined;
        feedback = { kind: 'opponent', san: mv.san, comment: mv.comment, prevComment };
        finishIfDone();
      }
      render();
    }, 500);
  }

  function onMove(uci) {
    const r = drill.tryMove(uci);
    if (r.ok) {
      feedback = { kind: 'ok', comment: r.comment };
      board.setPosition(drill.state.fen, false);
      board.clearArrows();
      finishIfDone();
      if (!drill.state.done) opponentTurn();
    } else {
      feedback = r.illegal ? { kind: 'illegal' } : { kind: r.sibling ? 'sibling' : r.near ? 'near' : 'wrong', ...r };
      board.setPosition(drill.state.fen, false);
    }
    render();
  }

  function start() {
    const key = pickNext(progress, lineKeys(lesson), Date.now(), { weights });
    line = lesson.lines.find((l) => `${lesson.id}:${l.id}` === key);
    drill = createDrill(lesson, line);
    feedback = null;
    container.querySelector('#drill-board').innerHTML = '';
    board = createBoard(container.querySelector('#drill-board'), {
      getFen: () => drill.state.fen,
      canMove: () => status() === 'your-turn',
      onMove,
      orientation: lesson.color,
    });
    render();
    if (status() === 'opponent') opponentTurn();
  }

  container.onclick = (e) => {
    if (e.target.closest('[data-action="drill-next"]')) start();
  };
  start();
  return () => clearTimeout(timer);
}
