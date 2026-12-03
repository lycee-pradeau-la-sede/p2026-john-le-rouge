const test = require("node:test");
const { fonction, verifier } = require("./outils.js");

test("J1 : presenter renvoie la fiche du héros", () => {
  const presenter = fonction("presenter");
  const heros = { nom: "Héros", pv: 20, attaque: 6, defense: 2 };
  verifier(presenter(heros), "Héros : PV 20, attaque 6, défense 2",
    "presenter doit renvoyer la phrase au caractère près (espaces, accents, virgules).");
});

test("J1 : presenter marche avec n'importe quel personnage", () => {
  const presenter = fonction("presenter");
  const perso = { nom: "Nox", pv: 12, attaque: 4, defense: 3 };
  verifier(presenter(perso), "Nox : PV 12, attaque 4, défense 3",
    "presenter doit utiliser les valeurs du personnage reçu, pas des valeurs écrites en dur.");
});

test("J1 : estMort dit si un personnage est à 0 PV ou moins", () => {
  const estMort = fonction("estMort");
  verifier(estMort({ nom: "A", pv: 0, attaque: 1, defense: 1 }), true, "Avec 0 PV, estMort doit renvoyer true.");
  verifier(estMort({ nom: "A", pv: -3, attaque: 1, defense: 1 }), true, "Avec -3 PV, estMort doit renvoyer true.");
  verifier(estMort({ nom: "A", pv: 1, attaque: 1, defense: 1 }), false, "Avec 1 PV, estMort doit renvoyer false.");
});
