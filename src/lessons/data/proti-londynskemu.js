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
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie",
      "moves": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3",
      "comments": {
        "3": "Londýnský systém.",
        "6": "Útok na d4.",
        "8": "Další tlak na d4.",
        "10": "Otevřeš střelce f8.",
        "12": "Střelec proti střelci f4.",
        "14": "Rošáda. Dál … b6 a … Sb7 nebo … Ve8 a … e5."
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
    }
  ]
};
