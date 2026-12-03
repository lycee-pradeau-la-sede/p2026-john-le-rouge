// lancer.js : lance le contrôle sans navigateur. Dans un terminal : node lancer.js
const fs = require("fs");
const vm = require("vm");
for (const fichier of ["js/moteur.js", "js/donnees.js", "js/controle.js"]) {
  vm.runInThisContext(fs.readFileSync(fichier, "utf8"), { filename: fichier });
}
controle();
