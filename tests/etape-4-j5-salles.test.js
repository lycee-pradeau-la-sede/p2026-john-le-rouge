const test = require("node:test");
const { fonction, verifier } = require("./outils.js");

const salle = {
  titre: "Le carrefour",
  choix: [
    { texte: "Aller au nord", vers: "nord" },
    { texte: "Aller au sud", vers: "sud" }
  ]
};

test("J5 : choisir renvoie la salle visée par le numéro 1 à 4", () => {
  const choisir = fonction("choisir");
  verifier(choisir(salle, 1), "nord", "Le choix numéro 1 est le premier du tableau choix.");
  verifier(choisir(salle, 2), "sud", "Le choix numéro 2 est le deuxième du tableau choix.");
});

test("J5 : choisir renvoie null pour un numéro sans choix", () => {
  const choisir = fonction("choisir");
  verifier(choisir(salle, 3), null, "Il n'y a pas de choix numéro 3 ici : choisir doit renvoyer null.");
  verifier(choisir(salle, 0), null, "Le numéro 0 n'existe pas : choisir doit renvoyer null.");
});

test("J5 : ton donjon (js/donnees.js) est jouable", () => {
  const donjon = fonction("nouveauDonjon", "donnees.js")();
  const ids = Object.keys(donjon.salles || {});
  if (ids.length < 5) {
    throw new Error(`Ton donjon doit avoir au moins 5 salles, il en a ${ids.length}.`);
  }
  if (!donjon.salles[donjon.depart]) {
    throw new Error(`La salle de départ « ${donjon.depart} » n'existe pas dans salles.`);
  }
  for (const id of ids) {
    const choix = donjon.salles[id].choix || [];
    if (!donjon.salles[id].fin && (choix.length < 1 || choix.length > 4)) {
      throw new Error(`La salle « ${id} » a ${choix.length} choix : il en faut de 1 à 4 (sauf une salle de fin).`);
    }
    for (const un of choix) {
      if (!donjon.salles[un.vers]) {
        throw new Error(`Dans la salle « ${id} », le choix « ${un.texte} » mène vers « ${un.vers} », qui n'existe pas.`);
      }
    }
  }
  if (!ids.some((id) => donjon.salles[id].fin)) {
    throw new Error("Ton donjon n'a aucune salle de fin (fin: true) : la quête ne se termine jamais.");
  }
});
