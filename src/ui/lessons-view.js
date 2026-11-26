import { parseLine } from '../lessons/schema.js';
import { lessonMastery } from '../drill/srs.js';
import { toCzechSan, formatLine } from '../chess/notation.js';
import { createBoard } from './board.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const GROUPS = [
  { id: 'bile', title: 'Za bílé' },
  { id: 'cerne-e4', title: 'Za černé proti 1. e4' },
  { id: 'cerne-d4', title: 'Za černé proti 1. d4' },
];
const TYPE_LABEL = { hlavni: 'Hlavní', odbocka: 'Odbočka', past: 'Past' };

export const lineKeys = (lesson) => lesson.lines.map((l) => `${lesson.id}:${l.id}`);

/** Seznam lekcí ve skupinách; `hrefPrefix` je '#lekce/' nebo '#dril/'. */
export function renderLessonList(lessons, progress, hrefPrefix) {
  return GROUPS.map((g) => {
    const items = lessons.filter((l) => l.group === g.id).map((l) => {
      const m = lessonMastery(progress, lineKeys(l));
      return `<li><a class="lesson-link" href="${hrefPrefix}${esc(l.id)}"><span>${esc(l.title)}</span><span class="mastery" title="Jak to umíš">${m} %</span></a></li>`;
    }).join('');
    return `<section class="lesson-group"><h2>${g.title}</h2><ul class="lesson-list">${items}</ul></section>`;
  }).join('');
}

/** Číslovaný zápis linie; každý půltah je <span data-ply>. */
function renderMoves(sanCz, currentPly) {
  const out = [];
  sanCz.forEach((s, i) => {
    if (i % 2 === 0) out.push(`<span class="num">${i / 2 + 1}.</span>`);
    const cls = i + 1 === currentPly ? 'mv current' : 'mv';
    out.push(`<button type="button" class="${cls}" data-ply="${i + 1}">${esc(s)}</button>`);
  });
  return out.join(' ');
}

/** Stránka lekce (bez šachovnice — tu dodá mountLesson). */
export function renderLesson(lesson, { lineId, ply }) {
  const line = lesson.lines.find((l) => l.id === lineId) ?? lesson.lines[0];
  const sanCz = parseLine(line.moves).san.map(toCzechSan);
  const p = Math.max(0, Math.min(ply, sanCz.length));
  const comment = p > 0 ? line.comments?.[p] : null;
  const lineButtons = lesson.lines.map((l) => {
    const active = l.id === line.id ? ' active' : '';
    return `<button type="button" class="chip chip-${esc(l.type)}${active}" data-line="${esc(l.id)}">${TYPE_LABEL[l.type]}: ${esc(l.name.replace(/^(Hlavní linie|Odbočka|Past)\s*:?\s*/, '') || l.name)}</button>`;
  }).join('');
  return `
    <a class="back" href="#lekce">← Všechny lekce</a>
    <h2 class="lesson-title">${esc(lesson.title)}</h2>
    <p class="intro">${esc(lesson.intro)}</p>
    <h3>Plán</h3>
    <ul class="plan">${lesson.plan.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    <div class="lesson-play">
      <div id="lesson-board" class="board"></div>
      <div class="lesson-side">
        <div class="chips">${lineButtons}</div>
        <h3 class="line-name">${esc(line.name)}</h3>
        ${line.summary ? `<p class="summary">${esc(line.summary)}</p>` : ''}
        <p class="moves-list">${renderMoves(sanCz, p)}</p>
        <div class="comment">${comment ? esc(comment) : p === 0 ? 'Klikej na ▶ a sleduj tahy s komentářem.' : ''}</div>
        <div class="controls">
          <button type="button" class="btn" data-action="lesson-prev">◀</button>
          <button type="button" class="btn btn-primary" data-action="lesson-next">▶</button>
          <a class="btn" href="#dril/${esc(lesson.id)}">Trénovat tuhle lekci</a>
        </div>
      </div>
    </div>`;
}

/** Vykreslí lekci do kontejneru a obslouží klikání. */
export function mountLesson(container, lesson) {
  const st = { lineId: lesson.lines[0].id, ply: 0 };
  let board = null;
  let fens = [];

  function draw() {
    container.innerHTML = renderLesson(lesson, st);
    const line = lesson.lines.find((l) => l.id === st.lineId);
    const parsed = parseLine(line.moves);
    fens = parsed.fens;
    board = createBoard(container.querySelector('#lesson-board'), {
      getFen: () => fens[st.ply],
      canMove: () => false,
      onMove: () => {},
      orientation: lesson.color,
    });
    if (st.ply > 0) board.showArrow(parsed.uci[st.ply - 1], 'info');
  }

  container.onclick = (e) => {
    const t = e.target.closest('[data-action],[data-line],[data-ply]');
    if (!t) return;
    const max = fens.length - 1;
    if (t.dataset.line) { st.lineId = t.dataset.line; st.ply = 0; }
    else if (t.dataset.ply) st.ply = Number(t.dataset.ply);
    else if (t.dataset.action === 'lesson-next') st.ply = Math.min(max, st.ply + 1);
    else if (t.dataset.action === 'lesson-prev') st.ply = Math.max(0, st.ply - 1);
    else return;
    draw();
  };
  draw();
}

export { formatLine };
