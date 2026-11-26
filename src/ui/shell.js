import { renderNav, parseHash } from './nav.js';
import { startApp } from './app.js';
import { renderLessonList, mountLesson } from './lessons-view.js';
import { mountDrill } from './drill-view.js';
import { LESSONS, getLesson } from '../lessons/index.js';
import { loadProgress } from '../drill/srs.js';

/** Kostra appky: hlavička se záložkami a tři pohledy. Rozbor zůstává naživu při přepínání. */
export function startShell(root) {
  root.innerHTML = `
    <header class="top">
      <div class="brand"><h1>Tah za tahem</h1><p class="sub">Šachový trenér</p></div>
      <div id="nav"></div>
    </header>
    <div id="view-rozbor"></div>
    <main id="view-lekce" class="page" hidden></main>
    <main id="view-dril" class="page" hidden></main>`;
  const views = {
    rozbor: root.querySelector('#view-rozbor'),
    lekce: root.querySelector('#view-lekce'),
    dril: root.querySelector('#view-dril'),
  };
  startApp(views.rozbor);
  let cleanup = null;

  function route() {
    const { view, id } = parseHash(location.hash);
    root.querySelector('#nav').innerHTML = renderNav(view);
    for (const [k, el] of Object.entries(views)) el.hidden = k !== view;
    cleanup?.();
    cleanup = null;
    if (view === 'lekce') {
      const lesson = id && getLesson(id);
      if (lesson) mountLesson(views.lekce, lesson);
      else {
        views.lekce.onclick = null;
        views.lekce.innerHTML = '<h2 class="page-title">Lekce</h2><p class="hint">Tvůj repertoár. Přečti si plán, přehraj tahy s komentářem a pak trénuj v drilu.</p>'
          + renderLessonList(LESSONS, loadProgress(), '#lekce/');
      }
    } else if (view === 'dril') {
      const lesson = id && getLesson(id);
      if (lesson) cleanup = mountDrill(views.dril, lesson);
      else {
        views.dril.onclick = null;
        views.dril.innerHTML = '<h2 class="page-title">Dril</h2><p class="hint">Vyber lekci. Appka hraje za soupeře, ty odpovídáš. Co pleteš, vrátí se častěji.</p>'
          + renderLessonList(LESSONS, loadProgress(), '#dril/');
      }
    }
    window.scrollTo?.(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
}
