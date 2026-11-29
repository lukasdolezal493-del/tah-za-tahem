export default {
  "id": "skotska",
  "title": "Skotská hra",
  "group": "bile",
  "color": "w",
  "intro": "Skotská hra vznikne po 1. e4 e5 2. Jf3 Jc6 3. d4. Hned ve 3. tahu otevřeš střed: černý bere exd4 a ty bereš zpět jezdcem. Tvoje figury dostanou volné cesty a černý nemá čas na složité plány. Je to tvůj dnešní nápad s d4 — jen ve správném pořadí: nejdřív jezdec, pak pěšec.",
  "plan": [
    "Po 4. Jxd4 stojí tvůj jezdec uprostřed. Hlídej ho — černý na něj útočí střelcem (Sc5) i dámou (Df6).",
    "Vyvíjej rychle: Se3, c3, Sc4 a rošáda. Dáma zůstává doma, dokud nejsou venku lehké figury.",
    "Pěšec e4 je tvoje opora ve středu — kryj ho (Jd2, Sd3, Ve1).",
    "Proti 4… Jf6 vyměň jezdce Jxc6 a pošli pěšce na e5: vyženeš černého jezdce a získáš prostor.",
    "Hlídej černého střelce na c5: nemá ochranu a mezi ním a tvým střelcem e3 stojí jen tvůj jezdec d4. Když jezdec vezme na c6, otevře střelci cestu a ten napadne c5."
  ],
  "slot": "bile-e5",
  "option": "skotska",
  "fallback": [
    "Když černý nehraje 2… Jc6 (třeba 2… d6 nebo 2… Jf6), přesto hraj d4 a vyvíjej Jc3, Sc4, rošádu.",
    "Když po 3. d4 nebere exd4, vezmi ty dxe5 nebo kryj d4 tahem c3 — střed je tvůj.",
    "Hlídej jezdce na d4: kryj ho Se3 nebo c3 dřív, než na něj zaútočí dvě figury."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 4… Sc5",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 O-O O-O d6 Nxc6 Nxc6 Bxc5",
      "comments": {
        "5": "Tah d4 je srdce skotské: útočíš na pěšce e5 a otevíráš střed.",
        "7": "Bereš zpět jezdcem. Stojí krásně uprostřed, ale černý na něj bude útočit.",
        "8": "Černý napadá jezdce d4 střelcem.",
        "9": "Kryješ jezdce a zároveň vyvíjíš střelce — dva úkoly jedním tahem.",
        "10": "Dáma napadá jezdce podruhé. Teď na něj útočí dvě figury.",
        "11": "Pěšec c3 kryje jezdce potřetí. Teď drží pevně.",
        "13": "Střelec míří na f7 — nejslabší pole vedle černého krále.",
        "15": "Rošáda: král v bezpečí, věž v akci. Dál vyvíjej jezdce b1 přes d2 a zvaž f4.",
        "16": "Černý kryje střelce c5 pěšcem a otevírá cestu svému střelci c8.",
        "17": "Vyměníš jezdce — tím uhne z cesty a tvůj střelec e3 napadá c5.",
        "19": "Vyměníš střelce. Po dxc5 má černý dva pěšce na sloupci c (zdvojené pěšce — slabina). Dál f4 a Jd2, máš víc prostoru."
      }
    },
    {
      "id": "jf6",
      "type": "odbocka",
      "name": "Odbočka: 4… Jf6",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4",
      "comments": {
        "8": "Černý útočí jezdcem na tvého pěšce e4.",
        "9": "Vyměníš jezdce — černému se zdvojí pěšci na sloupci c.",
        "11": "Pěšec vyhání jezdce f6 a ty získáváš prostor.",
        "12": "Dáma napadá tvého pěšce e5.",
        "13": "Kryješ ho dámou.",
        "15": "Vyženeš jezdce ze středu. Pak b3, Sb2 a Jc3 — máš víc prostoru."
      }
    },
    {
      "id": "dh4",
      "type": "odbocka",
      "name": "Odbočka: 4… Dh4 (výpad dámou)",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5",
      "comments": {
        "8": "Dáma napadá pěšce e4. Vypadá to nebezpečně, ale je to předčasný výpad.",
        "9": "Kryješ e4 a vyvíjíš.",
        "11": "Vyvíjíš střelce a chystáš rošádu. Pěšce e4 klidně obětuješ.",
        "12": "Černý bere pěšce, ale jeho dáma je daleko od domova.",
        "13": "Jezdec míří na c7 — hrozí vidlička na krále a věž. Za pěšce máš velký náskok ve vývoji."
      }
    },
    {
      "id": "past-jf6",
      "type": "past",
      "name": "Past: nekrytý střelec c5",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Nf6 Nxc6 bxc6 Bxc5",
      "summary": "Nejčastější chyba černého ve skotské: střelec c5 nemá ochranu a před tvým střelcem e3 ho zakrývá jen tvůj jezdec d4.",
      "comments": {
        "10": "Chyba! Černý přehlédl, že jeho střelec c5 nemá ochranu. Od tvého střelce e3 ho dělí jen tvůj jezdec d4.",
        "11": "Jezdec bere na c6 a zároveň uhne z cesty — tvůj střelec e3 teď napadá c5. Tomu se říká odtažený útok.",
        "13": "A bereš střelce. Máš figuru navíc."
      }
    },
    {
      "id": "past-d6",
      "type": "past",
      "name": "Past: pasivní 3… d6",
      "moves": "e4 e5 Nf3 Nc6 d4 d6 dxe5 dxe5 Qxd8+ Kxd8",
      "summary": "Černý hraje pasivně, ty vyměníš dámy a černý přijde o rošádu.",
      "comments": {
        "6": "Pasivní tah. Lepší bylo exd4.",
        "7": "Bereš pěšce.",
        "9": "Výměna dam se šachem. Kdyby černý bral jezdcem (Jxd8), vezmeš pěšce e5 — proto bere králem.",
        "10": "Černý král už nemůže dělat rošádu. Výhoda je malá, ale trvalá."
      }
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 4… Jxd4",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4 Be7 O-O-O",
      "comments": {
        "9": "Bereš dámou. Proč ne jinak? Dáma stojí uprostřed silně a černý ji nemá čím rychle vyhnat — jeho jezdec c6 už je pryč.",
        "11": "Vyvíjíš jezdce a kryješ pěšce e4.",
        "13": "Střelec ven a míří na pěšce d6.",
        "15": "Dlouhá rošáda (na stranu dámy): král v bezpečí a věž hned stojí na sloupci d proti pěšci d6."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 2… d6",
      "moves": "e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 O-O Qd2 c5 Ndb5",
      "comments": {
        "5": "Černý hraje pasivně — d6 zavírá jeho střelce f8. Ty i tak hraješ d4 a bereš si střed, stejně jako ve skotské.",
        "7": "Bereš zpět jezdcem: jezdec uprostřed a volné cesty pro tvé figury.",
        "9": "Vyvíjíš jezdce a kryješ pěšce e4.",
        "13": "Dáma vedle střelce — připravuješ dlouhou rošádu.",
        "15": "Pěšec c5 vyhnal jezdce, ale ten neustoupí dozadu — skočí na b5. Na pěšce d6 teď míří jezdec, střelec f4 i dáma po sloupci d a černý ho těžko udrží."
      }
    },
    {
      "id": "vetev-3",
      "type": "vetev",
      "name": "Větev: 2… Jf6",
      "moves": "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5 c3 Ng4 d4",
      "comments": {
        "5": "Bereš pěšce e5 — nikdo ho nekryje. Pozor: černý jezdec f6 napadá tvého pěšce e4, nehraj dál automaticky.",
        "7": "Černý ti pěšce nechal schválně (Staffordův gambit) a láká tě do pastí. Nejjednodušší je vyměnit jezdce.",
        "9": "Klidně a pevně: d3 kryje pěšce e4. Proti tomuhle gambitu nespěchej — černý čeká, že zapomeneš na pole f2.",
        "11": "Střelec e2 hlídá pole g4, kam chce skočit černý jezdec (a za ním dáma na h4).",
        "15": "Pěšec d4 napadá střelce c5 a zavře mu cestu na f2. Jezdce g4 neber hned — kryje ho pěšec h5 a otevřel by se sloupec h pro černou věž."
      }
    },
    {
      "id": "vetev-4",
      "type": "vetev",
      "name": "Větev: 6… Jd5",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Nd5 c4 Nb6 Nc3",
      "comments": {
        "13": "Stejně jako proti 6… De7: pěšcem c4 vyženeš jezdce ze středu.",
        "15": "Vyvíjíš jezdce. Plán: Sd3, rošáda a f4 — pěšec e5 je tvůj prostor, drž ho."
      }
    },
    {
      "id": "vetev-5",
      "type": "vetev",
      "name": "Větev: 4… Df6",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qf6 Nb3 Bb4+ c3 Ba5 Nxa5 Nxa5 Bd3",
      "comments": {
        "9": "Dáma napadá jezdce d4 a pohodlně ho krýt nejde, tak ustoupíš na b3 — tam je v bezpečí.",
        "11": "Zakryješ šach pěšcem a zároveň napadáš střelce b4.",
        "13": "Vezmeš střelce. Ty teď máš oba střelce, černý jen jednoho — to je v otevřené pozici výhoda.",
        "15": "Vyvíjíš a kryješ e4. Pak rošáda a f4."
      }
    }
  ]
};
