export default {
  "id": "caro-kann",
  "title": "Caro-Kann",
  "group": "cerne-e4",
  "color": "b",
  "intro": "Caro-Kann (1… c6 a 2… d5) je pevná obrana: bojuješ o střed a tvůj světlopolný střelec nezůstane zavřený jako ve francouzské. Bílý nejčastěji hraje 3. Jc3, postupovou 3. e5 nebo výměnnou 3. exd5 — na všechno máš stejný recept.",
  "plan": [
    "1… c6 a 2… d5 — pěšec d5 napadá e4. Po 3. Jc3 bereš dxe4.",
    "Střelce c8 dostaň ven (Sf5 nebo Sg4) dřív, než zahraješ e6.",
    "Pak e6, Jd7, Jf6, střelec na e7 nebo d6 a rošáda.",
    "Když bílý postoupí e5, útoč na jeho střed tahem c5."
  ],
  "slot": "cerne-e4",
  "option": "c6",
  "fallback": [
    "Po 1… c6 a 2… d5 drž pěšce d5. Střelce c8 dostaň ven (Sf5 nebo Sg4) dřív, než zahraješ e6.",
    "Pak e6, Jd7 a Jf6 (po e5 radši Je7), střelec f8 na e7 nebo d6 a rošáda.",
    "Když bílý postoupí e5, útoč na jeho střed tahem c5.",
    "Když pěšce d4 nic nekryje, klidně ho vezmi dámou."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie",
      "moves": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 Nf3 e6 Bd3 Nd7 O-O Ngf6 Re1 Be7 c3 O-O",
      "comments": {
        "2": "Caro-Kann. Připravuješ d5 — pěšec c6 ho pak bude krýt.",
        "4": "Pěšec d5 napadá e4.",
        "5": "Bílý kryje e4 jezdcem.",
        "6": "Bereš na e4 — střed se otevře a střelec c8 má volnou cestu.",
        "8": "Klíčový tah: střelec jde ven dřív, než zahraješ e6. Napadá jezdce e4.",
        "9": "Jezdec napadá tvého střelce f5.",
        "10": "Střelec uhne na g6 a dál míří přes e4 na c2 a b1.",
        "12": "Až teď e6 — střelec je venku, tak ho nezavřeš.",
        "13": "Bílý staví střelce proti tvému. Když vezme na g6, bereš pěšcem h7 a věž h8 dostane otevřený sloupec.",
        "14": "Jezdec na d7 hlídá pole e5 a uvolní místo pro druhého jezdce.",
        "16": "Druhý jezdec na f6.",
        "18": "Střelec ven a chystáš rošádu.",
        "20": "Rošáda — král v bezpečí. Pevná pozice bez slabin; dál c5 nebo Dc7 a boj o střed."
      }
    },
    {
      "id": "v-nf3",
      "type": "odbocka",
      "name": "Odbočka: 2. Jf3",
      "moves": "e4 c6 Nf3 d5 exd5 cxd5 d4 Bg4 Be2 e6 O-O Nf6 h3 Bf5 Nc3 Nc6",
      "comments": {
        "3": "Bílý vyvíjí jezdce místo d4.",
        "4": "Stejně jako vždy: d5 napadá e4.",
        "6": "Bereš zpět pěšcem c — pěšec d5 stojí pevně ve středu.",
        "8": "Střelec ven před e6. Přišpendlí jezdce f3 k dámě d1 (vazba).",
        "9": "Bílý se z vazby vyvazuje.",
        "10": "Teď e6 — střelec je venku.",
        "12": "Vyvíjíš jezdce, chystáš Se7 a rošádu.",
        "13": "Pěšec napadá tvého střelce g4.",
        "14": "Střelec ustoupí na f5 — tam stojí dobře.",
        "16": "Druhý jezdec ven. Dál Se7 a rošáda."
      }
    },
    {
      "id": "v-d4-d5-e5",
      "type": "odbocka",
      "name": "Odbočka: postupová varianta 3. e5",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Bd3 Ne7 O-O Nd7 Bg5 Qb6 b3 Bxd3",
      "comments": {
        "5": "Postupová varianta: bílý zabírá prostor.",
        "6": "Střelec ven dřív, než zahraješ e6 — právě kvůli tomu hraješ Caro-Kann.",
        "8": "Teď e6. Pěšci d5 a e6 stojí pevně.",
        "9": "Bílý nabízí výměnu střelců.",
        "10": "Jezdec jde na e7, ne na f6 — tam by ho vyhnal pěšec e5.",
        "13": "Střelec napadá jezdce e7. Ten je krytý dámou, králem i střelcem, nic se neděje.",
        "14": "Dáma napadá pěšce b2 (střelec c1 už odešel) a tlačí na d4.",
        "15": "Bílý posune pěšce na b3, kde ho kryjí pěšci a2 a c2.",
        "16": "Vyměníš střelce. Dál c5 — útok na d4."
      }
    },
    {
      "id": "v-d4-d5-exd5",
      "type": "odbocka",
      "name": "Odbočka: výměnná varianta 3. exd5",
      "moves": "e4 c6 d4 d5 exd5 cxd5 Nf3 Bg4",
      "comments": {
        "5": "Výměnná varianta: bílý mění pěšce.",
        "6": "Bereš pěšcem c — pěšec d5 drží střed.",
        "8": "Střelec ven před e6. Přišpendlí jezdce f3 k dámě d1. Dál e6, Jc6, Jf6."
      }
    },
    {
      "id": "v-bc4",
      "type": "vetev",
      "name": "Větev: 2. Sc4",
      "moves": "e4 c6 Bc4 d5 exd5 cxd5 Bb3 Bf5 d4 e6 Nf3 Nf6 O-O Nc6 Bg5 Bg4",
      "comments": {
        "3": "Bílý vyvíjí střelce na c4 jako v italské.",
        "4": "d5 napadá střelce c4 i pěšce e4 najednou.",
        "6": "Bereš zpět. Pěšec d5 znovu napadá střelce c4.",
        "7": "Střelec musí uhnout.",
        "8": "Tvůj střelec ven před e6.",
        "10": "Teď e6 — pěšec d5 je krytý.",
        "15": "Bílý přišpendlí jezdce f6 k dámě.",
        "16": "Ty mu to oplatíš: střelec g4 přišpendlí jezdce f3 k dámě d1."
      }
    },
    {
      "id": "v-nc3",
      "type": "vetev",
      "name": "Větev: 2. Jc3",
      "moves": "e4 c6 Nc3 d5 exd5 cxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O Nc6 h3 Bf5",
      "comments": {
        "4": "Stejně jako vždy: d5 napadá e4.",
        "6": "Bereš zpět pěšcem c — pěšec d5 drží střed.",
        "8": "Jezdec ven a kryje d5.",
        "10": "Střelec ven před e6 a přišpendlí jezdce f3 k dámě.",
        "12": "Teď e6.",
        "14": "Druhý jezdec ven, tlačí na d4.",
        "16": "Pěšec h3 napadl střelce, ten ustoupí na f5. Dál Se7 a rošáda."
      }
    },
    {
      "id": "v-d4-d5-nc3-dxe4-nxe4-bf5-bd3",
      "type": "vetev",
      "name": "Větev: 5. Sd3 — pěšec d4 zdarma",
      "moves": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Bd3 Qxd4 Nf3 Qd8 O-O Bxe4 Bxe4 Qxd1",
      "comments": {
        "9": "Nepřesnost: střelec d3 zavřel dámě d1 cestu, takže pěšce d4 nic nekryje.",
        "10": "Bereš pěšce zadarmo. Dáma navíc napadá jezdce e4.",
        "11": "Jezdec napadá tvou dámu.",
        "12": "Dáma se vrací domů — pěšec navíc zůstává.",
        "14": "Bereš jezdce e4 a zjednodušuješ.",
        "16": "Měníš dámy. Jsi o pěšce navíc a v klidné pozici bez dam se to dobře hraje."
      }
    },
    {
      "id": "v-nf3-d5-e5",
      "type": "vetev",
      "name": "Větev: 2. Jf3 a 3. e5",
      "moves": "e4 c6 Nf3 d5 e5 Bf5 d4 e6",
      "comments": {
        "5": "Bílý postupuje pěšcem jako v postupové variantě.",
        "6": "Střelec ven před e6.",
        "8": "Teď e6. Dál c5 — útok na d4."
      }
    },
    {
      "id": "v-d4-d5-e5-bf5-bd3",
      "type": "vetev",
      "name": "Větev: postupová 4. Sd3",
      "moves": "e4 c6 d4 d5 e5 Bf5 Bd3 Bxd3 Qxd3 e6 Nf3 Nd7 O-O Ne7 Bg5 c5",
      "comments": {
        "7": "Bílý hned nabízí výměnu střelců.",
        "8": "Vyměníš — bílý přijde o svého dobrého střelce.",
        "10": "Teď e6.",
        "12": "Jezdec na d7 — pak c5.",
        "14": "Jezdec na e7, ne na f6 — tam by ho vyhnal pěšec e5.",
        "15": "Střelec napadá jezdce e7, ten je ale krytý.",
        "16": "c5 — útočíš na střed bílého (pěšec d4)."
      }
    },
    {
      "id": "v-bc4-d5-exd5-cxd5-bb5",
      "type": "vetev",
      "name": "Větev: 2. Sc4 a 4. Sb5+",
      "moves": "e4 c6 Bc4 d5 exd5 cxd5 Bb5+ Nd7 Bxd7+ Bxd7 Nf3 Bf5 O-O Bg6 d4 e6",
      "comments": {
        "7": "Šach.",
        "8": "Zakryješ jezdcem — zároveň se vyvíjí.",
        "10": "Bereš zpět střelcem.",
        "12": "Střelec na f5, dál e6.",
        "16": "Teď e6. Dál Jf6, Sd6 a rošáda."
      }
    },
    {
      "id": "v-d4-d5-exd5-cxd5-nc3",
      "type": "vetev",
      "name": "Větev: výměnná 4. Jc3",
      "moves": "e4 c6 d4 d5 exd5 cxd5 Nc3 Nf6",
      "comments": {
        "7": "Jezdec napadá pěšce d5.",
        "8": "Jezdec ho kryje (spolu s dámou). Dál Jc6 a Sg4 nebo Sf5."
      }
    },
    {
      "id": "v-nf3-d5-nc3",
      "type": "vetev",
      "name": "Větev: dva jezdci (2. Jf3, 3. Jc3)",
      "moves": "e4 c6 Nf3 d5 Nc3 Bg4 h3 Bxf3 Qxf3 e6 exd5 cxd5 Bb5+ Nd7 O-O Nf6",
      "comments": {
        "5": "Bílý kryje e4 jezdcem.",
        "6": "Střelec ven a přišpendlí jezdce f3 k dámě d1.",
        "8": "Vyměníš střelce za jezdce.",
        "10": "e6 — pevně kryješ d5.",
        "12": "Bereš zpět pěšcem c.",
        "13": "Šach.",
        "14": "Zakryješ jezdcem.",
        "16": "Druhý jezdec ven. Dál Se7 a rošáda."
      }
    },
    {
      "id": "v-nf3-d5-exd5-cxd5-nc3",
      "type": "vetev",
      "name": "Větev: 2. Jf3, výměna a 4. Jc3",
      "moves": "e4 c6 Nf3 d5 exd5 cxd5 Nc3 Bg4 d4 e6 Be2 Nd7 O-O Bf5 Bf4 a6",
      "comments": {
        "6": "Bereš zpět pěšcem c.",
        "7": "Jezdec napadá d5.",
        "8": "Střelec ven a přišpendlí jezdce f3 k dámě d1.",
        "10": "e6 kryje d5.",
        "14": "Střelec přejde na f5 — odtud míří na pěšce c2.",
        "16": "Malý, ale důležitý tah: jezdec c3 nesmí na b5 — odtud by šel na c7 se šachem a napadl věž a8."
      }
    },
    {
      "id": "past-jc5",
      "type": "past",
      "name": "Past: 7. Jc5? Da5+",
      "moves": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Bd3 Qxd4 Nf3 Qd8 Nc5 Qa5+ c3 Qxc5",
      "summary": "Bílý obětuje pěšce d4 a pak dá jezdce na c5, kde ho nic nekryje — šach dámou z a5 ho vyhraje.",
      "comments": {
        "9": "Bílý nechá pěšce d4 bez ochrany — střelec zavřel dámě cestu.",
        "10": "Bereš pěšce.",
        "11": "Jezdec napadá dámu.",
        "12": "Dáma se vrací domů.",
        "13": "Chyba! Jezdec jde dopředu, ale na c5 ho nic nekryje.",
        "14": "Šach a zároveň útok na jezdce c5 — dvojitý útok (vidlička).",
        "15": "Bílý musí řešit šach…",
        "16": "…a ty bereš jezdce. Máš figuru a pěšce navíc."
      }
    }
  ]
};
