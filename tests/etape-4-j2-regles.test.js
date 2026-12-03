const test = require("node:test");
const { fonction, verifier } = require("./outils.js");

test("J2 : calculerDegats vaut attaque moins défense", () => {
  const calculerDegats = fonction("calculerDegats");
  verifier(calculerDegats(6, 1), 5, "calculerDegats(6, 1) doit valoir 6 - 1.");
  verifier(calculerDegats(9, 4), 5, "calculerDegats(9, 4) doit valoir 9 - 4.");
});

test("J2 : calculerDegats fait toujours au moins 1 dégât", () => {
  const calculerDegats = fonction("calculerDegats");
  verifier(calculerDegats(2, 2), 1, "Quand l'attaque égale la défense, le coup fait quand même 1 dégât.");
  verifier(calculerDegats(3, 5), 1, "Quand la défense dépasse l'attaque, le coup fait quand même 1 dégât (jamais 0 ni négatif).");
});
