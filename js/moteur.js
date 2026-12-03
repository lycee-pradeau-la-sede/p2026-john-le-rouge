// moteur.js : les règles communes du jeu. Ce fichier ne touche jamais à la page.
// Écris le corps de chaque fonction (les signatures sont imposées).

function presenter(perso) {
  // renvoie une phrase
}

function calculerDegats(attaque, defense) {
  // renvoie un nombre
}

function estMort(perso) {
  // renvoie vrai ou faux
}

function frapper(attaquant, defenseur) {
  // fonction libre, non testée à part
}

function tourDeCombat(heros, monstre) {
  // renvoie un tableau de phrases
}

function combat(heros, monstre) {
  // renvoie { vainqueur, tours, journal }
}

function ajouterObjet(inventaire, objet) {
  // range l'objet (4 au plus), renvoie vrai si rangé, faux si le sac est plein
}

function choisir(salle, numero) {
  // renvoie l'identifiant de la salle visée par le choix numero (1 à 4), ou null
}
