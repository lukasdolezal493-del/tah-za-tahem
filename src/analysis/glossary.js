/** Slovníček šachových pojmů, laicky. */
export const GLOSSARY = {
  zapis: {
    term: 'Zápis tahů',
    text: 'Velké písmeno je figura: K král, D dáma, V věž, S střelec, J jezdec; bez písmene je to pěšec. Za ním je pole, kam táhne — sloupec a–h a řada 1–8 (najdeš je na okraji šachovnice). Takže Je7 = jezdec táhne na e7. „x“ znamená braní (Sxg4 = střelec bere na g4), „+“ šach, „#“ mat, O-O malá rošáda.',
  },
  nekryta: {
    term: 'Nekrytá figura',
    text: 'Figura, kterou soupeř napadá a žádná tvoje figura ji nebrání. Soupeř ji vezme zadarmo.',
  },
  vidlicka: {
    term: 'Vidlička',
    text: 'Jedna figura napadne najednou dvě nebo víc soupeřových figur. Soupeř zachrání jen jednu, o druhou přijde. Nejčastěji ji dělá jezdec.',
  },
  vazba: {
    term: 'Vazba',
    text: 'Figura stojí na linii mezi útočící figurou a vlastním králem. Nesmí uhnout, protože by odkryla krále. Je tedy „přivázaná" a nebrání.',
  },
  mat: {
    term: 'Mat',
    text: 'Král je v šachu a nemá kam utéct ani se nedá šach zakrýt. Partie končí.',
  },
  vyvoj: {
    term: 'Vývoj figur',
    text: 'Na začátku partie dostat jezdce a střelce z výchozích polí do hry. Kdo se vyvine rychleji, má víc figur v boji.',
  },
  rosada: {
    term: 'Rošáda',
    text: 'Zvláštní tah králem o dvě pole k věži, věž přeskočí vedle něj. Schová krále do bezpečí a zapojí věž. Jde jen, když král ani věž dosud netáhly.',
  },
  tempo: {
    term: 'Tempo',
    text: 'Jeden tah času. Když soupeř musí táhnout, aby zachránil figuru, a ty přitom vyvíjíš, získáváš tempo.',
  },
  stred: {
    term: 'Střed',
    text: 'Pole e4, d4, e5 a d5. Figury a pěšci ve středu ovládají nejvíc šachovnice. Proto se o střed bojuje hned od začátku.',
  },
};
