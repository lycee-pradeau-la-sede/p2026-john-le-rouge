const test = require("node:test");
const { fonction, verifier } = require("./outils.js");

test("J3 : ajouterObjet range un objet dans un sac qui a de la place", () => {
  const ajouterObjet = fonction("ajouterObjet");
  const inventaire = ["Corde"];
  verifier(ajouterObjet(inventaire, "Torche"), true, "ajouterObjet doit renvoyer true quand l'objet est rangé.");
  verifier(inventaire, ["Corde", "Torche"], "L'objet doit être ajouté à la fin du tableau reçu.");
});

test("J3 : ajouterObjet refuse un 5e objet", () => {
  const ajouterObjet = fonction("ajouterObjet");
  const inventaire = ["Corde", "Torche", "Pain", "Clé"];
  verifier(ajouterObjet(inventaire, "Pierre"), false, "Avec 4 objets, le sac est plein : ajouterObjet doit renvoyer false.");
  verifier(inventaire, ["Corde", "Torche", "Pain", "Clé"], "Un sac plein ne doit pas changer.");
});
