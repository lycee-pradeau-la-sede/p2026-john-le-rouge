// donnees.js : TON univers. Change les noms et les forces comme tu veux.
function nouveauHeros() {
  return { nom: "Héros", pv: 20, attaque: 6, defense: 2 };
}

function nouveauMonstre() {
  return { nom: "Brute", pv: 14, attaque: 5, defense: 1 };
}

// Une salle : un titre, un texte, de 1 à 4 choix (sauf la salle de fin),
// et si tu veux un objet à ramasser ou un monstre à vaincre avant de repartir.
function nouveauDonjon() {
  return {
    depart: "entree",
    salles: {
      entree: {
        titre: "L'entrée",
        texte: "Une porte de pierre se referme derrière toi. Deux passages s'ouvrent.",
        choix: [
          { texte: "Prendre le couloir de gauche", vers: "reserve" },
          { texte: "Prendre le couloir de droite", vers: "salle-brute" }
        ]
      },
      reserve: {
        titre: "La réserve",
        texte: "Des caisses renversées. Quelque chose brille par terre.",
        objet: "Torche",
        choix: [
          { texte: "Revenir à l'entrée", vers: "entree" }
        ]
      },
      "salle-brute": {
        titre: "La salle de garde",
        texte: "Une brute monte la garde devant un escalier.",
        monstre: nouveauMonstre(),
        choix: [
          { texte: "Descendre l'escalier", vers: "crypte" },
          { texte: "Revenir à l'entrée", vers: "entree" }
        ]
      },
      crypte: {
        titre: "La crypte",
        texte: "Il fait noir. Au fond, une lueur : la sortie ?",
        choix: [
          { texte: "Marcher vers la lueur", vers: "sortie" },
          { texte: "Remonter l'escalier", vers: "salle-brute" }
        ]
      },
      sortie: {
        titre: "La sortie",
        texte: "L'air frais ! Ta quête est terminée.",
        fin: true,
        choix: []
      }
    }
  };
}
