// essais.js : tes essais, sans navigateur. Dans un terminal : node essais.js
const fs = require("fs");
const vm = require("vm");
for (const fichier of ["js/moteur.js", "js/donnees.js"]) {
  vm.runInThisContext(fs.readFileSync(fichier, "utf8"), { filename: fichier });
}

// Écris tes essais sous cette ligne.
console.log(presenter(nouveauHeros()));
