const test = require("node:test");
const { lireFichier } = require("./outils.js");

// Mêmes interdits que la moulinette : moteur.js calcule et renvoie, il n'affiche rien.
const REGLES = [
  ["var (utilise let ou const)", /\bvar\b/],
  ["== ou != (utilise === ou !==)", /(?<![=!<>])==(?!=)|!=(?!=)/],
  ["console.log", /\bconsole\s*\.\s*log\b/],
  ["document", /\bdocument\b/],
  ["window", /\bwindow\b/],
  ["alert", /\balert\b/],
  ["prompt", /\bprompt\b/],
  ["export ou import", /\b(export|import)\b/],
  ["require ou module", /\brequire\b|\bmodule\b/]
];

test("Étape 4 : js/moteur.js ne contient aucun interdit", () => {
  const sansCommentaires = lireFichier("moteur.js").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  const sansTextes = sansCommentaires.replace(/(["'`])(?:\\[\s\S]|(?!\1)[^\\])*\1/g, '""');
  const trouves = REGLES.filter(([, regle]) => regle.test(sansTextes)).map(([nom]) => nom);
  if (trouves.length > 0) {
    throw new Error(`js/moteur.js contient des interdits : ${trouves.join(", ")}.\n` +
      "Le moteur calcule et renvoie ses résultats : c'est js/affichage.js qui touche à la page.");
  }
});
