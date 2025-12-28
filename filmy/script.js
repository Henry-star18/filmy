// ===============================
// DATA – seznam filmů
// ===============================

const filmy = [
    { nazev: "Pelíšky", reziser: "Jan Hřebejk", rok: 1999, cena: 199, zanr_kod: "K" },
    { nazev: "Vratné lahve", reziser: "Jan Svěrák", rok: 2007, cena: 179, zanr_kod: "K" },
    { nazev: "Želary", reziser: "Ondřej Trojan", rok: 2003, cena: 219, zanr_kod: "D" },
    { nazev: "Šarlatán", reziser: "Agnieszka Holland", rok: 2020, cena: 249, zanr_kod: "D" },
    { nazev: "Osmy", reziser: "David Ondříček", rok: 2014, cena: 189, zanr_kod: "H" },
    { nazev: "Čertí brko", reziser: "Marek Najbrt", rok: 2018, cena: 159, zanr_kod: "K" }
  ];
  
  console.log("Všechny filmy:", filmy);
  
  // ===============================
  // SLOVNÍK ŽÁNRŮ
  // ===============================
  
  const zanry = {
    K: "Komedie",
    D: "Drama",
    H: "Historický"
  };
  
  console.log("Slovník žánrů:", zanry);
  
  // ===============================
  // SET – jedineční režiséři
  // ===============================
  
  const reziseri = new Set();
  
  for (let film of filmy) {
    reziseri.add(film.reziser);
  }
  
  console.log("Jedineční režiséři (Set):", reziseri);
  
  // ===============================
  // MAP – rychlé hledání filmu podle názvu
  // ===============================
  
  const filmMap = new Map();
  
  for (let film of filmy) {
    filmMap.set(film.nazev, film);
  }
  
  console.log("Map filmů:", filmMap);
  
  // ===============================
  // FILTRACE – filmy od roku 2010
  // ===============================
  
  const noveFilmy = [];
  
  for (let film of filmy) {
    if (film.rok >= 2010) {
      noveFilmy.push(film);
    }
  }
  
  console.log("Filmy od roku 2010:", noveFilmy);
  
  // ===============================
  // PŘEVOD – doplnění názvu žánru
  // ===============================
  
  const filmySeZanrem = [];
  
  for (let film of noveFilmy) {
    filmySeZanrem.push({
      nazev: film.nazev,
      reziser: film.reziser,
      rok: film.rok,
      cena: film.cena,
      zanr: zanry[film.zanr_kod]
    });
  }
  
  console.log("Filmy s názvem žánru:", filmySeZanrem);
  
  // ===============================
  // AGREGACE – průměr, min a max cena
  // ===============================
  
  let soucet = 0;
  let minCena = filmySeZanrem[0].cena;
  let maxCena = filmySeZanrem[0].cena;
  
  for (let film of filmySeZanrem) {
    soucet += film.cena;
  
    if (film.cena < minCena) {
      minCena = film.cena;
    }
  
    if (film.cena > maxCena) {
      maxCena = film.cena;
    }
  }
  
  let prumernaCena = Math.round(soucet / filmySeZanrem.length);
  
  console.log("Průměrná cena:", prumernaCena, "Kč");
  console.log("Nejnižší cena:", minCena, "Kč");
  console.log("Nejvyšší cena:", maxCena, "Kč");
  
  // ===============================
  // VYHLEDÁVÁNÍ
  // ===============================
  
  // kontrola, jestli existuje film od daného režiséra
  let existuje = false;
  
  for (let film of filmy) {
    if (film.reziser === "Jan Hřebejk") {
      existuje = true;
    }
  }
  
  console.log("Existuje film od Jana Hřebejka?", existuje);
  
  // detail filmu z Map
  const detail = filmMap.get("Šarlatán");
  console.log("Detail filmu Šarlatán:", detail);
  
  // ===============================
  // TŘÍDĚNÍ – správné české pořadí
  // ===============================
  
  const serazeneFilmy = [...filmy];
  
  serazeneFilmy.sort(function (a, b) {
    return a.nazev.localeCompare(b.nazev, "cs");
  });
  
  console.log("Filmy seřazené podle názvu:", serazeneFilmy);
  