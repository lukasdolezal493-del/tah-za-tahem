export default {
  "id": "strelcova-hra",
  "title": "Střelcová hra",
  "group": "bile",
  "color": "w",
  "intro": "Střelcová hra začíná 1. e4 e5 2. Sc4. Střelec hned míří na f7, nejslabší pole vedle černého krále. Ty pak hraješ pevně a pořád stejně: d3, Jf3, c3, rošáda, Jbd2, h3. Nemusíš se učit spoustu variant. Stačí jeden plán, který funguje skoro proti všemu, a pár pastí, do kterých soupeři tvé úrovně často padají.",
  "plan": [
    "Po 2. Sc4 hraj 3. d3: pěšec kryje e4 a otevírá cestu střelci c1.",
    "Vyvíjej Jf3, c3 a rošádu. Pěšec c3 chystá d4 a střelec může ustoupit přes b3 až na c2.",
    "Když černý postaví střelce na g4 (vazba jezdce f3), zeptej se pěšcem h3.",
    "Jezdce b1 vyveď přes d2 na f1 a g3, věž dej na e1.",
    "Miř na f7: když černý zapomene na obranu (Jg4, exd3), tvoje figury tam udeří jako první."
  ],
  "slot": "bile-e5",
  "option": "strelcova",
  "fallback": [
    "Když černý zahraje něco jiného, drž plán: d3, Jf3, c3, rošáda.",
    "Když černý napadne střelce c4 pěšcem b5, ustup na b3. Na d5 většinou ber exd5.",
    "Na f7 útoč, až když jsou venku jezdci a soupeř nechá f7 bez obrany."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 2… Jf6 3. d3 Sc5",
      "moves": "e4 e5 Bc4 Nf6 d3 Bc5 Nf3 d6 c3 O-O O-O Bg4 h3 Bh5 Nbd2 Nc6 a4 a6 Re1",
      "comments": {
        "3": "Střelec hned na c4: míří na f7, nejslabší pole vedle černého krále. Tomu se říká střelcová hra.",
        "4": "Nejčastější odpověď. Jezdec napadá pěšce e4.",
        "5": "Pěšec d3 kryje e4 a otevírá cestu střelci c1. Je to pevný, klidný plán: nejdřív bezpečně vyvinout, pak útočit.",
        "6": "Černý vyvíjí střelce a taky míří na f2.",
        "7": "Jezdec na f3 napadá pěšce e5 a chrání tvého krále.",
        "8": "Černý kryje e5 pěšcem d6.",
        "9": "Pěšec c3 připravuje d4: později můžeš zabrat střed. Navíc může střelec c4 ustoupit přes b3 až na c2.",
        "11": "Rošáda: král v bezpečí, věž míří do středu.",
        "12": "Střelec váže jezdce f3: za jezdcem stojí tvoje dáma.",
        "13": "Pěšec h3 se ptá: vyměníš, nebo ustoupíš? Když střelec ustoupí na h5, vazba zůstane, ale později ji přeruší tvůj jezdec z g3.",
        "14": "Střelec ustoupí a vazbu drží dál.",
        "15": "Jezdec přes d2 jde dál na f1 a g3: tam vyžene střelce h5 a kryje krále.",
        "17": "Pěšec a4 hlídá b5. Černý teď nemůže zahnat tvého střelce pěšcem b5, aniž by ztratil pěšce.",
        "19": "Věž na e1 kryje pěšce e4 a chystá Jf1 a Jg3. Plán střelcové hry: všechno vyvinout, pak d4 nebo útok jezdci."
      }
    },
    {
      "id": "jc6",
      "type": "odbocka",
      "name": "Odbočka: 2… Jc6",
      "moves": "e4 e5 Bc4 Nc6 d3 Nf6 Nf3 Bc5 c3 O-O O-O d6 h3 Be6 Bxe6",
      "comments": {
        "4": "Jezdec kryje e5 a chystá Jf6.",
        "5": "Stejný plán jako vždy: d3, Jf3, c3, rošáda.",
        "7": "Jezdec f3 napadá e5.",
        "9": "Pěšec c3 chystá d4 a bere jezdci c6 pole d4.",
        "11": "Rošáda.",
        "13": "Pěšec h3: černý teď nemůže dát střelce na g4 a vázat tvého jezdce.",
        "14": "Černý nabízí výměnu střelců.",
        "15": "Vyměníš. Po fxe6 má černý dva pěšce na sloupci e (zdvojené pěšce). Dál Jbd2 a Ve1."
      }
    },
    {
      "id": "sc5",
      "type": "odbocka",
      "name": "Odbočka: 2… Sc5",
      "moves": "e4 e5 Bc4 Bc5 d3 Nf6 Nf3 d6 c3",
      "comments": {
        "4": "Černý vyvíjí střelce na c5. Míří na f2 stejně jako ty na f7.",
        "5": "Pěšec d3 kryje e4.",
        "7": "Vyvíjíš jezdce.",
        "9": "Pěšec c3 a pozice je stejná jako v hlavní linii, jen přišla jiným pořadím tahů. Pokračuj podle ní."
      }
    },
    {
      "id": "d5",
      "type": "odbocka",
      "name": "Odbočka: 3… d5",
      "moves": "e4 e5 Bc4 Nf6 d3 d5 exd5 Nxd5 Nf3 Nc6 O-O Bg4 Re1 Bd6 Bxd5",
      "comments": {
        "6": "Černý hned útočí ve středu pěšcem d5.",
        "7": "Bereš. Po výměně bude černý jezdec uprostřed na ráně.",
        "8": "Jezdec bere zpátky.",
        "9": "Vyvíjíš jezdce a napadáš pěšce e5.",
        "11": "Rošáda.",
        "12": "Střelec váže jezdce f3 k dámě.",
        "13": "Věž na e1 napadá pěšce e5.",
        "14": "Chyba! Střelec kryje e5, ale zavřel černé dámě cestu na d5. Jezdec d5 teď nemá obranu.",
        "15": "Bereš jezdce zadarmo. Máš figuru navíc."
      }
    },
    {
      "id": "past-jg4",
      "type": "past",
      "name": "Past: 4… Jg4",
      "moves": "e4 e5 Bc4 Nf6 d3 Bc5 Nf3 Ng4 Bxf7+ Kxf7 Ng5+ Ke8 Qxg4 d5 Qg3",
      "comments": {
        "8": "Jezdec skáče na g4 a útočí na f2 spolu se střelcem c5. Vypadá to nebezpečně, ale jezdec stojí bez obrany.",
        "9": "Šach na f7! Bereš pěšce a vytáhneš krále ven.",
        "10": "Král bere střelce.",
        "11": "Šach jezdcem. Zároveň uvolníš cestu dámě na g4.",
        "12": "Král ustoupí.",
        "13": "Dáma bere jezdce g4. Figuru máš zpátky, k tomu pěšce navíc a černý král už nemůže udělat rošádu.",
        "14": "Pěšec d5 uvolní cestu střelci c8 a ten teď napadá tvoji dámu.",
        "15": "Dáma uhne na g3 a napadá pěšce e5. Máš lepší pozici a černý král stojí na ráně."
      }
    },
    {
      "id": "past-exd3",
      "type": "past",
      "name": "Past: 6… exd3",
      "moves": "e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 dxe4 Ng5 exd3 Nxf7",
      "comments": {
        "6": "Černý chystá d5 a útok na tvého střelce.",
        "7": "Vyvíjíš jezdce.",
        "8": "Pěšec d5 napadá střelce c4.",
        "9": "Střelec uhne na b3 a dál míří na f7.",
        "10": "Černý bere pěšce e4.",
        "11": "Jezdec skáče na g5. Spolu se střelcem b3 útočí na f7.",
        "12": "Chyba! Černý bere dalšího pěšce a přehlédl útok na f7.",
        "13": "Jezdec bere na f7 a napadá dámu i věž h8. Tomu se říká vidlička. Černý zachrání dámu a ty vezmeš věž."
      }
    },
    {
      "id": "v-bc4-d6-d3-h6",
      "type": "vetev",
      "name": "Větev: 2… d6, 3… h6",
      "moves": "e4 e5 Bc4 d6 d3 h6 Bb3 Nf6 Nf3 Be7 c3 O-O O-O Nc6 Nbd2",
      "comments": {
        "6": "Pěšec h6 hlídá g5.",
        "7": "Střelec uhne na b3 předem, aby ho černý nemohl napadnout pěšcem d5 nebo b5.",
        "9": "Vyvíjíš jezdce.",
        "11": "Pěšec c3 chystá d4.",
        "13": "Rošáda.",
        "15": "Jezdec přes d2 na f1 a g3."
      }
    },
    {
      "id": "v-bc4-d6-d3-nc6",
      "type": "vetev",
      "name": "Větev: 2… d6, 3… Jc6",
      "moves": "e4 e5 Bc4 d6 d3 Nc6 c3",
      "comments": {
        "6": "Černý vyvíjí jezdce.",
        "7": "Pěšec c3. Pozice je stejná jako ve větvi 3… d6 po 2… Jc6."
      }
    },
    {
      "id": "v-bc4-d6-d3-nf6",
      "type": "vetev",
      "name": "Větev: 2… d6, 3… Jf6",
      "moves": "e4 e5 Bc4 d6 d3 Nf6 Nf3 Be7 c3 O-O O-O c6 Nbd2 b5 Bb3",
      "comments": {
        "6": "Černý vyvíjí jezdce a napadá e4.",
        "7": "Jezdec f3, plán se nemění.",
        "9": "Pěšec c3 chystá d4.",
        "11": "Rošáda.",
        "12": "Černý chystá b5 a útok na tvého střelce.",
        "13": "Jezdec přes d2 na f1 a g3.",
        "14": "Pěšec b5 napadá střelce.",
        "15": "Střelec ustoupí na b3 a dál míří na f7."
      }
    },
    {
      "id": "v-bc4-d6-d3-be6",
      "type": "vetev",
      "name": "Větev: 2… d6, 3… Se6",
      "moves": "e4 e5 Bc4 d6 d3 Be6 Nf3 Bxc4 dxc4 Nc6 O-O Nf6 Re1 Be7 h3",
      "comments": {
        "6": "Černý staví střelce proti tvému.",
        "7": "Vyvíjíš jezdce a výměnu necháš na černém.",
        "8": "Černý vymění střelce.",
        "9": "Bereš pěšcem. Sloupec d bude pro tvoji dámu a věž polootevřený.",
        "11": "Rošáda.",
        "13": "Věž na e1 kryje pěšce e4.",
        "15": "Pěšec h3 hlídá g4."
      }
    },
    {
      "id": "v-bc4-nc6-d3-d6",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 3… d6",
      "moves": "e4 e5 Bc4 Nc6 d3 d6 c3 Nf6 Nf3 Bg4 O-O Be7 Nbd2 O-O h3",
      "comments": {
        "6": "Černý kryje e5 pěšcem.",
        "7": "Pěšec c3 hned, jezdec f3 příští tah.",
        "9": "Vyvíjíš jezdce.",
        "10": "Střelec váže jezdce f3.",
        "11": "Rošáda.",
        "13": "Jezdec přes d2.",
        "15": "Pěšec h3 se ptá střelce g4."
      }
    },
    {
      "id": "v-bc4-nc6-d3-h6",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 3… h6",
      "moves": "e4 e5 Bc4 Nc6 d3 h6 Nf3 Nf6 c3",
      "comments": {
        "6": "Pěšec h6 hlídá g5.",
        "7": "Vyvíjíš jezdce.",
        "9": "Pěšec c3 a dál podle plánu: rošáda, Jbd2, h3."
      }
    },
    {
      "id": "v-bc4-nc6-d3-bc5",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 3… Sc5",
      "moves": "e4 e5 Bc4 Nc6 d3 Bc5 Nf3 Nf6 c3",
      "comments": {
        "6": "Černý vyvíjí střelce.",
        "7": "Jezdec f3 napadá e5.",
        "9": "Pěšec c3 chystá d4. Plán jako v hlavní linii: rošáda, Jbd2, h3."
      }
    },
    {
      "id": "v-bc4-nc6-d3-nf6-nf3-d5",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 4… d5",
      "moves": "e4 e5 Bc4 Nc6 d3 Nf6 Nf3 d5 exd5 Nxd5 O-O",
      "comments": {
        "8": "Černý útočí ve středu pěšcem d5.",
        "9": "Bereš.",
        "10": "Jezdec bere zpátky.",
        "11": "Rošáda. Pak Ve1 a útok na pěšce e5."
      }
    },
    {
      "id": "v-bc4-nc6-d3-nf6-nf3-h6",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 4… h6",
      "moves": "e4 e5 Bc4 Nc6 d3 Nf6 Nf3 h6 c3",
      "comments": {
        "8": "Pěšec h6 hlídá g5.",
        "9": "Pěšec c3 a dál podle plánu."
      }
    },
    {
      "id": "v-bc4-nc6-d3-nf6-nf3-bc5-c3-d6",
      "type": "vetev",
      "name": "Větev: 2… Jc6, 5… d6",
      "moves": "e4 e5 Bc4 Nc6 d3 Nf6 Nf3 Bc5 c3 d6 O-O Bg4 Nbd2 O-O h3",
      "comments": {
        "10": "Černý kryje e5 pěšcem.",
        "11": "Rošáda.",
        "12": "Střelec váže jezdce f3.",
        "13": "Jezdec přes d2.",
        "15": "Pěšec h3 se ptá střelce g4."
      }
    },
    {
      "id": "v-bc4-nf6-d3-c6",
      "type": "vetev",
      "name": "Větev: 2… Jf6, 3… c6",
      "moves": "e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 dxe4 Ng5 Be6 Bxe6 fxe6 Nxe4",
      "comments": {
        "12": "Střelec e6 zavře diagonálu b3–f7 a tím kryje f7. Pěšce e4 dál hlídá jezdec f6.",
        "13": "Vyměníš střelce.",
        "14": "Černý bere pěšcem f7.",
        "15": "Jezdec bere pěšce e4. Materiál je zase stejný a černý má na e6 a e5 dva pěšce za sebou na jednom sloupci (zdvojené pěšce), to je slabina."
      }
    },
    {
      "id": "v-bc4-nf6-d3-h6",
      "type": "vetev",
      "name": "Větev: 2… Jf6, 3… h6",
      "moves": "e4 e5 Bc4 Nf6 d3 h6 Nf3 Nc6 c3 Bc5 O-O O-O Nbd2 d6 h3",
      "comments": {
        "6": "Pěšec h6 hlídá g5, aby tam nemohl tvůj jezdec.",
        "7": "Vyvíjíš jezdce.",
        "9": "Pěšec c3 chystá d4.",
        "11": "Rošáda.",
        "13": "Jezdec přes d2 na f1 a g3.",
        "15": "Pěšec h3 hlídá g4. Pak Ve1 a Jf1."
      }
    },
    {
      "id": "v-bc4-nf6-d3-nc6",
      "type": "vetev",
      "name": "Větev: 2… Jf6, 3… Jc6",
      "moves": "e4 e5 Bc4 Nf6 d3 Nc6 Nf3",
      "comments": {
        "6": "Černý vyvíjí druhého jezdce.",
        "7": "Jezdec f3. Pozice je stejná jako v odbočce 2… Jc6, jen přišla jiným pořadím tahů."
      }
    },
    {
      "id": "v-bc4-nf6-d3-bc5-nf3-nc6",
      "type": "vetev",
      "name": "Větev: 2… Jf6, 4… Jc6",
      "moves": "e4 e5 Bc4 Nf6 d3 Bc5 Nf3 Nc6 c3",
      "comments": {
        "8": "Černý vyvíjí druhého jezdce.",
        "9": "Pěšec c3 a dál podle plánu: rošáda, Jbd2, h3."
      }
    },
    {
      "id": "v-bc4-nf6-d3-bc5-nf3-o-o",
      "type": "vetev",
      "name": "Větev: 2… Jf6, 4… O-O",
      "moves": "e4 e5 Bc4 Nf6 d3 Bc5 Nf3 O-O O-O d6 c3 Bg4 h3",
      "comments": {
        "8": "Černý dělá rošádu hned.",
        "9": "Ty taky.",
        "11": "Pěšec c3 chystá d4.",
        "12": "Střelec váže jezdce f3.",
        "13": "Pěšec h3 se ptá střelce g4."
      }
    },
    {
      "id": "v-bc4-bc5-d3-d6",
      "type": "vetev",
      "name": "Větev: 2… Sc5, 3… d6",
      "moves": "e4 e5 Bc4 Bc5 d3 d6 Nf3 h6 c3 Nf6 O-O O-O Nbd2 Bg4 h3",
      "comments": {
        "6": "Černý kryje e5 pěšcem.",
        "7": "Vyvíjíš jezdce.",
        "8": "Černý hlídá g5.",
        "9": "Pěšec c3 chystá d4.",
        "11": "Rošáda.",
        "13": "Jezdec přes d2.",
        "14": "Střelec váže jezdce f3.",
        "15": "Pěšec h3 se ptá střelce g4."
      }
    },
    {
      "id": "v-bc4-bc5-d3-qf6",
      "type": "vetev",
      "name": "Větev: 2… Sc5, 3… Df6",
      "moves": "e4 e5 Bc4 Bc5 d3 Qf6 Nf3 h6 c3 d6 O-O Bg4 Nbd2 Ne7 h3",
      "comments": {
        "6": "Dáma na f6 hrozí Dxf2 mat: dáma i střelec c5 míří na f2.",
        "7": "Jezdec f3 hrozbu zastaví: zavře dámě cestu na f2.",
        "8": "Černý dává pěšce na h6, aby tvůj jezdec nemohl na g5.",
        "9": "Pěšec c3 chystá d4.",
        "11": "Rošáda.",
        "12": "Střelec váže jezdce f3.",
        "13": "Jezdec přes d2 jde na f1 a g3.",
        "15": "Pěšec h3 se ptá střelce g4. Pak d4 a útok ve středu."
      }
    },
    {
      "id": "v-bc4-bc5-d3-nc6",
      "type": "vetev",
      "name": "Větev: 2… Sc5, 3… Jc6",
      "moves": "e4 e5 Bc4 Bc5 d3 Nc6 Nf3",
      "comments": {
        "6": "Černý vyvíjí jezdce.",
        "7": "Jezdec f3. Pozice je stejná jako ve větvi 3… Sc5 po 2… Jc6."
      }
    }
  ]
};
