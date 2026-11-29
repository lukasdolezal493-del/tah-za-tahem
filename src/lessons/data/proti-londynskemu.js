export default {
  "id": "proti-londynskemu",
  "title": "Proti londýnskému systému",
  "group": "cerne-d4",
  "color": "b",
  "intro": "Londýnský systém: bílý zahraje d4, Sf4, e3, c3 a postaví si pevnou stavbu. Je oblíbený na všech úrovních. Ty proti němu tlačíš na střed a na pěšce b2.",
  "plan": [
    "1… d5, Jf6 a brzy c5 — útočíš na d4.",
    "Jc6 a e6, střelec na d6 proti bílému střelci f4.",
    "Dáma na b6 napadá b2 — bílý často nemá pohodlnou obranu.",
    "Rošáda, pak … Ve8 a … e5 pro otevření hry."
  ],
  "slot": "cerne-d4",
  "option": "d5",
  "fallback": [
    "Proti klidnému rozestavění bílého (e3, Jf3, Sd3) hraj c5 a Jc6 — tlak na d4.",
    "Střelce dej na d6 proti bílému střelci f4; výměna ti nevadí.",
    "Dámou na b6 napadej b2, když ho bílý nekryje."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie",
      "moves": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 g6 Ne5 a5 O-O a4",
      "comments": {
        "3": "Londýnský systém.",
        "6": "Útok na d4.",
        "8": "Další tlak na d4.",
        "10": "Otevřeš střelce f8.",
        "12": "Střelec proti střelci f4.",
        "14": "Rošáda. Dál … b6 a … Sb7 nebo … Ve8 a … e5.",
        "16": "Malý tah g6 zavře bílému střelci d3 cestu na h7.",
        "18": "Pěšci jdou na dámské křídlo: a5 a a4 zabere prostor.",
        "20": "Pěšec a4 bere bílému pole b3. Plán: tlak na dámském křídle (a3, Db6)."
      }
    },
    {
      "id": "db6",
      "type": "odbocka",
      "name": "Odbočka: tlak na b2",
      "moves": "d4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4",
      "comments": {
        "10": "Dáma napadá b2.",
        "11": "Bílý nabízí výměnu dam.",
        "12": "c4 vyhání dámu a zabírá prostor."
      }
    },
    {
      "id": "past-sd3",
      "type": "past",
      "name": "Past: 6. Sd3? c4!",
      "moves": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nf3 Qb6 Bd3 c4 Bc2 Qxb2",
      "summary": "Bílý vyvede střelce na d3 a dovolí … c4: střelec musí ustoupit a pěšec b2 zůstane bez ochrany.",
      "comments": {
        "10": "Dáma napadá b2.",
        "11": "Chyba — po … c4 bude střelec muset ustoupit a b2 zůstane bez ochrany.",
        "12": "Pěšec vyhání střelce.",
        "14": "Bereš pěšce b2 a hrozíš vzít věž a1."
      }
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 3. Jf3",
      "moves": "d4 d5 Bf4 Nf6 Nf3 c5 e3 Nc6 c3 Qb6 Qc2 Nh5 Bg3 Nxg3 hxg3 g6",
      "comments": {
        "6": "Proti londýnskému útočíš na d4 dřív, než ho bílý zajistí.",
        "8": "Druhá figura míří na d4.",
        "10": "Dáma tlačí na b2 i d4 — střelec c1 odešel na f4, takže b2 nekryje.",
        "12": "Jezdec jde po střelci f4 — chceš ho vyměnit, je to bílá nejlepší figura.",
        "14": "Bereš střelce. Po hxg3 míří na pěšce h7 věž h1 i dáma c2 a kryje ho jen věž h8 — proto hned g6.",
        "16": "g6 zavře dámě c2 cestu na h7. Dál Sg7 — máš dva střelce."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 3. e3",
      "moves": "d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Be7 Nbd2 O-O O-O Nc6 Qe2 Nd7",
      "comments": {
        "6": "Bílý si zavřel střelce c1 (e3) — nemusíš se ničeho bát. Vyvíjej.",
        "8": "Útočíš na d4 — tvůj hlavní plán proti těmto systémům.",
        "10": "Vyvíjíš střelce a chystáš rošádu.",
        "12": "Rošáda — král v bezpečí.",
        "14": "Druhá figura míří na d4.",
        "16": "Bílý chystá e4. Jezdec uhne z f6 předem, aby ho pěšec e5 nevyhnal s tempem."
      }
    },
    {
      "id": "vetev-3",
      "type": "vetev",
      "name": "Větev: 4. Jf3",
      "moves": "d4 d5 Bf4 Nf6 e3 c5 Nf3 Nc6 c3 Qb6 Qc2 Nh5 Bg3 Nxg3 hxg3 g6",
      "comments": {
        "8": "Druhá figura míří na d4.",
        "10": "Dáma tlačí na b2 i d4 — střelec c1 odešel na f4, takže b2 nekryje.",
        "12": "Jezdec jde po střelci f4 — chceš ho vyměnit, je to bílá nejlepší figura.",
        "14": "Bereš střelce. Po hxg3 míří na pěšce h7 věž h1 i dáma c2 a kryje ho jen věž h8 — proto hned g6.",
        "16": "g6 zavře dámě c2 cestu na h7. Dál Sg7 — máš dva střelce."
      }
    },
    {
      "id": "vetev-4",
      "type": "vetev",
      "name": "Větev: 3. Jc3",
      "moves": "d4 d5 Nf3 Nf6 Nc3 e6 Bg5 Be7 e3 O-O Bd3 c5 dxc5 Nbd7 b4 b6",
      "comments": {
        "6": "Bílý staví jezdce před pěšce c. Hraj pevně e6 a vyvíjej.",
        "8": "Střelec g5 přišpendlil jezdce f6 k dámě. Střelec e7 se postaví mezi ně a vazba zmizí.",
        "10": "Rošáda — král v bezpečí.",
        "12": "Útočíš na d4 — tvůj hlavní plán.",
        "14": "Pěšce vezmeš zpět jezdcem: jezdec d7 napadá c5.",
        "16": "Bílý drží pěšce tahem b4, tak ho rozbiješ: b6 napadá c5."
      }
    },
    {
      "id": "vetev-5",
      "type": "vetev",
      "name": "Větev: 3. c4",
      "moves": "d4 d5 Nf3 Nf6 c4 e6 Nc3 Be7 Bg5 h6 Bh4 Nbd7 e3 O-O Bd3 dxc4",
      "comments": {
        "6": "Bílý hraje dámský gambit — ty jako vždy e6, pěšec d5 drží.",
        "8": "Je to stejná pozice jako v lekci Odmítnutý dámský gambit. Střelec e7 se vyvine a chystá rošádu.",
        "10": "Ptáš se střelce g5: ustoupí, nebo se vymění?",
        "12": "Vyvíjíš jezdce.",
        "14": "Rošáda — král v bezpečí.",
        "16": "Bereš na c4 až teď, když bílý vyvinul střelce na d3 — musí táhnout podruhé a ty získáš čas na c5."
      }
    }
  ]
};
