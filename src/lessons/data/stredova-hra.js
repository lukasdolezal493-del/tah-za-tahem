export default {
  "id": "stredova-hra",
  "title": "Středová hra",
  "group": "bile",
  "color": "w",
  "intro": "Středová hra vznikne po 1. e4 e5 2. d4 exd4 3. Dxd4. Je to tvoje nejčastější zahájení za bílé. Dáma jde do hry hned, a proto s ní musíš zacházet chytře: po 3… Jc6 uhni na e3, vyveď jezdce a střelce a udělej dlouhou rošádu. Pak máš rychlý vývoj a útok na černého krále.",
  "plan": [
    "Po 3… Jc6 hraj 4. De3. Dáma tam stojí bezpečněji a hlídá pěšce e4. Na d5 ji nedávej: černý ji vyžene tahy Jf6 a d5 a získá náskok.",
    "Vyvíjej Jc3 a Sd2, pak dlouhá rošáda (O-O-O): král je v bezpečí a věž hned stojí na sloupci d.",
    "Střelce f1 dej na c4 nebo d3, jezdce g1 na f3.",
    "Hlídej pěšce e4: útočí na něj jezdec f6 a věž e8. Když padne, odpověz Df4 s útokem na f7.",
    "Když černý nebere na d4 (2… Jc6 nebo 2… d6), postup d5 a podepři ho pěšcem c4."
  ],
  "slot": "bile-e5",
  "option": "stredova",
  "fallback": [
    "Když černý zahraje něco jiného, drž plán: Jc3, Sd2, dlouhá rošáda.",
    "Když dámu napadne další figura, uhni na bezpečné pole (e3, g3), ne tam, kde ji hned vyžene pěšec nebo jezdec.",
    "Kryj pěšce e4 a míř na f7: tam vede tvůj útok."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 4. De3 Jf6",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Bc4 Bxc3 Bxc3 Nxe4 Qf4",
      "comments": {
        "3": "Tah d4 hned ve 2. tahu: útočíš na pěšce e5 a otevíráš střed. Tomu se říká středová hra.",
        "4": "Černý bere. To dělá většina soupeřů.",
        "5": "Bereš zpátky dámou. Dáma stojí uprostřed silně, ale je na ráně.",
        "6": "Jezdec napadá dámu. Musíš s ní uhnout.",
        "7": "Dáma uhne na e3. Tam stojí bezpečněji než na d4 a dál hlídá pěšce e4. Když ji napadne střelec z c5, uhni na g3. Na d5 ji nedávej: černý ji vyžene tahy Jf6 a d5 a získá náskok ve vývoji.",
        "8": "Černý vyvíjí jezdce a útočí na pěšce e4.",
        "9": "Kryješ pěšce e4 jezdcem a zároveň vyvíjíš.",
        "10": "Střelec váže jezdce c3: za jezdcem stojí tvůj král, takže jezdec teď nesmí odejít.",
        "11": "Střelec d2 kryje jezdce c3. Navíc uvolníš místo pro dlouhou rošádu.",
        "13": "Dlouhá rošáda (na stranu dámy): král je v bezpečí a věž hned stojí na sloupci d. To je typický plán středové hry.",
        "14": "Věž míří na pěšce e4. Teď ho napadají dvě figury: jezdec f6 a věž e8.",
        "15": "Střelec na c4 míří na f7, slabé pole vedle černého krále.",
        "16": "Černý vymění střelce za jezdce, aby pěšec e4 přišel o obránce.",
        "17": "Bereš zpátky střelcem. Pěšce e4 teď kryje už jen dáma, ale napadají ho dvě figury (jezdec f6 a věž e8). Černý si ho vezme.",
        "18": "Černý bere pěšce jezdcem, to je správně. Kdyby bral věží (Vxe4), byla by to chyba, viz Past: 9… Vxe4.",
        "19": "Dáma napadá jezdce e4 a zároveň míří na f7. Když černý kryje jezdce (Ve7), přijde Sxf7+ Vxf7 Dxe4: pěšce máš zpátky a hra je vyrovnaná."
      }
    },
    {
      "id": "jc6",
      "type": "odbocka",
      "name": "Odbočka: 2… Jc6",
      "moves": "e4 e5 d4 Nc6 d5 Nce7 Nf3 d6 c4 Nf6 Nc3 Bg4 Be3 Ng6 Qb3",
      "comments": {
        "4": "Černý nebere a napadá pěšce d4 jezdcem.",
        "5": "Postoupíš pěšcem a vyženeš jezdce. Získáš prostor uprostřed.",
        "6": "Jezdec ustoupí.",
        "7": "Vyvíjíš jezdce a napadáš pěšce e5.",
        "9": "Pěšec c4 podpírá pěšce d5. Tvoji pěšci drží střed.",
        "11": "Další figura ve hře.",
        "12": "Střelec váže jezdce f3: za ním stojí tvoje dáma.",
        "13": "Vyvíjíš střelce a chystáš rošádu.",
        "15": "Dáma napadá pěšce b7, který nikdo nekryje (střelec c8 už odešel na g4)."
      }
    },
    {
      "id": "d6",
      "type": "odbocka",
      "name": "Odbočka: 2… d6",
      "moves": "e4 e5 d4 d6 d5 Nf6 Bd3 Be7 c4 O-O Nc3 c6 Nf3 cxd5 cxd5",
      "comments": {
        "4": "Černý kryje pěšce e5 pěšcem d6.",
        "5": "Postup d5: zabíráš prostor, černé figury se budou tísnit.",
        "6": "Jezdec napadá pěšce e4.",
        "7": "Kryješ e4 střelcem.",
        "9": "Pěšec c4 podpírá pěšce d5.",
        "11": "Vyvíjíš jezdce, ten taky hlídá e4 a d5.",
        "13": "Další figura ve hře, příště rošáda.",
        "15": "Bereš zpátky pěšcem. Máš pevný střed. Dál rošáda a věž na e1."
      }
    },
    {
      "id": "past-ve4",
      "type": "past",
      "name": "Past: 9… Vxe4",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Bc4 Bxc3 Bxc3 Rxe4 Bxf6",
      "comments": {
        "18": "Chyba! Věž bere pěšce a napadá tvoji dámu. Vypadá to silně, ale černý přehlédl tvoji odpověď.",
        "19": "Bereš jezdce f6. Teď je napadená tvoje dáma, ale i černá dáma (střelcem z f6) a černá věž (dámou). Když černý vezme dámu Vxe3, vezmeš jeho dámu Sxd8. Když bere Dxf6, vezmeš věž Dxe4. Nejlepší je ustoupit dámou na e8, ale i tak má černý o jezdce míň."
      }
    },
    {
      "id": "past-jd4",
      "type": "past",
      "name": "Past: 3… Jd4",
      "moves": "e4 e5 d4 Nc6 d5 Nd4 c3 Nb5 Bxb5 c6 Bc4 cxd5 Qxd5 Nf6 Qxf7#",
      "comments": {
        "6": "Jezdec skočí na d4. Vypadá aktivně, ale nemá kam ustoupit.",
        "7": "Pěšec c3 jezdce vyhání.",
        "8": "Jezdec uteče na b5, ale tam ho bere tvůj střelec.",
        "9": "Bereš jezdce. Máš figuru navíc.",
        "10": "Černý napadá střelce pěšcem.",
        "11": "Střelec uhne na c4 a míří na f7.",
        "13": "Bereš dámou. Teď hrozí Dxf7 mat: dáma i střelec míří na f7.",
        "14": "Chyba: jezdec napadá dámu, ale f7 nekryje.",
        "15": "Mat! Dámu na f7 kryje střelec c4 a černý král nemá kam utéct."
      }
    },
    {
      "id": "v-d4-d6-d5-c6",
      "type": "vetev",
      "name": "Větev: 2… d6, 3… c6",
      "moves": "e4 e5 d4 d6 d5 c6 c4 cxd5 cxd5 Nf6 Nf3 Nxe4 Qa4+ Bd7 Qxe4",
      "comments": {
        "6": "Černý útočí na tvého pěšce d5.",
        "7": "Podepřeš ho pěšcem c4.",
        "9": "Bereš zpátky pěšcem.",
        "10": "Jezdec napadá pěšce e4.",
        "11": "Vyvíjíš jezdce.",
        "12": "Chyba! Jezdec bere pěšce, ale na e4 ho nic nekryje.",
        "13": "Šach dámou a zároveň napadáš jezdce e4: dvojitý útok.",
        "15": "Vezmeš jezdce. Máš figuru navíc."
      }
    },
    {
      "id": "v-d4-nc6-d5-nce7-nf3-ng6",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 4… Jg6",
      "moves": "e4 e5 d4 Nc6 d5 Nce7 Nf3 Ng6 Nc3 Nf6 h4 Bb4 h5 Nf4 Nxe5",
      "comments": {
        "8": "Jezdec jde na g6, odkud kryje e5.",
        "9": "Vyvíjíš jezdce.",
        "11": "Pěšec h4 hrozí h5 a vyhnat jezdce g6.",
        "12": "Chyba: černý hrozbu přehlédl.",
        "13": "Jezdec musí z g6 pryč.",
        "15": "Bereš pěšce e5, jezdec g6 už ho nekryje. Máš pěšce navíc a lepší hru."
      }
    },
    {
      "id": "v-d4-exd4-qxd4-nc6-qe3-b6",
      "type": "vetev",
      "name": "Větev: 4… b6",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 b6 Nc3 Bc5 Qg3 Qf6 Nd5 Qe5 Qxe5+",
      "comments": {
        "8": "Černý chystá střelce na b7.",
        "9": "Vyvíjíš jezdce a kryješ e4.",
        "10": "Střelec napadá tvoji dámu.",
        "11": "Dáma uhne na g3 a napadá pěšce g7.",
        "12": "Chyba: dáma kryje g7, ale stojí na ráně.",
        "13": "Jezdec napadá dámu a míří na c7, kde by napadl krále i věž (vidlička).",
        "14": "Dáma uhne a nabízí výměnu dam.",
        "15": "Vyměníš dámy se šachem. Po Jxe5 přijde Jxc7+: vidlička na krále a věž a vezmeš věž a8. Jezdce na a8 černý možná později chytí, ale i tak získáš věž za jezdce a pěšce navíc."
      }
    },
    {
      "id": "v-d4-exd4-qxd4-nc6-qe3-d6",
      "type": "vetev",
      "name": "Větev: 4… d6",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 d6 Nc3 Nf6 Bd2 Be7 O-O-O O-O Nf3",
      "comments": {
        "8": "Černý kryje pole e5 a otevírá cestu střelci c8.",
        "9": "Plán se nemění: jezdec kryje e4.",
        "11": "Střelec na d2 a pak dlouhá rošáda.",
        "13": "Dlouhá rošáda: král v bezpečí, věž na sloupci d.",
        "15": "Jezdec f3 dokončí vývoj. Pak střelce na c4 nebo d3 a věž na e1."
      }
    },
    {
      "id": "v-d4-exd4-qxd4-nc6-qe3-bb4",
      "type": "vetev",
      "name": "Větev: 4… Sb4+",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Bb4+ Bd2 Bxd2+ Qxd2 Nf6 Nc3 O-O O-O-O",
      "comments": {
        "8": "Šach střelcem.",
        "9": "Zakryješ se střelcem a nabízíš výměnu.",
        "11": "Bereš zpátky dámou.",
        "13": "Vyvíjíš jezdce.",
        "15": "Dlouhá rošáda. Dál jezdce na f3, střelce na c4 nebo d3."
      }
    },
    {
      "id": "v-d4-exd4-qxd4-nc6-qe3-nf6-nc3-b6",
      "type": "vetev",
      "name": "Větev: 5… b6",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 b6 Bd2 Bc5 Qg3 O-O O-O-O",
      "comments": {
        "10": "Černý chystá střelce na b7.",
        "11": "Plán jako v hlavní linii: Sd2 a dlouhá rošáda.",
        "12": "Střelec napadá dámu.",
        "13": "Dáma uhne na g3 a tlačí na pěšce g7.",
        "15": "Dlouhá rošáda. Dál střelce na d3 nebo c4 a útok na krále."
      }
    },
    {
      "id": "v-d4-exd4-qxd4-nc6-qe3-nf6-nc3-d6",
      "type": "vetev",
      "name": "Větev: 5… d6",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 d6 Bd2",
      "comments": {
        "10": "Černý kryje e5 a otevírá střelce c8.",
        "11": "Sd2 a dlouhá rošáda, stejně jako ve větvi 4… d6."
      }
    }
  ]
};
