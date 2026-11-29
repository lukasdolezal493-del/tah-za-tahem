export default {
  "id": "proti-sicilske",
  "title": "Proti sicilské: 2. c3",
  "group": "bile",
  "color": "w",
  "intro": "Sicilská obrana (1… c5) je nejoblíbenější odpověď na 1. e4. Hlavní varianty mají obrovskou teorii — proto hraješ 2. c3 (Alapinova varianta). Chceš postavit dva pěšce ve středu: c3 připraví d4.",
  "plan": [
    "Tahem c3 připravíš d4 — pak máš pěšce na e4 a d4.",
    "Když černý zahraje 2… d5, bereš exd5 a jeho dámu na d5 vyháníš vývojem (Jf3, Se2, Jc3).",
    "Když zahraje 2… Jf6, pošli pěšce na e5 — jezdec musí uhnout a ty hraješ d4.",
    "Rošáda brzy, pak věže do středu (Ve1, Vd1)."
  ],
  "slot": "bile-c5",
  "option": "c3",
  "fallback": [
    "Na cokoliv jiného po 2. c3 hraj d4 — chceš pěšce na e4 a d4.",
    "Když černý napadá e4, postup e5 (jezdec musí uhnout) nebo kryj Sd3.",
    "Rošáda brzy; dámu z d1 vytahuj až po vývoji jezdců a střelců."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 2… d5",
      "moves": "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O cxd4 cxd4 Be7 Nc3 Qd8 Be3",
      "comments": {
        "3": "Připravuješ d4.",
        "4": "Černý hned útočí na tvého pěšce e4.",
        "5": "Bereš — černý musí brát dámou a ta bude venku brzy.",
        "7": "Postavíš pěšce do středu.",
        "9": "Vyvíjíš jezdce.",
        "11": "Střelec ven, připravuješ rošádu.",
        "13": "Rošáda.",
        "15": "Máš pěšce d4 ve středu a volnou hru. Další tah Jc3 napadne dámu.",
        "17": "Jezdec napadá dámu d5 — vyvíjíš a černý musí s dámou zase uhýbat.",
        "19": "Střelec kryje pěšce d4. Ten nemá sousední pěšce (izolovaný pěšec) — kryj ho figurami a využij volné cesty: Vc1, Je5."
      }
    },
    {
      "id": "jf6",
      "type": "odbocka",
      "name": "Odbočka: 2… Jf6",
      "moves": "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4",
      "comments": {
        "4": "Černý útočí na e4.",
        "5": "Pěšec dopředu — jezdec musí uhnout.",
        "7": "Teď máš ve středu dva pěšce.",
        "9": "Nebereš hned, nejdřív vyvíjíš.",
        "13": "Střelec napadá jezdce d5."
      }
    },
    {
      "id": "sg4",
      "type": "odbocka",
      "name": "Odbočka: vazba Sg4",
      "moves": "e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 cxd4 cxd4 e6 Nc3",
      "comments": {
        "10": "Střelec vazí tvého jezdce f3 k dámě.",
        "11": "Střelec e2 se postaví mezi jezdce a dámu — vazba přestane bolet.",
        "15": "Jezdec napadá dámu s tempem."
      }
    },
    {
      "id": "past-je4",
      "type": "past",
      "name": "Past: jezdec bez ústupu",
      "moves": "e4 c5 c3 Nf6 e5 Ne4 d3 Ng5 Bxg5",
      "summary": "Jezdec na e4 nemá kam ustoupit — vyhraješ figuru.",
      "comments": {
        "6": "Chyba — jezdec na e4 nemá bezpečné ústupové pole.",
        "7": "Pěšec d3 vyhání jezdce.",
        "8": "Jezdec uskočí na g5, ale tam ho můžeš vzít.",
        "9": "Bereš celou figuru."
      }
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 2… Jc6",
      "moves": "e4 c5 c3 Nc6 d4 cxd4 cxd4 e6 Nf3 d5 e5 Bb4+ Nc3 Nge7 Bd3",
      "comments": {
        "5": "Černý nehrál d5 ani Jf6, takže hned d4 — kvůli tomu jsi hrál c3.",
        "7": "Bereš pěšcem c3 — máš pěšce na e4 a d4, ideální střed.",
        "11": "Pěšec na e5 zabere prostor a vezme černému jezdci pole f6. Vznikne pozice jako ve francouzské.",
        "13": "Zakryješ šach jezdcem — zároveň vývoj.",
        "15": "Střelec míří na královské křídlo. Dál rošáda, a3 (vyhnat střelce b4) a útok na krále."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 2… d6",
      "moves": "e4 c5 c3 d6 d4 cxd4 cxd4 Nf6 Nc3 g6 Be3 Bg7 h3 O-O Nf3",
      "comments": {
        "5": "Černý hraje pasivně (d6), tak hned d4 — dva pěšci ve středu.",
        "7": "Bereš pěšcem c3, střed zůstává tvůj.",
        "9": "Vyvíjíš jezdce a kryješ pěšce e4.",
        "11": "Kryješ d4. Černý staví střelce na g7, který bude mířit právě na d4.",
        "13": "Malý tah h3 vezme černým figurám pole g4 — nemůžou tam vyrazit na tvého jezdce f3.",
        "15": "Jezdec ven. Pak Sd3 (nebo Se2) a rošáda."
      }
    },
    {
      "id": "vetev-3",
      "type": "vetev",
      "name": "Větev: 2… e6",
      "moves": "e4 c5 c3 e6 d4 cxd4 cxd4 d5 e5 Nc6 Nf3 Bb4+ Nc3 Nge7 Bd3",
      "comments": {
        "5": "Černý chystá d5 — ty hraj d4 a postav dva pěšce do středu dřív.",
        "7": "Bereš pěšcem c3, střed je tvůj.",
        "9": "Na d5 odpověz e5: vezmeš černému jezdci pole f6 a máš prostor. Vznikne stejná pozice jako ve francouzské po výměně na d4.",
        "11": "Jezdec kryje pěšce e5.",
        "13": "Zakryješ šach jezdcem.",
        "15": "Stejný plán jako proti 2… Jc6: rošáda, a3 a útok na královském křídle."
      }
    },
    {
      "id": "vetev-4",
      "type": "vetev",
      "name": "Větev: 2… e5",
      "moves": "e4 c5 c3 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Qh5 g6 Qf3",
      "comments": {
        "5": "Napadáš pěšce e5 a vyvíjíš. Černý pěšec c5 mu teď nepomáhá a pole d5 zůstává slabé.",
        "7": "Střelec míří na f7 — nejslabší pole vedle černého krále.",
        "9": "Jezdec je druhá figura proti f7. Hrozí Jxf7 — vidlička na dámu a věž.",
        "11": "Bereš pěšce, ať černý nezavře cestu na f7.",
        "13": "Dáma s jezdcem útočí na f7, kde ho kryje jen král. Černý musí bránit.",
        "15": "Dáma uhne a napadá jezdce d5 i pěšce f7. Pozor: černý může vzít tvého jezdce g5 dámou — pak ber Sxd5 a materiál je zase vyrovnaný."
      }
    },
    {
      "id": "vetev-5",
      "type": "vetev",
      "name": "Větev: 4… cxd4",
      "moves": "e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 Bxf3 Bxf3",
      "comments": {
        "9": "Bereš pěšcem. Tvůj pěšec d4 zůstane bez sousedů (izolovaný), ale figury dostanou volné cesty.",
        "11": "Vyvíjíš a kryješ d4.",
        "13": "Střelec e2 zakryje jezdce před dámou — střelec g4 ho už nemůže přišpendlit.",
        "15": "Černý dal střelce za jezdce a tvůj střelec teď napadá dámu d5. Ta musí uhnout a ty máš dva střelce."
      }
    }
  ]
};
