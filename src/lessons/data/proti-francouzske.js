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
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 5… Db6 6. a3",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 Na5 Rb1",
      "comments": {
        "5": "Postupová varianta: pěšec e5 bere černému prostor.",
        "6": "Černý hned útočí na tvůj řetěz pěšců.",
        "7": "c3 drží pěšce d4.",
        "10": "Dáma napadá b2 a tlačí na d4.",
        "11": "a3 připraví b4 a zabere pole b4.",
        "12": "Černý zavírá dámské křídlo.",
        "13": "Jezdec napadá pěšce c4 a hlídá pole b3.",
        "15": "Věž kryje b2 a připravuje b4."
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
      "id": "past-milner-barry",
      "type": "past",
      "name": "Past: šach Sb5+ a ztracená dáma",
      "moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4 Bb5+",
      "summary": "Když černý bere pěšce d4 a pak ještě dámou, odkrytý šach Sb5+ vyhraje dámu.",
      "comments": {
        "11": "Střelec na d3. Pěšce d4 tím necháš jen s malou ochranou — je to léčka.",
        "14": "Chyba! Černý bere pěšce.",
        "15": "Měníš jezdce.",
        "16": "Dáma bere zpět a vypadá spokojeně…",
        "17": "Šach střelcem — a tvoje dáma d1 teď napadá černou dámu d4. Černý ji ztratí."
      }
    }
  ]
};
