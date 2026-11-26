export default {
  "id": "proti-skotske",
  "title": "Proti skotské: 4… Sc5",
  "group": "cerne-e4",
  "color": "b",
  "intro": "Proti skotské hře (3. d4) bereš exd4 a po Jxd4 hraješ Sc5 — útočíš na jezdce ve středu.",
  "plan": [
    "3… exd4 a 4… Sc5 — střelec napadá jezdce d4.",
    "Dámou na f6 přidáš druhý útok na d4.",
    "Pak Jge7 (ne Jf6, tam stojí dáma), rošáda a Sb6.",
    "Pozor, když bílý zahraje Se3: tvůj střelec c5 nemá ochranu a před bílým střelcem ho zakrývá jen bílý jezdec d4. Kdybys hrál Jf6, po Jxc6 by bílý střelec vzal c5 — proto hraj Df6."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 5. Se3 Df6",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 O-O O-O Bb6",
      "comments": {
        "6": "Bereš.",
        "8": "Útok na jezdce d4.",
        "10": "Druhý útok na d4.",
        "12": "Jezdec na e7, protože na f6 stojí dáma.",
        "14": "Rošáda.",
        "16": "Střelec předem ustoupí na b6, kde je v bezpečí."
      }
    },
    {
      "id": "jxc6",
      "type": "odbocka",
      "name": "Odbočka: 5. Jxc6",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6 Qd2 dxc6 Nc3 Be6",
      "comments": {
        "10": "Mezitah! Hrozíš mat na f2 a jezdce vezmeš až potom.",
        "12": "Bereš pěšcem d — otevře se střelec c8.",
        "14": "Vyvíjíš a máš pohodlnou hru."
      }
    },
    {
      "id": "jb3",
      "type": "odbocka",
      "name": "Odbočka: 5. Jb3",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3 Nf6 Qe2 O-O",
      "comments": {
        "10": "Střelec ustoupí na b6.",
        "14": "Rošáda, pak … d6 nebo … Ve8."
      }
    },
    {
      "id": "past-jb5",
      "type": "past",
      "name": "Past: bílý zapomene na f2",
      "moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 Nb5 Bxe3 fxe3 Qh4+",
      "summary": "Bílý pustí jezdce na výlet a ty rozbiješ jeho krále.",
      "comments": {
        "11": "Chyba — bílý zapomněl na pole f2.",
        "12": "Měníš střelce, bílý musí brát pěšcem.",
        "14": "Šach — a dáma napadá e4. Bílému se rozpadá pozice."
      }
    }
  ]
};
