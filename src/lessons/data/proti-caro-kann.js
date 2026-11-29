export default {
  "id": "proti-caro-kann",
  "title": "Proti Caro-Kann: 3. e5",
  "group": "bile",
  "color": "w",
  "intro": "Caro-Kann (1… c6 a 2… d5) je velmi pevná obrana. Postupovou variantou 3. e5 zabereš prostor podobně jako proti francouzské.",
  "plan": [
    "Pěšec e5 drží prostor, chraň ho pěšcem d4.",
    "Černý střelec často vyjde na f5 — ty vyvíjej klidně: Jf3, Se2, rošáda.",
    "Proti … c5 se neboj: Se3 drží d4.",
    "Když černá dáma vezme pěšce b2, zkontroluj, jestli ho nekryje tvůj střelec c1."
  ],
  "slot": "bile-c6",
  "option": "e5",
  "fallback": [
    "Když černý nedá střelce na f5, hraj klidně Jf3, Se2/Sd3 a rošádu.",
    "Proti … c5 drž d4 střelcem e3 a pěšcem c3, neber hned.",
    "Hlídej pěšce b2 před dámou na b6 (Db3, Dc2 nebo Sc1 zůstane doma)."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 3… Sf5",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Nd7 O-O Ne7 dxc5 Nc6 c4 dxc4 Na3",
      "comments": {
        "5": "Postupová varianta.",
        "6": "Černý vyvede střelce před řetěz pěšců.",
        "7": "Jezdec na f3 kryje d4.",
        "9": "Klidný vývoj — Se2 a rošáda.",
        "10": "Černý útočí na d4.",
        "11": "Kryješ d4 střelcem.",
        "13": "Rošáda. Dál c3 nebo c4 a boj o střed.",
        "15": "Bereš na c5 — otevíráš hru, dokud černý nemá figury venku.",
        "17": "Útočíš na pěšce d5 a otevíráš střed, kde máš figury venku dřív.",
        "19": "Jezdec jde přes a3 na c4: pěšce vezmeš zpět a jezdec tam bude krýt e5."
      }
    },
    {
      "id": "c5",
      "type": "odbocka",
      "name": "Odbočka: 3… c5",
      "moves": "e4 c6 d4 d5 e5 c5 dxc5 e6 Be3 Nh6 Bxh6 gxh6",
      "comments": {
        "7": "Bereš pěšce.",
        "9": "Kryješ pěšce c5.",
        "11": "Bereš jezdce — černému se pokazí pěšci před králem."
      }
    },
    {
      "id": "past-db6",
      "type": "past",
      "name": "Past: otrávený pěšec b2",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Qb6 O-O Qxb2 Bxb2",
      "summary": "Pěšec b2 je krytý střelcem c1 — dáma, která ho vezme, je ztracená.",
      "comments": {
        "10": "Dáma napadá b2.",
        "11": "Klidně rošáda — pěšec b2 je krytý.",
        "12": "Chyba! Dáma bere pěšce…",
        "13": "…ale střelec c1 ho kryl. Celá dáma za pěšce."
      }
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 4… Jc6",
      "moves": "e4 c6 d4 d5 e5 c5 dxc5 Nc6 Bb5 Bf5 Nf3 e6 b4 a6 Bxc6+",
      "comments": {
        "9": "Přišpendlíš jezdce c6 (vazba) — právě on jediný útočí na pěšce e5. Tak e5 drží.",
        "11": "Jezdec teď pěšce e5 opravdu kryje — zatím ho držela jen vazba jezdce c6.",
        "13": "Pěšec b4 drží tvého pěšce navíc na c5.",
        "15": "Vyměníš střelce za jezdce se šachem: na e5 už nikdo neútočí a máš pěšce navíc. Černému zůstanou slabí pěšci a6 a c6."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 5… Jd7",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O c5 c4 cxd4 cxd5",
      "comments": {
        "11": "Rošáda — černý ničím nehrozí, schovej krále.",
        "13": "Útočíš na d5 — otevíráš hru, dokud černý král stojí uprostřed.",
        "15": "Bereš na d5. Hrozíš dxe6 i vzít pěšce d4 a máš velkou výhodu."
      }
    },
    {
      "id": "vetev-3",
      "type": "vetev",
      "name": "Větev: 6… cxd4",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Bg6 O-O",
      "comments": {
        "13": "Bereš jezdcem — stojí uprostřed a napadá střelce f5.",
        "15": "Střelec uhnul. Ty klidně rošáda, pak c4 a útok na d5."
      }
    },
    {
      "id": "vetev-4",
      "type": "vetev",
      "name": "Větev: 3… e6",
      "moves": "e4 c6 d4 d5 e5 e6 Nf3 c5 c3 Nc6 Bd3 Qb6 O-O cxd4 cxd4",
      "comments": {
        "7": "Černý si sám zavřel střelce c8 (e6) — je to jako francouzská. Jezdec f3 kryje e5.",
        "9": "Kryješ d4 pěšcem c3 — řetěz c3–d4–e5.",
        "11": "Vyvíjíš střelce.",
        "13": "Rošáda. Pěšce b2 kryje střelec c1, toho se neboj.",
        "15": "Bereš pěšcem c3. Kdyby černý hrál Jxd4 Jxd4 Dxd4, máš Sb5+ a po zakrytí vezmeš dámu — stejná past jako ve francouzské."
      }
    },
    {
      "id": "vetev-5",
      "type": "vetev",
      "name": "Větev: 6… Jc6",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Nc6 dxc5 Qa5+ c3",
      "comments": {
        "13": "Bereš na c5 — pěšce kryje střelec e3.",
        "15": "Zakryješ šach pěšcem. Dál b4 s útokem na dámu — máš pěšce navíc."
      }
    },
    {
      "id": "vetev-6",
      "type": "vetev",
      "name": "Větev: 5… Je7",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Ne7 c3 Ng6 O-O Be7 Ne1",
      "comments": {
        "11": "Černý chce jezdcem tlačit na d4. Kryješ d4 pěšcem c3.",
        "13": "Rošáda.",
        "15": "Jezdec uvolní cestu pěšci f: plán f4 a f5 vyžene černé figury z královského křídla. Jezdec pak přejde na d3."
      }
    },
    {
      "id": "vetev-7",
      "type": "vetev",
      "name": "Větev: 6… Db6",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 O-O Qxb2 c4",
      "comments": {
        "13": "Rošáda. Pěšec b2 teď kryt není (střelec stojí na e3), ale nech ho — za pěšce dostaneš rychlý útok.",
        "15": "Otevíráš hru: c4 napadá d5. Černá dáma je mimo hru na b2 a tvoje figury přijdou s tempem (Jbd2, Vb1)."
      }
    },
    {
      "id": "vetev-8",
      "type": "vetev",
      "name": "Větev: 5… h6",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 h6 O-O Nd7 a4 c5 c4",
      "comments": {
        "11": "Černý hraje pomalu — ty rošáda.",
        "13": "Zabíráš prostor na dámském křídle: po a5 vezme pěšec černé dámě pole b6.",
        "15": "Proti c5 hraj c4: otevřeš střed dřív, než černý dokončí vývoj."
      }
    },
    {
      "id": "vetev-9",
      "type": "vetev",
      "name": "Větev: 5… Sb4+",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Bb4+ c3 Ba5 Nbd2 Ne7 Nh4",
      "comments": {
        "11": "Zakryješ šach pěšcem a napadáš střelce.",
        "13": "Vyvíjíš jezdce, chystáš rošádu. Černý střelec na a5 je daleko od hry.",
        "15": "Jezdec napadá střelce f5 — chceš ho vyměnit a černý přijde o svou nejlepší figuru."
      }
    }
  ]
};
