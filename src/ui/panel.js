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
      parts.push(`<p class="sentence">${esc(review.sentence)}</p>`);
      parts.push(`<p class="score">Hodnocení po tahu: <strong>${esc(review.scoreAfter)}</strong> <small>(+ = lepší bílý, − = lepší černý)</small></p>`);
      if (review.bestLineUci?.length) {
        const label = review.grade === 'vyborny' ? 'Ukázat, jak hra pokračuje' : `Ukázat lepší tah ${esc(review.bestMoveSan)} a pokračování`;
        parts.push(`<button type="button" class="btn btn-primary" data-action="show-line">${label}</button>`);
      }
    }
  } else if (gameOver) {
    parts.push(`<p class="hint">Partie je u konce — ${gameOver === 'mat' ? 'mat' : 'pat'}.</p>`);
  } else {
    parts.push('<p class="hint">Zahraj tah — za bílé i za černé. Po každém tahu ti řeknu, jak byl dobrý a co bylo lepší.</p>');
  }
  return parts.join('\n');
}
