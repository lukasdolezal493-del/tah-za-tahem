import skotska from './data/skotska.js';
import stredovaHra from './data/stredova-hra.js';
import strelcovaHra from './data/strelcova-hra.js';
import protiSicilske from './data/proti-sicilske.js';
import protiFrancouzske from './data/proti-francouzske.js';
import protiCaroKann from './data/proti-caro-kann.js';
import protiSkandinavske from './data/proti-skandinavske.js';
import protiItalske from './data/proti-italske.js';
import protiSpanelske from './data/proti-spanelske.js';
import protiSkotske from './data/proti-skotske.js';
import protiKralovskemuGambitu from './data/proti-kralovskemu-gambitu.js';
import protiStredoveHre from './data/proti-stredove-hre.js';
import protiOvcakovi from './data/proti-ovcakovi.js';
import odmitnutyDamskyGambit from './data/odmitnuty-damsky-gambit.js';
import protiLondynskemu from './data/proti-londynskemu.js';
import jobavaLondon from './data/jobava-london.js';
import caroKann from './data/caro-kann.js';
import kralovskaIndicka from './data/kralovska-indicka.js';

/** Všechny lekce v pořadí, v jakém se ukazují. */
export const LESSONS = [
  skotska,
  stredovaHra,
  strelcovaHra,
  jobavaLondon,
  protiSicilske,
  protiFrancouzske,
  protiCaroKann,
  protiSkandinavske,
  protiItalske,
  protiSpanelske,
  protiSkotske,
  protiKralovskemuGambitu,
  protiStredoveHre,
  protiOvcakovi,
  caroKann,
  odmitnutyDamskyGambit,
  protiLondynskemu,
  kralovskaIndicka,
];

export function getLesson(id) {
  return LESSONS.find((l) => l.id === id) ?? null;
}
