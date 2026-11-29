import { SLOTS } from '../lessons/slots.js';
import { loadChoice, saveChoice } from '../repertoire/choice.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Obrazovka „Můj repertoár“ (čistá funkce). */
export function renderRepertoire(slots, choice, { firstRun = false, savedNow = false } = {}) {
  const groups = slots.filter((s) => s.options.length).map((s) => {
    const opts = s.options.map((o) => `
      <label class="rep-opt"><input type="radio" name="${esc(s.id)}" value="${esc(o.id)}"${choice[s.id] === o.id ? ' checked' : ''}> ${esc(o.title)}</label>`).join('');
    const none = `<label class="rep-opt rep-none"><input type="radio" name="${esc(s.id)}" value=""${choice[s.id] === null ? ' checked' : ''}> Tohle nehraju</label>`;
    return `<fieldset class="rep-slot"><legend>${esc(s.title)}</legend><p class="hint">${esc(s.hint)}</p>${opts}${none}</fieldset>`;
  }).join('');
  return `
    <h2 class="page-title">Můj repertoár</h2>
    <p class="hint">${firstRun ? 'Než začneš: vyber si, co hraješ. Lekce, dril i rozbor partií se pak řídí tímhle výběrem. Změnit to můžeš kdykoliv.' : 'Co hraješ. Lekce, dril i rozbor partií se řídí tímhle výběrem.'}</p>
    <form class="rep-form">
      ${groups}
      <div class="controls"><button type="submit" class="btn btn-primary">Uložit</button></div>
      ${savedNow ? '<p class="fb fb-ok">Uloženo.</p>' : ''}
    </form>`;
}

/** Obrazovka repertoáru s ukládáním. onSaved(choice) se zavolá po uložení. */
export function createRepertoireView({ storage, onSaved = () => {} } = {}) {
  let el = null;
  return {
    mount(target, { firstRun = false } = {}) {
      el = target;
      const { choice } = loadChoice(storage);
      el.innerHTML = renderRepertoire(SLOTS, choice, { firstRun });
      el.onclick = null;
      el.onsubmit = (e) => {
        e.preventDefault();
        const next = {};
        for (const s of SLOTS.filter((x) => x.options.length)) {
          const v = el.querySelector(`input[name="${s.id}"]:checked`)?.value;
          next[s.id] = v ? v : null;
        }
        saveChoice(next, storage);
        el.innerHTML = renderRepertoire(SLOTS, loadChoice(storage).choice, { savedNow: true });
        onSaved(next);
      };
    },
  };
}
