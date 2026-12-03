import { renderNav, parseHash } from './nav.js';
import { startApp } from './app.js';
import { renderLessonList, mountLesson, renderNoRepertoire } from './lessons-view.js';
import { createRepertoireView } from './repertoire-view.js';
import { loadChoice, selectedLessons } from '../repertoire/choice.js';
import STATS from '../lessons/stats.json';
import { mountDrill } from './drill-view.js';
import { createGamesView } from './games-view.js';
import { LESSONS, getLesson } from '../lessons/index.js';
import { loadProgress } from '../drill/srs.js';
import { mountPuzzles } from './puzzles-view.js';
import { mountToday } from './today-view.js';
import { mountPath } from './path-view.js';
import { mountExam } from './exam-view.js';
import { recordEvent, loadToday } from '../program/events.js';
import { mountBattle } from './battle-view.js';
import { listenToasts } from './toast.js';
import { mountCollection } from './collection-view.js';

/** Kostra appky: hlavička se záložkami a čtyři pohledy. Rozbor zůstává naživu při přepínání. */
export function startShell(root) {
  listenToasts();
  root.innerHTML = `
    <header class="top">
      <div class="brand"><h1>Tah za tahem</h1><p class="sub">Šachový trenér</p></div>
      <div id="nav"></div>
    </header>
    <main id="view-dnes" class="page" hidden></main>
    <div id="view-rozbor"></div>
    <main id="view-partie" class="page" hidden></main>
    <main id="view-lekce" class="page" hidden></main>
    <main id="view-dril" class="page" hidden></main>
    <main id="view-ulohy" class="page" hidden></main>
    <main id="view-cesta" class="page" hidden></main>
    <main id="view-repertoar" class="page" hidden></main>
    <main id="view-bitva" class="page" hidden></main>
    <main id="view-sbirka" class="page" hidden></main>`;
  const views = {
    dnes: root.querySelector('#view-dnes'),
    rozbor: root.querySelector('#view-rozbor'),
    partie: root.querySelector('#view-partie'),
    lekce: root.querySelector('#view-lekce'),
    dril: root.querySelector('#view-dril'),
    ulohy: root.querySelector('#view-ulohy'),
    cesta: root.querySelector('#view-cesta'),
    repertoar: root.querySelector('#view-repertoar'),
    bitva: root.querySelector('#view-bitva'),
    sbirka: root.querySelector('#view-sbirka'),
  };
  const app = startApp(views.rozbor, { onScanned: (m) => recordEvent({ type: 'game', id: m.id, endTime: m.endTime }) });
  const games = createGamesView({
    getDb: app.getDb,
    onOpen: (game) => { app.loadGame(game); location.hash = '#rozbor'; },
  });
  const repertoire = createRepertoireView();
  let cleanup = null;
  let firstRunShown = false;
  const repLink = '<p><a class="back" href="#repertoar">⚙ Můj repertoár</a></p>';
  /** Seznam lekcí vybraného repertoáru, nebo výzva k výběru. */
  const lessonList = (prefix) => {
    const mine = selectedLessons(LESSONS, loadChoice().choice);
    return mine.length ? repLink + renderLessonList(mine, loadProgress(), prefix) : renderNoRepertoire();
  };

  function route() {
    const { view, id } = parseHash(location.hash);
    // první spuštění: jednou ukázat výběr repertoáru
    if ((view === 'lekce' || view === 'dril') && !id && !firstRunShown && !loadChoice().saved) {
      firstRunShown = true;
      location.hash = '#repertoar';
      return;
    }
    root.querySelector('#nav').innerHTML = renderNav(view);
    for (const [k, el] of Object.entries(views)) el.hidden = k !== view;
    cleanup?.();
    cleanup = null;
    if (view === 'repertoar') {
      repertoire.mount(views.repertoar, { firstRun: !loadChoice().saved });
    } else if (view === 'partie') {
      games.mount(views.partie);
    } else if (view === 'lekce') {
      const lesson = id && getLesson(id);
      if (lesson) mountLesson(views.lekce, lesson, STATS);
      else {
        views.lekce.onclick = null;
        views.lekce.innerHTML = '<h2 class="page-title">Lekce</h2><p class="hint">Tvůj repertoár. Přečti si plán, přehraj tahy s komentářem a pak trénuj v drilu.</p>'
          + lessonList('#lekce/');
      }
    } else if (view === 'dnes') {
      if (id === 'ulohy') cleanup = mountPuzzles(views.dnes, { theme: loadToday().day.theme, day: true });
      else cleanup = mountToday(views.dnes);
    } else if (view === 'cesta') {
      cleanup = id === 'zkouska' ? mountExam(views.cesta) : mountPath(views.cesta);
    } else if (view === 'sbirka') {
      cleanup = mountCollection(views.sbirka);
    } else if (view === 'bitva') {
      cleanup = mountBattle(views.bitva, { onAnalyse: (g) => { app.loadGame(g); location.hash = '#rozbor'; } });
    } else if (view === 'ulohy') {
      cleanup = mountPuzzles(views.ulohy, { theme: id });
    } else if (view === 'dril') {
      const lesson = id && getLesson(id);
      if (lesson) cleanup = mountDrill(views.dril, lesson, STATS);
      else {
        views.dril.onclick = null;
        views.dril.innerHTML = '<h2 class="page-title">Dril</h2><p class="hint">Vyber lekci. Appka hraje za soupeře, ty odpovídáš. Co pleteš, vrátí se častěji.</p>'
          + lessonList('#dril/');
      }
    }
    window.scrollTo?.(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
}
