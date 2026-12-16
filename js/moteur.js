// moteur.js : les règles communes du jeu. Ce fichier ne touche jamais à la page.
// Écris le corps de chaque fonction (les signatures sont imposées).

function presenter(perso) {
  return `${perso.nom} : PV ${perso.pv}, attaque ${perso.attaque}, défense ${perso.defense}`;
}

function calculerDegats(attaque, defense) {
  return Math.max(1, attaque - defense);
}

function estMort(perso) {
  return perso.pv <= 0;
}

function frapper(attaquant, defenseur) {
  const degats = calculerDegats(attaquant.attaque, defenseur.defense);
  defenseur.pv = Math.max(0, defenseur.pv - degats);
  return `${attaquant.nom} frappe ${defenseur.nom} (dégâts : ${degats}, PV restants : ${defenseur.pv})`;
}

function tourDeCombat(heros, monstre) {
  const journal = [];

  journal.push(frapper(heros, monstre));
  if (estMort(monstre)) {
    journal.push(`${monstre.nom} est hors de combat`);
  } else {
    journal.push(frapper(monstre, heros));
    if (estMort(heros)) {
      journal.push(`${heros.nom} est hors de combat`);
    }
  }

  return journal;
}

function combat(heros, monstre) {
  const journal = [];
  let tours = 0;

  if (estMort(heros)) {
    return { vainqueur: monstre.nom, tours, journal };
  }
  if (estMort(monstre)) {
    return { vainqueur: heros.nom, tours, journal };
  }

  while (!estMort(heros) && !estMort(monstre)) {
    const lignes = tourDeCombat(heros, monstre);
    journal.push(...lignes);
    tours++;
  }

  return {
    vainqueur: estMort(monstre) ? heros.nom : monstre.nom,
    tours,
    journal
  };
}

function ajouterObjet(inventaire, objet) {
  if (inventaire.length >= 4) {
    return false;
  }
  inventaire.push(objet);
  return true;
}

function choisir(salle, numero) {
  if (numero < 1 || numero > 4 || !Array.isArray(salle.choix)) {
    return null;
  }

  const choix = salle.choix[numero - 1];
  return choix ? choix.vers : null;
}
