export default {
  "id": "proti-stredove-hre",
  "title": "Proti středové hře: 2. d4",
  "group": "cerne-e4",
  "color": "b",
  "intro": "Středová hra (2. d4): bílý hned otevírá střed. Bereš exd4 a když bílý bere dámou, vyháníš ji jezdcem — získáš tempo. Tohle hraješ teď sám za bílé, takže uvidíš, proč doporučuju skotskou.",
  "plan": [
    "2… exd4 a po 3. Dxd4 hned Jc6 — útok na dámu.",
    "Pak Jf6, Sb4 (vazba jezdce c3) a rošáda.",
    "Bílá dáma bývá na e3 — věž na e8 tlačí na e4 i na dámu.",
    "Když bílý nebere dámou (3. c3 — dánský gambit), vrať pěšce úderem d5."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 4. De3",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8",
      "comments": {
        "4": "Bereš.",
        "6": "Jezdec napadá dámu — tempo.",
        "8": "Vyvíjíš a útočíš na e4.",
        "10": "Vazba jezdce c3 — jezdec už pěšce e4 nebrání, kryje ho jen dáma.",
        "12": "Rošáda.",
        "14": "Věž tlačí na pěšce e4 a na bílou dámu za ním."
      }
    },
    {
      "id": "da4",
      "type": "odbocka",
      "name": "Odbočka: 4. Da4",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qa4 Nf6 Nc3 Bb4 Bd2 O-O"
    },
    {
      "id": "dansky",
      "type": "odbocka",
      "name": "Odbočka: dánský gambit 3. c3",
      "moves": "e4 e5 d4 exd4 c3 d5 exd5 Qxd5 cxd4 Nc6 Nf3 Bg4",
      "comments": {
        "5": "Dánský gambit — bílý nabízí dalšího pěšce.",
        "6": "Nebereš, vracíš úderem do středu.",
        "12": "Vazba jezdce f3 a tlak na d4."
      }
    },
    {
      "id": "past-e5",
      "type": "past",
      "name": "Past: 5. e5? Jg4!",
      "moves": "e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 e5 Ng4 Qe4 Ngxe5 f4 d5",
      "summary": "Bílý pošle pěšce na e5 příliš brzy a ty ho vyhraješ.",
      "comments": {
        "9": "Chyba — pěšec e5 bude slabý.",
        "10": "Jezdec napadá dámu i pěšce e5.",
        "12": "Bereš pěšce.",
        "14": "Úder d5 vyžene dámu a máš pěšce navíc."
      }
    }
  ]
};
