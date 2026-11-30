/**
 * Sloty repertoáru: v každém si hráč zaškrtne jednu či víc možností (nic = nehraje).
 * Zbytkové sloty (bez možností) mají jen obecný plán pro tahy soupeře, na které lekce nejsou.
 * Možnost s defaultOff: true není ve výchozím výběru (lekce „do budoucna“ — hráč si ji zaškrtne sám).
 */
export const SLOTS = [
  {
    id: 'bile-e5', start: 'e4 e5', color: 'w', title: 'Za bílé: 1. e4 e5', hint: 'Soupeř odpoví na 1. e4 symetricky 1… e5.',
    options: [{
      id: 'skotska', title: 'Skotská hra (2. Jf3 a 3. d4)',
      fallback: [
        'Po 1. e4 e5 vyvíjej jezdce na f3, pak útoč na střed tahem d4.',
        'Střelce dej na c4 nebo b5, rošádu udělej na krátkou stranu co nejdřív.',
        'Hlídej f7: jezdec f3 se střelcem c4 a dámou na něj míří nejrychleji.',
      ],
    }, {
      id: 'stredova', title: 'Středová hra (2. d4)',
      fallback: [
        'Po 2. d4 exd4 ber dámou. Když ji napadne jezdec (Jc6), uhni na e3.',
        'Vyvíjej Jc3 a Sd2, pak dlouhá rošáda: dáma už je venku.',
        'Když černý nebere na d4 (Jc6, d6), postup d5 a podepři ho pěšcem c4.',
      ],
    }, {
      id: 'strelcova', title: 'Střelcová hra (2. Sc4)',
      fallback: [
        'Po 2. Sc4 hraj d3 a Jf3: pevný střed, střelec míří na f7.',
        'Pak c3, rošáda a jezdec b1 přes d2.',
        'Na f7 útoč, až když jsou venku jezdci a soupeř nechá f7 bez obrany.',
      ],
    }],
  },
  {
    id: 'bile-c5', start: 'e4 c5', color: 'w', title: 'Za bílé: proti sicilské (1… c5)', hint: 'Soupeř odpoví na 1. e4 tahem 1… c5.',
    options: [{
      id: 'c3', title: 'Alapinova varianta (2. c3)',
      fallback: [
        'Pěšcem c3 si připrav d4 — chceš dva pěšce vedle sebe uprostřed (e4 a d4).',
        'Jezdce dej na f3, střelce na d3 nebo c4, pak rošáda.',
        'Když černý napadne e4 (Jf6, d5), postup e5 nebo krytí Jc3/Sd3.',
      ],
    }],
  },
  {
    id: 'bile-e6', start: 'e4 e6', color: 'w', title: 'Za bílé: proti francouzské (1… e6)', hint: 'Soupeř odpoví na 1. e4 tahem 1… e6.',
    options: [{
      id: 'e5', title: 'Postupová varianta (3. e5)',
      fallback: [
        'Drž pěšce d4 a e5 — jsou to tvoje klíny v černé pozici. Kryj je (c3, Jf3).',
        'Útoč na královském křídle: Sd3, Df3/Dg4, f4 když se hodí.',
        'Černý bude útočit na d4 (c5, Db6, Jc6). Proto c3 a jezdce na f3 co nejdřív.',
      ],
    }],
  },
  {
    id: 'bile-c6', start: 'e4 c6', color: 'w', title: 'Za bílé: proti Caro-Kann (1… c6)', hint: 'Soupeř odpoví na 1. e4 tahem 1… c6.',
    options: [{
      id: 'e5', title: 'Postupová varianta (3. e5)',
      fallback: [
        'Po 2. d4 d5 postup e5 — získáš prostor a černý střelec c8 se bude těžko vyvíjet.',
        'Vyvíjej Jf3, Se2 nebo Sd3, rošáda; c3 kryje d4.',
        'Když černý vyvede střelce na f5, vyměň ho nebo ho zaženeš tahy g4/h4 jen s rozmyslem.',
      ],
    }],
  },
  {
    id: 'bile-d5', start: 'e4 d5', color: 'w', title: 'Za bílé: proti skandinávské (1… d5)', hint: 'Soupeř odpoví na 1. e4 tahem 1… d5.',
    options: [{
      id: 'jc3', title: 'Bereš exd5 a napadáš dámu (3. Jc3)',
      fallback: [
        'Vezmi exd5. Když černý bere dámou, vyvíjej s útokem na ni (Jc3).',
        'Pak d4, Jf3, Sc4 nebo Sd3 a rošáda — máš náskok ve vývoji.',
        'Nehoň dámu bez vývoje: každý tah ať přivede novou figuru.',
      ],
    }],
  },
  {
    id: 'bile-d4', start: 'd4', color: 'w', title: 'Za bílé: 1. d4', hint: 'Začneš 1. d4 místo 1. e4.',
    options: [{
      id: 'jobava', title: 'Jobava London (2. Jc3 a 3. Sf4)', defaultOff: true,
      fallback: [
        'Po 1. d4 vyveď jezdce na c3 a střelce na f4 — pak e3 a rychlý útok.',
        'Hlídej skok Jb5: s jezdcem b5 a střelcem f4 napadáš pole c7.',
        'Krále schovej rošádou; když černý zavře střed, můžeš zaútočit pěšcem h4.',
      ],
    }],
  },
  {
    id: 'bile-ostatni', color: 'w', title: 'Za bílé: cokoliv jiného', hint: 'Soupeř zahraje něco, na co lekci nemáš (třeba 1. e4 d6, 1… g6, 1… Jc6), nebo začneš jiným tahem.',
    options: [],
    fallback: [
      'Postav si pěšce na e4 a d4 — dva pěšci uprostřed jsou tvoje největší výhoda.',
      'Vyvíjej Jc3, Jf3, střelce na c4/d3 a e3, pak rošáda.',
      'Hlídej svoje figury: před každým tahem se zeptej, co ti soupeř napadá.',
    ],
  },
  {
    id: 'cerne-e4', start: 'e4', color: 'b', title: 'Za černé proti 1. e4', hint: 'Soupeř začne 1. e4.',
    options: [{
      id: 'e5', title: '1… e5 (otevřená hra)',
      fallback: [
        'Proti čemukoliv po 1… e5: Jc6, Jf6, střelec na c5 nebo e7, rošáda.',
        'Nehraj f6 na obranu e5 — oslabí to krále. Kryj e5 jezdcem (Jc6) nebo d6.',
        'Když bílý vytáhne dámu brzo (Dh5, Df3), kryj f7 a vyvíjej s útokem na dámu.',
      ],
    }, {
      id: 'c6', title: '1… c6 (Caro-Kann)', defaultOff: true,
      fallback: [
        'Po 1… c6 a 2… d5 drž pěšce d5. Střelce c8 dostaň ven (Sf5 nebo Sg4) dřív, než zahraješ e6.',
        'Pak e6, Jd7, Jf6 nebo Je7, střelec f8 na e7 nebo d6 a rošáda.',
        'Když bílý postoupí e5, útoč na jeho střed tahem c5.',
      ],
    }],
  },
  {
    id: 'cerne-d4', start: 'd4', color: 'b', title: 'Za černé proti 1. d4', hint: 'Soupeř začne 1. d4.',
    options: [{
      id: 'd5', title: '1… d5 (dámský gambit odmítnutý, proti londýnskému)',
      fallback: [
        'Drž pěšce d5. Vyvíjej Jf6, e6, Se7 nebo Sd6, rošáda.',
        'Pak uvolni hru tahem c5 (útok na d4) nebo e5, když to jde bezpečně.',
        'Střelce c8 dostaň ven ještě před e6 (Sf5), jinak zůstane zavřený.',
      ],
    }, {
      id: 'kid', title: '1… Jf6 a g6 (královská indická)', defaultOff: true,
      fallback: [
        'Jf6, g6, střelec na g7, rošáda a d6 — stavba, kterou postavíš skoro proti všemu.',
        'Pak útoč na střed: e5 (nejčastěji po Jbd7 nebo Jc6) nebo c5.',
        'Když bílý zavře střed (d5), hraj f5 a útoč na krále.',
      ],
    }],
  },
  {
    id: 'cerne-ostatni', color: 'b', title: 'Za černé: cokoliv jiného', hint: 'Soupeř začne jinak než 1. e4 nebo 1. d4 (1. c4, 1. Jf3, 1. e3 …).',
    options: [],
    fallback: [
      'Zabrej střed: e5 nebo d5, k tomu Jf6 a Jc6.',
      'Vyvíjej lehké figury a udělej rošádu, než začneš útočit.',
      'Když soupeř hraje pomalu (e3, g3, b3), klidně si postav pěšce na e5 i d5.',
    ],
  },
];

/** Obecné zásady zahájení — doplňují plán, když soupeř odbočí. */
export const GENERAL_PRINCIPLES = [
  'Vyvíjej jezdce a střelce dřív než dámu.',
  'Udělej rošádu, než začneš útočit.',
  'Nehýbej jednou figurou dvakrát, když k tomu nemáš důvod.',
];

/** Slot partie podle úvodních tahů (nejdelší shoda), jinak zbytkový slot barvy. */
export function slotForMoves(sanEn, color) {
  const played = sanEn.join(' ') + ' ';
  const hits = SLOTS.filter((x) => x.color === color && x.start && played.startsWith(x.start + ' '));
  hits.sort((a, b) => b.start.length - a.start.length);
  return hits[0] ?? SLOTS.find((x) => x.color === color && !x.options.length);
}

export const getSlot = (id) => SLOTS.find((s) => s.id === id) ?? null;
export const getOption = (slotId, optionId) => getSlot(slotId)?.options.find((o) => o.id === optionId) ?? null;
