export default {
  "id": "proti-francouzske",
  "title": "Proti francouzské: 3. e5",
  "group": "bile",
  "color": "w",
  "intro": "Francouzská obrana (1… e6 a 2… d5) je pevná, ale černému zůstane zavřený střelec c8. Postupovou variantou 3. e5 zabereš prostor a černému zmenšíš místo.",
  "plan": [
    "Pěšec e5 je tvůj klín do černé pozice — drž ho pěšcem d4 a ten pěšcem c3.",
    "Černý bude útočit na d4 (… c5, … Jc6, … Db6). Kryj ho pěšcem c3 a jezdcem f3; a3 připraví b4 a zabere místo na dámském křídle.",
    "Černý střelec c8 je zavřený za vlastními pěšci — to je tvoje výhoda.",
    "Ty útočíš na královském křídle, černý na dámském."
  ],
  "slot": "bile-e6",
  "option": "e5",
  "fallback": [
    "Když černý nehraje c5, nespěchej: Jf3, Sd3, rošáda a drž pěšce e5.",
    "Když napadá d4 víc figurami, než ho kryješ, přidej c3, Jf3 nebo Se3.",
    "Neber pěšcem dxc5, dokud tím nedáváš pryč oporu pro e5."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 5… Db6 6. a3",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 Na5 Rb1 Bd7 Be2 Ne7 h4",
      "comments": {
        "5": "Postupová varianta: pěšec e5 bere černému prostor.",
        "6": "Černý hned útočí na tvůj řetěz pěšců.",
        "7": "c3 drží pěšce d4.",
        "10": "Dáma napadá b2 a tlačí na d4.",
        "11": "a3 připraví b4 a zabere pole b4.",
        "12": "Černý zavírá dámské křídlo.",
        "13": "Jezdec napadá pěšce c4 a hlídá pole b3.",
        "15": "Věž kryje b2 a připravuje b4.",
        "17": "Klidný vývoj — střelec připraví rošádu. Černý zavřel dámské křídlo (c4), tvoje hra je na královském.",
        "19": "Zabíráš prostor na královském křídle (dál h5). Tady je tvoje hra, na dámském křídle je zavřeno."
      }
    },
    {
      "id": "sd7",
      "type": "odbocka",
      "name": "Odbočka: klidné 5… Sd7",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 O-O Ng6",
      "comments": {
        "11": "Klidný vývoj a rošáda.",
        "14": "Jezdec útočí na e5. Ten je pořád krytý pěšcem d4 a jezdcem f3 — hlídej, aby tam oba zůstali."
      }
    },
    {
      "id": "past-jxd4",
      "type": "past",
      "name": "Past: 7… Jxd4",
      "moves": "e4 e6 d4 d5 e5 c5 c3 cxd4 cxd4 Nc6 Nc3 Bb4 Bd3 Nxd4 Qg4 Ne7 Qxd4",
      "comments": {
        "12": "Střelec váže jezdce c3 k tvému králi.",
        "13": "Vyvíjíš střelce a chystáš rošádu. Pěšec d4 zdánlivě visí.",
        "14": "Chyba! Jezdec bere pěšce, ale nikdo ho nekryje: černou dámu zavírá vlastní pěšec d5.",
        "15": "Dáma napadá zároveň jezdce d4 i pěšce g7 — dvojitý útok. Obojí černý neuhájí.",
        "16": "Černý kryje g7 a chystá Jc6.",
        "17": "Bereš jezdce. Máš figuru za pěšce."
      }
    },
    {
      "id": "past-jxd5",
      "type": "past",
      "name": "Past: 6… Jxd5",
      "moves": "e4 e6 d4 c5 d5 exd5 exd5 d6 Nf3 Nf6 Bd3 Nxd5 Bb5+ Nc6 Qxd5",
      "comments": {
        "4": "Černý hraje c5 hned ve 2. tahu.",
        "5": "Postoupíš pěšcem d5 a zabereš prostor.",
        "7": "Bereš zpátky, pěšec d5 stojí uprostřed.",
        "11": "Vyvíjíš střelce. Tvoje dáma na d1 se dívá na d5 — střelec d3 jí zatím stojí v cestě.",
        "12": "Chyba! Jezdec bere pěšce d5 — vypadá to jako pěšec zadarmo, ale černý přehlédl odtažený útok.",
        "13": "Šach střelcem! Střelec uhne z cesty a dáma teď napadá jezdce d5. Černý musí řešit šach.",
        "15": "Bereš jezdce dámou. Máš figuru navíc."
      }
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 2… c5",
      "moves": "e4 e6 d4 c5 d5 exd5 exd5 d6 Nf3 Nf6 Bd3 Be7 c4 O-O h3",
      "comments": {
        "5": "Neber na c5 — postup d5 ti dá prostor a pěšec na d5 bude klín do černé pozice.",
        "7": "Bereš zpět pěšcem — silný pěšec na d5.",
        "11": "Vyvíjíš a chystáš rošádu.",
        "13": "Pěšec c4 kryje d5 — teď ho černý nevyžene.",
        "15": "Malý tah h3 vezme černým figurám pole g4. Pak rošáda."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 3… Jc6",
      "moves": "e4 e6 d4 d5 e5 Nc6 c3 f6 Nf3 fxe5 Nxe5 Nxe5 dxe5 Bc5 Qh5+",
      "comments": {
        "7": "Jezdec c6 tlačí na d4 — pěšec c3 ho kryje, jako v hlavní linii.",
        "9": "Černý útočí pěšcem f6 na e5. Jezdec f3 ho kryje.",
        "11": "Bereš zpět jezdcem.",
        "13": "Bereš pěšcem d4 — pěšec e5 zase stojí a černý pěšec e6 je slabý.",
        "15": "Šach! Černý buď oslabí pole kolem krále tahem g6, nebo uhne králem a přijde o rošádu. Pak dáma uhne a útočíš na pěšce e6."
      }
    },
    {
      "id": "vetev-3",
      "type": "vetev",
      "name": "Větev: 2… d6",
      "moves": "e4 e6 d4 d6 Nf3 h6 Bd3 a6 c4 b6 Nc3 Bb7 O-O Nd7 Bc2",
      "comments": {
        "5": "Černý hraje pasivně — nemusíš nic řešit. Vyvíjej figury a drž pěšce e4 a d4.",
        "7": "Střelec kryje e4.",
        "9": "Zabíráš další prostor: tři pěšci ve středu (c4, d4, e4).",
        "11": "Vyvíjíš jezdce.",
        "13": "Rošáda. Máš víc prostoru, dál Ve1 a d5.",
        "15": "Střelec ustoupí na c2: dál kryje e4 a může přejít na a4, kde přišpendlí jezdce d7 ke králi."
      }
    },
    {
      "id": "vetev-5",
      "type": "vetev",
      "name": "Větev: 4… cxd4",
      "moves": "e4 e6 d4 d5 e5 c5 c3 cxd4 cxd4 Nc6 Nc3 Bb4 Bd3 Nge7 a3",
      "comments": {
        "9": "Bereš zpět pěšcem c3 — pěšci d4 a e5 dál drží střed.",
        "11": "Jezdec tlačí na pěšce d5.",
        "13": "Střelec b4 přišpendlil jezdce c3 ke králi (vazba). Vyvíjíš a chystáš Jf3 (nebo Jge2) a rošádu.",
        "15": "Tahem a3 se ptáš střelce: vezmeš, nebo ustoupíš? Když vezme Sxc3+, bereš bxc3 a máš dva střelce."
      }
    },
    {
      "id": "vetev-6",
      "type": "vetev",
      "name": "Větev: 2… b6",
      "moves": "e4 e6 d4 b6 Bd3 Bb7 Qe2 Nf6 Nf3 Be7 e5 Nd5 c4 Nb4 Be4",
      "comments": {
        "5": "Černý chce střelcem z b7 tlačit na pěšce e4. Kryješ e4 střelcem a vyvíjíš.",
        "7": "Dáma kryje e4 podruhé.",
        "9": "Vyvíjíš jezdce.",
        "11": "Pěšec napadá jezdce f6 — ten nemá dobré pole.",
        "13": "Pěšec c4 vyhání jezdce i z d5.",
        "15": "Nabízíš výměnu střelců — černý střelec b7 je jeho nejlepší figura. Jezdec b4 je mimo hru, a3 ho vyžene."
      }
    },
    {
      "id": "vetev-7",
      "type": "vetev",
      "name": "Větev: 4… Db6",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Nc6 a3 cxd4 cxd4 Nge7 Nc3",
      "comments": {
        "9": "Dáma tlačí na d4 a b2. Jezdec f3 kryje d4.",
        "11": "Stejný nápad jako v hlavní linii: a3 a pak b4 — zabereš místo na dámském křídle.",
        "13": "Bereš pěšcem — střed drží.",
        "15": "Vyvíjíš jezdce a chystáš Ja4 s útokem na dámu b6. Hlídej pěšce d4: kryje ho jezdec f3, dál Se3."
      }
    },
    {
      "id": "vetev-8",
      "type": "vetev",
      "name": "Větev: 2… c6",
      "moves": "e4 e6 d4 c6 Nf3 d5 Nbd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 O-O",
      "comments": {
        "5": "Černý hraje pomalu c6 — normálně vyvíjej. Na d5 pak odpovíš Jbd2 a e5.",
        "7": "Jezdec kryje e4 a nechá pěšci c volnou cestu. Když přijde Sb4, odpovíš c3 a střelce vyženeš.",
        "9": "Pěšec vyžene jezdce f6 — vznikne známá pozice jako ve francouzské po e5.",
        "11": "Vyvíjíš střelce.",
        "13": "Kryješ d4 pěšcem — řetěz c3–d4–e5.",
        "15": "Rošáda. Dál Ve1 a útok na královském křídle."
      }
    },
    {
      "id": "vetev-9",
      "type": "vetev",
      "name": "Větev: 6… cxd4",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 cxd4 cxd4 Nge7 Nc3",
      "comments": {
        "13": "Bereš pěšcem c3 — pěšci d4 a e5 dál drží střed.",
        "15": "Vyvíjíš jezdce a chystáš Ja4 s útokem na dámu b6. Hlídej pěšce d4: kryje ho jezdec f3, dál Se3."
      }
    },
    {
      "id": "vetev-10",
      "type": "vetev",
      "name": "Větev: 5… cxd4",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 cxd4 cxd4 Bb4+ Nc3 Nge7 Bd3",
      "comments": {
        "11": "Bereš pěšcem c3, střed drží.",
        "13": "Zakryješ šach jezdcem. Pěšce d4 kryje jezdec f3 a dáma.",
        "15": "Vývoj, příště rošáda. Plán jako vždy: e5 drž, útoč na královském křídle."
      }
    },
    {
      "id": "vetev-11",
      "type": "vetev",
      "name": "Větev: 6… Jge7",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nge7 dxc5 Qxc5 b4",
      "comments": {
        "13": "Černý nevzal na d4 ani nehrál c4 — tak bereš ty. Dáma musí brát zpět a tvůj pěšec ji vyžene.",
        "15": "Pěšec b4 napadá dámu a zabírá prostor na dámském křídle — proto jsi hrál a3."
      }
    },
    {
      "id": "vetev-12",
      "type": "vetev",
      "name": "Větev: 5… Jge7",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Nge7 Na3 Nf5 Nc2 Qb6 g4",
      "comments": {
        "11": "Černý chce jezdcem z f5 tlačit na d4. Tvůj jezdec jde přes a3 na c2, kde d4 kryje.",
        "13": "Jezdec c2 kryje d4 i pole b4.",
        "15": "Pěšec g4 vyžene jezdce z f5 — d4 je zase v klidu."
      }
    },
    {
      "id": "vetev-13",
      "type": "vetev",
      "name": "Větev: 6. a3 Sd7",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Bd7 b4 cxd4 cxd4",
      "comments": {
        "13": "Pěšec b4 zabere prostor na dámském křídle — černý musí rozhodnout, co s napětím na c5.",
        "15": "Bereš zpět pěšcem. Pěšce d4 hlídej — útočí na něj jezdec c6 a dáma, kryj ho Se3 nebo Sb2."
      }
    },
    {
      "id": "vetev-14",
      "type": "vetev",
      "name": "Větev: 4… c4",
      "moves": "e4 e6 d4 d5 e5 c5 c3 c4 b3 b5 a4 Bd7 axb5 Bxb5 Nd2",
      "comments": {
        "9": "Černý zavřel dámské křídlo předčasně. Pěšcem b3 hned útočíš na c4 — chceš ten řetěz rozbít.",
        "11": "Druhý pěšec do útoku: a4 napadá pěšce b5, který drží c4.",
        "13": "Bereš b5. Černý ho vezme zpět střelcem, ale řetěz b5–c4 je rozbitý.",
        "15": "Jezdec napadá c4. Útočí na něj pěšec b3, jezdec i střelec f1, kryjí ho jen dva — pěšce vyhraješ."
      }
    }
  ]
};
