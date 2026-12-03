// Outils partagés par les tests. NE MODIFIE PAS CE DOSSIER.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const charges = new Set();

function lireFichier(nom) {
  return fs.readFileSync(path.join(__dirname, "..", "js", nom), "utf8");
}

// Les fichiers du jeu sont des scripts classiques (comme dans la page) :
// on les exécute dans le contexte du test pour retrouver leurs fonctions.
function charger(nom) {
  if (charges.has(nom)) {
    return;
  }
  try {
    vm.runInThisContext(lireFichier(nom), { filename: `js/${nom}` });
  } catch (erreur) {
    throw new Error(`Le fichier js/${nom} ne se charge pas : ${erreur.message}\n` +
      "Lis la ligne indiquée plus bas (js/" + nom + ":numéro) et corrige d'abord cette erreur.");
  }
  charges.add(nom);
}

function fonction(nom, fichier = "moteur.js") {
  charger(fichier);
  const trouvee = vm.runInThisContext(`typeof ${nom} === "function" ? ${nom} : undefined`);
  if (!trouvee) {
    throw new Error(`La fonction ${nom} n'existe pas dans js/${fichier}. ` +
      "Vérifie son nom lettre par lettre, majuscules comprises.");
  }
  return (...args) => appelerAvecDelai(nom, args);
}

// Un appel passé par vm avec timeout est coupé même dans une boucle infinie,
// ce que le délai de node --test ne sait pas faire.
function appelerAvecDelai(nom, args) {
  globalThis.argumentsDuTest = args;
  try {
    return vm.runInThisContext(`${nom}(...globalThis.argumentsDuTest)`, { timeout: 2000 });
  } catch (erreur) {
    if (erreur.code === "ERR_SCRIPT_EXECUTION_TIMEOUT") {
      throw new Error(`${nom} ne s'arrête pas au bout de 2 secondes : c'est sûrement une boucle infinie.\n` +
        "Cherche ce qui doit changer à chaque passage de ta boucle, et vérifie sa condition (&& ou ||).");
    }
    throw erreur;
  }
}

function montrer(valeur) {
  return valeur === undefined ? "undefined (rien, as-tu oublié return ?)" : JSON.stringify(valeur);
}

function verifier(obtenu, attendu, explication) {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${explication}\n  attendu : ${montrer(attendu)}\n  obtenu  : ${montrer(obtenu)}`);
  }
}

function verifierLignes(obtenu, attendu, explication) {
  if (!Array.isArray(obtenu)) {
    throw new Error(`${explication}\n  Ta fonction doit renvoyer un tableau de phrases, elle a renvoyé : ${montrer(obtenu)}`);
  }
  for (let i = 0; i < Math.max(obtenu.length, attendu.length); i++) {
    if (obtenu[i] !== attendu[i]) {
      throw new Error(`${explication}\n  Première différence à la ligne ${i + 1} :\n` +
        `  attendu : ${montrer(attendu[i])}\n  obtenu  : ${montrer(obtenu[i])}`);
    }
  }
}

module.exports = { fonction, lireFichier, verifier, verifierLignes };
