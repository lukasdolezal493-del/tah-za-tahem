import { GENERAL_PRINCIPLES } from '../lessons/slots.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const PRINCIPLES_LINE = `Obecně: ${GENERAL_PRINCIPLES.join(' ')}`;
/** Záchranný plán: konkrétní body + obecné zásady. */
const planHtml = (fb) => (fb?.length ? `<p class="fb-title">Co teď:</p><ul class="fallback">${fb.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '') + `<p class="hint">${esc(PRINCIPLES_LINE)}</p>`;
const shareText = (d) => (d.share !== undefined ? ` (hraje to ${Math.round(d.share * 100)} % soupeřů tvé úrovně)` : '');
const GRADE = { chyba: 'chyba', hruba: 'hrubá chyba' };

/** „14. Jxe5“ / „14… Jxe5“ podle pozice před tahem (česká SAN). */
export function numbered(fenBefore, sanCz) {
  const [, turn, , , , full] = fenBefore.split(' ');
  return `${full}${turn === 'w' ? '.' : '…'} ${sanCz}`;
}

const goto = (ply, text, cur) => `<button type="button" class="mv-link${ply === cur ? ' current' : ''}" data-goto="${ply}">${esc(text)}</button>`;
const lessonLink = (l) => `<a href="#lekce/${esc(l.id)}">${esc(l.title)}</a>`;

function renderPlan(d, idx) {
  if (!d) return '';
  if (d.status === 'bez-lekce') return '<p>Pro tuhle barvu zatím lekce nemáš.</p>' + planHtml(d.fallback);
  if (d.status === 'mimo-repertoar') return `<p>Tohle zahájení (${esc(d.slot.title)}) nemáš v repertoáru. Můžeš si ho přidat v <a href="#repertoar">Můj repertoár</a>.</p>` + planHtml([]);
  if (d.status === 'jina-pozice') return '<p>Partie nezačíná ze základního postavení, takže ji s lekcemi neporovnávám.</p>';
  if (d.status === 'podle-planu') {
    const where = d.lesson ? ` ${lessonLink(d.lesson)}` : '';
    return d.reason === 'konec-partie'
      ? `<p>✅ Celou partii jsi hrál podle lekce${where}.</p>`
      : `<p>✅ Zahájení jsi zahrál podle lekce${where} až do konce naučené linie. Odtud už hraješ sám — podle plánu z lekce.</p>`;
  }
  const exp = d.expected.map((e) => `<strong>${esc(e.label)}</strong>${e.lesson ? ` (${lessonLink(e.lesson)})` : ''}`).join(' nebo ');
  if (d.by === 'ja') {
    return `<p>⚠️ Tady jsi opustil plán: ${goto(d.ply, d.played, idx)}</p><p>Podle lekce se hraje ${exp}.</p>`;
  }
  const plain = d.expected.map((e) => `<strong>${esc(e.label)}</strong>`).join(', ').replace(/, ([^,]*)$/, ' nebo $1');
  if (!d.lesson && d.lessons?.length > 1) {
    return `<p>Soupeř odbočil z tvých lekcí (${d.lessons.map(lessonLink).join(', ')}) tahem ${goto(d.ply, d.played, idx)}${shareText(d)}. V lekcích se tu hraje ${plain}.</p>` + planHtml(d.fallback);
  }
  if (!d.lesson) {
    return `<p>Soupeř zahrál ${goto(d.ply, d.played, idx)}${shareText(d)} — na tohle zahájení lekci zatím nemáme.</p>` + planHtml(d.fallback);
  }
  return `<p>Soupeř odbočil z lekce ${lessonLink(d.lesson)} tahem ${goto(d.ply, d.played, idx)}${shareText(d)}. V lekci hraje ${exp}.</p>` + planHtml(d.fallback);
}

function renderMoments(g, idx, sanAt) {
  if (g.scan) {
    return `<p class="loading">Procházím partii… <span id="scan-progress">${g.scan.done}/${g.scan.total}</span></p>
      <button type="button" class="btn" data-action="scan-stop">Zastavit</button>`;
  }
  if (g.scanError) {
    return `<p class="error">${esc(g.scanError)}</p><button type="button" class="btn" data-action="scan">Zkusit znovu</button>`;
  }
  if (!g.moments) {
    return `<button type="button" class="btn btn-primary" data-action="scan">Najdi klíčové okamžiky</button>
      <p class="hint">Projdu celou partii a najdu tahy, které ji rozhodly. Chvíli to trvá.</p>`;
  }
  if (!g.moments.length) return '<p>Žádný velký zlom — nikdo neudělal hrubou chybu.</p>';
  const items = g.moments.map((m) => {
    const who = m.mover === g.myColor ? 'tvůj tah' : 'soupeř';
    return `<li>${goto(m.ply, sanAt(m.ply), idx)} <span class="km km-${m.grade}">${GRADE[m.grade]}</span> <small>(${who})</small></li>`;
  }).join('');
  return `<ol class="moments">${items}</ol><p class="hint">Klikni na tah a uvidíš vysvětlení.</p>`;
}

/**
 * Box nad panelem rozboru u načtené partie (čistá funkce).
 * @param {object} g stav partie { title, myColor, deviation, moments, scan, scanError, branched }
 * @param {number} idx aktuální půltah
 * @param {(ply:number)=>string} sanAt očíslovaný tah pro půltah
 */
export function renderGameBox(g, idx, sanAt) {
  if (!g) return '';
  const branch = g.branched
    ? `<p class="fb fb-info">Zkoušíš vlastní pokračování. <button type="button" class="btn" data-action="game-restore">Zpět k partii</button></p>` : '';
  return `
    <div class="game-title">${esc(g.title)}</div>
    ${branch}
    <h3 class="box-h">Kde jsi opustil plán</h3>
    ${renderPlan(g.deviation, idx)}
    <h3 class="box-h">Klíčové okamžiky</h3>
    ${renderMoments(g, idx, sanAt)}`;
}
