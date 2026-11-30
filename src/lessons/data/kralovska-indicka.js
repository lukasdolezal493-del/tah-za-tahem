export default {
  "id": "kralovska-indicka",
  "title": "Královská indická",
  "group": "cerne-d4",
  "color": "b",
  "intro": "Královská indická: Jf6, g6, střelec na g7, rošáda a d6. Necháš bílého postavit velký střed a pak na něj zaútočíš pěšcem e5 (nebo c5). Stavba funguje skoro proti všemu. Jen když bílý hraje c4 a e3 bez e4 a nemá střelce na f4, zabereš si střed sám pěšcem d5.",
  "plan": [
    "Jf6, g6, Sg7, rošáda, d6 — pořád stejná stavba.",
    "Pak útok na střed: e5 (po Jbd7 nebo Jc6), proti Sämischovi (f3) c5.",
    "Když bílý zavře střed tahem d5, hraj na královském křídle: jezdec uvolní cestu pěšci f a přijde f5.",
    "Když bílý hraje c4 a e3 bez e4 (a střelec není na f4), zaber si střed sám pěšcem d5. Se střelcem na f4 zůstaň u d6 a e5."
  ],
  "slot": "cerne-d4",
  "option": "kid",
  "fallback": [
    "Jf6, g6, střelec na g7, rošáda a d6 — stavba, kterou postavíš skoro proti všemu.",
    "Pak útoč na střed: e5 (nejčastěji po Jbd7 nebo Jc6) nebo c5.",
    "Když bílý zavře střed (d5), hraj f5 a útoč na krále.",
    "Když bílý dá velkou rošádu, pošli na jeho krále pěšce: c6, b5, b4."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 d5 a5 O-O Nbd7 Bg5 h6 Bh4 g5",
      "comments": {
        "2": "Jezdec na f6 hlídá pole e4 a d5.",
        "4": "g6 udělá místo pro střelce na g7.",
        "6": "Střelec na g7 je srdce královské indické. Dlouhá úhlopříčka vede přes střed až na b2.",
        "7": "Bílý staví velký střed: pěšci c4, d4 a e4. Nech ho — později na střed zaútočíš.",
        "8": "d6 hlídá pole e5: když tam bílý pěšec půjde vyhnat tvého jezdce, vezmeš ho. Zároveň d6 chystá tvůj tah e5.",
        "10": "Rošáda — král je za pěšci a střelcem g7 v bezpečí.",
        "12": "Hlavní tah: e5 napadá pěšce d4. Bílý musí rozhodnout, jestli bere, nebo zavře střed.",
        "13": "Bílý zavřel střed. Teď se hraje na křídlech: bílý na dámském, ty na královském (f5).",
        "14": "a5 hlídá pole b4 — bílý nemůže jen tak postoupit pěšcem b4.",
        "16": "Jezdec míří přes d7 na c5. Odtud tlačí na pěšce e4.",
        "17": "Střelec g5 váže jezdce f6 k dámě d8.",
        "18": "h6 se ptá střelce: ustoupí, nebo se vymění?",
        "20": "g5 vyžene střelce na g3 a vazba skončí. Plán: jezdec na c5 a pak f5. Pěšci před králem jsou ale dál, tak na krále dávej pozor."
      }
    },
    {
      "id": "v-bf4",
      "type": "odbocka",
      "name": "Odbočka: londýnský systém 2. Sf4",
      "moves": "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Bd3 d6 c3 Nbd7 Nbd2 e5 dxe5 dxe5",
      "comments": {
        "3": "Londýnský systém. Nevadí — stavíš pořád to samé: g6, Sg7, rošáda, d6.",
        "6": "Střelec na g7.",
        "8": "Rošáda — král v bezpečí.",
        "10": "d6 chystá e5.",
        "12": "Jezdec na d7 kryje pole e5. Další tah je e5.",
        "14": "e5! Pěšec napadá střelce f4 i pěšce d4.",
        "16": "Bereš zpět pěšcem. Pěšec e5 zase napadá střelce f4 a bílý s ním musí něco udělat. Máš svůj kus středu."
      }
    },
    {
      "id": "v-nf3",
      "type": "odbocka",
      "name": "Odbočka: 2. Jf3",
      "moves": "d4 Nf6 Nf3 g6 Bf4 Bg7 e3 O-O",
      "comments": {
        "3": "Bílý hraje Jf3. Ty klidně dál g6 a Sg7.",
        "5": "Londýnský systém, jen jiným pořadím tahů.",
        "8": "Rošáda. Pozice je stejná jako v odbočce londýnský systém 2. Sf4, jen jiným pořadím tahů. Dál d6, Jbd7 a e5."
      }
    },
    {
      "id": "v-e3",
      "type": "odbocka",
      "name": "Odbočka: klidný systém 2. e3",
      "moves": "d4 Nf6 e3 g6 Nf3 Bg7 Bd3 O-O O-O d6 Nbd2 Nbd7 Re1 e5 dxe5 Nxe5",
      "comments": {
        "3": "Bílý hraje klidně e3. Ty stavíš svoje: g6, Sg7, rošáda.",
        "8": "Rošáda — král v bezpečí.",
        "10": "d6 chystá e5.",
        "12": "Jezdec na d7 kryje pole e5.",
        "13": "Věž na e1 chystá e4.",
        "14": "e5 — útok na střed, než ho bílý postaví.",
        "16": "Bereš jezdcem. Jezdec e5 stojí uprostřed, kryje ho pěšec d6 a napadá jezdce f3 i střelce d3."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-nf3",
      "type": "vetev",
      "name": "Větev: 4. Jf3",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O e4 d6 Be2 e5",
      "comments": {
        "7": "Bílý hraje Jf3 dřív než e4. Ty klidně rošáda.",
        "12": "Pozice je stejná jako v hlavní linii po e5, jen jiným pořadím tahů."
      }
    },
    {
      "id": "v-c4-g6-nf3",
      "type": "vetev",
      "name": "Větev: 3. Jf3",
      "moves": "d4 Nf6 c4 g6 Nf3 Bg7 Nc3 O-O",
      "comments": {
        "5": "Jiné pořadí tahů, plán stejný: Sg7 a rošáda.",
        "8": "Pozice je stejná jako ve větvi 4. Jf3, jen jiným pořadím tahů. Ta dál vede do hlavní linie."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-bg5",
      "type": "odbocka",
      "name": "Odbočka: 4. Sg5",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 Bg5 d6 Nf3 Bf5 e3 Ne4 Nxe4 Bxe4 Bd3 Bxd3",
      "comments": {
        "7": "Střelec g5 míří na jezdce f6.",
        "8": "d6 otevírá cestu střelci c8.",
        "10": "Střelec vyjde na f5 a hlídá pole e4 — tam za chvíli skočí jezdec.",
        "12": "Jezdec e4 napadá střelce g5 i jezdce c3.",
        "14": "Bereš zpět střelcem.",
        "16": "Vyměníš střelce. Máš pohodlnou hru: rošáda, pak c5 nebo e5."
      }
    },
    {
      "id": "v-c4-g6-e3",
      "type": "odbocka",
      "name": "Odbočka: 3. e3 (hraješ d5)",
      "moves": "d4 Nf6 c4 g6 e3 Bg7 Nf3 O-O Nc3 d5 Be2 c5 O-O Nc6 cxd5 Nxd5",
      "comments": {
        "5": "Bílý hraje e3 — velký střed s pěšcem e4 nestaví.",
        "8": "Rošáda — král v bezpečí.",
        "10": "Bílý nepostavil velký střed, tak si střed zabereš sám pěšcem d5. Na čekání na e4 tu není důvod.",
        "12": "c5 napadá pěšce d4.",
        "14": "Jezdec c6 přidá tlak na d4.",
        "16": "Bereš zpět jezdcem. Na d4 teď tlačí pěšec c5, jezdec c6 i střelec g7."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-e3",
      "type": "vetev",
      "name": "Větev: 4. e3",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 e3 O-O Nf3 d5",
      "comments": {
        "7": "Bílý hraje e3, velký střed nestaví.",
        "10": "Pozice je stejná jako v odbočce 3. e3, jen jiným pořadím tahů. Střed si zabíráš sám pěšcem d5."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-e4-d6-f4",
      "type": "odbocka",
      "name": "Odbočka: čtyřpěšcový útok 5. f4",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 e5 fxe5 dxe5 d5 Nbd7",
      "comments": {
        "9": "Čtyřpěšcový útok: bílý má ve středu čtyři pěšce. Vypadá to hrozivě, ale pěšci vpředu se dají napadat.",
        "10": "Klidně rošáda.",
        "12": "e5! Napadáš pěšce d4 i f4.",
        "14": "Bereš zpět pěšcem a teď napadáš pěšce d4.",
        "15": "Bílý zavře střed.",
        "16": "Jezdec míří na c5 a bude tlačit na pěšce e4. Toho už žádný bílý pěšec nekryje."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-bf4",
      "type": "vetev",
      "name": "Větev: 4. Sf4",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 Bf4 O-O e3 d6 Nf3 Nbd7 Bd3 e5 dxe5 dxe5",
      "comments": {
        "7": "Střelec na f4 jako v londýnském systému. Plán stejný: rošáda, d6, Jbd7, e5.",
        "12": "Jezdec na d7 kryje pole e5.",
        "14": "e5 napadá střelce f4 i pěšce d4.",
        "16": "Bereš zpět pěšcem. Pěšec e5 zase napadá střelce f4."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-e4-d6-nf3-o-o-bd3",
      "type": "vetev",
      "name": "Větev: 6. Sd3",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Bd3 e5 d5 Nbd7 O-O Kh8",
      "comments": {
        "11": "Bílý dává střelce na d3 místo e2. Plán se nemění.",
        "12": "e5 napadá pěšce d4.",
        "13": "Bílý zavře střed.",
        "14": "Jezdec míří na c5, odkud by napadal střelce d3 i pěšce e4.",
        "16": "Král uhne do rohu předem. Připravuješ f5 a hru na královském křídle."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-e4-d6-bd3",
      "type": "vetev",
      "name": "Větev: 5. Sd3 a Je2",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Bd3 O-O Nge2 e5 d5 Nbd7 O-O Nh5",
      "comments": {
        "11": "Jezdec jde na e2, ne na f3 — bílý si nechává volného pěšce f.",
        "12": "e5 napadá pěšce d4.",
        "13": "Bílý zavře střed.",
        "16": "Jezdec jde na h5 a uvolní cestu pěšci f — přijde f5. Z h5 navíc hlídá pole f4."
      }
    },
    {
      "id": "v-c4-g6-nc3-bg7-e4-d6-f3",
      "type": "odbocka",
      "name": "Odbočka: Sämisch 5. f3",
      "moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 Re8 Qd2 e6",
      "comments": {
        "9": "Sämischův útok: pěšec f3 pevně kryje e4. Bílý často chystá Se3, Dd2 a útok na tvého krále.",
        "10": "Rošáda — král v bezpečí.",
        "12": "Tady hraj c5 místo e5: hned napadáš pěšce d4, dřív než bílý dokončí vývin.",
        "13": "Bílý zavře střed d5.",
        "14": "Věž jde na e8 a chystá e6.",
        "16": "e6 napadá pěšce d5. Střed se otevře a věž e8 bude tlačit po sloupci e."
      }
    },
    {
      "id": "v-nc3",
      "type": "odbocka",
      "name": "Odbočka: 2. Jc3",
      "moves": "d4 Nf6 Nc3 d6 e4 g6 Nf3 Bg7 Bc4 O-O O-O Nc6 d5 Ne5 Nxe5 dxe5",
      "comments": {
        "4": "Proti Jc3 hraj nejdřív d6. Pěšec hlídá pole e5, takže bílý tvého jezdce snadno nevyžene.",
        "6": "Teď g6 a Sg7 — stavba královské indické.",
        "9": "Střelec c4 míří na f7.",
        "10": "Rošáda — f7 teď kryje i král.",
        "12": "Jezdec c6 chystá e5.",
        "13": "d5 napadá jezdce c6.",
        "14": "Jezdec skočí na e5 a napadá nekrytého střelce c4 i jezdce f3.",
        "16": "Bereš zpět pěšcem d6. Máš pevného pěšce na e5 a pohodlnou hru."
      }
    },
    {
      "id": "v-bf4-g6-nf3",
      "type": "vetev",
      "name": "Větev: 2. Sf4 a 3. Jf3",
      "moves": "d4 Nf6 Bf4 g6 Nf3 Bg7",
      "comments": {
        "6": "Pozice je stejná jako v odbočce 2. Jf3, jen jiným pořadím tahů. Dál rošáda, d6 a e5."
      }
    },
    {
      "id": "v-bf4-g6-nc3",
      "type": "vetev",
      "name": "Větev: 2. Sf4, 3. Jc3 a velká rošáda",
      "moves": "d4 Nf6 Bf4 g6 Nc3 Bg7 e4 O-O Qd2 d6 O-O-O c6 Bh6 b5 Bxg7 Kxg7",
      "comments": {
        "5": "Bílý chce útočit: Jc3, e4, Dd2 a velká rošáda.",
        "8": "Rošáda — král v bezpečí.",
        "9": "Dáma d2 se střelcem f4 chystají Sh6 — výměnu tvého střelce g7.",
        "11": "Bílý dal velkou rošádu: král je na c1. Tvůj plán je jasný — pěšci na jeho krále.",
        "12": "c6 chystá b5.",
        "13": "Sh6: bílý nabízí výměnu tvého důležitého střelce.",
        "14": "b5! Pěšci jdou na krále bílého. Další je b4, který vyžene jezdce c3.",
        "16": "Bereš zpět králem. Dál b4 a útok na dámském křídle."
      }
    },
    {
      "id": "v-nf3-g6-e3",
      "type": "vetev",
      "name": "Větev: 2. Jf3 a 3. e3",
      "moves": "d4 Nf6 Nf3 g6 e3 Bg7",
      "comments": {
        "6": "Pozice je stejná jako v odbočce klidný systém 2. e3, jen jiným pořadím tahů."
      }
    },
    {
      "id": "v-nc3-d6-bf4",
      "type": "vetev",
      "name": "Větev: 2. Jc3 a 3. Sf4",
      "moves": "d4 Nf6 Nc3 d6 Bf4 g6 e4 Bg7 Qd2 O-O O-O-O c6",
      "comments": {
        "6": "g6 a Sg7 — stavba královské indické.",
        "12": "Pozice je stejná jako ve větvi 2. Sf4, 3. Jc3 a velká rošáda, jen jiným pořadím tahů. Plán: b5 a útok na krále bílého."
      }
    },
    {
      "id": "v-nf3-g6-c4",
      "type": "vetev",
      "name": "Větev: 2. Jf3 a 3. c4",
      "moves": "d4 Nf6 Nf3 g6 c4 Bg7",
      "comments": {
        "6": "Pozice je stejná jako ve větvi 3. Jf3, jen jiným pořadím tahů. Po Jc3 a rošádě jsi v hlavní linii."
      }
    },
    {
      "id": "v-nf3-g6-nc3",
      "type": "vetev",
      "name": "Větev: 2. Jf3 a 3. Jc3",
      "moves": "d4 Nf6 Nf3 g6 Nc3 Bg7 e4 O-O e5 Ne8 Bc4 d6 O-O Nc6 exd6 Nxd6",
      "comments": {
        "8": "Rošáda. Pozor: d6 ještě nemáš, takže bílý může pěšcem e5 napadnout jezdce f6.",
        "9": "e5 napadá jezdce f6.",
        "10": "Jezdec ustoupí na e8 — přes d6 se vrátí do hry.",
        "11": "Střelec c4 míří na f7. Ten ale kryje věž f8 i král.",
        "12": "d6 napadá pěšce e5.",
        "14": "Jezdec c6 přidá tlak na e5 i d4.",
        "16": "Bereš zpět jezdcem. Jezdec d6 je zpátky ve hře a napadá nekrytého střelce c4."
      }
    }
  ]
};
