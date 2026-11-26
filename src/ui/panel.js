const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** HTML panelu s rozborem (čistá funkce). */
export function renderPanel({ review, loading, engineError, opening, gameOver = null }) {
  const parts = [];
  if (opening) {
    parts.push(`<div class="opening"><span class="eco">${esc(opening.eco)}</span> ${esc(opening.nameCz)}</div>`);
  }
  if (engineError) {
    parts.push('<p class="error">Rozbor se nepodařilo načíst — zkus obnovit stránku. Šachovnice funguje dál.</p>');
  } else if (loading) {
    parts.push('<p class="loading">Počítám…</p>');
  } else if (review) {
    if (review.status === 'mat') {
      parts.push(`<div class="grade grade-mat">${esc(review.moveSan)} — Mat!</div><p>${esc(review.sentence)}</p>`);
    } else if (review.status === 'pat') {
      parts.push(`<div class="grade grade-pat">${esc(review.moveSan)} — Pat</div><p>${esc(review.sentence)}</p>`);
    } else {
      parts.push(`<div class="grade grade-${esc(review.grade)}">${esc(review.moveSan)} — ${esc(review.label)}</div>`);
      const bad = ['nepresnost', 'chyba', 'hruba'].includes(review.grade);
      if (!bad) parts.push(`<p class="sentence">${esc(review.sentence)}</p>`);
      if (review.reasons?.length) {
        parts.push(`<ul class="reasons">${review.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`);
      }
      if (review.better) parts.push(`<p class="better">${esc(review.better)}</p>`);
      parts.push(`<p class="score">Hodnocení po tahu: <strong>${esc(review.scoreAfter)}</strong> <small>(+ = lepší bílý, − = lepší černý)</small></p>`);
      if (review.bestLineUci?.length) {
        const label = review.grade === 'vyborny' ? 'Ukázat, jak hra pokračuje' : `Ukázat lepší tah ${esc(review.bestMoveSan)} a pokračování`;
        parts.push(`<button type="button" class="btn btn-primary" data-action="show-line">${label}</button>`);
      }
      if (review.terms?.length) {
        const items = review.terms.map((t) => `<dt>${esc(t.term)}</dt><dd>${esc(t.text)}</dd>`).join('');
        parts.push(`<details class="glossary"><summary>Co to znamená?</summary><dl>${items}</dl></details>`);
      }
    }
  } else if (gameOver) {
    parts.push(`<p class="hint">Partie je u konce — ${gameOver === 'mat' ? 'mat' : 'pat'}.</p>`);
  } else {
    parts.push('<p class="hint">Zahraj tah — za bílé i za černé. Po každém tahu ti řeknu, jak byl dobrý a co bylo lepší.</p>');
  }
  return parts.join('\n');
}
