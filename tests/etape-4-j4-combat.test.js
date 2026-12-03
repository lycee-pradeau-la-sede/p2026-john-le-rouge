const test = require("node:test");
const { fonction, verifier, verifierLignes } = require("./outils.js");

function nouveauxCombattants() {
  return {
    heros: { nom: "Héros", pv: 20, attaque: 6, defense: 2 },
    monstre: { nom: "Brute", pv: 14, attaque: 5, defense: 1 }
  };
}

test("J4 : tourDeCombat joue un tour : le héros frappe, puis le monstre", () => {
  const tourDeCombat = fonction("tourDeCombat");
  const { heros, monstre } = nouveauxCombattants();
  verifierLignes(tourDeCombat(heros, monstre), [
    "Héros frappe Brute (dégâts : 5, PV restants : 9)",
    "Brute frappe Héros (dégâts : 3, PV restants : 17)"
  ], "tourDeCombat ne renvoie pas les bonnes phrases.");
  verifier([heros.pv, monstre.pv], [17, 9], "Après un tour, les PV [héros, monstre] doivent avoir baissé dans les objets reçus.");
});

test("J4 : un monstre vaincu ne riposte pas et les PV ne passent pas sous 0", () => {
  const tourDeCombat = fonction("tourDeCombat");
  const heros = { nom: "Héros", pv: 20, attaque: 6, defense: 2 };
  const rat = { nom: "Rat", pv: 4, attaque: 5, defense: 1 };
  verifierLignes(tourDeCombat(heros, rat), [
    "Héros frappe Rat (dégâts : 5, PV restants : 0)",
    "Rat est hors de combat"
  ], "Quand le monstre tombe à 0 PV, on ajoute « Nom est hors de combat » et il ne frappe pas.");
  verifier([heros.pv, rat.pv], [20, 0], "Le héros ne doit rien perdre, et le monstre s'arrête à 0 PV (jamais en dessous).");
});

test("J4 : combat rejoue le duel de référence jusqu'au bout", () => {
  const combat = fonction("combat");
  const { heros, monstre } = nouveauxCombattants();
  const resultat = combat(heros, monstre);
  if (typeof resultat !== "object" || resultat === null) {
    throw new Error("combat doit renvoyer un objet { vainqueur, tours, journal }. As-tu oublié return ?");
  }
  verifierLignes(resultat.journal, [
    "Héros frappe Brute (dégâts : 5, PV restants : 9)",
    "Brute frappe Héros (dégâts : 3, PV restants : 17)",
    "Héros frappe Brute (dégâts : 5, PV restants : 4)",
    "Brute frappe Héros (dégâts : 3, PV restants : 14)",
    "Héros frappe Brute (dégâts : 5, PV restants : 0)",
    "Brute est hors de combat"
  ], "Le journal du combat n'est pas le bon.");
  verifier(resultat.vainqueur, "Héros", "vainqueur doit être le nom de celui qui reste debout.");
  verifier(resultat.tours, 3, "tours doit compter les tours joués.");
});

test("J4 : combat quand le héros perd", () => {
  const combat = fonction("combat");
  const heros = { nom: "Héros", pv: 5, attaque: 2, defense: 0 };
  const colosse = { nom: "Colosse", pv: 20, attaque: 6, defense: 1 };
  const resultat = combat(heros, colosse) || {};
  verifierLignes(resultat.journal, [
    "Héros frappe Colosse (dégâts : 1, PV restants : 19)",
    "Colosse frappe Héros (dégâts : 6, PV restants : 0)",
    "Héros est hors de combat"
  ], "Quand le héros tombe, le journal doit le dire et le combat s'arrête.");
  verifier([resultat.vainqueur, resultat.tours], ["Colosse", 1], "[vainqueur, tours] n'est pas bon.");
});

test("J4 : combat contre un monstre déjà à 0 PV ne joue aucun tour", () => {
  const combat = fonction("combat");
  const heros = { nom: "Héros", pv: 20, attaque: 6, defense: 2 };
  const ombre = { nom: "Ombre", pv: 0, attaque: 4, defense: 1 };
  const resultat = combat(heros, ombre) || {};
  verifier(resultat.tours, 0, "Aucun tour ne doit être joué : vérifie ta condition AVANT la boucle (while, pas do...while).");
  verifier(resultat.journal, [], "Le journal doit être un tableau vide.");
  verifier(resultat.vainqueur, "Héros", "Le vainqueur est le héros.");
});
