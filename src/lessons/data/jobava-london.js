export default {
  "id": "jobava-london",
  "title": "Jobava London",
  "group": "bile",
  "color": "w",
  "intro": "Jobava London: 1. d4, 2. Jc3 a 3. Sf4. Je to divočejší bratr londýnského systému. Jezdec na c3 tlačí na střed a může skočit na b5, kde spolu se střelcem f4 míří na pole c7. Soupeři tvé úrovně na to bývají málo připravení. Proti skoro všemu hraješ stejně: e3, Jf3, Sd3, rošáda.",
  "plan": [
    "1. d4, 2. Jc3 a 3. Sf4: skoro proti všemu stejně.",
    "Když černý nehlídá b5 (pěšcem c6 nebo a6), skoč Jb5: hrozí Jc7+ se šachem a útokem na věž a8.",
    "Jinak klidně e3, Jf3, Sd3 a rošáda. Výměnu střelců na f4 nebo d3 neodmítej.",
    "Proti 2… g6 nebo 2… Sb4 zaber střed hned tahem 3. e4. Po 2… d6 klidně Sf4, Jf3, e3 a e4 až později."
  ],
  "slot": "bile-d4",
  "option": "jobava",
  "fallback": [
    "Po 1. d4 vyveď jezdce na c3 a střelce na f4, pak e3, Jf3, Sd3 a rošáda.",
    "Hlídej skok Jb5: s jezdcem b5 a střelcem f4 napadáš pole c7.",
    "Když černý nehraje d5, dřív nebo později postav do středu i pěšce e4 (proti 2… g6 a 2… Sb4 hned 3. e4).",
    "Když černá dáma bere pěšce b2, nepanikař: vyvíjej figury s útokem na ni (Jc3, Vb1)."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie",
      "moves": "d4 d5 Nc3 Nf6 Bf4 e6 e3 Bd6 Nf3 Bxf4 exf4 O-O Ne5 Nbd7 Qd2 c5 h4 cxd4 Qxd4",
      "comments": {
        "1": "Začínáš pěšcem d4.",
        "3": "Jezdec na c3: to je znak Jobavy. Tlačí na pěšce d5 a později může skočit na b5.",
        "5": "Střelec na f4 míří na pole c7. Kdyby tam doskočil i jezdec z b5, útočily by na c7 dvě figury.",
        "6": "Černý otevírá cestu svému střelci f8.",
        "7": "Pěšec e3 kryje d4 a pouští ven tvého druhého střelce.",
        "8": "Černý nabízí výměnu střelců: jeho střelec napadá tvého na f4. Ten je ale krytý pěšcem e3.",
        "9": "Výměny se neboj, klidně vyvíjej jezdce.",
        "11": "Bereš pěšcem. Pěšec f4 teď hlídá pole e5 a tam skočí tvůj jezdec.",
        "13": "Jezdec na e5 stojí skvěle: kryje ho pěšec f4 a míří na f7 vedle černého krále.",
        "14": "Černý chce tvého jezdce vyměnit.",
        "15": "Dáma na d2 kryje pěšce f4 a uvolní místo pro dlouhou rošádu.",
        "16": "Černý útočí na tvůj střed pěšcem c5.",
        "17": "Útok! Pěšec h4 poběží dál na h5 a otevře cestu k černému králi.",
        "18": "Černý bere na d4 a napadá tvého jezdce c3.",
        "19": "Dáma bere zpátky a stojí uprostřed. Dál dlouhá rošáda a útok pěšci na královském křídle."
      }
    },
    {
      "id": "past-englund",
      "type": "past",
      "name": "Past: Englundův gambit (1… e5)",
      "moves": "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5",
      "comments": {
        "2": "Englundův gambit: černý obětuje pěšce a chystá past.",
        "3": "Bereš. Máš pěšce navíc.",
        "4": "Jezdec napadá pěšce e5.",
        "5": "Jezdec f3 kryje e5.",
        "6": "Dáma napadá e5 podruhé a chystá šach na b4.",
        "7": "Střelec kryje e5. Teď ho drží dvě figury.",
        "8": "Šach! Dáma zároveň napadá tvého střelce f4 a pěšce b2.",
        "9": "Zakryješ šach střelcem. Pěšce b2 klidně obětuj.",
        "10": "Chamtivost! Dáma bere pěšce b2 a napadá věž a1. Jenže je daleko od svých figur.",
        "11": "Jezdec uvolní pole b1, takže věž a1 teď kryje tvoje dáma. A chystáš Vb1 s útokem na černou dámu.",
        "12": "Černý napadá jezdce c3 dvakrát (střelec b4 a dáma), ty ho kryješ jen jednou.",
        "13": "Věž napadá dámu. Černý musí uhnout a ty získáš čas.",
        "14": "Dáma uhne, ale dál míří na jezdce c3.",
        "15": "Jezdec uteče z útoku a skočí na d5. Napadá střelce b4 a hrozí Jxc7+: šach a zároveň útok na věž a8 (vidlička). Černý král musí do bezpečí a máš velkou výhodu."
      }
    },
    {
      "id": "v-nf6",
      "type": "vetev",
      "name": "Větev: 1… Jf6",
      "moves": "d4 Nf6 Nc3 d5 Bf4 e6 e3 Bd6 Nf3",
      "comments": {
        "2": "Černý vyvede nejdřív jezdce. Ty hraj stejně: Jc3 a Sf4.",
        "9": "Pozice je stejná jako v hlavní linii, jen přišla jiným pořadím tahů."
      }
    },
    {
      "id": "v-nc3-nc6",
      "type": "odbocka",
      "name": "Odbočka: 2… Jc6",
      "moves": "d4 d5 Nc3 Nc6 Bf4 Nf6 Nb5 e5 Bxe5 Nxe5 dxe5 Nd7 Qxd5 c6 Nd6+",
      "comments": {
        "4": "Černý vyvede jezdce a napadá pěšce d4.",
        "5": "Střelec na f4, jako vždy.",
        "7": "Skok na b5! Jezdec se střelcem f4 napadají c7. Hrozí Jxc7+: šach a zároveň útok na věž a8.",
        "8": "Černý obětuje pěšce e5. Napadá tvého střelce a pěšce d4.",
        "9": "Bereš pěšce e5.",
        "11": "Bereš jezdce zpátky. Tvůj pěšec e5 teď napadá jezdce f6.",
        "12": "Jezdec uhne na d7 a napadá pěšce e5.",
        "13": "Dáma bere pěšce d5 a zároveň kryje e5.",
        "14": "Pěšec c6 napadá tvou dámu i jezdce b5.",
        "15": "Jezdec uteče se šachem na d6. Dáma pak uhne taky a máš pěšce navíc."
      }
    },
    {
      "id": "v-nc3-nf6-bf4-nc6",
      "type": "vetev",
      "name": "Větev: 3… Jc6",
      "moves": "d4 d5 Nc3 Nf6 Bf4 Nc6 Nb5",
      "comments": {
        "6": "Jezdec na c6: pozice je stejná jako v odbočce 2… Jc6.",
        "7": "Skok na b5 a hrozba Jxc7+ (šach a útok na věž a8)."
      }
    },
    {
      "id": "v-nc3-nf6-bf4-bf5",
      "type": "vetev",
      "name": "Větev: 3… Sf5",
      "moves": "d4 d5 Nc3 Nf6 Bf4 Bf5 e3 e6 Nb5 Na6 Nc3 Bb4 Bd3 Bxd3 cxd3",
      "comments": {
        "6": "Černý vyvede střelce na f5.",
        "7": "Pěšec e3 kryje d4.",
        "9": "Skok na b5: hrozí Jxc7+ se šachem a útokem na věž a8.",
        "10": "Jezdec a6 kryje c7. Na kraji šachovnice ale stojí špatně.",
        "11": "Jezdec se vrací. Úkol splnil: černý jezdec trčí na a6.",
        "12": "Střelec váže tvého jezdce c3: za ním stojí tvůj král.",
        "13": "Vyvíjíš střelce a nabízíš výměnu.",
        "15": "Bereš pěšcem c2. Pěšec d3 hlídá pole e4 a c4. Dál Jf3 a rošáda."
      }
    },
    {
      "id": "v-nc3-c6",
      "type": "odbocka",
      "name": "Odbočka: 2… c6",
      "moves": "d4 d5 Nc3 c6 Bf4 Bf5 e3 e6 Nf3 Bd6 Bd3 Bxf4 exf4 Bxd3 Qxd3",
      "comments": {
        "4": "Pěšec c6 hlídá pole b5. Tvůj jezdec tam teď neskočí, pěšec by ho vzal.",
        "5": "Nevadí, hraj podle plánu: střelec na f4.",
        "6": "Černý vyvede svého střelce.",
        "7": "Pěšec e3 kryje d4.",
        "9": "Vyvíjíš jezdce.",
        "10": "Černý nabízí výměnu střelců.",
        "11": "Ty taky nabízíš výměnu: střelec na d3.",
        "13": "Bereš pěšcem e3. Pěšec f4 hlídá pole e5.",
        "15": "Dáma bere zpátky a míří na pěšce h7. Dál rošáda a jezdec na e5."
      }
    },
    {
      "id": "v-nc3-nf6-bf4-a6",
      "type": "vetev",
      "name": "Větev: 3… a6",
      "moves": "d4 d5 Nc3 Nf6 Bf4 a6 e3 Nc6 Nf3 Bf5 Bd3 Bxd3 cxd3 e6 O-O",
      "comments": {
        "6": "Pěšec a6 hlídá pole b5, aby tam nemohl skočit tvůj jezdec.",
        "7": "Nevadí. Hraješ podle plánu: e3, Jf3, Sd3.",
        "9": "Vyvíjíš jezdce.",
        "11": "Střelec na d3 nabízí výměnu.",
        "13": "Bereš pěšcem c2. Pěšec d3 hlídá pole e4 a c4.",
        "15": "Rošáda. Král je v bezpečí."
      }
    },
    {
      "id": "v-nc3-bf5",
      "type": "vetev",
      "name": "Větev: 2… Sf5",
      "moves": "d4 d5 Nc3 Bf5 Bf4 e6 e3 Bb4 Nf3 Nf6 Bd3 Bxd3 cxd3 O-O O-O",
      "comments": {
        "4": "Černý vyvede střelce hned na f5.",
        "5": "Střelec na f4, jako vždy.",
        "7": "Pěšec e3 kryje d4.",
        "8": "Střelec váže tvého jezdce c3: za ním stojí tvůj král.",
        "9": "Vyvíjíš jezdce. Po rošádě už vazba nevadí.",
        "11": "Střelec na d3 nabízí výměnu.",
        "13": "Bereš pěšcem c2. Pěšec d3 hlídá pole e4 a c4.",
        "15": "Rošáda. Král je v bezpečí a jezdce c3 už nic neváže."
      }
    },
    {
      "id": "v-nc3-nf6-bf4-c6",
      "type": "vetev",
      "name": "Větev: 3… c6",
      "moves": "d4 d5 Nc3 Nf6 Bf4 c6 e3 Bf5 Nf3 e6 Bd3 Bxd3 cxd3 Bd6 O-O",
      "comments": {
        "6": "Pěšec c6 hlídá pole b5. Tvůj jezdec tam teď neskočí, pěšec by ho vzal.",
        "7": "Hraješ podle plánu: e3, Jf3, Sd3.",
        "9": "Vyvíjíš jezdce.",
        "11": "Střelec na d3 nabízí výměnu.",
        "13": "Bereš pěšcem c2. Pěšec d3 hlídá pole e4 a c4.",
        "14": "Černý nabízí výměnu střelců na f4.",
        "15": "Rošáda. Když černý vezme na f4, bereš pěšcem e3."
      }
    },
    {
      "id": "v-nc3-nf6-bf4-e6-e3-bb4",
      "type": "vetev",
      "name": "Větev: 4… Sb4",
      "moves": "d4 d5 Nc3 Nf6 Bf4 e6 e3 Bb4 Nf3 O-O Bd3 Nc6 O-O Bxc3 bxc3",
      "comments": {
        "8": "Střelec váže tvého jezdce c3: za ním stojí tvůj král.",
        "9": "Vyvíjíš jezdce.",
        "11": "Střelec na d3 míří na pěšce h7 před černým králem.",
        "13": "Rošáda. Teď už vazba nevadí, za jezdcem c3 král nestojí.",
        "14": "Černý mění střelce za jezdce.",
        "15": "Bereš pěšcem b2. Pěšec c3 kryje d4 a ty máš dva střelce proti jednomu."
      }
    },
    {
      "id": "v-nc3-nf6-bf4-e6-e3-c5",
      "type": "vetev",
      "name": "Větev: 4… c5",
      "moves": "d4 d5 Nc3 Nf6 Bf4 e6 e3 c5 Nb5 Na6 Nf3 Bd7 c3 c4 a4",
      "comments": {
        "8": "Černý útočí na tvůj střed pěšcem c5.",
        "9": "Skok na b5! Pole c7 je prázdné a hrozí Jc7+: šach a útok na věž a8.",
        "10": "Jezdec a6 kryje c7. Na kraji ale stojí špatně.",
        "11": "Vyvíjíš jezdce.",
        "12": "Střelec napadá tvého jezdce b5. Kryje ho střelec f1.",
        "13": "Pěšec c3 kryje d4.",
        "14": "Pozor: pěšec c4 zavřel cestu tvému střelci f1. Jezdec b5 teď nemá obranu.",
        "15": "Pěšec a4 jezdce b5 kryje. Dál b3 a útok na pěšce c4."
      }
    },
    {
      "id": "v-e6",
      "type": "vetev",
      "name": "Větev: 1… e6",
      "moves": "d4 e6 Nc3 d5 Bf4 Nf6 e3",
      "comments": {
        "2": "Černý hraje nejdřív e6. Ty hraj dál Jc3 a Sf4.",
        "7": "Pozice je stejná jako v hlavní linii, jen jiným pořadím tahů."
      }
    },
    {
      "id": "v-nc3-e6",
      "type": "vetev",
      "name": "Větev: 2… e6",
      "moves": "d4 d5 Nc3 e6 Bf4 Nf6 e3 Bd6 Nf3",
      "comments": {
        "4": "Černý hraje e6 dřív než Jf6. Pro tebe se nic nemění.",
        "9": "Pozice je stejná jako v hlavní linii, jen jiným pořadím tahů."
      }
    },
    {
      "id": "v-nc3-g6",
      "type": "odbocka",
      "name": "Odbočka: 1… Jf6 2. Jc3 g6",
      "moves": "d4 Nf6 Nc3 g6 e4 d6 Nf3 Bg7 Bf4 O-O h3 Nbd7 Bd3 Re8 e5",
      "comments": {
        "4": "Černý chystá střelce na g7. Do středu žádného pěšce nedává.",
        "5": "Proto hned e4! Zabereš střed oběma pěšci (d4 a e4). Stockfish tady hodnotí 3. Sf4 znatelně hůř.",
        "6": "Pěšec d6 hlídá pole e5.",
        "7": "Vyvíjíš jezdce.",
        "9": "Teď přijde střelec na f4.",
        "11": "Pěšec h3 bere černému pole g4. Jezdec ani střelec tam nemůže.",
        "13": "Vyvíjíš střelce. Dál rošáda.",
        "14": "Věž e8 a jezdec d7 připravují postup pěšce e5.",
        "15": "Pěšec e5 napadá jezdce f6 a pěšce d6. Kryje ho pěšec d4, střelec f4 i jezdec f3."
      }
    },
    {
      "id": "v-nc3-e6-2",
      "type": "vetev",
      "name": "Větev: 1… Jf6 2. Jc3 e6",
      "moves": "d4 Nf6 Nc3 e6 Bf4 d5 e3",
      "comments": {
        "4": "Černý hraje e6. Ty pokračuj Sf4.",
        "7": "Pozice je stejná jako v hlavní linii, jen jiným pořadím tahů."
      }
    },
    {
      "id": "v-dxe5-bc5",
      "type": "vetev",
      "name": "Englund: 2… Sc5",
      "moves": "d4 e5 dxe5 Bc5 Nc3 d6 Bf4 Ne7 Nf3 Nbc6 exd6 Bxd6 Bxd6 cxd6 Qd2",
      "comments": {
        "3": "Bereš pěšce. Máš pěšce navíc.",
        "4": "Střelec míří na f2.",
        "5": "Vyvíjíš jezdce.",
        "6": "Černý obětuje dalšího pěšce, aby rychle vyvinul figury.",
        "7": "Střelec kryje pěšce e5.",
        "9": "Jezdec f3 kryje e5 taky.",
        "11": "Bereš na d6 a hru zjednodušíš.",
        "13": "Vyměníš střelce.",
        "15": "Dáma napadá pěšce d6. Ten nemá vedle sebe žádného pěšce, takže je slabý. Máš pěšce navíc."
      }
    },
    {
      "id": "v-dxe5-d6",
      "type": "vetev",
      "name": "Englund: 2… d6",
      "moves": "d4 e5 dxe5 d6 Bf4 dxe5 Qxd8+ Kxd8 Bxe5 Nc6 Bf4 Nf6 Nc3 Bb4 f3",
      "comments": {
        "3": "Bereš pěšce.",
        "4": "Černý obětuje dalšího pěšce.",
        "5": "Střelec kryje pěšce e5.",
        "6": "Černý bere a jeho pěšec napadá tvého střelce. Na sloupci d se otevřela cesta mezi dámami.",
        "7": "Vyměníš dámy se šachem. Černý král přijde o rošádu.",
        "9": "A teď bereš pěšce e5, nikdo ho nekryje. Máš pěšce navíc.",
        "10": "Jezdec napadá střelce.",
        "11": "Střelec ustoupí na f4 a dál míří na c7.",
        "13": "Vyvíjíš jezdce.",
        "14": "Střelec váže tvého jezdce c3: za ním stojí tvůj král.",
        "15": "Pěšec f3 bere černému jezdci pole e4 a g4. Bez dam máš klidnou hru a pěšce navíc."
      }
    },
    {
      "id": "v-nc3-c5",
      "type": "vetev",
      "name": "Větev: 1… e6 2. Jc3 c5",
      "moves": "d4 e6 Nc3 c5 Nf3 cxd4 Nxd4 Nc6 Bf4 Nxd4 Qxd4 Nf6 O-O-O Be7 Nb5",
      "comments": {
        "4": "Černý útočí na d4 pěšcem c5.",
        "5": "Kryješ d4 jezdcem.",
        "7": "Bereš jezdcem zpátky. Stojí krásně uprostřed.",
        "8": "Černý napadá jezdce d4.",
        "9": "Vyvíjíš střelce. Jezdce d4 kryje dáma.",
        "11": "Dáma bere zpátky a stojí ve středu. Míří na pěšce g7.",
        "13": "Dlouhá rošáda: král jde do bezpečí a věž se postaví za dámu na sloupec d.",
        "15": "Skok na b5! Spolu se střelcem f4 míříš na c7. Hrozí Jc7+ se šachem a útokem na věž a8."
      }
    },
    {
      "id": "v-dxe5-nc6-nf3-qe7-bf4-qb4-bd2-qxb2-nc3-nb4",
      "type": "vetev",
      "name": "Englund: 6… Jb4",
      "moves": "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Nb4 Nd4 c5 Rb1",
      "comments": {
        "10": "Dáma bere pěšce b2 a napadá věž a1.",
        "11": "Jezdec uvolní b1, věž a1 teď kryje tvoje dáma.",
        "12": "Jezdec skáče na b4. Hrozí Jxc2+: šach a zároveň útok na věž a1.",
        "13": "Jezdec na d4 kryje pole c2. Past je zavřená.",
        "14": "Černý napadá jezdce d4 pěšcem.",
        "15": "Neber, napadni dámu! Věž ji vyhání a tvoje figury ji pak honí po šachovnici. Máš velkou výhodu."
      }
    },
    {
      "id": "v-nc3-nf6",
      "type": "vetev",
      "name": "Větev: 1… e6 2. Jc3 Jf6",
      "moves": "d4 e6 Nc3 Nf6 Bf4 d5 e3",
      "comments": {
        "4": "Černý vyvede jezdce. Ty pokračuj Sf4.",
        "7": "Pozice je stejná jako v hlavní linii, jen jiným pořadím tahů."
      }
    },
    {
      "id": "v-dxe5-f6",
      "type": "vetev",
      "name": "Englund: 2… f6",
      "moves": "d4 e5 dxe5 f6 Bf4 fxe5 Bxe5 Nc6 Bg3 Nf6 e3 d5 Nf3 Bg4 Be2",
      "comments": {
        "3": "Bereš pěšce.",
        "4": "Černý napadá pěšce e5 dalším pěšcem.",
        "5": "Střelec kryje e5.",
        "6": "Černý stejně bere.",
        "7": "Bereš zpátky. Máš pěšce navíc.",
        "8": "Jezdec napadá střelce.",
        "9": "Střelec ustoupí na g3 a dál míří na c7.",
        "11": "Pěšec e3 pouští ven druhého střelce.",
        "13": "Vyvíjíš jezdce.",
        "14": "Střelec váže tvého jezdce f3: za ním stojí tvoje dáma.",
        "15": "Střelec e2 vazbu přeruší. Dál rošáda. Máš pěšce navíc."
      }
    },
    {
      "id": "v-nc3-bb4",
      "type": "odbocka",
      "name": "Odbočka: 1… e6 2. Jc3 Sb4",
      "moves": "d4 e6 Nc3 Bb4 e4 Bxc3+ bxc3 Nf6 e5 Nd5 Qg4 O-O Bh6 g6 h4",
      "comments": {
        "4": "Střelec váže tvého jezdce c3 ke králi. Proti pěšci d4 ale černý nic nedělá.",
        "5": "Proto e4! Zabereš střed oběma pěšci. Stockfish tady hodnotí Sf4 znatelně hůř.",
        "6": "Černý mění střelce za jezdce se šachem.",
        "7": "Bereš pěšcem b2. Pěšec c3 kryje d4 a máš dva střelce.",
        "8": "Jezdec napadá pěšce e4.",
        "9": "Pěšec postoupí na e5 a vyhání jezdce.",
        "10": "Jezdec napadá pěšce c3.",
        "11": "Dáma napadá pěšce g7. Útok na krále je důležitější než pěšec c3.",
        "12": "Rošáda: král kryje g7.",
        "13": "Střelec napadá g7 podruhé. Kryje ho jen král.",
        "14": "Pěšec uhne, ale teď střelec h6 napadá věž f8.",
        "15": "Pěšec h4 jde dál na h5 a otevře sloupec h k černému králi. Máš velký útok. (Brát věž Sxf8 jde taky, ale útok je podle počítače ještě silnější.)"
      }
    },
    {
      "id": "v-nc3-d6",
      "type": "vetev",
      "name": "Větev: 1… Jf6 2. Jc3 d6",
      "moves": "d4 Nf6 Nc3 d6 Bf4 g6 Nf3 Bg7 e3 O-O Bd3 Nbd7 O-O Re8 e4",
      "comments": {
        "4": "Černý chystá pěšce e5.",
        "5": "Střelec na f4 hlídá pole e5 a míří na d6.",
        "6": "Černý chystá střelce na g7.",
        "7": "Vyvíjíš jezdce, ten taky hlídá e5.",
        "9": "Pěšec e3 pouští ven druhého střelce.",
        "11": "Vyvíjíš střelce.",
        "13": "Rošáda.",
        "15": "Pěšec e4 zabírá střed. Kryjí ho jezdec c3 a střelec d3."
      }
    },
    {
      "id": "v-dxe5-nc6-nf3-d6",
      "type": "vetev",
      "name": "Englund: 3… d6",
      "moves": "d4 e5 dxe5 Nc6 Nf3 d6 Bf4 Bg4 exd6 Bxd6 Bxd6 cxd6 c3 Nf6 Nbd2",
      "comments": {
        "6": "Černý obětuje dalšího pěšce, aby rychle vyvinul figury.",
        "7": "Střelec kryje pěšce e5.",
        "8": "Střelec napadá tvého jezdce f3, který hlídá e5.",
        "9": "Bereš na d6 a hru zjednodušíš.",
        "10": "Černý bere zpátky a napadá tvého střelce.",
        "11": "Vyměníš střelce.",
        "13": "Pěšec c3 bere černému jezdci pole d4 a b4.",
        "15": "Jezdec jde na d2. Máš pěšce navíc a černý pěšec d6 je slabý, nemá vedle sebe žádného pěšce."
      }
    },
    {
      "id": "v-dxe5-nc6-nf3-bc5",
      "type": "vetev",
      "name": "Englund: 3… Sc5",
      "moves": "d4 e5 dxe5 Nc6 Nf3 Bc5 Nc3 Nge7 Bf4 O-O Qd2 Ng6 Bg5 Be7 Bxe7",
      "comments": {
        "6": "Střelec míří na f2.",
        "7": "Vyvíjíš jezdce.",
        "8": "Jezdec jde přes e7 na g6, odkud napadne e5.",
        "9": "Střelec kryje pěšce e5.",
        "11": "Dáma kryje střelce f4 a chystá dlouhou rošádu.",
        "12": "Jezdec napadá tvého střelce i pěšce e5.",
        "13": "Střelec uhne na g5 a napadá černou dámu.",
        "14": "Černý se brání svým střelcem.",
        "15": "Vyměníš střelce. Dál dlouhá rošáda a hlídej pěšce e5."
      }
    },
    {
      "id": "v-nc3-d5-bf4-bd6",
      "type": "vetev",
      "name": "Větev: 1… e6, 3… Sd6",
      "moves": "d4 e6 Nc3 d5 Bf4 Bd6 e3 Bxf4 exf4 Nf6 Nb5 c6 Nc3 O-O Nf3",
      "comments": {
        "6": "Černý hned nabízí výměnu střelců. Tvůj střelec f4 zatím není krytý.",
        "7": "Kryješ ho pěšcem e3.",
        "9": "Bereš pěšcem. Pěšec f4 hlídá pole e5.",
        "11": "Jezdec skočí na b5 a tlačí na c7 a a7; černý ho vyžene pěšcem c6.",
        "12": "Pěšec c6 jezdce vyhání.",
        "13": "Jezdec se vrátí na c3, kde tlačí na d5.",
        "15": "Vyvíjíš jezdce. Dál Sd3, rošáda a skok jezdcem na e5."
      }
    },
    {
      "id": "v-nc3-d5-bf4-c5",
      "type": "vetev",
      "name": "Větev: 1… e6, 3… c5",
      "moves": "d4 e6 Nc3 d5 Bf4 c5 e3 Nc6 Nb5 Qa5+ c3 e5 dxe5 c4 Qxd5",
      "comments": {
        "6": "Černý útočí na d4 pěšcem c5.",
        "7": "Kryješ d4 pěšcem e3.",
        "9": "Skok na b5! Pole c7 je prázdné a hrozí Jc7+: šach a útok na věž a8.",
        "10": "Šach! Dáma zároveň napadá jezdce b5.",
        "11": "Zakryješ šach pěšcem. Jezdce b5 kryje střelec f1.",
        "12": "Černý obětuje pěšce: napadá tvého střelce f4.",
        "13": "Bereš pěšce.",
        "14": "Chyba: pěšec d5 po dxe5 nic nekryje a černý ho nechal viset.",
        "15": "Dáma bere d5. Máš dva pěšce navíc."
      }
    },
    {
      "id": "v-nc3-d5-bf4-bb4",
      "type": "vetev",
      "name": "Větev: 1… e6, 3… Sb4",
      "moves": "d4 e6 Nc3 d5 Bf4 Bb4 e3 Bxc3+ bxc3 Nf6 Nf3 O-O Bd3 Nc6 O-O",
      "comments": {
        "6": "Střelec váže tvého jezdce c3: za ním stojí tvůj král.",
        "7": "Pěšec e3 kryje d4.",
        "8": "Černý mění střelce za jezdce se šachem.",
        "9": "Bereš pěšcem b2. Pěšec c3 kryje d4 a máš dva střelce.",
        "11": "Vyvíjíš jezdce.",
        "13": "Vyvíjíš střelce.",
        "15": "Rošáda. Král je v bezpečí."
      }
    },
    {
      "id": "past-jc7",
      "type": "past",
      "name": "Past: 6… Je4 a skok na c7",
      "moves": "d4 d5 Nc3 Nc6 Bf4 Nf6 Nb5 e5 Bxe5 Nxe5 dxe5 Ne4 Qxd5 Qxd5 Nxc7+",
      "comments": {
        "7": "Skok na b5: hrozí Jxc7+ (šach a útok na věž a8).",
        "8": "Černý obětuje pěšce e5 a napadá tvého střelce.",
        "9": "Bereš pěšce.",
        "11": "Bereš jezdce zpátky. Tvůj pěšec e5 napadá jezdce f6.",
        "12": "Chyba! Jezdec skočí dopředu, ale pěšce d5 teď kryje jen dáma.",
        "13": "Dáma bere d5. Napadá nekrytého jezdce e4 a nabízí výměnu dam.",
        "14": "Černý vymění dámy. Jenže jeho dáma teď stojí na d5, kam dosáhne tvůj jezdec.",
        "15": "Jxc7+! Šach a zároveň útok na dámu d5 i věž a8 (vidlička). Král uhne a ty vezmeš dámu. Máš o tři pěšce víc."
      }
    },
    {
      "id": "v-nc3-nc6-bf4-bf5",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 3… Sf5",
      "moves": "d4 d5 Nc3 Nc6 Bf4 Bf5 e3 e6 Nb5 Bd6 Nxd6+ cxd6 Nf3 Nf6 Bd3",
      "comments": {
        "6": "Černý vyvede střelce na f5.",
        "7": "Pěšec e3 kryje d4.",
        "9": "Skok na b5: hrozí Jxc7+ se šachem a útokem na věž a8.",
        "10": "Střelec d6 kryje c7.",
        "11": "Vyměníš jezdce za střelce se šachem.",
        "12": "Černý bere pěšcem. Teď má dva pěšce na sloupci d (zdvojené pěšce).",
        "13": "Vyvíjíš jezdce.",
        "15": "Střelec nabízí výměnu. Dál rošáda."
      }
    },
    {
      "id": "v-dxe5-nc6-nf3-f6",
      "type": "vetev",
      "name": "Englund: 3… f6",
      "moves": "d4 e5 dxe5 Nc6 Nf3 f6 Bf4 fxe5 Nxe5 Nxe5 Bxe5 d6 Bg3 Nf6 Nc3",
      "comments": {
        "6": "Černý napadá pěšce e5 i pěšcem f6.",
        "7": "Střelec kryje e5.",
        "8": "Černý bere.",
        "9": "Bereš jezdcem.",
        "11": "Bereš zpátky. Máš pěšce navíc.",
        "12": "Pěšec d6 napadá střelce.",
        "13": "Střelec ustoupí na g3.",
        "15": "Vyvíjíš jezdce. Dál e3, Sd3 a rošáda."
      }
    },
    {
      "id": "v-nc3-c6-bf4-nf6",
      "type": "vetev",
      "name": "Větev: 2… c6, 3… Jf6",
      "moves": "d4 d5 Nc3 c6 Bf4 Nf6 e3",
      "comments": {
        "7": "Pozice je stejná jako ve větvi 3… c6, jen jiným pořadím tahů."
      }
    },
    {
      "id": "v-nc3-nf6-bf4-bf5-e3-e6-nb5-bd6",
      "type": "vetev",
      "name": "Větev: 3… Sf5, 5… Sd6",
      "moves": "d4 d5 Nc3 Nf6 Bf4 Bf5 e3 e6 Nb5 Bd6 Nxd6+ cxd6 Nf3 O-O Bd3",
      "comments": {
        "9": "Skok na b5: hrozí Jxc7+ se šachem a útokem na věž a8.",
        "10": "Střelec d6 kryje c7.",
        "11": "Vyměníš jezdce za střelce se šachem.",
        "12": "Černý bere pěšcem. Teď má dva pěšce na sloupci d (zdvojené pěšce).",
        "13": "Vyvíjíš jezdce.",
        "15": "Střelec nabízí výměnu. Dál rošáda."
      }
    },
    {
      "id": "v-nc3-nc6-bf4-e6",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 3… e6",
      "moves": "d4 d5 Nc3 Nc6 Bf4 e6 e3 Nf6 Nb5 Bd6 c3 Bxf4 exf4 a6 Na3",
      "comments": {
        "6": "Černý zavírá svého střelce c8 pěšcem e6.",
        "7": "Pěšec e3 kryje d4.",
        "9": "Skok na b5: hrozí Jxc7+ se šachem a útokem na věž a8.",
        "10": "Střelec d6 kryje c7.",
        "11": "Pěšec c3 kryje d4 a bere černému střelci pole b4.",
        "13": "Bereš pěšcem. Pěšec f4 hlídá pole e5.",
        "14": "Pěšec a6 vyhání jezdce.",
        "15": "Jezdec ustoupí na a3, odkud se může přes c2 vrátit do hry."
      }
    }
  ]
};
