// controle.js : tape controle() dans la console (ou lance node lancer.js).
function controle() {
  const heros = { nom: "Héros", pv: 20, attaque: 6, defense: 2 };
  const monstre = { nom: "Brute", pv: 14, attaque: 5, defense: 1 };
  const attendu = [
    "Héros frappe Brute (dégâts : 5, PV restants : 9)",
    "Brute frappe Héros (dégâts : 3, PV restants : 17)",
    "Héros frappe Brute (dégâts : 5, PV restants : 4)",
    "Brute frappe Héros (dégâts : 3, PV restants : 14)",
    "Héros frappe Brute (dégâts : 5, PV restants : 0)",
    "Brute est hors de combat"
  ];
  let r;
  try {
    r = combat(heros, monstre);
  } catch (erreur) {
    console.log(`Contrôle échoué : ta fonction a planté (${erreur.message}).`);
    return;
  }
  if (!r || !Array.isArray(r.journal)) {
    console.log("Contrôle échoué : combat doit renvoyer { vainqueur, tours, journal }.");
    return;
  }
  if (r.journal.length !== attendu.length) {
    console.log(`Contrôle échoué : ton journal a ${r.journal.length} lignes, il en faut ${attendu.length}.`);
    return;
  }
  for (let i = 0; i < attendu.length; i++) {
    if (r.journal[i] !== attendu[i]) {
      console.log(`Contrôle échoué à la ligne ${i + 1} :\n  attendu : ${attendu[i]}\n  obtenu  : ${r.journal[i]}`);
      return;
    }
  }
  if (r.vainqueur !== "Héros" || r.tours !== 3) {
    console.log(`Contrôle échoué : vainqueur ${r.vainqueur}, tours ${r.tours} (attendu : Héros, 3).`);
    return;
  }
  console.log("Contrôle réussi : ton combat rejoue exactement le duel de référence (3 tours).");
}
